// The page itself, main.js, in Node: stand-ins take the place of Herdr and of what draws, and git is a real one on real
// repos. A case does what a person does, by the buttons and the keys, and reads what is drawn. How it looks, and that a
// click and a key come here at all, is for a look at the real thing.

import assert from "node:assert/strict";
import { execFile, execFileSync } from "node:child_process";
import { chmodSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { after, test } from "node:test";

// Every name main.js and parts.js take from the app. One they come to take beside these fails the import, by its name.
const MODULES = {
  herdr: ["agents", "checking", "exec", "home", "nextCommand", "notify", "panes", "props", "readTextFile", "run", "settings", "spaces", "theme", "watchFolder", "window"],
  "gpui-kit": ["PathBuilder", "View", "div", "svg"],
  "gpui-base": ["h_flex", "v_flex", "Input", "InputState", "ScrollHandle", "Scrollbar", "Textarea", "TextareaState", "VirtualListScrollHandle", "v_virtual_list"],
};
const standIns = Object.fromEntries(Object.entries(MODULES).map(([module, names]) => [module, `data:text/javascript,${encodeURIComponent(names.map((name) => `export const ${name} = globalThis.standIn.${name};`).join("\n"))}`]));
registerHooks({ resolve: (specifier, context, next) => (Object.hasOwn(standIns, specifier) ? { url: standIns[specifier], shortCircuit: true } : next(specifier, context)) });

/** Something drawn: it keeps what it was given that a person reads or presses, where it stands, what lies under it and the
 *  handle that scrolls it, and takes every other word of style. */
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
  focus() { give(this); }
}
const drawnBox = { new: (box) => element(box) };

// The one window all pages of a case are in.
const host = { shown: "t1", tabs: ["t1", "t2"], panes: [], agents: [], props: null, storage: new Map(), toasts: [], calls: [], hold: null, busy: 0, active: true, over: [], keyboard: null, theme: null, watches: [] };
/** Gives the keyboard to a box or to a page's own keys, or takes it from both, and tells the boxes, as Herdr does: the one
 *  that has it now may hear of it before the one that had it. */
const give = (to) => {
  const had = host.keyboard;
  if (had === to) return;
  host.keyboard = to;
  to?.told?.focus?.();
  had?.told?.blur?.();
};
/** Shows overlays over the page. The first takes the keyboard, a toast aside, and the last gives it to nothing as it goes. */
const cover = (...over) => { host.over = over; if (over.some((name) => name !== "toast")) give(null); };
const never = new Promise(() => {});
globalThis.localStorage = { getItem: (key) => host.storage.get(key) ?? null, setItem: (key, value) => { host.storage.set(key, String(value)); }, removeItem: (key) => { host.storage.delete(key); } };
const env = { PATH: process.env.PATH, HOME: "/nonexistent", TMPDIR: tmpdir(), GIT_CONFIG_GLOBAL: "/dev/null", GIT_CONFIG_NOSYSTEM: "1", GIT_AUTHOR_NAME: "t", GIT_AUTHOR_EMAIL: "t@t", GIT_COMMITTER_NAME: "t", GIT_COMMITTER_EMAIL: "t@t" };
const runs = (command, args, { cwd } = {}) => new Promise((done) => { host.busy++; execFile(command, args, { cwd, env, maxBuffer: 64 << 20 }, (error, stdout, stderr) => { host.busy--; done({ code: error ? error.code : 0, stdout, stderr }); }); });
globalThis.standIn = {
  View: class {}, div: element, svg: element, h_flex: element, v_flex: element, Input: drawnBox, Textarea: drawnBox, InputState: Box, TextareaState: Box,
  agents: () => host.agents, checking: () => false, home: () => host.home, nextCommand: () => never, notify: (toast) => { host.toasts.push(toast); }, props: () => host.props, run: () => {},
  panes: () => host.panes, spaces: () => [{ active: true, tabs: host.tabs.map((id) => ({ id, active: id === host.shown })) }], watchFolder: (dir) => new Promise((tell) => { host.watches.push({ dir, tell }); }),
  settings: () => ({ zoom: 1, font_size: 13 }), theme: () => host.theme, window: () => ({ active: host.active, visible: true }),
  ScrollHandle: { new: () => ({ at: null, scroll_to_item(i) { this.at = i; } }) },
  v_virtual_list: (id, many, _size, keyOf, draw) => { const el = element(); el.id(id); draw({ start: 0, end: many }).forEach((row, i) => { const key = keyOf(i); el.child(row.id(key).on_click((_e, cx) => el.own.on.on_item_click(key, cx))); }); return el; },
  VirtualListScrollHandle: { new: () => ({ at: null, scroll_to_item(i) { this.at = i; }, offset: () => ({ x: 0, y: 0 }), viewport_size: () => ({ width: 700, height: 208 }) }) },
  Scrollbar: { vertical: element },
  PathBuilder: { stroke: () => new Proxy({}, { get: (_, name, pen) => (name === "build" ? () => "a line" : () => pen) }) },
  readTextFile: async (path) => { try { return new TextDecoder("utf-8", { fatal: true }).decode(readFileSync(path)); } catch (error) { if (error.code === "ENOENT") return null; throw error; } },
  exec: async (command, args, options) => { host.calls.push([command, ...args].join(" ")); await host.hold?.(command, args); return command === "hc" ? { code: 0, stdout: "", stderr: "" } : command === "herdr-app" ? { code: 0, stdout: JSON.stringify({ layout: "Ranch", overlays: host.over, errors: [] }), stderr: "" } : runs(command, args, options); },
};
globalThis.window = { paint_path: () => element() };
const { default: Changes } = await import("./main.js");
const { fileHead, inks } = await import("./parts.js");

const made = [];
after(() => { for (const folder of made) rmSync(folder, { recursive: true, force: true }); });
const folder = (name) => { const at = realpathSync(mkdtempSync(join(tmpdir(), name))); made.push(at); return at; };
const wait = (ms = 0) => new Promise((done) => setTimeout(done, ms));

const cx = {
  notify: () => { cx.told = true; }, told: false, stop_propagation: () => {}, spawn: (fn) => { fn(cx); }, sleep: () => wait(), focus_handle: () => { const keys = { focus: () => give(keys), is_focused: () => host.keyboard === keys }; return keys; }, write_to_clipboard: () => {},
  timer: { every: (ms, fn) => { cx.ticks.push({ ms, fn }); } }, ticks: [],
};

/** A repo of these files in its first commit, and a window with no page in it. */
const setup = (files) => {
  const root = folder("review-page-");
  Object.assign(host, { shown: "t1", tabs: ["t1", "t2"], panes: [], agents: [], storage: new Map(), toasts: [], calls: [], hold: null, active: true, over: [], keyboard: null, theme: { selected: "lit" }, watches: [], home: folder("review-home-"), props: { dir: root } });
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
    /** Draws the page. A box of its that is not drawn has the keyboard no more, as Herdr has it. */
    draw: () => {
      const drawn = page.render(cx);
      if ([page.box, page.message, page.filter].includes(host.keyboard) && ![...all(drawn)].some((el) => el?.box === host.keyboard)) give(null);
      return drawn;
    },
    /** Until the page rests: no program it started runs, a held one aside, and what it drew asks for no more. */
    rest: async () => { for (let calm = 0; calm < 3; calm = host.busy ? 0 : calm + 1) { p.draw(); await wait(5); } return p; },
    show: () => { host.shown = tab; return p.rest(); },
    read: async () => { page.read(cx); return p.rest(); },
    find: (id) => [...all(p.draw())].find((el) => el?.id === id) ?? null,
    has: (id) => p.find(id) !== null,
    /** Whether the row that holds something is whole in the view, under the head that is pinned at its top. */
    sees: (id) => { const row = p.find("body").inside.find((one) => [...all(one)].some((el) => el?.id === id))?.own; return Boolean(row) && row.top >= 38 && row.top + row.h <= page.room(); },
    /** Turns the wheel over the page. */
    wheel: (down) => { p.find("body").on.on_scroll_wheel({ delta: { x: 0, y: -down } }, cx); return p.rest(); },
    texts: () => [...all(p.draw())].filter((el) => typeof el === "string"),
    says: (words) => p.texts().some((text) => text.includes(words)),
    click: (id, times = 1) => { const el = p.find(id); assert.ok(el, `${id} is on the page`); el.on.on_click({ click_count: times }, cx); },
    press: async (id) => { p.click(id); return p.rest(); },
    row: (key) => page.page.rows.find((row) => row.key === key),
    /** Opens the box on a line, as a press on its number does, and writes some words in it. */
    write: (key, words) => { page.pick(p.row(key), {}, cx); page.endPick(cx); p.type(words); },
    /** Presses a key, which comes to the page where it or a box of its has the keyboard. Gives whether the page let it by. */
    press_: (key, held = {}) => {
      let by = true;
      if (host.keyboard) page.key({ key, modifiers: { control: false, alt: false, platform: false, shift: false, ...held } }, { ...cx, stop_propagation: () => { by = false; } });
      return by;
    },
    /** Types letter by letter, each into the box that has the keyboard where the page has let it by. */
    type: (words) => {
      for (const letter of words) {
        if (!p.press_(letter === " " ? "space" : letter) || !(host.keyboard instanceof Box)) continue;
        host.keyboard.text += letter;
        host.keyboard.told.change?.({}, cx);
      }
    },
    key: (key, held) => { p.press_(key, held); return p.rest(); },
    /** Presses Enter in a box of one line. */
    enter: () => { host.keyboard.told.submit({}, cx); return p.rest(); },
    erase: () => { host.keyboard.text = ""; host.keyboard.told.change?.({}, cx); },
    /** What a person sees of the page: its parts by their ids, with what lies under them, and its words. */
    looks: () => JSON.stringify([...all(p.draw())].map((el) => (el?.on ? [el.id, el.bg] : el))),
    /** Presses keys one after the other. Herdr is to be told to draw what one of them changes. */
    keys: async (...names) => {
      for (const name of names) {
        const before = p.looks();
        cx.told = false;
        const rest = p.key(name);
        assert.ok(cx.told || p.looks() === before, `Herdr is told to draw what ${name} changes`);
        await rest;
      }
      return p;
    },
    /** The rows of the list of scopes, and the ones of them that are lit. */
    scopes: () => [...all(p.find("scopes"))].filter((el) => el?.on?.on_click),
    lit: () => p.scopes().filter((el) => el.bg === "lit").map((el) => el.id),
    /** The row the list of scopes was asked to bring into sight since the last look, by the handle it follows. */
    inSight: () => {
      const list = [...all(p.draw())].find((el) => el?.follows);
      const row = list?.inside[list.follows.at]?.own.id ?? null;
      if (list) list.follows.at = null;
      return row;
    },
    /** Whether the keyboard is with the page's own keys. */
    has_keys: () => page.handle.is_focused(),
    /** Its pane becomes the focused one, as a press of the Changes button makes it. */
    take: () => { for (const one of host.panes) one.focused = one === pane; return p.rest(); },
    /** A quarter of a second: every timer of the page that is due in it, and what comes of that, with nothing drawn. */
    tick: async () => { for (const { ms, fn } of p.ticks) if (ms <= 250) fn(cx); do await wait(20); while (host.busy); },
    /** A press of the pointer on a button: a list that is open hears of it before the button does. */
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
  while (!page.got && !page.trouble) await wait(5);
  return p.rest();
};
/** Quits Herdr: every page closes, as Herdr has each do then, and nothing one stores by then is kept. */
const quit = (...pages) => {
  const kept = new Map(host.storage);
  for (const p of pages) p.close();
  host.storage = kept;
  give(null);
};
/** How often Herdr was asked what it shows. */
const asks = () => host.calls.filter((call) => call === "herdr-app status").length;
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

test("a page with words in a box is after a quit as it stood at the last letter: its folds, its place and the comment that was being changed", async () => {
  const r = setup({ "a.txt": lines(200), "b.txt": lines(9) });
  r.write("a.txt", lines(200).replaceAll("line", "row"));
  r.write("b.txt", lines(9, { 5: "five" }));
  const p = await open();
  p.write("l:a.txt:+99", "why");
  await p.press("write-yes");
  p.page.fold(p.page.file("b.txt"), cx);
  const [{ id }] = p.page.unsent();
  await p.press(`say-${id}-edit`);
  p.type(" this");
  const { top } = p.page;
  quit(p);
  const again = await open();
  assert.deepEqual([top > 0, again.page.top, again.row("l:b.txt:+5")], [true, top, undefined]);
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
  for (const { fn } of one.ticks) fn(cx);
  await wait(50);
  assert.deepEqual(host.calls, []);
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
    while (!go) await wait(5);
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
  assert.equal(again.says("Git could not read this folder"), true);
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

// The colors. A mod has none of its own, so the page is drawn in two made-up themes that give each name a color no other
// name has, in either of them, and is read by the names.

const NAMES = ["background", "surface", "popover", "raised", "hover", "selected", "border", "foreground", "muted", "dim", "accent", "accent_foreground", "solid", "solid_foreground", ...Array.from({ length: 16 }, (_, i) => `ansi${i}`)];
const THEMES = [0x102030, 0xa0b0c0].map((first) => Object.fromEntries(NAMES.map((name, i) => [name, `#${(first + i).toString(16)}`])));
/** A drawn color by the name the theme has it under, with what stands behind its six digits. */
const named = (color) => {
  if (color === null) return null;
  if (color === "#00000000") return "clear";
  const name = NAMES.find((one) => host.theme[one] === color?.slice(0, 7));
  return name ? `${name} ${color.slice(7)}`.trim() : "no color of the theme";
};
/** What a look at the page finds, which is the same in both themes. */
const inBoth = (look) => {
  const [one, two] = THEMES.map((theme) => { host.theme = theme; return look(); });
  assert.deepEqual(one, two);
  return one;
};
const own = (el) => el.own ?? el;
/** The words drawn in an element, each with its color, its own or that of what it stands in. */
const words = (el, color = null) => own(el).inside.flatMap((one) => (one === null || one === undefined ? [] : typeof one === "string" ? [[one, named(own(el).text_color ?? color)]] : words(one, own(el).text_color ?? color)));
/** What is drawn in an element by a color alone, with no word or picture on it. */
const fills = (el) => [...all(el)].filter((one) => one?.bg && !one.inside.length).map((one) => named(one.bg)).filter((name) => name !== "clear");
/** What is behind the words that say a thing, with the color they have. */
const tag = (p, text) => { const el = [...all(p.draw())].find((one) => one?.inside?.[0] === text); return [named(el.text_color), named(el.bg)]; };
/** A line of code: what is behind it, its number, then its sign and each piece of its text with what is behind that. */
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
  // The spec's "A diff's tints": how much of the color of a line, and of the words in it, is seen on the pane.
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
  // Git is not asked for copies, so none comes to the page by itself.
  const copied = { ...p.page.file("moved.txt"), path: "copied.txt", status: "C" };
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
