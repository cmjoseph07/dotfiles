import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, realpathSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { CHANGES, HANDOFF, PING, TOAST, answerOf, changesOf, checkArgv, failedOf, foldersOf, goExpr, handed, isDoubtful, keepPage, keyboardPane, labelOf, lastKeyboard, lights, linkOf, loneIn, lost, nvimArgv, nvimOf, nvimTerminals, openExpr, orphans, pagesOf, pingOf, press, pressChanges, runsShell, socketOf, startedOn, sweep, theirs, topsArgv, topsIn, until, viewOf, vimString, whyOf, zoomedElsewhere } from "./model.js";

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

const STARTED = nvimArgv(SOCKET, goExpr("files", "/repo"));

// `runs` is the key of the program Herdr reads in the terminal now: nvim for a Neovim, shell for a shell.
const terminal = (address, { nvim = TAB, argv = STARTED, state = "live", runs = "nvim" } = {}) => ({
  address,
  argv,
  state,
  labels: nvim === null ? { "herdr.tab": TAB } : { "herdr.nvim": nvim },
  program: { key: runs },
});

// What the shell does with these words is in start.test.js. Herdr reads a shell as the program that follows it where its
// text has "$@", and shows the pane by that one's name and picture (src/programs.rs of Herdr).
test("nvimArgv is a shell that starts a Neovim on the socket, with its call as one Vim string", () => {
  const [shell, flag, text, ...words] = nvimArgv(SOCKET, goExpr("files", "/it's"));
  assert.deepEqual([shell, flag, text.includes('"$@"')], ["/bin/sh", "-c", true]);
  assert.deepEqual(words, ["sh", "nvim", "--listen", SOCKET, "--cmd", "let g:herdr_start = 'v:lua.require''herdr''.go(''files'', ''/it''''s'')'"]);
});

test("checkArgv is the same start with nothing to run", () => {
  assert.deepEqual(checkArgv(SOCKET), [...nvimArgv(SOCKET, "1").slice(0, 4), "true", "--listen", SOCKET]);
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

// One that runs since before an update of the mod was started by other words, and is a Neovim all the same.
test("startedOn is a terminal that was started on the socket, by whatever words", () => {
  for (const argv of [STARTED, ["nvim", "--listen", SOCKET], ["/opt/homebrew/bin/nvim", "--clean", "--listen", SOCKET, "a.txt"]]) assert.equal(startedOn(terminal("t1", { argv }), SOCKET), true);
});

for (const [name, argv] of [
  ["a shell", ["/bin/zsh", "-l"]],
  ["a Neovim that listens nowhere", ["nvim"]],
  ["a Neovim on another socket", nvimArgv(`${SOCKET}x`, goExpr("files", "/repo"))],
  ["nothing at all", null],
  ["words that are no list", `nvim --listen ${SOCKET}`],
]) {
  test(`startedOn is not a terminal started as ${name}`, () => {
    assert.equal(startedOn(terminal("t1", { argv }), SOCKET), false);
  });
}

test("only a terminal that was started on the socket and runs a shell is doubtful: a Neovim is none, nor is a shell of its own", () => {
  assert.equal(isDoubtful(terminal("t1", { runs: "shell" }), SOCKET), true);
  assert.equal(isDoubtful(terminal("t1"), SOCKET), false);
  assert.equal(isDoubtful(terminal("t1", { argv: ["/bin/zsh", "-l"], runs: "shell" }), SOCKET), false);
  assert.equal(runsShell({ address: "t1" }), false);
});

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

test("lost is a terminal started as the tab's Neovim whose socket refuses a call while a shell runs in it", () => {
  assert.equal(lost(terminal("t1", { runs: "shell" }), SOCKET, "refused"), true);
});

// A socket whose file was removed by hand refuses too, and its Neovim has what it has not saved.
test("lost is not a Neovim that still runs, though its socket refuses a call", () => {
  assert.equal(lost(terminal("t1"), SOCKET, "refused"), false);
});

test("lost is not a terminal whose socket refuses while Herdr names another program in it, or none", () => {
  assert.equal(lost(terminal("t1", { runs: "program" }), SOCKET, "refused"), false);
  assert.equal(lost({ ...terminal("t1"), program: undefined }, SOCKET, "refused"), false);
});

test("lost is not a shell under a Neovim's words whose socket a Neovim answers on", () => {
  assert.equal(lost(terminal("t1", { runs: "shell" }), SOCKET, "answers"), false);
  assert.equal(lost(terminal("t1", { runs: "shell" }), SOCKET, "silent"), false);
});

// What Herdr puts where a tab's Neovim was lost: the same address and labels, under the shell's own words.
const leftover = (runs = "shell") => terminal("t2", { argv: ["/bin/zsh", "-l"], runs });

test("the shell a lost Neovim left is not the person's while it waits at its prompt beside another pane", () => {
  assert.equal(theirs(leftover(), undefined, false), false);
  assert.equal(theirs(leftover(), "t1", false), false);
});

test("it is the person's once a link is clicked in it, another program runs in it, or the tab has no other shell pane", () => {
  assert.equal(theirs(leftover(), "t2", false), true);
  assert.equal(theirs(leftover("claude"), undefined, false), true);
  assert.equal(theirs(leftover(), undefined, true), true);
});

test("it is the person's where Herdr names no program in it, as what runs there is not known", () => {
  assert.equal(theirs({ ...leftover(), program: undefined }, undefined, false), true);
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
});

test("viewOf reads IDE where Neovim shows no view", () => {
  assert.equal(viewOf("nvim · init.lua"), "ide");
});

test("viewOf reads a name that holds the separator by its first word alone", () => {
  assert.equal(viewOf("Files · a · b"), "files");
  assert.equal(viewOf("nvim · Files · b"), "ide");
});

// The changes are a page of a mod of their own, and no view of a Neovim's.
for (const title of ["zsh", "", "Files", "Changes · init.lua", "files · x", "Files - x", "Files·x", " Files · x", "constructor · x", "__proto__ · x", "toString · x"]) {
  test(`viewOf reads no view from the title ${JSON.stringify(title)}, of another program`, () => {
    assert.equal(viewOf(title), null);
  });
}

test("viewOf reads no view from a title that is no text", () => {
  assert.equal(viewOf(null), null);
  assert.equal(viewOf(undefined), null);
});

// --- the three buttons ---

const shownSpace = (over = {}) => ({ id: "sp1", machine: null, active: true, tabs: [{ id: TAB, active: true }, { id: OTHER_TAB, active: false }], ...over });
const nvimPane = (title, over = {}) => pane("n", { terminal: "t9", title, focused: false, ...over });
const NVIM = [terminal("t9")];

test("lights are all out and none dim in a tab with a shell pane and no Neovim", () => {
  assert.deepEqual(lights(shownSpace(), [pane("a")], []), { lit: null, dim: false });
});

test("lights light the view the shown tab's Neovim is shown on, by its pane's title", () => {
  assert.deepEqual(lights(shownSpace(), [pane("a"), nvimPane("Files · repo")], NVIM), { lit: "files", dim: false });
});

// A git status picker opened by hand is no view: the title is as with none, and the changes light by their own pane.
test("lights light IDE while the tab's Neovim shows no view, a git status picker say, and are out while it is hidden", () => {
  assert.deepEqual(lights(shownSpace(), [pane("a"), nvimPane("nvim · repo")], NVIM), { lit: "ide", dim: false });
  assert.deepEqual(lights(shownSpace(), [pane("a"), nvimPane("Changes · repo")], NVIM), { lit: null, dim: false });
  assert.deepEqual(lights(shownSpace(), [pane("a"), nvimPane("nvim · one.txt")], NVIM), { lit: "ide", dim: false });
  assert.deepEqual(lights(shownSpace(), [pane("a")], NVIM), { lit: null, dim: false });
});

const changesPane = (over = {}) => ({ ...pane("c", { terminal: null, title: "changes-review", ...over }), mod: CHANGES.mod });

test("changesOf finds a tab's pane of the changes, by its mod, and no other tab's", () => {
  const mine = changesPane();
  assert.equal(changesOf([pane("a"), mine], TAB), mine);
  assert.equal(changesOf([pane("a"), mine], OTHER_TAB), null);
  assert.equal(changesOf([{ ...pane("a"), mod: "todo" }], TAB), null);
});

test("of two pages in a tab changesOf finds the one with the keyboard, so a press there closes it", () => {
  const [first, second] = [changesPane({ pane: "c1" }), changesPane({ pane: "c2", focused: true })];
  assert.equal(changesOf([first, second], TAB), second);
  assert.equal(changesOf([first, { ...second, focused: false }], TAB), first);
});

test("lights light Changes while the shown tab has their pane, and not for another tab's", () => {
  assert.deepEqual(lights(shownSpace(), [pane("a"), changesPane()], []), { lit: "changes", dim: false });
  assert.deepEqual(lights(shownSpace(), [pane("a"), changesPane()], NVIM), { lit: "changes", dim: false });
  assert.deepEqual(lights(shownSpace(), [pane("a"), changesPane({ tab: OTHER_TAB })], []), { lit: null, dim: false });
});

// The owner's own Neovim, on this config, sets the same title: it is not the tab's, and lights nothing.
test("lights are out for a Neovim started by hand, whatever its title", () => {
  assert.deepEqual(lights(shownSpace(), [pane("a", { title: "Files · repo" })], []), { lit: null, dim: false });
  assert.deepEqual(lights(shownSpace(), [pane("a"), nvimPane("Files · repo")], [terminal("t9", { nvim: null })]), { lit: null, dim: false });
});

test("lights follow the shown tab's Neovim, not another tab's", () => {
  const other = [terminal("t9", { nvim: OTHER_TAB })];
  assert.deepEqual(lights(shownSpace(), [pane("a"), nvimPane("Files · repo", { tab: OTHER_TAB })], other), { lit: null, dim: false });
  const both = [terminal("t9", { nvim: OTHER_TAB }), terminal("t8")];
  const panes = [pane("a"), nvimPane("Files · repo", { tab: OTHER_TAB }), pane("m", { terminal: "t8", title: "nvim · repo" })];
  assert.deepEqual(lights(shownSpace(), panes, both), { lit: "ide", dim: false });
});

test("lights are out where a pane and the label of its terminal name two tabs", () => {
  assert.deepEqual(lights(shownSpace(), [pane("a"), nvimPane("Files · repo", { tab: OTHER_TAB })], NVIM), { lit: null, dim: false });
  assert.deepEqual(lights(shownSpace(), [pane("a"), nvimPane("Files · repo")], [terminal("t9", { nvim: OTHER_TAB })]), { lit: null, dim: false });
});

test("lights read the tab that is shown, wherever it is among the space's tabs", () => {
  const second = shownSpace({ tabs: [{ id: OTHER_TAB, active: false }, { id: TAB, active: true }] });
  assert.deepEqual(lights(second, [pane("a"), nvimPane("Files · repo")], NVIM), { lit: "files", dim: false });
});

test("lights are out for a labeled terminal that has ended", () => {
  assert.deepEqual(lights(shownSpace(), [pane("a"), nvimPane("Files · repo")], [terminal("t9", { state: "exited" })]), { lit: null, dim: false });
});

test("lights are dim in a tab of a mod alone, which has no folder", () => {
  assert.deepEqual(lights(shownSpace(), [modPane("m")], []), { lit: null, dim: true });
  assert.deepEqual(lights(shownSpace(), [modPane("m"), pane("b", { tab: OTHER_TAB })], []), { lit: null, dim: true });
});

// A Neovim with no shell pane beside it is shown in its own folder, so a press there opens something.
test("lights are not dim in a tab whose only terminal is its Neovim, shown or hidden", () => {
  assert.deepEqual(lights(shownSpace(), [nvimPane("Files · repo")], NVIM), { lit: "files", dim: false });
  assert.deepEqual(lights(shownSpace(), [modPane("m")], NVIM), { lit: null, dim: false });
});

test("lights are dim and out in a space of another machine, whatever its panes read", () => {
  const remote = shownSpace({ machine: "vps" });
  assert.deepEqual(lights(remote, [pane("a"), nvimPane("Files · repo")], NVIM), { lit: null, dim: true });
});

test("lights are dim and out with no space shown, or no tab", () => {
  assert.deepEqual(lights(undefined, [pane("a")], NVIM), { lit: null, dim: true });
  assert.deepEqual(lights(shownSpace({ tabs: [] }), [pane("a")], NVIM), { lit: null, dim: true });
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

test("vimString refuses every control character, from the first to the last of them, and the delete", () => {
  for (const point of [...Array(32).keys(), 127])
    assert.throws(() => vimString(`/repo/a${String.fromCodePoint(point)}b`), /control character/, `U+${point.toString(16)}`);
});

// The second block of control characters, U+0080 to U+009F: a terminal that reads them acts on them as on the first.
const C1 = Array.from({ length: 32 }, (_, i) => 0x80 + i);
const named = (point) => `U+${point.toString(16).toUpperCase().padStart(4, "0")}`;

test("vimString refuses every control character of the second block, U+0080 to U+009F", () => {
  for (const point of C1) assert.throws(() => vimString(`/repo/a${String.fromCodePoint(point)}b`), /control character/, named(point));
});

test("vimString keeps the characters at either side of the second block, U+007E and U+00A0", () => {
  assert.equal(vimString("/repo/a~b\u00a0c"), "'/repo/a~b\u00a0c'");
});

const TRICKY = "/tmp/it's a/fold é r";

test("goExpr calls the module's go with the view and the folder, each one Vim string", () => {
  assert.equal(goExpr("files", "/repo"), "v:lua.require'herdr'.go('files', '/repo')");
  assert.equal(goExpr("ide", TRICKY), "v:lua.require'herdr'.go('ide', '/tmp/it''s a/fold é r')");
});

test("goExpr and openExpr name the folder Neovim is in where none is given", () => {
  assert.equal(goExpr("files", null), "v:lua.require'herdr'.go('files', getcwd())");
  assert.equal(openExpr("/a.txt", 4, null, null), "v:lua.require'herdr'.open('/a.txt', 4, v:null, getcwd())");
});

test("goExpr refuses a folder with a control character", () => {
  assert.throws(() => goExpr("files", "/repo\n/x"), /control character/);
});

test("goExpr sends the view as one Vim string too, and refuses one that is no text or holds a control character", () => {
  assert.equal(goExpr("it's", "/repo"), "v:lua.require'herdr'.go('it''s', '/repo')");
  assert.throws(() => goExpr(null, "/repo"), /no text/);
  assert.throws(() => goExpr("fi\nles", "/repo"), /control character/);
});

test("goExpr refuses a view with a control character of the second block, U+0080 to U+009F", () => {
  for (const point of C1) assert.throws(() => goExpr(`fi${String.fromCodePoint(point)}les`, "/repo"), /control character/, named(point));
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
  assert.deepEqual(pressed({ nvim: { ...SHOWN, view: "ide" } }), { act: "go", unzoom: null });
  assert.deepEqual(pressed({ view: "ide", nvim: SHOWN }), { act: "go", unzoom: null });
  assert.deepEqual(pressed({ nvim: { ...SHOWN, view: null } }), { act: "go", unzoom: null });
});

test("press goes to the view of a Neovim shown on that view without the keyboard", () => {
  assert.deepEqual(pressed({ nvim: { ...SHOWN, focused: false } }), { act: "go", unzoom: null });
});

test("press hides a Neovim shown on that view with the keyboard", () => {
  assert.deepEqual(pressed({ nvim: SHOWN }), { act: "hide" });
  assert.deepEqual(pressed({ view: "ide", nvim: { ...SHOWN, view: "ide" } }), { act: "hide" });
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
  assert.deepEqual(pressed({ machine: "vps" }), { act: "toast", say: "Files, Changes and IDE open on this computer's spaces only." });
  assert.deepEqual(pressed({ machine: "vps", nvim: SHOWN }), { act: "toast", say: TOAST.remote });
});

test("press says that a tab whose id names no socket gets no Neovim, and does nothing else", () => {
  assert.deepEqual(pressed({ socket: null }), { act: "toast", say: TOAST.tab });
  assert.deepEqual(pressed({ socket: null, nvim: SHOWN }), { act: "toast", say: TOAST.tab });
  assert.deepEqual(pressed({ socket: null, machine: "vps" }), { act: "toast", say: TOAST.remote });
});

test("press closes a lost Neovim's pane and starts one again, whatever was read of its pane", () => {
  assert.deepEqual(pressed({ nvim: { ...SHOWN, lost: true } }), { act: "restart", unzoom: null });
  assert.deepEqual(pressed({ view: "ide", zoomed: "a", nvim: { pane: null, focused: false, view: null, lost: true } }), { act: "restart", unzoom: "a" });
});

test("press says that a tab has no folder to start a Neovim again in, and closes nothing", () => {
  assert.deepEqual(pressed({ folder: null, nvim: { ...SHOWN, lost: true } }), { act: "toast", say: TOAST.folder });
});

test("press on another machine's space or a tab with no socket closes no lost Neovim", () => {
  assert.deepEqual(pressed({ machine: "vps", nvim: { ...SHOWN, lost: true } }), { act: "toast", say: TOAST.remote });
  assert.deepEqual(pressed({ socket: null, nvim: { ...SHOWN, lost: true } }), { act: "toast", say: TOAST.tab });
});

test("press says that a tab has no folder, and does nothing else", () => {
  assert.deepEqual(pressed({ folder: null }), { act: "toast", say: TOAST.folder });
  assert.deepEqual(pressed({ folder: null, zoomed: "a" }), { act: "toast", say: "This tab has no folder to open." });
});

// The owner's answers of 2026-12-08: a tab's Neovim that no shell pane stands beside is shown in its own folder,
// and is not hidden when that would close its tab.
test("press shows a view of a Neovim that no shell pane stands beside, with no folder to give it", () => {
  assert.deepEqual(pressed({ folder: null, nvim: { ...SHOWN, view: "ide", lone: true } }), { act: "go", unzoom: null });
  assert.deepEqual(pressed({ folder: null, nvim: { ...SHOWN, focused: false, lone: true } }), { act: "go", unzoom: null });
  assert.deepEqual(pressed({ folder: null, nvim: { pane: null, focused: false, view: null } }), { act: "show", unzoom: null });
});

test("press says that a Neovim alone in its tab is not hidden, as its tab would close with its pane", () => {
  const say = "Neovim is this tab's only pane, and hiding it would close the tab.";
  assert.deepEqual(pressed({ nvim: { ...SHOWN, lone: true } }), { act: "toast", say });
  assert.deepEqual(pressed({ folder: null, view: "ide", nvim: { ...SHOWN, view: "ide", lone: true } }), { act: "toast", say: TOAST.lone });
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

test("press hides a Neovim with no folder asked, as a hide goes nowhere", () => {
  assert.deepEqual(pressed({ folder: null, nvim: SHOWN }), { act: "hide" });
});

test("the toasts this work adds each say one thing of their own", () => {
  const texts = Object.values(TOAST);
  assert.equal(new Set(texts).size, texts.length);
  for (const text of texts) assert.match(text, /^[A-Za-z].*\.$/);
});

test("the toasts say what the spec has them say", () => {
  assert.equal(TOAST.remote, "Files, Changes and IDE open on this computer's spaces only.");
  assert.equal(TOAST.folder, "This tab has no folder to open.");
  assert.equal(TOAST.missing, "nvim was not found.");
  assert.equal(TOAST.bare, "This Neovim has no herdr module: see nvim/README.md.");
});

// --- what a call through --remote-expr answered ---

// As nvim/tests/herdr.test.lua holds it: a call that fails ends with 2 and nothing on its standard output, and an
// answer of no view ends with 0 and nothing there either. The status tells the two apart.
const NO_MODULE = "Lua: Vim:E5108: Lua: [string \"v:lua\"]:1: module 'herdr' not found:\n\tno field package.preload['herdr']\nstack traceback:\n\t[C]: in function 'require'";

test("answerOf reads the view a call answered with", () => {
  assert.deepEqual(answerOf({ code: 0, stdout: "files\n", stderr: "" }), { ok: true, view: "files" });
  assert.deepEqual(answerOf({ code: 0, stdout: "ide", stderr: "" }), { ok: true, view: "ide" });
});

test("answerOf reads an answer of no view as a call that went well", () => {
  assert.deepEqual(answerOf({ code: 0, stdout: "", stderr: "" }), { ok: true, view: null });
});

test("answerOf reads no view from an answer that names none it knows", () => {
  for (const stdout of ["constructor", "changes"]) assert.deepEqual(answerOf({ code: 0, stdout, stderr: "" }), { ok: true, view: null });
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

const REFUSED = "E247: Failed to connect to '/x.sock': connection refused. Send expression failed.";

test("answerOf says that Neovim did not answer where its socket refused the call, or nothing was written", () => {
  assert.deepEqual(answerOf({ code: 2, stdout: "", stderr: REFUSED }), { ok: false, say: TOAST.silent });
  assert.deepEqual(answerOf({ code: 2, stdout: "", stderr: "" }), { ok: false, say: TOAST.silent });
});

// The first is what a Neovim that shows its command-line window wrote, the second what Snacks did in one.
test("answerOf says the error Neovim named of any other call that failed, without what Lua put around it", () => {
  const E11 = "E11: Invalid in command-line window; <CR> executes, CTRL-C quits";
  for (const stderr of [
    `Lua: Vim:E5108: Lua: ...config/nvim/lua/herdr/init.lua:301: ${E11}\nstack traceback:\n\t[C]: in function 'nvim_set_current_win'`,
    `Lua: Vim:vim.schedule callback: .../snacks/win.lua:761: Lua: [string "vim/_core/editor"]:353: nvim_exec2(), line 1: Vim(sbuffer):${E11}\nstack traceback:\n\tE99: no error`,
  ]) assert.deepEqual(answerOf({ code: 2, stdout: "", stderr }), { ok: false, say: `Neovim: ${E11}` });
});

test("answerOf says the first line of a failure that names no error", () => {
  const stderr = "Lua: Vim:vim.schedule callback: .../snacks/win.lua:761: attempt to index a nil value\nstack traceback:\n\t[C]: in function 'x'";
  assert.deepEqual(answerOf({ code: 2, stdout: "", stderr }), { ok: false, say: "Neovim: Lua: Vim:vim.schedule callback: .../snacks/win.lua:761: attempt to index a nil value" });
});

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

test("whyOf says that no nvim was found, or in its own words what stood in the way of a start, on one short line", () => {
  assert.equal(whyOf({ code: 127, stdout: "", stderr: "" }), "nvim was not found.");
  assert.equal(whyOf({ code: 1, stdout: "", stderr: "mkdir: /x: Permission denied\n" }), "Neovim: mkdir: /x: Permission denied");
  assert.equal(whyOf({ code: 1, stdout: "", stderr: "x".repeat(400) }).length, 200);
});

test("whyOf says that the pane did not open where another Neovim listens, nothing stands in the way, or nothing could be asked", () => {
  for (const result of [{ code: 3, stdout: "", stderr: "" }, { code: 0, stdout: "", stderr: "a warning" }, null]) assert.equal(whyOf(result), TOAST.stuck);
});

test("answerOf says that Neovim did not answer for a call that did not end", () => {
  assert.deepEqual(answerOf(null), { ok: false, say: TOAST.silent });
});

// --- the top of a repo ---

test("the folders a press may come from are those of this computer's shell panes, each once", () => {
  const panes = [pane("a", { cwd: "/repo" }), pane("b", { cwd: "/repo" }), pane("c", { cwd: "/other", tab: OTHER_TAB }), pane("n", { terminal: "t9" }), pane("r", { terminal: "vps/t1" }), pane("d", { cwd: null }), modPane("m")];
  assert.deepEqual(foldersOf(panes, ["t9"]), ["/repo", "/other"]);
});

test("one program tells the top of each folder's repo, and a folder outside one or one that is gone as it is", (t) => {
  const root = realpathSync(mkdtempSync(join(tmpdir(), "ranch-tops-")));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const env = { PATH: process.env.PATH, HOME: root, GIT_CONFIG_NOSYSTEM: "1", GIT_CEILING_DIRECTORIES: root };
  const repo = join(root, "it's a \"repo\" $HOME\nof two lines");
  mkdirSync(join(repo, "a b/c"), { recursive: true });
  mkdirSync(join(root, "plain"));
  execFileSync("git", ["init", "-q", repo], { env });
  const folders = [join(repo, "a b/c"), join(root, "plain"), join(root, "gone"), repo];
  const [command, ...args] = topsArgv(folders);
  const { status, stdout, stderr } = spawnSync(command, args, { env, encoding: "utf8" });
  assert.deepEqual([status, stderr], [0, ""]);
  assert.deepEqual(topsIn(folders, { code: status, stdout, stderr }), [[folders[0], repo], [folders[1], folders[1]], [folders[2], folders[2]], [repo, repo]]);
});

test("where git was not asked each folder is its own top", () => {
  for (const result of [null, { code: 1, stdout: "/repo\0", stderr: "" }, { code: 0, stdout: "", stderr: "" }]) assert.deepEqual(topsIn(["/repo/sub"], result), [["/repo/sub", "/repo/sub"]]);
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
  assert.equal(failedOf(new Error("chmod: Operation not permitted"), "files"), "Neovim: chmod: Operation not permitted");
  assert.equal(failedOf("timed out", "ide"), "Neovim: timed out");
  assert.equal(failedOf(undefined, null), "Neovim: undefined");
});

test("failedOf names Changes for a press of theirs, which asks nothing of Neovim", () => {
  assert.equal(failedOf(new Error("no such pane"), "changes"), "Changes: no such pane");
});

test("failedOf cuts a long text to 200 characters", () => {
  assert.equal(failedOf(new Error("x".repeat(400))).length, 200);
});

// --- a link ---

// What Herdr gives a link handler for a Cmd-click on ./staged.txt:2:1 printed in a terminal (the spec's decisions
// log, 2026-12-07, Task 40): the path whole, with the ./ still in it.
const click = (link = {}, source = {}) => ({
  link: { kind: "file", raw: "./staged.txt:2:1", path: "/repo/sub/./staged.txt", line: 2, column: 1, ...link },
  source: { terminal: "t3", machine: null, cwd: "/repo/sub", pane: "p3", tab: TAB, space: "sp1", ...source },
});
const WANT = { path: "/repo/sub/./staged.txt", line: 2, column: 1, tab: TAB, terminal: "t3", folder: "/repo/sub" };

test("a link to a file, clicked in a terminal of the shown tab, is the tab's Neovim's: its path, line and column, the terminal and its folder", () => {
  assert.deepEqual(linkOf(click(), TAB), WANT);
});

test("a link with no line opens at the file's top, and one with no column at the line", () => {
  assert.deepEqual(linkOf(click({ line: undefined, column: undefined }), TAB), { ...WANT, line: null, column: null });
  assert.deepEqual(linkOf(click({ column: undefined }), TAB), { ...WANT, column: null });
});

test("a link clicked in a terminal that names no folder takes the file's own folder", () => {
  assert.deepEqual(linkOf(click({ path: "/repo/sub/deep/a.txt" }, { cwd: null }), TAB), { ...WANT, path: "/repo/sub/deep/a.txt", folder: "/repo/sub/deep" });
  assert.deepEqual(linkOf(click({ path: "/a.txt" }, { cwd: null }), TAB).folder, "/");
});

test("a link to a URL passes, whatever else it carries: its kind tells", () => {
  assert.equal(linkOf({ link: { kind: "url", raw: "https://x.dev", url: "https://x.dev" }, source: click().source }, TAB), null);
  assert.equal(linkOf(click({ kind: "url", url: "file:///repo/sub/staged.txt" }), TAB), null);
});

test("a link whose path did not resolve passes: no file is there, or the terminal is far", () => {
  assert.equal(linkOf(click({ path: null }), TAB), null);
  assert.equal(linkOf(click({ path: undefined }), TAB), null);
});

test("a link that names its file from somewhere, not from the root, passes", () => {
  assert.equal(linkOf(click({ path: "sub/a.txt" }), TAB), null);
  assert.equal(linkOf(click({ path: "" }), TAB), null);
});

test("a link clicked in a terminal on another machine passes", () => {
  assert.equal(linkOf(click({}, { machine: "vps", tab: `vps/${TAB}` }), `vps/${TAB}`), null);
  assert.equal(linkOf(click({}, { machine: "vps" }), TAB), null);
});

test("a link clicked in a terminal in no tab passes", () => {
  assert.equal(linkOf(click({}, { tab: null }), TAB), null);
  assert.equal(linkOf(click({}, { tab: null }), null), null);
  assert.equal(linkOf(click({}, { tab: undefined }), undefined), null);
});

// Herdr opens a pane in the shown tab, so the Neovim of another tab cannot be shown from here.
test("a link clicked in a terminal of a tab that is not the shown one passes", () => {
  assert.equal(linkOf(click({}, { tab: OTHER_TAB }), TAB), null);
  assert.equal(linkOf(click(), null), null);
});

test("a link to a path with a control character passes, as no such path travels to Neovim", () => {
  assert.equal(linkOf(click({ path: "/repo/a\nb.txt" }), TAB), null);
  assert.equal(linkOf(click({ path: "/repo/a\u007fb.txt" }), TAB), null);
  assert.equal(linkOf(click({ path: "/repo/a\u001bb.txt" }), TAB), null);
});

test("a link to a path with any control character passes, from the first to the last of them, and the delete", () => {
  for (const point of [...Array(32).keys(), 127])
    assert.equal(linkOf(click({ path: `/repo/a${String.fromCodePoint(point)}b.txt` }), TAB), null, `U+${point.toString(16)}`);
});

test("a link to a path with a control character of the second block, U+0080 to U+009F, passes", () => {
  for (const point of C1) assert.equal(linkOf(click({ path: `/repo/a${String.fromCodePoint(point)}b.txt` }), TAB), null, named(point));
});

test("a link to a path with a space or a letter beyond ASCII is Neovim's, its path whole", () => {
  for (const path of ["/repo/é/naïve 文.txt", "/repo/a b.txt"]) assert.equal(linkOf(click({ path }), TAB)?.path, path, path);
});

const PASSED = {
  pictures: ["png", "jpg", "jpeg", "gif", "webp", "bmp", "tif", "tiff", "heic", "heif", "avif", "ico", "icns", "svg", "psd"],
  PDFs: ["pdf"],
  archives: ["zip", "tar", "gz", "tgz", "bz2", "xz", "zst", "7z", "rar", "dmg", "pkg", "jar", "iso"],
  media: ["mp3", "wav", "flac", "ogg", "m4a", "aac", "mp4", "mov", "mkv", "avi", "webm", "m4v"],
};

for (const [kind, endings] of Object.entries(PASSED)) {
  test(`a link to one of the ${kind} passes, by its ending: ${endings.join(", ")}`, () => {
    for (const ending of endings) assert.equal(linkOf(click({ path: `/repo/a file.${ending}` }), TAB), null, ending);
  });
}

test("an ending passes in any case, and after any other ending", () => {
  assert.equal(linkOf(click({ path: "/repo/PIC.PNG" }), TAB), null);
  assert.equal(linkOf(click({ path: "/repo/pic.Jpg" }), TAB), null);
  assert.equal(linkOf(click({ path: "/repo/all.tar.gz" }), TAB), null);
});

// The ending is what follows the last dot of a name with something before that dot.
test("an ending after two dots passes: a..png is a picture", () => {
  for (const path of ["/repo/a..png", "/repo/a...PNG", "/repo/a b..pdf", "/repo/sub.d/a..tar..gz"]) assert.equal(linkOf(click({ path }), TAB), null, path);
});

test("a dot file has no ending, and a name's last ending alone tells: .png and a.b.txt are Neovim's", () => {
  for (const path of ["/repo/.png", "/repo/a.b.txt", "/repo/a..txt", "/repo/a.png.", "/repo/a..png/notes.txt"]) assert.equal(linkOf(click({ path }), TAB)?.path, path, path);
});

test("only the ending of the file's own name tells: a folder's, a name's start or its middle do not", () => {
  for (const path of ["/repo/shots.png/notes.txt", "/repo/png", "/repo/.png", "/repo/pdf.md", "/repo/a.png.txt", "/repo/zip", "/repo/a.pngx", "/repo/xpng", "/repo/Makefile", "/repo/a."]) {
    assert.equal(linkOf(click({ path }), TAB)?.path, path, path);
  }
});

test("the files a repo is made of are Neovim's, a hidden one and one with no ending among them", () => {
  for (const name of ["main.js", "SPEC.md", "init.lua", "data.json", "notes.txt", ".gitignore", "Makefile", "a.d.ts", "style.css", "x.rs", "run.sh", "page.html"]) {
    assert.equal(linkOf(click({ path: `/repo/${name}` }), TAB)?.path, `/repo/${name}`, name);
  }
});

// The click goes from link.js to the shown tab bar through the mod's own storage, as text.
test("what link.js hands over is read back as it was", () => {
  assert.deepEqual(handed(JSON.stringify(WANT)), WANT);
  assert.deepEqual(handed(JSON.stringify({ ...WANT, line: null, column: null })), { ...WANT, line: null, column: null });
});

test("what is no click of link.js's is read as nothing: no text, no JSON, another shape", () => {
  for (const text of [null, undefined, "", "{", "null", "7", "[]", '"x"', "{}"]) assert.equal(handed(text), null, String(text));
  for (const over of [{ path: null }, { path: 7 }, { path: "a.txt" }, { tab: null }, { terminal: null }, { folder: null }, { folder: 7 }, { line: "2" }, { line: 0 }, { line: 1.5 }, { column: -1 }, { column: "1" }]) {
    assert.equal(handed(JSON.stringify({ ...WANT, ...over })), null, JSON.stringify(over));
  }
});

test("what is handed over carries nothing beside the click's own fields", () => {
  assert.deepEqual(handed(JSON.stringify({ ...WANT, more: "x" })), WANT);
});

test("the handoff names one key of the mod's storage and one command of the mod, which is no view's", () => {
  assert.equal(typeof HANDOFF.key, "string");
  assert.ok(HANDOFF.key !== "panels");
  assert.ok(!["files", "changes", "focus"].includes(HANDOFF.command));
  assert.match(HANDOFF.command, /^[a-z]+$/);
});

// --- a link's press ---

// A link asks for no view: its press is the press's decision with no view.
const linked = (over = {}) => pressed({ view: null, ...over });

test("a link never hides a Neovim: shown with the keyboard, on a view or on none", () => {
  for (const view of ["files", "ide", null]) {
    assert.deepEqual(linked({ nvim: { ...SHOWN, view } }), { act: "go", unzoom: null }, String(view));
    assert.deepEqual(linked({ nvim: { ...SHOWN, view, lone: true } }), { act: "go", unzoom: null }, String(view));
  }
});

test("a link starts a Neovim where the tab has none, shows a hidden one, and goes to a shown one", () => {
  assert.deepEqual(linked(), { act: "start", unzoom: null });
  assert.deepEqual(linked({ nvim: { pane: null, focused: false, view: null } }), { act: "show", unzoom: null });
  assert.deepEqual(linked({ nvim: { ...SHOWN, focused: false } }), { act: "go", unzoom: null });
});

test("a link unzooms a tab zoomed on another pane, as a press does", () => {
  assert.deepEqual(linked({ zoomed: "a" }), { act: "start", unzoom: "a" });
});

test("a link meets a lost Neovim and a press at work as a press does", () => {
  assert.deepEqual(linked({ nvim: { ...SHOWN, lost: true } }), { act: "restart", unzoom: null });
  assert.deepEqual(linked({ busy: true }), { act: "drop" });
});

// --- a press of Changes ---

const pressedChanges = (over = {}) => pressChanges({ busy: false, machine: null, folder: "/repo", zoomed: null, changes: null, lone: false, nvim: null, ...over });
const shownChanges = (focused) => changesPane({ focused });

test("a press of Changes opens them, gives them the keyboard, or closes them", () => {
  assert.deepEqual(pressedChanges(), { act: "open", unzoom: null });
  assert.deepEqual(pressedChanges({ changes: shownChanges(false) }), { act: "focus", unzoom: null });
  assert.deepEqual(pressedChanges({ changes: shownChanges(true) }), { act: "close" });
});

test("a press of Changes for another folder than the shown page's opens a page, and for the same one gives it the keyboard", () => {
  const shown = shownChanges(false);
  assert.deepEqual(pressedChanges({ changes: shown, page: "/repo", dir: "/other" }), { act: "open", unzoom: null });
  assert.deepEqual(pressedChanges({ changes: shown, page: "/repo", dir: "/repo" }), { act: "focus", unzoom: null });
  assert.deepEqual(pressedChanges({ changes: shown, page: null, dir: "/repo" }), { act: "open", unzoom: null });
  assert.deepEqual(pressedChanges({ changes: shown, page: null, dir: null, folder: null }), { act: "focus", unzoom: null });
  assert.deepEqual(pressedChanges({ changes: shownChanges(true), page: "/repo", dir: "/other" }), { act: "close" });
  assert.deepEqual(pressedChanges({ changes: shown, page: "/repo", dir: "/other", zoomed: "p1" }), { act: "open", unzoom: "p1" });
});

test("the folders of the pages are read back from their text, and none from what is no such text", () => {
  assert.deepEqual(pagesOf('{"p1":"/repo"}'), { p1: "/repo" });
  for (const text of [null, "", "{", "null", "7", '"x"']) assert.deepEqual(pagesOf(text), {});
});

test("a page is kept with its folder, and those whose pane is gone are dropped", () => {
  assert.deepEqual(keepPage({ p1: "/a", p2: "/b" }, [{ pane: "p1" }, { pane: "p3" }], "p3", "/c"), { p1: "/a", p3: "/c" });
  assert.deepEqual(keepPage({ p3: "/a" }, [{ pane: "p3" }], "p3", "/c"), { p3: "/c" });
});

test("a zoom on another pane is ended where the changes are to be seen", () => {
  assert.deepEqual(pressedChanges({ zoomed: "p1" }), { act: "open", unzoom: "p1" });
  assert.deepEqual(pressedChanges({ zoomed: "p1", changes: shownChanges(false) }), { act: "focus", unzoom: "p1" });
});

test("a press of Changes says why it opens or closes nothing", () => {
  assert.deepEqual(pressedChanges({ busy: true }), { act: "drop" });
  assert.deepEqual(pressedChanges({ machine: "studio" }), { act: "toast", say: TOAST.remote });
  assert.deepEqual(pressedChanges({ changes: shownChanges(true), lone: true }), { act: "toast", say: TOAST.loneChanges });
  assert.deepEqual(pressedChanges({ folder: null }), { act: "toast", say: TOAST.folder });
  assert.deepEqual(pressedChanges({ folder: null, nvim: "p2" }), { act: "open", unzoom: null });
});
