// nvim.js in Node, with no app: a stand-in takes the place of the herdr module, and each case gives it a made-up
// window, with its tabs, panes, terminals and Neovims, and a clock that moves only as a press waits.
// What is held here is what nvim.js does with model.js's decisions: its calls, their order, their guards and what
// they hand on. The words a Neovim answers with are a real one's (nvim/tests/herdr.test.lua).

import { test } from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { HANDOFF, TOAST } from "./model.js";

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
const READY = `${ASK} luaeval('package.loaded.herdr ~= nil')`;
const OWN = `${ASK} getcwd()`;
const go = (view, dir) => `${ASK} v:lua.require'herdr'.go('${view}', '${dir}')`;
const open = (path, line, column, dir) => `${ASK} v:lua.require'herdr'.open('${path}', ${line ?? "v:null"}, ${column ?? "v:null"}, '${dir}')`;
const TOP = `git -C ${FOLDER} rev-parse --show-toplevel`;
const OPEN = `terminal.open ${JSON.stringify({ argv: ["nvim", "--listen", SOCKET], folder: REPO, place: "right" })}`;
const START = ["/bin/sh -c command -v nvim", `mkdir -p ${SOCKETS}`, `chmod 700 ${SOCKETS}`, PING, `rm -f ${SOCKET}`, TOP, OPEN];

// What a real Neovim writes: for a socket nothing listens on, and for a module its config does not have.
const refusal = (socket) => `E247: Failed to connect to '${socket}': connection refused. Send expression failed.\n`;
const NO_MODULE = "Lua: Vim:E5108: Lua: [string \"v:lua\"]:1: module 'herdr' not found:\n\tno field package.preload['herdr']\n";

const ended = (code, stdout = "", stderr = "") => ({ code, stdout, stderr });

/** A made-up window with one space of two tabs, the first shown, and the stand-in's calls on it. `log` holds every
 *  call that reaches out, in order, and each toast. */
const windowOf = (t) => {
  let clock = 0;
  let count = 0;
  t.mock.method(Date, "now", () => clock);
  const hooks = [];
  const w = {
    log: [],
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
    // Whether a Neovim started from here has the herdr module, whether its config comes to load it, and whether a
    // pane asked for is opened.
    module: true,
    loads: true,
    opens: true,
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

  /** A terminal with a pane in a tab, which takes the keyboard unless told not to. `runs` is the key of the
   *  program Herdr reads in it now, which is nvim for one started as Neovim and shell for any other. */
  w.terminal = (tab, argv, cwd, { labels = {}, pane = true, keyboard = true, runs } = {}) => {
    const terminal = { address: `t${++count}`, argv, state: "live", labels: { "herdr.tab": tab, ...labels }, cwd, program: { key: runs ?? (/(^|\/)nvim$/.test(argv[0]) ? "nvim" : "shell") } };
    w.terminals.push(terminal);
    if (pane) open(terminal.address, tab, cwd);
    if (pane && keyboard) focus(paneOf(terminal.address));
    return terminal;
  };
  w.shell = (tab = TAB, cwd = FOLDER, more) => w.terminal(tab, ["/bin/zsh"], cwd, more);

  /** A tab's Neovim as an earlier press left it: labeled, listening, with its pane or hidden. */
  w.neovim = (tab = TAB, { view = null, cwd = REPO, pane = true, keyboard = true, socket = SOCKET } = {}) => {
    const terminal = w.terminal(tab, ["nvim", "--listen", socket], cwd, { labels: { "herdr.nvim": tab }, pane, keyboard });
    w.neovims.set(socket, { terminal: terminal.address, cwd, module: true, loaded: true, view, stopped: false });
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
  const hooked = (line, kind) => {
    const at = hooks.findIndex((hook) => hook.kind === kind && line.includes(hook.text));
    return at < 0 ? null : hooks.splice(at, 1)[0];
  };

  const titleOf = (terminal) => {
    const nvim = [...w.neovims.values()].find((one) => one.terminal === terminal);
    return nvim ? `${nvim.view === "files" ? "Files" : "nvim"} · ${nvim.cwd.split("/").pop()}` : "zsh";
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
    if (expr === "1") return ended(0, "1");
    if (expr === "getcwd()") return ended(0, nvim.cwd);
    if (expr === "luaeval('package.loaded.herdr ~= nil')") return ended(0, nvim.module && nvim.loaded ? "true" : "false");
    const call = /^v:lua\.require'herdr'\.go\('(\w+)', '(.*)'\)$/.exec(expr);
    const file = /^v:lua\.require'herdr'\.open\('(.*)', (\d+|v:null), (\d+|v:null), '(.*)'\)$/.exec(expr);
    if (!call && !file) return ended(2, "", "E15: Invalid expression\n");
    if (!nvim.module) return ended(2, "", NO_MODULE);
    if (call && !["files", "ide"].includes(call[1])) return ended(2, "", `E5108: Lua: herdr: no view ${call[1]}\n`);
    if (call) {
      Object.assign(nvim, { view: call[1], cwd: call[2].replaceAll("''", "'") });
      return ended(0, call[1] === "ide" ? "" : call[1]);
    }
    // A file opens in a window that holds a file: an open view closes.
    Object.assign(nvim, { view: null, cwd: file[4], file: file[1] });
    return ended(0, nvim.view ?? "");
  };

  // What Herdr shows a moment after it is told to do it: not before the press next waits.
  const later = [];
  const end = (terminal) => {
    w.terminals.find((one) => one.address === terminal).state = "exited";
    w.panes = w.panes.filter((pane) => pane.terminal !== terminal);
    for (const nvim of w.neovims.values()) if (nvim.terminal === terminal) nvim.gone = true;
  };

  const commands = {
    "terminal.open": ({ argv, folder }) => {
      if (!w.opens) return;
      const terminal = w.terminal(shownTab(), argv, folder);
      const listen = argv.indexOf("--listen");
      if (listen > 0) w.neovims.set(argv[listen + 1], { terminal: terminal.address, cwd: folder, module: w.module, loaded: w.loads, view: null, stopped: false });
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
    terminals: () => structuredClone(w.terminals),
    panes: () => w.panes.map((pane) => ({ ...pane, title: titleOf(pane.terminal) })),
    focused: () => ({ pane: w.panes.find((pane) => pane.focused)?.pane ?? null }),
    notify: ({ title }) => {
      w.toasts.push(title);
      w.log.push(`toast: ${title}`);
      return null;
    },
    run: (name, given = {}) => {
      w.log.push(`${name} ${JSON.stringify(given)}`);
      commands[name](given);
      return null;
    },
    hc: async ([verb, terminal, label]) => {
      const line = `hc ${verb} ${terminal} ${label}`;
      w.log.push(line);
      await hooked(line, "before")?.fn();
      const failure = hooked(line, "fail");
      if (failure) return ended(1, "", failure.stderr);
      const [key, value] = label.split("=");
      const { labels } = w.terminals.find((one) => one.address === terminal);
      // `key=` takes the label off.
      if (value === "") later.push(() => delete labels[key]);
      else labels[key] = value;
      return ended(0);
    },
    exec: async (command, given = [], { timeout } = {}) => {
      const line = `${command} ${given.join(" ")}`;
      w.log.push(line);
      await hooked(line, "before")?.fn();
      const failure = hooked(line, "fail");
      if (failure) return ended(1, "", failure.stderr);
      if (command === "nvim") return ask(given, timeout);
      if (command === "/bin/sh") return w.hasNvim ? ended(0, "/usr/bin/nvim\n") : ended(1);
      if (command === "git") return w.tops.has(given[1]) ? ended(0, `${w.tops.get(given[1])}\n`) : ended(128, "", "fatal: not a git repository\n");
      if (command === "mkdir" || command === "chmod") return ended(0);
      if (command === "rm") {
        // A socket whose file is removed is one no call reaches, whatever listens on it.
        if (w.neovims.has(given[1])) w.neovims.get(given[1]).gone = true;
        return ended(0);
      }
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
      clock += ms;
      later.splice(0).forEach((show) => show());
    },
  };
  return w;
};

/** A window whose shown tab has one shell pane, with the keyboard, and the tab bar's copy of nvim.js on it. */
const scene = (t) => {
  const w = windowOf(t);
  const shell = w.shell();
  const nvim = tabNvim(w.cx);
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
const OTHER_TOP = `git -C ${OTHER_REPO}/sub rev-parse --show-toplevel`;

// --- a start ---

test("a first press starts Neovim on the tab's socket at the repo's top, labels it, waits for its config and shows the view", async (t) => {
  const { w, press } = scene(t);
  await press("files");
  assert.deepEqual(w.log, [...START, `hc label t2 herdr.nvim=${TAB}`, READY, TOP, go("files", REPO), 'pane.focus {"terminal":"t2"}']);
  assert.deepEqual(w.toasts, []);
});

test("the folder of sockets is made its owner's alone before anything is asked of a socket in it", async (t) => {
  const { w, press } = scene(t);
  await press("files");
  assert.deepEqual(w.log.slice(1, 4), [`mkdir -p ${SOCKETS}`, `chmod 700 ${SOCKETS}`, PING]);
});

test("the mod speaks to a Neovim by --remote-expr and no other way", async (t) => {
  const { w, press } = scene(t);
  await press("files");
  await press("ide");
  await press("ide");
  const asks = w.log.filter((line) => line.startsWith("nvim "));
  assert.ok(asks.length >= 5);
  for (const line of asks) assert.match(line, /^nvim --server \S+ --remote-expr /);
});

test("a started Neovim carries the tab's label, so the next press finds it and starts no second one", async (t) => {
  const { w, press } = scene(t);
  await press("files");
  assert.equal(w.terminals[1].labels["herdr.nvim"], TAB);
  await press("ide");
  assert.equal(count(w, "terminal.open"), 1);
});

test("a socket a Neovim answers on is never removed: the press says the pane did not open", async (t) => {
  const { w, press } = scene(t);
  w.neovims.set(SOCKET, { terminal: null, cwd: REPO, module: true, loaded: true, view: null, stopped: false });
  await press("files");
  assert.deepEqual(w.log, ["/bin/sh -c command -v nvim", `mkdir -p ${SOCKETS}`, `chmod 700 ${SOCKETS}`, PING, `toast: ${TOAST.stuck}`]);
  assert.equal(w.neovims.get(SOCKET).gone, undefined);
});

test("nor is a socket whose Neovim does not answer in time", async (t) => {
  const { w, press } = scene(t);
  w.neovims.set(SOCKET, { terminal: null, cwd: REPO, module: true, loaded: true, view: null, stopped: true });
  await press("files");
  assert.equal(count(w, "rm -f"), 0);
  assert.equal(count(w, "terminal.open"), 0);
  assert.deepEqual(w.toasts, [TOAST.stuck]);
});

test("a Neovim a start left with no label is taken up: nothing is removed and none is opened beside it", async (t) => {
  const { w, press } = scene(t);
  w.terminal(TAB, ["nvim", "--listen", SOCKET], REPO, { keyboard: false });
  w.neovims.set(SOCKET, { terminal: "t2", cwd: REPO, module: true, loaded: true, view: null, stopped: false });
  await press("files");
  assert.deepEqual(w.log, ["/bin/sh -c command -v nvim", `hc label t2 herdr.nvim=${TAB}`, READY, TOP, go("files", REPO), 'pane.focus {"terminal":"t2"}']);
});

for (const [step, line] of [["mkdir", `mkdir -p ${SOCKETS}`], ["chmod", `chmod 700 ${SOCKETS}`], ["rm", `rm -f ${SOCKET}`]]) {
  test(`a start whose ${step} ends badly says what it wrote and starts nothing`, async (t) => {
    const { w, press } = scene(t);
    w.fail(line, `${step}: ${SOCKETS}: Permission denied\n`);
    await press("files");
    assert.equal(w.log.at(-2), line);
    assert.deepEqual(w.toasts, [`Neovim: ${step}: ${SOCKETS}: Permission denied`]);
    assert.equal(count(w, "terminal.open"), 0);
  });
}

test("a start whose label is not set says so, and asks no view of a Neovim it could not find again", async (t) => {
  const { w, press } = scene(t);
  w.fail("hc label", "hc: no such terminal\n");
  await press("files");
  assert.deepEqual(w.log, [...START, `hc label t2 herdr.nvim=${TAB}`, "toast: Neovim: hc: no such terminal"]);
});

test("a step that ends badly and writes nothing is said by its name and how it ended", async (t) => {
  const { w, press } = scene(t);
  w.fail("mkdir", "");
  await press("files");
  assert.deepEqual(w.toasts, ["Neovim: mkdir ended with 1"]);
});

test("with no nvim to be found a press says so before anything is made", async (t) => {
  const { w, press } = scene(t);
  w.hasNvim = false;
  await press("files");
  assert.deepEqual(w.log, ["/bin/sh -c command -v nvim", `toast: ${TOAST.missing}`]);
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
  assert.deepEqual(w.log.slice(-3), [TOP, go("files", REPO), 'pane.focus {"terminal":"t2"}']);
});

test("a Neovim with no herdr module keeps its pane and is said, with no keyboard given", async (t) => {
  const { w, press } = scene(t);
  w.module = false;
  await press("files");
  assert.deepEqual(w.log.slice(-2), [go("files", REPO), `toast: ${TOAST.bare}`]);
  assert.equal(w.panes.length, 2);
});

test("a ping is given two seconds and a view ten", async (t) => {
  const { w, press } = scene(t);
  await press("files");
  assert.equal(w.timeouts.get("1"), 2000);
  assert.equal(w.timeouts.get("luaeval('package.loaded.herdr ~= nil')"), 2000);
  assert.equal(w.timeouts.get(`v:lua.require'herdr'.go('files', '${REPO}')`), 10000);
});

// --- a press at work ---

test("a press that comes while one is at work is dropped, so two presses start one Neovim", async (t) => {
  const { w, press } = scene(t);
  let release;
  w.before("command -v nvim", () => new Promise((resolve) => { release = resolve; }));
  const first = press("files");
  await new Promise((resolve) => setImmediate(resolve));
  const held = w.log.length;
  await press("files");
  assert.equal(w.log.length, held);
  release();
  await first;
  assert.equal(count(w, "terminal.open"), 1);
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
  w.fail("mkdir", "mkdir: no\n");
  await press("files");
  await press("files");
  assert.equal(count(w, "terminal.open"), 1);
});

// --- a tab that is left ---

test("a press whose tab is left while its Neovim is looked at does nothing more", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { pane: false });
  w.before(PING, () => w.select(OTHER_TAB));
  await press("files");
  assert.deepEqual(w.log, [PING]);
});

test("a press whose tab is left before its pane opens opens none, as Herdr would open it in the shown tab", async (t) => {
  const { w, press } = scene(t);
  w.before(TOP, () => w.select(OTHER_TAB));
  await press("files");
  assert.deepEqual(w.log, START.slice(0, -1));
});

test("a press whose tab is left while the view opens shows the view and leaves the keyboard where it is", async (t) => {
  const { w, press } = scene(t);
  w.before("go('files'", () => w.select(OTHER_TAB));
  await press("files");
  assert.equal(w.log.at(-1), go("files", REPO));
  assert.equal(count(w, "pane.focus"), 0);
});

// --- hide, show and go ---

test("a press on the view Neovim shows, with the keyboard, gives the keyboard back and then hides it", async (t) => {
  const { w, press } = scene(t);
  await press("files");
  w.log.length = 0;
  await press("files");
  assert.deepEqual(w.log, [PING, 'pane.focus {"pane":"p-t1"}', 'terminal.park {"terminal":"t2"}']);
  assert.equal(w.terminals[1].state, "live");
});

// A park of a tab's only pane closes the tab, and the sweep then ends the Neovim with what it has not saved.
test("a press on the view a Neovim alone in its tab shows says so, and hides nothing", async (t) => {
  const w = windowOf(t);
  w.neovim(TAB, { view: "files" });
  await tabNvim(w.cx).press("files", w.cx);
  assert.deepEqual(w.log, [PING, `toast: ${TOAST.lone}`]);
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
  w.before("hc label", () => w.timers[0].fn());
  await press("files");
  await press("files");
  assert.equal(count(w, 'pane.focus {"pane":"p-t2"}'), 1);
});

test("a press with Neovim hidden gives it its pane at the right, then shows the view and gives it the keyboard", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { pane: false });
  await press("files");
  assert.deepEqual(w.log, [PING, 'terminal.keep {"terminal":"t2","place":"right"}', TOP, go("files", REPO), 'pane.focus {"terminal":"t2"}']);
});

test("a hidden Neovim whose pane does not come back in five seconds is said, and no view is asked for", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { pane: false });
  w.opens = false;
  await press("files");
  assert.deepEqual(w.log.slice(-2), ['terminal.keep {"terminal":"t2","place":"right"}', `toast: ${TOAST.stuck}`]);
});

test("a press of a view shows it in a Neovim that is shown without it, with nothing hidden and no pane asked for", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { view: null });
  await press("files");
  assert.deepEqual(w.log, [PING, TOP, go("files", REPO), 'pane.focus {"terminal":"t2"}']);
});

test("a press while Herdr names nothing that has the keyboard shows the view and hides nothing", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { view: "files" });
  globalThis.herdrStandIn.focused = () => null;
  await press("files");
  assert.deepEqual(w.log, [PING, TOP, go("files", REPO), 'pane.focus {"terminal":"t2"}']);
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
  const { w, press } = scene(t);
  w.tops.clear();
  await press("files");
  assert.equal(count(w, go("files", FOLDER)), 1);
  assert.match(w.log.find((line) => line.startsWith("terminal.open")), /"folder":"\/work\/repo\/sub"/);
});

test("a press of IDE starts Neovim in the terminal's own folder, not at the top of its repo", async (t) => {
  const { w, press } = scene(t);
  await press("ide");
  assert.match(w.log.find((line) => line.startsWith("terminal.open")), /"folder":"\/work\/repo\/sub"/);
  assert.deepEqual(w.log.slice(-2), [go("ide", FOLDER), 'pane.focus {"terminal":"t2"}']);
  assert.ok(!w.log.includes(TOP));
});

test("a press of IDE from a view shows Neovim with none, and a second press hides it", async (t) => {
  const { w, press } = scene(t);
  await press("files");
  await press("ide");
  assert.deepEqual(w.log.slice(-2), [go("ide", FOLDER), 'pane.focus {"terminal":"t2"}']);
  await press("ide");
  assert.equal(w.log.at(-1), 'terminal.park {"terminal":"t2"}');
  assert.equal(count(w, "terminal.kill"), 0);
});

test("the mod's command ide is a press of IDE", async (t) => {
  const w = windowOf(t);
  w.shell();
  await tabNvim(w.cx).command("ide", w.cx);
  assert.equal(count(w, go("ide", FOLDER)), 1);
});

test("a folder with a ' in its name travels with the quote doubled", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { view: "files", keyboard: false });
  w.shell(TAB, "/work/it's");
  await press("files");
  assert.equal(w.log.at(-2), go("files", "/work/it''s"));
  assert.equal(w.neovims.get(SOCKET).cwd, "/work/it's");
});

test("a folder with a control character in its name is refused and said, and nothing is asked of Neovim with it", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { view: null, keyboard: false });
  w.shell(TAB, "/work/a\nb");
  await press("files");
  assert.deepEqual(w.log, [PING, "git -C /work/a\nb rev-parse --show-toplevel", `toast: ${TOAST.name}`]);
});

test("a Neovim with no shell pane beside it is asked for its own folder, and shown the view there", async (t) => {
  const w = windowOf(t);
  w.neovim(TAB, { view: null, cwd: "/work/own" });
  await tabNvim(w.cx).press("files", w.cx);
  assert.deepEqual(w.log, [PING, OWN, go("files", "/work/own"), 'pane.focus {"terminal":"t1"}']);
});

test("a tab zoomed on another pane has its zoom ended before Neovim's pane opens", async (t) => {
  const { w, press } = scene(t);
  w.panes[0].zoomed = true;
  await press("files");
  assert.deepEqual(w.log.slice(START.length - 2, START.length + 1), [TOP, 'pane.zoom {"pane":"p-t1"}', OPEN]);
  assert.equal(w.panes[0].zoomed, false);
});

test("and before a hidden Neovim gets its pane again", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { pane: false });
  w.panes[0].zoomed = true;
  await press("files");
  assert.deepEqual(w.log.slice(1, 3), ['pane.zoom {"pane":"p-t1"}', 'terminal.keep {"terminal":"t2","place":"right"}']);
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
  assert.deepEqual(w.log, [PING, 'terminal.keep {"terminal":"t2","place":"right"}', `toast: ${TOAST.silent}`]);
  assert.equal(w.terminals[1].state, "live");
  assert.equal(w.panes.length, 2);
});

test("with the tab zoomed on another pane, the zoom is ended before that pane is given", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { pane: false });
  w.neovims.get(SOCKET).stopped = true;
  w.panes[0].zoomed = true;
  await press("files");
  assert.deepEqual(w.log, [PING, 'pane.zoom {"pane":"p-t1"}', 'terminal.keep {"terminal":"t2","place":"right"}', `toast: ${TOAST.silent}`]);
});

test("a pane that does not come back for it is said, in place of the Neovim that did not answer", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { pane: false });
  w.neovims.get(SOCKET).stopped = true;
  w.opens = false;
  await press("files");
  assert.deepEqual(w.toasts, [TOAST.stuck]);
});

// The socket's file removed by hand: no call reaches a Neovim that runs on, with what it has not saved.
test("a hidden Neovim that still runs and whose socket refuses gets its pane and is said, and nothing is ended", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { pane: false });
  w.neovims.get(SOCKET).gone = true;
  await press("files");
  assert.deepEqual(w.log, [PING, 'terminal.keep {"terminal":"t2","place":"right"}', `toast: ${TOAST.silent}`]);
  assert.equal(w.terminals[1].state, "live");
});

test("a shown Neovim that still runs and whose socket refuses is said, and nothing is ended", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { view: "files" });
  w.neovims.get(SOCKET).gone = true;
  await press("files");
  assert.deepEqual(w.log, [PING, `toast: ${TOAST.silent}`]);
  assert.equal(w.terminals[1].state, "live");
});

test("a shown Neovim that does not answer in time is said, and nothing of it is closed", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { view: "files" });
  w.neovims.get(SOCKET).stopped = true;
  await press("files");
  assert.deepEqual(w.log, [PING, `toast: ${TOAST.silent}`]);
  assert.equal(w.panes.length, 2);
});

test("a shell under the tab's label is closed by its terminal, waited on, and a Neovim started in its place", async (t) => {
  const { w, press } = scene(t);
  w.terminal(TAB, ["/bin/zsh"], FOLDER, { labels: { "herdr.nvim": TAB }, keyboard: false });
  await press("files");
  assert.deepEqual(w.log, [PING, 'terminal.kill {"terminal":"t2"}', ...START, `hc label t3 herdr.nvim=${TAB}`, READY, TOP, go("files", REPO), 'pane.focus {"terminal":"t3"}']);
});

test("the shell in a lost Neovim's place is ended and waited on until it is gone, so the start takes up no terminal that is ending", async (t) => {
  const { w, press } = scene(t);
  w.terminal(TAB, ["nvim", "--listen", SOCKET], REPO, { labels: { "herdr.nvim": TAB }, keyboard: false, runs: "shell" });
  await press("files");
  assert.deepEqual(w.log.slice(0, 2), [PING, 'terminal.kill {"terminal":"t2"}']);
  assert.equal(w.log.at(-1), 'pane.focus {"terminal":"t3"}');
  assert.equal(w.terminals[1].state, "exited");
});

// Once the person uses that shell it is theirs: a kill would end what they do there.

/** The shell Herdr puts where a tab's Neovim was lost: the same address and labels, under the shell's own words. */
const leftover = (w, more) => w.terminal(TAB, ["/bin/zsh", "-l"], FOLDER, { labels: { "herdr.nvim": TAB }, ...more });
const LEFT = (address) => [PING, `hc label ${address} herdr.nvim=`];

test("a link clicked in the shell a lost Neovim left ends no shell: its label goes, and the file opens in a Neovim beside it", async (t) => {
  const { w, link } = scene(t);
  leftover(w);
  await link({ terminal: "t2" });
  assert.deepEqual(w.log, [...LEFT("t2"), ...START, `hc label t3 herdr.nvim=${TAB}`, READY, TOP, open(FILE, 2, 1, REPO), 'pane.focus {"terminal":"t3"}']);
  assert.deepEqual(w.terminals.map((terminal) => terminal.state), ["live", "live", "live"]);
});

test("so does one clicked there when that shell is the tab's only pane, which a kill would take the tab with", async (t) => {
  const w = windowOf(t);
  leftover(w);
  const nvim = tabNvim(w.cx);
  w.storage.set(HANDOFF.key, JSON.stringify({ ...WANT, terminal: "t1" }));
  await nvim.command(HANDOFF.command, w.cx);
  assert.deepEqual(w.log.slice(0, 2), LEFT("t1"));
  assert.equal(count(w, "terminal.kill"), 0);
  assert.equal(w.neovims.get(SOCKET).file, FILE);
  assert.equal(w.panes.length, 2);
});

test("a press ends no shell a lost Neovim left while another program runs in it", async (t) => {
  const { w, press } = scene(t);
  leftover(w, { keyboard: false, runs: "claude" });
  await press("files");
  assert.deepEqual(w.log, [...LEFT("t2"), ...START, `hc label t3 herdr.nvim=${TAB}`, READY, TOP, go("files", REPO), 'pane.focus {"terminal":"t3"}']);
});

test("nor one in which the person starts a program while the ping is out", async (t) => {
  const { w, press } = scene(t);
  const shell = leftover(w, { keyboard: false });
  w.before(PING, () => { shell.program.key = "claude"; });
  await press("files");
  assert.deepEqual(w.log.slice(0, 2), LEFT("t2"));
  assert.equal(count(w, "terminal.kill"), 0);
  assert.equal(shell.state, "live");
});

test("a press from that shell, with the keyboard in it, is for its folder", async (t) => {
  const { w, press } = scene(t);
  w.tops.set("/work/other", "/work/other");
  leftover(w, { runs: "claude" });
  w.panes[1].cwd = "/work/other";
  await press("files");
  assert.equal(w.log.at(-2), go("files", "/work/other"));
});

test("a press in a tab whose one shell is what a lost Neovim left starts a Neovim beside it, in that shell's folder", async (t) => {
  const w = windowOf(t);
  leftover(w);
  await tabNvim(w.cx).press("files", w.cx);
  assert.deepEqual(w.log, [...LEFT("t1"), ...START, `hc label t2 herdr.nvim=${TAB}`, READY, TOP, go("files", REPO), 'pane.focus {"terminal":"t2"}']);
});

test("a press leaves the hidden shell a lost Neovim left its label in a tab with no shell pane, so it still ends with its tab", async (t) => {
  const w = windowOf(t);
  leftover(w, { pane: false });
  await tabNvim(w.cx).press("files", w.cx);
  assert.deepEqual(w.log, [PING, `toast: ${TOAST.folder}`]);
});

test("a shell left to the person is a shell from then on: the next press finds the new Neovim, and a zoom on that shell is ended", async (t) => {
  const { w, press, link } = scene(t);
  leftover(w);
  w.panes[1].zoomed = true;
  await link({ terminal: "t2" });
  assert.equal(count(w, 'pane.zoom {"pane":"p-t2"}'), 1);
  w.log.length = 0;
  await press("files");
  assert.deepEqual(w.log, [PING, TOP, go("files", REPO), 'pane.focus {"terminal":"t3"}']);
});

test("a shell left to the person is not taken for the Neovim a start waits for, whatever words it was started with", async (t) => {
  const { w, link } = scene(t);
  w.terminal(TAB, ["nvim", "--listen", SOCKET], REPO, { labels: { "herdr.nvim": TAB }, runs: "shell" });
  await link({ terminal: "t2" });
  assert.deepEqual(w.log.slice(0, 2), LEFT("t2"));
  assert.equal(w.log.at(-1), 'pane.focus {"terminal":"t3"}');
  assert.deepEqual(w.toasts, []);
});

test("a link clicked in another pane closes the shell a lost Neovim left as a press does", async (t) => {
  const { w, link } = scene(t);
  leftover(w, { keyboard: false });
  await link();
  assert.deepEqual(w.log.slice(0, 2), [PING, 'terminal.kill {"terminal":"t2"}']);
  assert.equal(w.log.at(-2), open(FILE, 2, 1, REPO));
});

test("a label that does not come off is said, and no Neovim is started beside the shell", async (t) => {
  const { w, link } = scene(t);
  leftover(w);
  w.fail("hc label", "no such terminal\n");
  await link({ terminal: "t2" });
  assert.deepEqual(w.log, [...LEFT("t2"), "toast: Neovim: no such terminal"]);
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
  assert.equal(w.log.at(-2), go("files", REPO));
  await command("ide");
  assert.equal(w.log.at(-2), go("ide", FOLDER));
});

test("a command that is none of the mod's does nothing", async (t) => {
  const { w, command } = scene(t);
  for (const name of ["focus", "", "file", "hide", undefined]) await command(name);
  assert.deepEqual(w.log, []);
});

// --- a link ---

test("a link starts Neovim as a press does, at the top of the clicked terminal's repo, then opens the file at its line and column and gives it the keyboard", async (t) => {
  const { w, link } = scene(t);
  await link();
  assert.deepEqual(w.log, [...START, `hc label t2 herdr.nvim=${TAB}`, READY, TOP, open(FILE, 2, 1, REPO), 'pane.focus {"terminal":"t2"}']);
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
  assert.deepEqual(w.log, [PING, 'terminal.keep {"terminal":"t2","place":"right"}', TOP, open(FILE, 2, 1, REPO), 'pane.focus {"terminal":"t2"}']);
});

for (const view of ["files", "ide", null]) {
  test(`a link never hides a Neovim: one shown with the keyboard, on ${view ?? "no view"}, opens the file and keeps its pane`, async (t) => {
    const { w, link } = scene(t);
    w.neovim(TAB, { view });
    await link();
    assert.deepEqual(w.log, [PING, TOP, open(FILE, 2, 1, REPO), 'pane.focus {"terminal":"t2"}']);
    assert.equal(w.panes.length, 2);
  });
}

test("a link takes its folder from the terminal that was clicked, not from the pane that last had the keyboard", async (t) => {
  const { w, link } = scene(t);
  w.tops.set("/work/other/deep", "/work/other");
  await link({ path: "/work/other/deep/a.txt", folder: "/work/other/deep" });
  assert.ok(w.log.includes('terminal.open {"argv":["nvim","--listen","' + SOCKET + '"],"folder":"/work/other","place":"right"}'));
  assert.equal(w.log.at(-2), open("/work/other/deep/a.txt", 2, 1, "/work/other"));
  assert.equal(count(w, TOP), 0);
});

// Herdr reads a terminal's folder as it is now, so for a click in Neovim's own pane it is the one Neovim is in.
test("a link opens a file in a tab with no shell pane beside its Neovim, in the clicked terminal's folder", async (t) => {
  const w = windowOf(t);
  w.neovim(TAB);
  w.storage.set(HANDOFF.key, JSON.stringify(WANT));
  await tabNvim(w.cx).command(HANDOFF.command, w.cx);
  assert.deepEqual(w.log, [PING, TOP, open(FILE, 2, 1, REPO), 'pane.focus {"terminal":"t1"}']);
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
  w.neovim(TAB, { pane: false });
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
  w.before(TOP, () => { dropped = link(); });
  await press("files");
  await dropped;
  assert.equal(count(w, ".open("), 0);
  assert.equal(count(w, "terminal.open"), 1);
  assert.equal(count(w, "/bin/sh"), 1);
  assert.deepEqual(w.toasts, []);
  assert.equal(w.storage.has(HANDOFF.key), false);
});

test("a press that comes while a link is at work is dropped", async (t) => {
  const { w, press, link } = scene(t);
  let dropped;
  w.before(TOP, () => { dropped = press("files"); });
  await link();
  await dropped;
  assert.equal(count(w, ".go("), 0);
  assert.equal(count(w, "terminal.open"), 1);
  assert.equal(count(w, "/bin/sh"), 1);
  assert.deepEqual(w.toasts, []);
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
  assert.deepEqual(w.log, [PING, 'terminal.keep {"terminal":"t2","place":"right"}', `toast: ${TOAST.silent}`]);
});

test("a link speaks to Neovim by --remote-expr and no other way", async (t) => {
  const { w, link } = scene(t);
  await link();
  await link({ line: null });
  const asks = w.log.filter((line) => line.startsWith("nvim "));
  assert.ok(asks.length >= 4);
  for (const line of asks) assert.match(line, /^nvim --server \S+ --remote-expr /);
});

// --- the changes ---

test("a press of Changes opens their pane at the right of the shell, on the top of its repo, and gives it the keyboard", async (t) => {
  const { w, press } = scene(t);
  await press("changes");
  assert.deepEqual(w.log, [TOP, split("p-t1", "right", REPO), named(CHANGES_PANE)]);
  assert.equal(w.panes.find((pane) => pane.focused).pane, CHANGES_PANE);
});

test("a page that has the keyboard as it opens is not given it again, which would take it out of the page's hands, and one that has not is", async (t) => {
  const { w, press } = scene(t);
  await press("changes");
  assert.equal(count(w, "pane.focus"), 0);
  w.other();
  w.before(OTHER_TOP, () => { w.keyless = true; });
  await press("changes");
  assert.equal(w.log.at(-1), focusOn("p-changes4"));
});

test("the changes open beside the terminal that last had the keyboard, where another mod's pane has it", async (t) => {
  const { w, press } = scene(t);
  const board = { pane: "p-board", terminal: null, mod: "board", tab: TAB, focused: false, zoomed: false };
  w.panes.push(board);
  w.keyboard(board);
  await press("changes");
  assert.deepEqual(w.log, [TOP, split("p-t1", "right", REPO), named(w.pages()[0])]);
});

test("a shell that has the label of the tab's Neovim is not one, and no press of Changes hides it", async (t) => {
  const { w, press } = scene(t);
  w.terminal(TAB, ["/bin/zsh"], REPO, { labels: { "herdr.nvim": TAB }, keyboard: false });
  await press("changes");
  assert.deepEqual(w.log, [TOP, split("p-t1", "right", REPO), named(w.pages()[0])]);
});

test("the mod's command changes is a press of Changes", async (t) => {
  const { w, command } = scene(t);
  await command("changes");
  assert.equal(w.log[1], split("p-t1", "right", REPO));
});

test("the changes take the place of a shown Neovim: their pane opens under its own, and then it is hidden, running", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { view: "files" });
  await press("changes");
  assert.deepEqual(w.log, [TOP, split("p-t2", "down", REPO), named("p-changes3"), 'terminal.park {"terminal":"t2"}']);
});

test("a Neovim stays where it is when the pane of the changes does not open, and the press says so", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { view: "files" });
  w.opens = false;
  await press("changes");
  assert.deepEqual(w.log, [TOP, split("p-t2", "down", REPO), `toast: ${TOAST.noChanges}`]);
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
  assert.deepEqual(w.log, [TOP, focusOn(CHANGES_PANE)]);
  w.log.length = 0;
  w.panes.forEach((pane) => Object.assign(pane, { focused: pane.terminal === "t1", zoomed: pane.terminal === "t1" }));
  await press("changes");
  assert.deepEqual(w.log, [TOP, 'pane.zoom {"pane":"p-t1"}', focusOn(CHANGES_PANE)]);
});

test("a press of Changes from a terminal in another repo opens that repo's page in the place of the shown one, which goes only then", async (t) => {
  const { w, press } = scene(t);
  await press("changes");
  w.other();
  w.log.length = 0;
  await press("changes");
  assert.deepEqual(w.log, [OTHER_TOP, split(CHANGES_PANE, "down", OTHER_REPO), named("p-changes4"), closed(CHANGES_PANE)]);
  assert.deepEqual(w.pages(), ["p-changes4"]);
});

test("the shown page stays when the one of another repo does not come, and the press says so", async (t) => {
  const { w, press } = scene(t);
  await press("changes");
  w.other();
  w.log.length = 0;
  w.opens = false;
  await press("changes");
  assert.deepEqual(w.log, [OTHER_TOP, split(CHANGES_PANE, "down", OTHER_REPO), `toast: ${TOAST.noChanges}`]);
  assert.deepEqual(w.pages(), [CHANGES_PANE]);
});

test("the folder a page was opened for is known to a tab bar that starts again", async (t) => {
  const { w, shell, press } = scene(t);
  await press("changes");
  w.keyboard(shell);
  w.log.length = 0;
  await tabNvim(w.cx).press("changes", w.cx);
  assert.deepEqual(w.log, [TOP, focusOn(CHANGES_PANE)]);
});

test("a page with no folder on record is taken for another repo's: one the tab bar knows takes its place", async (t) => {
  const { w, press } = scene(t);
  w.changes(TAB, { keyboard: false });
  await press("changes");
  assert.deepEqual(w.log, [TOP, split(CHANGES_PANE, "down", REPO), named("p-changes3"), closed(CHANGES_PANE)]);
  assert.deepEqual(w.record(), { "p-changes3": REPO });
});

test("a tab that has two pages is left with the new one alone, and the record is the new one's", async (t) => {
  const { w, press } = scene(t);
  w.opened(w.changes(TAB, { keyboard: false }), "/work/first");
  w.changes(TAB, { keyboard: false });
  await press("changes");
  assert.deepEqual(w.log, [TOP, split(CHANGES_PANE, "down", REPO), named("p-changes4"), closed(CHANGES_PANE), closed("p-changes3")]);
  assert.deepEqual([w.pages(), w.record()], [["p-changes4"], { "p-changes4": REPO }]);
});

test("a page that is closed by hand while git is asked is opened again beside the terminal", async (t) => {
  const { w, press } = scene(t);
  w.opened(w.changes(TAB, { keyboard: false }), REPO);
  w.before(TOP, () => { w.panes = w.panes.filter((pane) => pane.pane !== CHANGES_PANE); });
  await press("changes");
  assert.deepEqual(w.log, [TOP, split("p-t1", "right", REPO), named("p-changes3")]);
});

test("a page that gets the keyboard while git is asked is not closed: the press was not made in it", async (t) => {
  const { w, press } = scene(t);
  const page = w.changes(TAB, { keyboard: false });
  w.opened(page, REPO);
  w.before(TOP, () => w.keyboard(page));
  await press("changes");
  assert.deepEqual(w.log, [TOP]);
  w.other();
  w.log.length = 0;
  w.before(OTHER_TOP, () => w.keyboard(page));
  await press("changes");
  assert.deepEqual([w.log[1], w.pages()], [split(CHANGES_PANE, "down", OTHER_REPO), ["p-changes4"]]);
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
  assert.deepEqual(w.log, ["git -C /tmp/plain rev-parse --show-toplevel", focusOn("p-changes3")]);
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
  assert.deepEqual(w.log, [TOP, focusOn(page.pane)]);
});

test("with a Neovim and another repo's page in the tab the new page takes that page's place, and both of them go", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { keyboard: false });
  const page = w.changes(TAB, { keyboard: false });
  w.opened(page, OTHER_REPO);
  await press("changes");
  assert.equal(w.log[1], split(page.pane, "down", REPO));
  assert.deepEqual([w.pages().includes(page.pane), w.pages().length, w.panes.length], [false, 1, 2]);
});

test("a press of Changes whose terminal is closed while git is asked says the tab has no folder, and opens nothing", async (t) => {
  const { w, press } = scene(t);
  w.before(TOP, () => { w.panes = []; });
  await press("changes");
  assert.deepEqual(w.log, [TOP, `toast: ${TOAST.folder}`]);
});

test("a press of Changes beside a Neovim alone that does not answer says so, and opens nothing", async (t) => {
  const w = windowOf(t);
  w.neovim(TAB);
  w.neovims.get(SOCKET).stopped = true;
  await tabNvim(w.cx).press("changes", w.cx);
  assert.deepEqual(w.log, [OWN, `toast: ${TOAST.silent}`]);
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

test("a Neovim with no shell pane beside it is asked for its folder, and the changes of the repo it is in take its place", async (t) => {
  const w = windowOf(t);
  w.neovim(TAB, { cwd: FOLDER });
  await tabNvim(w.cx).press("changes", w.cx);
  assert.deepEqual(w.log.slice(0, 3), [OWN, TOP, split("p-t1", "down", REPO)]);
});

test("the changes of another tab are not the shown tab's: a press opens its own", async (t) => {
  const { w, press } = scene(t);
  w.changes(OTHER_TAB, { keyboard: false });
  await press("changes");
  assert.equal(w.log[1], split("p-t1", "right", REPO));
});

test("a press of Changes whose tab is left while git is asked opens nothing", async (t) => {
  const { w, press } = scene(t);
  w.before(TOP, () => w.select(OTHER_TAB));
  await press("changes");
  assert.deepEqual(w.log, [TOP]);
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
  const opening = `terminal.open ${JSON.stringify({ argv: ["nvim", "--listen", SOCKET], folder: REPO, place: "down" })}`;
  assert.deepEqual(w.log.slice(START.length - 1, START.length + 3), [focusOn(CHANGES_PANE), opening, `pane.close {"pane":"${CHANGES_PANE}"}`, `hc label t3 herdr.nvim=${TAB}`]);
});

test("a hidden Neovim comes back in the place of the changes", async (t) => {
  const { w, press } = scene(t);
  w.neovim(TAB, { pane: false });
  w.changes();
  await press("files");
  assert.deepEqual(w.log, [PING, focusOn("p-changes3"), 'terminal.keep {"terminal":"t2","place":"down"}', 'pane.close {"pane":"p-changes3"}', TOP, go("files", REPO), 'pane.focus {"terminal":"t2"}']);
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
  assert.deepEqual(w.log, [PING, 'pane.close {"pane":"p-changes3"}', TOP, go("files", REPO), 'pane.focus {"terminal":"t2"}']);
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
