import { PLAIN, drawnOf, hiddenBefore, marksOf, plain, seen, unended } from "./diff.js";
import { colorHunk, languageOf } from "./tokens.js";

export const HEIGHT = { file: 38, gap: 28, note: 40, end: 14, space: 8, write: 128, pad: 8 };

const WIDE = /[\u1100-\u115f\u2e80-\ua4cf\uac00-\ud7a3\uf900-\ufaff\ufe30-\ufe6f\uff01-\uff60\uffe0-\uffe6\p{Emoji_Presentation}]/u;
const ON_ANOTHER = /\p{M}|\u200d/u;
const KNOWN = 1;
const widths = new Uint8Array(0x110000);
const measured = (letter) => (WIDE.test(letter) ? 2 : ON_ANOTHER.test(letter) ? 0 : 1);
const cells = (code) => (widths[code] ||= KNOWN + measured(String.fromCodePoint(code))) - KNOWN;
const unitsOf = (code) => (code > 0xffff ? 2 : 1);

export const columnsOf = (text) => {
  if (PLAIN.test(text)) return text.length;
  let sum = 0;
  for (let at = 0, code; at < text.length; at += unitsOf(code)) { code = text.codePointAt(at); sum += cells(code); }
  return sum;
};

export const hangOf = (text, columns) => Math.min(text.search(/\S|$/) + 2, columns >> 1);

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
      const code = text.codePointAt(end);
      used += cells(code);
      if (used > room && end > start) break;
      end += unitsOf(code);
    }
    if (end >= text.length) return starts;
    const space = text.lastIndexOf(" ", end - 1) + 1;
    if (space > start + (end - start) * 0.6) end = space;
    starts.push(end);
    start = end;
  }
};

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

const MS_A_FRAME = 3;
const MOST_COLORED = 6000;

const NONE = [];

export const colorsAt = ({ hunk, at }) => hunk.colors?.spans[at] ?? NONE;

export const piecesAt = (row) => {
  const colors = colorsAt(row);
  const marks = row.line.marks ?? NONE;
  if (row.pieces?.colors !== colors || row.pieces.marks !== marks) row.pieces = { colors, marks, rows: piecesOf(drawnOf(row.line), row.starts, colors, marks, row.hang) };
  return row.pieces.rows;
};

export const readColors = (rows, most = MS_A_FRAME) => {
  const started = Date.now();
  const isOver = () => Date.now() - started >= most;
  for (const { kind, file, hunk, line, at } of rows) {
    if (kind !== "line") continue;
    if (hunk.lines.length <= MOST_COLORED) {
      hunk.colors ??= colorHunk(hunk.lines, languageOf(file.path));
      const { spans, read } = hunk.colors;
      while (spans.length <= at) {
        if (isOver()) return false;
        read(spans.length + 1);
      }
    }
    if (line.marks) continue;
    if (isOver()) return false;
    marksOf(line);
  }
  return true;
};

export const spotOf = (line) => (line.kind === "-" ? `-${line.old}` : `+${line.now}`);
const sideOf = (comment) => (comment.side === "-" ? "-" : "+");
const on = (line, side) => (side === "-" ? (line.kind === "-" ? line.old : null) : line.now);

export const keyOf = ({ path, nth }) => (nth ? `/${nth}/${path}` : path);

export const entryOf = (files, { path, side }) => {
  const entries = files.filter((file) => file.path === path);
  return entries.find(({ status }) => status !== (side === "-" ? "A" : "D")) ?? entries[0];
};

const own = (map, key) => (Object.hasOwn(map, key) ? map[key] : undefined);

export const viewOfFile = (file, viewed) => { const mark = own(viewed, keyOf(file)); return mark === undefined ? null : mark === file.print ? "viewed" : "changed"; };

const isNewText = ({ status, binary, late }) => status === "A" && !binary && !late;
const linesIn = ({ hunks }) => hunks.flatMap(({ lines }) => lines);
const isSameText = (was, is) => was.length === is.length && was.every(({ text, bare }, n) => unended(text) === unended(is[n].text) && bare === is[n].bare);
const isStill = (was, is) => isNewText(was) && isNewText(is) && isSameText(linesIn(was), linesIn(is));

export const marksNow = (marks, files, isWork, before) => Object.fromEntries(Object.entries(marks).flatMap(([key, mark]) => {
  const [was, is] = [before.get(key), files.get(key)];
  if (!is) return isWork ? [] : [[key, mark]];
  return [[key, mark !== is.print && mark === was?.print && isStill(was, is) ? is.print : mark]];
}));

export const isFolded = (file, { folded, viewed }) => own(folded, keyOf(file)) ?? (viewOfFile(file, viewed) === "viewed" || file.generated || file.add + file.del > 1500);

export const noteOf = (file) => {
  if (file.late) return "A large change, not read yet.";
  if (file.undone) return "What is staged here is no longer on disk.";
  if (file.binary) return "Not text, so there is nothing to compare.";
  if (file.hunks.length) return null;
  if (file.mode) return `Mode ${file.mode}.`;
  if (file.status === "R") return `Renamed from ${seen(file.from)}, nothing else changed.`;
  return "An empty file.";
};

export const canDiscard = (file) => !file.conflict && (file.fresh === true || (!file.late && file.hunks.length > 0));

export const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

const notShown = (dropped) => `${dropped} new not shown`;

export const commitWords = (files, dropped) => {
  const staged = files.filter((file) => file.staged).length;
  return staged ? `Commit ${staged} staged` : `Commit all ${files.length + dropped}`;
};

export const inOneLine = (text) => text.split("\n").map((line) => line.trim()).filter(Boolean).join("  ");

export const emptyWords = (kind, dropped) => (dropped ? notShown(dropped) : kind === "work" ? "Everything is committed" : "No changes here");

export const overviewOf = (files, dropped = 0) => {
  const count = (status) => files.filter((file) => file.status === status).length;
  const facts = [];
  const say = (n, one, many = `${one}s`) => { if (n) facts.push({ text: `${n} ${n === 1 ? one : many}`, tone: "plain" }); };
  say(count("M"), "changed", "changed");
  say(count("A"), "new", "new");
  if (dropped) facts.push({ text: notShown(dropped), tone: "look" });
  say(count("D"), "removed", "removed");
  say(count("R") + count("C"), "renamed", "renamed");
  const flag = (found, text, tone) => { if (found.length) facts.push({ text: found.length === 1 ? text : `${text} (${found.length})`, tone, file: found[0] }); };
  flag(files.filter((file) => file.conflict), "Conflict", "bad");
  flag(files.filter((file) => file.isSecret && file.status !== "D"), "May hold a secret", "bad");
  flag(files.filter((file) => file.isDependency), "Dependencies", "look");
  const tests = files.filter((file) => file.isTest);
  if (tests.length) flag(tests, "Tests changed", "good");
  else if (files.some((file) => file.isCode)) facts.push({ text: "No test changed", tone: "look" });
  return { add: files.reduce((sum, file) => sum + file.add, 0), del: files.reduce((sum, file) => sum + file.del, 0), facts };
};

export const layoutOf = (files, { folded = {}, viewed = {}, comments = [], writing = null, columns, line, noteColumns = columns, top = 0 }) => {
  const rows = [];
  const push = (row) => rows.push(row);
  if (top > 0) push({ key: "top", kind: "top", file: null, h: top });
  let write = null;
  const box = (file) => { write = rows.length; push({ key: "w", kind: "write", file, h: HEIGHT.write }); };
  const boxed = writing && entryOf(files, writing);
  if (writing && !boxed) box(null);
  const entries = new Map(comments.map((one) => [one, entryOf(files, one)]));
  const heads = [];
  for (const file of files) {
    heads.push(rows.length);
    const name = keyOf(file);
    push({ key: `f:${name}`, kind: "file", file, h: HEIGHT.file });
    const mine = comments.filter((one) => entries.get(one) === file);
    const comment = (one) => push({ key: `c:${one.id}`, kind: "comment", file, comment: one, wraps: one.text.split("\n").flatMap((part) => { const starts = wrapAt(part, noteColumns); return starts.map((start, i) => part.slice(start, starts[i + 1])); }), h: 0 });
    const after = (one) => { if (one) { comment(one); rows.at(-1).h = rows.at(-1).wraps.length * 18 + 44; } };
    if (!isFolded(file, { folded, viewed })) {
      const note = noteOf(file);
      const loose = new Set(mine);
      let isBoxed = boxed !== file;
      if (note) push({ key: `n:${name}`, kind: "note", file, text: note, h: HEIGHT.note });
      file.hunks.forEach((hunk, i) => {
        push({ key: `g:${name}:${i}`, kind: "gap", file, hunk, i, hidden: hiddenBefore(file, i), h: HEIGHT.gap });
        hunk.lines.forEach((one, at) => {
          const text = drawnOf(one);
          const hang = hangOf(text, columns);
          const starts = wrapAt(text, columns, hang);
          push({ key: `l:${name}:${spotOf(one)}`, kind: "line", file, hunk, i, line: one, at, starts, hang, h: starts.length * line });
          for (const each of mine) if (!each.lost && on(one, sideOf(each)) === each.to) { after(each); loose.delete(each); }
          if (!isBoxed && !writing.lost && on(one, sideOf(writing)) === writing.to) { isBoxed = true; box(file); }
        });
      });
      const last = file.hunks.at(-1);
      const tail = last && !last.last && file.status !== "D" && file.status !== "A" && last.lines.slice(-3).every((one) => one.kind === " ") && last.lines.length > 2;
      if (tail) push({ key: `t:${name}`, kind: "tail", file, i: file.hunks.length - 1, h: HEIGHT.gap });
      for (const each of loose) after(each);
      if (!isBoxed) box(file);
    }
    push({ key: `e:${name}`, kind: "end", file, h: isFolded(file, { folded, viewed }) ? HEIGHT.space : HEIGHT.end });
  }
  const tops = new Array(rows.length + 1);
  tops[0] = 0;
  for (let i = 0; i < rows.length; i++) tops[i + 1] = tops[i] + rows[i].h;
  return { rows, tops, heads, write, total: tops[rows.length] };
};

export const rowAt = ({ rows, tops }, y) => {
  let low = 0;
  let high = rows.length - 1;
  while (low < high) {
    const middle = (low + high + 1) >> 1;
    if (tops[middle] <= y) low = middle; else high = middle - 1;
  }
  return low;
};

export const keepPlace = (before, after, top) => {
  if (!before?.rows.length || !after.rows.length || top <= 0) return 0;
  const i = rowAt(before, top);
  const into = top - before.tops[i];
  const places = new Map(after.rows.map((row, at) => [row.key, at]));
  const same = places.get(before.rows[i].key);
  if (same !== undefined) return after.tops[same] + Math.min(into, after.rows[same].h - 1);
  const path = before.rows[i].file?.path;
  if (path === undefined) return 0;
  for (let at = i; at >= 0 && before.rows[at].file?.path === path; at--) {
    const found = places.get(before.rows[at].key);
    if (found !== undefined) return after.tops[found];
  }
  const next = after.heads.find((head) => after.rows[head].file.path > path);
  return next === undefined ? after.total : after.tops[next];
};

export const keyboardFor = ({ tab, shown, focused, has, last, boxes }) => {
  if (tab !== shown || !focused || has) return null;
  if (boxes.includes(last)) return last;
  return last === "message" ? null : "page";
};

export const isUncovered = (status) => {
  if (status?.code !== 0) return false;
  try {
    const { overlays } = JSON.parse(status.stdout);
    return Array.isArray(overlays) && overlays.every((name) => name === "toast");
  } catch { return false; }
};

export const scopesOf = (base, commits) => [{ kind: "work" }, ...(base === null ? [] : [{ kind: "branch" }]), ...commits.map(({ id }) => ({ kind: "commit", id }))];

export const stepScope = (scopes, from, by) => {
  const at = scopes.findIndex((one) => one.kind === from.kind && one.id === from.id);
  return scopes[Math.max(0, Math.min(scopes.length - 1, at + by))];
};

export const leftAt = ({ rows, tops }, { key, into }) => {
  const at = rows.findIndex((row) => row.key === key);
  return at < 0 ? null : tops[at] + into;
};

export const settle = (comments, files) => comments.map((comment) => {
  const file = entryOf(files, comment);
  const side = sideOf(comment);
  const lines = file?.hunks.flatMap((hunk) => hunk.lines).filter((line) => on(line, side) !== null) ?? [];
  if (file?.late) return comment;
  const size = comment.code.length;
  let best = null;
  for (let i = 0; size > 0 && i + size <= lines.length; i++) {
    if (!comment.code.every((text, at) => lines[i + at].text === text)) continue;
    const from = on(lines[i], side);
    if (on(lines[i + size - 1], side) - from !== size - 1) continue;
    if (best === null || Math.abs(from - comment.from) < Math.abs(best - comment.from)) best = from;
  }
  return best === null ? { ...comment, lost: true } : { ...comment, lost: false, from: best, to: best + size - 1 };
});

export const codeAt = (file, side, from, to) => file.hunks.flatMap((hunk) => hunk.lines).filter((line) => { const n = on(line, side); return n !== null && n >= from && n <= to; }).map((line) => line.text);

const placeOf = ({ path, side, from, to }) => `${seen(path)}:${from === to ? from : `${from}-${to}`}${side === "-" ? " (removed lines, by their old numbers)" : ""}`;

export const nameOf = (name) => { const word = seen(name).replace(/\s/g, "␣"); return word.length > 60 ? `${word.slice(0, 60)}…` : word; };

export const messageOf = (comments, scope) => {
  const ordered = [...comments].sort((a, b) => (a.path === b.path ? a.from - b.from : a.path < b.path ? -1 : 1));
  const many = ordered.length > 1;
  const parts = ordered.map((comment, i) => {
    const code = comment.code.length > 12 ? [...comment.code.slice(0, 11), "..."] : comment.code;
    return [`${many ? `${i + 1}. ` : ""}${placeOf(comment)}`, ...code.map((text) => `> ${plain(text)}`), comment.text].join("\n");
  });
  return [`Review ${many ? `comments (${ordered.length})` : "comment"} on ${scope}:`, ...parts].join("\n\n");
};

export const squaresOf = (add, del) => {
  const sum = add + del;
  if (sum === 0) return [0, 0];
  const lit = Math.min(5, sum < 5 ? sum : 5);
  const green = Math.round((add / sum) * lit);
  return add > 0 && green === 0 ? [1, lit - 1] : del > 0 && green === lit && lit > 1 ? [lit - 1, 1] : [green, lit - green];
};

export const nextToView = (files, viewed, key) => {
  const at = files.findIndex((file) => keyOf(file) === key);
  return [...files.slice(at + 1), ...files.slice(0, at + 1)].find((file) => viewOfFile(file, viewed) !== "viewed") ?? null;
};

export const splitPath = (name) => { const at = name.lastIndexOf("/") + 1; return [name.slice(0, at), name.slice(at)]; };

export const agoOf = (seconds, now) => {
  const past = Math.max(0, now - seconds);
  if (past < 60) return "now";
  if (past < 3600) return `${Math.floor(past / 60)}m`;
  if (past < 86400) return `${Math.floor(past / 3600)}h`;
  return `${Math.floor(past / 86400)}d`;
};
