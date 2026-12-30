// nvim.js in Node, with no app: a stand-in takes the place of the herdr module, and each case gives it a made-up
// window, with its tabs, panes, terminals and Neovims, and a clock that moves only as a press waits.
// What is held here is what nvim.js does with model.js's decisions: its calls, their order, their guards and what
// they hand on. The words a Neovim answers with are a real one's (nvim/tests/herdr.test.lua).

import { test } from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { HANDOFF, TOAST, checkArgv, nvimArgv } from "./model.js";

// Every call nvim.js takes from herdr. One it comes to take beside these fails the import below, by its name.
const CALLS = ["exec", "focused", "hc", "home", "machines", "notify", "panes", "run", "spaces", "terminals"];
const standIn = `data:text/javascript,${encodeURIComponent(CALLS.map((name) => `export const ${name} = (...given) => globalThis.herdrStandIn.${name}(...given);`).join("\n"))}`;
registerHooks({ resolve: (specifier, context, next) => (specifier === "herdr" ? { url: standIn, shortCircuit: true } : next(specifier, context)) });
const { tabNvim } = await import("./nvim.js");

const HOME = "/Users/someone";
const TAB = "tbfa983bc68a0068b6a297ee15095ef5e1";
const OTHER_TAB = "tb0123456789abcdef0123456789abcdef";
const SOCKETS = `${HOME}/.cache/herdr-ranch-nvim`;
const SOCKET = `${SOCKETS}/${TAB}.sock`;
const REPO = "/work/repo";
const FOLDER = `${REPO}/sub`;

const ASK = `nvim --server ${SOCKET} --remote-expr`;
const PING = `${ASK} 1`;
// A call as it is written, whether it goes through the socket or into the start of a Neovim.
const goCall = (view, dir) => `v:lua.require'herdr'.go('${view}', '${dir}')`;
const openCall = (path, line, column, dir) => `v:lua.require'herdr'.open('${path}', ${line ?? "v:null"}, ${column ?? "v:null"}, '${dir}')`;
const go = (...given) => `${ASK} ${goCall(...given)}`;
const open = (...given) => `${ASK} ${openCall(...given)}`;
// The three things of the shell's: git asked for the tops of some folders, a Neovim started with a call, its label.
const tops = (...folders) => `tops ${folders.join(" ")}`;
const START = (call, folder, place = "right") => `start ${JSON.stringify({ call, folder, place })}`;
const KEYBOARD = (terminal) => `pane.focus ${JSON.stringify({ terminal })}`;
const KEEP = (terminal, place = "right") => `terminal.keep ${JSON.stringify({ terminal, place })}`;
const LABEL = (terminal) => `hc label ${terminal} herdr.nvim=${TAB}`;
const CHECK = `check ${SOCKET}`;

/** The text of a Vim string. */
const unquoted = (word) => word.slice(1, -1).replaceAll("''", "'");
/** The key of the program Herdr reads in a terminal by the words it was started with: of a shell with "$@" in its text it
 *  is the program that follows. */
const programOf = ([first, , text, , next]) => (/(^|\/)nvim$/.test(text?.includes('"$@"') ? next : first) ? "nvim" : "shell");
/** The socket and the call that the words of a start give a Neovim. */
const startOf = (argv) => ({ socket: argv[argv.indexOf("--listen") + 1], call: unquoted(argv.at(-1).replace("let g:herdr_start = ", "")) });

// What a real Neovim writes: for a socket nothing listens on, and for a module its config does not have.
const refusal = (socket) => `E247: Failed to connect to '${socket}': connection refused. Send expression failed.\n`;
const NO_MODULE = "Lua: Vim:E5108: Lua: [string \"v:lua\"]:1: module 'herdr' not found:\n\tno field package.preload['herdr']\n";

const ended = (code, stdout = "", stderr = "") => ({ code, stdout, stderr });

const never = new Promise(() => {});
/** Until all that waits on nothing more has run. */
const settled = () => new Promise((resolve) => setImmediate(resolve));

/** A made-up window with one space of two tabs, the first shown, and the stand-in's calls on it. `log` holds every
 *  call that reaches out, in order, and each toast, but for the folders git is asked about, which are in `asked`. */
const windowOf = (t) => {
  let clock = 0;
  let count = 0;
  t.mock.method(Date, "now", () => clock);
  const hooks = [];
  const w = {
    log: [],
    asked: [],
    toasts: [],
    timers: [],
    timeouts: new Map(),
    spaces: [{ id: "sp1", machine: null, active: true, tabs: [{ id: TAB, active: true }, { id: OTHER_TAB, active: false }] }],
    machines: [{ name: null, layout: "ready" }],
    terminals: [],
    panes: [],
    neovims: new Map(),
    tops: new Map([[FOLDER, REPO], ["/work/other/sub", "/work/other"]]),
    // The mod's own storage, which link.js writes a click into.
    storage: new Map(),
    hasNvim: true,
    // What the shell of a start writes that cannot make it ready, null for one that can.
    trouble: null,
    // Whether a Neovim started from here has the herdr module, whether its config comes to load it and to make the call
    // it is started with, and whether a pane asked for is opened.
    module: true,
    loads: true,
    calls: true,
    opens: true,
    // What happens at the moment a terminal asked for has its pane.
    comes: null,
    // Herdr gives a new page the keyboard, unless this says it has not.
    keyless: false,
    clock: () => clock,
  };

  const shownTab = () => w.spaces.find((space) => space.active).tabs.find((tab) => tab.active).id;
  const paneOf = (terminal) => w.panes.find((pane) => pane.terminal === terminal);
  const focus = (pane) => w.panes.forEach((other) => { other.focused = other === pane; });
  const open = (terminal, tab, cwd) => {
    const pane = { pane: `p-${terminal}`, terminal, tab, cwd, focused: false, zoomed: false };
    w.panes.push(pane);
    return pane;
  };

  /** A terminal with a pane in a tab, which takes the keyboard unless told not to. `runs` is the key of the program
   *  Herdr reads in it now, which is the one it was started as unless told otherwise. */
  w.terminal = (tab, argv, cwd, { labels = {}, pane = true, keyboard = true, runs } = {}) => {
    const terminal = { address: `t${++count}`, argv, state: "live", labels: { "herdr.tab": tab, ...labels }, cwd, program: { key: runs ?? programOf(argv) } };
    w.terminals.push(terminal);
    if (pane) open(terminal.address, tab, cwd);
    if (pane && keyboard) focus(paneOf(terminal.address));
    return terminal;
  };
  w.shell = (tab = TAB, cwd = FOLDER, more) => w.terminal(tab, ["/bin/zsh"], cwd, more);

  /** A tab's Neovim as an earlier press left it: labeled, listening, with its pane or hidden. */
  w.neovim = (tab = TAB, { view = null, cwd = REPO, pane = true, keyboard = true, socket = SOCKET, argv = nvimArgv(socket, goCall("ide", cwd)), runs = "nvim" } = {}) => {
    const terminal = w.terminal(tab, argv, cwd, { labels: { "herdr.nvim": tab }, pane, keyboard, runs });
    w.neovims.set(socket, { terminal: terminal.address, cwd, module: true, view, stopped: false });
    return terminal;
  };
  /** The pane of a tab's changes, as an earlier press left it. */
  w.changes = (tab = TAB, { keyboard = true } = {}) => {
    const pane = { pane: `p-changes${++count}`, terminal: null, mod: "changes-review", tab, focused: false, zoomed: false };
    w.panes.push(pane);
    if (keyboard) focus(pane);
    return pane;
  };
  /** The folder a page was opened for, as the tab bar keeps it, and every one it keeps. */
  w.record = () => JSON.parse(w.storage.get("pages") ?? "{}");
  w.opened = ({ pane }, dir) => w.storage.set("pages", JSON.stringify({ ...w.record(), [pane]: dir }));
  w.pages = (tab = TAB) => w.panes.filter((pane) => pane.mod === "changes-review" && pane.tab === tab).map((pane) => pane.pane);
  /** Gives a terminal or a page the keyboard, as a click does. */
  w.keyboard = (one) => focus(w.panes.find((pane) => pane.pane === one.pane || pane.terminal === one.address));
  /** A terminal of the tab in another repo, below its top, with the keyboard. */
  w.other = () => w.shell(TAB, "/work/other/sub");
  w.select = (tab) => w.spaces[0].tabs.forEach((other) => { other.active = other.id === tab; });

  /** Runs `fn` once, before the first call whose line holds `text` is answered. */
  w.before = (text, fn) => hooks.push({ text, fn, kind: "before" });
  /** Has the first call whose line holds `text` end with 1 and these words. */
  w.fail = (text, stderr) => hooks.push({ text, stderr, kind: "fail" });
  /** Has the first call whose line holds `text` not run at all. */
  w.refuse = (text) => hooks.push({ text, kind: "refuse" });
  const hooked = (line, kind) => {
    const at = hooks.findIndex((hook) => hook.kind === kind && line.includes(hook.text));
    return at < 0 ? null : hooks.splice(at, 1)[0];
  };

  const nvimIn = (terminal) => [...w.neovims.values()].find((one) => terminal !== null && one.terminal === terminal);
  const titleOf = (terminal) => {
    const nvim = nvimIn(terminal);
    // The title is the module's, which has it as soon as the config has loaded it.
    return nvim?.module && w.loads ? `${nvim.view === "files" ? "Files" : "nvim"} · ${nvim.cwd.split("/").pop()}` : "zsh";
  };

  /** One call, done by a Neovim as a real one does it, whether it came through the socket or with its start. */
  const does = (nvim, expr) => {
    const call = /^v:lua\.require'herdr'\.go\('(\w+)', (getcwd\(\)|'.*')\)$/.exec(expr);
    const file = /^v:lua\.require'herdr'\.open\('(.*)', (\d+|v:null), (\d+|v:null), '(.*)'\)$/.exec(expr);
    if (!call && !file) return ended(2, "", "E15: Invalid expression\n");
    if (!nvim.module) return ended(2, "", NO_MODULE);
    if (call && !["files", "ide"].includes(call[1])) return ended(2, "", `E5108: Lua: herdr: no view ${call[1]}\n`);
    if (call) {
      Object.assign(nvim, { view: call[1], cwd: call[2] === "getcwd()" ? nvim.cwd : unquoted(call[2]) });
      return ended(0, call[1] === "ide" ? "" : call[1]);
    }
    // A file opens in a window that holds a file: an open view closes.
    Object.assign(nvim, { view: null, cwd: file[4], file: file[1] });
    return ended(0, nvim.view ?? "");
  };

  /** One question to a Neovim, answered as a real one answers it. */
  const ask = async ([flag, socket, how, expr], timeout) => {
    w.timeouts.set(expr, timeout);
    // The stand-in knows the one way the mod may speak to a Neovim.
    if (flag !== "--server" || how !== "--remote-expr") throw new Error(`nvim ${how}: not answered here`);
    const nvim = w.neovims.get(socket);
    if (!nvim || nvim.gone) return ended(2, "", refusal(socket));
    if (nvim.stopped) {
      clock += timeout;
      throw new Error("timed out");
    }
    return expr === "1" ? ended(0, "1") : does(nvim, expr);
  };

  // What Herdr shows a moment after it is told to do it: not before the press next waits.
  const later = [];
  // The terminals as Herdr lists them, which it does each half second: each that changed since is here as it was then, and
  // as null where it was not there. Its panes are always those of now.
  const listed = new Map();
  const changed = (terminal, was = structuredClone(terminal)) => { if (!listed.has(terminal.address)) listed.set(terminal.address, was); };
  const end = (address) => {
    const terminal = w.terminals.find((one) => one.address === address);
    changed(terminal);
    terminal.state = "exited";
    w.panes = w.panes.filter((pane) => pane.terminal !== address);
    for (const nvim of w.neovims.values()) if (nvim.terminal === address) nvim.gone = true;
  };

  /** How the shell of a start ends that cannot make it ready, and null for one that can: another Neovim may listen on
   *  the socket. */
  const unready = (socket) => {
    if (!w.hasNvim) return ended(127);
    if (w.trouble !== null) return ended(1, "", w.trouble);
    return w.neovims.has(socket) && !w.neovims.get(socket).gone ? ended(3) : null;
  };

  const commands = {
    "terminal.open": ({ argv, folder }) => {
      if (!w.opens) return;
      later.push(() => {
        // It is a Neovim's from the first, as Herdr reads it, and makes the call it is given once its config has loaded
        // the module.
        const terminal = w.terminal(shownTab(), argv, folder);
        changed(terminal, null);
        w.comes?.();
        const { socket, call } = startOf(argv);
        later.push(() => {
          if (unready(socket)) return end(terminal.address);
          const nvim = { terminal: terminal.address, cwd: folder, module: w.module, view: null, stopped: false };
          w.neovims.set(socket, nvim);
          if (w.module && w.loads && w.calls) does(nvim, call);
        });
      });
    },
    "terminal.keep": ({ terminal }) => {
      if (w.opens && !paneOf(terminal)) open(terminal, shownTab(), w.terminals.find((one) => one.address === terminal).cwd);
    },
    "terminal.park": ({ terminal }) => { w.panes = w.panes.filter((pane) => pane.terminal !== terminal); },
    "terminal.kill": ({ terminal }) => later.push(() => end(terminal)),
    "pane.split": ({ pane, mod }) => { if (w.opens && mod === "changes-review") w.changes(w.panes.find((one) => one.pane === pane).tab, { keyboard: !w.keyless }); },
    "pane.close": ({ pane }) => { w.panes = w.panes.filter((one) => one.pane !== pane); },
    "pane.rename": () => {},
    "pane.focus": ({ pane, terminal }) => focus(w.panes.find((one) => one.pane === pane || one.terminal === terminal)),
    "pane.zoom": ({ pane }) => {
      const one = w.panes.find((other) => other.pane === pane);
      one.zoomed = !one.zoomed;
    },
  };

  globalThis.herdrStandIn = {
    home: () => HOME,
    spaces: () => w.spaces,
    machines: () => w.machines,
    // Copies, as Herdr gives: a read before an await is not changed by what happens during it.
    terminals: () => structuredClone(w.terminals.map((one) => (listed.has(one.address) ? listed.get(one.address) : one)).filter(Boolean)),
    panes: () => w.panes.map((pane) => ({ ...pane, cwd: nvimIn(pane.terminal)?.cwd ?? pane.cwd, title: titleOf(pane.terminal) })),
    focused: () => ({ pane: w.panes.find((pane) => pane.focused)?.pane ?? null }),
    notify: ({ title }) => {
      w.toasts.push(title);
      w.log.push(`toast: ${title}`);
      return null;
    },
    run: (name, given = {}) => {
      if (name === "terminal.open") {
        const { socket, call } = startOf(given.argv);
        assert.deepEqual(given.argv, nvimArgv(socket, call));
        w.log.push(START(call, given.folder, given.place));
      } else w.log.push(`${name} ${JSON.stringify(given)}`);
      hooked(name, "before")?.fn();
      commands[name](given);
      return null;
    },
    hc: async ([verb, terminal, label]) => {
      const line = `hc ${verb} ${terminal} ${label}`;
      w.log.push(line);
      await hooked(line, "before")?.fn();
      if (hooked(line, "refuse")) throw new Error("hc: timed out");
      const failure = hooked(line, "fail");
      if (failure) return ended(1, "", failure.stderr);
      const [key, value] = label.split("=");
      const one = w.terminals.find(({ address }) => address === terminal);
      changed(one);
      // `key=` takes the label off.
      if (value === "") delete one.labels[key];
      else one.labels[key] = value;
      return ended(0);
    },
    exec: async (command, given = [], { timeout } = {}) => {
      // Two programs are the shell's: one asks git for the tops of the folders it is given, the other why no Neovim came.
      const words = given.slice(3);
      const isCheck = command === "/bin/sh" && given[1] === checkArgv("")[2];
      const line = command !== "/bin/sh" ? `${command} ${given.join(" ")}` : isCheck ? `check ${words.at(-1)}` : tops(...words);
      (line.startsWith("tops ") ? w.asked : w.log).push(line);
      const hook = hooked(line, "before");
      // A program has not ended before all that does not wait on it has run.
      if (hook) await settled();
      await hook?.fn();
      if (hooked(line, "refuse")) throw new Error(`${command}: it did not run`);
      const failure = hooked(line, "fail");
      if (failure) return ended(1, "", failure.stderr);
      if (command === "nvim") return ask(given, timeout);
      if (isCheck) return unready(words.at(-1)) ?? ended(0);
      if (command === "/bin/sh") return ended(0, words.map((folder) => `${w.tops.get(folder) ?? folder}\0`).join(""));
      throw new Error(`${command}: not found`);
    },
  };

  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: { getItem: (key) => w.storage.get(key) ?? null, setItem: (key, text) => w.storage.set(key, String(text)), removeItem: (key) => w.storage.delete(key) },
  });

  w.cx = {
    timer: { every: (ms, fn) => w.timers.push({ ms, fn }) },
    sleep: async (ms) => {
      const half = Math.floor(clock / 500);
      clock += ms;
      later.splice(0).forEach((show) => show());
      if (Math.floor(clock / 500) > half) listed.clear();
    },
  };
  return w;
};

/** A window whose shown tab has one shell pane, with the keyboard, and the tab bar's copy of nvim.js on it. That has
 *  looked at the window once, as it does each second, but for one that `isNew`, whose first press knows no folder yet. */
const scene = (t, { isNew = false } = {}) => {
  const w = windowOf(t);
  const shell = w.shell();
  const nvim = tabNvim(w.cx);
  if (!isNew) w.timers[0].fn();
  const command = (name) => nvim.command(name, w.cx);
  /** A Cmd-click as link.js hands it over: into the storage, then the mod's command. */
  const link = (over = {}) => {
    w.storage.set(HANDOFF.key, JSON.stringify({ ...WANT, ...over }));
    return command(HANDOFF.command);
  };
  return { w, shell, press: (view) => nvim.press(view, w.cx), command, link };
};

const FILE = `${FOLDER}/./staged.txt`;
const WANT = { path: FILE, line: 2, column: 1, tab: TAB, terminal: "t1", folder: FOLDER };

const count = (w, text) => w.log.filter((line) => line.includes(text)).length;

const CHANGES_PANE = "p-changes2";
const split = (pane, direction, dir) => `pane.split ${JSON.stringify({ pane, direction, mod: "changes-review", props: { dir } })}`;
const named = (pane) => `pane.rename ${JSON.stringify({ pane, name: "Changes" })}`;
const focusOn = (pane) => `pane.focus ${JSON.stringify({ pane })}`;
const closed = (pane) => `pane.close ${JSON.stringify({ pane })}`;
const OTHER_REPO = "/work/other";

// --- a start ---

test("a first press opens Neovim's terminal at the repo's top, with the call that shows the view, and labels it", async (t) => {
  const { w, press } = scene(t);
  await press("files");
  assert.deepEqual(w.log, [START(goCall("files", REPO), REPO), LABEL("t2")]);
  assert.deepEqual([w.toasts, w.neovims.get(SOCKET).view], [[], "files"]);
  assert.equal(w.panes.find((pane) => pane.focused).terminal, "t2");
});

test("no program is waited on before the view of a first press is there: git was asked ahead of it, and the label comes after it", async (t) => {
  const { w, press } = scene(t);
  w.before("hc label", () => never);
  press("files");
  await settled();
  assert.deepEqual([w.log, w.asked], [[START(goCall("files", REPO), REPO), LABEL("t2")], [tops(FOLDER)]]);
  assert.equal(w.neovims.get(SOCKET).view, "files");
});

test("the mod speaks to a Neovim by --remote-expr and no other way", async (t) => {
  const { w, press } = scene(t);
  for (const view of ["files", "ide", "ide", "ide"]) await press(view);
  const asks = w.log.filter((line) => line.startsWith("nvim "));
  assert.equal(asks.length, 2);
  for (const line of asks) assert.match(line, /^nvim --server \S+ --remote-expr /);
});

test("a started Neovim carries the tab's label, so the next press finds it and starts no second one", async (t) => {
  const { w, press } = scene(t);
  await press("files");
  assert.equal(w.terminals[1].labels["herdr.nvim"], TAB);
  await press("ide");
  assert.equal(count(w, "start "), 1);
});

// Herdr lists a terminal and its label up to half a second after they are there.
test("a tab's Neovim is known as soon as it has its pane: a look before its label is listed keeps no pane of it, and the next press hides it", async (t) => {
  const { w, press } = scene(t);
  w.shell(TAB, OTHER_REPO);
  await press("files");
  w.timers[0].fn();
  assert.equal(globalThis.herdrStandIn.terminals()[2].labels["herdr.nvim"], undefined);
  w.log.length = 0;
  await press("files");
  assert.deepEqual(w.log, [focusOn("p-t2"), 'terminal.park {"terminal":"t3"}']);
});

test("a terminal that comes beside a start is not labeled, nor taken for Neovim by the next press", async (t) => {
  const { w, press } = scene(t);
  w.opens = false;
  w.before("terminal.open", () => w.shell(TAB, OTHER_REPO));
  await press("files");
  assert.deepEqual(w.log, [START(goCall("files", REPO), REPO), `toast: ${TOAST.stuck}`]);
  w.opens = true;
  w.log.length = 0;
  await press("files");
  assert.deepEqual(w.log, [START(goCall("files", OTHER_REPO), OTHER_REPO), LABEL("t3")]);
});

test("where another Neovim listens on the socket none comes up beside it, and the press says so", async (t) => {
  const { w, press } = scene(t);
  w.neovims.set(SOCKET, { terminal: null, cwd: REPO, module: true, view: null, stopped: false });
  await press("files");
  assert.deepEqual(w.log, [START(goCall("files", REPO), REPO), CHECK, `toast: ${TOAST.stuck}`]);
  assert.equal(w.neovims.get(SOCKET).terminal, null);
});

test("a Neovim a start left with no label is taken up, none is opened beside it, and the changes go for it", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { keyboard: false }).labels = {};
  w.changes();
  await press("files");
  assert.deepEqual(w.log, [LABEL("t2"), closed("p-changes3"), go("files", REPO), KEYBOARD("t2")]);
});

test("a start whose shell cannot make it ready says what stood in the way, once its pane is gone", async (t) => {
  const { w, press } = scene(t);
  w.trouble = `mkdir: ${SOCKETS}: Permission denied\n`;
  await press("files");
  assert.deepEqual(w.log, [START(goCall("files", REPO), REPO), CHECK, `toast: Neovim: mkdir: ${SOCKETS}: Permission denied`]);
  assert.deepEqual(w.panes.map((pane) => pane.terminal), ["t1"]);
});

test("a start whose label is not set says so, and the next press takes that Neovim up", async (t) => {
  const { w, press } = scene(t);
  w.fail("hc label", "hc: no such terminal\n");
  await press("files");
  assert.deepEqual(w.log, [START(goCall("files", REPO), REPO), LABEL("t2"), "toast: Neovim: hc: no such terminal"]);
  w.log.length = 0;
  await press("files");
  assert.deepEqual(w.log, [LABEL("t2"), go("files", REPO), KEYBOARD("t2")]);
});

test("a step that ends badly and writes nothing is said by its name and how it ended", async (t) => {
  const { w, press } = scene(t);
  w.fail("hc label", "");
  await press("files");
  assert.deepEqual(w.toasts, ["Neovim: hc label ended with 1"]);
});

test("a label that cannot be asked for is said too, and the next press takes that Neovim up", async (t) => {
  const { w, press } = scene(t);
  w.refuse("hc label");
  await press("files");
  assert.deepEqual(w.toasts, ["Neovim: hc: timed out"]);
  await press("files");
  assert.deepEqual(w.log.slice(-3), [LABEL("t2"), go("files", REPO), KEYBOARD("t2")]);
});

test("with no nvim to be found a press says so, at once: its terminal may end before Herdr has listed it", async (t) => {
  const { w, press } = scene(t);
  w.hasNvim = false;
  await press("files");
  assert.deepEqual(w.log, [START(goCall("files", REPO), REPO), CHECK, `toast: ${TOAST.missing}`]);
  assert.deepEqual(w.panes.map((pane) => pane.terminal), ["t1"]);
  assert.ok(w.clock() < 100, `${w.clock()} ms`);
});

test("a start that fails with no way to ask why is said all the same", async (t) => {
  const { w, press } = scene(t);
  w.hasNvim = false;
  w.refuse(CHECK);
  await press("files");
  assert.deepEqual(w.toasts, [TOAST.stuck]);
});

test("a pane that does not open is given five seconds by the clock, then said", async (t) => {
  const { w, press } = scene(t);
  w.opens = false;
  await press("files");
  assert.equal(w.log.at(-1), `toast: ${TOAST.stuck}`);
  assert.equal(count(w, "hc label"), 0);
  assert.ok(w.clock() >= 5000 && w.clock() < 5200, `${w.clock()} ms`);
});

test("a config that never loads the module is waited on for ten seconds by the clock, then the view is asked for", async (t) => {
  const { w, press } = scene(t);
  w.loads = false;
  await press("files");
  assert.ok(w.clock() >= 10000 && w.clock() < 10200, `${w.clock()} ms`);
  assert.deepEqual(w.log, [START(goCall("files", REPO), REPO), LABEL("t2"), go("files", REPO), KEYBOARD("t2")]);
  // It may still be at that, so the call has the time of a start.
  assert.equal(w.timeouts.get(goCall("files", REPO)), 10000);
});

test("a Neovim that comes up without the view it was started for is asked for it", async (t) => {
  const { w, press } = scene(t);
  w.calls = false;
  await press("files");
  assert.deepEqual(w.log, [START(goCall("files", REPO), REPO), LABEL("t2"), go("files", REPO), KEYBOARD("t2")]);
  assert.equal(w.neovims.get(SOCKET).view, "files");
});

test("a Neovim with no herdr module keeps its pane and is said, with no keyboard given", async (t) => {
  const { w, press } = scene(t);
  w.module = false;
  await press("files");
  assert.deepEqual(w.log.slice(-2), [go("files", REPO), `toast: ${TOAST.bare}`]);
  assert.equal(w.panes.length, 2);
});

// No other press works in the meantime.
test("a Neovim that runs is given two seconds for a ping and four for a view", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { runs: "shell" });
  await press("files");
  assert.equal(w.timeouts.get("1"), 2000);
  assert.equal(w.timeouts.get(goCall("files", REPO)), 4000);
});

// --- the top of a repo ---

test("git is asked for the tops of all new folders in one program, ahead of a press, and again for one a press has used", async (t) => {
  const { w, press } = scene(t, { isNew: true });
  w.other();
  const look = async () => { w.timers[0].fn(); await settled(); return w.asked.splice(0); };
  assert.deepEqual(await look(), [tops(FOLDER, `${OTHER_REPO}/sub`)]);
  assert.deepEqual(await look(), []);
  await press("changes");
  assert.deepEqual(w.asked, []);
  assert.deepEqual([await look(), await look()], [[tops(`${OTHER_REPO}/sub`)], []]);
  w.panes[1].cwd = "/work/repo/deep";
  assert.deepEqual(await look(), [tops("/work/repo/deep")]);
  // One that no terminal is in is forgotten, as it may be in another repo once one is again.
  w.panes[1].cwd = `${OTHER_REPO}/sub`;
  assert.deepEqual(await look(), [tops(`${OTHER_REPO}/sub`)]);
});

test("a folder that came to be a repo of its own is one from the second press on, at the latest", async (t) => {
  const { w, press } = scene(t);
  await press("files");
  w.tops.set(FOLDER, FOLDER);
  await press("ide");
  await settled();
  await press("files");
  assert.equal(w.log.at(-2), go("files", FOLDER));
});

test("a git that never answers holds no press in a folder whose top is known", async (t) => {
  const { w, press } = scene(t);
  await press("changes");
  w.before("tops", () => never);
  await press("files");
  assert.deepEqual([w.asked.length, w.neovims.get(SOCKET).view, w.neovims.get(SOCKET).cwd], [2, "files", REPO]);
});

test("where git cannot be run a folder is its own top", async (t) => {
  const { w, press } = scene(t, { isNew: true });
  w.fail("tops", "sh: git: not found");
  await press("files");
  assert.equal(w.log[0], START(goCall("files", FOLDER), FOLDER));
});

test("and so it is where no program can be run", async (t) => {
  const { w, press } = scene(t, { isNew: true });
  w.refuse("tops");
  await press("files");
  assert.equal(w.log[0], START(goCall("files", FOLDER), FOLDER));
});

// --- a press at work ---

test("a press that comes while one is at work is dropped, so two presses start one Neovim", async (t) => {
  const { w, press } = scene(t);
  let release;
  w.before("hc label", () => new Promise((resolve) => { release = resolve; }));
  const first = press("files");
  await settled();
  const held = w.log.length;
  await press("files");
  assert.equal(w.log.length, held);
  release();
  await first;
  assert.equal(count(w, "start "), 1);
});

test("a press that has ended lets the next one work", async (t) => {
  const { w, press } = scene(t);
  await press("files");
  const before = w.log.length;
  await press("files");
  assert.ok(w.log.length > before);
});

test("a press that ended badly lets the next one work too", async (t) => {
  const { w, press } = scene(t);
  w.trouble = "mkdir: no\n";
  await press("files");
  w.trouble = null;
  await press("files");
  assert.deepEqual([w.toasts, w.neovims.get(SOCKET).view], [["Neovim: mkdir: no"], "files"]);
});

// --- a tab that is left ---

test("a press whose tab is left while its Neovim is looked at does nothing more", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { pane: false, runs: "shell" });
  w.before(PING, () => w.select(OTHER_TAB));
  await press("files");
  assert.deepEqual(w.log, [PING]);
});

test("a press whose tab is left before its pane opens opens none, as Herdr would open it in the shown tab", async (t) => {
  const { w, press } = scene(t, { isNew: true });
  w.before("tops", () => w.select(OTHER_TAB));
  await press("files");
  assert.deepEqual(w.log, []);
});

test("a press whose tab is left while the view opens shows the view and leaves the keyboard where it is", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { keyboard: false });
  w.before("go('files'", () => w.select(OTHER_TAB));
  await press("files");
  assert.deepEqual(w.log, [go("files", REPO)]);
});

// --- hide, show and go ---

test("a press on the view Neovim shows, with the keyboard, gives the keyboard back and then hides it", async (t) => {
  const { w, press } = scene(t);
  await press("files");
  w.log.length = 0;
  await press("files");
  assert.deepEqual(w.log, [focusOn("p-t1"), 'terminal.park {"terminal":"t2"}']);
  assert.equal(w.terminals[1].state, "live");
});

// A park of a tab's only pane closes the tab, and the sweep then ends the Neovim with what it has not saved.
test("a press on the view a Neovim alone in its tab shows says so, and hides nothing", async (t) => {
  const w = windowOf(t);
  w.neovim(TAB, { view: "files" });
  await tabNvim(w.cx).press("files", w.cx);
  assert.deepEqual(w.log, [`toast: ${TOAST.lone}`]);
  assert.deepEqual(w.panes.map((pane) => pane.terminal), ["t1"]);
});

test("a hide gives the keyboard back to the pane the press came from, of two shell panes", async (t) => {
  const { w, press } = scene(t);
  w.shell();
  await press("files");
  await press("files");
  assert.equal(count(w, 'pane.focus {"pane":"p-t2"}'), 1);
});

test("no pane is kept while a press is at work: a started Neovim has the keyboard before it has its label", async (t) => {
  const { w, press } = scene(t);
  w.shell();
  w.comes = () => w.timers[0].fn();
  await press("files");
  await press("files");
  assert.equal(count(w, 'pane.focus {"pane":"p-t2"}'), 1);
});

test("a press with Neovim hidden gives it its pane at the right, then shows the view and gives it the keyboard", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { pane: false });
  await press("files");
  assert.deepEqual(w.log, [KEEP("t2"), go("files", REPO), KEYBOARD("t2")]);
});

test("a hidden Neovim whose pane does not come back in five seconds is said, and no view is asked for", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { pane: false });
  w.opens = false;
  await press("files");
  assert.deepEqual(w.log, [KEEP("t2"), `toast: ${TOAST.stuck}`]);
});

test("a press of a view shows it in a Neovim that is shown without it, with nothing hidden and no pane asked for", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { view: null });
  await press("files");
  assert.deepEqual(w.log, [go("files", REPO), KEYBOARD("t2")]);
});

test("a press while Herdr names nothing that has the keyboard shows the view and hides nothing", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { view: "files" });
  globalThis.herdrStandIn.focused = () => null;
  await press("files");
  assert.deepEqual(w.log, [go("files", REPO), KEYBOARD("t2")]);
});

test("a press from a pane in another repo hands that repo's top to the view", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { view: "files", keyboard: false });
  w.shell(TAB, "/work/second/deep");
  w.tops.set("/work/second/deep", "/work/second");
  await press("files");
  assert.equal(w.log.at(-2), go("files", "/work/second"));
});

test("a folder outside a repo is handed on as it is", async (t) => {
  const { w, press } = scene(t, { isNew: true });
  w.tops.clear();
  await press("files");
  assert.equal(w.log[0], START(goCall("files", FOLDER), FOLDER));
});

test("a press of IDE starts Neovim in the terminal's own folder, not at the top of its repo", async (t) => {
  const { w, press } = scene(t);
  await press("ide");
  assert.deepEqual(w.log, [START(goCall("ide", FOLDER), FOLDER), LABEL("t2")]);
});

test("a press of IDE from a view shows Neovim with none, and a second press hides it", async (t) => {
  const { w, press } = scene(t);
  await press("files");
  await press("ide");
  assert.deepEqual(w.log.slice(-2), [go("ide", FOLDER), KEYBOARD("t2")]);
  await press("ide");
  assert.equal(w.log.at(-1), 'terminal.park {"terminal":"t2"}');
  assert.equal(count(w, "terminal.kill"), 0);
});

test("the mod's command ide is a press of IDE", async (t) => {
  const w = windowOf(t);
  w.shell();
  await tabNvim(w.cx).command("ide", w.cx);
  assert.equal(w.log[0], START(goCall("ide", FOLDER), FOLDER));
});

test("a folder with a ' in its name travels with the quote doubled", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { view: "files", keyboard: false });
  w.shell(TAB, "/work/it's");
  await press("files");
  assert.equal(w.log.at(-2), go("files", "/work/it''s"));
  assert.equal(w.neovims.get(SOCKET).cwd, "/work/it's");
});

test("a folder with a control character in its name is refused and said, and nothing is asked of Neovim or started with it", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { view: null, keyboard: false });
  w.shell(TAB, "/work/a\nb");
  await press("files");
  assert.deepEqual(w.log, [`toast: ${TOAST.name}`]);
  w.terminals[1].state = "exited";
  await press("files");
  assert.deepEqual(w.log, [`toast: ${TOAST.name}`, `toast: ${TOAST.name}`]);
});

test("a Neovim with no shell pane beside it shows the view in the folder it is in", async (t) => {
  const w = windowOf(t);
  w.neovim(TAB, { view: null, cwd: "/work/own" });
  await tabNvim(w.cx).press("files", w.cx);
  assert.deepEqual(w.log, [`${ASK} v:lua.require'herdr'.go('files', getcwd())`, KEYBOARD("t1")]);
  assert.equal(w.neovims.get(SOCKET).cwd, "/work/own");
});

test("a tab zoomed on another pane has its zoom ended before Neovim's pane opens", async (t) => {
  const { w, press } = scene(t);
  w.panes[0].zoomed = true;
  await press("files");
  assert.deepEqual(w.log, ['pane.zoom {"pane":"p-t1"}', START(goCall("files", REPO), REPO), LABEL("t2")]);
  assert.equal(w.panes[0].zoomed, false);
});

test("and before a hidden Neovim gets its pane again", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { pane: false });
  w.panes[0].zoomed = true;
  await press("files");
  assert.deepEqual(w.log.slice(0, 2), ['pane.zoom {"pane":"p-t1"}', KEEP("t2")]);
});

// --- what goes wrong ---

test("a press in a space of another machine says so and reaches for nothing", async (t) => {
  const { w, press } = scene(t);
  w.spaces[0].machine = "vps";
  await press("files");
  assert.deepEqual(w.log, [`toast: ${TOAST.remote}`]);
});

test("a hidden Neovim that does not answer in time gets its pane at the right again, and then is said", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { pane: false });
  w.neovims.get(SOCKET).stopped = true;
  await press("files");
  assert.deepEqual(w.log, [KEEP("t2"), go("files", REPO), `toast: ${TOAST.silent}`]);
  assert.equal(w.terminals[1].state, "live");
  assert.equal(w.panes.length, 2);
});

// The socket's file removed by hand: no call reaches a Neovim that runs on, with what it has not saved.
test("a hidden Neovim that still runs and whose socket refuses gets its pane and is said, and nothing is ended", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { pane: false });
  w.neovims.get(SOCKET).gone = true;
  await press("files");
  assert.deepEqual(w.log, [KEEP("t2"), go("files", REPO), `toast: ${TOAST.silent}`]);
  assert.equal(w.terminals[1].state, "live");
});

test("a shown Neovim that still runs and whose socket refuses is said, and nothing is ended", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { view: "files" });
  w.neovims.get(SOCKET).gone = true;
  await press("ide");
  assert.deepEqual(w.log, [go("ide", FOLDER), `toast: ${TOAST.silent}`]);
  assert.equal(w.terminals[1].state, "live");
});

test("a shown Neovim that does not answer in time is said, and nothing of it is closed", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { view: "files" });
  w.neovims.get(SOCKET).stopped = true;
  await press("ide");
  assert.deepEqual(w.log, [go("ide", FOLDER), `toast: ${TOAST.silent}`]);
  assert.equal(w.panes.length, 2);
});

test("a Neovim that does not answer is hidden as any by a press on the view it shows, as nothing is asked of it", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { view: "files" });
  w.neovims.get(SOCKET).stopped = true;
  await press("files");
  assert.deepEqual(w.log, [focusOn("p-t1"), 'terminal.park {"terminal":"t2"}']);
});

test("a Neovim of before an update of the mod, started by other words, is the tab's all the same", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { pane: false, argv: ["nvim", "--listen", SOCKET] });
  await press("files");
  assert.deepEqual(w.log, [KEEP("t2"), go("files", REPO), KEYBOARD("t2")]);
});

test("a Neovim that Herdr still reads as the shell that started it is asked, and nothing of it is ended", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { view: "files", runs: "shell" });
  await press("files");
  assert.deepEqual(w.log, [PING, focusOn("p-t1"), 'terminal.park {"terminal":"t2"}']);
});

test("a shell under the tab's label is closed by its terminal, waited on, and a Neovim started in its place", async (t) => {
  const { w, press } = scene(t);
  w.terminal(TAB, ["/bin/zsh"], FOLDER, { labels: { "herdr.nvim": TAB }, keyboard: false });
  await press("files");
  assert.deepEqual(w.log, ['terminal.kill {"terminal":"t2"}', START(goCall("files", REPO), REPO), LABEL("t3")]);
});

test("the shell in a lost Neovim's place is ended and waited on until it is gone, so the start takes up no terminal that is ending", async (t) => {
  const { w, press } = scene(t);
  w.terminal(TAB, nvimArgv(SOCKET, goCall("ide", REPO)), REPO, { labels: { "herdr.nvim": TAB }, runs: "shell", keyboard: false });
  await press("files");
  assert.deepEqual(w.log, [PING, 'terminal.kill {"terminal":"t2"}', START(goCall("files", REPO), REPO), LABEL("t3")]);
  assert.equal(w.terminals[1].state, "exited");
});

// Once the person uses that shell it is theirs: a kill would end what they do there.

/** The shell Herdr puts where a tab's Neovim was lost: the same address and labels, under the shell's own words. */
const leftover = (w, more) => w.terminal(TAB, ["/bin/zsh", "-l"], FOLDER, { labels: { "herdr.nvim": TAB }, ...more });
const LEFT = (address) => `hc label ${address} herdr.nvim=`;

test("a link clicked in the shell a lost Neovim left ends no shell: its label goes, and the file opens in a Neovim beside it", async (t) => {
  const { w, link } = scene(t);
  leftover(w);
  await link({ terminal: "t2" });
  assert.deepEqual(w.log, [LEFT("t2"), START(openCall(FILE, 2, 1, REPO), REPO), LABEL("t3")]);
  assert.deepEqual(w.terminals.map((terminal) => terminal.state), ["live", "live", "live"]);
});

test("so does one clicked there when that shell is the tab's only pane, which a kill would take the tab with", async (t) => {
  const w = windowOf(t);
  leftover(w);
  const nvim = tabNvim(w.cx);
  w.storage.set(HANDOFF.key, JSON.stringify({ ...WANT, terminal: "t1" }));
  await nvim.command(HANDOFF.command, w.cx);
  assert.deepEqual(w.log, [LEFT("t1"), START(openCall(FILE, 2, 1, REPO), REPO), LABEL("t2")]);
  assert.equal(w.neovims.get(SOCKET).file, FILE);
  assert.equal(w.panes.length, 2);
});

test("a press ends no shell a lost Neovim left while another program runs in it", async (t) => {
  const { w, press } = scene(t);
  leftover(w, { keyboard: false, runs: "claude" });
  await press("files");
  assert.deepEqual(w.log, [LEFT("t2"), START(goCall("files", REPO), REPO), LABEL("t3")]);
});

test("nor one in which the person starts a program while the ping is out", async (t) => {
  const { w, press } = scene(t);
  const shell = w.terminal(TAB, nvimArgv(SOCKET, goCall("ide", REPO)), REPO, { labels: { "herdr.nvim": TAB }, runs: "shell", keyboard: false });
  w.before(PING, () => { shell.program.key = "claude"; });
  await press("files");
  assert.deepEqual([w.log[0], count(w, "terminal.kill"), shell.state], [PING, 0, "live"]);
});

test("a press from that shell, with the keyboard in it, is for its folder", async (t) => {
  const { w, press } = scene(t);
  w.tops.set("/work/other", "/work/other");
  leftover(w, { runs: "claude" });
  w.panes[1].cwd = "/work/other";
  await press("files");
  assert.equal(w.log[1], START(goCall("files", "/work/other"), "/work/other"));
});

test("a press in a tab whose one shell is what a lost Neovim left starts a Neovim beside it, in that shell's folder", async (t) => {
  const w = windowOf(t);
  leftover(w);
  await tabNvim(w.cx).press("files", w.cx);
  assert.deepEqual(w.log, [LEFT("t1"), START(goCall("files", REPO), REPO), LABEL("t2")]);
});

test("a press leaves the hidden shell a lost Neovim left its label in a tab with no shell pane, so it still ends with its tab", async (t) => {
  const w = windowOf(t);
  leftover(w, { pane: false });
  await tabNvim(w.cx).press("files", w.cx);
  assert.deepEqual(w.log, [`toast: ${TOAST.folder}`]);
});

test("a shell left to the person is a shell from then on: the next press finds the new Neovim, and a zoom on that shell is ended", async (t) => {
  const { w, press, link } = scene(t);
  leftover(w);
  w.panes[1].zoomed = true;
  await link({ terminal: "t2" });
  assert.equal(count(w, 'pane.zoom {"pane":"p-t2"}'), 1);
  w.log.length = 0;
  await press("files");
  assert.deepEqual(w.log, [go("files", REPO), KEYBOARD("t3")]);
});

test("so is one whose label the person took off, though it was given here: once Herdr lists a label its word counts", async (t) => {
  const { w, press } = scene(t);
  await press("files");
  await w.cx.sleep(500);
  w.timers[0].fn();
  const [, left] = w.terminals;
  w.neovims.get(SOCKET).gone = true;
  left.program.key = "shell";
  delete left.labels["herdr.nvim"];
  await press("files");
  assert.deepEqual([count(w, "terminal.kill"), left.state, w.terminals[2].labels["herdr.nvim"]], [0, "live", TAB]);
});

test("a shell left to the person is not taken for the Neovim a start waits for, whatever words it was started with", async (t) => {
  const { w, link } = scene(t);
  w.terminal(TAB, nvimArgv(SOCKET, goCall("ide", REPO)), REPO, { labels: { "herdr.nvim": TAB }, runs: "shell" });
  await link({ terminal: "t2" });
  assert.deepEqual(w.log, [PING, LEFT("t2"), START(openCall(FILE, 2, 1, REPO), REPO), LABEL("t3")]);
});

test("a link clicked in another pane closes the shell a lost Neovim left as a press does", async (t) => {
  const { w, link } = scene(t);
  leftover(w, { keyboard: false });
  await link();
  assert.deepEqual(w.log, ['terminal.kill {"terminal":"t2"}', START(openCall(FILE, 2, 1, REPO), REPO), LABEL("t3")]);
});

test("a label that does not come off is said, and no Neovim is started beside the shell", async (t) => {
  const { w, link } = scene(t);
  leftover(w);
  w.fail("hc label", "no such terminal\n");
  await link({ terminal: "t2" });
  assert.deepEqual(w.log, [LEFT("t2"), "toast: Neovim: no such terminal"]);
});

test("a press in a tab with no shell pane and no Neovim says it has no folder", async (t) => {
  const w = windowOf(t);
  await tabNvim(w.cx).press("files", w.cx);
  assert.deepEqual(w.log, [`toast: ${TOAST.folder}`]);
});

// --- the look, once a second ---

test("the window is looked at once a second", (t) => {
  const { w } = scene(t);
  assert.deepEqual(w.timers.map((timer) => timer.ms), [1000]);
});

test("a look ends the hidden Neovim of a tab that is gone, once, and no other terminal", (t) => {
  const { w } = scene(t);
  w.neovim(TAB, { pane: false });
  w.neovim("tbgone", { pane: false, socket: `${SOCKETS}/tbgone.sock` });
  w.timers[0].fn();
  w.timers[0].fn();
  assert.deepEqual(w.log, ['terminal.kill {"terminal":"t3"}']);
});

// --- a command of the mod ---

test("the command of a view is a press of it", async (t) => {
  const { w, command } = scene(t);
  await command("files");
  assert.equal(w.log[0], START(goCall("files", REPO), REPO));
  await command("ide");
  assert.equal(w.log.at(-2), go("ide", FOLDER));
});

test("a command that is none of the mod's does nothing", async (t) => {
  const { w, command } = scene(t);
  for (const name of ["focus", "", "file", "hide", undefined]) await command(name);
  assert.deepEqual(w.log, []);
});

// --- a link ---

test("a link starts Neovim as a press does, at the top of the clicked terminal's repo, with the call that opens the file at its line and column", async (t) => {
  const { w, link } = scene(t);
  await link();
  assert.deepEqual(w.log, [START(openCall(FILE, 2, 1, REPO), REPO), LABEL("t2")]);
  assert.deepEqual(w.toasts, []);
  assert.equal(w.neovims.get(SOCKET).file, FILE);
});

test("a link with no line and no column asks for neither", async (t) => {
  const { w, link } = scene(t);
  w.neovim(TAB, { keyboard: false });
  await link({ line: null, column: null });
  assert.equal(w.log.at(-2), open(FILE, null, null, REPO));
});

test("a link gives a hidden Neovim its pane again, then opens the file", async (t) => {
  const { w, link } = scene(t);
  w.neovim(TAB, { pane: false });
  await link();
  assert.deepEqual(w.log, [KEEP("t2"), open(FILE, 2, 1, REPO), KEYBOARD("t2")]);
});

for (const view of ["files", "ide", null]) {
  test(`a link never hides a Neovim: one shown with the keyboard, on ${view ?? "no view"}, opens the file and keeps its pane`, async (t) => {
    const { w, link } = scene(t);
    w.neovim(TAB, { view });
    await link();
    assert.deepEqual(w.log, [open(FILE, 2, 1, REPO), KEYBOARD("t2")]);
    assert.equal(w.panes.length, 2);
  });
}

test("a link takes its folder from the terminal that was clicked, not from the pane that last had the keyboard", async (t) => {
  const { w, link } = scene(t);
  w.tops.set("/work/other/deep", "/work/other");
  await link({ path: "/work/other/deep/a.txt", folder: "/work/other/deep" });
  assert.equal(w.log[0], START(openCall("/work/other/deep/a.txt", 2, 1, "/work/other"), "/work/other"));
});

// Herdr reads a terminal's folder as it is now, so for a click in Neovim's own pane it is the one Neovim is in.
test("a link opens a file in a tab with no shell pane beside its Neovim, in the clicked terminal's folder", async (t) => {
  const w = windowOf(t);
  w.neovim(TAB);
  w.storage.set(HANDOFF.key, JSON.stringify(WANT));
  await tabNvim(w.cx).command(HANDOFF.command, w.cx);
  assert.deepEqual(w.log, [open(FILE, 2, 1, REPO), KEYBOARD("t1")]);
});

test("a link's quote travels doubled, in the path and in the folder", async (t) => {
  const { w, link } = scene(t);
  w.neovim(TAB, { keyboard: false });
  w.tops.set("/work/it's", "/work/it's");
  await link({ path: "/work/it's/a 'b'.txt", folder: "/work/it's" });
  assert.equal(w.log.at(-2), open("/work/it''s/a ''b''.txt", 2, 1, "/work/it''s"));
});

test("a link for a tab that is no longer the shown one does nothing", async (t) => {
  const { w, link } = scene(t);
  await link({ tab: OTHER_TAB });
  assert.deepEqual(w.log, []);
});

test("a link whose tab is left while its Neovim is asked opens no pane and gives no keyboard", async (t) => {
  const { w, link } = scene(t);
  w.neovim(TAB, { pane: false, runs: "shell" });
  w.before(PING, () => w.select(OTHER_TAB));
  await link();
  assert.deepEqual(w.log, [PING]);
});

test("a click is taken out of the storage as it is read, so no later command opens it again", async (t) => {
  const { w, link, command } = scene(t);
  w.neovim(TAB, { keyboard: false });
  await link();
  assert.equal(w.storage.has(HANDOFF.key), false);
  const calls = w.log.length;
  await command(HANDOFF.command);
  assert.equal(w.log.length, calls);
});

test("a key's command opens no click that was left in the storage", async (t) => {
  const { w, command } = scene(t);
  w.neovim();
  w.storage.set(HANDOFF.key, JSON.stringify(WANT));
  await command("files");
  assert.equal(count(w, ".open("), 0);
  assert.equal(count(w, ".go("), 1);
});

test("the command with nothing handed over, or with what is no click, does nothing", async (t) => {
  const { w, command } = scene(t);
  await command(HANDOFF.command);
  w.storage.set(HANDOFF.key, "{");
  await command(HANDOFF.command);
  w.storage.set(HANDOFF.key, JSON.stringify({ ...WANT, path: "staged.txt" }));
  await command(HANDOFF.command);
  assert.deepEqual(w.log, []);
  assert.equal(w.storage.has(HANDOFF.key), false);
});

test("a link that comes while a press is at work is dropped, and its click is not kept for later", async (t) => {
  const { w, press, link } = scene(t);
  let dropped;
  w.before("hc label", () => { dropped = link(); });
  await press("files");
  await dropped;
  assert.deepEqual(w.log, [START(goCall("files", REPO), REPO), LABEL("t2")]);
  assert.equal(w.storage.has(HANDOFF.key), false);
});

test("a press that comes while a link is at work is dropped", async (t) => {
  const { w, press, link } = scene(t);
  let dropped;
  w.before("hc label", () => { dropped = press("files"); });
  await link();
  await dropped;
  assert.deepEqual(w.log, [START(openCall(FILE, 2, 1, REPO), REPO), LABEL("t2")]);
});

test("a link to what Neovim says is no file says what Neovim said", async (t) => {
  const { w, link } = scene(t);
  w.neovim(TAB, { keyboard: false });
  w.fail(".open(", `Lua: Vim:E5108: Lua: herdr: no file ${FILE}\nstack traceback:\n`);
  await link();
  assert.deepEqual(w.toasts, [`Neovim: herdr: no file ${FILE}`]);
  assert.equal(count(w, "pane.focus"), 0);
});

test("a link meets a Neovim that does not answer as a press does: its pane again, and the toast", async (t) => {
  const { w, link } = scene(t);
  w.neovim(TAB, { pane: false });
  w.neovims.get(SOCKET).stopped = true;
  await link();
  assert.deepEqual(w.log, [KEEP("t2"), open(FILE, 2, 1, REPO), `toast: ${TOAST.silent}`]);
});

test("a link speaks to Neovim by --remote-expr and no other way", async (t) => {
  const { w, link } = scene(t);
  await link();
  await link({ line: null });
  const asks = w.log.filter((line) => line.startsWith("nvim "));
  assert.equal(asks.length, 1);
  for (const line of asks) assert.match(line, /^nvim --server \S+ --remote-expr /);
});

// --- the changes ---

test("a press of Changes opens their pane at the right of the shell, on the top of its repo, and gives it the keyboard", async (t) => {
  const { w, press } = scene(t);
  await press("changes");
  assert.deepEqual(w.log, [split("p-t1", "right", REPO), named(CHANGES_PANE)]);
  assert.equal(w.panes.find((pane) => pane.focused).pane, CHANGES_PANE);
});

test("a page that has the keyboard as it opens is not given it again, which would take it out of the page's hands, and one that has not is", async (t) => {
  const { w, press } = scene(t);
  await press("changes");
  assert.equal(count(w, "pane.focus"), 0);
  w.other();
  w.keyless = true;
  await press("changes");
  assert.equal(w.log.at(-1), focusOn("p-changes4"));
});

test("with no shell beside it the changes of a press are those of the repo Neovim is in now, not of the one it was started in", async (t) => {
  const { w, press } = scene(t);
  await press("files");
  w.other();
  await press("files");
  w.panes = w.panes.filter((pane) => pane.terminal === "t2");
  await press("changes");
  assert.equal(w.log.find((line) => line.startsWith("pane.split")), split("p-t2", "down", OTHER_REPO));
});

test("the changes open beside the terminal that last had the keyboard, where another mod's pane has it", async (t) => {
  const { w, press } = scene(t);
  const board = { pane: "p-board", terminal: null, mod: "board", tab: TAB, focused: false, zoomed: false };
  w.panes.push(board);
  w.keyboard(board);
  await press("changes");
  assert.deepEqual(w.log, [split("p-t1", "right", REPO), named(w.pages()[0])]);
});

test("a shell that has the label of the tab's Neovim is not one, and no press of Changes hides it", async (t) => {
  const { w, press } = scene(t);
  w.terminal(TAB, ["/bin/zsh"], REPO, { labels: { "herdr.nvim": TAB }, keyboard: false });
  await press("changes");
  assert.deepEqual(w.log, [split("p-t1", "right", REPO), named(w.pages()[0])]);
});

test("the mod's command changes is a press of Changes", async (t) => {
  const { w, command } = scene(t);
  await command("changes");
  assert.equal(w.log[0], split("p-t1", "right", REPO));
});

test("the changes take the place of a shown Neovim: their pane opens under its own, and then it is hidden, running", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { view: "files" });
  await press("changes");
  assert.deepEqual(w.log, [split("p-t2", "down", REPO), named("p-changes3"), 'terminal.park {"terminal":"t2"}']);
});

test("a Neovim stays where it is when the pane of the changes does not open, and the press says so", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { view: "files" });
  w.opens = false;
  await press("changes");
  assert.deepEqual(w.log, [split("p-t2", "down", REPO), `toast: ${TOAST.noChanges}`]);
});

test("a press of Changes with the keyboard in them gives it back and closes them", async (t) => {
  const { w, press } = scene(t);
  await press("changes");
  w.log.length = 0;
  await press("changes");
  assert.deepEqual(w.log, [focusOn("p-t1"), `pane.close {"pane":"${CHANGES_PANE}"}`]);
});

test("a press of Changes with the keyboard elsewhere gives it to them, and ends a zoom on another pane first", async (t) => {
  const { w, press } = scene(t);
  w.opened(w.changes(TAB, { keyboard: false }), REPO);
  await press("changes");
  assert.deepEqual(w.log, [focusOn(CHANGES_PANE)]);
  w.log.length = 0;
  w.panes.forEach((pane) => Object.assign(pane, { focused: pane.terminal === "t1", zoomed: pane.terminal === "t1" }));
  await press("changes");
  assert.deepEqual(w.log, ['pane.zoom {"pane":"p-t1"}', focusOn(CHANGES_PANE)]);
});

test("a press of Changes from a terminal in another repo opens that repo's page in the place of the shown one, which goes only then", async (t) => {
  const { w, press } = scene(t);
  await press("changes");
  w.other();
  w.log.length = 0;
  await press("changes");
  assert.deepEqual(w.log, [split(CHANGES_PANE, "down", OTHER_REPO), named("p-changes4"), closed(CHANGES_PANE)]);
  assert.deepEqual(w.pages(), ["p-changes4"]);
});

test("the shown page stays when the one of another repo does not come, and the press says so", async (t) => {
  const { w, press } = scene(t);
  await press("changes");
  w.other();
  w.log.length = 0;
  w.opens = false;
  await press("changes");
  assert.deepEqual(w.log, [split(CHANGES_PANE, "down", OTHER_REPO), `toast: ${TOAST.noChanges}`]);
  assert.deepEqual(w.pages(), [CHANGES_PANE]);
});

test("the folder a page was opened for is known to a tab bar that starts again", async (t) => {
  const { w, shell, press } = scene(t);
  await press("changes");
  w.keyboard(shell);
  w.log.length = 0;
  await tabNvim(w.cx).press("changes", w.cx);
  assert.deepEqual(w.log, [focusOn(CHANGES_PANE)]);
});

test("a page with no folder on record is taken for another repo's: one the tab bar knows takes its place", async (t) => {
  const { w, press } = scene(t);
  w.changes(TAB, { keyboard: false });
  await press("changes");
  assert.deepEqual(w.log, [split(CHANGES_PANE, "down", REPO), named("p-changes3"), closed(CHANGES_PANE)]);
  assert.deepEqual(w.record(), { "p-changes3": REPO });
});

test("a tab that has two pages is left with the new one alone, and the record is the new one's", async (t) => {
  const { w, press } = scene(t);
  w.opened(w.changes(TAB, { keyboard: false }), "/work/first");
  w.changes(TAB, { keyboard: false });
  await press("changes");
  assert.deepEqual(w.log, [split(CHANGES_PANE, "down", REPO), named("p-changes4"), closed(CHANGES_PANE), closed("p-changes3")]);
  assert.deepEqual([w.pages(), w.record()], [["p-changes4"], { "p-changes4": REPO }]);
});

test("a page that is closed by hand while git is asked is opened again beside the terminal", async (t) => {
  const { w, press } = scene(t, { isNew: true });
  w.opened(w.changes(TAB, { keyboard: false }), REPO);
  w.before("tops", () => { w.panes = w.panes.filter((pane) => pane.pane !== CHANGES_PANE); });
  await press("changes");
  assert.deepEqual(w.log, [split("p-t1", "right", REPO), named("p-changes3")]);
});

test("a page that gets the keyboard while git is asked is not closed: the press was not made in it", async (t) => {
  const { w, press } = scene(t, { isNew: true });
  const page = w.changes(TAB, { keyboard: false });
  w.opened(page, REPO);
  w.before("tops", () => w.keyboard(page));
  await press("changes");
  assert.deepEqual(w.log, []);
  w.other();
  w.before("tops", () => w.keyboard(page));
  await press("changes");
  assert.deepEqual([w.log[0], w.pages()], [split(CHANGES_PANE, "down", OTHER_REPO), ["p-changes4"]]);
});

test("the record of a page that is gone is dropped as the next one is written", async (t) => {
  const { w, press } = scene(t);
  const elsewhere = w.changes(OTHER_TAB, { keyboard: false });
  w.opened(elsewhere, "/work/elsewhere");
  w.opened({ pane: "p-gone" }, "/work/gone");
  await press("changes");
  assert.deepEqual(w.record(), { [elsewhere.pane]: "/work/elsewhere", "p-changes3": REPO });
});

test("a terminal outside a repo has the page of its own folder", async (t) => {
  const { w, press } = scene(t);
  w.shell(TAB, "/tmp/plain");
  await press("changes");
  w.keyboard(w.terminals[1]);
  w.log.length = 0;
  await press("changes");
  assert.deepEqual(w.log, [focusOn("p-changes3")]);
});

test("a press from a folder below the page's top gives the page the keyboard", async (t) => {
  const { w, press } = scene(t);
  w.opened(w.changes(TAB, { keyboard: false }), REPO);
  await press("changes");
  assert.deepEqual([w.log.at(-1), w.pages()], [focusOn(CHANGES_PANE), [CHANGES_PANE]]);
});

test("a press in a tab with no terminal gives the page the keyboard, whatever it was opened for", async (t) => {
  for (const dir of [null, OTHER_REPO]) {
    const w = windowOf(t);
    const page = w.changes(TAB, { keyboard: false });
    if (dir) w.opened(page, dir);
    await tabNvim(w.cx).press("changes", w.cx);
    assert.deepEqual(w.log, [focusOn(page.pane)]);
  }
});

test("a page that is zoomed keeps its zoom as a press gives it the keyboard", async (t) => {
  const { w, press } = scene(t);
  const page = w.changes(TAB, { keyboard: false });
  w.opened(page, REPO);
  page.zoomed = true;
  await press("changes");
  assert.deepEqual(w.log, [focusOn(page.pane)]);
});

test("with a Neovim and another repo's page in the tab the new page takes that page's place, and both of them go", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { keyboard: false });
  const page = w.changes(TAB, { keyboard: false });
  w.opened(page, OTHER_REPO);
  await press("changes");
  assert.equal(w.log[0], split(page.pane, "down", REPO));
  assert.deepEqual([w.pages().includes(page.pane), w.pages().length, w.panes.length], [false, 1, 2]);
});

test("a press of Changes whose terminal is closed while git is asked says the tab has no folder, and opens nothing", async (t) => {
  const { w, press } = scene(t, { isNew: true });
  w.before("tops", () => { w.panes = []; });
  await press("changes");
  assert.deepEqual(w.log, [`toast: ${TOAST.folder}`]);
});

test("a Neovim that takes the place of the changes closes every page of the tab", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { pane: false });
  w.changes(TAB, { keyboard: false });
  w.changes();
  await press("files");
  assert.deepEqual(w.pages(), []);
});

test("changes that are alone in their tab are not closed, as the tab would go with them", async (t) => {
  const w = windowOf(t);
  w.changes();
  await tabNvim(w.cx).press("changes", w.cx);
  assert.deepEqual(w.log, [`toast: ${TOAST.loneChanges}`]);
});

test("beside a Neovim alone the changes are of the repo it is in, and take its place, whether or not it answers", async (t) => {
  const w = windowOf(t);
  w.neovim(TAB, { cwd: FOLDER });
  w.neovims.get(SOCKET).stopped = true;
  await tabNvim(w.cx).press("changes", w.cx);
  assert.deepEqual(w.log, [split("p-t1", "down", REPO), named("p-changes2"), 'terminal.park {"terminal":"t1"}']);
});

test("the changes of another tab are not the shown tab's: a press opens its own", async (t) => {
  const { w, press } = scene(t);
  w.changes(OTHER_TAB, { keyboard: false });
  await press("changes");
  assert.equal(w.log[0], split("p-t1", "right", REPO));
});

test("a press of Changes whose tab is left while git is asked opens nothing", async (t) => {
  const { w, press } = scene(t, { isNew: true });
  w.before("tops", () => w.select(OTHER_TAB));
  await press("changes");
  assert.deepEqual(w.log, []);
});

test("a press of Changes that ends where no rule foresaw it says so in their name, and not in Neovim's", async (t) => {
  const { w, press } = scene(t);
  globalThis.herdrStandIn.run = () => { throw new Error("no such pane"); };
  await press("changes");
  assert.deepEqual(w.toasts, ["Changes: no such pane"]);
});

test("a press of Changes in a tab with no terminal, no Neovim and no page says it has no folder", async (t) => {
  const w = windowOf(t);
  await tabNvim(w.cx).press("changes", w.cx);
  assert.deepEqual(w.log, [`toast: ${TOAST.folder}`]);
});

test("a press of Changes in a space of another machine says so and reaches for nothing", async (t) => {
  const { w, press } = scene(t);
  w.spaces[0].machine = "studio";
  await press("changes");
  assert.deepEqual(w.log, [`toast: ${TOAST.remote}`]);
});

test("a Neovim started from the changes opens under them, and they go once it has its pane", async (t) => {
  const { w, press } = scene(t);
  w.changes();
  await press("files");
  assert.deepEqual(w.log, [focusOn(CHANGES_PANE), START(goCall("files", REPO), REPO, "down"), closed(CHANGES_PANE), LABEL("t3")]);
});

test("a hidden Neovim comes back in the place of the changes", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { pane: false });
  w.changes();
  await press("files");
  assert.deepEqual(w.log, [focusOn("p-changes3"), KEEP("t2", "down"), closed("p-changes3"), go("files", REPO), KEYBOARD("t2")]);
});

test("the changes stay while a Neovim gets no pane", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { pane: false });
  w.changes();
  w.opens = false;
  await press("files");
  assert.equal(count(w, "pane.close"), 0);
  assert.deepEqual(w.toasts, [TOAST.stuck]);
});

test("a Neovim shown beside the changes is left alone in the right half", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { view: null });
  w.changes();
  await press("files");
  assert.deepEqual(w.log, [closed("p-changes3"), go("files", REPO), KEYBOARD("t2")]);
});

test("a file of the changes is handed over in the window, opened once, and is taken before a click left in the storage", async (t) => {
  const { w, command } = scene(t);
  t.after(() => { delete globalThis[Symbol.for(HANDOFF.shared)]; });
  w.neovim();
  w.storage.set(HANDOFF.key, JSON.stringify({ ...WANT, path: `${FOLDER}/other.txt` }));
  globalThis[Symbol.for(HANDOFF.shared)] = JSON.stringify(WANT);
  await command(HANDOFF.command);
  assert.equal(w.log.at(-2), open(FILE, 2, 1, REPO));
  w.log.length = 0;
  await command(HANDOFF.command);
  assert.deepEqual(w.log, []);
});
