// Workspace spaces as cards of two lines: what the space is about and its most urgent state,
// then the repo its first terminal is in now, its branch, uncommitted changes and
// ahead/behind beside its agents' fullest context.
// Worktrees sit under their checkout and spaces outside any repo come last, grouped by
// machine when more than one is known. A repo's card folds its worktree cards away by its
// chevron, and then speaks for them; showing one of their spaces opens the group again. A
// repo with checkouts no space is in says how many (+N): click that to open one. The card
// under the pointer offers a new worktree with Claude Code in it (+). Click to switch,
// right-click for its menu, drag to reorder.

import { View, div, svg } from "gpui-kit";
import { v_flex, h_flex, ScrollHandle } from "gpui-base";
import { spaces, machines, panes, agents, terminals, run, openOverlay, exec, hc, theme, shared, setShared, watchFolder, window, layout, home, readTextFile, knownAgents, checking } from "herdr";
import { afterLook, cardLineTwo, cardState, cardTitle, cardTooltip, checkout, dirtyAfter, drawnCards, dropPlace, foldsAfter, gitInfo, givesUpPointer, menuAskDue, overlayShown, plannedMoves, releaseClicks, rolledUp, scrolledUnder, standing, unopened, visualOrder, worktreeAgent } from "./model.js";
import { Looks } from "./looks.js";
import { bandColor, describe, feedPath, parseFeed } from "./context.js";

function find(node, id) {
  if (node?.id === id) return node;
  for (const child of node?.children ?? []) {
    const found = find(child, id);
    if (found) return found;
  }
  return null;
}

// The sidebar's rail goes by its width, not a flag: dragging its edge narrows it too.
const narrow = () => (find(layout(), "sidebar")?.size?.px ?? Infinity) < 160;

// Where a space is now: its first terminal's live folder, else where it was made.
// `ps`: panes(), read once by the caller (each read copies every pane).
function place(s, ps) {
  const tabs = new Set((s.tabs ?? []).map((c) => c.id));
  return ps.find((p) => tabs.has(p.tab) && p.cwd)?.cwd || s.folder;
}
const RAIL_CELL = 32;
const RAIL_MARK = 8;
// Every card is this tall, whatever it holds and however wide it is: two lines of a height
// of their own, on which nothing wraps.
const CARD = 44;
const LINE_ONE = 18;
const LINE_TWO = 16;
// Line 2 gives way in an order as the sidebar narrows: the branch first, down to its glyph
// and an ellipsis, and only then the directory, down to an ellipsis. Flex knows shares, not
// an order, so the branch's share is YIELD times the directory's: what the directory gives
// meanwhile is too small a part of a pixel to cut its name, which is whole until the branch
// is at its LEAST.
const YIELD = 10000;
const LEAST = 12;
const railCell = (el) => h_flex().flex_none().justify_center().child(el);
const where = (s, ps) => JSON.stringify([s.machine ?? null, place(s, ps)]);
// Changes made outside Herdr (an editor's save, a commit in another app): looked
// for this often, in repos the list shows, while the window is in front.
const FALLBACK = 60000;
// Places looked at together (two git runs each at a time). All at once, a few hundred
// spaces run out of the app's open files (256 when started from the Dock on macOS) or
// past a machine core's 16 running execs, and those spaces wait for FALLBACK.
const AT_ONCE = 5;
// The dirty marks are read apart from the refs, fewer at a time and each for no longer than
// DIRTY_LIMIT: it is the one read that scans a whole worktree, and no place's repo, branch
// or nesting waits for it. With the refs that is 12 runs at most, under a core's 16.
const DIRTY_AT_ONCE = 2;
const DIRTY_LIMIT = 10000;
// A repo's checkout list is read with its refs, for no longer than LIST_LIMIT: it looks for
// each worktree's folder, and one on a drive that does not answer would hold the place's
// repo, branch and nesting back with it. The `+N` it feeds can wait for the next look.
const LIST_LIMIT = 5000;
// How long a card's + waits to hear how its agent is started before it goes by what it
// learned: the answer can come from a login shell, and a dialog that opens seconds after
// its click opens over something else.
const ASK_LIMIT = 1500;
// How long the app has to say whether the space menu is open (see `menuGone`): it answers
// in milliseconds, and no card has a tooltip while the answer is awaited.
const STATUS_LIMIT = 2000;

// Git as this mod asks it: never in a bare repo it was not pointed at. A folder laid out as
// one can sit inside any clone, and reading its status would run the programs its own
// config names (filters). A worktree of a bare repo is found through its .git file and
// still answers; a place inside a bare repo is one git does not answer for, as before.
const git = (args, options) => exec("git", ["-c", "safe.bareRepository=explicit", ...args], options);

// Every run, finished: a place isn't done while one of its runs still holds a slot.
async function finished(...runs) {
  const done = await Promise.allSettled(runs);
  const failed = done.find((d) => d.status === "rejected");
  if (failed) throw failed.reason;
  return done.map((d) => d.value);
}

// The dot a card says Done with, and the rail's mark for a space that needs you.
const dot = (color) => div().size(7).flex_none().rounded(4).bg(color);

// A space speaks up only when something in it needs you: in the rail, a `dot` then, and a
// point otherwise.
function railMark(t, status) {
  return status === "blocked" || status === "done" ? dot(tone(t, status)) : div().text_color(tone(t, status)).child("·");
}

export function tone(t, status) {
  return t[status] ?? t.unknown;
}

export default class Spaces extends View {
  init(_props, cx) {
    // where() -> what the place knows of its git (model.js `afterLook`): its repo's info
    // { name, branch (null: detached), ahead, behind, dirty, repo, linked, top, checkouts
    // (null: unknown) }, null: git says no repo, false: git never answered. Absent: not
    // looked at yet.
    this.git = {};
    this.checked = {}; // where() -> when it was last looked at
    this.unsure = new Set(); // where()s whose last look could not ask git (a machine away): asked again
    this.refs = new Looks(AT_ONCE, (key, cx) => this.check(key, cx));
    this.marks = new Looks(DIRTY_AT_ONCE, (key) => this.checkDirty(key));
    this.busy = {}; // pane -> an agent working or a program in front of its shell
    this.ready = {}; // machine -> its layout was readable at the last look
    this.at = {}; // space -> its where() at the last look
    this.watching = new Map(); // local repos' pending folder watches
    // Spaces made while this runs wait (at most a moment) for their git, so a
    // worktree appears under its repo instead of jumping there.
    this.shown = new Set(spaces().map((s) => s.id));
    this.born = {};
    this.pressed = null;
    this.held = false; // a move has reported the left button held since the press
    this.over = null;
    this.hovered = null; // the space whose card the pointer is on
    this.atMove = null; // the list's offset when a card last heard the pointer (model.js `scrolledUnder`)
    this.controlPressed = null; // the control on a card the left button went down on, its box and its click (see `control`)
    this.front = true; // the window was in front at the last look (see `checkNew`)
    this.scroll = ScrollHandle.new(); // the list's position: the active space is brought into view through it
    this.activeAt = -1; // the active space's place among the list's children (headers and rows), -1 when not drawn
    this.machines = [];
    try {
      this.reconnecting = JSON.parse(localStorage.getItem("machines.reconnecting") ?? "{}");
      if (!this.reconnecting || typeof this.reconnecting !== "object" || Array.isArray(this.reconnecting)) this.reconnecting = {};
      for (const state of Object.values(this.reconnecting)) state.busy = false;
    } catch { this.reconnecting = {}; }
    try { this.folded = new Set(JSON.parse(localStorage.getItem("machines.folded") ?? "[]")); } catch { this.folded = new Set(); }
    // The repos whose worktree cards are folded into their repo's card, by model.js `groupKey`:
    // kept for a repo with no open space too, so its group comes back as it was left.
    try {
      const kept = JSON.parse(localStorage.getItem("groups.folded") ?? "[]");
      this.groupsFolded = new Set(Array.isArray(kept) ? kept.filter((key) => typeof key === "string") : []);
    } catch { this.groupsFolded = new Set(); }
    // The shown space model.js `reveal` last decided for. The one shown as the mod starts
    // counts, so a reload or a restart unfolds nothing.
    this.lastShown = spaces().find((s) => s.active)?.id;
    this.rows = []; // the rows the last drawing decided the reveal on (model.js `visualOrder`)
    this.refreshMachines(cx);
    cx.timer.every(15000, cx => this.refreshMachines(cx));
    // Refresh only when the refs could have changed (see `due`).
    cx.timer.every(250, (cx) => this.checkNew(cx));
    // The cards' ages and elapsed times count in minutes: redrawn when one reads differently.
    cx.timer.every(30000, (cx) => { if (this.times() !== this.drawnTimes) cx.notify(); });
    // Each Claude Code agent's context reading, by address.
    this.context = new Map();
    cx.timer.every(5000, (cx) => this.readContext(cx));
    this.readContext(cx);
    this.menuNames = null; // the names the + menu gives its tabs, once learned (see `learnAgents`)
    this.starts = null; // the agent a card's + starts in a new worktree, learned with them
    this.agentsAsked = 0;
    this.asking = false; // a + was clicked and its dialog is not open yet
    this.menuOpen = null; // the space menu opened from a card, until the app says it is gone (see `menu`)
    this.menuHeard = false; // a card heard the pointer while the menu is thought open, since the last ask began
    this.menuAsked = false; // the app is being asked whether it is
    this.menuAskedAt = -Infinity; // when the last ask began
  }

  // The times the cards show now, as one string. The rail shows none.
  times() {
    const now = Date.now();
    return narrow() ? "" : spaces().map((w) => cardState({ space: w, now }).text ?? "").join("|");
  }

  // Rereads the feed of every Claude Code agent; redraws only when a reading changed.
  // One read at a time: a slow one is not overtaken by the next, whose older answer
  // would then land last.
  readContext(cx) {
    if (this.readingContext) return;
    const claude = agents().filter((a) => a.app === "claude-code");
    if (!claude.length && !this.context.size) return;
    const started = new Map(terminals().map((k) => [k.address, k.created_ms]));
    this.readingContext = true;
    cx.spawn(async (cx) => {
      try {
        const readings = await Promise.all(claude.map(async (a) => {
          const path = feedPath(home(), a.address);
          const text = path ? await readTextFile(path).catch(() => null) : null;
          return [a.address, parseFeed(text, started.get(a.address), Date.now())];
        }));
        const next = new Map(readings.filter(([, reading]) => reading));
        if (JSON.stringify([...next]) === JSON.stringify([...this.context])) return;
        this.context = next;
        cx.notify();
      } finally {
        this.readingContext = false;
      }
    });
  }

  // What the app's table of agents says, from one answer. The names the + menu gives the
  // tabs it makes: it names a new agent's tab after its program, so a tab named so was
  // typed by nobody (model.js `cardTitle`). And how Claude Code is started, for a card's +.
  // Asked until answered, and while it names nobody for the + to start, as often as
  // FALLBACK: the answer comes from a login shell.
  learnAgents(now, cx) {
    this.agentsAsked = now;
    if (checking()) return;
    cx.spawn(async (cx) => {
      try {
        await this.askAgents();
        cx.notify();
      } catch {}
    });
  }

  // Asks the table and keeps what it says. Gives the agent a card's + starts.
  async askAgents() {
    const known = await knownAgents();
    this.menuNames = new Set(known.map((a) => a.name));
    this.starts = worktreeAgent(known);
    return this.starts;
  }

  checkNew(cx) {
    const now = Date.now();
    const sp = spaces();
    for (const s of sp) if (!this.shown.has(s.id)) this.born[s.id] ??= now;
    if ((!this.menuNames || !this.starts) && now - this.agentsAsked > FALLBACK) this.learnAgents(now, cx);
    // A window left with the pointer on a card hears of no exit: the card would offer its +
    // for as long as the window is behind another.
    const front = Boolean(window()?.active);
    if (this.front && !front && this.hovered !== null) {
      this.hovered = null;
      cx.notify();
    }
    this.front = front;
    // Nor does a card hear of the list scrolled under a pointer that rests, to the shown card or
    // by the wheel (model.js `scrolledUnder`).
    if (scrolledUnder({ hovered: this.hovered, offset: this.scroll.offset().y, atMove: this.atMove })) {
      this.hovered = null;
      cx.notify();
    }
    // A move heard while an ask was out, or too soon after the last, is asked about here.
    if (this.menuOpen !== null) this.menuGone(cx);
    const due = this.due(now, sp, panes());
    if (due.size) this.refs.ask(due, cx);
    if (sp.some((s) => !this.shown.has(s.id)) || this.orderingDue(now)) cx.notify();
  }

  // Places whose git could have changed: new ones (a new space, a cd), where a
  // command or an agent's turn just ended (a checkout, a commit, edits), those on
  // a machine that is back, and repos in view whose fallback is due.
  due(now, sp, ps) {
    // Moved there: what it knew of that place may be old.
    const at = {};
    for (const s of sp) at[s.id] = where(s, ps);
    const keys = new Set(Object.values(at).filter((k) => JSON.parse(k)[1]));
    for (const k of Object.keys(this.git)) if (!keys.has(k)) {
      delete this.git[k];
      delete this.checked[k];
      this.unsure.delete(k);
    }
    const repos = new Set(Object.values(this.git).filter(Boolean).map((g) => g.repo));
    for (const [repo, pending] of this.watching) if (!repos.has(JSON.stringify([null, repo]))) {
      this.watching.delete(repo);
      pending.cancel();
    }
    // Not looked at yet. A look that is still running counts as begun: it is not asked for twice.
    const due = new Set([...keys].filter((k) => !(k in this.checked)));
    for (const [id, k] of Object.entries(at)) if (this.at[id] && this.at[id] !== k && keys.has(k)) due.add(k);
    this.at = at;
    const spaceOf = {};
    for (const s of sp) for (const t of s.tabs ?? []) spaceOf[t.id] = s;
    const busy = {};
    for (const p of ps) {
      if (!p.terminal || !spaceOf[p.tab]) continue;
      busy[p.pane] = p.status === "working" || !(p.program?.shell || p.program?.agent);
      if (this.busy[p.pane] && !busy[p.pane]) this.sameRepo(at[spaceOf[p.tab].id], keys).forEach((k) => due.add(k));
    }
    this.busy = busy;
    for (const m of machines()) {
      const ready = m.layout === "ready";
      if (ready && this.ready[m.name] === false) for (const k of keys) if (JSON.parse(k)[0] === m.name) due.add(k);
      this.ready[m.name] = ready;
    }
    if (window().active) {
      for (const k of keys) {
        const asks = this.git[k] || this.unsure.has(k);
        if (asks && !this.folded.has(JSON.parse(k)[0]) && now - (this.checked[k] ?? 0) > FALLBACK) due.add(k);
      }
    }
    return due;
  }

  // `key` and the other places in its repo (a commit there moves their ahead/behind).
  sameRepo(key, keys) {
    const repo = this.git[key]?.repo;
    return [key, ...(repo ? [...keys].filter((k) => this.git[k]?.repo === repo) : [])];
  }

  // Redraws only when the machines read differently: this runs every 15s.
  refreshMachines(cx) {
    if (checking()) return;
    cx.spawn(async cx => {
      let now = this.machines;
      try { const r = await hc(["machine", "ls", "--json"]); if (r.code === 0) now = (JSON.parse(r.stdout).machines ?? []).filter((m) => !m.temporary); } catch {}
      if (JSON.stringify(now) === JSON.stringify(this.machines)) return;
      this.machines = now;
      cx.notify();
    });
  }

  rebuilt(machine) {
    return machine?.state === "unreachable" && /^a different core answers there \("[^"]+"\)$/.test(machine.why ?? "");
  }

  reconnect(machine, cx) {
    const name = machine.name;
    if (this.reconnecting[name]?.busy) return;
    const state = this.reconnecting[name] ??= { machine, removed: false };
    state.busy = true;
    state.error = null;
    localStorage.setItem("machines.reconnecting", JSON.stringify(this.reconnecting));
    cx.notify();
    cx.spawn(async cx => {
      try {
        const ask = async args => {
          const r = await hc([...args, "--json"]);
          if (r.code !== 0) {
            let error;
            try { error = JSON.parse(r.stdout || r.stderr).error?.message; } catch {}
            throw new Error(error || r.stderr || r.stdout || "Couldn't connect.");
          }
        };
        if (!state.removed) {
          await ask(["machine", "rm", name]);
          state.removed = true;
          localStorage.setItem("machines.reconnecting", JSON.stringify(this.reconnecting));
        }
        const args = ["machine", "add"];
        if (machine.via) args.push("--via", machine.target);
        else args.push(machine.target);
        args.push("--name", name);
        if (machine.session) args.push("--session", machine.session);
        if (machine.temporary) args.push("--temp");
        await ask(args);
        this.folded.delete(name);
        localStorage.setItem("machines.folded", JSON.stringify([...this.folded]));
        delete this.reconnecting[name];
      } catch (e) {
        state.error = String(e.message ?? e);
        state.busy = false;
      }
      localStorage.setItem("machines.reconnecting", JSON.stringify(this.reconnecting));
      this.refreshMachines(cx);
      cx.notify();
    });
  }

  // One place's git from its refs: its repo, branch, ahead/behind and the repo's checkouts.
  // Its dirty mark follows. Says whether the place now knows something else.
  async check(key, cx) {
    const [on, cwd] = JSON.parse(key);
    const before = JSON.stringify(this.git[key]);
    this.checked[key] = Date.now();
    let tree, found;
    try {
      // Ref-only reads avoid scanning the worktree or waking its index watch.
      // Two reads: a folder name may itself contain a newline.
      tree = checkout(...await finished(
        git(["rev-parse", "--path-format=absolute", "--show-toplevel"], { cwd, on }),
        git(["rev-parse", "--path-format=absolute", "--git-common-dir"], { cwd, on }),
      ));
      found = tree;
      if (tree) {
        const [branch, counts] = await finished(
          git(["symbolic-ref", "-q", "HEAD"], { cwd, on }),
          git(["rev-list", "--left-right", "--count", "HEAD...@{upstream}"], { cwd, on }),
        );
        // After those two, not beside them: a place holds two runs at most (see AT_ONCE).
        // A list that cannot finish in time costs the place nothing else it found.
        const list = await git(["worktree", "list", "--porcelain"], { cwd, on, timeout: LIST_LIMIT }).catch(() => null);
        // The mark the place showed and the checkouts it knew stay until a read says otherwise.
        const known = this.git[key];
        found = gitInfo({ machine: on, ...tree, branch, counts, list, dirty: Boolean(known?.dirty), known });
      }
    } catch {
      // Couldn't ask (the machine is away, the folder is gone): nothing found, asked again.
      found = undefined;
    }
    this.git[key] = afterLook(this.git[key], found);
    if (found === undefined) this.unsure.add(key);
    else this.unsure.delete(key);
    if (found) {
      if (!on) this.watch(tree.repo, cx);
      this.marks.ask([key], cx);
    }
    return JSON.stringify(this.git[key]) !== before;
  }

  // One place's dirty mark: the one read of its worktree, as the shipped worktree dialog
  // asks it, without the index refresh a status would otherwise write (that write would
  // wake this repo's watch). When it can't finish in time the mark stays as it was.
  // Says whether the mark changed.
  async checkDirty(key) {
    const [on, cwd] = JSON.parse(key);
    const status = await git(["--no-optional-locks", "-c", "core.fsmonitor=false", "status", "--porcelain"], { cwd, on, timeout: DIRTY_LIMIT }).catch(() => null);
    const g = this.git[key];
    if (!g) return false;
    const was = g.dirty;
    g.dirty = dirtyAfter(was, status);
    return g.dirty !== was;
  }

  watch(repo, cx) {
    if (this.watching.has(repo)) return;
    const pending = watchFolder(repo);
    this.watching.set(repo, pending);
    cx.spawn(async (cx) => {
      let current = pending;
      try {
        for (;;) {
          await current;
          if (this.watching.get(repo) !== current) return;
          const mine = JSON.stringify([null, repo]);
          const keys = Object.keys(this.git).filter((k) => this.git[k]?.repo === mine);
          if (!keys.length) break;
          this.refs.ask(keys, cx);
          current = watchFolder(repo);
          this.watching.set(repo, current);
        }
      } catch {}
      if (this.watching.get(repo) === current) this.watching.delete(repo);
    });
  }

  // The space menu opens at the pointer, which is still on the card it was opened from, and
  // a card's tooltip draws over the menu's items for as long as the pointer is within the
  // card, under the menu too. So no card has a tooltip while the menu is open.
  menu(w, cx) {
    // A popup is as tall as its items; height is only the most.
    this.menuOpen = this.openFromCard({ mod: "menu", kind: "popup", width: 200, height: 260, props: { tab: "space", target: { id: w.id } } }, cx);
    this.menuHeard = false;
  }

  // An overlay a card opens comes up over a pointer that is still within the card's box, so
  // the card would draw its + beside the overlay until the pointer left that box. So no card
  // has the pointer once one opens an overlay; the first move a card hears gives it back.
  openFromCard(overlay, cx) {
    this.hovered = null;
    cx.notify();
    return openOverlay(overlay);
  }

  // Whether the menu is still open is the app's to say, and it tells a mod nothing of the
  // overlays it opened: asked as a shell asks, once a card has heard the pointer while the menu
  // is thought open, one ask at a time and at least a quarter of a second apart (model.js
  // `menuAskDue`). A menu opened meanwhile is not the one asked about.
  menuGone(cx) {
    const now = Date.now();
    if (!menuAskDue({ heard: this.menuHeard, asking: this.menuAsked, askedAt: this.menuAskedAt, now })) return;
    this.menuHeard = false;
    this.menuAsked = true;
    this.menuAskedAt = now;
    const asked = this.menuOpen;
    cx.spawn(async (cx) => {
      try {
        const status = await exec("herdr-app", ["status"], { timeout: STATUS_LIMIT }).catch(() => null);
        if (this.menuOpen !== asked || overlayShown(status, "menu")) return;
        this.menuOpen = null;
        cx.notify();
      } finally {
        this.menuAsked = false;
      }
    });
  }

  orderingDue(now) {
    return this.ordering && now - this.ordering.at >= 1000
      && this.ordering.machines.every(name => machines().some(m => m.name === name && m.layout === "ready"));
  }

  // Spaces in the order drawn (model.js `visualOrder`), and the real order made to match
  // it: a space's number (ctrl-1..9, the rail) is then its place on screen.
  ordered() {
    const sp = spaces(), ps = panes(), ag = agents();
    const ready = (w) => this.shown.has(w.id) || where(w, ps) in this.git || Date.now() - (this.born[w.id] ??= Date.now()) > 1500;
    for (const w of sp) if (!this.shown.has(w.id) && ready(w)) this.shown.add(w.id);
    const out = unopened(visualOrder(sp.map((w, i) => {
      const key = where(w, ps), folder = place(w, ps);
      const known = standing({ folder, git: this.git[key] });
      return { w, i, g: this.git[key] || null, ...known, folder, agents: ag.filter((a) => a.space === w.id) };
    })));
    // An attempted write can lose a sync conflict: allow the echo to settle before retrying.
    const order = sp.map(w => w.id);
    const target = out.map(r => r.w.id);
    const moves = plannedMoves(order, target);
    const key = JSON.stringify([order, target, machines()]);
    if (!moves.length) {
      this.ordering = null;
    } else if (this.ordering?.key !== key || this.orderingDue(Date.now())) {
      const machine = new Map(sp.map(w => [w.id, w.machine ?? null]));
      this.ordering = { key, at: Date.now(), machines: [...new Set(moves.map(move => machine.get(move.id)))] };
      for (const move of moves) run("space.move", move);
    }
    return out.filter(r => this.shown.has(r.w.id));
  }

  // The rows, under a header per machine once one isn't this computer. A repo's folded
  // worktree cards are left out; the rail draws every space (model.js `drawnCards`).
  grouped(ordered, t, collapsed) {
    const rows = drawnCards({ rows: ordered, folded: this.groupsFolded, rail: collapsed });
    const draw = (r) => (collapsed ? this.compact(r, t) : this.card(r, t));
    // Where the lit card lands among the children this returns: the list scrolls by its direct
    // children, and machine headers, login notes and loading rows count too.
    this.activeAt = -1;
    let before = 0;
    const remote = [...new Set([...rows.map(r => r.w.machine).filter(Boolean), ...this.machines.map(m => m.name), ...Object.keys(this.reconnecting)])].sort();
    const loading = m => {
      const layout = machines().find(k => k.name === m)?.layout;
      return layout === "loading" || (!layout && this.machines.some(k => k.name === m && k.state === "connected"))
        || spaces().some(s => (s.machine ?? null) === m && !this.shown.has(s.id));
    };
    const loadingRow = m => h_flex().id(`machine-loading-${m ?? "local"}`).h(28).flex_none().px(collapsed ? 0 : 8).items_center().when(collapsed, el => el.justify_center()).text_size(12).text_color(t.dim).child(collapsed ? "…" : "Loading…");
    if (!remote.length) {
      if (loading(null) && !rows.length) return [loadingRow(null)];
      this.activeAt = rows.findIndex(r => r.lit);
      return rows.map(draw);
    }
    const machineNames = [null, ...remote];
    return machineNames.flatMap((m) => {
      const mine = rows.filter((r) => (r.w.machine ?? null) === m);
      const repair = this.reconnecting[m];
      const machine = this.machines.find(k => k.name === m) ?? repair?.machine;
      const connected = !m || machine?.state === "connected";
      const rebuilt = this.rebuilt(machine) || !!repair;
      const login = machine?.state === "needs_login" ? `hc machine login ${m}` : null;
      const folded = this.folded.has(m);
      const icon = svg(`mods/workspace-chrome/${m ? "server" : "monitor"}.svg`).size(13).flex_none();
      const badge = div().absolute().right(-3).bottom(-2).size(6).rounded(3).border_1().border_color(t.chrome).bg(connected ? t.ansi2 : t.dim);
      const head = h_flex().id(`machine-${m ?? "local"}`).h(26).flex_none().px(collapsed ? 0 : 8).gap(7).items_center().text_size(11).text_color(t.dim)
        .when(collapsed, el => el.mt(4).w(RAIL_CELL).justify_center().rounded(6).tooltip(login ? `${m} needs a login: run ${login}. Click for Copy.` : m ? `${m} · ${connected ? "connected" : (machine?.state ?? "asleep").replace(/_/g, " ")}` : "This computer"))
        .cursor_pointer().hover(s => s.bg(t.hover))
        .on_click((_e, cx) => {
          if (collapsed && login) { run("app.settings", { section: "machines" }); return; }
          folded ? this.folded.delete(m) : this.folded.add(m);
          localStorage.setItem("machines.folded", JSON.stringify([...this.folded]));
          cx.notify();
        })
        .when(machine?.keeps_running_after_logout === false, el => el.child(div().id(`machine-logout-${m}`)
          .flex_none().text_color(t.blocked).tooltip("Agents stop when you disconnect. Click for the fix.")
          .on_click((_e, cx) => { cx.stop_propagation(); openOverlay({ mod: "machine-add", kind: "dialog", width: 560 }); }).child("⚠")))
        .when(!collapsed, el => el.child(icon))
        .when(collapsed, el => el.child(div().relative().flex_none().child(icon).when(Boolean(m), el => el.child(badge))))
        .when(!collapsed, el => el.child(div().flex_1().truncate().child(m ?? "This computer"))
          .when(!connected && !rebuilt && !login, el => el.child(div().flex_none().child((machine?.state ?? "asleep").replace(/_/g, " "))))
          .when(rebuilt, el => el.child(h_flex().flex_none().gap(3).items_center()
            .child(div().max_w(140).truncate().child(repair?.error || "rebuilt ·"))
            .child(div().id(`machine-connect-${m}`).text_color(repair?.error ? t.blocked : t.muted)
              .hover(s => s.text_color(t.foreground))
              .tooltip(repair?.error || "This machine was rebuilt or replaced. Click to connect to the new one.")
              .on_click((_e, cx) => { cx.stop_propagation(); this.reconnect(machine, cx); })
              .child(repair?.busy ? "Connecting…" : "Connect"))))
          .when(connected, el => el.child(div().id(`machine-add-${m ?? "local"}`).flex_none().px(4).rounded(4).hover(s => s.bg(t.hover).text_color(t.foreground))
            .on_click((_e, cx) => { cx.stop_propagation(); run("space.new", { machine: m ?? "" }); }).child("+")))
          .child(div().size(6).rounded(3).flex_none().bg(connected ? t.ansi2 : t.dim))
          .child(svg(`mods/workspace-chrome/chevron-${folded ? "right" : "down"}.svg`).size(11).flex_none()));
      const empty = h_flex().id(`machine-new-${m ?? "local"}`).h(28).flex_none().px(collapsed ? 0 : 8).gap(7).items_center().rounded(7)
        .text_size(12).text_color(t.dim).hover(s => s.bg(t.hover).text_color(t.foreground))
        .on_click(() => run("space.new", { machine: m ?? "" }))
        .when(collapsed, el => el.w(RAIL_CELL).rounded(6).justify_center().tooltip(`New space on ${m ?? "this computer"}`)
          .child(h_flex().size(18).rounded(5).border_1().border_color(t.dim).items_center().justify_center()
            .child(svg("mods/workspace-chrome/plus.svg").size(10))))
        .when(!collapsed, el => el.child(svg("mods/workspace-chrome/plus.svg").size(12)).child("New space there"));
      if (!collapsed && rebuilt) { before += 1; return [head]; }
      const cell = collapsed ? railCell : (el) => el;
      const guidance = !collapsed && login ? [v_flex().px(8).pb(6).gap(3).flex_none()
        .child(div().text_size(11).text_color(t.blocked).child("needs a login: run"))
        .child(h_flex().gap(5).items_center()
          .child(div().flex_1().min_w(0).truncate().tooltip(login).text_size(11).text_color(t.muted).child(login))
          .child(div().id(`machine-login-copy-${m}`).flex_none().px(5).py(2).rounded(4)
            .text_size(11).text_color(t.foreground).bg(t.raised).cursor_pointer().hover(s => s.bg(t.hover))
            .on_click((_e, cx) => { cx.stop_propagation(); cx.write_to_clipboard(login); this.copiedLogin = login; cx.notify(); })
            .child(this.copiedLogin === login ? "Copied" : "Copy")))] : [];
      const items = [cell(head), ...guidance, ...(folded ? [] : mine.length ? mine.map(draw) : [loading(m) ? loadingRow(m) : cell(empty)])];
      const first = folded ? -1 : mine.findIndex(r => r.lit);
      if (first >= 0) this.activeAt = before + 1 + guidance.length + first;
      before += items.length;
      return items;
    });
  }

  // Line 1's right side: the space's most urgent state, drawn as the agents list draws it.
  stateSlot({ status, text }, t) {
    if (status === "blocked") return div().flex_none().px(6).h(18).rounded(5).bg(t.blocked + "26").text_size(10.5).font_semibold().text_color(t.blocked).flex().items_center().child("Needs you");
    if (status === "done") return h_flex().flex_none().gap(5).items_center().text_size(11).text_color(t.done)
      .child(dot(t.done))
      .child("Done");
    const time = text && div().flex_none().text_size(11).text_color(t.dim).child(text);
    if (status === "working") return h_flex().flex_none().gap(5).items_center()
      .child(svg("mods/workspace-chrome/spinner.svg").size(12).flex_none().text_color(t.working).spin(900))
      .when(Boolean(time), (el) => el.child(time));
    return time;
  }

  // Line 2: where the space is (model.js `cardLineTwo`), then its agents' fullest context.
  // A long branch gives way in its middle, so both ends stay readable.
  lineTwo({ directory, branch, ahead, behind, dirty }, reading, t) {
    return h_flex()
      .h(LINE_TWO)
      .flex_none()
      .gap(6)
      .items_center()
      .text_size(11.5)
      .text_color(t.dim)
      .child(h_flex().flex_1().min_w(0).gap(5).items_center()
        .when(Boolean(directory), (el) => el.child(div().min_w(LEAST).truncate().text_color(t.muted).child(directory)))
        .when(branch !== null, (el) => el
          .child(svg("mods/workspace-chrome/branch.svg").size(11).flex_none())
          .child(div().min_w(LEAST).flex_shrink(YIELD).truncate().text_ellipsis_middle().child(branch))
          .when(dirty, (el) => el.child(div().flex_none().text_size(8).text_color(t.ansi3).child("\u25cf")))
          .when(ahead > 0, (el) => el.child(div().flex_none().text_color(t.ansi2).child(`\u2191${ahead}`)))
          .when(behind > 0, (el) => el.child(div().flex_none().text_color(t.ansi1).child(`\u2193${behind}`)))))
      .when(Boolean(reading), (el) => el.child(div().flex_none().text_size(11).text_color(bandColor(reading.percent) ?? t.dim).child(`${reading.percent}%`)));
  }

  // A control on a card, the chevron, the `+N` chip or the `+`, takes its click from its press
  // and its release, kept here as the card's own click is: a click the element is told of is lost
  // when the mod is drawn between the two (decisions log, 2026-12-01). Its press stops here, so it
  // neither selects nor drags the card, and keeps the box the control has; the next release in
  // the window, wherever it lands, ends it (`render`, model.js `releaseClicks`). The card hears
  // a release on the control as one that ends no press of its own, and a drag let go there as a
  // drop on it. `id`: the control's element id.
  control(el, id, click) {
    return el.id(id)
      .on_mouse_down("left", (e, cx) => {
        cx.stop_propagation();
        this.controlPressed = { box: e.bounds, click };
        this.held = false;
      });
  }

  // Line 1's `+N`: the repo's checkouts no space is in. A click opens the shipped dialog
  // that lists them.
  moreChip(w, more, t) {
    return this.control(h_flex(), `space-more-${w.id}`, (cx) => this.openFromCard({ mod: "worktree", kind: "dialog", width: 560, height: 480, props: { space: w.id, action: "open" } }, cx))
      .flex_none().h(16).px(5).rounded(4).items_center()
      .border_1().border_color(t.border).text_size(10.5).text_color(t.muted).cursor_pointer()
      .hover((s) => s.bg(t.selected).text_color(t.foreground))
      .child(`+${more}`);
  }

  // Line 1's chevron, on a repo's card with worktree cards under it: how many there are, and
  // whether they are folded into this card. A click folds or unfolds them, once the reveal for
  // the shown space is decided, as the drawing for a change of it may not have come yet (model.js
  // `foldsAfter`).
  chevron(w, { key, size, folded }, t) {
    return this.control(div(), `space-fold-${w.id}`, (cx) => {
      const shown = spaces().find((s) => s.active)?.id;
      this.keep(foldsAfter({ shown, last: this.lastShown, rows: this.rows, folded: this.groupsFolded, hand: { key, fold: !folded } }));
      cx.notify();
    })
      .flex_none().text_size(11).text_color(t.dim).cursor_pointer()
      .hover((s) => s.text_color(t.foreground))
      .child(`${folded ? "▸" : "▾"} ${size}`);
  }

  // Keeps what model.js `foldsAfter` decided. A group the reveal opens brings in cards that move
  // the cards below them under a pointer that rests, and the card that had the pointer is told of
  // no exit: the first move a card hears says which one has it now, as after a drop.
  keep({ unfold, last, folded }) {
    this.lastShown = last;
    if (unfold !== null) this.hovered = null;
    if (folded === this.groupsFolded) return;
    this.groupsFolded = folded;
    localStorage.setItem("groups.folded", JSON.stringify([...folded]));
  }

  // Line 1's `+`, on the card the pointer is on: a new worktree of the card's repo, with
  // the agent in its first tab. The shipped dialog asks for the branch and makes both.
  worktreeButton(w, agent, t) {
    return this.control(h_flex(), `space-worktree-${w.id}`, (cx) => this.newWorktree(w, agent, cx))
      .flex_none().size(16).rounded(4).items_center().justify_center()
      .text_color(t.muted).cursor_pointer()
      .hover((s) => s.bg(t.selected).text_color(t.foreground))
      .when(this.menuOpen === null, (el) => el.tooltip(`New worktree with ${agent.name}`))
      .child(svg("mods/workspace-chrome/plus.svg").size(11));
  }

  // The +'s click. How the agent is started is asked again here, as the + menu asks each
  // time it opens: programs.json may have changed it since it was learned. The app keeps
  // its answer for a minute, so the dialog opens at once or a moment later. When the app
  // cannot answer, or not within ASK_LIMIT, the agent is started as `learned`. One ask at
  // a time: a second click while it runs opens no second dialog.
  newWorktree(w, learned, cx) {
    if (this.asking) return;
    this.asking = true;
    cx.spawn(async (cx) => {
      try {
        const agent = await Promise.race([this.askAgents().catch(() => learned), cx.sleep(ASK_LIMIT).then(() => learned)]);
        // A space closed meanwhile has no repo to say: the dialog would go by the home folder.
        if (agent && spaces().some((s) => s.id === w.id)) this.openFromCard({ mod: "worktree", kind: "dialog", width: 460, height: 280, props: { space: w.id, action: "new", argv: agent.run } }, cx);
        cx.notify();
      } finally {
        this.asking = false;
      }
    });
  }

  // What a row's card says its space is about (model.js `cardTitle`).
  title({ w, g, folder, agents }) {
    return cardTitle({ space: w, agents, branch: g?.branch ?? null, folder, menuNames: this.menuNames });
  }

  // A space's card, from its row (model.js `drawnCards`). A folded parent speaks for its
  // group in its state slot and context reading (model.js `rolledUp`), and is lit in the place
  // of the shown space it hides.
  card(row, t) {
    const { w, i, g, nested, folder, agents: mine, more, group, hidden, lit: on } = row;
    const title = this.title(row);
    const { state: slot, reading } = rolledUp({ card: row, readings: this.context, now: Date.now() });
    const state = this.stateSlot(slot, t);
    const fromIndex = this.pressed === null ? -1 : spaces().findIndex(s => s.id === this.pressed);
    // Only a card with a + to offer draws differently under the pointer. Not while a card
    // is dragged: every card it passes would offer one.
    const has = Boolean(g && this.starts);
    const offers = has && this.hovered === w.id && this.pressed === null;
    return v_flex()
      .relative()
      .id(`space-${w.id}`)
      .h(CARD)
      .px(8)
      .gap(2)
      .justify_center()
      .flex_none()
      .rounded(8)
      .when(nested, (el) => el.ml(16))
      .when(this.menuOpen === null, (el) => el.tooltip(cardTooltip({ title, folder, branch: g?.branch, agents: mine, context: reading && describe(reading) })))
      .when(on, (el) => el.bg(t.raised))
      .when(!on, (el) => el.hover((s) => s.bg(t.hover)))
      .when(this.pressed === w.id && this.over !== w.id, (el) => el.opacity(0.5))
      .when(this.pressed !== null && this.over === w.id && this.pressed !== w.id, (el) => el.child(
        div().absolute().left(0).right(0).h(2).bg(t.accent)
          .when(fromIndex < i, line => line.bottom(0))
          .when(fromIndex > i, line => line.top(0)),
      ))
      .on_mouse_down("left", () => {
        this.pressed = w.id;
        this.held = false;
        this.over = w.id;
      })
      .on_mouse_move((_e, cx) => {
        this.atMove = this.scroll.offset().y;
        // The pointer is on this card, whether or not an entry was heard, or the last
        // card's exit (the list scrolled or reordered under it, the window came back to
        // the front, the sidebar was hidden).
        if (this.menuOpen !== null) {
          this.menuHeard = true;
          this.menuGone(cx);
        }
        if (this.hovered !== w.id) {
          const was = this.hovered;
          this.hovered = w.id;
          if (has || was !== null) cx.notify();
        }
        const source = spaces().find(s => s.id === this.pressed);
        const over = source && (source.machine ?? null) === (w.machine ?? null) ? w.id : null;
        if (this.pressed !== null && this.over !== over) {
          this.over = over;
          cx.notify();
        }
      })
      .on_mouse_up("left", (_e, cx) => {
        const from = this.pressed;
        const over = this.over;
        this.pressed = null;
        this.over = null;
        if (from !== null && over === w.id && from !== w.id) {
          const order = spaces().map(s => s.id);
          if (order.includes(w.id)) run("space.move", { id: from, index: dropPlace({ order, from, onto: w.id, hidden: hidden.map(r => r.w.id) }) });
          // The drop moves the cards under a pointer that rests, and this card is told of no
          // exit: the first move a card hears says which one has the pointer now.
          this.hovered = null;
        } else if (from === w.id) run("space.select", { id: w.id });
        cx.notify();
      })
      .on_mouse_down("right", (_e, cx) => this.menu(w, cx))
      // Only an exit is taken from here. An entry is told again after a drawing of the mod,
      // with no move, and so just after a card opened an overlay over the pointer: the move
      // handler above says when the pointer is on a card.
      .on_hover((hovered, cx) => {
        if (hovered || this.hovered !== w.id) return;
        this.hovered = null;
        if (has) cx.notify();
      })
      // No exit is told under a dialog, nor after one, so the card that offers a + hears every
      // move in the window and gives the pointer up at the first one outside its box (model.js
      // `givesUpPointer`).
      .when(has && this.hovered === w.id, (el) => el.on_window_mouse_move((e, cx) => {
        if (!givesUpPointer({ card: w.id, hovered: this.hovered, at: e.local_position, size: e.bounds })) return;
        this.hovered = null;
        cx.notify();
      }))
      .child(h_flex().h(LINE_ONE).flex_none().gap(6).items_center()
        .when(Boolean(group), (el) => el.child(this.chevron(w, group, t)))
        .child(div().flex_1().min_w(0).truncate().font_semibold().text_color(t.foreground).child(title))
        .when(more > 0, (el) => el.child(this.moreChip(w, more, t)))
        .when(offers, (el) => el.child(this.worktreeButton(w, this.starts, t)))
        .when(Boolean(state), (el) => el.child(state)))
      .child(this.lineTwo(cardLineTwo({ space: w, git: g, nested, folder, home: home() }), reading, t));
  }

  // A space in the rail: its number, which is its ctrl-N, and its mark. The number keeps its
  // right edge and the mark a slot of its own beside it, so neither reaches the other, at two
  // digits too.
  compact({ w, i }, t) {
    return railCell(h_flex()
      .id(`space-${w.id}`)
      .w(RAIL_CELL)
      .h(26)
      .px(3)
      .gap(2)
      .rounded(6)
      .items_center()
      .when(w.active, (el) => el.bg(t.selected))
      .when(!w.active, (el) => el.hover((s) => s.bg(t.hover)))
      .on_click(() => run("space.select", { id: w.id }))
      .child(div().flex_1().min_w(0).text_right().text_color(w.active ? t.foreground : t.muted).child(String(i + 1)))
      .child(h_flex().w(RAIL_MARK).flex_none().justify_center().child(railMark(t, w.status))));
  }

  render() {
    const t = theme();
    const collapsed = narrow();
    const palette = ["ansi6", "ansi3", "ansi4", "ansi5", "ansi2", "ansi1"];
    const sp = spaces();
    const ids = new Set(sp.map(p => p.id));
    const kept = Object.fromEntries(Object.entries(shared("space.colors") ?? {}).filter(([id]) => ids.has(id)));
    let changed = Object.keys(kept).length !== Object.keys(shared("space.colors") ?? {}).length;
    for (const p of sp) {
      if (kept[p.id] || p.name === "~") continue;
      const uses = c => Object.values(kept).filter(v => v === c).length;
      kept[p.id] = palette.reduce((best, c) => uses(c) < uses(best) ? c : best);
      changed = true;
    }
    if (changed) setShared("space.colors", kept);
    // A closed space is forgotten here too, or both would hold every space the app has shown.
    for (const id of this.shown) if (!ids.has(id)) this.shown.delete(id);
    for (const id of Object.keys(this.born)) if (!ids.has(id)) delete this.born[id];
    this.drawnTimes = this.times();
    const active = sp.find(p => p.active)?.id;
    const ordered = this.ordered();
    this.rows = ordered;
    // Each space's title, for the agents list: a row with no title of its own reads as its
    // space's card does, so the two are matched by eye.
    const titles = Object.fromEntries(ordered.map((r) => [r.w.id, this.title(r)]));
    if (JSON.stringify(titles) !== JSON.stringify(shared("space.titles") ?? {})) setShared("space.titles", titles);
    // Whatever made another space the shown one, a group that folds it away opens to show it.
    this.keep(foldsAfter({ shown: active, last: this.lastShown, rows: ordered, folded: this.groupsFolded }));
    const list = this.grouped(ordered, t, collapsed);
    // Bring the active space into view when it, or its place in the list, changes; a row already in view stays put.
    if (active !== this.revealed || this.activeAt !== this.revealedAt) {
      this.revealed = active;
      this.revealedAt = this.activeAt;
      if (this.activeAt >= 0) this.scroll.scroll_to_item(this.activeAt);
    }
    return v_flex().size_full().min_h(0).bg(t.chrome).text_size(13)
      // A drag let go where neither a card nor the list hears the release (the header,
      // another block, outside the window), or a control's press let go outside the window,
      // where no release is told, is over at the next move with no button held. Only once
      // a move has reported the button held: a build that reports none keeps every drag and
      // click as they were.
      .on_window_mouse_move((e, cx) => {
        if (this.pressed === null && this.controlPressed === null) return;
        if (e.pressed_button === "left") { this.held = true; return; }
        if (!this.held) return;
        this.pressed = null;
        this.over = null;
        this.controlPressed = null;
        cx.notify();
      })
      // A control's press ends at the first release in the window, on the control or not, so
      // none is left to take a later release on it for a click (see `control`).
      .on_window_mouse_up("left", (e, cx) => {
        const pressed = this.controlPressed;
        this.controlPressed = null;
        if (releaseClicks({ pressed, at: e.position })) pressed.click(cx);
      })
      .child(h_flex().h(31).pl(16).pr(10).items_center().justify_between().text_size(11.5).text_color(t.dim)
        .when(collapsed, el => el.pl(0).pr(0).justify_center())
        .when(!collapsed, el => el.child("Spaces"))
        .child(div().id("space-new").size(26).flex_none().flex().items_center().justify_center().rounded(6).hover(s => s.bg(t.hover).text_color(t.foreground))
          .on_click(() => run("space.new")).child(svg("mods/workspace-chrome/plus.svg").size(14))))
      .child(v_flex().flex_1().min_h(0).px(collapsed ? 0 : 8).pb(14).overflow_y_scrollbar().mode("always").track_scroll(this.scroll)
        // A block above (another mod's) growing, or the window resizing, shrinks this list and can push the active space out.
        .on_size_change((_size, cx) => { if (this.activeAt >= 0) { this.scroll.scroll_to_item(this.activeAt); cx.notify(); } })
        .on_mouse_up("left", (_e, cx) => { this.pressed = null; cx.notify(); })
        .children(list));
  }
}
