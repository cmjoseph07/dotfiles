// The Changes pane: every file a change touches, in one page, as a pull request shows them. A pane of its own beside
// the terminals (pane.split {mod: "changes-review", props: {dir}}), opened by the tab bar's Changes button. What git
// says is git.js's, what stands where is model.js's, and how it looks is parts.js's.

import { View, div, svg } from "gpui-kit";
import { h_flex, v_flex, Input, InputState, ScrollHandle, Textarea, TextareaState, VirtualListScrollHandle } from "gpui-base";
import { agents, checking, exec, home, nextCommand, notify, panes, props, readTextFile, run, settings, spaces, theme, watchFolder, window } from "herdr";
import { repoOf } from "./git.js";
import { grown, seen } from "./diff.js";
import { branchesBy, historyOf, isBranchName, pushOf } from "./history.js";
import { HEIGHT, codeAt, commitWords, emptyWords, isFolded, isUncovered, keepPlace, keyboardFor, layoutOf, leftAt, messageOf, nameOf, nextToView, overviewOf, readColors, rowAt, scopesOf, settle, stepScope, viewOfFile } from "./model.js";
import { branchList, history, remoteKeys } from "./panel.js";
import { ICONS, button, comment, fileHead, fileList, gap, inks, line, menu, note, overview, stop, strip, tail, write } from "./parts.js";

const NAME = "changes-review";
const MORE = 20;
const LEFT = 8;
const RIGHT = 16;
const COMMITS = 400;

const stored = (key, none) => { try { return JSON.parse(localStorage.getItem(key)) ?? none; } catch { return none; } };
const store = (key, value) => localStorage.setItem(key, JSON.stringify(value));
/** What every page of a folder keeps in one storage, by its key: read again once a page in another tab has written it. */
const shared = (key, none) => {
  let text = null;
  let value = none;
  return () => {
    const now = localStorage.getItem(key);
    if (now !== text) { text = now; value = stored(key, none); }
    return value;
  };
};
const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
const told = (error) => String(error?.message ?? error).trim().slice(0, 2000) || "It failed.";

/** The shown tab, which this pane is in whenever a person looks at it or clicks in it. */
const shownTab = () => spaces().find((space) => space.active)?.tabs.find((tab) => tab.active)?.id ?? null;
const tabIds = () => new Set(spaces().flatMap((space) => space.tabs.map((tab) => tab.id)));
const pagesIn = (tab) => panes().filter((pane) => pane.mod === NAME && pane.tab === tab);
/** The pane of the page that is shown, null for none. Of two in one tab Herdr tells neither which is its own, so there is
 *  none then: each would take the keyboard from the other. */
const shownPane = () => { const pages = pagesIn(shownTab()); return pages.length === 1 ? pages[0] : null; };

/** A file with what git says of it now beside its change: whether it is staged, and whether it is in conflict. */
const standing = (file, { staged, unstaged, left, conflict }) => ({ ...file, staged, unstaged, left, conflict });

const whereItFits = (el) => h_flex().flex_1().min_w(0).h(20).flex_wrap().overflow_hidden().child(div().flex_none().w(0).h(20)).child(el.flex_none());
const said = (ink, title, text) => v_flex().size_full().items_center().justify_center().gap(6).child(div().text_size(14).text_color(ink.muted).child(title)).child(div().text_size(12).text_color(ink.dim).child(text));

export default class Changes extends View {
  init(_props, cx) {
    this.dir = props()?.dir ?? null;
    this.scope = stored("scope", { kind: "work" });
    this.got = null;
    this.base = null;
    this.commits = [];
    this.folded = {};
    this.viewed = shared("viewed", {});
    this.comments = shared("comments", []);
    this.top = 0;
    this.size = { width: 700, height: 700 };
    this.letter = null;
    this.here = null;
    this.writing = null;
    this.picked = null;
    this.thumb = null;
    this.open = null;
    this.out = null;
    this.lit = null;
    this.list = ScrollHandle.new();
    this.views = shared("views", {});
    this.past = null;
    this.status = null;
    this.log = { rows: [], width: 1, face: null };
    this.rowsList = VirtualListScrollHandle.new();
    this.whole = { width: 700, height: 760 };
    // What goes on with the remote.
    this.going = null;
    // What was discarded, the last one last.
    this.undos = [];
    // Why git could not be read, until it can, and why a thing was not done, until the person has seen it.
    this.trouble = null;
    this.refused = null;
    this.doing = null;
    this.sending = false;
    this.stale = false;
    // The tab this pane is in, once it was drawn there; whether what was kept is back; and where the page then stands.
    this.tab = null;
    this.restored = false;
    this.left = null;
    this.handle = cx.focus_handle();
    this.box = TextareaState.new({ placeholder: "What should change here?", rows: 4 });
    this.box.on("submit", (e, cx) => { if (e.secondary) this.say(cx); });
    this.box.on("change", (_e, cx) => { this.jot(); this.showBox(cx); });
    this.message = InputState.new({ placeholder: "Commit message" });
    // The second of two quick presses of Enter in the palette comes here once the box has the keyboard again.
    this.message.on("submit", (_e, cx) => { if (Date.now() - this.given > 500) this.commit(cx); });
    this.message.on("change", (_e, cx) => { this.jot(); cx.notify(); });
    this.filter = InputState.new({ placeholder: "Go to file" });
    this.filter.on("change", (_e, cx) => cx.notify());
    this.filter.on("submit", (_e, cx) => { const [first] = this.found(); if (first) this.go(first, cx); });
    this.branch = InputState.new({ placeholder: "Go to a branch, or name a new one" });
    this.branch.on("change", (_e, cx) => cx.notify());
    this.branch.on("submit", (_e, cx) => this.takeBranch(cx));
    // The box that has the keyboard, null where none has, and the one that had it last, null for the page itself.
    this.typing = null;
    this.last = null;
    for (const name of ["box", "message", "filter", "branch"]) {
      this[name].on("focus", () => { this.typing = this.last = name; });
      // Herdr may tell the next box that it has the keyboard before it tells this one that it has not.
      this[name].on("blur", () => { if (this.typing === name) this.typing = null; });
    }
    // When the page took the keyboard back after something that was open over it.
    this.given = 0;
    this.acts = Object.fromEntries(["fold", "stage", "discard", "view", "grow", "late", "pick", "sayHunk", "say", "unsay", "edit", "cancel", "go", "pressOut", "pressOpener", "lookAt", "fetch", "pull", "push", "goTo", "branchOff"].map((name) => [name, (...args) => this[name](...args)]));
    this.acts.open = (file, at, cx) => this.openFile(file, at, cx);
    if (checking() || !this.dir) return;
    cx.spawn(async (cx) => {
      for (;;) {
        const command = await nextCommand();
        if (command === "focus") cx.spawn((cx) => this.takeKeyboard(cx));
      }
    });
    this.repo = repoOf({ exec, read: readTextFile, folder: this.dir });
    cx.spawn((cx) => this.watch(cx));
    cx.spawn((cx) => this.read(cx));
    // What the watch does not see: another worktree's commit, a fetch, and the hours in the list of commits.
    cx.timer.every(15000, (cx) => { if (this.isShown()) cx.spawn((cx) => this.read(cx)); });
    cx.timer.every(200, (cx) => { if (window()?.active && this.lacking() !== null) cx.spawn(() => this.reclaim()); });
  }

  isShown() { return this.tab !== null && this.tab === shownTab(); }

  // What is on the page

  /** Reads what git says now. One read at a time: a call that comes while one is at work has it read once more. */
  async read(cx) {
    // A page with no folder has nothing to read.
    if (!this.repo) return;
    if (this.reading) { this.again = true; return; }
    this.reading = true;
    const started = Date.now();
    try {
      const { scope } = this;
      const depth = this.isHistory() ? COMMITS : 0;
      const got = await this.repo.changes(scope, depth);
      if (this.dir !== this.repo.root) { this.dir = this.repo.root; cx.spawn((cx) => this.watch(cx)); }
      await this.readOpened(got);
      if (scope === this.scope) this.take(got, depth > 0, cx);
    } catch (error) {
      if (this.trouble !== told(error)) { this.trouble = told(error); cx.notify(); }
    } finally {
      this.reading = false;
      this.took = Date.now() - started;
      this.stale = false;
    }
    if (this.again) { this.again = false; await this.read(cx); }
  }

  /** Gives each file what tells it from the one that is on the page, and reads a large one whole again where the person
   *  has opened it and it is another since. */
  async readOpened(got) {
    const old = this.byPath();
    got.files = await Promise.all(got.files.map((file) => {
      file.sign = JSON.stringify([file.print, got.between.from, file.hunks.map((hunk) => [hunk.old, hunk.now])]);
      const before = old.get(file.path);
      return file.late && before?.late === false && before.sign !== file.sign ? this.repo.whole(file, got.between).catch(() => file) : file;
    }));
  }

  /** Puts what was read on the page. A file that is as it was stays the same one, with the lines opened in it. */
  take(got, hasGraph, cx) {
    const { base, commits, picked, past, status } = got;
    const old = this.byPath();
    const turned = JSON.stringify([status.head, status.branch, status.upstream]);
    if (hasGraph && (past !== this.past || turned !== this.log.face)) { this.log = { ...historyOf(past, status), face: turned }; this.face = null; }
    Object.assign(this, { past, status, picked, uncommitted: new Set([...status.staged, ...status.unstaged, ...status.conflicts, ...status.fresh]).size });
    got.files = got.files.map((file) => { const before = old.get(file.path); return before?.sign === file.sign ? standing(before, file) : file; });
    const face = JSON.stringify([got.files.map((file) => [file.path, file.sign, file.staged, file.unstaged, file.conflict]), got.dropped, got.status.branch, got.status.upstream, got.status.ahead, got.status.behind, base, commits]);
    if (face === this.face && !this.trouble) return;
    this.face = face;
    this.trouble = null;
    Object.assign(this, { got, base, commits });
    this.setComments((all) => all.map((one) => (one.scope === this.scopeKey() ? settle([one], got.files)[0] : one)));
    if (this.writing) [this.writing] = settle([this.writing], got.files);
    // A file with no change left starts again as one that was not viewed.
    const files = this.byPath();
    if (this.scope.kind === "work") this.setMarks((marks) => Object.fromEntries(Object.entries(marks).filter(([path]) => files.has(path))));
    this.lay();
    this.restore(cx);
    cx.notify();
  }

  // The pane is closed whenever Neovim takes its place, so where the person was is kept, and what they were writing.
  // Every page of a folder keeps it in one storage, each tab's by itself. A page puts its tab's back once it is the one
  // page there, as the one whose place it takes writes it only as it closes; and it writes over none that it has not
  // put back.
  close() { this.keep(); }
  /** Keeps what is half written as it is typed, and no more once it is not: what a page stores as Herdr quits is lost. */
  jot() {
    if ((this.writing && this.box.value()) || this.message.value()) return this.keep();
    const { [this.tab]: mine, ...places } = stored("places", {});
    if (mine && this.restored) store("places", places);
  }
  isOnly() { return pagesIn(this.tab).length === 1; }
  keep() {
    const { [this.tab]: mine, ...places } = stored("places", {});
    if (!this.page || (!this.restored && mine)) return;
    this.restored = true;
    const i = rowAt(this.page, this.top);
    const place = { scope: this.scope, key: this.page.rows[i]?.key ?? null, into: this.top - this.page.tops[i], folded: this.folded, writing: this.writing, text: this.writing ? this.box.value() : "", message: this.message.value() };
    // A tab that is closed comes back as none.
    const tabs = tabIds();
    store("places", Object.fromEntries(Object.entries({ ...places, [this.tab]: place }).filter(([tab]) => tabs.has(tab))));
  }
  restore(cx) {
    if (this.restored || !this.isOnly()) return;
    const { [this.tab]: place, ...places } = stored("places", {});
    // The scope that is stored is the last one looked at in any tab.
    if (place && JSON.stringify(place.scope) !== JSON.stringify(this.scope)) return this.turnTo(place.scope, cx);
    this.restored = true;
    if (!place) return;
    // Words stay kept, as the next quit can come before the next key.
    if (!place.text && !place.message) store("places", places);
    if (place.message) this.message.set_value(place.message);
    this.folded = place.folded;
    if (place.writing) { [this.writing] = settle([place.writing], this.files()); this.box.set_value(place.text); }
    this.left = place;
    this.lay();
  }

  /** Waits for a change under the repo, but for one git ignores or keeps to itself, and reads again. Once the first read
   *  has found the repo's top above the folder, another watch is on that, and this one ends. */
  async watch(cx) {
    const { dir } = this;
    const own = `${dir}/.git/`;
    const known = new Set();
    for (;;) {
      let paths;
      try { paths = await watchFolder(dir); } catch { return; }
      if (dir !== this.dir) return;
      const git = paths.filter((path) => path.startsWith(own) && /^(HEAD|index|MERGE_HEAD|packed-refs|refs\/)/.test(path.slice(own.length)) && !path.endsWith(".lock"));
      const work = paths.filter((path) => !path.startsWith(own) && path !== `${dir}/.git` && !known.has(path));
      if (!git.length) {
        if (!work.length) continue;
        if (work.length <= 100 && await this.repo.ignored(work).catch(() => false)) {
          if (known.size > 5000) known.clear();
          for (const path of work) known.add(path);
          continue;
        }
      }
      // Files are written in runs. A large repo is given a rest as long as its reads take.
      await cx.sleep(Math.max(150, Math.min(10000, 4 * (this.took ?? 0))));
      if (this.isShown()) await this.read(cx); else this.stale = true;
    }
  }

  scopeKey() { return this.scope.kind === "commit" ? this.scope.id : this.scope.kind; }
  // What another tab's page wrote is in both of these, as each change of them is one of what is stored by then.
  marks() { return this.viewed()[this.scopeKey()] ?? {}; }
  setMarks(change) {
    // The newest thirty scopes are kept: a commit looked at once is not kept for ever.
    const { [this.scopeKey()]: marks = {}, ...rest } = this.viewed();
    store("viewed", Object.fromEntries([...Object.entries(rest).slice(-29), [this.scopeKey(), change(marks)]]));
  }
  mine() { return this.comments().filter((one) => one.scope === this.scopeKey()); }
  setComments(change) { store("comments", change(this.comments())); }
  files() { return this.got?.files ?? []; }
  file(path) { return this.files().find((file) => file.path === path); }
  byPath() { return new Map(this.files().map((file) => [file.path, file])); }

  size_() { return Math.max(11, (settings().font_size ?? 13) - 1.5); }
  measures() {
    const size = this.size_();
    const wide = this.letter ?? size * 0.6;
    const most = this.files().reduce((most, file) => file.hunks.reduce((most, hunk) => Math.max(most, hunk.now + hunk.nows, hunk.old + hunk.olds), most), 0);
    const gutter = Math.ceil(Math.max(3, String(most).length) * wide + 16);
    const width = Math.max(200, this.size.width - LEFT - RIGHT);
    const high = Math.round(size * 1.6);
    return { size, wide, gutter, width, high, columns: Math.max(20, Math.floor((width - gutter - 18 - 6) / wide)) };
  }

  /** Lays the page out again, with what was at the top of the view still there. */
  lay() {
    const before = this.page;
    const look = this.measures();
    this.look = { ...look, viewed: this.viewed(), comments: this.comments() };
    this.page = layoutOf(this.files(), {
      folded: this.folded, viewed: this.marks(), comments: this.mine(), writing: this.writing,
      columns: look.columns, line: look.high, noteColumns: Math.max(20, Math.floor((look.width - look.gutter - 34) / (12 * 0.6))),
      top: this.files().length ? this.overviewHeight() : 0,
    });
    // A page that was just opened is higher than it comes to be, before its bars are there: where it was left is found
    // again at each layout until the person moves it.
    this.top = this.clamp((this.left && leftAt(this.page, this.left)) ?? keepPlace(before, this.page, this.top));
  }

  overviewHeight() {
    const { kind } = this.scope;
    if (kind === "commit") { const body = this.commit_()?.body; return 66 + 20 + (body ? 6 + 17 * Math.min(6, body.split("\n").length) : 0); }
    return 66 + (kind === "branch" && this.base?.commits ? 6 + 20 * Math.min(4, this.base.commits) : 0);
  }
  commit_() { return this.commits.find((one) => one.id === this.scope.id) ?? (this.picked?.id === this.scope.id ? this.picked : this.log.rows.find((row) => row.key === this.scope.id)); }

  isNoRepo() { return !this.got && Boolean(this.trouble?.includes("not a git repository")); }
  isNarrow() { return this.size.width < 520; }
  room() { return Math.max(100, this.size.height); }
  clamp(top) { return Math.max(0, Math.min(top, (this.page?.total ?? 0) - this.room())); }
  /** Moves the view to a height of the page. */
  move(top, cx) {
    const next = this.clamp(top);
    this.here = null;
    this.left = null;
    if (next !== this.top) { this.top = next; cx.notify(); }
  }

  /** The file the view is in, and its head's row: the one whose head is pinned, or the last one gone to. */
  at() {
    const { heads, tops, rows } = this.page;
    if (this.here !== null) { const head = heads.find((head) => rows[head].file.path === this.here); if (head !== undefined) return head; }
    return heads.findLast((head) => tops[head] <= this.top + 2) ?? heads[0];
  }
  current() { return this.page?.heads.length ? this.page.rows[this.at()].file : null; }

  /** The hunk the keys act on: the first one with its head or a line of its own in the upper part of the view. */
  hunkRow() {
    const { rows, tops } = this.page;
    const from = this.top + HEIGHT.file;
    let i = rowAt(this.page, from + 1);
    if (this.atHunk && rows.some((row) => row.key === this.atHunk && tops[rows.indexOf(row)] < this.top + this.room())) return rows.find((row) => row.key === this.atHunk);
    for (; i < rows.length && tops[i] < this.top + this.room(); i++) {
      if (rows[i].kind === "gap") return rows[i];
      if (rows[i].kind === "line") return rows.slice(0, i).findLast((row) => row.kind === "gap");
    }
    return null;
  }

  // What a click or a key does

  go(file, cx) {
    this.open = null;
    this.atHunk = null;
    const head = this.page.heads.find((head) => this.page.rows[head].file.path === file.path);
    if (head === undefined) return;
    this.left = null;
    this.top = this.clamp(this.page.tops[head]);
    this.here = file.path;
    this.hold();
    cx.notify();
  }
  step(by, cx) {
    const { heads, rows, tops } = this.page;
    if (!heads.length) return;
    const at = this.at();
    const i = heads.indexOf(at);
    // Going back from the middle of a file goes to its own head first.
    const to = by < 0 && this.here === null && this.top > tops[at] + 2 ? i : Math.max(0, Math.min(heads.length - 1, i + by));
    this.go(rows[heads[to]].file, cx);
  }
  stepHunk(by, cx) {
    const { rows, tops } = this.page;
    const hunks = rows.map((row, i) => (row.kind === "gap" ? i : -1)).filter((i) => i >= 0);
    const now = this.hunkRow();
    const at = now ? hunks.indexOf(rows.indexOf(now)) : -1;
    const next = hunks[Math.max(0, Math.min(hunks.length - 1, at + by))];
    if (next === undefined) return;
    this.move(tops[next] - HEIGHT.file, cx);
    this.atHunk = rows[next].key;
    cx.notify();
  }

  fold(file, cx) {
    this.folded = { ...this.folded, [file.path]: !isFolded(file, { folded: this.folded, viewed: this.marks() }) };
    this.lay();
    cx.notify();
  }
  foldAll(cx) {
    const all = this.files().every((file) => isFolded(file, { folded: this.folded, viewed: this.marks() }));
    this.folded = Object.fromEntries(this.files().map((file) => [file.path, !all]));
    this.lay();
    cx.notify();
  }
  /** Marks a file viewed, which folds it, or takes the mark off, which opens it again. */
  view(file, cx, on = viewOfFile(file, this.marks()) !== "viewed") {
    this.setMarks(({ [file.path]: _old, ...rest }) => (on ? { ...rest, [file.path]: file.print } : rest));
    const { [file.path]: _fold, ...folded } = this.folded;
    this.folded = folded;
    this.lay();
    cx.notify();
  }
  viewAndNext(cx) {
    const file = this.current();
    if (!file) return;
    this.view(file, cx, true);
    const next = nextToView(this.files(), this.marks(), file.path);
    if (next) this.go(next, cx);
  }
  nextLeft(cx) {
    const next = nextToView(this.files(), this.marks(), this.current()?.path);
    if (next) this.go(next, cx);
  }

  // The history, the branches and the remote

  isHistory() { return this.views()[this.tab] === this.dir; }
  show(view, cx) {
    if ((view === "history") === this.isHistory()) return;
    const { [this.tab]: _top, ...views } = this.views();
    const tabs = tabIds();
    store("views", Object.fromEntries(Object.entries(view === "history" ? { ...views, [this.tab]: this.dir } : views).filter(([tab]) => tabs.has(tab))));
    this.open = null;
    this.hold();
    cx.notify();
    if (view === "history") cx.spawn((cx) => this.read(cx));
  }
  lookAt(key, cx) {
    // The words of a comment are nowhere else yet, and would go with what they are about.
    if (key !== this.scopeKey() && this.writing && this.box.value().trim()) { this.refused = "A comment is half written. Add it or cancel it first."; cx.notify(); return; }
    this.show("changes", cx);
    this.setScope(key === "work" ? { kind: "work" } : { kind: "commit", id: key }, cx);
  }

  showBranches(cx) {
    this.open = this.open === "branches" ? null : "branches";
    this.branch.set_value("");
    if (this.open) this.branch.focus();
    cx.notify();
  }
  takeBranch(cx) {
    const text = this.branch.value().trim();
    const { heads, far } = branchesBy(this.past, text);
    const one = heads.find(({ name }) => name === text) ?? heads.find(({ name }) => name !== this.status.branch) ?? far[0];
    if (text === "") return;
    if (one) this.goTo(one, cx);
    else if (isBranchName(text)) this.branchOff(text, cx);
  }
  /** Goes to another branch, which changes the files here. */
  turnBranch(what, work, cx) {
    this.open = null;
    this.hold();
    this.act(what, async (cx) => { await work(this.status); this.undos = []; if (this.scope.kind === "commit") this.setScope({ kind: "work" }, cx); }, cx);
  }
  goTo(one, cx) {
    if (one.name === this.status.branch) { this.shut(cx); this.hold(); return; }
    this.turnBranch(`Going to ${nameOf(one.branch ?? one.name)}`, (status) => this.repo.switchTo(one, status), cx);
  }
  branchOff(name, cx) { this.turnBranch(`Making ${nameOf(name)}`, (status) => this.repo.branchOff(name, status), cx); }

  /** Runs what only talks to the remote. It may take long, so the page's own acts go on beside it. */
  talk(what, work, cx) {
    if (this.going) return;
    this.going = what;
    this.refused = null;
    cx.notify();
    cx.spawn(async (cx) => {
      try { await work(this.status); } catch (error) { this.refused = told(error); }
      this.going = null;
      cx.notify();
      await this.read(cx);
    });
  }
  fetch(cx) { this.talk("Fetching", (status) => this.repo.fetch(status), cx); }
  push(cx) {
    const to = pushOf(this.past, this.status);
    if (!to || !(to.isFirst || to.commits)) return;
    this.talk("Pushing", async (status) => {
      await this.repo.push(to, status);
      notify({ title: to.isFirst ? `${nameOf(to.branch)} is on ${to.remote} now` : `Pushed ${plural(to.commits, "commit")} to ${to.remote}/${nameOf(to.to)}`, level: "success" });
    }, cx);
  }
  pull(cx) {
    const { upstream, head } = this.status;
    if (!upstream || this.doing) return;
    this.going = "Pulling";
    this.act("Pulling", async () => {
      try { await this.repo.pull(this.status); } finally { this.going = null; }
      await this.read(cx);
      notify(this.status.head === head ? { title: `Nothing new on ${nameOf(upstream)}`, level: "info" } : { title: `Pulled from ${nameOf(upstream)}`, level: "success" });
    }, cx);
  }

  setScope(scope, cx) {
    this.open = null;
    this.hold();
    if (JSON.stringify(scope) === JSON.stringify(this.scope)) { cx.notify(); return; }
    this.cancel(cx);
    // The person's own choice is not turned back to where the page was left.
    this.restored = true;
    store("scope", scope);
    this.turnTo(scope, cx);
  }
  /** Turns the page to a scope, from its top. */
  turnTo(scope, cx) {
    Object.assign(this, { scope, got: null, page: null, face: null, top: 0, left: null, here: null, atHunk: null, folded: {} });
    cx.notify();
    cx.spawn((cx) => this.read(cx));
  }

  /** Runs one thing that changes the repo, alone, then reads the repo again. */
  act(what, work, cx) {
    if (this.doing) return;
    this.doing = what;
    this.refused = null;
    cx.notify();
    cx.spawn(async (cx) => {
      try { await work(cx); } catch (error) { this.refused = told(error); }
      this.doing = null;
      cx.notify();
      await this.read(cx);
    });
  }
  stage(file, cx) { this.act("Staging", () => (file.staged && !file.unstaged ? this.repo.unstage([file]) : this.repo.stage([file])), cx); }
  stageAll(on, cx) { const files = this.files(); this.act("Staging", () => (on ? this.repo.stage(files) : this.repo.unstage(files)), cx); }
  discard(file, hunk, cx, e) {
    // The next change moves into the place of one that is gone, under the pointer, and a double click is on one.
    if (e?.click_count > 1) return;
    this.act("Discarding", async () => {
      const saved = await this.repo.takeOut(file, hunk ? [hunk] : file.hunks, `${home()}/.cache/herdr-ranch-discarded`);
      const name = seen(file.path);
      this.undos.push({ saved, text: hunk ? `Discarded a change in ${name}` : `Discarded ${file.fresh ? "" : "the changes in "}${name}` });
    }, cx);
  }
  putBack(cx) {
    const undo = this.undos.at(-1);
    if (!undo) return;
    this.act("Putting back", async () => { await this.repo.putBack(undo.saved); this.undos = this.undos.filter((one) => one !== undo); }, cx);
  }
  commit(cx) {
    const message = this.message.value().trim();
    const files = this.files();
    if (!message || !files.length || this.scope.kind !== "work") return;
    const all = !files.some((file) => file.staged);
    this.act("Committing", async () => {
      const id = await this.repo.commit(message, all);
      this.message.set_value("");
      this.jot();
      this.undos = [];
      // The box goes with the last change, and the keyboard with it, so the page has it from here on: at once where the
      // person is still in the box, else as they come back.
      if (this.typing === "message") this.hold();
      else if (this.last === "message") this.last = null;
      notify({ title: `Committed ${id}`, level: "success" });
    }, cx);
  }

  /** Reads more of a file, and puts it on the page as `change` makes it of the file and what was read, where the page
   *  still shows that change of it. */
  more(file, read, change, cx) {
    const { between } = this.got;
    cx.spawn(async (cx) => {
      try {
        const more = await read(between);
        const now = this.file(file.path);
        if (more === null || now?.sign !== file.sign) return;
        const next = change(now, more);
        this.got.files = this.files().map((one) => (one === now ? next : one));
        this.lay();
      } catch (error) { this.refused = told(error); }
      cx.notify();
    });
  }
  late(file, cx) {
    this.folded = { ...this.folded, [file.path]: false };
    this.more(file, (between) => this.repo.whole(file, between), (now, full) => standing(full, now), cx);
  }
  /** Shows more lines over a hunk, or under the last one. */
  grow({ file, i, kind }, cx) {
    this.more(file, (between) => this.repo.text(file, between), (now, text) => grown(now, i, text.replace(/\n$/, "").split("\n"), MORE, kind === "tail"), cx);
  }

  openFile(file, at, cx) {
    const tab = shownTab();
    const row = at ?? this.hunkRow();
    const line = row?.file.path === file.path ? row.hunk.now : file.hunks[0]?.now;
    // The tab bar opens it, as it opens a link from a terminal, and puts Neovim in this pane's place.
    globalThis[Symbol.for("ranch.open")] = JSON.stringify({ path: `${this.dir}/${file.path}`, line: Math.max(1, line ?? 1), column: null, tab, terminal: "", folder: this.dir });
    run("tabs-nvim.open");
    cx.notify();
  }

  // Comments

  pick_(row) { return { path: row.file.path, side: row.line.kind === "-" ? "-" : "+", anchor: row.line.kind === "-" ? row.line.old : row.line.now, i: row.i }; }
  pick(row, _e, cx) {
    const from = this.pick_(row);
    this.picked = { ...from, from: from.anchor, to: from.anchor };
    cx.notify();
  }
  /** Follows the pointer from the number it was pressed on to the line it is over, in the same hunk. */
  drag(e, cx) {
    if (this.thumb) return this.dragThumb(e, cx);
    if (!this.picked) return;
    if (e.pressed_button !== "left") return this.endPick(cx);
    const y = e.local_position.y / settings().zoom + this.top;
    const row = this.page.rows[rowAt(this.page, y)];
    const { picked } = this;
    if (row?.kind !== "line" || row.file.path !== picked.path || row.i !== picked.i) return;
    const n = picked.side === "-" ? (row.line.kind === "-" ? row.line.old : null) : row.line.now;
    if (n === null) return;
    const [from, to] = [Math.min(picked.anchor, n), Math.max(picked.anchor, n)];
    if (from !== picked.from || to !== picked.to) { Object.assign(picked, { from, to }); cx.notify(); }
  }
  endPick(cx) {
    const { picked } = this;
    if (!picked) return;
    this.picked = null;
    this.startWriting({ path: picked.path, side: picked.side, from: picked.from, to: picked.to }, cx);
  }
  sayHunk(row, cx) {
    const lines = row.hunk.lines.filter((one) => one.kind !== " ");
    const side = lines.some((one) => one.kind === "+") ? "+" : "-";
    const numbers = lines.filter((one) => one.kind === side).map((one) => (side === "-" ? one.old : one.now));
    this.startWriting({ path: row.file.path, side, from: numbers[0], to: numbers.at(-1) }, cx);
  }
  /** Opens the box on some lines, which it goes with from then on, by their code. */
  startWriting(place, cx, text = "") {
    this.writing = { ...place, code: codeAt(this.file(place.path), place.side, place.from, place.to) };
    this.box.set_value(text);
    this.jot();
    this.lay();
    this.left = null;
    this.showBox(cx);
    this.box.focus();
    cx.notify();
  }
  /** Brings all of the box into the view, under the head that is pinned there: as it opens, and as it is typed in. */
  showBox(cx) {
    const { write, tops } = this.page;
    if (write === null) return;
    const top = this.clamp(Math.min(Math.max(this.top, tops[write + 1] - this.room() + 12), tops[write] - HEIGHT.file));
    if (top === this.top) return;
    Object.assign(this, { top, left: null });
    cx.notify();
  }
  say(cx) {
    const text = this.box.value().trim();
    const { writing } = this;
    if (!writing || !text) return;
    if (!this.file(writing.path)) { this.refused = `${seen(writing.path)} is no longer on the page, so nothing can be said on it.`; cx.notify(); return; }
    const { id = Date.now().toString(36), ...place } = writing;
    this.writing = null;
    this.setComments((all) => [...all.filter((one) => one.id !== id), { lost: false, ...place, id, scope: this.scopeKey(), text, sent: false }]);
    this.jot();
    this.lay();
    this.hold();
    cx.notify();
  }
  unsay(one, cx) { this.setComments((all) => all.filter((other) => other.id !== one.id)); this.lay(); cx.notify(); }
  edit(one, cx) { this.startWriting({ id: one.id, path: one.path, side: one.side, from: one.from, to: one.to }, cx, one.text); }
  cancel(cx) {
    if (!this.writing) return;
    this.writing = null;
    this.jot();
    if (this.page) this.lay();
    this.hold();
    cx.notify();
  }

  unsent() { return this.mine().filter((one) => !one.sent && !one.lost); }
  agent() {
    const tab = shownTab();
    const here = agents().filter((one) => one.tab === tab);
    return here.find((one) => one.status !== "blocked") ?? here[0] ?? null;
  }
  scopeWords() {
    if (this.scope.kind === "commit") return `commit ${this.commit_()?.short ?? this.scope.id.slice(0, 8)}`;
    return this.scope.kind === "branch" ? `changes since ${this.base ? nameOf(this.base.name) : "the base"}` : "uncommitted changes";
  }
  send(cx) {
    const agent = this.agent();
    const comments = this.unsent();
    if (this.sending || !agent || !comments.length) return;
    this.sending = true;
    this.refused = null;
    cx.notify();
    cx.spawn(async (cx) => {
      try {
        // hc waits up to a minute for a draft the person has in the agent's box, and the page goes on meanwhile.
        const { code, stderr } = await exec("hc", ["send", agent.address, messageOf(comments, this.scopeWords())], { timeout: 90000 });
        if (code !== 0) throw new Error(stderr.trim() || "The agent did not take it.");
        // One that was changed meanwhile was not sent as it is now.
        this.setComments((all) => all.map((one) => (comments.some(({ id, text }) => id === one.id && text === one.text) ? { ...one, sent: true } : one)));
        if (this.page) this.lay();
      } catch (error) { this.refused = told(error); }
      this.sending = false;
      cx.notify();
    });
  }
  copy(cx) { cx.write_to_clipboard(messageOf(this.unsent(), this.scopeWords())); notify({ title: "Copied", level: "success" }); }

  // Keys

  /** Gives the page's own keys the keyboard. */
  hold() { this.last = null; this.handle.focus(); }

  /** The boxes that are on the page now. */
  boxes() {
    const isPast = this.isHistory();
    return [!isPast && this.page && this.page.write !== null && "box", !isPast && this.scope.kind === "work" && this.files().length && "message", this.open === "files" && "filter", this.open === "branches" && "branch"].filter(Boolean);
  }

  /** What on the page is to have the keyboard and does not, null where none is. */
  lacking() { return keyboardFor({ tab: this.tab, shown: shownTab(), focused: shownPane()?.focused === true, has: this.typing !== null || this.handle.is_focused(), last: this.last, boxes: this.boxes() }); }
  giveKeyboard(to) { if (to === "page") this.hold(); else this[to].focus(); }

  /** Takes the keyboard as the pane becomes the focused one and as its tab is shown again, to where it was. Herdr
   *  gives it to the pane a moment after it says so, so it is asked for until it is here. */
  async takeKeyboard(cx) {
    for (let i = 0; i < 150; i++) {
      await cx.sleep(20);
      const to = this.lacking();
      if (to === null) return;
      this.giveKeyboard(to);
    }
  }

  /** Takes the keyboard back once nothing is over the page any more. The palette, a menu or a dialog takes it, and as it
   *  goes Herdr neither gives it back to a page that a press opened nor tells the page. So the page asks Herdr what it
   *  shows, but only while it is without the keyboard. */
  async reclaim() {
    if (this.asking) return;
    this.asking = true;
    const status = await exec("herdr-app", ["status"], { timeout: 2000 }).catch(() => null);
    this.asking = false;
    const to = this.lacking();
    if (to === null || !isUncovered(status)) return;
    this.given = Date.now();
    this.giveKeyboard(to);
  }

  key(e, cx) {
    const { key, modifiers: { control, alt, platform, shift } } = e;
    if (alt || platform) return;
    // A key typed into a box comes by here on its way, before the box has it.
    if (this.typing) {
      if (key === "escape") this.leaveBox(cx);
      return;
    }
    if (this.open === "scope") return this.keyInList(key, cx);
    if (this.isHistory()) return;
    const half = this.room() / 2;
    const file = this.current();
    const hunk = () => this.hunkRow();
    const keys = control
      ? { d: () => this.move(this.top + half, cx), u: () => this.move(this.top - half, cx) }
      : {
        j: () => (shift ? this.step(1, cx) : this.move(this.top + 60, cx)), k: () => (shift ? this.step(-1, cx) : this.move(this.top - 60, cx)),
        down: () => this.move(this.top + 60, cx), up: () => this.move(this.top - 60, cx),
        space: () => this.move(this.top + (shift ? -1 : 1) * (this.room() - 80), cx),
        pagedown: () => this.move(this.top + this.room() - 80, cx), pageup: () => this.move(this.top - this.room() + 80, cx),
        g: () => this.move(shift ? Infinity : 0, cx), home: () => this.move(0, cx), end: () => this.move(Infinity, cx),
        "]": () => this.step(1, cx), "[": () => this.step(-1, cx), right: () => this.step(1, cx), left: () => this.step(-1, cx),
        n: () => this.stepHunk(shift ? -1 : 1, cx), p: () => this.stepHunk(-1, cx),
        v: () => this.viewAndNext(cx), x: () => file && this.fold(file, cx), enter: () => file && this.fold(file, cx),
        e: () => file && file.status !== "D" && this.openFile(file, null, cx),
        s: () => file && this.scope.kind === "work" && this.stage(file, cx),
        c: () => { const row = hunk(); if (row) this.sayHunk(row, cx); },
        f: () => this.showFiles(cx), "/": () => this.showFiles(cx),
        escape: () => this.shut(cx),
      };
    const press = Object.hasOwn(keys, key) ? keys[key] : null;
    if (!press || !this.page) return;
    cx.stop_propagation();
    press();
  }

  keyInList(key, cx) {
    const step = (by) => this.light(stepScope(scopesOf(this.base, this.commits), this.lit, by), cx);
    const keys = { up: () => step(-1), down: () => step(1), enter: () => this.setScope(this.lit, cx), escape: () => this.shut(cx) };
    if (!Object.hasOwn(keys, key)) return;
    cx.stop_propagation();
    keys[key]();
  }

  /** Escape in a box: the list of files closes, a comment with nothing in it goes, and the page has the keys again. */
  leaveBox(cx) {
    cx.stop_propagation();
    if (this.open) this.open = null;
    else if (this.writing && !this.box.value().trim()) this.cancel(cx);
    this.hold();
    cx.notify();
  }

  showFiles(cx) {
    this.open = this.open === "files" ? null : "files";
    this.filter.set_value("");
    if (this.open) this.filter.focus();
    cx.notify();
  }
  showScopes(cx) {
    this.open = this.open === "scope" ? null : "scope";
    this.hold();
    this.light(this.scope, cx);
  }
  light(scope, cx) {
    this.lit = scope;
    this.list.scroll_to_item(Math.max(0, this.commits.findIndex((one) => one.id === scope.id)));
    cx.notify();
  }
  shut(cx) { if (this.open) { this.open = null; cx.notify(); } }
  /** A press outside of an open list closes it, and is told before the button under the pointer is. One on the button of
   *  a list takes that back, for its click to close the list or to open the other. */
  pressOut({ position }, cx) { this.out = { list: this.open, ...position }; this.shut(cx); }
  pressOpener({ position: { x, y } }, cx) {
    cx.stop_propagation();
    if (this.out?.x === x && this.out.y === y) this.open = this.out.list;
    this.out = null;
  }
  found() {
    const words = this.filter.value().toLowerCase().split(/\s+/).filter(Boolean);
    return this.files().filter((file) => words.every((word) => file.path.toLowerCase().includes(word)));
  }

  // The bar at the right: where the view is in the page

  thumbOf() {
    const room = this.room();
    const total = Math.max(room, this.page.total);
    const height = Math.max(28, (room / total) * room);
    return { height, top: total > room ? (this.top / (total - room)) * (room - height) : 0, needed: total > room };
  }
  dragThumb(e, cx) {
    if (e.pressed_button !== "left") { this.thumb = null; cx.notify(); return; }
    const { height } = this.thumbOf();
    const y = e.local_position.y / settings().zoom - this.thumb.into;
    this.move((y / Math.max(1, this.room() - height)) * (this.page.total - this.room()), cx);
  }

  // Drawing

  /** One row at its place in the view. */
  row(ink, font, i, t) {
    const row = this.page.rows[i];
    const { size, wide, gutter, width, high } = this.look;
    const { acts } = this;
    const own = this.scope.kind === "work";
    const look = { row, size, high, wide, gutter, font, own, acts };
    const drawn = () => {
      if (row.kind === "top") return overview(ink, { ...overviewOf(this.files(), this.got.dropped), scope: this.scope, base: this.base, commit: this.commit_(), commits: this.commits, words: this.scopeWords(), now: Date.now() / 1000, go: (path, cx) => this.go({ path }, cx), pickCommit: (id, cx) => this.setScope({ kind: "commit", id }, cx) });
      if (row.kind === "file") return fileHead(ink, { file: row.file, folded: isFolded(row.file, { folded: this.folded, viewed: this.marks() }), view: viewOfFile(row.file, this.marks()), own, pinned: false, narrow: this.isNarrow(), acts });
      if (row.kind === "gap") return gap(ink, { ...look, here: this.atHunk === row.key });
      if (row.kind === "tail") return tail(ink, look);
      if (row.kind === "note") return note(ink, look);
      if (row.kind === "comment") return comment(ink, look);
      if (row.kind === "write") return write(ink, { ...look, box: Textarea.new(this.box), place: this.writing, editing: Boolean(this.writing?.id) });
      if (row.kind === "end") return isFolded(row.file, { folded: this.folded, viewed: this.marks() }) ? null : div().w_full().h(HEIGHT.end - HEIGHT.space).rounded_b(7).bg(ink.surface).border_l(1).border_r(1).border_b(1).border_color(ink.border);
      const { picked, writing } = this;
      const range = picked ?? (writing?.lost ? null : writing);
      const n = range && range.path === row.file.path ? (range.side === "-" ? (row.line.kind === "-" ? row.line.old : null) : row.line.now) : null;
      return line(ink, { ...look, picked: n !== null && n >= range.from && n <= range.to });
    };
    const el = drawn();
    return el && div().absolute().left(LEFT).top(t).w(width).h(row.h).child(el);
  }

  body(ink) {
    const { rows, tops, heads, write } = this.page;
    const out = [];
    const first = rowAt(this.page, this.top);
    let end = first;
    while (end < rows.length && tops[end] < this.top + this.room()) end++;
    this.behind = !readColors(rows.slice(first, end));
    const font = settings().font_family ?? "monospace";
    for (let i = first; i < end; i++) {
      const el = this.row(ink, font, i, tops[i] - this.top);
      if (el) out.push(el);
    }
    // The box is drawn also where it is out of sight, as one that is not drawn loses the keyboard.
    if (write !== null && (write < first || write >= end)) out.push(this.row(ink, font, write, tops[write] - this.top));
    // The head of the file the view is in stays at the top, until the next file's pushes it out.
    const at = heads.findLast((head) => tops[head] < this.top);
    if (at !== undefined) {
      const { file } = rows[at];
      const next = heads[heads.indexOf(at) + 1];
      const under = (next === undefined ? this.page.total : tops[next]) - HEIGHT.end - this.top;
      if (under > 0) out.push(div().absolute().left(0).top(Math.min(0, under - HEIGHT.file)).w(this.size.width - RIGHT + 2).h(HEIGHT.file).pl(LEFT).pr(2).bg(ink.background).child(
        fileHead(ink, { file, folded: isFolded(file, { folded: this.folded, viewed: this.marks() }), view: viewOfFile(file, this.marks()), own: this.scope.kind === "work", pinned: true, narrow: this.isNarrow(), acts: this.acts })));
    }
    const thumb = this.thumbOf();
    if (thumb.needed) out.push(div().id("thumb").absolute().right(3).top(thumb.top).w(8).h(thumb.height).rounded(4).bg(this.thumb ? ink.muted : `${ink.muted}66`).hover((s) => s.bg(ink.muted))
      .on_mouse_down("left", (e, cx) => { cx.stop_propagation(); this.thumb = { into: (e.local_position?.y ?? 0) / settings().zoom }; cx.notify(); }));
    return out;
  }

  scopeLabel() {
    if (this.scope.kind === "commit") { const one = this.commit_(); return one ? `${one.short}  ${one.subject}` : this.scope.id.slice(0, 8); }
    if (this.scope.kind === "branch") return this.base ? `Since ${nameOf(this.base.name)}` : "Branch";
    return "Uncommitted";
  }

  header(ink, isPast) {
    const { status, past } = this;
    const tight = this.whole.width < 420;
    const repo = this.dir.slice(this.dir.lastIndexOf("/") + 1);
    const tab = (view, label) => button(ink, `tab-${view}`, { label, on: isPast === (view === "history"), quiet: true }, (cx) => this.show(view, cx));
    const first = h_flex().h(36).flex_none().px(10).gap(6).items_center()
      .child(tab("changes", "Changes")).child(tab("history", "History"))
      .when(status !== null, (el) => el.child(button(ink, "branch", { icon: `${ICONS}/git-branch.svg`, label: status.branch === null ? "no branch" : nameOf(status.branch), room: 200, more: true, on: this.open === "branches", tip: "Go to another branch, or make one", down: this.acts.pressOpener }, (cx) => this.showBranches(cx)).flex_shrink(1).min_w(0).overflow_hidden()))
      .child(tight ? div().flex_1() : whereItFits(div().px(2).text_size(11.5).text_color(ink.dim).child(repo)))
      .when(Boolean(this.doing) && this.going !== "Pulling", (el) => el.child(div().flex_none().text_size(11.5).text_color(ink.muted).child(`${this.doing}…`)))
      .when(past !== null, (el) => el.children(remoteKeys(ink, { push: pushOf(past, status), behind: status.behind, upstream: status.upstream, going: this.going, tight, acts: this.acts })));
    const bars = v_flex().flex_none().bg(ink.surface).border_b(1).border_color(ink.border).child(first);
    return isPast ? bars : bars.child(this.second(ink, tight));
  }

  second(ink, tight) {
    const files = this.files();
    const marks = this.marks();
    const seen = files.filter((file) => viewOfFile(file, marks) === "viewed").length;
    const bar = h_flex().h(30).flex_none().px(10).pb(6).gap(tight ? 5 : 8).items_center()
      .child(button(ink, "scope", { icon: `${ICONS}/git-compare.svg`, label: this.scopeLabel(), room: Math.max(90, this.whole.width * 0.3), on: this.open === "scope", tip: "What to look at: what is not committed, the branch, or one commit", down: this.acts.pressOpener }, (cx) => this.showScopes(cx)));
    if (!files.length) return bar;
    return bar.child(button(ink, "files", { icon: `${ICONS}/search.svg`, label: plural(files.length, "file"), on: this.open === "files", tip: "Go to a file  /", down: this.acts.pressOpener }, (cx) => this.showFiles(cx)))
      .child(tight ? div().flex_1() : strip(ink, { files, viewed: (file) => viewOfFile(file, marks), here: this.current(), acts: this.acts }))
      .child(h_flex().id("seen").flex_none().h(22).px(6).gap(6).items_center().rounded(5).cursor_pointer().text_size(11.5).text_color(seen === files.length ? ink.come : ink.muted)
        .hover((s) => s.bg(ink.hover)).tooltip("Go to the next file that is not viewed. v marks one and goes on.").on_mouse_down("left", stop).on_click((_e, cx) => this.nextLeft(cx))
        .when(seen === files.length, (el) => el.child(svg(`${ICONS}/circle-check.svg`).size(12)))
        .child(`${seen}/${files.length}${tight ? "" : " viewed"}`))
      .when(this.scope.kind === "work", (el) => el.child(files.every((file) => file.staged && !file.unstaged)
        ? button(ink, "unstage-all", { label: "Unstage all", quiet: true }, (cx) => this.stageAll(false, cx))
        : button(ink, "stage-all", { label: "Stage all", quiet: true }, (cx) => this.stageAll(true, cx))))
      .child(button(ink, "fold-all", { icon: "unfold", quiet: true, tip: "Fold or open every file" }, (cx) => this.foldAll(cx)));
  }

  footer(ink, isPast) {
    const bars = [];
    const bar = () => h_flex().h(38).flex_none().px(10).gap(8).items_center().bg(ink.surface).border_t(1).border_color(ink.border).text_size(12).text_color(ink.muted);
    const undo = this.scope.kind === "work" ? this.undos.at(-1) : undefined;
    const trouble = this.refused ?? (this.isNoRepo() ? null : this.trouble);
    if (trouble) bars.push(bar().child(div().flex_1().min_w(0).truncate().text_color(ink.gone).id("trouble").tooltip(trouble).child(trouble.split(/\s*\n\s*/).join("  ")))
      .child(button(ink, "trouble-x", { icon: `${ICONS}/x.svg`, quiet: true }, (cx) => { this.refused = null; this.trouble = null; cx.notify(); })));
    if (isPast) return v_flex().flex_none().children(bars);
    if (undo) bars.push(bar().child(div().flex_1().min_w(0).truncate().child(undo.text)).child(button(ink, "undo", { icon: "undo", label: "Undo", on: true }, (cx) => this.putBack(cx))).child(button(ink, "undo-x", { icon: `${ICONS}/x.svg`, quiet: true }, (cx) => { this.undos = []; cx.notify(); })));
    const unsent = this.unsent().length;
    if (unsent) {
      const agent = this.agent();
      bars.push(bar().child(svg("mods/changes-review/comment.svg").size(13).flex_none()).child(div().flex_1().min_w(0).truncate().child(`${plural(unsent, "comment")} not sent yet`))
        .child(button(ink, "copy", { label: "Copy", quiet: true, tip: "Copy the comments as one message" }, (cx) => this.copy(cx)))
        .child(agent
          ? button({ ...ink, raised: ink.solid, hover: ink.solid }, "send", { icon: "send", label: this.sending ? "Sending…" : `Send to ${agent.program?.name ?? "the agent"}`, tone: ink.solid_foreground, tip: "Goes in as one message, and starts the agent" }, (cx) => this.send(cx))
          : div().flex_none().text_color(ink.dim).child("No agent in this tab")));
    }
    const files = this.files();
    if (this.scope.kind === "work" && files.length) {
      const staged = files.filter((file) => file.staged).length;
      const ready = this.message.value().trim() !== "";
      bars.push(bar().child(div().flex_1().min_w(0).h(26).px(8).flex().items_center().rounded(6).bg(ink.background).border_1().border_color(ink.border).text_color(ink.foreground).child(Input.new(this.message)))
        .child(button(ready ? { ...ink, raised: ink.solid, hover: ink.solid } : ink, "commit", { icon: `${ICONS}/check.svg`, label: commitWords(files, this.got.dropped), tone: ready ? ink.solid_foreground : ink.dim, tip: staged ? "Commits what is staged" : "Nothing is staged, so every change goes in" }, (cx) => this.commit(cx))));
    }
    return v_flex().flex_none().children(bars);
  }

  empty(ink) {
    if (!this.dir) return said(ink, "No folder", "Open this pane from the Changes button.");
    if (!this.got) return this.trouble ? said(ink, this.isNoRepo() ? "Not a git repository" : "Git could not read this folder", this.dir) : said(ink, "Reading…", "");
    const { commits, got: { dropped } } = this;
    return v_flex().size_full().items_center().justify_center().gap(6)
      .when(!dropped, (el) => el.child(svg(`${ICONS}/circle-check.svg`).size(22).text_color(ink.come)))
      .child(div().text_size(14).text_color(ink.muted).child(emptyWords(this.scope.kind, dropped)))
      // With no file on the page, what is left out is a repo inside this one: any other new file would be on it.
      .when(dropped > 0, (el) => el.child(div().text_size(12).text_color(ink.dim).child("A repo inside this one is not looked into.")))
      .when(this.scope.kind === "work" && this.base?.commits > 0, (el) => el.child(button(ink, "to-branch", { label: `Look at ${plural(this.base.commits, "commit")} since ${nameOf(this.base.name)}` }, (cx) => this.setScope({ kind: "branch" }, cx))))
      .when(commits.length > 0, (el) => el.child(button(ink, "to-last", { label: `Last commit: ${commits[0].subject.slice(0, 50)}`, quiet: true }, (cx) => this.setScope({ kind: "commit", id: commits[0].id }, cx))));
  }

  graph(ink) {
    const { rows, width } = this.log;
    if (!this.got) return this.empty(ink);
    if (!rows.length) return said(ink, "Reading…", "");
    return history(ink, { rows, list: this.rowsList, acts: this.acts, width, lit: this.scopeKey(), roomy: this.whole.width >= 640, work: this.uncommitted ? plural(this.uncommitted, "file") : "none", now: Date.now() / 1000, font: settings().font_family ?? "monospace" }).w_full().h(this.whole.height);
  }

  render(cx) {
    const ink = inks(theme());
    this.tab = shownTab();
    const isPast = this.isHistory();
    if (this.stale) { this.stale = false; cx.spawn((cx) => this.read(cx)); }
    if (isPast && this.got && !this.log.rows.length && !this.reading && !this.trouble) cx.spawn((cx) => this.read(cx));
    if (!this.restored && this.got && this.isOnly()) cx.spawn(async (cx) => { await cx.sleep(0); this.restore(cx); cx.notify(); });
    // Herdr tells a mod of the keyboard only as pane.go moves it here, and not for a press of the Changes button.
    const focused = shownPane()?.focused === true;
    if (focused && !this.focused) cx.spawn((cx) => this.takeKeyboard(cx));
    this.focused = focused;
    const zoom = settings().zoom;
    const size = this.size_();
    if (this.page && (size !== this.look.size || this.look.viewed !== this.viewed() || this.look.comments !== this.comments())) this.lay();
    const files = this.files();
    const marks = this.marks();
    // Colors that a frame has no time to read are read by the next ones.
    this.behind = false;
    const body = isPast ? [] : [...(files.length ? [] : [this.empty(ink)]), ...(this.page && (files.length || this.writing) ? this.body(ink) : [])];
    if (this.behind) cx.spawn(async (cx) => { await cx.sleep(0); cx.notify(); });
    const rooms = v_flex().id("rooms").flex_1().min_h(0).relative().overflow_hidden()
      .on_size_change(({ width, height }, cx) => {
        const next = { width: width / zoom, height: height / zoom };
        if (next.width === this.whole.width && next.height === this.whole.height) return;
        this.whole = next;
        cx.notify();
      })
      .child(div().absolute().left(0).top(-100).id("letters").whitespace_nowrap().font_family(settings().font_family ?? "monospace").text_size(size)
        .on_size_change(({ width }, cx) => { cx.spawn((cx) => this.takeKeyboard(cx)); const letter = width / zoom / 100; if (letter > 0 && letter !== this.letter) { this.letter = letter; if (this.got) this.lay(); cx.notify(); } })
        .child("0".repeat(100)));
    return v_flex().size_full().relative().bg(ink.background).text_color(ink.foreground).track_focus(this.handle)
      .on_key_down((e, cx) => this.key(e, cx))
      .when(Boolean(this.dir) && !this.isNoRepo(), (el) => el.child(this.header(ink, isPast)))
      .child(isPast ? rooms.child(this.graph(ink)) : rooms.child(div().id("body").flex_1().min_h(0).min_w(0).relative().overflow_hidden()
        .on_mouse_down("left", (_e, cx) => { this.hold(); this.shut(cx); })
        .on_mouse_up("left", (_e, cx) => { if (this.thumb) { this.thumb = null; cx.notify(); } this.endPick(cx); })
        .on_window_mouse_move((e, cx) => this.drag(e, cx))
        .on_scroll_wheel((e, cx) => { if (this.page && !this.open) { this.atHunk = null; this.move(this.top - e.delta.y, cx); } })
        .on_size_change(({ width, height }, cx) => {
          const next = { width: width / zoom, height: height / zoom };
          if (next.width === this.size.width && next.height === this.size.height) return;
          this.size = next;
          if (this.got) this.lay();
          cx.notify();
        })
        .children(body)))
      .child(this.footer(ink, isPast))
      .when(this.open === "files", (el) => el.child(div().absolute().left(0).top(62).child(fileList(ink, { files: this.found(), viewed: (file) => viewOfFile(file, marks), here: this.current(), filter: div().flex_1().text_size(12.5).child(Input.new(this.filter)), acts: this.acts, width: this.whole.width, height: this.whole.height }))))
      .when(this.open === "scope", (el) => el.child(div().absolute().left(0).top(32).child(menu(ink, { lit: this.lit, list: this.list, base: this.base, commits: this.commits, now: Date.now() / 1000, width: this.whole.width, height: this.whole.height, pick: (scope, cx) => this.setScope(scope, cx), close: this.acts.pressOut }))))
      .when(this.open === "branches", (el) => {
        const text = this.branch.value().trim();
        const { heads, far } = branchesBy(this.past, text);
        const isNew = isBranchName(text) && !this.past.heads.some(({ name }) => name === text);
        return el.child(branchList(ink, { heads, far, current: this.status.branch, name: isNew ? text : null, filter: { text, box: div().flex_1().text_size(12.5).child(Input.new(this.branch)) }, width: this.whole.width, height: this.whole.height, now: Date.now() / 1000, acts: this.acts }));
      });
  }
}
