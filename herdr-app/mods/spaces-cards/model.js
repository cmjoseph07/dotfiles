// Pure decisions for the space cards: no herdr or gpui-kit import, so Node can test them.

export const base = (path) => path.replace(/\/+$/, "").split("/").pop();

export function readableBranch(branch) {
  const leaf = branch.slice(branch.lastIndexOf("/") + 1).replace(/[-_]+/g, " ").trim();
  return leaf ? leaf[0].toUpperCase() + leaf.slice(1) : branch;
}

// One line of plain text from a string someone else chose: a program's title, a branch a
// machine reported, a folder's name. Line breaks and control characters become one space,
// the marks that reorder the text around them are dropped, and it ends after LONGEST
// characters. What a card or its tooltip draws goes through here, so none of it can add a
// line or pass for another part of the card.
const LONGEST = 200;
const flat = (s) => (s ?? "").replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, "").replace(/[\p{Cc}\s]+/gu, " ").trim();
const plain = (s) => [...flat(s)].slice(0, LONGEST).join("");
// A path too long to draw keeps its end, the folder it leads to.
const plainPath = (s) => {
  const all = [...flat(s)];
  return all.length > LONGEST ? `…${all.slice(1 - LONGEST).join("")}` : all.join("");
};

// Drops what an agent puts before its title: a status glyph or spinner and the separator
// after it ("✦  Working", "⠋ - Thinking"), and Codex's blinking "[ ! ] " / "[ . ] " mark.
// Stops at an opening bracket or curly quote, so a title that starts with one ("[web] login") keeps it,
// and at an emoji ("🔴 login", "❤️ deploy"), except for known status marks.
// CLEAN, PATH and PATH_GLYPH are the shipped agents list's, kept equal by a test.
export const CLEAN = /^(?:\[ [!.] \] |[✋⏳]\uFE0F?(?=\s)|(?!(?:\p{Emoji}\uFE0F|[#*]\u20E3))[^\p{L}\p{N}\p{Ps}\p{Pi}\p{Emoji_Presentation}])+/u;
const clean = (s) => plain(s).replace(CLEAN, "").trim();
// clean() would strip a path's leading ~ or /: PATH tests the title with only its status
// glyph gone, which PATH_GLYPH drops.
export const PATH = /^[~/]|^[A-Za-z]:\\/;
export const PATH_GLYPH = /^[^\p{L}\p{N}~/]+/u;

// An agent's terminal title when it says what the agent is doing, by the shipped agents
// list's rule: not a path, its own address, its program's name, or anything with an @.
// "" otherwise.
export function tellingTitle(agent) {
  const live = clean(agent?.title);
  const path = PATH.test((agent?.title ?? "").replace(PATH_GLYPH, ""));
  const telling = live && live !== agent.address && live !== agent.program?.name && !path && !live.includes("@") && live.toLowerCase() !== agent.program?.key;
  return telling ? live : "";
}

// Line 2's left side, by kind of card. `git`: the place's repo (`gitInfo`), or what it knows
// instead (`afterLook`): in no repo, or git has not answered yet. `nested`: the card sits
// under its repo's card (`visualOrder`).
// `directory`: the repo. Outside a repo, and until git answers, Herdr's own name for the space
// (its folder, "~" at home), or the folder by that rule once someone typed a name: that name
// is the title. null on a nested card, whose repo is on the card above.
// `branch`: null when there is no repo to be on one.
// `home`: the user's home folder on this computer, which a space on another machine is not in.
export function cardLineTwo({ space, git, nested, folder, home }) {
  if (git) return { directory: nested ? null : git.name, branch: git.branch ?? "detached", ahead: git.ahead, behind: git.behind, dirty: git.dirty };
  const atHome = !space.machine && folder.replace(/\/+$/, "") === home;
  const typed = space.named && (atHome ? "~" : base(folder));
  return { directory: plain(typed || space.name), branch: null, ahead: 0, behind: 0, dirty: false };
}

// What a card says its space is about, first match wins: the name someone typed (the
// space's, else a tab's, the shown one first), what its most recently active agent says
// it is doing, its branch made readable, its folder.
// A tab the + menu named was not typed: the menu names a new agent's tab after its program.
// That is a tab named after an agent in it, as in the agents list, and a tab named as the
// menu names one, which holds once its agent is gone and before it first reports.
// `agents`: the space's own. `branch`: null outside a repo and on a detached head.
// `menuNames`: the names the + menu gives, null until main.js has learned them.
export function cardTitle({ space, agents, branch, folder, menuNames }) {
  if (space.named && plain(space.name)) return plain(space.name);
  const typed = (tab) => tab.named && plain(tab.name) && !menuNames?.has(tab.name) && !agents.some((a) => a.tab === tab.id && a.program?.name === tab.name);
  const tabs = (space.tabs ?? []).filter(typed);
  const tab = tabs.find((t) => t.active) ?? tabs[0];
  if (tab) return plain(tab.name);
  const recent = agents.reduce((a, b) => (a && a.seq >= b.seq ? a : b), null);
  return tellingTitle(recent) || plain(branch ? readableBranch(branch) : base(folder) || space.name);
}

// Each part on its own line, one with nothing to say left out. `agents`: the space's own,
// whose programs are named once each. `context`: the card's context reading in words, when
// it shows one.
export function cardTooltip({ title, folder, branch, agents = [], context }) {
  const programs = [...new Set(agents.map((a) => plain(a.program?.name)).filter(Boolean))].join(", ");
  return [plain(title), plainPath(folder), plain(branch), plain(programs), plain(context)].filter(Boolean).join("\n");
}

// Whether the app shows an overlay of `mod`, by a finished run of `herdr-app status`
// ({ code, stdout }), null when it could not run. Only a status that ran and lists the mod
// says so: an app that cannot be asked shows nothing.
export function overlayShown(status, mod) {
  if (status?.code !== 0) return false;
  try {
    const { overlays } = JSON.parse(status.stdout);
    return Array.isArray(overlays) && overlays.includes(mod);
  } catch {
    return false;
  }
}

// Whether the cards ask the app now if the space menu is still open (main.js `menuGone`): once
// a card has heard the pointer since the last ask began (`heard`), with no ask out (`asking`)
// and MENU_GAP since the last began (`askedAt`), however many moves come meanwhile. A move heard
// while one is out, or within the gap, is asked about once the gap has passed, so a pointer that
// comes to rest on a card still gets its answer.
export const MENU_GAP = 250;
export const menuAskDue = ({ heard, asking, askedAt, now }) => heard && !asking && now - askedAt >= MENU_GAP;

// Whether the card that hears a move in the window gives the pointer up: only while the
// pointer is still its own (`hovered`, the space whose card has it), as the card the move went
// to may have heard it first, and only once the move is outside the card's box. `at`: the
// move, counted from the card's own corner; `size`: the card's.
export function givesUpPointer({ card, hovered, at: { x, y }, size: { width, height } }) {
  return hovered === card && !(x >= 0 && y >= 0 && x < width && y < height);
}

// Whether the card that has the pointer (`hovered`) gives it up because the list moved under it:
// a scroll to the shown card, or by the wheel, moves the cards under a pointer that rests, and no
// card is told of it. So it is given up once the list's offset (`offset`) is not the one at which
// a card last heard the pointer (`atMove`).
export const scrolledUnder = ({ hovered, offset, atMove }) => hovered !== null && offset !== atMove;

// Whether a release of the left button clicks the control pressed last, the chevron, the `+N`
// chip or the `+` (`pressed`, null when none is): the press ends at the first release anywhere in
// the window, and clicks the control when that release (`at`) is in the box the control had at
// its press, both in window points, its right and bottom edges outside it as GPUI has them.
export function releaseClicks({ pressed, at }) {
  if (pressed === null) return false;
  const { x, y, width, height } = pressed.box;
  return at.x >= x && at.y >= y && at.x < x + width && at.y < y + height;
}

// A length of time in its largest whole unit, or null under a minute.
function span(ms) {
  const m = Math.floor(ms / 60000);
  if (m < 1) return null;
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  return h < 24 ? `${h}h` : `${Math.floor(h / 24)}d`;
}

// How long ago a space last changed.
export const age = (ms) => span(ms) ?? "just now";

// How long an agent has been working. Under a minute it says so, as the agents list does:
// counting seconds would redraw the window every second.
export const elapsed = (ms) => span(ms) ?? "<1m";

const times = (space, field) => (space.tabs ?? []).map((tab) => tab[field]).filter(Number.isFinite);

// A card's state slot: the space's most urgent status, and the time that goes with it.
// Working: since the tab that has worked longest began. Idle, or no agent: since the last
// change in any tab. `text` is null when blocked or done, and when Herdr has no time to give
// (nothing changed since the app started).
export function cardState({ space, now }) {
  const status = space.status ?? "idle";
  if (status === "working") {
    const since = times(space, "working_since");
    return { status, text: since.length ? elapsed(now - Math.min(...since)) : null };
  }
  if (status !== "idle") return { status, text: null };
  const changed = times(space, "changed_at");
  return { status, text: changed.length ? age(now - Math.max(...changed)) : null };
}

// The fullest context reading among a space's agents, or null when none has one.
// `readings`: address -> reading (context.js `parseFeed`).
export function highestContext(agents, readings) {
  return agents.map((a) => readings.get(a.address)).filter(Boolean).reduce((top, r) => (top && top.percent >= r.percent ? top : r), null);
}

// The status that speaks for several spaces: the first of these any of them has.
const URGENCY = ["blocked", "done", "working", "idle"];
export const mostUrgent = (statuses) => URGENCY.find((s) => statuses.includes(s)) ?? "idle";

// What a card says in its state slot and its context reading. A folded parent says it for its
// whole group, as if the parent's space and the spaces it hides were one: the most urgent
// status, the time since the earliest start among their working tabs or of their latest
// change, and the fullest reading among their agents. Its title, line 2 and +N stay its own.
// `card`: as `drawnCards` gives it. `readings`: as `highestContext` takes them.
export function rolledUp({ card, readings, now }) {
  const rows = [card, ...card.hidden];
  const space = { status: mostUrgent(rows.map((r) => r.w.status)), tabs: rows.flatMap((r) => r.w.tabs ?? []) };
  return { state: cardState({ space, now }), reading: highestContext(rows.flatMap((r) => r.agents), readings) };
}

// What a place knows of its git, as main.js keeps it per place:
//   undefined  not looked at yet
//   null       git's own word: the place is in no repo
//   false      looked at, and git has never answered (a folder that is gone, a bare repo,
//              a machine that is away)
//   an object  its repo (`gitInfo`)
// `afterLook` is that knowledge after one more look. `found`: what the look learned, a
// repo's info or null; undefined when it could not ask. A look that could not ask takes
// nothing back: the place keeps what git said before, so its space stays where it is.
export function afterLook(known, found) {
  if (found !== undefined) return found;
  return known === undefined ? false : known;
}

// What the order needs to know of a space's place. `git`: what the place knows (above).
// outside: in no repo by git's own word, or with no folder to be in a repo. pending: not
// looked at yet. A place git never answered for is neither: its space stays among the
// repos, and a place git can never read does not hold the others back for good.
export function standing({ folder, git }) {
  if (!folder) return { outside: true, pending: false };
  return { outside: git === null, pending: git === undefined };
}

// A place's checkout from the two ref reads, each a finished run ({ code, stdout, stderr })
// of `git rev-parse --path-format=absolute`: `top` with --show-toplevel, `common` with
// --git-common-dir. null on git's own "not a git repository"; undefined when git failed
// for any other reason, which is asked again rather than believed.
export function checkout(top, common) {
  const failed = [top, common].find((run) => run.code !== 0);
  if (failed) return /not a git repository/i.test(failed.stderr) ? null : undefined;
  // One line each: a folder's own name may hold a line break.
  const line = (run) => run.stdout.replace(/\n$/, "");
  return { top: line(top), repo: line(common) };
}

// Every checkout of a repo, its own first, after one more run of
// `git worktree list --porcelain`: their folders as git names them, which is how
// --show-toplevel names a place's `top`. `was`: those the place knew, null: unknown, not
// none. `list`: the run, null when it could not finish. Only a list that ran can say; any
// other leaves them as they were, so a repo's `+N` does not come and go with a slow list.
// `repo`: the repo's own folder (`checkout`). git lists the repo's own checkout by cutting
// /.git off that folder, so a repo kept elsewhere (a submodule's, a bare one, one made with
// --separate-git-dir) is listed as that folder itself: no checkout. Nor is a worktree git
// would prune, whose folder is gone. Read line by line, as the shipped worktree dialog
// reads it, so a folder with a line break in its name is not listed under that name.
export function checkoutsAfter(was, list, repo) {
  if (list?.code !== 0) return was;
  return list.stdout
    .split(/\n\n+/)
    .map((block) => block.split("\n"))
    .filter(([path, ...marks]) => path.startsWith("worktree ") && !marks.some((mark) => mark === "bare" || mark.startsWith("prunable")))
    .map(([path]) => path.slice("worktree ".length))
    .filter((path) => path !== repo);
}

// A place's repo as its card draws it. `top`, `repo`: its `checkout`. `branch`: the run of
// `git symbolic-ref -q HEAD`, which fails on a detached head. `counts`: the run of
// `git rev-list --left-right --count HEAD...@{upstream}`, which fails without an upstream.
// `list`: the run `checkoutsAfter` reads. `known`: what the place knew before this look
// (`afterLook`), whose checkouts are kept only for the same repo: a folder can come to be in
// another one.
// The repo's own git folder names it by Herdr's rule: the folder holding .git, else the
// folder holding a hidden bare repo (<project>/.bare), else a bare repo's own name without
// its .git. With its machine it tells the repo from every other; a worktree's top is not
// the folder that .git is in.
export function gitInfo({ machine, top, repo, branch, counts, list, dirty, known = null }) {
  const id = JSON.stringify([machine, repo]);
  const own = base(repo);
  const name = own === ".git" || own === ".bare" ? base(repo.slice(0, -own.length - 1)) : own.replace(/\.git$/, "");
  const [ahead, behind] = counts.code === 0 ? counts.stdout.trim().split(/\s+/).map(Number) : [0, 0];
  return {
    name: plain(name),
    branch: branch.code === 0 ? plain(branch.stdout.replace(/^refs\/heads\//, "")) : null,
    ahead,
    behind,
    dirty,
    repo: id,
    linked: repo !== `${top}/.git`,
    top,
    checkouts: checkoutsAfter(known?.repo === id ? known.checkouts : null, list, repo),
  };
}

// Whether a place has uncommitted changes. `was`: the mark it showed. `status`: the run of
// `git status --porcelain`, null when it could not finish. Only a status that ran can say;
// any other leaves the mark as it was, so a slow worktree's mark does not come and go.
export const dirtyAfter = (was, status) => (status?.code === 0 ? status.stdout !== "" : was);

// The spaces in the order the sidebar draws them: machine by machine as Herdr keeps them,
// each worktree space under its main checkout's (`nested` on its row), and the spaces
// outside any repo after the machine's repos.
// `rows`: one per space, in the real order: { w: the space, g: its place's git or null,
// outside, pending: its `standing` }. While a space is pending nothing on its machine goes
// last: guessing would shuffle spaces as the answers arrive.
export function visualOrder(rows) {
  const mains = new Set(rows.filter((r) => r.g && !r.g.linked).map((r) => r.g.repo));
  const nested = (r) => Boolean(r.g?.linked) && mains.has(r.g.repo);
  const machine = (r) => r.w.machine ?? null;
  const out = [];
  const placed = new Set(); // repos whose worktrees are listed (under the first of its spaces)
  for (const m of new Set(rows.map(machine))) {
    const mine = rows.filter((r) => machine(r) === m);
    const known = mine.every((r) => !r.pending);
    const last = (r) => known && r.outside;
    for (const r of mine) {
      if (nested(r) || last(r)) continue;
      out.push({ ...r, nested: false });
      if (!r.g || r.g.linked || placed.has(r.g.repo)) continue;
      placed.add(r.g.repo);
      for (const k of rows) if (nested(k) && k.g.repo === r.g.repo) out.push({ ...k, nested: true });
    }
    for (const r of mine.filter(last)) out.push({ ...r, nested: false });
  }
  return out;
}

// The key a repo's fold is kept by: the space's machine, empty for this computer, and the
// repo's own git folder, from `g`, a place's repo as `gitInfo` names it. Every checkout of the
// repo has it, and it is the same after a restart.
export function groupKey(g) {
  const [machine, folder] = JSON.parse(g.repo);
  return JSON.stringify([machine ?? "", folder]);
}

// The cards drawn for a set of folds. A repo's card with worktree cards nested under it
// (`visualOrder`) heads their group: `group` on its row is the key of the group's fold
// (`groupKey`), the number of cards under it, and whether it is in `folded`. A folded group
// draws its parent's card alone, with the rows it hides in `hidden`, in order; `hidden` is
// empty on every other card. The order of the spaces is not touched. The rail draws every
// space, whatever is folded, and heads no group.
// `lit`: the card drawn as the shown space's, which is a folded parent's in the place of the
// space it hides.
// `rows`: as `visualOrder` gives them, each handed back whole. A nested row comes right after
// its repo's card or another nested row of the same repo, so it is under the last card drawn
// that is not nested.
export function drawnCards({ rows, folded, rail = false }) {
  const card = (r) => ({ ...r, hidden: [], lit: Boolean(r.w.active) });
  if (rail) return rows.map(card);
  const cards = [];
  let head = null;
  for (const r of rows) {
    if (!r.nested) {
      head = card(r);
      cards.push(head);
      continue;
    }
    if (!head.group) {
      const key = groupKey(head.g);
      head.group = { key, size: 0, folded: folded.has(key) };
    }
    head.group.size++;
    if (!head.group.folded) {
      cards.push(card(r));
      continue;
    }
    head.hidden.push(r);
    head.lit ||= Boolean(r.w.active);
  }
  return cards;
}

// Which folded group to unfold as the shown space changes: the one that hides the space now
// shown, so its card comes into view. The decision is made once for each change of the shown
// space (`last`: the one it was last made for), so a group folded while one of its spaces is
// shown stays folded. It waits until the shown space has a row whose git has answered, or been
// given up on: a new space is drawn under its repo's card only then. The first space seen, as
// after a reload or a restart, unfolds nothing. Gives the group's key or null, and the shown
// space the decision now stands for.
// `rows`: as `visualOrder` gives them; `folded`: as `drawnCards` takes it.
export function reveal({ shown, last, rows, folded }) {
  const row = rows.find((r) => r.w.id === shown);
  if (!row || row.pending || shown === last) return { unfold: null, last };
  const key = last !== undefined && row.nested ? groupKey(row.g) : null;
  return { unfold: key !== null && folded.has(key) ? key : null, last: shown };
}

// The folds after a drawing, or after a click on a chevron (`hand`: the group's key, and whether
// the click folds it). The reveal for the shown space is decided first, so a fold by hand never
// comes before the decision for a change of the shown space it follows: a click can come before
// the drawing for that change, which would then undo a fold of the group the space is in. Gives
// the reveal's decision, `unfold` and `last`, and the folds after it and the click: `folded`
// itself when neither changes them. Takes what `reveal` takes.
export function foldsAfter({ shown, last, rows, folded, hand = null }) {
  const decided = reveal({ shown, last, rows, folded });
  if (decided.unfold === null && hand === null) return { ...decided, folded };
  const after = new Set(folded);
  if (decided.unfold !== null) after.delete(decided.unfold);
  if (hand?.fold) after.add(hand.key);
  else if (hand) after.delete(hand.key);
  return { ...decided, folded: after };
}

// The `+N` on a repo's card: how many of the repo's checkouts no space is in. Said once, on
// the first card drawn for the repo, from the first list its spaces' places know: one
// place's list failing does not hide the others'. A repo is one machine's (`gitInfo`), so
// a space elsewhere opens nothing here.
// `rows`: as `visualOrder` gives them. Each comes back with its `more`, 0 for nothing to say.
export function unopened(rows) {
  const said = new Set();
  return rows.map((r) => {
    if (!r.g || said.has(r.g.repo)) return { ...r, more: 0 };
    said.add(r.g.repo);
    const places = rows.filter((k) => k.g?.repo === r.g.repo).map((k) => k.g);
    const open = new Set(places.map((g) => g.top));
    const listed = places.find((g) => g.checkouts)?.checkouts ?? [];
    return { ...r, more: listed.filter((path) => !open.has(path)).length };
  });
}

// The agent a repo card's `+` starts in the worktree it makes: Claude Code, as the app's
// table starts it. Whether it is installed is not asked: that differs per machine, and
// the table is the same on all of them.
// `known`: what `knownAgents()` answered, null before it has. Gives its `name` as the +'s
// tooltip draws it and its `run`, or null: nobody to start. The run is handed on as a
// command and its arguments, so only a list of words that names a program is one.
export function worktreeAgent(known) {
  const agent = (known ?? []).find((a) => a.key === "claude");
  const run = agent?.run;
  const runs = Array.isArray(run) && run.every((word) => typeof word === "string") && Boolean(run[0]?.trim());
  return runs ? { name: plain(agent.name) || "Claude Code", run } : null;
}

// Where a card let go on another lands, as the 1-based index `space.move` takes for the
// dragged space (`from`). `order`: the real order of the space ids. `onto`: the space of the
// card it is let go on, and `hidden` the ids of the spaces that card hides when it is a folded
// parent. A card brought from above lands just below the one it is let go on, after every
// space that one hides, so a drop just below a folded parent leaves its group whole; brought
// from below, it lands just above. A folded parent dragged is moved alone: its spaces follow it
// by the moves that keep worktrees under their repo (`visualOrder`, `plannedMoves`).
export function dropPlace({ order, from, onto, hidden }) {
  const to = order.indexOf(onto);
  const last = order.indexOf(from) < to ? Math.max(to, ...hidden.map((id) => order.indexOf(id))) : to;
  return last + 1;
}

// The `space.move` calls that turn the real order into the drawn one, none when they
// already match. `order`, `target`: the same space ids; one only `target` has is not a
// space to move. Each index is 1-based and counts the moves before it as done.
export function plannedMoves(order, target) {
  const now = [...order];
  const moves = [];
  target.filter((id) => now.includes(id)).forEach((id, i) => {
    const from = now.indexOf(id);
    if (from === i) return;
    moves.push({ id, index: i + 1 });
    now.splice(i, 0, now.splice(from, 1)[0]);
  });
  return moves;
}
