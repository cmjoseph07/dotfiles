// What the pane shows and where, from the files read: no herdr or gpui-kit import, so Node can test it.

import { drawnOf, hiddenBefore, plain, seen } from "./diff.js";
import { colorHunk, languageOf } from "./tokens.js";

// The height of each kind of row, in px. A line's is the font's, times the rows its text wraps to.
export const HEIGHT = { file: 38, gap: 28, note: 40, end: 14, space: 8, write: 128, pad: 8 };

const WIDE = /[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe6f\uff01-\uff60\uffe0-\uffe6\p{Emoji_Presentation}]/u;
const PLAIN = /^[\u0020-\u024f\u2010-\u2027\u2190-\u21ff\u2500-\u25ff]*$/;
const cells = (letter) => (WIDE.test(letter) ? 2 : /\p{M}|\u200d/u.test(letter) ? 0 : 1);

/** How many columns a text takes in a font of one width. */
export const columnsOf = (text) => (PLAIN.test(text) ? text.length : [...text].reduce((sum, letter) => sum + cells(letter), 0));

/** How far in the rows a line of code wraps to stand: under its own start and a little more. */
export const hangOf = (text, columns) => Math.min(text.search(/\S|$/) + 2, columns >> 1);

/** Where a text wraps to fit the columns: the start of each row, a word kept whole where one ends late in the row.
 *  Every row but the first stands `hang` columns in. */
export const wrapAt = (text, columns, hang = 0) => {
  const starts = [0];
  if (columnsOf(text) <= columns) return starts;
  const plain = PLAIN.test(text);
  let start = 0;
  for (;;) {
    const room = start === 0 ? columns : columns - hang;
    let end = start;
    if (plain) end = Math.min(text.length, start + room);
    else for (let used = 0; end < text.length;) {
      const letter = String.fromCodePoint(text.codePointAt(end));
      used += cells(letter);
      if (used > room && end > start) break;
      end += letter.length;
    }
    if (end >= text.length) return starts;
    const space = text.lastIndexOf(" ", end - 1) + 1;
    if (space > start + (end - start) * 0.6) end = space;
    starts.push(end);
    start = end;
  }
};

/** A line's text in pieces of one look each, row by row: `at` is the column a piece starts in. */
export const piecesOf = (text, starts, spans, marks, hang = 0) => {
  const cuts = new Set([0, text.length, ...starts]);
  for (const [a, b] of spans) { cuts.add(a); cuts.add(b); }
  for (const [a, b] of marks) { cuts.add(Math.min(a, text.length)); cuts.add(Math.min(b, text.length)); }
  const edges = [...cuts].sort((a, b) => a - b);
  const rows = starts.map(() => []);
  let row = 0;
  let at = 0;
  let span = 0;
  let mark = 0;
  for (let i = 0; i + 1 < edges.length; i++) {
    const [a, b] = [edges[i], edges[i + 1]];
    while (row + 1 < starts.length && starts[row + 1] <= a) { row++; at = hang; }
    while (span < spans.length && spans[span][1] <= a) span++;
    while (mark < marks.length && marks[mark][1] <= a) mark++;
    const kind = span < spans.length && spans[span][0] <= a ? spans[span][2] : null;
    const marked = mark < marks.length && marks[mark][0] <= a;
    const part = text.slice(a, b);
    const width = columnsOf(part);
    const last = rows[row].at(-1);
    if (last && last.kind === kind && last.marked === marked) { last.text += part; last.width += width; }
    else rows[row].push({ at, width, text: part, kind, marked });
    at += width;
  }
  return rows;
};

// The lines whose colors a frame has time to read, some 3 ms of them, and the most a hunk with colors has: one with
// more is no code a person reads, and its end would be long in coming.
const AT_ONCE = 120;
const MOST_COLORED = 6000;

const NONE = [];

/** The colors of a row's line, or none while they are not read. */
export const colorsAt = ({ hunk, at }) => hunk.colors?.spans[at] ?? NONE;

/** The pieces of a row's line. They are made once for the colors it has, as they take most of a frame's time and every
 *  frame draws them. */
export const piecesAt = (row) => {
  const colors = colorsAt(row);
  if (row.pieces?.colors !== colors) row.pieces = { colors, rows: piecesOf(drawnOf(row.line), row.starts, colors, row.line.marks ?? [], row.hang) };
  return row.pieces.rows;
};

/** Reads on in the colors of the rows that are to be drawn, `most` lines of them. A line is reached over those that
 *  stand before it in its hunk, as a comment may begin there, so a view that jumps far into a long hunk has its colors
 *  some frames later. Gives whether the rows have all theirs. */
export const readColors = (rows, most = AT_ONCE) => {
  let left = most;
  for (const { kind, file, hunk, at } of rows) {
    if (kind !== "line" || hunk.lines.length > MOST_COLORED) continue;
    hunk.colors ??= colorHunk(hunk.lines, languageOf(file.path));
    const { spans, read } = hunk.colors;
    const has = spans.length;
    read(Math.min(at + 1, has + left));
    left -= spans.length - has;
    if (at >= spans.length) return false;
  }
  return true;
};

/** A line's name in its file: the side it is on and its number there. */
export const spotOf = (line) => (line.kind === "-" ? `-${line.old}` : `+${line.now}`);
const sideOf = (comment) => (comment.side === "-" ? "-" : "+");
const on = (line, side) => (side === "-" ? (line.kind === "-" ? line.old : null) : line.now);

// A file may be named as something every object has.
const own = (map, key) => (Object.hasOwn(map, key) ? map[key] : undefined);

/** Whether a file is folded: as the person set it, else a viewed one, a generated one and one with very many lines. */
export const isFolded = (file, { folded, viewed }) => own(folded, file.path) ?? (own(viewed, file.path) === file.print || file.generated || file.add + file.del > 1500);

/** "viewed" for a file as it was when it was marked, "changed" for one that is another since, else null. */
export const viewOfFile = (file, viewed) => { const print = own(viewed, file.path); return print === undefined ? null : print === file.print ? "viewed" : "changed"; };

/** What stands in the place of a file's lines when it has none to show. */
export const noteOf = (file) => {
  if (file.late) return "A large change, not read yet.";
  if (file.undone) return "What is staged here is no longer on disk.";
  if (file.binary) return "Not text, so there is nothing to compare.";
  if (file.hunks.length) return null;
  if (file.mode) return `Mode ${file.mode}.`;
  if (file.status === "R") return `Renamed from ${seen(file.from)}, nothing else changed.`;
  return "An empty file.";
};

/** Whether a file's changes can be thrown away. Git's patch says nothing of one that is no text, and one in conflict is
 *  two changes in one; a new file goes away whole, whatever it is. */
export const canDiscard = (file) => !file.conflict && (file.fresh === true || (!file.late && file.hunks.length > 0));

const TEST = /(^|[/._-])(tests?|specs?|__tests__)([/._-]|$)/i;
const DEPENDS = /(^|\/)(package\.json|requirements[^/]*\.txt|pyproject\.toml|Cargo\.toml|go\.mod|Gemfile|composer\.json|[^/]+\.csproj|build\.gradle(\.kts)?|pom\.xml)$/;
const SECRET = /(^|\/)(\.env(\.(?!example|sample|template)[^/]*)?|id_(rsa|ed25519|ecdsa)|[^/]+\.(pem|key|p12|pfx)|credentials\.json)$/i;

const notShown = (dropped) => `${dropped} new not shown`;

/** What the commit button does, as it says it: with nothing staged it takes every change, those that are not on the
 *  page among them. */
export const commitWords = (files, dropped) => {
  const staged = files.filter((file) => file.staged).length;
  return staged ? `Commit ${staged} staged` : `Commit all ${files.length + dropped}`;
};

/** What a page with no file on it says. */
export const emptyWords = (kind, dropped) => (dropped ? notShown(dropped) : kind === "work" ? "Everything is committed" : "No changes here");

/** What a person wants to know of a change before its lines: how much of what, and what stands out. Each fact has a
 *  tone, and the path of the file it is about where it is one. `dropped` is how many new files are not on the page. */
export const overviewOf = (files, dropped = 0) => {
  const count = (status) => files.filter((file) => file.status === status).length;
  const facts = [];
  const say = (n, one, many = `${one}s`) => { if (n) facts.push({ text: `${n} ${n === 1 ? one : many}`, tone: "plain" }); };
  say(count("M"), "changed", "changed");
  say(count("A"), "new", "new");
  if (dropped) facts.push({ text: notShown(dropped), tone: "look" });
  say(count("D"), "removed", "removed");
  say(count("R") + count("C"), "renamed", "renamed");
  const flag = (found, text, tone) => { if (found.length) facts.push({ text: found.length === 1 ? text : `${text} (${found.length})`, tone, path: found[0].path }); };
  flag(files.filter((file) => file.conflict), "Conflict", "bad");
  flag(files.filter((file) => SECRET.test(file.path) && file.status !== "D"), "May hold a secret", "bad");
  flag(files.filter((file) => DEPENDS.test(file.path)), "Dependencies", "look");
  const code = files.filter((file) => languageOf(file.path) !== null && !["md", "data", "json"].includes(languageOf(file.path)) && !file.generated);
  const tests = code.filter((file) => TEST.test(file.path));
  if (tests.length) flag(tests, "Tests changed", "good");
  else if (code.length) facts.push({ text: "No test changed", tone: "look" });
  return { add: files.reduce((sum, file) => sum + file.add, 0), del: files.reduce((sum, file) => sum + file.del, 0), facts };
};

/** The rows of the pane from its top, each with its height, and where each starts. `top` is the height of what
 *  stands over the first file. */
export const layoutOf = (files, { folded = {}, viewed = {}, comments = [], writing = null, columns, line, noteColumns = columns, top = 0 }) => {
  const rows = [];
  const push = (row) => rows.push(row);
  if (top > 0) push({ key: "top", kind: "top", file: null, h: top });
  // The box a comment is written in is on the page wherever its code went, as the words in it are nowhere else: at its
  // line, else at its file's end, and over the first file where its own is no longer there.
  let write = null;
  const box = (file) => { write = rows.length; push({ key: "w", kind: "write", file, h: HEIGHT.write }); };
  if (writing && !files.some((file) => file.path === writing.path)) box(null);
  const heads = [];
  for (const file of files) {
    heads.push(rows.length);
    push({ key: `f:${file.path}`, kind: "file", file, h: HEIGHT.file });
    const mine = comments.filter((comment) => comment.path === file.path);
    const comment = (one) => push({ key: `c:${one.id}`, kind: "comment", file, comment: one, wraps: one.text.split("\n").flatMap((part) => { const starts = wrapAt(part, noteColumns); return starts.map((start, i) => part.slice(start, starts[i + 1])); }), h: 0 });
    const after = (one) => { if (one) { comment(one); rows.at(-1).h = rows.at(-1).wraps.length * 18 + 44; } };
    if (!isFolded(file, { folded, viewed })) {
      const note = noteOf(file);
      const loose = new Set(mine);
      let boxed = writing?.path !== file.path;
      if (note) push({ key: `n:${file.path}`, kind: "note", file, text: note, h: HEIGHT.note });
      file.hunks.forEach((hunk, i) => {
        push({ key: `g:${file.path}:${i}`, kind: "gap", file, hunk, i, hidden: hiddenBefore(file, i), h: HEIGHT.gap });
        hunk.lines.forEach((one, at) => {
          const text = drawnOf(one);
          const hang = hangOf(text, columns);
          const starts = wrapAt(text, columns, hang);
          push({ key: `l:${file.path}:${spotOf(one)}`, kind: "line", file, hunk, i, line: one, at, starts, hang, h: starts.length * line });
          for (const each of mine) if (!each.lost && on(one, sideOf(each)) === each.to) { after(each); loose.delete(each); }
          if (!boxed && !writing.lost && on(one, sideOf(writing)) === writing.to) { boxed = true; box(file); }
        });
      });
      const last = file.hunks.at(-1);
      const tail = last && !last.last && file.status !== "D" && file.status !== "A" && last.lines.slice(-3).every((one) => one.kind === " ") && last.lines.length > 2;
      if (tail) push({ key: `t:${file.path}`, kind: "tail", file, i: file.hunks.length - 1, h: HEIGHT.gap });
      // One whose code is gone stands at the file's end, where it can be read and put away.
      for (const each of loose) after(each);
      if (!boxed) box(file);
    }
    push({ key: `e:${file.path}`, kind: "end", file, h: isFolded(file, { folded, viewed }) ? HEIGHT.space : HEIGHT.end });
  }
  const tops = new Array(rows.length + 1);
  tops[0] = 0;
  for (let i = 0; i < rows.length; i++) tops[i + 1] = tops[i] + rows[i].h;
  return { rows, tops, heads, write, total: tops[rows.length] };
};

/** The row at a height from the top: the last one that starts at it or over it. */
export const rowAt = ({ rows, tops }, y) => {
  let low = 0;
  let high = rows.length - 1;
  while (low < high) {
    const middle = (low + high + 1) >> 1;
    if (tops[middle] <= y) low = middle; else high = middle - 1;
  }
  return low;
};

/** Where the view is to stand in a new layout so that what was at its top still is: the row's place when it is still
 *  there, else its file's, else the top nearest to where it was. */
export const keepPlace = (before, after, top) => {
  if (!before?.rows.length || !after.rows.length || top <= 0) return 0;
  const i = rowAt(before, top);
  const into = top - before.tops[i];
  const places = new Map(after.rows.map((row, at) => [row.key, at]));
  const same = places.get(before.rows[i].key);
  if (same !== undefined) return after.tops[same] + Math.min(into, after.rows[same].h - 1);
  const path = before.rows[i].file?.path;
  if (path === undefined) return 0;
  // The nearest row over it that is still there, in the same file.
  for (let at = i; at >= 0 && before.rows[at].file?.path === path; at--) {
    const found = places.get(before.rows[at].key);
    if (found !== undefined) return after.tops[found];
  }
  const next = after.heads.find((head) => after.rows[head].file.path > path);
  return next === undefined ? after.total : after.tops[next];
};

/** What on the page is to take the keyboard, asked before each try: the box that had it last, where that is still
 *  there, else the page itself. Null where it is none of the page's: while another tab than the page's is shown, as the
 *  pane that is found is that tab's, while another pane has it, and once the page or a box of its has it. The commit box
 *  goes with the last change and is back with the next one, so the keyboard waits for it: what is typed on would work the
 *  page. */
export const keyboardFor = ({ tab, shown, focused, has, last, boxes }) => {
  if (tab !== shown || !focused || has) return null;
  if (boxes.includes(last)) return last;
  return last === "message" ? null : "page";
};

/** Whether Herdr shows nothing over the page, by a run of `herdr-app status` that has ended, null where there was none.
 *  A toast is told of too, and takes no keys. */
export const isUncovered = (status) => {
  if (status?.code !== 0) return false;
  try {
    const { overlays } = JSON.parse(status.stdout);
    return Array.isArray(overlays) && overlays.every((name) => name === "toast");
  } catch { return false; }
};

/** What can be looked at, in the order its list has it. */
export const scopesOf = (base, commits) => [{ kind: "work" }, ...(base === null ? [] : [{ kind: "branch" }]), ...commits.map(({ id }) => ({ kind: "commit", id }))];

/** The scope so many places on in the list, or the one at its end. The list starts at its top for one that is not in it. */
export const stepScope = (scopes, from, by) => {
  const at = scopes.findIndex((one) => one.kind === from.kind && one.id === from.id);
  return scopes[Math.max(0, Math.min(scopes.length - 1, at + by))];
};

/** Where the view stands to show a page as it was left: at the row that was at its top, as far into it, or null where
 *  that row is no more. */
export const leftAt = ({ rows, tops }, { key, into }) => {
  const at = rows.findIndex((row) => row.key === key);
  return at < 0 ? null : tops[at] + into;
};

/** The comments as the files are now. One whose code moved goes with it, and one whose code is no longer there is
 *  marked lost: what it asked for may be done. */
export const settle = (comments, files) => comments.map((comment) => {
  const file = files.find((one) => one.path === comment.path);
  const side = sideOf(comment);
  const lines = file?.hunks.flatMap((hunk) => hunk.lines).filter((line) => on(line, side) !== null) ?? [];
  if (file?.late) return comment;
  const size = comment.code.length;
  let best = null;
  for (let i = 0; i + size <= lines.length; i++) {
    if (!comment.code.every((text, at) => lines[i + at].text === text)) continue;
    const from = on(lines[i], side);
    if (on(lines[i + size - 1], side) - from !== size - 1) continue;
    if (best === null || Math.abs(from - comment.from) < Math.abs(best - comment.from)) best = from;
  }
  return best === null ? { ...comment, lost: true } : { ...comment, lost: false, from: best, to: best + size - 1 };
});

/** The lines of a file from one place to another on a side, as a comment keeps them. */
export const codeAt = (file, side, from, to) => file.hunks.flatMap((hunk) => hunk.lines).filter((line) => { const n = on(line, side); return n !== null && n >= from && n <= to; }).map((line) => line.text);

const placeOf = ({ path, side, from, to }) => `${seen(path)}:${from === to ? from : `${from}-${to}`}${side === "-" ? " (removed lines, by their old numbers)" : ""}`;

/** The name of a branch as one short word: a stranger picks it, and it stands among the words an agent is sent. */
export const nameOf = (name) => { const word = seen(name).replace(/\s/g, "␣"); return word.length > 60 ? `${word.slice(0, 60)}…` : word; };

/** The comments as one message for an agent: each with its place and the code it is about. */
export const messageOf = (comments, scope) => {
  const ordered = [...comments].sort((a, b) => (a.path === b.path ? a.from - b.from : a.path < b.path ? -1 : 1));
  const many = ordered.length > 1;
  const parts = ordered.map((comment, i) => {
    const code = comment.code.length > 12 ? [...comment.code.slice(0, 11), "..."] : comment.code;
    return [`${many ? `${i + 1}. ` : ""}${placeOf(comment)}`, ...code.map((text) => `> ${plain(text)}`), comment.text].join("\n");
  });
  return [`Review ${many ? `comments (${ordered.length})` : "comment"} on ${scope}:`, ...parts].join("\n\n");
};

/** The share of green in the five squares beside a file's counts, as [green, red]. */
export const squaresOf = (add, del) => {
  const sum = add + del;
  if (sum === 0) return [0, 0];
  const lit = Math.min(5, sum < 5 ? sum : 5);
  const green = Math.round((add / sum) * lit);
  return add > 0 && green === 0 ? [1, lit - 1] : del > 0 && green === lit && lit > 1 ? [lit - 1, 1] : [green, lit - green];
};

/** The next file after one that is not viewed, round to the first, or null when all are. */
export const nextToView = (files, viewed, path) => {
  const at = files.findIndex((file) => file.path === path);
  return [...files.slice(at + 1), ...files.slice(0, at + 1)].find((file) => viewOfFile(file, viewed) !== "viewed") ?? null;
};

/** A path in its folder and its name, for a row that cuts the folder first. */
export const splitPath = (path) => { const at = path.lastIndexOf("/") + 1; return [path.slice(0, at), path.slice(at)].map(seen); };

/** How long ago, in one short word. */
export const agoOf = (seconds, now) => {
  const past = Math.max(0, now - seconds);
  if (past < 60) return "now";
  if (past < 3600) return `${Math.floor(past / 60)}m`;
  if (past < 86400) return `${Math.floor(past / 3600)}h`;
  return `${Math.floor(past / 86400)}d`;
};
