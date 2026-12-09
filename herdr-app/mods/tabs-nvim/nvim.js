// The herdr calls of a tab's Neovim: find, start, show, hide, ask. Every decision is model.js's.

import { exec, focused, hc, home, machines, notify, panes, run, spaces, terminals } from "herdr";
import { CWD, PING, READY, TOAST, answerOf, failedOf, goExpr, keyboardPane, labelOf, lastKeyboard, loneIn, lost, nvimArgv, nvimOf, nvimTerminals, pingOf, press as decide, readyOf, socketOf, startedOn, sweep, until, viewOf, zoomedElsewhere } from "./model.js";

// A ping is answered in some 40 ms. A Neovim that waits at a prompt answers none.
const PING_MS = 2000;
// go gives a view two seconds to open.
const GO_MS = 10000;
const STEP_MS = 100;

const say = (title) => notify({ title, level: "warning" });

/** One call of a Neovim through its socket, as it ended, or null for one that ran out of time or could not run. */
const call = (socket, expr, timeout) => exec("nvim", ["--server", socket, "--remote-expr", expr], { timeout }).catch(() => null);

/** Asks every 100 ms until `ask` gives something, and gives null once `ms` have gone by, by the model's rule. */
const wait = (cx, ms, ask) => until(ms, ask, { now: Date.now, sleep: (step) => cx.sleep(step), step: STEP_MS });

/** A step a start cannot go on without: one that ends badly ends the press, which says what it wrote. */
const must = async (name, step) => {
  const { code, stderr } = await step;
  if (code !== 0) throw new Error(stderr.trim() || `${name} ended with ${code}`);
};

/** The top of a folder's git repo, or the folder as it is outside a repo. */
const topOf = async (folder) => {
  const git = await exec("git", ["-C", folder, "rev-parse", "--show-toplevel"]).catch(() => null);
  const top = git?.code === 0 ? git.stdout.replace(/\n$/, "") : "";
  return top || folder;
};

/** A tab's Neovim for one copy of the tab bar: `press` runs one press of a view, and the keyboard's last pane in
 *  each tab is kept from one look at the panes to the next. */
export const tabNvim = (cx) => {
  let busy = false;
  let last = new Map();
  const swept = new Set();
  /** One look at the window: the keyboard's pane is kept, and the Neovim of a tab that is gone is ended, once.
   *  No pane is kept while a press is at work: the Neovim it starts has the keyboard before it has its label,
   *  and would be kept as a shell. */
  const look = () => {
    const all = terminals();
    if (!busy) last = lastKeyboard(last, panes(), nvimTerminals(all));
    for (const terminal of sweep(all, spaces(), machines())) {
      if (swept.has(terminal)) continue;
      swept.add(terminal);
      run("terminal.kill", { terminal });
    }
  };
  cx.timer.every(1000, look);

  /** The shown space and its shown tab. */
  const shown = () => {
    const space = spaces().find((s) => s.active);
    return { space, tab: space?.tabs.find((t) => t.active) };
  };

  /** Whether the person went to another tab while a press waited: Herdr opens a pane in the shown tab, and
   *  gives the keyboard where it is told to, so a press does neither once its tab is left. */
  const left = (tab) => shown().tab?.id !== tab;

  const find = async (tab, socket) => {
    const mine = nvimOf(terminals(), tab.id)[0];
    if (!mine) return null;
    const ping = pingOf(await call(socket, PING, PING_MS));
    const all = panes();
    const pane = all.find((p) => p.terminal === mine.address)?.pane ?? null;
    return { terminal: mine.address, pane, focused: pane !== null && focused()?.pane === pane, view: viewOf(all.find((p) => p.pane === pane)?.title), silent: ping === "silent", lone: loneIn(all, tab.id, pane), lost: lost(mine, socket, ping) };
  };

  /** A Neovim's own folder, as it answers, or null from one that does not. */
  const own = async (socket) => {
    const answer = await call(socket, CWD, PING_MS);
    return answer?.code === 0 ? answer.stdout.replace(/\n$/, "") : null;
  };

  /** Shows the view in the folder's repo, or in Neovim's own folder for a tab with no shell pane, then gives
   *  Neovim the keyboard. A Neovim that refuses is left as it is. `job` is what a press is to show and where:
   *  its view, folder, socket and tab. */
  const go = async ({ view, folder, socket, tab }, terminal) => {
    const dir = folder === null ? await own(socket) : await topOf(folder);
    if (dir === null) return say(TOAST.silent);
    let expr;
    try { expr = goExpr(view, dir); } catch { return say(TOAST.name); }
    const answer = answerOf(await call(socket, expr, GO_MS));
    if (!answer.ok) return say(answer.say);
    if (!left(tab)) run("pane.focus", { terminal });
  };

  const start = async (cx, job, unzoom) => {
    const { folder, socket, tab } = job;
    const found = await exec("/bin/sh", ["-c", "command -v nvim"]).catch(() => null);
    if (found?.code !== 0) return say(TOAST.missing);
    const mine = () => terminals().find((t) => t.state === "live" && startedOn(t, socket));
    // One that a start left with no label, as a reload of the mod in the middle of a start does, is taken up.
    if (!mine()) {
      const sockets = socket.slice(0, socket.lastIndexOf("/"));
      await must("mkdir", exec("mkdir", ["-p", sockets]));
      await must("chmod", exec("chmod", ["700", sockets]));
      if (pingOf(await call(socket, PING, PING_MS)) !== "refused") return say(TOAST.stuck);
      await must("rm", exec("rm", ["-f", socket]));
      const top = await topOf(folder);
      if (left(tab)) return;
      if (unzoom) run("pane.zoom", { pane: unzoom });
      run("terminal.open", { argv: nvimArgv(socket), folder: top, place: "right" });
    }
    const terminal = (await wait(cx, 5000, mine))?.address;
    if (!terminal) return say(TOAST.stuck);
    await must("hc label", hc(["label", terminal, labelOf(tab)]));
    // The config loads the module once it has started; one that never does is told by what go answers.
    await wait(cx, 10000, async () => readyOf(await call(socket, READY, PING_MS)));
    await go(job, terminal);
  };

  /** Closes what is left of a lost Neovim, by its terminal, which carries the tab's label, and starts one again. */
  const restart = async (cx, job, unzoom, terminal) => {
    run("terminal.kill", { terminal });
    const gone = () => !terminals().some((t) => t.address === terminal && t.state === "live");
    if (!(await wait(cx, 5000, gone))) return say(TOAST.stuck);
    await start(cx, job, unzoom);
  };

  /** Gives a hidden Neovim its pane at the right again, then shows the view in it. */
  const show = async (cx, job, terminal) => {
    run("terminal.keep", { terminal, place: "right" });
    if (!(await wait(cx, 5000, () => panes().some((p) => p.terminal === terminal)))) return say(TOAST.stuck);
    await go(job, terminal);
  };

  /** Hides Neovim, running on with all it holds, and gives the keyboard back to the pane it came from. */
  const hide = (terminal, from) => {
    if (from) run("pane.focus", { pane: from.pane });
    run("terminal.park", { terminal });
  };

  /** One press, from what the window and the tab's Neovim are read to be. */
  const work = async (view, cx) => {
    const { space, tab } = shown();
    if (!tab) return;
    const socket = socketOf(home(), tab.id);
    const nvim = socket && space.machine === null ? await find(tab, socket) : null;
    if (left(tab.id)) return;
    const from = keyboardPane(panes(), tab.id, last, nvimTerminals(terminals()));
    const folder = from?.cwd ?? null;
    const zoomed = zoomedElsewhere(panes(), tab.id, nvim?.pane ?? null);
    const what = decide({ view, busy: false, machine: space.machine, socket, folder, zoomed, nvim });
    if (what.act === "toast") return say(what.say);
    const job = { view, folder, socket, tab: tab.id };
    if (what.act === "start") return start(cx, job, what.unzoom);
    if (what.act === "restart") return restart(cx, job, what.unzoom, nvim.terminal);
    if (what.unzoom) run("pane.zoom", { pane: what.unzoom });
    if (what.act === "show") return show(cx, job, nvim.terminal);
    if (what.act === "go") return go(job, nvim.terminal);
    if (what.act === "hide") hide(nvim.terminal, from);
  };

  /** A press of a view. One that comes while another is at work is dropped, by the model's first rule, asked
   *  before anything is waited on: a press waits on Neovim before it knows what to do. One that ends where no
   *  rule foresaw it says so. */
  const press = async (view, cx) => {
    if (decide({ view, busy }).act === "drop") return;
    look();
    busy = true;
    try {
      await work(view, cx);
    } catch (error) {
      say(failedOf(error));
    } finally {
      busy = false;
    }
  };

  return { press };
};
