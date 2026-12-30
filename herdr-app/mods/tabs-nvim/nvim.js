// The herdr calls of a tab's Neovim: find, start, show, hide, ask. Every decision is model.js's.

import { exec, focused, hc, home, machines, notify, panes, run, spaces, terminals } from "herdr";
import { CHANGES, HANDOFF, PAGES, PING, TOAST, answerOf, changesOf, checkArgv, failedOf, foldersOf, goExpr, handed, isDoubtful, keepPage, keyboardPane, labelOf, labeled, lastKeyboard, loneIn, lost, nvimArgv, nvimOf, nvimTerminals, openExpr, pagesIn, pagesOf, pingOf, press as decide, pressChanges, runsShell, socketOf, startedOn, sweep, theirs, topsArgv, topsIn, until, unlisted, viewOf, whyOf, zoomedElsewhere } from "./model.js";

// On a PC whose terminals run in WSL each program of a mod's is a new wsl.exe, some tenths of a second before it begins,
// where what goes through Herdr itself, a terminal opened say, is there at once. So a press runs no program before its
// pane is asked for, and one at the most until its view is there.

// A ping is answered in some 40 ms. A Neovim that waits at a prompt answers none.
const PING_MS = 2000;
// go gives a view two seconds to open, and the program that asks for it is there in one at the most. A Neovim that is
// still starting answers once it has loaded its config.
const GO_MS = 4000;
const START_MS = 10000;
const STEP_MS = 20;

const say = (title) => notify({ title, level: "warning" });

/** One call of a Neovim through its socket, as it ended, or null for one that ran out of time or could not run. */
const call = (socket, expr, timeout) => exec("nvim", ["--server", socket, "--remote-expr", expr], { timeout }).catch(() => null);

/** Looks every 20 ms until `ask` gives something, and gives null once `ms` have gone by, by the model's rule. */
const wait = (cx, ms, ask) => until(ms, ask, { now: Date.now, sleep: (step) => cx.sleep(step), step: STEP_MS });

/** A step a start cannot go on without: one that ends badly ends the press, which says what it wrote. */
const must = async (name, step) => {
  const { code, stderr } = await step;
  if (code !== 0) throw new Error(stderr.trim() || `${name} ended with ${code}`);
};

/** The top of the repo of each folder that a press may come from. Git is asked ahead of the press, for every folder that
 *  is new in one program, and once more for one that a press has used, as it may be in another repo by the next one. */
const keptTops = () => {
  const kept = new Map();
  const used = new Set();
  let asked = null;
  const ask = (folders) => {
    const [command, ...args] = topsArgv(folders);
    asked = exec(command, args).catch(() => null).then((git) => {
      for (const [folder, top] of topsIn(folders, git)) kept.set(folder, top);
      asked = null;
    });
    return asked;
  };
  return {
    look(folders) {
      if (asked) return;
      for (const folder of kept.keys()) if (!folders.includes(folder)) kept.delete(folder);
      const wanted = folders.filter((folder) => !kept.has(folder) || used.has(folder));
      used.clear();
      if (wanted.length) ask(wanted);
    },
    async of(folder) {
      if (!kept.has(folder)) await asked;
      if (!kept.has(folder)) await ask([folder]);
      used.add(folder);
      return kept.get(folder);
    },
  };
};

/** A tab's Neovim for one copy of the tab bar: `press` runs one press of a view, `command` one command of the
 *  mod, and the keyboard's last pane in each tab is kept from one look at the panes to the next. */
export const tabNvim = (cx) => {
  let busy = false;
  let last = new Map();
  const swept = new Set();
  const tops = keptTops();
  let given = new Map();
  /** Every terminal, with the labels given here, which Herdr does not list at once. */
  const all = () => labeled(terminals(), given);
  /** Labels a terminal as a tab's Neovim, or takes the label off for null. */
  const label = async (terminal, tab) => {
    await must("hc label", hc(["label", terminal, labelOf(tab)]));
    given.set(terminal, tab);
  };
  /** One look at the window: the keyboard's pane is kept, git is asked for the folders that are new, and the Neovim
   *  of a tab that is gone is ended, once. No pane is kept while a press is at work: the Neovim it starts has the
   *  keyboard before it has its label, and would be kept as a shell. */
  const look = () => {
    given = unlisted(terminals(), given);
    if (!busy) {
      last = lastKeyboard(last, panes(), nvimTerminals(all()));
      tops.look(foldersOf(panes(), nvimTerminals(all())));
    }
    for (const terminal of sweep(all(), spaces(), machines())) {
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
  const release = async (terminal) => {
    await label(terminal, null);
    last = lastKeyboard(last, panes(), nvimTerminals(all()));
  };

  /** The shown tab's Neovim, as it is read to be, or null for none: a lost one whose shell is the person's is none.
   *  Only one whose terminal runs a shell is asked whether it is still there. Its terminal is read again once the ping
   *  is answered, as the person may start a program there while it is out. */
  const find = async (tab, socket, clicked) => {
    const first = nvimOf(all(), tab.id)[0];
    if (!first) return null;
    const ping = isDoubtful(first, socket) ? pingOf(await call(socket, PING, PING_MS)) : null;
    const mine = nvimOf(all(), tab.id).find((terminal) => terminal.address === first.address);
    if (!mine) return null;
    const now = panes();
    const pane = now.find((p) => p.terminal === mine.address)?.pane ?? null;
    const isLost = lost(mine, socket, ping);
    const only = pane !== null && keyboardPane(now, tab.id, last, nvimTerminals(all())) === null;
    if (isLost && theirs(mine, clicked, only)) {
      await release(mine.address);
      return null;
    }
    return { terminal: mine.address, pane, focused: pane !== null && focused()?.pane === pane, view: viewOf(now.find((p) => p.pane === pane)?.title), lone: loneIn(now, tab.id, pane), lost: isLost };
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

  /** The folder a press or a link shows Neovim in: the top of the terminal's repo, and for IDE the terminal's own, as
   *  if nvim was typed there. Null, for where Neovim is, in a tab with no shell pane. */
  const placeOf = async ({ view, folder }) => (view === "ide" || folder === null ? folder : tops.of(folder));

  /** The call that shows the view, or opens the link's file, in `dir`. Null, and said, for a name no call can carry. */
  const callOf = ({ view, file }, dir) => {
    try { return file ? openExpr(file.path, file.line, file.column, dir) : goExpr(view, dir); } catch { say(TOAST.name); return null; }
  };

  /** Shows what a job is for, then gives Neovim the keyboard. A Neovim that refuses is left as it is. `job` is what a
   *  press or a link is to show and where: its view or its file, its folder, socket and tab. */
  const go = async (job, terminal, ms = GO_MS) => {
    const expr = callOf(job, await placeOf(job));
    if (expr === null) return;
    const answer = answerOf(await call(job.socket, expr, ms));
    if (!answer.ok) return say(answer.say);
    if (!left(job.tab)) run("pane.focus", { terminal });
  };

  /** Starts a tab's Neovim. Its terminal makes ready what it needs, and it makes the call that shows what the job is for
   *  by itself, once its config is loaded, so nothing is waited on before the pane is there. */
  const start = async (cx, job, unzoom) => {
    const { socket, tab } = job;
    const dir = await placeOf(job);
    const expr = callOf(job, dir);
    if (expr === null || left(tab)) return;
    const started = () => terminals().filter((one) => one.state === "live" && startedOn(one, socket));
    // One that a start left with no label, as a reload of the mod in the middle of a start does, is taken up.
    const found = started().find((one) => !runsShell(one))?.address;
    if (found) {
      await label(found, tab);
      clear(tab);
      return go(job, found);
    }
    const before = panes().map((one) => one.pane);
    if (unzoom) run("pane.zoom", { pane: unzoom });
    run("terminal.open", { argv: nvimArgv(socket, expr), folder: dir, place: placeIn(tab) });
    // The pane is there at once, and its terminal is listed up to half a second later, or never where it has ended by then.
    const terminal = (await wait(cx, 5000, () => panes().find((one) => one.tab === tab && one.terminal && !before.includes(one.pane))))?.terminal;
    if (terminal) clear(tab);
    const pane = () => panes().find((one) => one.terminal === terminal);
    const isShown = () => viewOf(pane()?.title) === (job.view ?? "ide");
    const came = terminal && (await wait(cx, START_MS, () => (!pane() ? "gone" : isShown() && "shown")));
    if (!terminal || came === "gone") {
      const [command, ...args] = checkArgv(socket);
      return say(whyOf(await exec(command, args).catch(() => null)));
    }
    // Herdr's list says what it was started as, so no other that came beside it is taken for Neovim.
    if (!(await wait(cx, 5000, () => started().some((one) => one.address === terminal)))) return say(TOAST.stuck);
    await label(terminal, tab);
    // One whose config never made the call is told by what the call answers now.
    if (came !== "shown") await go(job, terminal, START_MS);
  };

  /** Closes what is left of a lost Neovim, by its terminal, which carries the tab's label, and starts one again. */
  const restart = async (cx, job, unzoom, terminal) => {
    run("terminal.kill", { terminal });
    const gone = () => !terminals().some((t) => t.address === terminal && t.state === "live");
    if (!(await wait(cx, 5000, gone))) return say(TOAST.stuck);
    await start(cx, job, unzoom);
  };

  /** Gives a hidden Neovim its pane at the right again, then shows the view in it. One that does not answer has its pane
   *  by then, where what holds it can be seen. */
  const show = async (cx, job, terminal) => {
    run("terminal.keep", { terminal, place: placeIn(job.tab) });
    if (!(await wait(cx, 5000, () => panes().some((p) => p.terminal === terminal)))) return say(TOAST.stuck);
    clear(job.tab);
    await go(job, terminal);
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
      const now = panes();
      const page = changesOf(now, tab.id);
      const from = keyboardPane(now, tab.id, last, nvimTerminals(all()));
      const nvim = nvimOf(all(), tab.id).find((terminal) => socket && startedOn(terminal, socket)) ?? null;
      const beside = now.find((p) => nvim && p.terminal === nvim.address) ?? null;
      const zoomed = zoomedElsewhere(now, tab.id, page?.pane ?? null);
      const known = page && pagesOf(localStorage.getItem(PAGES))[page.pane];
      const what = pressChanges({ busy: false, machine: space.machine, folder: from?.cwd ?? null, zoomed, changes: page && { ...page, focused: page.focused && dir === null }, lone: loneIn(now, tab.id, page?.pane ?? null), nvim: beside?.pane ?? null, page: known ?? null, dir });
      return { what, page, from, nvim, beside };
    };
    const first = read();
    if (first.what.act === "toast") return say(first.what.say);
    if (first.what.act === "close") {
      if (first.from) run("pane.focus", { pane: first.from.pane });
      return run("pane.close", { pane: first.page.pane });
    }
    // With no shell pane beside it a Neovim is in a folder of its own, which its pane tells, as any shell's does. Its
    // terminal tells the one it was started in.
    const folder = first.from?.cwd ?? (first.page ? null : first.beside?.cwd) ?? null;
    const dir = folder === null ? null : await tops.of(folder);
    if (left(tab.id)) return;
    // The window may be another by now: the page closed by hand, or the terminal.
    const { what, page, from, nvim, beside } = read(dir);
    if (what.act === "toast") return say(what.say);
    if (what.unzoom) run("pane.zoom", { pane: what.unzoom });
    if (what.act === "focus") return give(page.pane);
    if (dir === null) return say(TOAST.folder);
    const old = (page ?? beside)?.pane;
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
    const nvim = socket && space.machine === null ? await find(tab, socket, file?.terminal) : null;
    if (left(tab.id)) return;
    const from = keyboardPane(panes(), tab.id, last, nvimTerminals(all()));
    const folder = file ? file.folder : from?.cwd ?? null;
    const zoomed = zoomedElsewhere(panes(), tab.id, nvim?.pane ?? null);
    const what = decide({ view, busy: false, machine: space.machine, socket, folder, zoomed, nvim });
    if (what.act === "toast") return say(what.say);
    const job = { view, file, folder, socket, tab: tab.id };
    if (what.act === "start") return start(cx, job, what.unzoom);
    if (what.act === "restart") return restart(cx, job, what.unzoom, nvim.terminal);
    if (what.unzoom) run("pane.zoom", { pane: what.unzoom });
    if (what.act === "show") return show(cx, job, nvim.terminal);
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
