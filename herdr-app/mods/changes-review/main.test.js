// The page itself, main.js, in Node: stand-ins take the place of Herdr and of what draws, and git is a real one on real
// repos. A case does what a person does, by the buttons and the keys, and reads what is drawn. How it looks, and that a
// click and a key come here at all, is for a look at the real thing.

import assert from "node:assert/strict";
import { execFile, execFileSync } from "node:child_process";
import { chmodSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { after, test } from "node:test";

// Every name main.js and parts.js take from the app. One they come to take beside these fails the import, by its name.
const MODULES = {
  herdr: ["agents", "checking", "exec", "home", "nextCommand", "notify", "panes", "props", "readTextFile", "run", "settings", "spaces", "theme", "watchFolder"],
  "gpui-kit": ["View", "div", "svg"],
  "gpui-base": ["h_flex", "v_flex", "Input", "InputState", "Textarea", "TextareaState"],
};
const standIns = Object.fromEntries(Object.entries(MODULES).map(([module, names]) => [module, `data:text/javascript,${encodeURIComponent(names.map((name) => `export const ${name} = globalThis.standIn.${name};`).join("\n"))}`]));
registerHooks({ resolve: (specifier, context, next) => (Object.hasOwn(standIns, specifier) ? { url: standIns[specifier], shortCircuit: true } : next(specifier, context)) });

/** Something drawn: it keeps what it was given that a person reads or presses, and takes every other word of style. */
const element = () => {
  const own = { id: null, tip: null, inside: [], on: {} };
  const el = new Proxy({}, {
    get: (_, name) => {
      if (name === "own") return own;
      return (...given) => {
        if (name === "id") own.id = given[0];
        else if (name === "tooltip") own.tip = given[0];
        else if (name === "child") own.inside.push(given[0]);
        else if (name === "children") own.inside.push(...given[0]);
        else if (name === "when") { if (given[0]) given[1](el); }
        else if (name.startsWith("on_")) own.on[name] = given.at(-1);
        return el;
      };
    },
  });
  return el;
};
class Box {
  constructor() { this.text = ""; this.told = {}; }
  static new() { return new this(); }
  value() { return this.text; }
  set_value(text) { this.text = text; }
  on(name, fn) { this.told[name] = fn; }
  focus() { this.told.focus?.(); }
}
const drawnBox = { new: () => element() };

// The one window all pages of a case are in.
const host = { shown: "t1", tabs: ["t1", "t2"], panes: [], agents: [], props: null, storage: new Map(), toasts: [], calls: [], hold: null, busy: 0 };
const never = new Promise(() => {});
globalThis.localStorage = { getItem: (key) => host.storage.get(key) ?? null, setItem: (key, value) => { host.storage.set(key, String(value)); }, removeItem: (key) => { host.storage.delete(key); } };
const env = { PATH: process.env.PATH, HOME: "/nonexistent", TMPDIR: tmpdir(), GIT_CONFIG_GLOBAL: "/dev/null", GIT_CONFIG_NOSYSTEM: "1", GIT_AUTHOR_NAME: "t", GIT_AUTHOR_EMAIL: "t@t", GIT_COMMITTER_NAME: "t", GIT_COMMITTER_EMAIL: "t@t" };
const runs = (command, args, { cwd } = {}) => new Promise((done) => { host.busy++; execFile(command, args, { cwd, env, maxBuffer: 64 << 20 }, (error, stdout, stderr) => { host.busy--; done({ code: error ? error.code : 0, stdout, stderr }); }); });
globalThis.standIn = {
  View: class {}, div: element, svg: element, h_flex: element, v_flex: element, Input: drawnBox, Textarea: drawnBox, InputState: Box, TextareaState: Box,
  agents: () => host.agents, checking: () => false, home: () => host.home, nextCommand: () => never, notify: (toast) => { host.toasts.push(toast); }, props: () => host.props, run: () => {},
  panes: () => host.panes, spaces: () => [{ active: true, tabs: host.tabs.map((id) => ({ id, active: id === host.shown })) }], watchFolder: () => never,
  settings: () => ({ zoom: 1, font_size: 13 }), theme: () => ({}),
  readTextFile: async (path) => { try { return new TextDecoder("utf-8", { fatal: true }).decode(readFileSync(path)); } catch (error) { if (error.code === "ENOENT") return null; throw error; } },
  exec: async (command, args, options) => { host.calls.push([command, ...args].join(" ")); await host.hold?.(command, args); return command === "hc" ? { code: 0, stdout: "", stderr: "" } : runs(command, args, options); },
};
const { default: Changes } = await import("./main.js");

const made = [];
after(() => { for (const folder of made) rmSync(folder, { recursive: true, force: true }); });
const folder = (name) => { const at = realpathSync(mkdtempSync(join(tmpdir(), name))); made.push(at); return at; };
const wait = (ms = 0) => new Promise((done) => setTimeout(done, ms));

const cx = {
  notify: () => {}, stop_propagation: () => {}, spawn: (fn) => { fn(cx); }, sleep: () => wait(), focus_handle: () => ({ focus: () => {}, is_focused: () => true }), write_to_clipboard: () => {},
  timer: { every: (_ms, fn) => { cx.ticks.push(fn); } }, ticks: [],
};

/** A repo of these files in its first commit, and a window with no page in it. */
const setup = (files) => {
  const root = folder("review-page-");
  Object.assign(host, { shown: "t1", tabs: ["t1", "t2"], panes: [], agents: [], storage: new Map(), toasts: [], calls: [], hold: null, home: folder("review-home-"), props: { dir: root } });
  const git = (...args) => execFileSync("git", args, { cwd: root, env, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  const write = (path, text) => { mkdirSync(dirname(join(root, path)), { recursive: true }); writeFileSync(join(root, path), text); };
  git("init", "-q", "-b", "main");
  for (const [path, text] of Object.entries(files)) write(path, text);
  git("add", "-A");
  git("commit", "-qm", "first");
  return { root, git, write, text: (path) => readFileSync(join(root, path), "utf8") };
};
const all = function* (el) { const it = el?.own ?? el; yield it; for (const one of it?.inside ?? []) yield* all(one); };

/** The page of a tab, as the Changes button opens it, with what a person can do with it. */
const open = async (tab = "t1") => {
  host.shown = tab;
  cx.ticks = [];
  const page = new Changes();
  const pane = { mod: "changes-review", tab, focused: false };
  host.panes.push(pane);
  page.init(null, cx);
  const p = {
    page, ticks: cx.ticks,
    draw: () => page.render(cx),
    /** Until the page rests: no program it started runs, a held one aside, and what it drew asks for no more. */
    rest: async () => { for (let calm = 0; calm < 3; calm = host.busy ? 0 : calm + 1) { p.draw(); await wait(5); } return p; },
    show: () => { host.shown = tab; return p.rest(); },
    read: async () => { page.read(cx); return p.rest(); },
    find: (id) => [...all(p.draw())].find((el) => el?.id === id) ?? null,
    has: (id) => p.find(id) !== null,
    texts: () => [...all(p.draw())].filter((el) => typeof el === "string"),
    says: (words) => p.texts().some((text) => text.includes(words)),
    click: (id, times = 1) => { const el = p.find(id); assert.ok(el, `${id} is on the page`); el.on.on_click({ click_count: times }, cx); },
    press: async (id) => { p.click(id); return p.rest(); },
    row: (key) => page.page.rows.find((row) => row.key === key),
    /** Comments on a line, as a press on its number and some words in the box do. */
    write: (key, words) => { page.pick(p.row(key), {}, cx); page.endPick(cx); page.box.set_value(words); },
    scope: (scope) => { page.setScope(scope, cx); return p.rest(); },
    close: () => { page.close(); host.panes.splice(host.panes.indexOf(pane), 1); },
  };
  while (!page.got && !page.trouble) await wait(5);
  return p.rest();
};
const lines = (n, change = {}) => Array.from({ length: n }, (_, i) => change[i + 1] ?? `line ${i + 1}`).join("\n") + "\n";

test("the pages of one folder in two tabs keep each other's comments and marks", async () => {
  const r = setup({ "a.txt": lines(9), "b.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  r.write("b.txt", lines(9, { 5: "five" }));
  const one = await open("t1");
  const two = await open("t2");
  await one.show();
  one.write("l:a.txt:+5", "from the first tab");
  await one.press("write-yes");
  await one.press("head-b.txt-view");
  await two.show();
  assert.equal(two.says("from the first tab"), true);
  two.write("l:a.txt:+6", "from the second tab");
  await two.press("write-yes");
  await one.show();
  assert.deepEqual(["from the first tab", "from the second tab", "1/2 viewed", "2 comments not sent yet"].map(one.says), [true, true, true, true]);
  await one.press("head-a.txt-view");
  await two.show();
  assert.equal(two.says("2/2 viewed"), true);
});

test("a file that has no change left starts again as one that was not viewed, and what is open in another stays so", async () => {
  const r = setup({ "a.txt": lines(9), "b.txt": lines(60) });
  r.write("a.txt", lines(9, { 5: "five" }));
  r.write("b.txt", lines(60, { 30: "x" }));
  const p = await open();
  await p.press("head-a.txt-view");
  await p.press("gap-g:b.txt:0-more");
  assert.ok(p.row("l:b.txt:+10"));
  for (const text of [lines(9), lines(9, { 5: "five" })]) { r.write("a.txt", text); await p.read(); }
  assert.deepEqual([p.says("0/2 viewed"), Boolean(p.row("l:b.txt:+10"))], [true, true]);
});

test("a comment on a commit is not lost by a page of another tab that shows what is not committed", async () => {
  const r = setup({ "a.txt": lines(9) });
  const one = await open("t1");
  await one.scope({ kind: "commit", id: r.git("rev-parse", "HEAD").trim() });
  one.write("l:a.txt:+5", "on the commit");
  await one.press("write-yes");
  const two = await open("t2");
  await two.scope({ kind: "work" });
  r.write("a.txt", lines(9, { 5: "five" }));
  await two.read();
  await one.show();
  assert.deepEqual([one.says("on the commit"), one.says("Not sent yet")], [true, true]);
});

test("each tab has back where its own page was left, its scope and the words half written in it", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const one = await open("t1");
  one.write("l:a.txt:+5", "first words");
  const two = await open("t2");
  await two.scope({ kind: "commit", id: r.git("rev-parse", "HEAD").trim() });
  two.write("l:a.txt:+2", "second words");
  host.shown = "t1";
  one.close();
  host.shown = "t2";
  two.close();
  const again = await open("t1");
  assert.deepEqual([again.page.box.value(), again.has("write"), again.says("Uncommitted")], ["first words", true, true]);
  const other = await open("t2");
  assert.deepEqual([other.page.box.value(), other.has("write"), other.says("Uncommitted")], ["second words", true, false]);
  // What was kept for a tab goes with it.
  host.shown = "t1";
  again.close();
  host.tabs = ["t2"];
  host.shown = "t2";
  other.close();
  assert.deepEqual(Object.keys(JSON.parse(host.storage.get("places"))), ["t2"]);
});

test("a page left at a commit that is no more can be turned to what there is", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const one = await open();
  await one.scope({ kind: "commit", id: r.git("rev-parse", "HEAD").trim() });
  one.close();
  for (const key of ["scope", "places"]) host.storage.set(key, host.storage.get(key).replace(/[0-9a-f]{40}/, "0".repeat(40)));
  const again = await open();
  assert.equal(again.says("Git could not read this folder"), true);
  await again.scope({ kind: "work" });
  assert.deepEqual([again.says("Uncommitted"), again.has("head-a.txt")], [true, true]);
});

test("a page that is out of sight reads nothing, also where another tab's page is in sight", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const one = await open("t1");
  await open("t2");
  host.calls = [];
  for (const tick of one.ticks) tick(cx);
  await wait(50);
  assert.deepEqual(host.calls, []);
});

test("a comment that is being written goes with its code as the file changes", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await open();
  p.write("l:a.txt:+5", "why five?");
  r.write("a.txt", `new\nmore\n${lines(9, { 5: "five" })}`);
  await p.read();
  assert.equal(p.says("On line 7"), true);
  await p.press("write-yes");
  assert.deepEqual(p.page.unsent().map(({ from, to, code, text }) => [from, to, code, text]), [[7, 7, ["five"], "why five?"]]);
});

test("a comment that is being written stays where its code or its file is gone, and says so", async () => {
  const r = setup({ "a.txt": lines(9), "b.txt": "b\n" });
  r.write("a.txt", lines(9, { 5: "five" }));
  r.write("b.txt", "b2\n");
  const p = await open();
  p.write("l:a.txt:+5", "why five?");
  r.write("a.txt", lines(9, { 5: "six" }));
  await p.read();
  assert.deepEqual([p.has("write"), p.says("The code this is on has changed since")], [true, true]);
  for (const path of ["a.txt", "b.txt"]) {
    r.git("checkout", "-q", "--", path);
    await p.read();
    assert.equal(p.says("On a.txt, which is no longer here"), true);
    await p.press("write-yes");
    assert.deepEqual([p.has("write"), p.page.box.value(), p.says("no longer on the page"), p.page.unsent()], [true, "why five?", true, []]);
  }
  p.close();
  const again = await open();
  assert.deepEqual([again.has("write"), again.page.box.value()], [true, "why five?"]);
  r.write("a.txt", lines(9, { 5: "five" }));
  await again.read();
  await again.press("write-yes");
  assert.deepEqual(again.page.unsent().map(({ from, text }) => [from, text]), [[5, "why five?"]]);
});

test("why a commit was refused is there in full until it is put away or another thing is done", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  r.write(".git/hooks/pre-commit", "#!/bin/sh\necho 'lint: running'\necho 'a.txt:5 no numbers in words'\nexit 1\n");
  chmodSync(join(r.root, ".git/hooks/pre-commit"), 0o755);
  const p = await open();
  p.page.message.set_value("five");
  await p.press("commit");
  r.write("c.txt", "c\n");
  await p.read();
  assert.equal(p.find("trouble").tip, "lint: running\na.txt:5 no numbers in words");
  assert.deepEqual([p.says("a.txt:5 no numbers in words"), p.page.message.value()], [true, "five"]);
  await p.press("trouble-x");
  assert.equal(p.has("trouble"), false);
});

test("a large file asked for as the page is turned to another scope does not come onto that one", async () => {
  const r = setup({ "big.txt": lines(10) });
  r.write("big.txt", lines(5000));
  r.git("commit", "-qam", "big");
  r.write("big.txt", lines(5000, { 7: "seven" }));
  const p = await open();
  await p.scope({ kind: "commit", id: r.git("rev-parse", "HEAD").trim() });
  let go;
  host.hold = async (_command, args) => { if (args.includes(":(top,literal)big.txt")) await new Promise((done) => { go = done; }); };
  await p.press("head-big.txt");
  p.click("late-n:big.txt");
  await wait(20);
  await p.scope({ kind: "work" });
  go();
  host.hold = null;
  await wait(100);
  await p.rest();
  assert.deepEqual([p.page.files()[0].add, p.says("Uncommitted"), p.page.page.rows.filter((row) => row.kind === "line").length], [1, true, 8]);
});

test("a large file that was opened stays open as it changes, and shows its text as it is", async () => {
  const r = setup({ "big.txt": lines(10) });
  r.write("big.txt", lines(5000, { 4000: "good" }));
  const p = await open();
  await p.press("head-big.txt");
  await p.press("late-n:big.txt");
  const text = () => p.row("l:big.txt:+4000")?.line.text;
  assert.equal(text(), "good");
  r.write("big.txt", lines(5000, { 4000: "evil" }));
  await p.read();
  assert.equal(text(), "evil");
  await p.press("head-big.txt-view");
  p.close();
  assert.equal((await open()).says("1/1 viewed"), true);
});

test("a double click discards one change, and so does a second click before the page has read again", async () => {
  const r = setup({ "a.txt": lines(60) });
  r.write("a.txt", lines(60, { 5: "five", 25: "x", 45: "y" }));
  const p = await open();
  p.click("gap-g:a.txt:0-drop");
  p.click("gap-g:a.txt:0-drop");
  await p.rest();
  p.click("gap-g:a.txt:0-drop", 2);
  await p.rest();
  assert.equal(r.text("a.txt"), lines(60, { 25: "x", 45: "y" }));
  let go;
  host.hold = async (_command, args) => { if (args.includes("status")) await new Promise((done) => { go = done; }); };
  p.click("gap-g:a.txt:0-drop");
  while (!go) await wait(5);
  p.click("gap-g:a.txt:0-drop");
  host.hold = null;
  go();
  await p.rest();
  assert.equal(r.text("a.txt"), lines(60, { 45: "y" }));
});

test("a file in conflict has no button that discards, on its head or on a change of it", async () => {
  const r = setup({ "a.txt": "a\n", "b.txt": "b\n" });
  r.git("switch", "-qc", "other");
  r.write("a.txt", "other\n");
  r.git("commit", "-qam", "other");
  r.git("switch", "-q", "main");
  r.write("a.txt", "main\n");
  r.git("commit", "-qam", "main");
  r.write("b.txt", "b2\n");
  assert.throws(() => r.git("merge", "other"));
  const p = await open();
  assert.deepEqual(["gap-g:a.txt:0", "head-a.txt-drop", "gap-g:a.txt:0-drop", "head-b.txt-drop", "gap-g:b.txt:0-drop"].map(p.has), [true, false, false, true, true]);
});

test("each thing that was discarded comes back, the last one first", async () => {
  const r = setup({ "a.txt": lines(60), "b.txt": "b\n" });
  const changed = lines(60, { 5: "five", 25: "x" });
  r.write("a.txt", changed);
  r.write("b.txt", "b2\n");
  const p = await open();
  await p.press("gap-g:a.txt:0-drop");
  await p.press("head-b.txt-drop");
  assert.deepEqual([r.text("a.txt"), r.text("b.txt")], [lines(60, { 25: "x" }), "b\n"]);
  await p.press("undo");
  assert.deepEqual([r.text("b.txt"), p.says("Discarded a change in a.txt")], ["b2\n", true]);
  await p.press("undo");
  assert.deepEqual([r.text("a.txt"), p.has("undo")], [changed, false]);
});

test("all is staged by its button where a removal is staged already, and unstaged by it again", async () => {
  const r = setup({ "a.txt": "a\n", "b.txt": "b\n" });
  r.git("rm", "-q", "a.txt");
  r.write("b.txt", "b2\n");
  const p = await open();
  await p.press("stage-all");
  assert.deepEqual([r.git("status", "--porcelain"), p.has("trouble")], ["D  a.txt\nM  b.txt\n", false]);
  await p.press("unstage-all");
  assert.equal(r.git("status", "--porcelain"), " D a.txt\n M b.txt\n");
});

test("a comment changed while it is being sent is one that was not sent yet", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await open();
  host.agents = [{ tab: "t1", address: "t9", status: "idle", program: { name: "Claude" } }];
  p.write("l:a.txt:+5", "one");
  await p.press("write-yes");
  let go;
  host.hold = async (command) => { if (command === "hc") await new Promise((done) => { go = done; }); };
  p.click("send");
  while (!go) await wait(5);
  const [{ id }] = p.page.unsent();
  await p.press(`say-${id}-edit`);
  p.page.box.set_value("one, and two");
  await p.press("write-yes");
  go();
  await p.rest();
  assert.equal(p.says("1 comment not sent yet"), true);
});
