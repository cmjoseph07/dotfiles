import assert from "node:assert/strict";
import { execFile, execFileSync } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { after, test } from "node:test";
import { runInThisContext } from "node:vm";

const MODULES = {
  herdr: ["agents", "checking", "exec", "home", "nextCommand", "notify", "panes", "props", "readTextFile", "run", "settings", "spaces", "theme", "watchFolder", "window"],
  "gpui-kit": ["PathBuilder", "View", "div", "svg"],
  "gpui-base": ["h_flex", "v_flex", "Input", "InputState", "ScrollHandle", "Scrollbar", "Textarea", "TextareaState", "VirtualListScrollHandle", "v_virtual_list"],
};
const standIns = Object.fromEntries(Object.entries(MODULES).map(([module, names]) => [module, `data:text/javascript,${encodeURIComponent(names.map((name) => `export const ${name} = globalThis.standIn.${name};`).join("\n"))}`]));
registerHooks({ resolve: (specifier, context, next) => (Object.hasOwn(standIns, specifier) ? { url: standIns[specifier], shortCircuit: true } : next(specifier, context)) });

const forOneCall = (fn) => (e, cx) => {
  let isLive = true;
  const own = cx && new Proxy(cx, { get: (all, name) => { assert.ok(isLive, `a context is good for its own call alone: ${String(name)}`); return all[name]; } });
  try { return fn(e, own); } finally { isLive = false; }
};
const element = (box = null) => {
  const own = { id: null, tip: null, box, inside: [], on: {}, top: null, h: null, bg: null, text_color: null, border_color: null, follows: null };
  const el = new Proxy({}, {
    get: (_, name) => {
      if (name === "own") return own;
      return (...given) => {
        if (name === "id") own.id = given[0];
        else if (name === "tooltip") own.tip = given[0];
        else if (["top", "h", "bg", "text_color", "border_color"].includes(name)) own[name] = given[0];
        else if (name === "track_scroll") own.follows = given[0];
        else if (name === "child") own.inside.push(given[0]);
        else if (name === "children") own.inside.push(...given[0]);
        else if (name === "when") { if (given[0]) given[1](el); }
        else if (name.startsWith("on_")) { assert.ok(!host.isRow, "the kit takes no handler inside a row of a list"); own.on[name] = forOneCall(given.at(-1)); }
        return el;
      };
    },
  });
  return el;
};
const kept = (one) => { assert.ok(!cx.isDrawing, "nothing that is kept is made while the page is drawn"); return one; };
class Box {
  constructor() { this.text = ""; this.told = {}; }
  static new() { return kept(new this()); }
  value() { return this.text; }
  set_value(text) { this.text = text; }
  on(name, fn) { this.told[name] = forOneCall(fn); }
  focus() { give(this); }
}
const drawnBox = { new: (box) => element(box) };

const host = { shown: "t1", tabs: ["t1", "t2"], panes: [], agents: [], props: null, storage: new Map(), toasts: [], calls: [], hold: null, busy: 0, active: true, over: [], keyboard: null, theme: null, watches: [] };
const stores = new Map();
Object.defineProperty(host, "storage", {
  get: () => { const key = JSON.stringify(host.props); if (!stores.has(key)) stores.set(key, new Map()); return stores.get(key); },
  set: (store) => { stores.set(JSON.stringify(host.props), store); },
});
const give = (to) => {
  const had = host.keyboard;
  if (had === to) return;
  host.keyboard = to;
  to?.told?.focus?.();
  had?.told?.blur?.();
};
const cover = (...over) => { host.over = over; if (over.some((name) => name !== "toast")) give(null); };
const never = new Promise(() => {});
globalThis.localStorage = { getItem: (key) => host.storage.get(key) ?? null, setItem: (key, value) => { host.storage.set(key, String(value)); }, removeItem: (key) => { host.storage.delete(key); } };
const env = { PATH: process.env.PATH, HOME: "/nonexistent", TMPDIR: tmpdir(), GIT_CONFIG_GLOBAL: "/dev/null", GIT_CONFIG_NOSYSTEM: "1", GIT_AUTHOR_NAME: "t", GIT_AUTHOR_EMAIL: "t@t", GIT_COMMITTER_NAME: "t", GIT_COMMITTER_EMAIL: "t@t" };
const runs = (command, args, { cwd } = {}) => new Promise((done) => { host.busy++; execFile(command, args, { cwd, env, maxBuffer: 64 << 20 }, (error, stdout, stderr) => { host.busy--; done({ code: error ? error.code : 0, stdout, stderr }); }); });
globalThis.standIn = {
  View: class {}, div: element, svg: element, h_flex: element, v_flex: element, Input: drawnBox, Textarea: drawnBox, InputState: Box, TextareaState: Box,
  agents: () => host.agents, checking: () => false, home: () => host.home, nextCommand: () => never, notify: (toast) => { host.toasts.push(toast); }, props: () => host.props, run: (name) => { host.ran.push([name, JSON.parse(globalThis[Symbol.for("ranch.open")])]); },
  panes: () => host.panes, spaces: () => [{ active: true, tabs: host.tabs.map((id) => ({ id, active: id === host.shown })) }], watchFolder: (dir) => new Promise((tell) => { host.watches.push({ dir, tell }); }),
  settings: () => ({ zoom: 1, font_size: host.letters }), theme: () => host.theme, window: () => ({ active: host.active, visible: true }),
  ScrollHandle: { new: () => kept({ at: null, scroll_to_item(i) { this.at = i; } }) },
  v_virtual_list: (id, many, _size, keyOf, draw) => {
    const el = element();
    const middle = Math.ceil(many / 2);
    for (const [start, end] of [[0, middle], [middle, many]]) {
      host.isRow = true;
      let rows;
      try { rows = draw({ start, end }); } finally { host.isRow = false; }
      rows.forEach((row, i) => { const key = keyOf(start + i); el.child(row.id(key).on_click((_e, cx) => el.own.on.on_item_click(key, cx))); });
    }
    return el.id(id);
  },
  VirtualListScrollHandle: { new: () => kept({ at: null, scroll_to_item(i) { this.at = i; }, offset: () => ({ x: 0, y: 0 }), viewport_size: () => ({ width: 700, height: 208 }) }) },
  Scrollbar: { vertical: element },
  PathBuilder: {
    stroke: () => {
      const path = { isDashed: false, steps: [] };
      const pen = new Proxy({}, { get: (_, name) => (...given) => { if (name === "build") return path; if (name === "dash_array") path.isDashed = true; else path.steps.push([name, ...given]); return pen; } });
      return pen;
    },
  },
  readTextFile: async (path) => { try { return new TextDecoder("utf-8", { fatal: true }).decode(readFileSync(path)); } catch (error) { if (error.code === "ENOENT") return null; throw error; } },
  exec: async (command, args, options) => { host.calls.push([command, ...args].join(" ")); await host.hold?.(command, args); return command === "hc" ? { code: 0, stdout: "", stderr: "" } : command === "herdr-app" ? { code: 0, stdout: JSON.stringify({ layout: "Ranch", overlays: host.over, errors: [] }), stderr: "" } : runs(command, args, options); },
};
globalThis.window = { paint_path: (line, tone) => { const el = element(); Object.assign(el.own, { line, tone }); return el; } };
const { default: Changes } = await import("./main.js");
const { fileHead, inks } = await import("./parts.js");

const made = [];
after(() => { for (const folder of made) rmSync(folder, { recursive: true, force: true, maxRetries: 9 }); });
const folder = (name) => { const at = realpathSync(mkdtempSync(join(tmpdir(), name))); made.push(at); return at; };
const wait = (ms = 0) => new Promise((done) => setTimeout(done, ms));
const endedInLayout = (page, work) => {
  page.overviewHeight = () => { for (;;); };
  globalThis.turn = work;
  assert.throws(() => runInThisContext("turn()", { timeout: 50 }), { code: "ERR_SCRIPT_EXECUTION_TIMEOUT" });
  delete page.overviewHeight;
};

const cx = {
  notify: () => { assert.ok(!cx.isDrawing, "Herdr is told nothing while it draws"); cx.told = true; cx.times++; }, told: false, times: 0, isDrawing: false, stop_propagation: () => {}, spawn: (fn) => { fn(cx); }, sleep: async () => { host.busy++; await wait(); host.busy--; }, focus_handle: () => { const keys = { focus: () => give(keys), is_focused: () => host.keyboard === keys }; return keys; }, write_to_clipboard: () => {},
  timer: { every: (ms, fn) => { cx.ticks.push({ ms, fn }); } }, ticks: [],
};

const setup = (files) => {
  const root = folder("review-page-");
  Object.assign(host, { shown: "t1", tabs: ["t1", "t2"], panes: [], agents: [], storage: new Map(), toasts: [], calls: [], ran: [], hold: null, active: true, over: [], keyboard: null, theme: { selected: "lit" }, watches: [], letters: 13, home: folder("review-home-"), props: { dir: root } });
  const git = (...args) => execFileSync("git", args, { cwd: root, env, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  const write = (path, text) => { mkdirSync(dirname(join(root, path)), { recursive: true }); writeFileSync(join(root, path), text); };
  git("init", "-q", "-b", "main");
  for (const [path, text] of Object.entries(files)) write(path, text);
  git("add", "-A");
  git("commit", "-qm", "first");
  return { root, git, write, text: (path) => readFileSync(join(root, path), "utf8") };
};
const all = function* (el) { const it = el?.own ?? el; yield it; for (const one of it?.inside ?? []) yield* all(one); };

const open = async (tab = "t1") => {
  host.shown = tab;
  cx.ticks = [];
  const page = new Changes();
  const pane = { mod: "changes-review", tab, focused: false };
  host.panes.push(pane);
  page.init(null, cx);
  const p = {
    page, ticks: cx.ticks,
    draw: () => {
      const live = JSON.stringify([host.shown, host.tabs, host.panes, host.agents, host.theme, host.props, host.letters]);
      if (!p.drawn || p.times !== cx.times || p.live !== live) {
        Object.assign(p, { times: cx.times, live });
        cx.isDrawing = true;
        try { p.drawn = forOneCall((_e, cx) => page.render(cx))(null, cx); } finally { cx.isDrawing = false; }
      }
      if ([page.box, page.message, page.filter, page.branch].includes(host.keyboard) && ![...all(p.drawn)].some((el) => el?.box === host.keyboard)) give(null);
      return p.drawn;
    },
    rest: async () => { for (let calm = 0; calm < 3; calm = host.busy || cx.times !== p.times ? 0 : calm + 1) { p.draw(); await wait(5); } const shown = p.looks(); assert.equal(p.anew(), shown, "Herdr is told of all that is to be drawn anew"); return p; },
    show: () => { host.shown = tab; p.drawn = null; return p.rest(); },
    read: async () => { page.read(cx); return p.rest(); },
    find: (id) => [...all(p.draw())].find((el) => el?.id === id) ?? null,
    has: (id) => p.find(id) !== null,
    sees: (id) => { const row = p.find("body").inside.find((one) => [...all(one)].some((el) => el?.id === id))?.own; return Boolean(row) && row.top >= 38 && row.top + row.h <= page.room(); },
    wheel: (down) => { p.find("body").on.on_scroll_wheel({ delta: { x: 0, y: -down } }, cx); return p.rest(); },
    texts: () => [...all(p.draw())].filter((el) => typeof el === "string"),
    says: (words) => p.texts().some((text) => text.includes(words)),
    click: (id, times = 1) => { const el = p.find(id); assert.ok(el, `${id} is on the page`); el.on.on_click({ click_count: times }, cx); },
    press: async (id) => {
      const before = p.looks();
      cx.told = false;
      p.click(id);
      assert.ok(cx.told || p.anew() === before, `Herdr is told to draw what a press of ${id} changes`);
      return p.rest();
    },
    row: (key) => page.page.rows.find((row) => row.key === key),
    write: (key, words) => { page.pick(p.row(key), {}, cx); page.endPick(cx); p.type(words); },
    press_: (key, held = {}) => {
      let by = true;
      if (host.keyboard) page.key({ key, modifiers: { control: false, alt: false, platform: false, shift: false, ...held } }, { ...cx, stop_propagation: () => { by = false; } });
      return by;
    },
    type: (words) => {
      for (const letter of words) {
        if (!p.press_(letter === " " ? "space" : letter) || !(host.keyboard instanceof Box)) continue;
        host.keyboard.text += letter;
        host.keyboard.told.change?.({}, cx);
      }
    },
    key: (key, held) => { p.press_(key, held); return p.rest(); },
    enter: () => { host.keyboard.told.submit({}, cx); return p.rest(); },
    erase: () => { host.keyboard.text = ""; host.keyboard.told.change?.({}, cx); },
    looks: () => JSON.stringify([...all(p.draw())].map((el) => (el?.on ? [el.id, el.bg] : el))),
    anew: () => { p.drawn = null; return p.looks(); },
    keys: async (...names) => {
      for (const name of names) {
        const before = p.looks();
        cx.told = false;
        const rest = p.key(name);
        assert.ok(cx.told || p.anew() === before, `Herdr is told to draw what ${name} changes`);
        await rest;
      }
      return p;
    },
    scopes: () => [...all(p.find("scopes"))].filter((el) => el?.on?.on_click),
    lit: () => p.scopes().filter((el) => el.bg === "lit").map((el) => el.id),
    inSight: () => {
      const list = [...all(p.draw())].find((el) => el?.follows);
      const row = list?.inside[list.follows.at]?.own.id ?? null;
      if (list) list.follows.at = null;
      return row;
    },
    has_keys: () => page.handle.is_focused(),
    take: () => { for (const one of host.panes) one.focused = one === pane; return p.rest(); },
    tick: async () => { for (const { ms, fn } of p.ticks) if (ms <= 250) fn(cx); do await wait(20); while (host.busy); },
    point: async (id) => {
      const e = { position: { x: id.length, y: 7 }, click_count: 1 };
      const { on } = p.find(id);
      for (const el of [...all(p.draw())]) el?.on?.on_mouse_down_out?.(e, cx);
      on.on_mouse_down(e, cx);
      return p.press(id);
    },
    scope: (scope) => { page.setScope(scope, cx); return p.rest(); },
    close: () => { page.close(); host.panes.splice(host.panes.indexOf(pane), 1); },
  };
  p.draw();
  for (let tries = 0; tries < 4000 && !page.got && !page.trouble; tries++) await wait(5);
  return p.rest();
};
const quit = (...pages) => {
  const kept = new Map(host.storage);
  for (const p of pages) p.close();
  host.storage = kept;
  give(null);
};
const asks = () => host.calls.filter((call) => call === "herdr-app status").length;
const lines = (n, change = {}) => Array.from({ length: n }, (_, i) => change[i + 1] ?? `line ${i + 1}`).join("\n") + "\n";
const until = async (is) => { for (let tries = 0; tries < 300 && !is(); tries++) await wait(10); assert.ok(is()); };
const held = (word) => { let go = () => {}; host.hold = async (_command, args) => { if (args.includes(word)) await new Promise((done) => { go = done; }); }; return () => { host.hold = null; go(); }; };
const bare = () => { const far = folder("review-far-"); execFileSync("git", ["init", "-q", "--bare", "-b", "main", far], { env }); return far; };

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
  host.shown = "t1";
  again.close();
  host.tabs = ["t2"];
  host.shown = "t2";
  other.close();
  assert.deepEqual(Object.keys(JSON.parse(host.storage.get("places"))), ["t2"]);
});

test("what is half written in the two boxes is there after Herdr was quit, for each tab its own, and after the next quit too", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const one = await open("t1");
  one.write("l:a.txt:+5", "first words");
  one.page.message.focus();
  one.type("a message");
  const two = await open("t2");
  await two.scope({ kind: "commit", id: r.git("rev-parse", "HEAD").trim() });
  two.write("l:a.txt:+2", "second words");
  quit(one, two);
  for (let times = 0; times < 2; times++) {
    const again = await open("t1");
    assert.deepEqual([again.page.box.value(), again.says("On line 5"), again.page.message.value()], ["first words", true, "a message"]);
    const other = await open("t2");
    assert.deepEqual([other.page.box.value(), other.says("On line 2"), other.page.message.value()], ["second words", true, ""]);
    quit(again, other);
  }
});

test("a page with words in a box is after a quit as it stood at the last letter: its folds, the comment that was being changed and its place, until it is moved", async () => {
  const r = setup({ "a.txt": lines(200), "b.txt": lines(9) });
  r.write("a.txt", lines(200).replaceAll("line", "row"));
  r.write("b.txt", lines(9, { 5: "five" }));
  const p = await open();
  p.write("l:a.txt:+99", "why");
  await p.press("write-yes");
  p.page.fold(p.page.byKey().get("b.txt"), cx);
  const [{ id }] = p.page.unsent();
  await p.press(`say-${id}-edit`);
  p.type(" this");
  const { top } = p.page;
  quit(p);
  const again = await open();
  assert.deepEqual([top > 0, again.page.top, again.row("l:b.txt:+5")], [true, top, undefined]);
  await again.wheel(300);
  r.write("b.txt", lines(9, { 5: "six" }));
  await again.read();
  assert.equal(again.page.top, top + 300);
  await again.press("write-yes");
  assert.deepEqual(again.page.unsent().map((one) => [one.id, one.text]), [[id, "why this"]]);
});

test("a commit message with no comment beside it is there after a quit, and after the next one with nothing typed", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await open();
  p.page.message.focus();
  p.type("a message");
  quit(p);
  for (let times = 0; times < 2; times++) {
    const again = await open();
    assert.equal(again.page.message.value(), "a message");
    quit(again);
  }
});

test("a comment that is cancelled in one tab leaves the words half written in another", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const one = await open("t1");
  one.write("l:a.txt:+5", "first words");
  const two = await open("t2");
  two.write("l:a.txt:+6", "second words");
  await two.press("write-no");
  quit(one, two);
  assert.equal((await open("t1")).page.box.value(), "first words");
});

test("words that were said, cancelled, erased, left for another line or committed do not come back after a quit", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const said = await open();
  said.write("l:a.txt:+5", "why five?");
  await said.press("write-yes");
  quit(said);
  const cancelled = await open();
  assert.deepEqual([cancelled.has("write"), cancelled.page.unsent().map(({ text }) => text)], [false, ["why five?"]]);
  cancelled.write("l:a.txt:+5", "not this");
  await cancelled.press("write-no");
  quit(cancelled);
  const erased = await open();
  assert.equal(erased.has("write"), false);
  erased.write("l:a.txt:+5", "nor this");
  erased.erase();
  quit(erased);
  const left = await open();
  assert.equal(left.has("write"), false);
  left.write("l:a.txt:+5", "on one line");
  left.write("l:a.txt:+6", "");
  quit(left);
  const committed = await open();
  assert.equal(committed.has("write"), false);
  committed.page.message.focus();
  committed.type("five");
  await committed.press("commit");
  r.write("a.txt", lines(9, { 5: "cinq" }));
  quit(committed);
  assert.equal((await open()).page.message.value(), "");
});

test("a quit turns a page with nothing half written back to nowhere it was left before", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const one = await open();
  await one.scope({ kind: "commit", id: r.git("rev-parse", "HEAD").trim() });
  one.close();
  const again = await open();
  assert.equal(again.says("Uncommitted"), false);
  await again.scope({ kind: "work" });
  quit(again);
  assert.equal((await open()).says("Uncommitted"), true);
});

test("of two pages in one tab the later one writes over none of the first one's words, and keeps its own whole where there are none", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  for (const words of ["first words", ""]) {
    const [first, later] = [await open(), await open()];
    first.write("l:a.txt:+5", words);
    later.write("l:a.txt:+5", "other words");
    quit(first, later);
    const again = await open();
    assert.equal(again.page.box.value(), words || "other words");
    await again.press("write-no");
    quit(again);
  }
});

test("a page left at a commit that is no more can be turned to what there is", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const one = await open();
  await one.scope({ kind: "commit", id: r.git("rev-parse", "HEAD").trim() });
  one.close();
  for (const key of ["scope", "places"]) host.storage.set(key, host.storage.get(key).replace(/[0-9a-f]{40}/, "0".repeat(40)));
  const again = await open();
  assert.equal(again.says("This folder could not be read"), true);
  await again.scope({ kind: "work" });
  assert.deepEqual([again.says("Uncommitted"), again.has("head-a.txt")], [true, true]);
});

test("a page that is out of sight reads nothing, also where another tab's page is in sight", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const one = await open("t1");
  await open("t2");
  host.calls = [];
  for (const { fn } of one.ticks) fn(cx);
  await wait(50);
  assert.deepEqual(host.calls, []);
});

test("a page that was read beside another one has back what was left in its tab once the other one is closed", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const first = await open();
  first.write("l:a.txt:+5", "half a word");
  quit(first);
  const other = { mod: "changes-review", tab: "t1", focused: false };
  host.panes.push(other);
  const again = await open();
  assert.equal(again.has("write-no"), false);
  host.panes.splice(host.panes.indexOf(other), 1);
  await again.rest();
  assert.deepEqual([again.has("write-no"), again.page.box.value()], [true, "half a word"]);
});

test("the width of a letter is measured as it is drawn, and the lines are broken anew by it", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "word ".repeat(12) }));
  const p = await open();
  const parts = () => p.row("l:a.txt:+5").starts.length;
  const before = parts();
  cx.told = false;
  p.find("letters").on.on_size_change({ width: 1600, height: 20 }, cx);
  assert.deepEqual([before, parts(), cx.told], [1, 2, true]);
  await p.rest();
});

test("a page that turns to the scope it was left at has one read at a time", async () => {
  const r = setup({ "a.txt": lines(9) });
  const one = await open("t1");
  await one.scope({ kind: "commit", id: r.git("rev-parse", "HEAD").trim() });
  one.close();
  await (await open("t2")).scope({ kind: "work" });
  let beside = 0;
  host.hold = (command) => { if (command === "/bin/sh") beside = Math.max(beside, host.busy); };
  host.shown = "t1";
  host.panes.push({ mod: "changes-review", tab: "t1", focused: false });
  const again = new Changes();
  again.init(null, cx);
  again.render(cx);
  await until(() => { again.read(cx); return again.scope.kind === "commit" && again.got; });
  assert.deepEqual([beside, again.files().map(({ path }) => path)], [0, ["a.txt"]]);
});

test("a change that comes while a page reads is on the page once its tab is shown again, where the tab was left before the read had ended", async () => {
  const r = setup({ "a.txt": lines(9) });
  const p = await open("t1");
  const { repo } = p.page;
  const { changes } = repo;
  let go;
  repo.changes = async (...given) => { const got = await changes(...given); await new Promise((done) => { go = done; }); return got; };
  p.page.read(cx);
  await until(() => go);
  repo.changes = changes;
  host.shown = "t2";
  r.write("a.txt", lines(9, { 5: "five" }));
  host.watches.at(-1).tell([`${r.root}/a.txt`]);
  await until(() => p.page.stale);
  go();
  await until(() => !p.page.reading);
  await p.show();
  assert.equal(p.says("five"), true);
});

test("a read that Herdr ended is given up once no git of it can still run, and the page follows its folder again", async (t) => {
  const r = setup({ "a.txt": lines(9) });
  const p = await open();
  const change = async (word) => { r.write("a.txt", lines(9, { 5: word })); host.watches.at(-1).tell([`${r.root}/a.txt`]); await wait(50); await p.rest(); return p.says(word); };
  host.hold = (command) => (command === "/bin/sh" ? never : null);
  const ended = await change("lost");
  host.hold = null;
  const now = Date.now();
  t.mock.timers.enable({ apis: ["Date"], now: now + 330_000 });
  const soon = await change("five");
  t.mock.timers.setTime(now + 400_000);
  assert.deepEqual([ended, soon, await change("six")], [false, false, true]);
});

test("a layout that Herdr ended is made with the next read, though the files are as they were", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await open();
  r.write("a.txt", lines(9, { 5: "six" }));
  const got = await p.page.repo.changes(p.page.scope);
  await p.page.complete(got, cx);
  cx.told = false;
  endedInLayout(p.page, () => p.page.take(got, false, cx));
  assert.equal(cx.told, false);
  await p.page.read(cx);
  assert.equal(cx.told, true);
  await p.rest();
  assert.equal(p.says("six"), true);
});

test("a layout beside the frames that Herdr ended is made with the next frame", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const [one, two] = [await open("t1"), await open("t2")];
  await two.press("head-a.txt-view");
  endedInLayout(one.page, () => one.page.lay());
  await one.show();
  assert.deepEqual([one.says("1/1 viewed"), one.row("l:a.txt:+5")], [true, undefined]);
});

test("a press whose layout Herdr ended is drawn as the page was, and laid out by the next frame", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await open();
  p.write("l:a.txt:+5", "why five?");
  await p.rest();
  const ended = async (press) => { endedInLayout(p.page, press); cx.notify(); await p.rest(); };
  await ended(() => p.page.cancel(cx));
  assert.deepEqual([p.says("five"), p.row("w")], [true, undefined]);
  await ended(() => p.page.fold(p.page.files()[0], cx));
  assert.deepEqual([p.has("head-a.txt"), p.row("l:a.txt:+5")], [true, undefined]);
});

test("what another page of the folder marked is laid out beside the frames, once, as a frame has no time for a large page", async (t) => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const [one, two] = [await open("t1"), await open("t2")];
  await two.press("head-a.txt-view");
  const { page: before } = one.page;
  const lays = t.mock.method(one.page, "lay");
  for (let frame = 0; frame < 2; frame++) { one.drawn = null; one.draw(); }
  assert.equal(one.page.page, before);
  cx.told = false;
  await wait(20);
  assert.equal(cx.told, true);
  await one.show();
  assert.deepEqual([one.says("1/1 viewed"), one.row("l:a.txt:+5"), lays.mock.callCount()], [true, undefined, 1]);
});

test("a page's read lets Herdr have its turn on the way, by the sleep of the read's own context", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await open();
  let slept = 0;
  await p.page.read({ ...cx, sleep: async () => { slept++; } });
  assert.equal(slept >= 5, true, `${slept} times`);
});

test("a change waits four times as long as the last read took, so a large repo is not read without end", async () => {
  const r = setup({ "a.txt": lines(9) });
  const p = await open();
  host.hold = () => wait(100);
  await p.page.read(cx);
  host.hold = null;
  const slept = new Promise((tell) => { p.page.watch({ ...cx, sleep: async (ms) => { tell(ms); } }); });
  host.watches.at(-1).tell([join(r.root, "a.txt")]);
  const ms = await slept;
  assert.equal(ms > 300, true, `${ms} ms`);
  await p.rest();
});

test("with more files than the page is wide the strip has a piece for each that can be seen, and the page counts them all", async () => {
  const names = Array.from({ length: 800 }, (_, i) => `${i}.txt`);
  const r = setup(Object.fromEntries(names.map((name) => [name, "a\n"])));
  for (const name of names) r.write(name, "b\n");
  const p = await open();
  assert.deepEqual([p.says("800 files"), [...all(p.find("strip"))].filter((el) => el?.id?.startsWith("strip-")).length], [true, 700]);
});

test("more lines at the end of a file go to its last one, and then there is nothing more to ask for", async () => {
  const r = setup({ "a.txt": lines(30) });
  r.write("a.txt", lines(30, { 10: "ten" }));
  const p = await open();
  await p.press("tail-t:a.txt");
  const shown = p.page.page.rows.filter(({ kind }) => kind === "line").map(({ line }) => line.text);
  assert.deepEqual([shown.at(-1), p.has("tail-t:a.txt")], ["line 30", false]);
});

test("what was discarded is named as the page shows it, and so is what has changed since it was read", async () => {
  const name = "a\n\u202eb.txt";
  const r = setup({ [name]: lines(20) });
  r.write(name, lines(20, { 5: "five" }));
  const p = await open();
  r.write(name, lines(20, { 6: "six" }));
  await p.press(`head-${name}-drop`);
  assert.deepEqual([p.says("a␊␦b.txt has changed since it was read, so nothing was discarded."), r.text(name)], [true, lines(20, { 6: "six" })]);
  await p.press(`head-${name}-drop`);
  assert.deepEqual([p.says("Discarded the changes in a␊␦b.txt"), r.text(name)], [true, lines(20)]);
});

test("the second click of a double click on Fetch, Pull and Push asks git for nothing more", async () => {
  const r = setup({ "a.txt": "a\n" });
  r.git("remote", "add", "origin", bare());
  r.git("push", "-q", "-u", "origin", "main");
  const p = await open();
  for (const id of ["fetch", "pull", "push"]) {
    if (id === "push") { r.git("commit", "-q", "--allow-empty", "-m", "second"); await p.read(); }
    await p.press(id);
    await until(() => !p.page.doing);
    await p.rest();
    p.click(id, 2);
    await p.rest();
    assert.deepEqual([id, host.calls.filter((call) => call.includes(` sh ${id} `)).length], [id, 1]);
  }
});

test("the first file stands right under what its commit says, be that nothing, a line or more than the page shows", async () => {
  const r = setup({ "a.txt": "a\n" });
  const p = await open();
  const tops = [];
  for (const body of ["", "one", "one\ntwo\nthree", lines(9)]) {
    r.write("a.txt", `${body}\n`);
    r.git("commit", "-qam", `said\n\n${body}`);
    await p.scope({ kind: "commit", id: r.git("rev-parse", "HEAD").trim() });
    tops.push(p.page.page.tops[p.page.page.heads[0]]);
  }
  assert.deepEqual(tops.map((top) => top - tops[0]), [0, 23, 57, 108]);
});

test("a file's name is made one that can be seen as the file is read, and by no frame", async () => {
  const r = setup({ "a.txt": "a\n", "package.json": "{}\n" });
  r.write("package.json", "{ }\n");
  const p = await open();
  p.page.files()[0].name = "as it was read";
  cx.notify();
  const tips = [...all(p.draw())].map((el) => el?.tip).filter((tip) => tip?.startsWith("as it was read"));
  assert.deepEqual([p.says("as it was read"), tips], [true, ["as it was read  +1 −1", "as it was read"]]);
});

test("nothing that a page holds can call it back, as Herdr never lets go of two that hold each other, and so of no page that was closed", async () => {
  const r = setup({ "a.js": "const one = 1;\n" });
  r.write("a.js", "const two = 2;\n");
  const p = await open();
  await p.press("tab-history");
  await p.press("tab-changes");
  const met = new Set();
  const functionsIn = (held) => {
    if (typeof held === "function") return [String(held)];
    if (!held || typeof held !== "object" || held instanceof Box || met.has(held)) return [];
    met.add(held);
    return (held instanceof Map ? [...held.values()] : Object.values(held)).flatMap(functionsIn);
  };
  const functions = functionsIn(p.page);
  assert.ok(functions.length > 10 && met.size > 20);
  assert.deepEqual(functions.filter((text) => text.includes("=>") && /\bthis[.,)[]/.test(text)), []);
});

test("what stands out in all the files is found as they are read, and by no frame", async () => {
  const r = setup({ "a.txt": lines(9), "b.txt": lines(9) });
  for (const name of ["a.txt", "b.txt"]) r.write(name, lines(9, { 5: "five" }));
  const p = await open();
  p.find("body").on.on_size_change({ width: 700, height: 100 }, cx);
  let asked = 0;
  Object.defineProperty(p.page.files()[1], "status", { get: () => { asked++; return "M"; } });
  cx.notify();
  assert.deepEqual([p.says("2 changed"), p.has("head-b.txt"), asked], [true, false, 0]);
});

test("a page has its keys again once what was open over it is closed, and asks Herdr for that only while it has none", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await (await open()).take();
  await p.tick();
  assert.deepEqual([p.has_keys(), asks()], [true, 0]);
  cover("frame-palette");
  await p.tick();
  assert.deepEqual([p.has_keys(), asks()], [false, 1]);
  cover("toast");
  await p.tick();
  assert.deepEqual([p.has_keys(), asks()], [true, 2]);
  await p.tick();
  assert.equal(asks(), 2);
});

test("a box that was being typed in has the keyboard again once what was open over the page is closed", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await (await open()).take();
  p.write("l:a.txt:+5", "half");
  cover("menu");
  await p.tick();
  cover();
  await p.tick();
  p.type(" a comment");
  assert.equal(p.page.box.value(), "half a comment");
});

test("of two pages in one tab neither takes the keyboard from the other, and the one that is left has it again", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const pages = [await open(), await open()];
  for (const [one, other] of [pages, pages.toReversed()]) {
    await one.take();
    one.write("l:a.txt:+5", "is this so");
    await other.rest();
    await other.tick();
    assert.deepEqual([host.keyboard === one.page.box, one.page.box.value(), r.git("status", "--porcelain"), asks()], [true, "is this so", " M a.txt\n", 0]);
  }
  const [left, gone] = pages;
  gone.close();
  give(null);
  await left.take();
  assert.equal(host.keyboard === left.page.box, true);
});

test("Herdr is asked nothing by a page of another tab than the one in sight, nor while a box is typed in", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const one = await open("t1");
  const two = await (await open("t2")).take();
  await one.tick();
  two.write("l:a.txt:+5", "half");
  await two.tick();
  assert.deepEqual([host.keyboard === two.page.box, asks()], [true, 0]);
});

test("a comment that is being written has the keyboard also where it is scrolled out of sight, and is in sight again as it is typed on", async () => {
  const r = setup({ "a.txt": lines(200) });
  r.write("a.txt", lines(200).replaceAll("line", "row"));
  const p = await (await open()).take();
  for (const [key, down] of [["l:a.txt:+3", 2500], ["l:a.txt:+190", -2500]]) {
    p.write(key, "");
    assert.equal(p.sees("write"), true);
    p.type("half");
    await p.wheel(down);
    assert.equal(p.sees("write"), false);
    await p.tick();
    p.type(" a comment");
    assert.deepEqual([p.page.box.value(), p.sees("write"), asks()], ["half a comment", true, 0]);
  }
});

test("the page has the keys once the comment that is being written is folded away with its file, and asks Herdr no more", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await (await open()).take();
  p.write("l:a.txt:+5", "half");
  await p.press("fold-all");
  assert.equal(p.has("write"), false);
  await p.tick();
  await p.tick();
  assert.deepEqual([p.has_keys(), asks()], [true, 1]);
  await p.key("x");
  assert.deepEqual([p.has("write"), p.page.box.value()], [true, "half"]);
});

test("a page asks Herdr nothing while the keys are not its to take, and one thing at a time", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await (await open()).take();
  cover("frame-palette");
  host.active = false;
  await p.tick();
  host.active = true;
  host.shown = "t2";
  await p.tick();
  host.shown = "t1";
  host.panes[0].focused = false;
  await p.tick();
  assert.equal(asks(), 0);
  host.panes[0].focused = true;
  host.hold = async (command) => { if (command === "herdr-app") await never; };
  await p.tick();
  await p.tick();
  assert.equal(asks(), 1);
});

test("an answer of Herdr's that comes once the keys are another's takes them from nobody", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await (await open()).take();
  const [pane] = host.panes;
  for (const gone of [() => { pane.focused = false; }, () => { host.shown = "t2"; }]) {
    Object.assign(host, { shown: "t1", hold: async (command) => { if (command === "herdr-app") gone(); } });
    pane.focused = true;
    give(null);
    await p.tick();
    assert.equal(p.has_keys(), false);
  }
  Object.assign(host, { shown: "t1", hold: async (command) => { if (command === "herdr-app") p.write("l:a.txt:+5", "ha"); } });
  pane.focused = true;
  await p.tick();
  p.type("lf");
  assert.deepEqual([p.page.box.value(), asks()], ["half", 3]);
});

test("a question to Herdr that fails is not the last one", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await (await open()).take();
  give(null);
  host.hold = async (command) => { if (command === "herdr-app") throw new Error("it could not be started"); };
  await p.tick();
  assert.equal(p.has_keys(), false);
  host.hold = null;
  await p.tick();
  assert.equal(p.has_keys(), true);
});

test("a message that is being typed as the last change goes and comes back is typed on in its box, and none of it works the page", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await (await open()).take();
  p.page.message.focus();
  p.type("fix ");
  r.git("stash");
  await p.read();
  assert.equal(p.has("commit"), false);
  await p.tick();
  p.type("so");
  r.git("stash", "pop");
  await p.read();
  p.type("so");
  assert.equal(asks(), 0);
  await p.tick();
  p.type("this");
  await p.rest();
  assert.deepEqual([p.page.message.value(), r.git("status", "--porcelain")], ["fix this", " M a.txt\n"]);
});

test("what is typed in the box of a comment stays there also where another box had the keyboard before it, and works nothing on the page", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await (await open()).take();
  p.page.message.focus();
  p.type("a message");
  p.write("l:a.txt:+5", "is this so");
  await p.rest();
  await p.tick();
  assert.deepEqual([p.page.box.value(), p.page.message.value(), r.git("status", "--porcelain"), asks()], ["is this so", "a message", " M a.txt\n", 0]);
});

test("the second of two quick presses of Enter in what was open over the page commits nothing, and a later one does", async (t) => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const commits = () => Number(r.git("rev-list", "--count", "HEAD"));
  const p = await (await open()).take();
  p.page.message.focus();
  p.type("five");
  t.mock.timers.enable({ apis: ["Date"], now: Date.now() });
  cover("frame-palette");
  cover();
  await p.tick();
  t.mock.timers.tick(400);
  await p.enter();
  assert.equal(commits(), 1);
  t.mock.timers.tick(400);
  await p.enter();
  assert.equal(commits(), 2);
});

test("a commit that ends once the person is elsewhere leaves the keyboard there, and one that ends in its box gives it to the page", async () => {
  const r = setup({ "a.txt": lines(9) });
  const p = await (await open()).take();
  for (const [text, gone, has] of [["one", () => {}, true], ["two", () => { host.panes[0].focused = false; give(null); }, false]]) {
    r.write("a.txt", lines(9, { 5: text }));
    await p.read();
    p.page.message.focus();
    p.type(text);
    let go;
    host.hold = async (_command, args) => { if (args.includes("commit")) await new Promise((done) => { go = done; }); };
    p.page.message.told.submit({}, cx);
    await until(() => go);
    gone();
    host.hold = null;
    go();
    await p.rest();
    assert.deepEqual([r.git("log", "-1", "--format=%s").trim(), p.has_keys()], [text, has]);
  }
  await p.take();
  await p.tick();
  assert.equal(p.has_keys(), true);
});

test("while the list of what can be looked at is open the keys move in it, and none works the page under it", async () => {
  const r = setup({ "a.txt": lines(9) });
  for (const n of [2, 3]) { r.write("a.txt", lines(9, { 1: `v${n}` })); r.git("commit", "-qam", `step ${n}`); }
  r.write("a.txt", lines(9, { 1: "v3", 5: "five" }));
  const p = await (await open()).take();
  await p.press("scope");
  await p.keys("s", "x", "v", "c", "f", "g", "left");
  assert.deepEqual([r.git("status", "--porcelain"), p.has("scopes"), p.has("write"), p.has("files-popup"), p.says("0/1 viewed"), Boolean(p.row("l:a.txt:+5"))], [" M a.txt\n", true, false, false, true, true]);
  await p.keys("down", "down", "enter");
  assert.deepEqual([p.has("scopes"), p.says("step 2"), p.says("step 3")], [false, true, false]);
  await p.press("scope");
  await p.keys("up", "escape");
  assert.deepEqual([p.has("scopes"), p.says("step 2"), p.says("step 3")], [false, true, false]);
  await p.keys("x");
  assert.equal(p.row("l:a.txt:+1"), undefined);
});

test("the list opens at what is looked at, stops at its ends, and has the one that is lit in sight", async () => {
  const r = setup({ "a.txt": lines(9) });
  for (const n of [2, 3]) { r.write("a.txt", lines(9, { 1: `v${n}` })); r.git("commit", "-qam", `step ${n}`); }
  const p = await (await open()).take();
  await p.press("scope");
  await p.keys("up", "enter");
  assert.deepEqual([p.has("scopes"), p.says("Uncommitted")], [false, true]);
  await p.press("scope");
  await p.keys(..."down ".repeat(9).trim().split(" "));
  const first = `scope-${r.git("rev-parse", "HEAD~2").trim()}`;
  assert.equal(p.inSight(), first);
  await p.keys("enter");
  assert.equal(p.says("first"), true);
  await p.press("scope");
  assert.equal(p.inSight(), first);
  await p.keys("up", "enter");
  assert.equal(p.says("step 2"), true);
});

test("a file is handed to the IDE at the change in sight, by its button and by its key", async () => {
  const r = setup({ "a.txt": lines(60), "b.txt": lines(9) });
  r.write("a.txt", lines(60, { 5: "five", 40: "forty" }));
  r.write("b.txt", lines(9, { 5: "five" }));
  const p = await (await open()).take();
  await p.press("head-a.txt-open");
  await p.press("head-b.txt-open");
  await p.keys("n", "e");
  assert.deepEqual(host.ran.map(([name, { path, line }]) => [name, path, line]), [["a.txt", 2], ["b.txt", 2], ["a.txt", 37]].map(([name, line]) => ["tabs-nvim.open", join(r.root, name), line]));
});

test("one press folds every file, also where one is folded by itself, and the next opens them all", async () => {
  const r = setup({ "a.txt": lines(9), "b.txt": lines(9) });
  for (const name of ["a.txt", "b.txt"]) r.write(name, lines(9, { 5: "five" }));
  const p = await open();
  const shown = [];
  for (const id of ["head-a.txt", "fold-all", "fold-all"]) { await p.press(id); shown.push(["a.txt", "b.txt"].filter((name) => p.row(`l:${name}:+5`))); }
  assert.deepEqual(shown, [["b.txt"], [], ["a.txt", "b.txt"]]);
});

test("the keys go through the list as it is drawn, the branch in it, with the one that Enter takes lit, and a click takes the same", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.git("switch", "-qc", "side");
  for (const n of [2, 3]) { r.write("a.txt", lines(9, { 1: `v${n}` })); r.git("commit", "-qam", `step ${n}`); }
  const p = await (await open()).take();
  await p.press("scope");
  const ids = p.scopes().map((el) => el.id);
  const taken = [];
  for (const [i, id] of ids.entries()) {
    await p.scope({ kind: "work" });
    await p.press("scope");
    await p.keys(...Array(i).fill("down"));
    assert.deepEqual(p.lit(), [id]);
    await p.keys("enter");
    taken.push(p.page.scopeLabel());
    await p.scope({ kind: i === 0 ? "branch" : "work" });
    await p.press("scope");
    await p.press(id);
    assert.deepEqual([p.page.scopeLabel(), p.has("scopes")], [taken[i], false]);
  }
  assert.deepEqual(taken.map((label) => label.replace(/^[0-9a-f]+  /, "")), ["Uncommitted", "Since main", "step 3", "step 2", "first"]);
});

test("in a repo with no commit the list has one place alone, and nothing under it", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.git("update-ref", "-d", "HEAD");
  const p = await (await open()).take();
  await p.press("scope");
  assert.deepEqual([p.has("scope-work"), p.has("scope-commits")], [true, false]);
  await p.keys("down", "enter");
  assert.deepEqual([p.has("scopes"), p.says("Uncommitted")], [false, true]);
});

test("the list has the keys also where a box had them, and where git cannot read what the page was left at", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await (await open()).take();
  p.write("l:a.txt:+5", "half");
  await p.press("scope");
  await p.keys("down", "enter");
  assert.deepEqual([p.has("scopes"), p.says("Uncommitted")], [false, false]);
  p.close();
  for (const key of ["scope", "places"]) host.storage.set(key, host.storage.get(key).replace(/[0-9a-f]{40}/, "0".repeat(40)));
  const again = await (await open()).take();
  assert.equal(again.says("This folder could not be read"), true);
  await again.press("scope");
  await again.keys("down", "enter");
  assert.deepEqual([again.has("scopes"), again.has("head-a.txt")], [false, true]);
});

test("the button of a list closes it again, the other's opens that one in its place, and a press elsewhere closes it", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await open();
  const open_ = () => ["scopes", "files-popup"].filter(p.has);
  for (const [button, other, list, others] of [["scope", "files", "scopes", "files-popup"], ["files", "scope", "files-popup", "scopes"]]) {
    await p.point(button);
    assert.deepEqual(open_(), [list]);
    await p.point(button);
    assert.deepEqual(open_(), []);
    await p.point(button);
    assert.deepEqual(open_(), [list]);
    await p.point(other);
    assert.deepEqual(open_(), [others]);
    await p.point("fold-all");
    assert.deepEqual(open_(), []);
  }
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

test("a large change that the page has no room for is not shown and is told so, and the page goes on", async () => {
  const r = setup({ "a.txt": lines(9) });
  for (const name of ["big.txt", "other.txt"]) r.write(name, lines(35_000));
  const p = await open();
  const show = async (name) => { await p.press(`strip-${name}`); await p.press(`head-${name}`); await p.press(`late-n:${name}`); return [Boolean(p.row(`l:${name}:+35000`)), p.find("trouble")?.tip ?? null]; };
  assert.deepEqual([await show("big.txt"), await show("other.txt")], [[true, null], [false, "This change is too large to show here."]]);
  r.write("a.txt", lines(9, { 5: "five" }));
  await p.read();
  assert.equal(p.row("l:a.txt:+5")?.line.text, "five");
});

test("a large change that was opened is closed again once the page has no room for it beside the rest", async () => {
  const r = setup({ "a.txt": lines(9) });
  const names = ["big.txt", "other.txt"];
  for (const name of names) r.write(name, lines(25_000));
  const p = await open();
  for (const name of names) { await p.press(`strip-${name}`); await p.press(`head-${name}`); await p.press(`late-n:${name}`); }
  const shown = () => names.filter((name) => p.row(`l:${name}:+1`));
  assert.deepEqual(shown(), names);
  r.write("other.txt", lines(40_000));
  await p.read();
  assert.deepEqual([shown(), p.row("n:big.txt").text], [["other.txt"], "A large change, not read yet."]);
  for (let n = 10; n < 24; n++) r.write(`${n}.txt`, lines(2_900));
  await p.read();
  assert.deepEqual([shown(), p.row("n:other.txt").text], [[], "A large change, not read yet."]);
});

test("a new file that was viewed is so still once it is staged and once it is unstaged, and no more once its text is another", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("new.txt", lines(5));
  const p = await open();
  const view = () => ["0/1 viewed", "1/1 viewed", "changed since viewed"].filter((words) => p.says(words));
  for (const [first, then] of [["?? new.txt\n", "A  new.txt\n"], ["A  new.txt\n", "?? new.txt\n"]]) {
    assert.deepEqual([view(), r.git("status", "--porcelain")], [["0/1 viewed"], first]);
    await p.press("head-new.txt-view");
    await p.press("head-new.txt-stage");
    assert.deepEqual([view(), r.git("status", "--porcelain")], [["1/1 viewed"], then]);
    await p.press("head-new.txt-view");
  }
  await p.press("head-new.txt-view");
  r.write("new.txt", lines(5, { 3: "three" }));
  await p.press("stage-all");
  assert.deepEqual(view(), ["0/1 viewed", "changed since viewed"]);
});

test("a picture that was viewed is open again once another is staged in its place, be it staged or not as it was viewed", async () => {
  for (const isStaged of [false, true]) {
    const r = setup({ "a.txt": "a\n" });
    r.write("a.png", "\0one");
    if (isStaged) r.git("add", "-A");
    const p = await open();
    await p.press("head-a.png-view");
    assert.equal(p.says("1/1 viewed"), true);
    r.write("a.png", "\0two");
    r.git("add", "-A");
    await p.read();
    assert.deepEqual([p.says("0/1 viewed"), p.says("changed since viewed")], [true, true]);
    p.close();
  }
});

test("the mark of a new file goes along as the file is staged and unstaged while the page is open, and a commit that is looked at takes no room among the marks", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("new.txt", lines(5));
  const p = await open();
  await p.press("head-new.txt-view");
  const mark = () => p.page.marks()["new.txt"];
  const first = mark();
  r.git("add", "-A");
  await p.read();
  const staged = mark();
  assert.deepEqual([staged.length > first.length, staged, p.says("1/1 viewed")], [true, p.page.files()[0].print, true]);
  r.git("reset", "-q");
  await p.read();
  assert.deepEqual([mark(), p.says("1/1 viewed")], [first, true]);
  await p.scope({ kind: "commit", id: r.git("rev-parse", "HEAD").trim() });
  assert.deepEqual(Object.keys(JSON.parse(host.storage.get("viewed"))), ["work"]);
  await p.scope({ kind: "work" });
  p.close();
  r.git("add", "-A");
  const later = await open();
  assert.deepEqual([later.says("1/1 viewed"), later.says("changed since viewed")], [false, true]);
});

test("the keys go on from what is in sight once the file that was gone to has left the page or its sight", async () => {
  const files = { "a.txt": lines(9, { 5: "five" }), "long.txt": lines(400, Object.fromEntries(Array.from({ length: 20 }, (_, n) => [n * 20 + 5, "new"]))), "x.txt": lines(9, { 5: "five" }), "y.txt": lines(9, { 5: "five" }) };
  for (const [key, leaves, at] of [
    ["c", "the page", "long.txt:345"], ["n", "the page", "g:long.txt:18"], ["p", "the page", "g:long.txt:16"], ["[", "the page", "long.txt"],
    ["c", "its sight", "a.txt:5"], ["n", "its sight", "g:long.txt:0"], ["]", "its sight", "long.txt"],
  ]) {
    const r = setup({ "a.txt": lines(9), "long.txt": lines(400), "x.txt": lines(9), "y.txt": lines(9) });
    for (const [name, text] of Object.entries(files)) r.write(name, text);
    const p = await (await open()).take();
    if (leaves === "the page") {
      for (const one of ["end", "]", "]"]) await p.key(one);
      await p.press("head-y.txt-drop");
    } else {
      for (const one of ["]", "v"]) await p.key(one);
      await p.press("head-long.txt");
    }
    await p.take();
    await p.key(key);
    const { writing, atHunk } = p.page;
    assert.equal(writing ? `${writing.path}:${writing.from}` : atHunk ?? p.page.current().path, at, `${key} after the file left ${leaves}`);
    p.close();
  }
});

test("the keys act on the file that was gone to, by a change of it too, as the page gets shorter, and on none that is out of sight", async () => {
  const tall = (many) => lines(60, { 30: Array.from({ length: many }, (_, n) => `new ${n}`).join("\n") });
  const commentOnNext = async (p) => { await p.key("c"); p.type("why"); await p.press("write-yes"); };
  for (const [files, keys, act, key, at] of [
    [{ "a.txt": 30, "b.txt": 30, "c.txt": 30, "d.txt": 30 }, ["n", "n", "n"], (p) => p.key("x"), "v", "d.txt"],
    [{ "a.txt": 8, "b.txt": 8, "c.txt": 8, "d.txt": 60 }, ["n", "n"], (p) => p.press("head-d.txt-drop"), "v", "c.txt"],
    [{ "a.txt": 80, "b.png": 0, "c.txt": 80, "d.txt": 80 }, ["]"], commentOnNext, "v", "c.txt"],
    [{ "a.txt": 80, "b.png": 0, "c.txt": 80, "d.txt": 80 }, ["]"], commentOnNext, "s", "c.txt"],
    [{ "a.txt": 8, "b.txt": 80, "c.txt": 8 }, ["]", "n"], () => {}, "[", "b.txt"],
  ]) {
    const r = setup(Object.fromEntries(Object.keys(files).map((name) => [name, name.endsWith(".png") ? "\0one" : lines(60)])));
    for (const [name, many] of Object.entries(files)) r.write(name, name.endsWith(".png") ? "\0two" : tall(many));
    const p = await (await open()).take();
    for (const one of keys) await p.key(one);
    await act(p);
    await p.take();
    await p.key(key);
    const on = { v: () => Object.keys(p.page.marks()), s: () => p.page.files().filter(({ staged }) => staged).map(({ path }) => path), "[": () => [p.page.current().path] }[key]();
    assert.deepEqual([keys.join(" "), key, on], [keys.join(" "), key, [at]]);
    p.close();
  }
});

test("the keys to a change go on from within a comment that is taller than the page", async () => {
  for (const [key, at] of [["n", "g:c.txt:0"], ["p", "g:b.txt:1"]]) {
    const names = ["a.txt", "b.txt", "c.txt"];
    const r = setup(Object.fromEntries(names.map((name) => [name, lines(60)])));
    for (const name of names) r.write(name, lines(60, { 5: "five", 30: "x" }));
    const p = await (await open()).take();
    p.write("l:b.txt:+30", "why");
    p.page.box.set_value(Array.from({ length: 80 }, (_, n) => `word ${n}`).join("\n"));
    await p.press("write-yes");
    await p.take();
    p.page.move(p.page.page.tops[p.page.page.rows.findIndex(({ kind }) => kind === "comment")] + 300, cx);
    await p.rest();
    await p.key(key);
    assert.equal(p.page.atHunk, at);
    p.close();
  }
});

test("on the branch the mark of a new file takes git's id too, and the one of a file that is no longer among its changes is kept", async () => {
  const r = setup({ "a.txt": "a\n" });
  r.git("switch", "-qc", "work");
  for (const name of ["one.txt", "two.txt"]) r.write(name, lines(5));
  const p = await open();
  await p.scope({ kind: "branch" });
  for (const name of ["one.txt", "two.txt"]) await p.press(`head-${name}-view`);
  const before = p.page.marks();
  r.git("add", "-A");
  r.git("rm", "-qf", "two.txt");
  await p.read();
  const [one] = p.page.files();
  assert.deepEqual([p.page.files().length, one.print.length > before["one.txt"].length, p.page.marks()], [1, true, { "one.txt": one.print, "two.txt": before["two.txt"] }]);
});

test("a large new file goes whole as it is discarded, and comes back, also where it was staged or unstaged since it was read or shown", async () => {
  const text = lines(3500);
  for (const steps of [["head-new.txt", "late-n:new.txt", "head-new.txt-stage"], ["head-new.txt-stage", "head-new.txt-stage"], ["head-new.txt-stage", "head-new.txt-stage", "head-new.txt", "late-n:new.txt"]]) {
    for (const isStaged of [false, true]) {
      const r = setup({ "a.txt": lines(9) });
      r.write("new.txt", text);
      if (isStaged) r.git("add", "-A");
      const p = await open();
      for (const id of steps) await p.press(id);
      assert.deepEqual([p.has("trouble"), Boolean(p.row("l:new.txt:+3500"))], [false, steps.includes("late-n:new.txt")]);
      if (!p.has("head-new.txt-drop")) for (const id of ["head-new.txt", "late-n:new.txt"]) await p.press(id);
      await p.press("head-new.txt-drop");
      assert.deepEqual([p.has("trouble"), existsSync(join(r.root, "new.txt")), r.git("status", "--porcelain")], [false, false, ""]);
      await p.press("undo");
      assert.deepEqual([p.has("trouble"), r.text("new.txt")], [false, text]);
      p.close();
    }
  }
});

test("a new file that a terminal made one that runs since it was read comes back as one", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("run.sh", "exit 0\n");
  r.git("add", "-A");
  const p = await open();
  r.git("update-index", "--chmod=+x", "run.sh");
  chmodSync(join(r.root, "run.sh"), 0o755);
  await p.read();
  await p.press("head-run.sh-drop");
  await p.press("undo");
  assert.deepEqual([p.has("trouble"), statSync(join(r.root, "run.sh")).mode & 0o100, r.git("ls-files", "-s").split(/\s/).includes("100755")], [false, 0o100, true]);
});

test("the keys to a change and to a comment go on from the file that was gone to, also where the page cannot move to it", async () => {
  const changed = (names, text) => Object.fromEntries(names.map((name) => [name, name.endsWith(".png") ? `\0${text}` : lines(9, { 5: text })]));
  const pictures = Array.from({ length: 30 }, (_, n) => `b${n + 10}.png`);
  for (const [names, keys, at] of [
    [["a.txt", "b.txt", "c.txt"], ["]", "]", "c"], "c.txt"],
    [["a.txt", "b.txt", "c.txt"], ["]", "c"], "b.txt"],
    [["a.txt", "b.txt", "c.txt"], ["]", "]", "p"], "b.txt"],
    [["a.txt", "b.txt", "c.txt"], ["]", "n"], "c.txt"],
    [["a.txt", "b.png", "c.txt", "d.txt"], ["]", "n"], "c.txt"],
    [["a.txt", "b.png", "c.txt", "d.txt"], ["]", "n", "n"], "d.txt"],
    [["a.txt", "b.txt", "c.png", "d.txt"], ["]", "]", "p"], "b.txt"],
    [["a.txt", "b.png", "c.txt", "d.txt"], ["]", "c"], "c.txt"],
    [["a.txt", ...pictures, "z.txt"], ["]", "]", "]", "n"], "z.txt"],
    [["a.txt", ...pictures, "z.txt"], ["]", "]", "]", "p"], "a.txt"],
    [[...pictures, "z.txt"], ["]", "]", "p"], "b12.png"],
  ]) {
    const r = setup(changed(names, "one"));
    for (const [name, text] of Object.entries(changed(names, "two"))) r.write(name, text);
    const p = await (await open()).take();
    for (const key of keys) await p.key(key);
    assert.deepEqual([keys.join(" "), p.page.writing?.path ?? p.page.current().path], [keys.join(" "), at]);
    p.close();
  }
});

test("the keys to a change go to the only one of a page, and leave a page with none in sight and none further on where it is", async () => {
  const pictures = Array.from({ length: 30 }, (_, n) => `b${n + 10}.png`);
  for (const key of ["n", "p"]) {
    const r = setup({ "a.txt": lines(9) });
    r.write("a.txt", lines(9, { 5: "five" }));
    const p = await (await open()).take();
    await p.key(key);
    assert.equal(p.page.atHunk, "g:a.txt:0");
    p.close();
    const other = setup(Object.fromEntries(pictures.map((name) => [name, "\0one"])));
    for (const name of pictures) other.write(name, "\0two");
    const q = await (await open()).take();
    for (const step of ["]", "]", "]"]) await q.key(step);
    const { top } = q.page;
    assert.ok(top > 0);
    await q.key(key);
    assert.deepEqual([q.page.top, q.page.atHunk, q.page.current().path], [top, null, "b13.png"]);
    q.close();
  }
});

test("a read that ends once the page has turned to another thing takes nothing, so no mark of that one is lost", async () => {
  const r = setup({ "a.txt": lines(9), "b.txt": "b\n" });
  r.write("b.txt", "c\n");
  r.git("commit", "-qam", "second");
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await open();
  await p.press("head-a.txt-view");
  await p.scope({ kind: "commit", id: r.git("rev-parse", "HEAD").trim() });
  const go = held("commit");
  p.page.read(cx);
  await wait(20);
  p.page.setScope({ kind: "work" }, cx);
  go();
  await until(() => p.has("head-a.txt"));
  await p.rest();
  assert.deepEqual([p.says("1/1 viewed"), p.has("head-b.txt")], [true, false]);
});

test("a press of History while a read of Changes runs waits for a read of its own, and until then the graph is as it was", async () => {
  for (const wasShown of [true, false]) {
    const r = setup({ "a.txt": lines(9) });
    const first = r.git("rev-parse", "HEAD").trim();
    const p = await open();
    if (wasShown) for (const id of ["tab-history", "tab-changes"]) await p.press(id);
    const ends = [];
    host.hold = async (command) => { if (command === "/bin/sh") await new Promise((end) => ends.push(end)); };
    p.page.read(cx);
    await until(() => ends.length === 1);
    p.click("tab-history");
    for (const _ of [1, 2]) {
      assert.deepEqual([p.has(first), p.has("work"), p.says("Reading…")], [wasShown, wasShown, !wasShown]);
      const many = ends.length;
      ends.at(-1)();
      if (many === 1) await until(() => ends.length === 2);
      else host.hold = null;
    }
    await p.rest();
    assert.deepEqual([p.has(first), p.says("Reading…")], [true, false]);
  }
});

test("what a terminal does in the repo is on both tabs by the watch of its folder, and git's locks start no read", async () => {
  const r = setup({ "a.txt": lines(9) });
  const p = await open();
  const reads = async (...paths) => { const before = host.calls.length; host.watches.at(-1).tell(paths.map((path) => `${r.root}/.git/${path}`)); await wait(50); await p.rest(); return host.calls.length > before; };
  r.write("a.txt", lines(9, { 5: "five" }));
  r.git("add", "-A");
  assert.deepEqual([await reads("index"), p.says("Commit 1 staged")], [true, true]);
  await p.press("tab-history");
  assert.deepEqual([await reads("index.lock", "objects/ab/cd", "refs/heads/main.lock"), await reads("logs/HEAD")], [false, false]);
  r.git("commit", "-qm", "second");
  assert.deepEqual([await reads("refs/heads/main"), p.has(r.git("rev-parse", "HEAD").trim())], [true, true]);
  for (const path of ["HEAD", "packed-refs", "MERGE_HEAD"]) assert.equal(await reads(path), true, path);
});

test("a page that is shown reads every 15 seconds, also where nothing tells it of its folder", async () => {
  const r = setup({ "a.txt": lines(9) });
  const p = await open();
  const pass = async () => { for (const { ms, fn } of p.ticks) if (ms === 15000) fn(cx); await wait(20); await p.rest(); };
  r.write("a.txt", lines(9, { 5: "five" }));
  await pass();
  assert.equal(p.has("head-a.txt"), true);
  await p.press("tab-history");
  r.git("commit", "-qam", "second");
  await pass();
  assert.equal(p.has(r.git("rev-parse", "HEAD").trim()), true);
});

test("where git cannot read the repo History says so, and not that it reads, be it opened there or turned to later", async () => {
  const r = setup({ "a.txt": lines(9) });
  const fails = async (command) => { if (command === "/bin/sh") throw new Error("git is gone"); };
  const told = (p) => ["This folder could not be read", "Reading…", "git is gone"].filter((words) => p.says(words));
  const first = await open();
  host.hold = fails;
  await first.press("tab-history");
  assert.deepEqual(told(first), ["This folder could not be read", "git is gone"]);
  quit(first);
  const p = await open();
  assert.deepEqual(told(p), ["This folder could not be read", "git is gone"]);
  host.hold = null;
  await p.read();
  assert.deepEqual([told(p), p.has(r.git("rev-parse", "HEAD").trim())], [[], true]);
});

test("a commit takes the staged file alone where one is staged, and every change where none is", async () => {
  const r = setup({ "a.txt": lines(9), "b.txt": lines(9) });
  for (const name of ["a.txt", "b.txt"]) r.write(name, lines(9, { 5: "five" }));
  const p = await open();
  await p.press("head-a.txt-stage");
  for (const [words, left] of [["one", " M b.txt\n"], ["all", ""]]) {
    p.page.message.focus();
    p.type(words);
    await p.press("commit");
    assert.deepEqual([r.git("log", "-1", "--format=%s").trim(), r.git("status", "--porcelain")], [words, left]);
  }
});

test("the button of a staged file unstages that one alone, and stages it again", async () => {
  const r = setup({ "a.txt": "a\n", "b.txt": "b\n" });
  for (const name of ["a.txt", "b.txt"]) r.write(name, "more\n");
  r.git("add", "-A");
  const p = await open();
  for (const index of [" M a.txt\nM  b.txt\n", "M  a.txt\nM  b.txt\n"]) {
    await p.press("head-a.txt-stage");
    assert.equal(r.git("status", "--porcelain"), index);
  }
});

test("an Undo that failed is there to be pressed again", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("new.txt", "mine\n");
  const p = await open();
  await p.press("head-new.txt-drop");
  r.write("new.txt", "theirs\n");
  await p.press("undo");
  assert.deepEqual([p.says("there is a file by that name again"), p.has("undo"), r.text("new.txt")], [true, true, "theirs\n"]);
  rmSync(join(r.root, "new.txt"));
  await p.press("undo");
  assert.deepEqual([p.has("undo"), r.text("new.txt")], [false, "mine\n"]);
});

test("after a commit and after going to another branch nothing is left to put back", async () => {
  const r = setup({ "a.txt": lines(40), "b.txt": "b\n" });
  r.git("branch", "side");
  const p = await open();
  const discard = async () => { r.write("a.txt", lines(40, { 5: "five" })); await p.read(); await p.press("head-a.txt-drop"); assert.equal(p.has("undo"), true); };
  await discard();
  r.write("b.txt", "c\n");
  await p.read();
  p.page.message.focus();
  p.type("one");
  await p.press("commit");
  assert.equal(p.has("undo"), false);
  await discard();
  await p.press("branch");
  await p.press("branch-side");
  assert.deepEqual([r.git("branch", "--show-current").trim(), p.has("undo")], ["side", false]);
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
  host.hold = async (_command, args) => { if (args.includes("work")) await new Promise((done) => { go = done; }); };
  p.click("gap-g:a.txt:0-drop");
  await until(() => go);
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
  await until(() => go);
  const [{ id }] = p.page.unsent();
  await p.press(`say-${id}-edit`);
  p.page.box.set_value("one, and two");
  await p.press("write-yes");
  go();
  await p.rest();
  assert.equal(p.says("1 comment not sent yet"), true);
});

const NAMES = ["background", "surface", "popover", "raised", "hover", "selected", "border", "foreground", "muted", "dim", "accent", "accent_foreground", "solid", "solid_foreground", ...Array.from({ length: 16 }, (_, i) => `ansi${i}`)];
const THEMES = [0x102030, 0xa0b0c0].map((first) => Object.fromEntries(NAMES.map((name, i) => [name, `#${(first + i).toString(16)}`])));
const named = (color) => {
  if (color === null) return null;
  if (color === "#00000000") return "clear";
  const name = NAMES.find((one) => host.theme[one] === color?.slice(0, 7));
  return name ? `${name} ${color.slice(7)}`.trim() : "no color of the theme";
};
const inBoth = (look) => {
  const [one, two] = THEMES.map((theme) => { host.theme = theme; return look(); });
  assert.deepEqual(one, two);
  return one;
};
const own = (el) => el.own ?? el;
const words = (el, color = null) => own(el).inside.flatMap((one) => (one === null || one === undefined ? [] : typeof one === "string" ? [[one, named(own(el).text_color ?? color)]] : words(one, own(el).text_color ?? color)));
const fills = (el) => [...all(el)].filter((one) => one?.bg && !one.inside.length).map((one) => named(one.bg)).filter((name) => name !== "clear");
const tag = (p, text) => { const el = [...all(p.draw())].find((one) => one?.inside?.[0] === text); return [named(el.text_color), named(el.bg)]; };
const code = (p, key) => {
  const { bg, inside: [number, ...rest] } = [...all(p.draw())].find((el) => el?.inside?.some((one) => own(one ?? {})?.id === `no-${key}`));
  return [named(bg), named(number.own.text_color), ...rest.map(({ own: { text_color, bg, inside } }) => [inside[0], named(text_color), named(bg)])];
};

test("a line that came is in ansi4 and one that went in ansi1, by its tint, its number and its sign, and the words that differ stand out in the same", async () => {
  const r = setup({ "a.js": "const one = 1;\n" });
  r.write("a.js", "const uno = 1;\n");
  const p = await open();
  assert.deepEqual(inBoth(() => code(p, "l:a.js:+1")), ["ansi4 1a", "ansi4", ["+", "ansi4", null], ["const", "ansi2", null], ["uno", "foreground", "ansi4 1c"], [" = ", "foreground", null], ["1", "ansi3", null], [";", "foreground", null]]);
  assert.deepEqual(inBoth(() => code(p, "l:a.js:-1")), ["ansi1 1f", "ansi1", ["−", "ansi1", null], ["const", "ansi2", null], ["one", "foreground", "ansi1 26"], [" = ", "foreground", null], ["1", "ansi3", null], [";", "foreground", null]]);
});

test("in the look the tints of a line and of the words that differ in it are those of every diff there", async () => {
  const r = setup({ "a.js": "const one = 1;\n" });
  r.write("a.js", "const uno = 1;\n");
  const p = await open();
  const { background, ansi, colors } = JSON.parse(readFileSync(new URL("../../themes/rose-pine.json", import.meta.url), "utf8"));
  host.theme = { background, ...colors, ...Object.fromEntries(ansi.map((color, i) => [`ansi${i}`, color])) };
  const parts = (color) => [1, 3, 5].map((at) => Number.parseInt(color.slice(at, at + 2), 16));
  const over = (under, color, part = Number.parseInt(color.slice(7), 16) / 255) => under.map((value, i) => value + (parts(color)[i] - value) * part);
  const pane = parts(background);
  for (const [key, color, line, word] of [["l:a.js:+1", ansi[4], 0.1, 0.2], ["l:a.js:-1", ansi[1], 0.12, 0.25]]) {
    const row = [...all(p.draw())].find((el) => el?.inside?.some((one) => own(one ?? {})?.id === `no-${key}`));
    const under = over(pane, row.bg);
    const seen = [under, over(under, row.inside.map(own).find((el) => el.bg).bg)];
    const off = seen.map((value, i) => Math.max(...value.map((one, at) => Math.abs(one - over(pane, color, [line, word][i])[at]))));
    assert.ok(Math.max(...off) <= 1, `${key} is off by ${off} of 255`);
  }
});

test("code has the colors Neovim gives it: a keyword ansi2, a type ansi4, a call ansi6, a text and a number ansi3, and a comment muted", async () => {
  const r = setup({ "a.js": `const made = Thing.make("text", 12); // why\n${lines(2)}` });
  r.write("a.js", `const made = Thing.make("text", 12); // why\n${lines(3)}`);
  const p = await open();
  assert.deepEqual(inBoth(() => code(p, "l:a.js:+1")), [null, "dim", ["const", "ansi2", null], [" made = ", "foreground", null], ["Thing", "ansi4", null], [".", "foreground", null], ["make", "ansi6", null], ["(", "foreground", null], ['"text"', "ansi3", null], [", ", "foreground", null], ["12", "ansi3", null], ["); ", "foreground", null], ["// why", "muted", null]]);
});

test("the head of a change has a tint of ansi5, and a stronger one where the keys are at it", async () => {
  const r = setup({ "a.txt": lines(60) });
  r.write("a.txt", lines(60, { 5: "five", 45: "x" }));
  const p = await open();
  const heads = () => inBoth(() => ["gap-g:a.txt:0", "gap-g:a.txt:1"].map((id) => named(p.find(id).bg)));
  assert.deepEqual(heads(), ["ansi5 14", "ansi5 14"]);
  await p.take();
  await p.keys("n");
  assert.deepEqual(heads(), ["ansi5 14", "ansi5 40"]);
});

test("the letter of a file says by its color what happened to it", async () => {
  const r = setup({ "changed.txt": "a\n", "gone.txt": lines(9), "old.txt": lines(20) });
  r.write("changed.txt", "b\n");
  r.write("came.txt", "new\n");
  r.git("rm", "-q", "gone.txt");
  r.git("mv", "old.txt", "moved.txt");
  const p = await open();
  const letter = (el) => words(el)[0];
  assert.deepEqual(inBoth(() => ["came", "gone", "changed", "moved"].map((name) => letter(p.find(`head-${name}.txt`)))), [["A", "ansi4"], ["D", "ansi1"], ["M", "ansi3"], ["R", "ansi2"]]);
  const copied = { ...p.page.byKey().get("moved.txt"), path: "copied.txt", status: "C" };
  assert.deepEqual(inBoth(() => letter(fileHead(inks(host.theme), { file: copied, folded: false, view: "new", own: true, pinned: false, narrow: false, acts: {} }))), ["C", "ansi2"]);
});

test("the counts, the squares and the strip have what came in ansi4 and what went in ansi1", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five\nmore\nmore" }));
  const p = await open();
  assert.deepEqual(inBoth(() => words(p.draw()).filter(([text]) => /^[+−]\d/.test(text))), [["+3", "ansi4"], ["−1", "ansi1"], ["+3", "ansi4"], ["−1", "ansi1"]]);
  assert.deepEqual(inBoth(() => fills(p.find("head-a.txt"))), ["ansi4", "ansi4", "ansi4", "ansi1", "border"]);
  assert.deepEqual(inBoth(() => fills(p.find("strip"))), ["ansi4", "ansi1"]);
});

test("a comment that is sent is quiet, and neither one that waits nor one whose code changed has its color", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await open();
  host.agents = [{ tab: "t1", address: "t9", status: "idle", program: { name: "Claude" } }];
  p.write("l:a.txt:+5", "why five?");
  await p.press("write-yes");
  assert.deepEqual(inBoth(() => tag(p, "Not sent yet")), ["ansi3", "ansi3 22"]);
  await p.press("send");
  assert.deepEqual(inBoth(() => tag(p, "Sent")), ["muted", "muted 22"]);
  r.write("a.txt", lines(9, { 5: "six" }));
  await p.read();
  assert.deepEqual(inBoth(() => tag(p, "Code changed since")), ["ansi4", "ansi4 22"]);
});

test("every text, border and background of the page has a color of the theme, the same one in either theme", async () => {
  const r = setup({ "a.js": `const one = 1;\n${lines(200)}`, "b.txt": "b\n" });
  r.write("a.js", `const uno = 1;\n${lines(200, { 150: "x" })}`);
  r.write("b.txt", "b2\n");
  const p = await open();
  p.write("l:a.js:+1", "why");
  await p.press("write-yes");
  p.write("l:a.js:-1", "half written");
  await p.press("head-b.txt-view");
  const drawn = () => inBoth(() => [...all(p.draw())].flatMap((el) => (el?.on ? [el.text_color, el.border_color, el.bg].filter((color) => color !== null).map(named) : [])));
  for (const list of ["files", "scope"]) {
    await p.press(list);
    const names = drawn();
    assert.ok(names.length > 100, `${names.length} colors are drawn`);
    assert.equal(names.includes("no color of the theme"), false);
  }
});

test("a page opened below the top of its repo reads again when a file above is written, and is told of nothing twice", async () => {
  const r = setup({ "a.txt": "a\n", "sub/b.txt": "b\n" });
  host.props = { dir: join(r.root, "sub") };
  const p = await open();
  const [below, above] = host.watches;
  assert.deepEqual(host.watches.map(({ dir }) => dir), [join(r.root, "sub"), r.root]);
  r.write("a.txt", "written above\n");
  above.tell([join(r.root, "a.txt")]);
  await p.rest();
  assert.ok(p.says("written above"));
  const { length } = host.calls;
  below.tell([join(r.root, "sub/b.txt")]);
  await p.rest();
  assert.equal(host.calls.length, length);
  assert.deepEqual(host.watches.slice(2).map(({ dir }) => dir), [r.root]);
});

test("History draws the graph and no file, and Changes the files and no graph, at 420 px and at 1600 px", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const head = r.git("rev-parse", "HEAD").trim();
  const p = await open();
  const drawn = () => ["history-rows", "work", head, "head-a.txt", "scope", "commit"].filter((id) => p.has(id));
  for (const width of [420, 1600]) {
    for (const id of ["rooms", "body"]) p.find(id).on.on_size_change({ width, height: 700 }, cx);
    await p.rest();
    assert.deepEqual(drawn(), ["head-a.txt", "scope", "commit"]);
    await p.press("tab-history");
    assert.deepEqual(drawn(), ["history-rows", "work", head]);
    await p.press("tab-changes");
    assert.deepEqual(drawn(), ["head-a.txt", "scope", "commit"]);
    await p.read();
    p.click("tab-history");
    assert.deepEqual(drawn(), ["history-rows", "work", head]);
    await p.press("tab-changes");
  }
});

test("the row of the tabs names the repo from 420 px on, and under it not", async () => {
  const r = setup({ "a.txt": lines(9) });
  const p = await open();
  const named = async (width) => {
    p.find("rooms").on.on_size_change({ width, height: 700 }, cx);
    await p.rest();
    return p.says(basename(r.root));
  };
  assert.deepEqual([await named(419), await named(420), await named(1600)], [false, true, true]);
  await p.press("tab-history");
  assert.deepEqual([await named(419), await named(420)], [false, true]);
});

test("a press of the tab that is shown does nothing", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await open();
  const state = () => [p.looks(), host.calls.length, JSON.stringify([...host.storage])];
  for (const [tab, other] of [["tab-changes", "tab-history"], ["tab-history", "tab-changes"]]) {
    const before = state();
    await p.press(tab);
    assert.deepEqual(state(), before);
    await p.press(other);
  }
});

test("the tab that is shown is kept for each tab of Herdr and each repo, through two quits running and through a quit after a commit, and a page with no place opens on Changes", async () => {
  const other = setup({ "b.txt": lines(9) });
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const onHistory = async (p) => (await p.show()).has("history-rows");
  let one = await open("t1");
  let two = await open("t2");
  assert.deepEqual([await onHistory(one), await onHistory(two)], [false, false]);
  await one.show();
  await one.press("tab-history");
  quit(one, two);
  for (let times = 0; times < 2; times++) {
    one = await open("t1");
    two = await open("t2");
    assert.deepEqual([await onHistory(one), await onHistory(two)], [true, false]);
    quit(one, two);
  }
  one = await open("t1");
  await one.press("tab-changes");
  one.page.message.focus();
  one.type("a message");
  one.click("commit");
  one.click("tab-history");
  await one.rest();
  assert.deepEqual([r.git("log", "-1", "--format=%s").trim(), one.page.message.value(), host.storage.get("places")], ["a message", "", "{}"]);
  quit(one);
  one = await open("t1");
  assert.equal(await onHistory(one), true);
  one.close();
  host.props = { dir: other.root };
  const elsewhere = await open("t1");
  assert.equal(await onHistory(elsewhere), false);
});

test("a repo has the row of the tabs, and a folder outside a repo has none", async () => {
  setup({ "a.txt": lines(9) });
  const inside = await open();
  const tabs = (p) => ["tab-changes", "tab-history"].filter((id) => p.has(id));
  assert.deepEqual(tabs(inside), ["tab-changes", "tab-history"]);
  inside.close();
  host.props = { dir: folder("review-plain-") };
  const outside = await open();
  assert.deepEqual([tabs(outside), outside.says("Not a git repository")], [[], true]);
});

test("no key of Changes does anything while History is shown", async () => {
  const r = setup({ "a.txt": lines(9), "b.txt": lines(200) });
  r.write("a.txt", lines(9, { 5: "five" }));
  r.write("b.txt", lines(200).replaceAll("line", "row"));
  const p = await (await open()).take();
  await p.press("tab-history");
  delete globalThis[Symbol.for("ranch.open")];
  await p.keys("s", "x", "v", "e", "c", "f", "/", "j", "k", "space", "g", "n", "]", "enter", "down", "pagedown", "end");
  await p.key("d", { control: true });
  assert.deepEqual([r.git("status", "--porcelain"), p.has("write"), p.has("files-popup"), globalThis[Symbol.for("ranch.open")], p.page.top], [" M a.txt\n M b.txt\n", false, false, undefined, 0]);
  await p.press("tab-changes");
  assert.deepEqual([p.has("write"), p.says("0/2 viewed"), Boolean(p.row("l:a.txt:+5")), p.page.top], [false, true, true, 0]);
  await p.keys("x");
  assert.equal(p.row("l:a.txt:+5"), undefined);
});

test("while git fails and History has no graph yet, a draw asks git nothing", async () => {
  setup({ "a.txt": lines(9) });
  const p = await open();
  host.hold = async (command) => { if (command === "/bin/sh") throw new Error("git is gone"); };
  p.click("tab-history");
  for (let tries = 0; tries < 200 && !p.has("trouble"); tries++) await wait(5);
  assert.ok(p.says("git is gone"));
  await wait(20);
  const { length } = host.calls;
  for (let draws = 0; draws < 5; draws++) { p.draw(); await wait(5); }
  assert.equal(host.calls.length, length);
});

test("a click on a row of History shows Changes with that commit", async () => {
  const r = setup({ "a.txt": lines(9) });
  for (const n of [2, 3]) { r.write("a.txt", lines(9, { 1: `v${n}` })); r.git("commit", "-qam", `step ${n}`); }
  r.write("b.txt", "not committed\n");
  const second = r.git("rev-parse", "HEAD~1").trim();
  const p = await open();
  await p.press("tab-history");
  await p.press(second);
  assert.deepEqual([p.has("history-rows"), p.page.scopeLabel().replace(/^[0-9a-f]+  /, ""), p.has("head-a.txt"), p.has("head-b.txt"), p.has("commit")], [false, "step 2", true, false, false]);
});

const wordsIn = (p, id) => [...all(p.find(id))].filter((el) => typeof el === "string");

test("a read that comes between a press on a line's number and its release leaves the comment to be written, also where another file changed", async () => {
  const r = setup({ "a.txt": lines(9), "b.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await open();
  p.page.pick(p.row("l:a.txt:+5"), {}, cx);
  r.write("b.txt", lines(9, { 5: "five" }));
  await p.read();
  p.page.endPick(cx);
  assert.deepEqual([p.row("l:b.txt:+5") !== undefined, p.has("write")], [true, true]);
});

test("a line's number or the bar at the right that is held down as the page turns to another scope is let go of", async () => {
  const r = setup({ "a.txt": lines(90) });
  r.write("a.txt", lines(90, Object.fromEntries(Array.from({ length: 60 }, (_, i) => [i + 5, `new ${i}`]))));
  const commit = { kind: "commit", id: r.git("rev-parse", "HEAD").trim() };
  const at = { local_position: { x: 1, y: 60 } };
  for (const hold of [(p) => p.find("no-l:a.txt:-5").on.on_mouse_down(at, cx), (p) => p.find("thumb").on.on_mouse_down(at, cx)]) {
    const p = await open();
    await p.scope({ kind: "work" });
    hold(p);
    p.page.setScope(commit, cx);
    const { on_window_mouse_move, on_mouse_up } = p.find("body").on;
    on_window_mouse_move({ ...at, pressed_button: "left" }, cx);
    on_mouse_up({}, cx);
    await p.rest();
    assert.deepEqual([p.has("write"), p.page.scope], [false, commit]);
    quit(p);
  }
});

test("where a read brings other lines of the pressed file, or none, the release opens nothing, and the next press on a line's number does", async () => {
  const r = setup({ "a.txt": lines(20) });
  const pressed = lines(20, { 15: "fifteen" });
  r.write("a.txt", pressed);
  const p = await open();
  for (const then of [`over it\n${pressed}`, lines(20)]) {
    p.page.pick(p.row("l:a.txt:+15"), {}, cx);
    r.write("a.txt", then);
    await p.read();
    p.page.endPick(cx);
    assert.equal(p.has("write"), false);
    r.write("a.txt", pressed);
    await p.read();
  }
  p.page.pick(p.row("l:a.txt:+15"), {}, cx);
  p.page.endPick(cx);
  assert.equal(p.has("write"), true);
});

test("words of a program that end with a return are drawn in the red line and in its tip without one", async () => {
  const from = setup({ "a.txt": lines(9) });
  from.git("branch", "side");
  from.write(".git/hooks/pre-receive", "#!/bin/sh\nprintf 'not on a friday\\r\\n'\nexit 1\n");
  chmodSync(join(from.root, ".git/hooks/pre-receive"), 0o755);
  const root = join(folder("review-return-"), "repo");
  execFileSync("git", ["clone", "-q", "-b", "side", from.root, root], { env });
  execFileSync("git", ["commit", "-q", "--allow-empty", "-m", "ahead"], { cwd: root, env });
  host.props = { dir: root };
  const p = await open();
  await p.press("push");
  const said = [...wordsIn(p, "trouble"), p.find("trouble").tip];
  assert.deepEqual([said.every((text) => text.includes("The remote refused it: pre-receive hook declined.") && text.includes("not on a friday")), said.some((text) => /[\r␍]/.test(text))], [true, false]);
});

test("the tips of Pull and Push have a long name whole", async () => {
  const from = setup({ "a.txt": lines(9) });
  const long = `dependabot/npm_and_yarn/${"a".repeat(60)}/8.18.2`;
  from.git("branch", long);
  const root = join(folder("review-long-"), "repo");
  execFileSync("git", ["clone", "-q", "-b", long, from.root, root], { env });
  host.props = { dir: root };
  const p = await open();
  assert.deepEqual([p.find("pull").tip, p.find("push").tip], [`Bring in what is new on origin/${long}`, `origin/${long} has every commit of this branch`]);
});

test("on a commit older than the last 40 a read leaves its words on the page, and the line of a comment that is being written lit", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  r.git("commit", "-qam", "the old one", "-m", "its body line");
  const old = r.git("rev-parse", "HEAD").trim();
  for (let n = 0; n < 45; n++) r.git("commit", "-q", "--allow-empty", "-m", `later ${n}`);
  host.theme = { ...host.theme, accent: "#accent" };
  const p = await open();
  await p.press("tab-history");
  await p.press(old);
  p.write("l:a.txt:+5", "half");
  await p.read();
  p.find("body").on.on_window_mouse_move({ pressed_button: null, local_position: { x: 0, y: 0 } }, cx);
  p.find("body").on.on_mouse_up({}, cx);
  assert.deepEqual([[...all(p.draw())].filter((el) => el?.bg === "#accent38").length, p.says("its body line"), p.page.box.value()], [1, true, "half"]);
});

test("a read on Changes that finds the branch gone from its remote has the row of the tabs drawn anew, with Publish and no Pull", async () => {
  const r = setup({ "a.txt": lines(9) });
  const far = bare();
  r.git("remote", "add", "origin", far);
  r.git("push", "-q", "-u", "origin", "main");
  r.git("switch", "-q", "-c", "feat");
  r.write("a.txt", lines(9, { 5: "five" }));
  r.git("commit", "-qam", "on feat");
  r.git("push", "-q", "-u", "origin", "feat");
  const p = await open();
  assert.deepEqual([p.says("Publish"), p.has("pull")], [false, true]);
  execFileSync("git", ["--git-dir", far, "branch", "-q", "-D", "feat"], { env });
  r.git("fetch", "-q", "--all", "--prune");
  cx.told = false;
  await p.page.read(cx);
  assert.deepEqual([cx.told, p.says("Publish"), p.has("pull")], [true, true, false]);
});

test("a press in one tab of Herdr leaves what the page of another shows, and a tab that is gone is kept no longer than to the next press", async () => {
  setup({ "a.txt": lines(9) });
  const onHistory = async (p) => (await p.show()).has("history-rows");
  const one = await open("t1");
  const two = await open("t2");
  for (const p of [one, two]) { await p.show(); await p.press("tab-history"); }
  assert.deepEqual([await onHistory(one), await onHistory(two)], [true, true]);
  await one.show();
  await one.press("tab-changes");
  assert.deepEqual([await onHistory(one), await onHistory(two)], [false, true]);
  two.close();
  host.tabs = ["t1"];
  await one.show();
  await one.press("tab-history");
  assert.deepEqual(Object.keys(JSON.parse(host.storage.get("views"))), ["t1"]);
});

test("the tab that is shown is lit, and what is looked at only while its list is open", async () => {
  setup({ "a.txt": lines(9) });
  const p = await open();
  const lit = () => ["tab-changes", "tab-history", "scope"].filter((id) => p.find(id)?.bg === "lit");
  assert.deepEqual(lit(), ["tab-changes"]);
  await p.press("scope");
  assert.deepEqual(lit(), ["tab-changes", "scope"]);
  await p.press("tab-history");
  assert.deepEqual(lit(), ["tab-history"]);
});

test("under the graph stands no bar of Changes, also with a change to put back and a comment that was not sent", async () => {
  const r = setup({ "a.txt": lines(9), "b.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  r.write("b.txt", lines(9, { 5: "five" }));
  const p = await open();
  const bars = () => ["scope", "undo", "copy", "commit"].filter(p.has);
  p.write("l:a.txt:+5", "why");
  await p.press("write-yes");
  await p.press("head-b.txt-drop");
  assert.deepEqual(bars(), ["scope", "undo", "copy", "commit"]);
  await p.press("tab-history");
  assert.deepEqual(bars(), []);
  await p.press("tab-changes");
  assert.deepEqual(bars(), ["scope", "undo", "copy", "commit"]);
});

test("a press of a tab closes the list that is open, and the page has the keys, also where a box had them", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await (await open()).take();
  await p.press("scope");
  assert.equal(p.has("scopes"), true);
  await p.press("tab-history");
  assert.deepEqual([p.has("scopes"), p.has_keys()], [false, true]);
  await p.press("tab-changes");
  p.page.message.focus();
  await p.press("tab-history");
  await p.tick();
  assert.equal(p.has_keys(), true);
});

test("the list of branches opens over the graph too, its box keeps the keyboard, and a second press of the chip closes it and gives the page its keys", async () => {
  setup({ "a.txt": lines(9) });
  const p = await (await open()).take();
  for (const tab of ["tab-changes", "tab-history"]) {
    await p.press(tab);
    await p.press("branch");
    await p.tick();
    assert.deepEqual([p.has("branches"), p.has("branch-main"), host.keyboard === p.page.branch], [true, true, true]);
    await p.press("branch");
    await p.tick();
    assert.deepEqual([p.has("branches"), p.has_keys()], [false, true]);
  }
  assert.equal(p.has("history-rows"), true);
});

test("the chip says so where a commit is checked out by itself, and a page with no folder has no row of tabs", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.git("checkout", "-q", "--detach");
  const p = await open();
  assert.deepEqual(wordsIn(p, "branch"), ["no branch"]);
  p.close();
  host.props = null;
  const page = new Changes();
  page.init(null, cx);
  const drawn = [...all(page.render(cx))];
  assert.deepEqual([drawn.includes("No folder"), drawn.some((el) => el?.id === "tab-changes")], [true, false]);
});

test("a commit that is made while History is shown is in the graph after the next read, also one that a fetch brought, and one that is made while Changes is shown at the press of History", async () => {
  const r = setup({ "a.txt": lines(9) });
  const commit = (subject) => { r.git("commit", "-q", "--allow-empty", "-m", subject); return r.git("rev-parse", "HEAD").trim(); };
  const p = await open();
  await p.press("tab-history");
  const second = commit("second");
  await p.read();
  assert.equal(p.has(second), true);
  const far = r.git("commit-tree", "HEAD^{tree}", "-p", "HEAD", "-m", "far").trim();
  r.git("update-ref", "refs/remotes/origin/far", far);
  await p.read();
  assert.equal(p.has(far), true);
  await p.press("tab-changes");
  const third = commit("third");
  await p.press("tab-history");
  assert.equal(p.has(third), true);
});

test("the mark of the branch that is checked out is the filled one, also after a switch to another at the same commit", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.git("branch", "side");
  const p = await open();
  await p.press("tab-history");
  const filled = () => ["main", "side"].filter((name) => [...all(p.find("history-rows"))].find((el) => el?.inside?.some((one) => own(one)?.inside?.[0] === name)).bg !== "#00000000");
  assert.deepEqual(filled(), ["main"]);
  r.git("switch", "-q", "side");
  await p.read();
  assert.deepEqual(filled(), ["side"]);
});

test("the first row of History counts the files that are not committed, and is drawn anew as one is changed, also while a commit is looked at", async () => {
  const r = setup({ "a.txt": lines(9) });
  const head = r.git("rev-parse", "HEAD").trim();
  const p = await open();
  await p.press("tab-history");
  assert.deepEqual(wordsIn(p, "work"), ["Uncommitted changes", "none"]);
  await p.press(head);
  await p.press("tab-history");
  r.write("a.txt", lines(9, { 5: "five" }));
  r.write("new.txt", "n\n");
  cx.told = false;
  await p.page.read(cx);
  assert.deepEqual([cx.told, wordsIn(p, "work")], [true, ["Uncommitted changes", "2 files"]]);
});

test("a name that turns the text around it is drawn as one that is seen: the repo's folder, a remote and its branch in the tips and in the toasts, a new branch in the list, git's words in the red line, and a folder that is no repo", async () => {
  const from = setup({ "a.txt": lines(9) });
  const odd = "tr\u202eunk";
  from.git("branch", odd);
  const root = join(folder("review-odd-"), "re\u202epo");
  execFileSync("git", ["clone", "-q", "-o", "or\u202eigin", "-b", odd, from.root, root], { env });
  const commit = (at, text) => { writeFileSync(join(at, "a.txt"), text); execFileSync("git", ["commit", "-qam", text.trim()], { cwd: at, env }); };
  commit(root, "ahead\n");
  host.props = { dir: root };
  const p = await open();
  const turned = (page) => [...page.texts(), ...[...all(page.draw())].map((el) => el?.tip).filter(Boolean), ...host.toasts.map((toast) => toast.title)].filter((text) => text.includes("\u202e"));
  assert.deepEqual([turned(p), p.says("re␦po"), ...["fetch", "pull", "push"].map((id) => p.find(id).tip)], [[], true, "Ask or␦igin what is new. No file here changes.", "Bring in what is new on or␦igin/tr␦unk", "Send 1 commit to or␦igin/tr␦unk"]);
  await p.press("tab-history");
  assert.deepEqual(turned(p), []);
  await p.press("push");
  assert.deepEqual([turned(p), host.toasts.map((toast) => toast.title)], [[], ["Pushed 1 commit to or␦igin/tr␦unk"]]);
  from.git("switch", "-q", odd);
  commit(from.root, "there\n");
  from.git("switch", "-q", "main");
  commit(root, "here\n");
  await p.read();
  await p.press("push");
  assert.deepEqual([turned(p), p.find("trouble").tip], [[], "or␦igin/tr␦unk has commits that are not here yet. Pull first."]);
  await p.press("branch");
  p.page.branch.focus();
  p.type("ne\u202ew");
  assert.deepEqual([turned(p), p.says("New branch ne␦w")], [[], true]);
  await p.press("branch-new");
  await p.press("push");
  assert.deepEqual([turned(p), host.toasts.at(-1).title], [[], "ne␦w is on or␦igin now"]);
  p.close();
  const nowhere = join(folder("review-odd-"), "no\u202ewhere");
  mkdirSync(nowhere);
  host.props = { dir: nowhere };
  const outside = await open();
  assert.deepEqual([turned(outside), outside.says("Not a git repository"), outside.says("no␦where")], [[], true, true]);
});

test("a look at History leaves Changes as it was: the lines in view, what is folded, a comment half written and a commit message", async () => {
  const r = setup({ "a.txt": lines(9), "b.txt": lines(200) });
  r.write("a.txt", lines(9, { 5: "five" }));
  r.write("b.txt", lines(200).replaceAll("line", "row"));
  const p = await (await open()).take();
  await p.keys("x");
  p.page.message.focus();
  p.type("half a message");
  p.write("l:b.txt:+30", "half a comment");
  await p.wheel(900);
  const state = () => [p.texts(), p.row("l:a.txt:+5"), p.page.message.value(), p.page.box.value()];
  const before = state();
  assert.deepEqual(before.slice(1), [undefined, "half a message", "half a comment"]);
  await p.press("tab-history");
  await p.press("tab-changes");
  assert.deepEqual(state(), before);
});

test("a click on a row of History is refused while a comment is half written, and the comment stays", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await open();
  p.write("l:a.txt:+5", "half a comment");
  await p.press("tab-history");
  await p.press(r.git("rev-parse", "HEAD").trim());
  assert.deepEqual([p.has("history-rows"), p.says("A comment is half written. Add it or cancel it first.")], [true, true]);
  await p.press("tab-changes");
  assert.deepEqual([p.has("write"), p.page.box.value()], [true, "half a comment"]);
});

test("a row of the list of branches tells how the branch stands to its remote, and the one that Enter takes is lit, a new one where no other has the name", async () => {
  const r = setup({ "a.txt": lines(9) });
  const far = bare();
  r.git("remote", "add", "origin", far);
  r.git("push", "-q", "-u", "origin", "main");
  r.git("branch", "-q", "--no-track", "lonely");
  for (const name of ["ahead", "behind", "gone", "away"]) {
    r.git("switch", "-q", "--no-track", "-c", name, "main");
    if (name === "behind") r.git("commit", "-q", "--allow-empty", "-m", "sent");
    r.git("push", "-q", "-u", "origin", name);
    if (name === "behind") r.git("reset", "-q", "--hard", "main");
    if (name === "ahead") r.git("commit", "-q", "--allow-empty", "-m", "not sent");
  }
  r.git("switch", "-q", "main");
  r.git("branch", "-q", "-D", "away");
  execFileSync("git", ["--git-dir", far, "branch", "-q", "-D", "gone"], { env });
  r.git("fetch", "-q", "--prune");
  const p = await (await open()).take();
  await p.press("branch");
  const row = (name) => { const el = p.find(`branch-${name}`); return el && [basename(el.inside[0].own.box), ...wordsIn(p, el.id)]; };
  const lit = () => [...all(p.find("branches"))].filter((el) => el?.bg === "lit").map(({ id }) => id);
  assert.deepEqual(["main", "ahead", "behind", "gone", "lonely", "origin/away"].map(row), [
    ["check.svg", "main", "now"], ["git-branch.svg", "ahead", "↑1", "now"], ["git-branch.svg", "behind", "↓1", "now"],
    ["git-branch.svg", "gone", "gone from the remote", "now"], ["git-branch.svg", "lonely", "only here", "now"], ["cloud.svg", "away", "origin", "now"],
  ]);
  assert.deepEqual([lit(), row("new")], [["branch-main"], null]);
  p.type("gone");
  await p.rest();
  assert.deepEqual([lit(), row("new")], [["branch-gone"], null]);
  p.type("x");
  await p.rest();
  assert.deepEqual([lit(), row("new")], [["branch-new"], ["plus.svg", "New branch gonex", "from main"]]);
});

test("what is typed into the box of the list of branches is the box's alone on either tab, and Escape closes the list and gives the page its keys", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await (await open()).take();
  for (const tab of ["tab-changes", "tab-history"]) {
    await p.press(tab);
    await p.press("branch");
    p.type("sxvc fix");
    await p.rest();
    assert.deepEqual([p.page.branch.value(), r.git("status", "--porcelain"), p.has("write")], ["sxvc fix", " M a.txt\n", false]);
    await p.key("escape");
    assert.deepEqual([p.has("branches"), p.has_keys()], [false, true]);
  }
  await p.press("tab-changes");
  assert.deepEqual([p.says("0/1 viewed"), Boolean(p.row("l:a.txt:+5"))], [true, true]);
});

test("each row of History has the words of its own commit", async () => {
  const r = setup({ "a.txt": lines(9) });
  for (const n of [2, 3, 4]) r.git("commit", "-q", "--allow-empty", "-m", `step ${n}`);
  const p = await open();
  await p.press("tab-history");
  const rows = r.git("log", "--format=%H %s").trim().split("\n").map((row) => [row.slice(0, 40), row.slice(41)]);
  assert.deepEqual(rows.filter(([id, subject]) => !wordsIn(p, id).includes(subject)), []);
});

test("the line from what is not committed to the commit that is checked out is dashed, and every other is whole", async () => {
  const r = setup({ "a.txt": lines(9) });
  for (const n of [2, 3]) r.git("commit", "-q", "--allow-empty", "-m", `step ${n}`);
  const p = await open();
  await p.press("tab-history");
  const dashed = (id) => [...all(p.find(id))].filter((el) => el?.line).map((el) => el.line.isDashed);
  assert.deepEqual(["work", ...r.git("log", "--format=%H").trim().split("\n")].map(dashed), [[true], [true, false], [false, false], [false]]);
});

test("History of a repo with no commit has the row of what is not committed alone, and no line from it", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.git("update-ref", "-d", "HEAD");
  const p = await open();
  await p.press("tab-history");
  assert.deepEqual([p.find("history-rows").inside.map((row) => own(row).id), [...all(p.find("work"))].filter((el) => el?.line).length], [["work"], 0]);
});

test("a tag that is an object of its own marks its commit, and the HEAD of a remote marks none", async () => {
  const r = setup({ "a.txt": lines(9) });
  const first = r.git("rev-parse", "HEAD").trim();
  r.git("remote", "add", "origin", bare());
  r.git("update-ref", "refs/remotes/origin/main", first);
  r.git("symbolic-ref", "refs/remotes/origin/HEAD", "refs/remotes/origin/main");
  r.git("tag", "-a", "v1", "-m", "v1");
  r.git("commit", "-q", "--allow-empty", "-m", "second");
  const p = await open();
  await p.press("tab-history");
  assert.deepEqual(wordsIn(p, first).slice(0, 2), ["origin/main", "v1"]);
});

test("History says that it reads until it has its first row", async () => {
  setup({ "a.txt": lines(9) });
  const p = await open();
  const go = held("400");
  p.click("tab-history");
  assert.deepEqual([p.says("Reading…"), p.has("history-rows")], [true, false]);
  await wait(20);
  go();
  await until(() => p.has("history-rows"));
  assert.equal(p.says("Reading…"), false);
});

test("the first bar says what is done to the files while it runs, and no more once it is done", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await open();
  const go = held("add");
  p.click("stage-all");
  assert.equal(p.says("Staging…"), true);
  await wait(20);
  go();
  await until(() => !p.says("Staging…"));
  assert.equal(r.git("status", "--porcelain"), "M  a.txt\n");
});

test("Pull takes no press while files are staged, and takes one after", async () => {
  const r = setup({ "a.txt": lines(9), "b.txt": "b\n" });
  r.git("remote", "add", "origin", bare());
  r.write("b.txt", "theirs\n");
  r.git("commit", "-qam", "theirs");
  r.git("push", "-q", "-u", "origin", "main");
  r.git("reset", "-q", "--hard", "HEAD~1");
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await open();
  const go = held("add");
  p.click("stage-all");
  await p.rest();
  p.click("pull");
  go();
  await until(() => !p.says("Staging…"));
  await p.rest();
  assert.deepEqual([r.git("status", "--porcelain"), p.says("Pulling…"), r.text("b.txt")], ["M  a.txt\n", false, "b\n"]);
  p.click("pull");
  await until(() => host.toasts.length);
  assert.deepEqual([r.text("b.txt"), host.toasts.map(({ title }) => title)], ["theirs\n", ["Pulled from origin/main"]]);
});

test("the second bar has what is looked at alone where nothing is changed, and under 420 px no squares and no word beside the count", async () => {
  const r = setup({ "a.txt": lines(9) });
  const p = await open();
  const bar = () => ["scope", "files", "strip", "seen", "stage-all", "fold-all"].filter((id) => p.has(id));
  assert.deepEqual(bar(), ["scope"]);
  r.write("a.txt", lines(9, { 5: "five" }));
  await p.read();
  assert.deepEqual([bar(), wordsIn(p, "seen")], [["scope", "files", "strip", "seen", "stage-all", "fold-all"], ["0/1 viewed"]]);
  p.find("rooms").on.on_size_change({ width: 419, height: 700 }, cx);
  await p.rest();
  assert.deepEqual([bar(), wordsIn(p, "seen")], [["scope", "files", "seen", "stage-all", "fold-all"], ["0/1"]]);
});

test("a line far down a long change gets its colors with no further press, and then the page asks for no more draws", async (t) => {
  let now = Date.now();
  t.mock.method(Date, "now", () => (now += 0.01));
  const r = setup({ "a.js": "const a = 1;\n" });
  r.write("a.js", `const a = 1;\n${Array.from({ length: 1400 }, (_, i) => `const b = ${i};`).join("\n")}\n`);
  const p = await (await open()).take();
  [host.theme] = THEMES;
  await p.key("end");
  await until(() => code(p, "l:a.js:+1401")[3]?.[1] === "ansi2");
  await wait(20);
  cx.told = false;
  p.draw();
  await wait(20);
  assert.equal(cx.told, false);
});

test("a page opened below the top of its repo is on History again after a quit", async () => {
  const r = setup({ "sub/a.txt": lines(9) });
  host.props = { dir: join(r.root, "sub") };
  const p = await open();
  await p.press("tab-history");
  quit(p);
  assert.equal((await (await open()).show()).has("history-rows"), true);
});

test("once the page takes what a read brought, no mark keeps the next read off, as Herdr may end the layout", async (t) => {
  setup({ "a.txt": lines(9) });
  const p = await open();
  const marks = [];
  t.mock.method(p.page, "take", () => { marks.push(p.page.reading); });
  await p.read();
  assert.deepEqual(marks, [null]);
});
const outOfTheIndex = (files) => {
  const r = setup({ "a.txt": lines(9), "b.txt": files, "c.txt": lines(9) });
  for (const name of ["a.txt", "c.txt"]) r.write(name, lines(9, { 5: "five" }));
  r.git("rm", "-q", "--cached", "b.txt");
  return r;
};
const lineOf = (p, side, n) => p.page.page.rows.find(({ kind, file, line }) => kind === "line" && file.path === "b.txt" && line.kind === side && (side === "-" ? line.old : line.now) === n).key;

test("a comment on a file that left the index and is still on disk stands at its line alone, and the page goes on with it", async () => {
  const r = outOfTheIndex(lines(4));
  const p = await open();
  const at = (kind) => p.page.page.rows.filter((row) => row.kind === kind).map((row) => `${row.file.status} ${row.file.path}`);
  for (const [side, entry] of [["+", "A b.txt"], ["-", "D b.txt"]]) {
    p.write(lineOf(p, side, 2), `on ${side}`);
    assert.deepEqual(at("write"), [entry]);
    await p.press("write-yes");
  }
  assert.deepEqual(at("comment"), ["D b.txt", "A b.txt"]);
  r.write("a.txt", lines(9, { 5: "six" }));
  await p.read();
  const placed = () => p.page.unsent().map(({ side, from, code }) => [side, from, code]);
  assert.deepEqual([p.says("six"), placed()], [true, [["+", 2, ["line 2"]], ["-", 2, ["line 2"]]]]);
  r.write("b.txt", `new\n${lines(4)}`);
  await p.read();
  assert.deepEqual(placed(), [["+", 3, ["line 2"]], ["-", 2, ["line 2"]]]);
});

test("the keys, the strip and the marks tell the removed file and the new one of the same path apart", async () => {
  const r = outOfTheIndex(lines(40));
  const p = await (await open()).take();
  const now = () => { const { status, path } = p.page.current(); return `${status} ${path}`; };
  const walk = async (key, times) => { const seen = []; for (let n = 0; n < times; n++) { await p.keys(key); seen.push(now()); } return seen; };
  const pieces = () => [...all(p.find("strip"))].filter((el) => el?.id?.startsWith("strip-"));
  for (const height of [5000, 200]) {
    p.find("body").on.on_size_change({ width: 700, height }, cx);
    assert.deepEqual(await walk("]", 3), ["D b.txt", "A b.txt", "M c.txt"]);
    assert.deepEqual(await walk("[", 3), ["A b.txt", "D b.txt", "M a.txt"]);
  }
  assert.equal(new Set(pieces().map(({ id }) => id)).size, 4);
  await p.press(pieces()[2].id);
  assert.deepEqual([now(), p.page.page.rows[p.page.page.tops.indexOf(p.page.top)].file.status], ["A b.txt", "A"]);
  await p.press("seen");
  assert.equal(now(), "M c.txt");
  await p.keys("g", "v", "v", "v", "v");
  assert.equal(p.says("4/4 viewed"), true);
  r.write("a.txt", lines(9, { 5: "six" }));
  await p.read();
  assert.equal(p.says("3/4 viewed"), true);
});

test("of a large removed file and a large new one of the same path each is shown where that is asked for", async () => {
  outOfTheIndex(lines(3200));
  const p = await open();
  const late = () => [...all(p.draw())].filter((el) => el?.id?.startsWith("late-"));
  for (const head of [...all(p.draw())].filter((el) => /^head-(\/1\/)?b\.txt$/.test(el?.id ?? "")).map(({ id }) => id)) await p.press(head);
  const entries = () => p.page.files().filter(({ path }) => path === "b.txt").map(({ status, late }) => [status, late]);
  assert.equal(late().length, 2);
  await p.press(late()[1].id);
  assert.deepEqual(entries(), [["D", true], ["A", false]]);
  await p.press(late()[0].id);
  await p.read();
  assert.deepEqual(entries(), [["D", false], ["A", false]]);
});

test("a page is there as it was left, with the words half written in it, also where another tab looks at something else and both show the same", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.git("switch", "-qc", "side");
  r.write("a.txt", lines(9, { 5: "five" }));
  const one = await open("t1");
  one.page.message.focus();
  one.type("half");
  const two = await open("t2");
  await two.scope({ kind: "branch" });
  assert.equal(two.has("head-a.txt"), true);
  quit(one, two);
  const again = await open("t1");
  assert.deepEqual([again.page.scopeLabel(), again.has("head-a.txt"), again.page.message.value()], ["Uncommitted", true, "half"]);
});

test("what is written while a page's tab is out of sight is read once the tab is shown again, and not before", async () => {
  const r = setup({ "a.txt": lines(9) });
  const one = await open("t1");
  const [watch] = host.watches;
  await open("t2");
  r.write("a.txt", lines(9, { 5: "five" }));
  host.calls = [];
  watch.tell([`${r.root}/a.txt`]);
  await wait(50);
  while (host.busy) await wait(5);
  assert.deepEqual(host.calls.filter((call) => call.startsWith("/bin/sh")), []);
  await one.show();
  assert.equal(one.says("five"), true);
});

test("what is written while a read runs is there once that read has ended", async () => {
  const r = setup({ "a.txt": lines(9) });
  const p = await open();
  let go;
  const resting = new Promise((rests) => { p.page.read({ ...cx, sleep: () => new Promise((done) => { go = done; rests(); }) }); });
  await resting;
  r.write("a.txt", lines(9, { 5: "five" }));
  p.page.read(cx);
  const ends = setInterval(() => go(), 1);
  await p.rest();
  clearInterval(ends);
  assert.equal(p.says("five"), true);
});

test("where the mods of Herdr have no memory left the red line says so, as an engine without any can give no reason", async () => {
  setup({ "a.txt": "a\n" });
  const p = await open();
  host.hold = () => Promise.reject(null);
  await p.read();
  assert.equal(p.find("trouble").tip, "Herdr has no memory left for its mods. Close a page that shows very much.");
  host.hold = null;
  await p.read();
  assert.equal(p.has("trouble"), false);
});

test("what git could not do is off the red line once it can, though the files are as they were", async () => {
  const r = setup({ "a.txt": lines(9) });
  const p = await open();
  const move = (from, to) => renameSync(join(r.root, from), join(r.root, to));
  move(".git", "git");
  await p.read();
  assert.equal(p.has("trouble"), true);
  move("git", ".git");
  await p.read();
  assert.equal(p.has("trouble"), false);
});

test("what a terminal does to a file is on the page after the next read, also where the change in it is as it was", async () => {
  const r = setup({ "a.txt": lines(9), "both.txt": "one\n" });
  r.git("switch", "-q", "-c", "other");
  r.write("both.txt", "two\n");
  r.git("commit", "-qam", "two");
  r.git("switch", "-q", "main");
  r.write("both.txt", "three\n");
  r.git("commit", "-qam", "three");
  assert.throws(() => r.git("merge", "-q", "other"));
  const p = await open();
  assert.equal(p.says("conflict"), true);
  r.git("reset", "-q");
  await p.read();
  assert.equal(p.says("conflict"), false);
  r.git("checkout", "-q", "both.txt");
  r.write("a.txt", lines(9, { 5: "five" }));
  r.git("add", "a.txt");
  r.write("a.txt", lines(9, { 5: "five", 7: "seven" }));
  r.write("new.txt", "new\n");
  await p.read();
  assert.deepEqual([p.says("partly staged"), p.says("Commit 1 staged"), p.says("new.txt")], [true, true, true]);
  r.git("add", "a.txt");
  await p.read();
  assert.deepEqual([p.says("partly staged"), p.says("staged")], [false, true]);
  r.write("a.txt", lines(9, { 5: "five", 7: "seven", 8: "eight" }));
  await p.read();
  assert.equal(p.says("partly staged"), true);
  r.git("reset", "-q");
  await p.read();
  assert.deepEqual([p.says("partly staged"), p.says("Commit all 2")], [false, true]);
  renameSync(join(r.root, "new.txt"), join(r.root, "late.txt"));
  await p.read();
  assert.deepEqual([p.says("new.txt"), p.says("late.txt")], [false, true]);
});

test("the branch that a terminal has gone to is the one of the page after the next read, also where it stands at the same commit", async () => {
  const r = setup({ "a.txt": lines(9) });
  for (const name of ["early", "later"]) r.git("switch", "-q", "-c", name);
  const p = await open();
  assert.deepEqual([p.says("early"), p.says("later")], [false, true]);
  r.git("switch", "-q", "early");
  await p.read();
  assert.deepEqual([p.says("early"), p.says("later")], [true, false]);
});

test("a branch is counted from where its base stands now, also where a terminal has moved nothing but that", async () => {
  const r = setup({ "a.txt": "a\n" });
  r.git("switch", "-q", "-c", "work");
  r.write("a.txt", "b\n");
  r.git("commit", "-qam", "b");
  const p = await open();
  await p.press("scope");
  assert.equal(p.says("1 commit and what is not committed"), true);
  r.git("branch", "-q", "-f", "main");
  await p.read();
  assert.equal(p.says("0 commits and what is not committed"), true);
});

test("a commit that a terminal made is in the list of commits after the next read, also where no file is changed", async () => {
  const r = setup({ "a.txt": "a\n" });
  const p = await open();
  await p.press("scope");
  assert.equal(p.says("words of a terminal"), false);
  r.git("commit", "-q", "--allow-empty", "-m", "words of a terminal");
  await p.read();
  assert.equal(p.says("words of a terminal"), true);
});

test("of more new files than a page reads the rest is counted anew with each read", async () => {
  const r = setup({ "a.txt": "a\n" });
  for (let i = 0; i < 401; i++) r.write(`new/${1000 + i}.txt`, "n\n");
  const p = await open();
  assert.equal(p.says("Commit all 401"), true);
  r.write("new/2000.txt", "n\n");
  await p.read();
  assert.equal(p.says("Commit all 402"), true);
});

test("a renamed file is staged by its button also once a terminal has staged that its old name is gone", async () => {
  const r = setup({ "old.txt": lines(30) });
  renameSync(join(r.root, "old.txt"), join(r.root, "new.txt"));
  r.git("add", "new.txt");
  r.write("new.txt", lines(30, { 5: "five" }));
  const p = await open();
  r.git("add", "old.txt");
  await p.read();
  await p.press("head-new.txt-stage");
  assert.deepEqual([p.has("trouble"), r.git("status", "--porcelain")], [false, "R  old.txt -> new.txt\n"]);
});

test("a read that finds all as it was has nothing drawn anew", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await open();
  const before = cx.times;
  await p.read();
  assert.equal(cx.times, before);
});

test("a page is laid out anew for letters of another size", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const p = await open();
  const before = p.row("l:a.txt:+5").h;
  host.letters = 26;
  await p.rest();
  assert.ok(p.row("l:a.txt:+5").h > 1.5 * before);
});

test("each letter of a message, step to a file, line that is picked, comment that is deleted and bar that is put away is drawn at once", async () => {
  const r = setup({ "a.txt": lines(90), "b.txt": lines(90) });
  for (const name of ["a.txt", "b.txt"]) r.write(name, lines(90, { 5: "five", 6: "six", 80: "eighty" }));
  const p = await (await open()).take();
  [host.theme] = THEMES;
  await p.rest();
  const isDrawn = (what, work) => { const before = p.looks(); cx.told = false; work(); assert.deepEqual([what, p.anew() !== before, cx.told], [what, true, true]); };
  const [body, local] = [p.find("body").on, (key) => ({ local_position: { x: 9, y: p.page.page.tops[p.page.page.rows.indexOf(p.row(key))] - p.page.top + 2 } })];
  isDrawn("pick", () => p.page.pick(p.row("l:a.txt:+5"), {}, cx));
  isDrawn("drag", () => body.on_window_mouse_move({ pressed_button: "left", ...local("l:a.txt:+6") }, cx));
  p.page.endPick(cx);
  p.type("why");
  await p.press("write-yes");
  const [{ id }] = p.page.comments();
  await p.press(`say-${id}-drop`);
  assert.equal(p.says("why"), false);
  isDrawn("thumb", () => p.find("thumb").on.on_mouse_down({ local_position: { x: 1, y: 3 } }, cx));
  isDrawn("thumb let go", () => body.on_mouse_up({}, cx));
  isDrawn("thumb again", () => p.find("thumb").on.on_mouse_down({ local_position: { x: 1, y: 3 } }, cx));
  isDrawn("thumb let go elsewhere", () => body.on_window_mouse_move({ pressed_button: null, ...local("l:a.txt:+6") }, cx));
  p.page.message.focus();
  isDrawn("message", () => p.type("x"));
  p.page.hold();
  isDrawn("step", () => p.press_("]"));
  await p.press("gap-g:b.txt:0-drop");
  await p.press("undo-x");
  assert.equal(p.has("undo"), false);
});

test("where the page can go no further, the file that was gone to stays the one that the keys work on", async () => {
  const names = ["a.txt", "b.txt", "c.txt"];
  const r = setup(Object.fromEntries(names.map((name) => [name, lines(3)])));
  for (const name of names) r.write(name, lines(3, { 2: "two" }));
  const p = await (await open()).take();
  for (const [from, go, name] of [["c.txt", () => p.key("pagedown"), "c.txt"], ["b.txt", () => p.wheel(200), "b.txt"], ["a.txt", () => p.key("n"), "b.txt"]]) {
    await p.press(`strip-${from}`);
    await go();
    await p.key("s");
    assert.equal(r.git("diff", "--cached", "--name-only"), `${name}\n`);
    await p.key("s");
  }
});

test("the key to the next change goes on from where the page is, be it moved by a key or by the wheel", async () => {
  const r = setup({ "a.txt": lines(3), "b.txt": lines(900) });
  r.write("a.txt", lines(3, { 2: "two" }));
  r.write("b.txt", lines(900, Object.fromEntries(Array.from({ length: 12 }, (_, n) => [n * 70 + 20, "changed"]))));
  const p = await (await open()).take();
  const { heads, tops, total } = p.page.page;
  const end = total - p.page.room();
  for (const go of [() => p.key("end"), () => p.wheel(end)]) {
    for (const key of ["home", "n", "n"]) await p.key(key);
    await go();
    assert.equal(p.page.top, end);
    await p.key("p");
    assert.ok(p.page.top > end - p.page.room() && p.page.top < end);
  }
  await p.key("[");
  assert.equal(p.page.top, tops[heads[1]]);
});

test("a commit that is refused again says so again, and the page no longer says that it commits", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  r.write(".git/hooks/pre-commit", "#!/bin/sh\necho 'no numbers in words'\nexit 1\n");
  chmodSync(join(r.root, ".git/hooks/pre-commit"), 0o755);
  const p = await open();
  p.page.message.set_value("five");
  for (let times = 0; times < 2; times++) await p.press("commit");
  assert.deepEqual([p.says("no numbers in words"), p.says("Committing…")], [true, false]);
});

test("a pull ends with its toast and no red line, whether it brought something or not", async () => {
  const far = setup({ "a.txt": lines(9) });
  const r = setup({ "x.txt": "x\n" });
  r.git("remote", "add", "origin", far.root);
  r.git("fetch", "-q");
  r.git("switch", "-qc", "work", "--track", "origin/main");
  const p = await open();
  for (const title of ["Nothing new on origin/main", "Pulled from origin/main"]) {
    await p.press("pull");
    await until(() => !p.page.doing);
    await p.rest();
    assert.deepEqual([host.toasts.at(-1)?.title, p.has("trouble")], [title, false]);
    far.git("commit", "-q", "--allow-empty", "-m", "second");
  }
});

test("what a hook of the remote writes to color its words or to turn them around is drawn as signs in the red line and in its tip", async () => {
  const from = setup({ "a.txt": lines(9) });
  from.git("branch", "side");
  from.write(".git/hooks/pre-receive", "#!/bin/sh\nprintf '\\033[31mnot on a \\342\\200\\256friday\\n'\nexit 1\n");
  chmodSync(join(from.root, ".git/hooks/pre-receive"), 0o755);
  const root = join(folder("review-signs-"), "repo");
  execFileSync("git", ["clone", "-q", "-b", "side", from.root, root], { env });
  execFileSync("git", ["commit", "-q", "--allow-empty", "-m", "ahead"], { cwd: root, env });
  host.props = { dir: root };
  const p = await open();
  await p.press("push");
  const said = [...wordsIn(p, "trouble"), p.find("trouble").tip];
  assert.deepEqual([said.length, said.every((text) => text.includes("␛[31mnot on a ␦friday")), said.some((text) => /[\x1b\u202e]/.test(text))], [2, true, false]);
});

test("nothing that the page does by itself, on either tab, asks a remote or goes to a branch, also where the remote is ahead", async () => {
  const far = setup({ "a.txt": lines(9) });
  const r = setup({ "x.txt": "x\n" });
  r.git("remote", "add", "origin", far.root);
  r.git("fetch", "-q");
  r.git("switch", "-qc", "work", "--track", "origin/main");
  far.git("commit", "-q", "--allow-empty", "-m", "second");
  const log = join(folder("review-log-"), "git");
  const asked = () => [...readFileSync(log, "utf8").matchAll(/^cmd_name (\S+)/gm)].map(([, name]) => name);
  const acts = () => asked().filter((name) => ["fetch", "pull", "push", "switch", "checkout", "ls-remote"].includes(name));
  Object.assign(env, { GIT_TRACE2: log, GIT_TRACE2_BRIEF: "1" });
  try {
    const p = await open();
    for (const tab of ["tab-changes", "tab-history"]) {
      await p.press(tab);
      for (let read = 0; read < 4; read++) {
        const before = asked().length;
        await p.read();
        assert.deepEqual([asked().length > before, acts(), p.says("Pull 1")], [true, [], false]);
      }
    }
    await p.press("fetch");
    await until(() => !p.page.doing);
    await p.rest();
    assert.deepEqual([acts().includes("fetch"), p.says("Pull 1")], [true, true]);
  } finally {
    delete env.GIT_TRACE2;
    delete env.GIT_TRACE2_BRIEF;
  }
});
