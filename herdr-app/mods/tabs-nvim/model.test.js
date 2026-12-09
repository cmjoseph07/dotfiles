import { test } from "node:test";
import assert from "node:assert/strict";
import { CWD, PING, READY, TOAST, answerOf, failedOf, goExpr, keyboardPane, labelOf, lastKeyboard, loneIn, lost, nvimArgv, nvimOf, nvimTerminals, openExpr, orphans, pingOf, press, readyOf, socketOf, startedOn, sweep, until, viewOf, vimString, zoomedElsewhere } from "./model.js";

const HOME = "/Users/someone";
const TAB = "tbfa983bc68a0068b6a297ee15095ef5e1";
const OTHER_TAB = "tb0123456789abcdef0123456789abcdef";
const SOCKET = `${HOME}/.cache/herdr-ranch-nvim/${TAB}.sock`;

// --- the socket ---

test("socketOf puts a tab's socket under the cache folder, named by the tab's id", () => {
  assert.equal(socketOf(HOME, TAB), SOCKET);
});

// A socket's path holds 104 bytes with the byte that ends it, on macOS: 103 are the path's.
test("socketOf stays under what a socket's path may hold, for the longest id the app gives and a long home", () => {
  const home = `/Users/${"n".repeat(32)}`;
  assert.ok(Buffer.byteLength(socketOf(home, TAB)) <= 103);
});

test("socketOf names no socket where the path would be longer than a socket's may be", () => {
  const fits = `/Users/${"n".repeat(103 - SOCKET.length + "someone".length)}`;
  assert.equal(Buffer.byteLength(socketOf(fits, TAB)), 103);
  assert.equal(socketOf(`${fits}n`, TAB), null);
});

test("socketOf counts a home's bytes, not its letters", () => {
  const letters = "é".repeat(16);
  assert.equal(socketOf(`/Users/${letters}`, TAB), `/Users/${letters}/.cache/herdr-ranch-nvim/${TAB}.sock`);
  assert.equal(socketOf(`/Users/${"é".repeat(17)}`, TAB), null);
});

test("socketOf counts four bytes for a character beyond the basic plane", () => {
  const letters = "😀".repeat(8);
  assert.equal(socketOf(`/Users/${letters}`, TAB), `/Users/${letters}/.cache/herdr-ranch-nvim/${TAB}.sock`);
  assert.equal(socketOf(`/Users/${"😀".repeat(8)}n`, TAB), null);
});

// A tab's id is any text a label gave: one that is no plain file name would lead out of the folder.
for (const id of ["", ".", "..", "../up", "a/b", "vps/tb01", "a b", "a\nb", "a'b", "-rf"]) {
  test(`socketOf names no socket for the tab id ${JSON.stringify(id)}`, () => {
    assert.equal(socketOf(HOME, id), null);
  });
}

test("socketOf takes an id a person's label gave, of letters, digits, dots, dashes and underscores", () => {
  assert.equal(socketOf(HOME, "my_tab-2.b"), `${HOME}/.cache/herdr-ranch-nvim/my_tab-2.b.sock`);
});

// --- which terminal is a tab's Neovim ---

const terminal = (address, { nvim = TAB, argv = nvimArgv(SOCKET), state = "live" } = {}) => ({
  address,
  argv,
  state,
  labels: nvim === null ? { "herdr.tab": TAB } : { "herdr.nvim": nvim },
});

test("nvimArgv starts Neovim itself, listening on the socket", () => {
  assert.deepEqual(nvimArgv(SOCKET), ["nvim", "--listen", SOCKET]);
});

test("nvimOf finds the live terminals that carry the tab's label, and no other", () => {
  const terminals = [terminal("t1", { nvim: null }), terminal("t2", { nvim: OTHER_TAB }), terminal("t3"), terminal("t4", { state: "finished" })];
  assert.deepEqual(nvimOf(terminals, TAB).map((t) => t.address), ["t3"]);
});

test("nvimOf finds a hidden Neovim, which has its label and no label of a tab", () => {
  assert.deepEqual(nvimOf([terminal("t7")], TAB).map((t) => t.address), ["t7"]);
});

test("nvimTerminals are the live terminals labeled as a Neovim of this work, of whatever tab, by their addresses", () => {
  const terminals = [terminal("t1", { nvim: null }), terminal("t2", { nvim: OTHER_TAB }), terminal("t3"), terminal("t4", { state: "finished" }), { address: "t5", state: "live" }];
  assert.deepEqual(nvimTerminals(terminals), ["t2", "t3"]);
});

test("nvimOf finds none where no terminal has labels at all", () => {
  assert.deepEqual(nvimOf([{ address: "t1", argv: ["zsh"], state: "live" }], TAB), []);
});

test("startedOn is a terminal started as a Neovim that listens on the socket, by any path and with any other word", () => {
  assert.equal(startedOn(terminal("t1"), SOCKET), true);
  assert.equal(startedOn(terminal("t1", { argv: ["/opt/homebrew/bin/nvim", "--clean", "--listen", SOCKET, "a.txt"] }), SOCKET), true);
});

for (const [name, argv] of [
  ["a shell", ["/bin/zsh", "-l"]],
  ["a Neovim that listens nowhere", ["nvim"]],
  ["a Neovim on another socket", nvimArgv(`${SOCKET}x`)],
  ["a Neovim that edits a file of the socket's name", ["nvim", SOCKET]],
  ["a Neovim with the socket before the word", ["nvim", SOCKET, "--listen"]],
  ["another program with the same words", ["vim", "--listen", SOCKET]],
  ["a program whose name ends as Neovim's", ["/usr/bin/notnvim", "--listen", SOCKET]],
  ["nothing at all", null],
  ["words that are no list", "nvim --listen"],
]) {
  test(`startedOn is not a terminal started as ${name}`, () => {
    assert.equal(startedOn(terminal("t1", { argv }), SOCKET), false);
  });
}

test("lost is a labeled terminal that was not started as the tab's Neovim, whatever answers on the socket", () => {
  assert.equal(lost(terminal("t1", { argv: ["/bin/zsh", "-l"] }), SOCKET, "answers"), true);
  assert.equal(lost({ address: "t1", state: "live", labels: {} }, SOCKET, "answers"), true);
});

test("lost is not a Neovim put on the tab's socket by hand, with other words, while it answers", () => {
  assert.equal(lost(terminal("t1", { argv: ["nvim", "--clean", "--listen", SOCKET] }), SOCKET, "answers"), false);
});

// A Neovim that waits at a prompt answers no call until the prompt is gone: it is busy, and has its buffers.
test("lost is not a tab's Neovim that is slow to answer, as one that waits at a prompt is", () => {
  assert.equal(lost(terminal("t1"), SOCKET, "silent"), false);
});

test("labelOf is the label a tab's Neovim carries, as hc label takes it", () => {
  assert.equal(labelOf(TAB), `herdr.nvim=${TAB}`);
  assert.deepEqual(nvimOf([{ address: "t1", state: "live", labels: { "herdr.nvim": TAB } }], TAB).length, 1);
});

test("lost is a tab's Neovim whose socket refuses a call", () => {
  assert.equal(lost(terminal("t1"), SOCKET, "refused"), true);
});

test("lost is not a tab's Neovim whose socket answers", () => {
  assert.equal(lost(terminal("t1"), SOCKET, "answers"), false);
});

test("orphans are the live terminals labeled for a tab that is gone", () => {
  const terminals = [terminal("t1"), terminal("t2", { nvim: OTHER_TAB }), terminal("t3", { nvim: null }), terminal("t4", { nvim: "tbgone", state: "finished" }), terminal("t5", { nvim: "tbgone" })];
  assert.deepEqual(orphans(terminals, [TAB]).map((t) => t.address), ["t2", "t5"]);
  assert.deepEqual(orphans(terminals, [TAB, OTHER_TAB, "tbgone"]), []);
});

// --- the pane that last had the keyboard ---

const pane = (id, { tab = TAB, terminal: address = `t-${id}`, focused = false, zoomed = false, cwd = `/repo/${id}`, title = "zsh" } = {}) => ({
  pane: id,
  tab,
  terminal: address,
  focused,
  zoomed,
  cwd,
  title,
});
const modPane = (id, tab = TAB) => ({ pane: id, tab, terminal: null, mod: "board", focused: false, zoomed: false, title: "board" });

test("lastKeyboard keeps, for each tab, the terminal pane that has the keyboard", () => {
  const last = lastKeyboard(new Map(), [pane("a", { focused: true }), pane("b"), pane("c", { tab: OTHER_TAB, focused: true })], []);
  assert.deepEqual([...last], [[TAB, "a"], [OTHER_TAB, "c"]]);
});

test("lastKeyboard keeps the pane a tab had before while the keyboard is in its Neovim", () => {
  const before = new Map([[TAB, "a"]]);
  const last = lastKeyboard(before, [pane("a"), pane("n", { terminal: "t9", focused: true })], ["t9"]);
  assert.deepEqual([...last], [[TAB, "a"]]);
});

test("lastKeyboard keeps the pane a tab had before while the keyboard is in a mod's pane or in another tab", () => {
  const before = new Map([[TAB, "a"]]);
  assert.deepEqual([...lastKeyboard(before, [pane("a"), { ...modPane("m"), focused: true }], [])], [[TAB, "a"]]);
  assert.deepEqual([...lastKeyboard(before, [pane("a"), pane("c", { tab: OTHER_TAB, focused: true })], [])], [[TAB, "a"], [OTHER_TAB, "c"]]);
});

test("lastKeyboard moves to the pane the keyboard went to", () => {
  const last = lastKeyboard(new Map([[TAB, "a"]]), [pane("a"), pane("b", { focused: true })], []);
  assert.deepEqual([...last], [[TAB, "b"]]);
});

test("lastKeyboard forgets a pane that is gone", () => {
  assert.deepEqual([...lastKeyboard(new Map([[TAB, "a"]]), [pane("b")], [])], []);
});

test("lastKeyboard leaves the map it was given as it was", () => {
  const before = new Map([[TAB, "a"]]);
  lastKeyboard(before, [pane("b", { focused: true })], []);
  assert.deepEqual([...before], [[TAB, "a"]]);
});

test("keyboardPane is the tab's pane that last had the keyboard", () => {
  const panes = [pane("a"), pane("b")];
  assert.equal(keyboardPane(panes, TAB, new Map([[TAB, "b"]]), []).pane, "b");
});

test("keyboardPane is the tab's first terminal pane when none is kept yet, Neovim's left out", () => {
  const panes = [modPane("m"), pane("n", { terminal: "t9" }), pane("a"), pane("b"), pane("c", { tab: OTHER_TAB })];
  assert.equal(keyboardPane(panes, TAB, new Map(), ["t9"]).pane, "a");
});

test("keyboardPane is never the pane of the tab's Neovim, though it was kept", () => {
  const panes = [pane("n", { terminal: "t9" }), pane("a")];
  assert.equal(keyboardPane(panes, TAB, new Map([[TAB, "n"]]), ["t9"]).pane, "a");
});

test("keyboardPane is none for a tab of a mod alone, and for a tab that holds its Neovim alone", () => {
  assert.equal(keyboardPane([modPane("m")], TAB, new Map(), []), null);
  assert.equal(keyboardPane([pane("n", { terminal: "t9" })], TAB, new Map(), ["t9"]), null);
  assert.equal(keyboardPane([pane("c", { tab: OTHER_TAB })], TAB, new Map(), []), null);
});

test("zoomedElsewhere is the pane a tab is zoomed on, when that is not its Neovim's", () => {
  const panes = [pane("a", { zoomed: true }), pane("n", { terminal: "t9" }), pane("c", { tab: OTHER_TAB, zoomed: true })];
  assert.equal(zoomedElsewhere(panes, TAB, "n"), "a");
  assert.equal(zoomedElsewhere(panes, TAB, null), "a");
});

test("zoomedElsewhere is none for a tab that is not zoomed, or is zoomed on its Neovim", () => {
  assert.equal(zoomedElsewhere([pane("a"), pane("n")], TAB, "n"), null);
  assert.equal(zoomedElsewhere([pane("a"), pane("n", { zoomed: true })], TAB, "n"), null);
});

// A press unzooms the pane this names: another tab's zoomed pane is not its own to touch.
test("zoomedElsewhere is none for a tab that is not zoomed while another tab is, whichever comes first", () => {
  const panes = [pane("c", { tab: OTHER_TAB, zoomed: true }), pane("a"), pane("n", { terminal: "t9" })];
  assert.equal(zoomedElsewhere(panes, TAB, "n"), null);
  assert.equal(zoomedElsewhere(panes, TAB, null), null);
});

// --- the view from a title ---

test("viewOf reads the view from the word before the separator", () => {
  assert.equal(viewOf("Files · herdr-app"), "files");
  assert.equal(viewOf("Changes · init.lua"), "changes");
});

test("viewOf reads no view where Neovim shows neither", () => {
  assert.equal(viewOf("nvim · init.lua"), null);
});

test("viewOf reads a name that holds the separator by its first word alone", () => {
  assert.equal(viewOf("Files · a · b"), "files");
  assert.equal(viewOf("nvim · Files · b"), null);
});

for (const title of ["zsh", "", "Files", "files · x", "Files - x", "Files·x", " Files · x", "constructor · x", "__proto__ · x", "toString · x"]) {
  test(`viewOf reads no view from the title ${JSON.stringify(title)}, of another program`, () => {
    assert.equal(viewOf(title), null);
  });
}

test("viewOf reads no view from a title that is no text", () => {
  assert.equal(viewOf(null), null);
  assert.equal(viewOf(undefined), null);
});

// --- a path as one Vim string ---

test("vimString wraps a text in single quotes", () => {
  assert.equal(vimString("/repo/a"), "'/repo/a'");
});

test("vimString doubles each quote and keeps a space, a double quote, a backslash and a letter beyond ASCII", () => {
  assert.equal(vimString("/it's/a b/é\"\\/x''y"), "'/it''s/a b/é\"\\/x''''y'");
});

for (const [name, character] of [["a newline", "\n"], ["a return", "\r"], ["a tab", "\t"], ["an escape", "\u001b"], ["a null", "\u0000"], ["a delete", "\u007f"]]) {
  test(`vimString refuses a path with ${name}`, () => {
    assert.throws(() => vimString(`/repo/a${character}b`), /control character/);
  });
}

test("vimString refuses what is no text", () => {
  for (const value of [null, undefined, 7, ["a"]]) assert.throws(() => vimString(value), /no text/);
});

const TRICKY = "/tmp/it's a/fold é r";

test("goExpr calls the module's go with the view and the folder, each one Vim string", () => {
  assert.equal(goExpr("files", "/repo"), "v:lua.require'herdr'.go('files', '/repo')");
  assert.equal(goExpr("changes", TRICKY), "v:lua.require'herdr'.go('changes', '/tmp/it''s a/fold é r')");
});

test("goExpr refuses a folder with a control character", () => {
  assert.throws(() => goExpr("files", "/repo\n/x"), /control character/);
});

test("openExpr calls the module's open with the path, the line, the column and the folder", () => {
  assert.equal(openExpr(`${TRICKY}/a.txt`, 12, 3, TRICKY), "v:lua.require'herdr'.open('/tmp/it''s a/fold é r/a.txt', 12, 3, '/tmp/it''s a/fold é r')");
});

test("openExpr sends no line and no column as v:null", () => {
  assert.equal(openExpr("a.txt", null, null, "/repo"), "v:lua.require'herdr'.open('a.txt', v:null, v:null, '/repo')");
  assert.equal(openExpr("a.txt", 4, undefined, "/repo"), "v:lua.require'herdr'.open('a.txt', 4, v:null, '/repo')");
});

// A number goes into the expression as it is: anything else there would be run by Neovim.
for (const line of ["4", 1.5, 0, -1, 1e21, Number.NaN, Number.POSITIVE_INFINITY, "1) | call system('x'"]) {
  test(`openExpr sends the line ${JSON.stringify(line) ?? String(line)}, which is no whole number from 1, as v:null`, () => {
    assert.equal(openExpr("a.txt", line, line, "/repo"), "v:lua.require'herdr'.open('a.txt', v:null, v:null, '/repo')");
  });
}

test("openExpr refuses a path or a folder with a control character", () => {
  assert.throws(() => openExpr("a\u001b.txt", 1, 1, "/repo"), /control character/);
  assert.throws(() => openExpr("a.txt", 1, 1, "/re\tpo"), /control character/);
});

// --- the sweep ---

const HERE = [{ name: null, layout: "ready" }];
const space = (tabs, machine = null) => ({ id: "sp1", machine, tabs: tabs.map((id) => ({ id })) });

test("the sweep ends the Neovim of a tab that is gone, shown or hidden, and leaves one whose tab is there", () => {
  const terminals = [terminal("t1"), terminal("t2", { nvim: "tbgone" }), terminal("t3", { nvim: OTHER_TAB })];
  assert.deepEqual(sweep(terminals, [space([TAB]), space([OTHER_TAB])], HERE), ["t2"]);
  assert.deepEqual(sweep(terminals, [space([TAB])], HERE), ["t2", "t3"]);
  assert.deepEqual(sweep(terminals, [], HERE), ["t1", "t2", "t3"]);
});

test("the sweep ends nothing before this computer's layout is read, as every tab looks gone until then", () => {
  const terminals = [terminal("t1")];
  assert.deepEqual(sweep(terminals, [], [{ name: null, layout: "loading" }]), []);
  assert.deepEqual(sweep(terminals, [], [{ name: null, layout: "unavailable" }]), []);
  assert.deepEqual(sweep(terminals, [], [{ name: "vps", layout: "ready" }]), []);
  assert.deepEqual(sweep(terminals, [], []), []);
});

test("the sweep leaves a terminal of another machine, and counts no tab of another machine's space", () => {
  assert.deepEqual(sweep([terminal("vps/t7", { nvim: "tbgone" })], [], HERE), []);
  assert.deepEqual(sweep([terminal("t1")], [space([TAB], "vps")], HERE), ["t1"]);
});

test("the sweep leaves a terminal with no label of this work, and one that has ended", () => {
  assert.deepEqual(sweep([{ address: "t1", state: "live", labels: {} }, terminal("t2", { nvim: "tbgone", state: "exited" })], [], HERE), []);
});

// --- the press ---

const SHOWN = { pane: "n", focused: true, view: "files" };
const pressed = (over = {}) => press({ view: "files", busy: false, machine: null, socket: SOCKET, folder: "/repo", zoomed: null, nvim: null, ...over });

test("press starts a Neovim in a tab that has none yet", () => {
  assert.deepEqual(pressed(), { act: "start", unzoom: null });
});

test("press shows a hidden Neovim again", () => {
  assert.deepEqual(pressed({ nvim: { pane: null, focused: false, view: null } }), { act: "show", unzoom: null });
});

test("press shows a hidden Neovim again whatever was last read of its view and its keyboard", () => {
  assert.deepEqual(pressed({ nvim: { pane: null, focused: true, view: "files" } }), { act: "show", unzoom: null });
});

test("press goes to the view of a Neovim shown on another view", () => {
  assert.deepEqual(pressed({ nvim: { ...SHOWN, view: "changes" } }), { act: "go", unzoom: null });
  assert.deepEqual(pressed({ view: "changes", nvim: SHOWN }), { act: "go", unzoom: null });
  assert.deepEqual(pressed({ nvim: { ...SHOWN, view: null } }), { act: "go", unzoom: null });
});

test("press goes to the view of a Neovim shown on that view without the keyboard", () => {
  assert.deepEqual(pressed({ nvim: { ...SHOWN, focused: false } }), { act: "go", unzoom: null });
});

test("press hides a Neovim shown on that view with the keyboard", () => {
  assert.deepEqual(pressed({ nvim: SHOWN }), { act: "hide" });
  assert.deepEqual(pressed({ view: "changes", nvim: { ...SHOWN, view: "changes" } }), { act: "hide" });
});

test("press ends the zoom of a tab zoomed on another pane, whatever it then does", () => {
  assert.deepEqual(pressed({ zoomed: "a" }), { act: "start", unzoom: "a" });
  assert.deepEqual(pressed({ zoomed: "a", nvim: { pane: null, focused: false, view: null } }), { act: "show", unzoom: "a" });
  assert.deepEqual(pressed({ zoomed: "a", nvim: { ...SHOWN, focused: false } }), { act: "go", unzoom: "a" });
});

test("press is dropped while one is at work, before anything else is looked at", () => {
  assert.deepEqual(pressed({ busy: true }), { act: "drop" });
  assert.deepEqual(pressed({ busy: true, machine: "vps", folder: null, nvim: SHOWN }), { act: "drop" });
});

test("press says that a space on another machine gets no Neovim, and does nothing else", () => {
  assert.deepEqual(pressed({ machine: "vps" }), { act: "toast", say: "Neovim panes open on this computer's spaces only." });
  assert.deepEqual(pressed({ machine: "vps", nvim: SHOWN }), { act: "toast", say: TOAST.remote });
});

test("press says that a tab whose id names no socket gets no Neovim, and does nothing else", () => {
  assert.deepEqual(pressed({ socket: null }), { act: "toast", say: TOAST.tab });
  assert.deepEqual(pressed({ socket: null, nvim: SHOWN }), { act: "toast", say: TOAST.tab });
  assert.deepEqual(pressed({ socket: null, machine: "vps" }), { act: "toast", say: TOAST.remote });
});

test("press says that a Neovim did not answer, and neither goes to it nor hides it", () => {
  assert.deepEqual(pressed({ nvim: { ...SHOWN, silent: true } }), { act: "toast", say: TOAST.silent });
  assert.deepEqual(pressed({ view: "changes", nvim: { ...SHOWN, silent: true } }), { act: "toast", say: TOAST.silent });
  assert.deepEqual(pressed({ nvim: { pane: null, focused: false, view: null, silent: true } }), { act: "toast", say: TOAST.silent });
});

test("press closes a lost Neovim's pane and starts one again, whatever was read of its pane", () => {
  assert.deepEqual(pressed({ nvim: { ...SHOWN, lost: true } }), { act: "restart", unzoom: null });
  assert.deepEqual(pressed({ view: "changes", zoomed: "a", nvim: { pane: null, focused: false, view: null, lost: true } }), { act: "restart", unzoom: "a" });
  assert.deepEqual(pressed({ nvim: { ...SHOWN, lone: true, lost: true } }), { act: "restart", unzoom: null });
});

test("press closes a lost Neovim's pane though the tab's socket did not answer in time", () => {
  assert.deepEqual(pressed({ nvim: { ...SHOWN, lost: true, silent: true } }), { act: "restart", unzoom: null });
  assert.deepEqual(pressed({ folder: null, nvim: { ...SHOWN, lost: true, silent: true } }), { act: "toast", say: TOAST.folder });
});

test("press says that a tab has no folder to start a Neovim again in, and closes nothing", () => {
  assert.deepEqual(pressed({ folder: null, nvim: { ...SHOWN, lone: true, lost: true } }), { act: "toast", say: TOAST.folder });
});

test("press on another machine's space or a tab with no socket closes no lost Neovim", () => {
  assert.deepEqual(pressed({ machine: "vps", nvim: { ...SHOWN, lost: true } }), { act: "toast", say: TOAST.remote });
  assert.deepEqual(pressed({ socket: null, nvim: { ...SHOWN, lost: true } }), { act: "toast", say: TOAST.tab });
});

test("press says that a tab has no folder, and does nothing else", () => {
  assert.deepEqual(pressed({ folder: null }), { act: "toast", say: TOAST.folder });
  assert.deepEqual(pressed({ folder: null, zoomed: "a" }), { act: "toast", say: "This tab has no folder to open Neovim in." });
});

// The owner's answers of 2026-12-08: a tab's Neovim that no shell pane stands beside is shown in its own folder,
// and is not hidden when that would close its tab.
test("press shows a view of a Neovim that no shell pane stands beside, with no folder to give it", () => {
  assert.deepEqual(pressed({ folder: null, nvim: { ...SHOWN, view: "changes", lone: true } }), { act: "go", unzoom: null });
  assert.deepEqual(pressed({ folder: null, nvim: { ...SHOWN, focused: false, lone: true } }), { act: "go", unzoom: null });
  assert.deepEqual(pressed({ folder: null, nvim: { pane: null, focused: false, view: null } }), { act: "show", unzoom: null });
});

test("press says that a Neovim alone in its tab is not hidden, as its tab would close with its pane", () => {
  const say = "Neovim is this tab's only pane, and hiding it would close the tab.";
  assert.deepEqual(pressed({ nvim: { ...SHOWN, lone: true } }), { act: "toast", say });
  assert.deepEqual(pressed({ folder: null, view: "changes", nvim: { ...SHOWN, view: "changes", lone: true } }), { act: "toast", say: TOAST.lone });
  assert.deepEqual(pressed({ nvim: { ...SHOWN, lone: false } }), { act: "hide" });
});

test("a Neovim is alone in its tab when the tab has no other pane, of a terminal or of a mod", () => {
  assert.equal(loneIn([pane("n")], TAB, "n"), true);
  assert.equal(loneIn([pane("n"), pane("a", { tab: OTHER_TAB }), modPane("m", OTHER_TAB)], TAB, "n"), true);
  assert.equal(loneIn([pane("n"), pane("a")], TAB, "n"), false);
  assert.equal(loneIn([pane("n"), modPane("m")], TAB, "n"), false);
});

test("a hidden Neovim is alone in no tab", () => {
  assert.equal(loneIn([pane("a")], TAB, null), false);
  assert.equal(loneIn([], TAB, null), false);
});

test("the question of a Neovim's own folder is an expression with no path in it", () => {
  assert.equal(CWD, "getcwd()");
});

test("press hides a Neovim with no folder asked, as a hide goes nowhere", () => {
  assert.deepEqual(pressed({ folder: null, nvim: SHOWN }), { act: "hide" });
});

test("the toasts this work adds each say one thing of their own", () => {
  const texts = Object.values(TOAST);
  assert.equal(new Set(texts).size, texts.length);
  for (const text of texts) assert.match(text, /^[A-Za-z].*\.$/);
});

test("the toasts say what the spec has them say", () => {
  assert.equal(TOAST.remote, "Neovim panes open on this computer's spaces only.");
  assert.equal(TOAST.missing, "nvim was not found.");
  assert.equal(TOAST.bare, "This Neovim has no herdr module: see nvim/README.md.");
});

// --- what a call through --remote-expr answered ---

// As nvim/tests/herdr.test.lua holds it: a call that fails ends with 2 and nothing on its standard output, and an
// answer of no view ends with 0 and nothing there either. The status tells the two apart.
const NO_MODULE = "Lua: Vim:E5108: Lua: [string \"v:lua\"]:1: module 'herdr' not found:\n\tno field package.preload['herdr']\nstack traceback:\n\t[C]: in function 'require'";

test("answerOf reads the view a call answered with", () => {
  assert.deepEqual(answerOf({ code: 0, stdout: "files\n", stderr: "" }), { ok: true, view: "files" });
  assert.deepEqual(answerOf({ code: 0, stdout: "changes", stderr: "" }), { ok: true, view: "changes" });
});

test("answerOf reads an answer of no view as a call that went well", () => {
  assert.deepEqual(answerOf({ code: 0, stdout: "", stderr: "" }), { ok: true, view: null });
});

test("answerOf reads no view from an answer that names none it knows", () => {
  assert.deepEqual(answerOf({ code: 0, stdout: "constructor", stderr: "" }), { ok: true, view: null });
});

test("answerOf tells a call that failed by its status, though it wrote nothing, as an answer of no view does", () => {
  assert.equal(answerOf({ code: 2, stdout: "", stderr: "" }).ok, false);
  assert.equal(answerOf({ code: 1, stdout: "files", stderr: "" }).ok, false);
});

test("answerOf says that a Neovim has no herdr module", () => {
  assert.deepEqual(answerOf({ code: 2, stdout: "", stderr: NO_MODULE }), { ok: false, say: "This Neovim has no herdr module: see nvim/README.md." });
});

test("answerOf says what the module said of a call it refused, on one line", () => {
  const stderr = "Lua: Vim:E5108: Lua: .../lua/herdr/init.lua:140: herdr: no view nope\nstack traceback:\n\t[C]: in function 'error'";
  assert.deepEqual(answerOf({ code: 2, stdout: "", stderr }), { ok: false, say: "Neovim: herdr: no view nope" });
});

test("answerOf cuts a long text of the module to 200 characters", () => {
  const { say } = answerOf({ code: 2, stdout: "", stderr: `herdr: no file /${"a".repeat(400)}` });
  assert.equal(say.length, 200);
  assert.ok(say.startsWith("Neovim: herdr: no file /aaa"));
});

test("answerOf says that Neovim did not answer for any other failure", () => {
  const stderr = "E247: Failed to connect to '/x.sock': connection refused. Send expression failed.";
  assert.deepEqual(answerOf({ code: 2, stdout: "", stderr }), { ok: false, say: TOAST.silent });
  assert.deepEqual(answerOf({ code: 2, stdout: "", stderr: "" }), { ok: false, say: TOAST.silent });
});

const REFUSED = "E247: Failed to connect to '/x.sock': connection refused. Send expression failed.";

test("pingOf is answers for a Neovim that gave the ping back", () => {
  assert.equal(pingOf({ code: 0, stdout: "1\n", stderr: "" }), "answers");
});

test("pingOf is refused where no Neovim listens: a socket that is not there, or one an ended Neovim left", () => {
  assert.equal(pingOf({ code: 2, stdout: "", stderr: REFUSED }), "refused");
});

test("pingOf is silent for a call that did not end, which is how nvim.js hands on a call that ran out of time", () => {
  assert.equal(pingOf(null), "silent");
});

test("pingOf is silent for any other end, so nothing is closed on a failure it cannot name", () => {
  assert.equal(pingOf({ code: 2, stdout: "", stderr: "something else" }), "silent");
  assert.equal(pingOf({ code: 0, stdout: "2", stderr: "" }), "silent");
  assert.equal(pingOf({ code: 1, stdout: "1", stderr: "" }), "silent");
});

test("the ping and the question of whether the module is loaded are expressions with no path in them", () => {
  assert.equal(PING, "1");
  assert.equal(READY, "luaeval('package.loaded.herdr ~= nil')");
});

test("readyOf is true once the config has loaded the module, and false for any other answer", () => {
  assert.equal(readyOf({ code: 0, stdout: "true\n", stderr: "" }), true);
  assert.equal(readyOf({ code: 0, stdout: "false\n", stderr: "" }), false);
  assert.equal(readyOf({ code: 2, stdout: "", stderr: REFUSED }), false);
  assert.equal(readyOf({ code: 2, stdout: "true", stderr: "" }), false);
  assert.equal(readyOf(null), false);
});

test("answerOf says that Neovim did not answer for a call that did not end", () => {
  assert.deepEqual(answerOf(null), { ok: false, say: TOAST.silent });
});

// --- a wait ---

// A clock no real time passes on: a sleep moves it by what was slept, and an ask by what the ask took.
const clocked = (askTakes, answers = () => null) => {
  const clock = { at: 1000, asks: 0 };
  const io = { now: () => clock.at, sleep: async (ms) => { clock.at += ms; }, step: 100 };
  const ask = async () => {
    clock.asks += 1;
    clock.at += askTakes;
    return answers(clock);
  };
  return { clock, io, ask };
};

test("until gives what the first ask that gives something gave, and asks no more", async () => {
  const { clock, io, ask } = clocked(0, ({ asks }) => (asks === 3 ? "t7" : null));
  assert.equal(await until(5000, ask, io), "t7");
  assert.equal(clock.asks, 3);
  assert.equal(clock.at, 1200);
});

test("until asks a step apart and gives null once the time is up", async () => {
  const { clock, io, ask } = clocked(0);
  assert.equal(await until(500, ask, io), null);
  assert.equal(clock.asks, 6);
  assert.equal(clock.at, 1500);
});

// An ask of a Neovim that does not answer takes its whole two seconds: the wait is the clock's, not a count of asks.
test("until is bounded by the clock, however long each ask takes", async () => {
  const { clock, io, ask } = clocked(2000);
  assert.equal(await until(10000, ask, io), null);
  assert.equal(clock.asks, 5);
  assert.ok(clock.at - 1000 < 10000 + 2000);
});

test("until gives what an ask gave though the time ran out while it was asked", async () => {
  const { clock, io, ask } = clocked(2000, () => "late");
  assert.equal(await until(1000, ask, io), "late");
  assert.equal(clock.asks, 1);
});

test("until asks once where no time is given", async () => {
  const { clock, io, ask } = clocked(0);
  assert.equal(await until(0, ask, io), null);
  assert.equal(clock.asks, 1);
});

// --- a press that failed where no rule foresaw it ---

test("failedOf says what ended a press, from an error or from any other thing thrown", () => {
  assert.equal(failedOf(new Error("chmod: Operation not permitted")), "Neovim: chmod: Operation not permitted");
  assert.equal(failedOf("timed out"), "Neovim: timed out");
  assert.equal(failedOf(undefined), "Neovim: undefined");
});

test("failedOf cuts a long text to 200 characters", () => {
  assert.equal(failedOf(new Error("x".repeat(400))).length, 200);
});
