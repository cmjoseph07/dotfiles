// The herdr calls of a tab's Neovim: find, start, show, hide, ask. Every decision is model.js's.

import { exec, focused, hc, home, machines, notify, panes, run, spaces, terminals } from "herdr";
import { CHANGES, CWD, HANDOFF, PAGES, PING, READY, TOAST, answerOf, changesOf, failedOf, goExpr, handed, keepPage, keyboardPane, labelOf, lastKeyboard, loneIn, lost, nvimArgv, nvimOf, nvimTerminals, openExpr, pagesIn, pagesOf, pingOf, press as decide, pressChanges, readyOf, silent, socketOf, started, startedOn, sweep, theirs, until, viewOf, zoomedElsewhere } from "./model.js";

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

/** The folder a press or a link shows Neovim in: the top of the terminal's repo, and for IDE the terminal's own
 *  folder, as if nvim was typed there. */
const placeOf = ({ view, folder }) => (view === "ide" ? folder : topOf(folder));

/** A tab's Neovim for one copy of the tab bar: `press` runs one press of a view, `command` one command of the
 *  mod, and the keyboard's last pane in each tab is kept from one look at the panes to the next. */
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

  /** Takes the tab's label off the shell a lost Neovim left: from then on it is a shell pane as any other. */
  const release = async (cx, terminal) => {
    await must("hc label", hc(["label", terminal, labelOf("")]));
    await wait(cx, 5000, () => !nvimTerminals(terminals()).includes(terminal));
    last = lastKeyboard(last, panes(), nvimTerminals(terminals()));
  };

  /** The shown tab's Neovim, as it is read to be, or null for none: a lost one whose shell is the person's is none.
   *  Its terminal is read again once the ping is answered, as the person may start a program there while it is out. */
  const find = async (cx, tab, socket, clicked) => {
    const first = nvimOf(terminals(), tab.id)[0];
    if (!first) return null;
    const ping = pingOf(await call(socket, PING, PING_MS));
    const mine = nvimOf(terminals(), tab.id).find((terminal) => terminal.address === first.address);
    if (!mine) return null;
    const all = panes();
    const pane = all.find((p) => p.terminal === mine.address)?.pane ?? null;
    const isLost = lost(mine, socket, ping);
    const only = pane !== null && keyboardPane(all, tab.id, last, nvimTerminals(terminals())) === null;
    if (isLost && theirs(mine, clicked, only)) {
      await release(cx, mine.address);
      return null;
    }
    return { terminal: mine.address, pane, focused: pane !== null && focused()?.pane === pane, view: viewOf(all.find((p) => p.pane === pane)?.title), silent: silent(ping), lone: loneIn(all, tab.id, pane), lost: isLost };
  };

  /** A Neovim's own folder, as it answers, or null from one that does not. */
  const own = async (socket) => {
    const answer = await call(socket, CWD, PING_MS);
    return answer?.code === 0 ? answer.stdout.replace(/\n$/, "") : null;
  };

  /** Where Neovim's pane is asked for. The right half holds Neovim or the changes, never both, and Herdr gives a
   *  closed pane's room to the one it was split from: so the new one opens under the old, which then goes, and has
   *  its whole place, at the width the person gave it. */
  const placeIn = (tab) => {
    const changes = changesOf(panes(), tab);
    if (!changes) return "right";
    run("pane.focus", { pane: changes.pane });
    return "down";
  };
  /** Closes every page of the changes in a tab but `keep`, once Neovim or that page has their place. */
  const clear = (tab, keep = null) => {
    for (const { pane } of pagesIn(panes(), tab)) if (pane !== keep) run("pane.close", { pane });
  };

  /** Shows the view, or opens the link's file, in the folder's place, or in Neovim's own folder for a tab with no
   *  shell pane, then gives Neovim the keyboard. A Neovim that refuses is left as it is. `job` is what a press or
   *  a link is to show and where: its view or its file, its folder, socket and tab. */
  const go = async (job, terminal) => {
    const { view, file, folder, socket, tab } = job;
    const dir = folder === null ? await own(socket) : await placeOf(job);
    if (dir === null) return say(TOAST.silent);
    let expr;
    try { expr = file ? openExpr(file.path, file.line, file.column, dir) : goExpr(view, dir); } catch { return say(TOAST.name); }
    const answer = answerOf(await call(socket, expr, GO_MS));
    if (!answer.ok) return say(answer.say);
    if (!left(tab)) run("pane.focus", { terminal });
  };

  const start = async (cx, job, unzoom) => {
    const { socket, tab } = job;
    const found = await exec("/bin/sh", ["-c", "command -v nvim"]).catch(() => null);
    if (found?.code !== 0) return say(TOAST.missing);
    const mine = () => started(terminals(), socket);
    // One that a start left with no label, as a reload of the mod in the middle of a start does, is taken up.
    if (!mine()) {
      const sockets = socket.slice(0, socket.lastIndexOf("/"));
      await must("mkdir", exec("mkdir", ["-p", sockets]));
      await must("chmod", exec("chmod", ["700", sockets]));
      if (pingOf(await call(socket, PING, PING_MS)) !== "refused") return say(TOAST.stuck);
      await must("rm", exec("rm", ["-f", socket]));
      const place = await placeOf(job);
      if (left(tab)) return;
      if (unzoom) run("pane.zoom", { pane: unzoom });
      run("terminal.open", { argv: nvimArgv(socket), folder: place, place: placeIn(tab) });
    }
    const terminal = (await wait(cx, 5000, mine))?.address;
    if (!terminal) return say(TOAST.stuck);
    clear(tab);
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

  /** Gives a hidden Neovim its pane at the right again, and says so when the pane does not come. */
  const keep = async (cx, terminal, tab) => {
    run("terminal.keep", { terminal, place: placeIn(tab) });
    if (await wait(cx, 5000, () => panes().some((p) => p.terminal === terminal))) {
      clear(tab);
      return true;
    }
    say(TOAST.stuck);
    return false;
  };

  /** Gives a hidden Neovim its pane again, then shows the view in it. */
  const show = async (cx, job, terminal) => {
    if (await keep(cx, terminal, job.tab)) await go(job, terminal);
  };

  /** Gives a hidden Neovim that does not answer its pane again, where what holds it can be seen, and says so. */
  const reveal = async (cx, terminal, tab, what) => {
    if (await keep(cx, terminal, tab)) say(what);
  };

  /** Hides Neovim, running on with all it holds, and gives the keyboard back to the pane it came from. */
  const hide = (terminal, from) => {
    if (from) run("pane.focus", { pane: from.pane });
    run("terminal.park", { terminal });
  };

  /** Gives a page the keyboard where its pane has it not. A new page has it as it opens, and takes it into its own
   *  hands: Herdr, asked for it once more, takes it out of them and tells the page nothing. */
  const give = (pane) => { if (focused()?.pane !== pane) run("pane.focus", { pane }); };

  /** One press of Changes, which is a pane of its own mod's and none of Neovim's. It is for the repo of the terminal
   *  that last had the keyboard. Where Neovim or another repo's page is shown the new page takes its place, as placeIn
   *  says, and Neovim runs on hidden, while the other page is closed. */
  const changes = async (cx) => {
    const { space, tab } = shown();
    if (!tab) return;
    const socket = socketOf(home(), tab.id);
    /** What the press does in the window as it is now, and what of it that needs. Once `dir` is known no page is
     *  closed: one that got the keyboard while git was asked is not where the press was made. */
    const read = (dir = null) => {
      const all = panes();
      const page = changesOf(all, tab.id);
      const from = keyboardPane(all, tab.id, last, nvimTerminals(terminals()));
      const nvim = nvimOf(terminals(), tab.id).find((terminal) => socket && startedOn(terminal, socket)) ?? null;
      const beside = all.find((p) => nvim && p.terminal === nvim.address)?.pane ?? null;
      const zoomed = zoomedElsewhere(all, tab.id, page?.pane ?? null);
      const known = page && pagesOf(localStorage.getItem(PAGES))[page.pane];
      const what = pressChanges({ busy: false, machine: space.machine, folder: from?.cwd ?? null, zoomed, changes: page && { ...page, focused: page.focused && dir === null }, lone: loneIn(all, tab.id, page?.pane ?? null), nvim: beside, page: known ?? null, dir });
      return { what, page, from, nvim, beside };
    };
    const first = read();
    if (first.what.act === "toast") return say(first.what.say);
    if (first.what.act === "close") {
      if (first.from) run("pane.focus", { pane: first.from.pane });
      return run("pane.close", { pane: first.page.pane });
    }
    const folder = first.from?.cwd ?? (first.page ? null : await own(socket));
    const dir = folder === null ? null : await topOf(folder);
    if (left(tab.id)) return;
    // The window may be another by now: the page closed by hand, or the terminal.
    const { what, page, from, nvim, beside } = read(dir);
    if (what.act === "toast") return say(what.say);
    if (what.unzoom) run("pane.zoom", { pane: what.unzoom });
    if (what.act === "focus") return give(page.pane);
    if (dir === null) return say(TOAST.silent);
    const old = page?.pane ?? beside;
    const before = pagesIn(panes(), tab.id).map((one) => one.pane);
    run("pane.split", { pane: old ?? from.pane, direction: old ? "down" : "right", mod: CHANGES.mod, props: { dir } });
    const opened = (await wait(cx, 5000, () => pagesIn(panes(), tab.id).find((one) => !before.includes(one.pane))))?.pane;
    if (!opened) return say(TOAST.noChanges);
    localStorage.setItem(PAGES, JSON.stringify(keepPage(pagesOf(localStorage.getItem(PAGES)), panes().filter((one) => !before.includes(one.pane)), opened, dir)));
    run("pane.rename", { pane: opened, name: CHANGES.name });
    clear(tab.id, opened);
    if (beside) run("terminal.park", { terminal: nvim.address });
    if (!left(tab.id)) give(opened);
  };

  /** One press of a view, or one link to a file, which has no view, from what the window and the tab's Neovim are
   *  read to be. A link takes its folder from the terminal that was clicked, and is for the shown tab alone. */
  const work = async ({ view = null, file }, cx) => {
    const { space, tab } = shown();
    if (!tab || (file && file.tab !== tab.id)) return;
    if (view === "changes") return changes(cx);
    const socket = socketOf(home(), tab.id);
    const nvim = socket && space.machine === null ? await find(cx, tab, socket, file?.terminal) : null;
    if (left(tab.id)) return;
    const from = keyboardPane(panes(), tab.id, last, nvimTerminals(terminals()));
    const folder = file ? file.folder : from?.cwd ?? null;
    const zoomed = zoomedElsewhere(panes(), tab.id, nvim?.pane ?? null);
    const what = decide({ view, busy: false, machine: space.machine, socket, folder, zoomed, nvim });
    if (what.act === "toast") return say(what.say);
    const job = { view, file, folder, socket, tab: tab.id };
    if (what.act === "start") return start(cx, job, what.unzoom);
    if (what.act === "restart") return restart(cx, job, what.unzoom, nvim.terminal);
    if (what.unzoom) run("pane.zoom", { pane: what.unzoom });
    if (what.act === "show") return show(cx, job, nvim.terminal);
    if (what.act === "reveal") return reveal(cx, nvim.terminal, tab.id, what.say);
    if (what.act === "go") {
      clear(tab.id);
      return go(job, nvim.terminal);
    }
    if (what.act === "hide") hide(nvim.terminal, from);
  };

  /** One press or one link, alone: one that comes while another is at work is dropped, by the model's first
   *  rule, asked before anything is waited on, as a press waits on Neovim before it knows what to do. One that
   *  ends where no rule foresaw it says so. */
  const single = async (ask, cx) => {
    if (decide({ busy }).act === "drop") return;
    look();
    busy = true;
    try {
      await work(ask, cx);
    } catch (error) {
      say(failedOf(error, ask.view));
    } finally {
      busy = false;
    }
  };

  /** A press of a view. */
  const press = (view, cx) => single({ view }, cx);

  /** A Cmd-click on a file's path, as link.js handed it over, or a file of the changes, as their pane did: it is
   *  taken out of where it was left as it is read, so it is opened once or, where a press is at work, not at all. */
  const link = async (cx) => {
    const place = Symbol.for(HANDOFF.shared);
    const file = handed(globalThis[place] ?? localStorage.getItem(HANDOFF.key));
    delete globalThis[place];
    localStorage.removeItem(HANDOFF.key);
    if (file) await single({ file }, cx);
  };

  /** A command of the mod, from a key or from link.js: a press of a view, or the link handed over. */
  const command = async (name, cx) => {
    if (["files", "changes", "ide"].includes(name)) await press(name, cx);
    if (name === HANDOFF.command) await link(cx);
  };

  return { press, command };
};
