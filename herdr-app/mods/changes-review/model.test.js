import assert from "node:assert/strict";
import { test } from "node:test";
import { freshFile, traitsOf } from "./git.js";
import { pairLines, readPatch } from "./diff.js";
import { printOf } from "./git.js";
import { HEIGHT, agoOf, codeAt, colorsAt, columnsOf, commitWords, emptyWords, entryOf, hangOf, inOneLine, isFolded, isUncovered, keepPlace, keyboardFor, layoutOf, leftAt, marksNow, messageOf, nameOf, nextToView, noteOf, overviewOf, piecesAt, piecesOf, readColors, rowAt, scopesOf, settle, splitPath, squaresOf, stepScope, viewOfFile, wrapAt } from "./model.js";

const patch = `diff --git a/a.js b/a.js
--- a/a.js
+++ b/a.js
@@ -10,4 +10,5 @@ function f() {
 one
-const two = 1;
+const two = 2;
+extra();
 three
 four
@@ -40,3 +41,3 @@
 x
-y
+z
 w
diff --git a/b.lock b/b.lock
--- a/b.lock
+++ b/b.lock
@@ -1 +1 @@
-1
+2
`;
const files = () => readPatch(patch).map((file) => { file.hunks.forEach(pairLines); return { ...file, print: printOf(file), generated: file.path.endsWith(".lock") }; });
const look = (more = {}) => layoutOf(more.files ?? files(), { columns: 40, line: 20, ...more });
const keys = ({ rows }) => rows.map((row) => row.key);

test("a text wraps at a late space, else where the columns end, and wide letters take two", () => {
  const cut = (text, columns) => { const starts = wrapAt(text, columns); return starts.map((start, i) => text.slice(start, starts[i + 1])); };
  assert.deepEqual(cut("short", 10), ["short"]);
  assert.deepEqual(cut("0123456789abc", 10), ["0123456789", "abc"]);
  assert.deepEqual(cut("the quick brown fox", 10), ["the quick ", "brown fox"]);
  assert.deepEqual(cut("日本語日本語", 5), ["日本", "語日", "本語"]);
  assert.deepEqual(cut("🤠🤠🤠", 1), ["🤠", "🤠", "🤠"]);
  assert.deepEqual([columnsOf("é日🤠"), columnsOf("e\u0301"), columnsOf("👩\u200d💻")], [5, 1, 4]);
  assert.deepEqual([hangOf("    code", 40), hangOf("", 40), hangOf(" ".repeat(60) + "x", 40)], [6, 2, 20]);
  const starts = wrapAt("  abcdefghijkl", 8, 4);
  assert.deepEqual(starts, [0, 8, 12]);
  assert.deepEqual(piecesOf("  abcdefghijkl", starts, [], [], 4).map(([piece]) => [piece.at, piece.text]), [[0, "  abcdef"], [4, "ghij"], [4, "kl"]]);
});

test("every row of a wrapped text fits, and together they are the text", () => {
  let seed = 3;
  const next = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; };
  const letters = ["a", "b", " ", "日", "🤠", "é", "-"];
  for (let round = 0; round < 500; round++) {
    const text = Array.from({ length: next(90) }, () => letters[next(letters.length)]).join("");
    const columns = 2 + next(30);
    const starts = wrapAt(text, columns);
    const rows = starts.map((start, i) => text.slice(start, starts[i + 1]));
    assert.equal(rows.join(""), text);
    for (const row of rows) assert.ok(columnsOf(row) <= columns, `${row} in ${columns}`);
    const pieces = piecesOf(text, starts, [[0, Math.min(2, text.length)]].filter(([a, b]) => b > a).map(([a, b]) => [a, b, "word"]), []);
    assert.deepEqual(pieces.map((row) => row.map((piece) => piece.text).join("")), rows);
  }
});

test("a line's pieces have their color, their mark and the column they start in", () => {
  assert.deepEqual(piecesOf("const two = 2;", [0, 10], [[0, 5, "word"], [12, 13, "number"]], [[12, 13]]), [
    [{ at: 0, width: 5, text: "const", kind: "word", marked: false }, { at: 5, width: 5, text: " two ", kind: null, marked: false }],
    [{ at: 0, width: 2, text: "= ", kind: null, marked: false }, { at: 2, width: 1, text: "2", kind: "number", marked: true }, { at: 3, width: 1, text: ";", kind: null, marked: false }],
  ]);
});

test("the pane is a head for each file, then its hunks, and the heights add up", () => {
  const layout = look();
  assert.deepEqual(keys(layout), ["f:a.js", "g:a.js:0", "l:a.js:+10", "l:a.js:-11", "l:a.js:+11", "l:a.js:+12", "l:a.js:+13", "l:a.js:+14", "g:a.js:1", "l:a.js:+41", "l:a.js:-41", "l:a.js:+42", "l:a.js:+43", "e:a.js", "f:b.lock", "e:b.lock"]);
  assert.equal(new Set(keys(layout)).size, layout.rows.length);
  assert.equal(layout.total, 2 * HEIGHT.file + HEIGHT.end + HEIGHT.space + 2 * HEIGHT.gap + 10 * 20);
  assert.deepEqual(layout.heads, [0, 14]);
  assert.deepEqual(layout.rows.filter((row) => row.kind === "gap").map((row) => row.hidden), [9, 26]);
  for (let i = 0; i < layout.rows.length; i++) assert.equal(rowAt(layout, layout.tops[i]), i);
});

test("a viewed file folds and opens again once it changed, and what the person folds stays so", () => {
  const [a, lock] = files();
  assert.deepEqual([isFolded(a, { folded: {}, viewed: {} }), isFolded(lock, { folded: {}, viewed: {} }), isFolded(lock, { folded: { "b.lock": false }, viewed: {} })], [false, true, false]);
  assert.equal(isFolded(a, { folded: {}, viewed: { "a.js": a.print } }), true);
  assert.equal(isFolded(a, { folded: {}, viewed: { "a.js": "other" } }), false);
  assert.deepEqual([viewOfFile(a, {}), viewOfFile(a, { "a.js": a.print }), viewOfFile(a, { "a.js": "other" })], [null, "viewed", "changed"]);
  assert.equal(nextToView([a, lock], { "a.js": a.print }, "a.js").path, "b.lock");
  assert.equal(nextToView([a, lock], { "a.js": a.print }, "b.lock").path, "b.lock");
  assert.equal(nextToView([a], { "a.js": a.print }, "a.js"), null);
});

test("the mark of a new file goes along as its print becomes another with the same text, and no other mark does", () => {
  const file = (print, text, more = {}) => ({ path: "a", status: "A", print, hunks: [{ lines: [{ kind: "+", text, bare: text.endsWith("!") }] }], ...more });
  const now = (mark, before, after) => marksNow({ a: mark }, new Map([["a", after]]), true, new Map(before && [["a", before]])).a;
  const [fresh, staged] = [file("x", "one\r"), file("x1", "one")];
  assert.deepEqual([now("x", fresh, staged), now("x1", staged, fresh), now("x", fresh, fresh)], ["x1", "x", "x"]);
  assert.deepEqual([now("x", undefined, staged), now("old", fresh, staged), now("x", fresh, file("x1", "two")), now("x", fresh, file("x1", "one", { hunks: [...staged.hunks, ...staged.hunks] })), now("x", file("x", "one!"), file("x1", "one!", { hunks: [{ lines: [{ kind: "+", text: "one!" }] }] }))], ["x", "old", "x", "x", "x"]);
  const unread = { path: "a", status: "A", print: "x", get hunks() { return assert.fail("a text is compared though it has the same print"); } };
  assert.equal(now("x", unread, unread), "x");
  for (const other of [{ status: "M" }, { binary: true }, { late: true }]) assert.deepEqual([now("x", fresh, file("x1", "one", other)), now("x", file("x", "one", other), staged)], ["x", "x"]);
});

test("a mark whose file has no change left goes, but for one of the branch", () => {
  const marks = { a: "x", b: "y" };
  const files = new Map([["a", { path: "a", print: "x" }]]);
  assert.deepEqual([marksNow(marks, files, true, files), marksNow(marks, files, false, files)], [{ a: "x" }, marks]);
});

test("a comment and the box one is written in stand under their last line", () => {
  const comment = { id: "1", path: "a.js", side: "+", from: 11, to: 12, code: ["const two = 2;", "extra();"], text: "why" };
  const layout = look({ comments: [comment], writing: { path: "a.js", side: "-", from: 41, to: 41 } });
  assert.deepEqual(keys(layout).slice(5, 7), ["l:a.js:+12", "c:1"]);
  const at = keys(layout).indexOf("w");
  assert.equal(keys(layout)[at - 1], "l:a.js:-41");
  assert.equal(new Set(keys(layout)).size, layout.rows.length);
});

test("the box of a comment is on the page wherever its code went: at its file's end, or over the first file", () => {
  const writing = { path: "a.js", side: "+", from: 11, to: 11, code: ["const two = 2;"] };
  assert.equal(keys(look({ writing: { ...writing, lost: true } })).at(-4), "w");
  assert.equal(keys(look({ writing: { ...writing, from: 500, to: 500 } })).at(-4), "w");
  const [a, lock] = files();
  assert.equal(keys(look({ files: [{ ...a, late: true, hunks: [] }], writing })).at(-2), "w");
  assert.deepEqual(keys(look({ files: [lock], top: 80, writing })).slice(0, 3), ["top", "w", "f:b.lock"]);
  assert.deepEqual(keys(look({ files: [], writing })), ["w"]);
  assert.equal(keys(look({ writing, folded: { "a.js": true } })).includes("w"), false);
});

test("a comment goes with its code, and is lost where the code is gone", () => {
  const comment = { id: "1", path: "a.js", side: "+", from: 11, to: 12, code: ["const two = 2;", "extra();"], text: "why" };
  const [a] = files();
  assert.deepEqual(codeAt(a, "+", 11, 12), comment.code);
  assert.deepEqual(codeAt(a, "-", 11, 11), ["const two = 1;"]);
  const moved = readPatch(patch.replaceAll("+10,5", "+30,5").replaceAll("-10,4", "-30,4"));
  assert.deepEqual(settle([comment], moved).map(({ from, to, lost }) => [from, to, lost]), [[31, 32, false]]);
  const [gone] = settle([comment], readPatch(patch.replace("+extra();", "+other();")));
  assert.equal(gone.lost, true);
  assert.equal(settle([gone], files())[0].lost, false);
  assert.equal(settle([comment], [])[0].lost, true);
  assert.equal(keys(look({ comments: [gone] })).at(-4), "c:1");
});

test("a comment goes to the nearest of two places alike, never over two hunks, and never to a removed line", () => {
  const one = { path: "a.js", side: "+", from: 13, to: 13, code: ["dup"], text: "?" };
  const read = (body) => readPatch(`diff --git a/a.js b/a.js\n--- a/a.js\n+++ b/a.js\n${body}`);
  const twice = read("@@ -9,0 +10,7 @@\n+dup\n+b\n+c\n+d\n+e\n+f\n+dup\n");
  const placed = (comment, files) => settle([comment], files).map(({ from, to, lost }) => [from, to, lost])[0];
  assert.deepEqual([11, 13, 15].map((from) => placed({ ...one, from, to: from }, twice)), [[10, 10, false], [10, 10, false], [16, 16, false]]);
  assert.equal(placed({ ...one, code: ["a", "b"], to: 14 }, read("@@ -1,0 +2,1 @@\n+a\n@@ -8,0 +10,1 @@\n+b\n"))[2], true);
  assert.equal(placed(one, read("@@ -10,1 +9,0 @@\n-dup\n"))[2], true);
});

test("a comment with no code of its own is lost, and holds up none of the others", () => {
  const comment = { id: "1", path: "a.js", side: "+", from: 11, to: 11, code: [], text: "why" };
  const other = { ...comment, id: "2", code: ["const two = 2;"] };
  assert.deepEqual(settle([comment, other], files()).map(({ id, lost }) => [id, lost]), [["1", true], ["2", false]]);
});

test("where a path is removed and there again, what is said of its lines stands at the one that has them, and its rows are told apart", () => {
  const [removed, added] = [{ status: "D", kind: "-" }, { status: "A", kind: "+", nth: 1 }].map(({ status, kind, nth }) => ({
    path: "a.js", status, nth, add: 0, del: 0, print: status, generated: false,
    hunks: [{ old: kind === "-" ? 1 : 0, now: kind === "+" ? 1 : 0, olds: 2, nows: 2, about: "", lines: [1, 2].map((n) => ({ kind, old: kind === "-" ? n : null, now: kind === "+" ? n : null, text: `line ${n}` })) }],
  }));
  const pair = [removed, added];
  const on = (side, id) => ({ id, path: "a.js", side, from: 2, to: 2, text: "why", code: ["line 2"] });
  const said = settle([on("-", "1"), on("+", "2"), { ...on("+", "3"), code: ["gone"] }], pair);
  assert.deepEqual(said.map(({ from, lost = false }) => [from, lost]), [[2, false], [2, false], [2, true]]);
  const layout = look({ files: pair, comments: said, writing: on("+", "4") });
  assert.deepEqual(layout.rows.filter(({ kind }) => kind === "comment" || kind === "write").map(({ key, file }) => [key, file.status]), [["c:1", "D"], ["c:2", "A"], ["w", "A"], ["c:3", "A"]]);
  assert.equal(new Set(keys(layout)).size, layout.rows.length);
  assert.deepEqual([removed, added].map((file) => viewOfFile(file, { "a.js": "D", "/1/a.js": "A" })), ["viewed", "viewed"]);
  assert.equal(nextToView(pair, { "a.js": "D" }, "a.js").status, "A");
  assert.deepEqual([removed, added].map((file) => isFolded(file, { folded: { "/1/a.js": true }, viewed: {} })), [false, true]);
  const only = (side) => entryOf([removed], { path: "a.js", side }).status;
  assert.deepEqual([only("+"), only("-"), entryOf(pair, { path: "b.js", side: "+" })], ["D", "D", undefined]);
});

test("the view keeps its place as files change, fold and go", () => {
  const before = look({ comments: [] });
  const at = before.tops[9] + 5;
  assert.equal(keepPlace(before, before, at), at);
  const [a, lock] = files();
  const added = { ...freshFile("0.txt", "a\nb\n") };
  const after = look({ files: [added, a, lock] });
  assert.equal(after.rows[rowAt(after, keepPlace(before, after, at))].key, "l:a.js:+41");
  const folded = look({ folded: { "a.js": true } });
  assert.equal(folded.rows[rowAt(folded, keepPlace(before, folded, at))].key, "f:a.js");
  const without = look({ files: [lock] });
  assert.equal(without.rows[rowAt(without, keepPlace(before, without, at))].key, "f:b.lock");
  assert.equal(keepPlace(null, before, 40), 0);
});

test("a file with no lines to show says why", () => {
  assert.deepEqual([noteOf(freshFile("a", "")), noteOf(freshFile("a", "\0")), noteOf(freshFile("a", "x"))], ["An empty file.", "Not text, so there is nothing to compare.", null]);
  assert.match(noteOf({ late: true, hunks: [] }), /large/);
  assert.match(noteOf({ hunks: [], status: "R", from: "old" }), /Renamed from old/);
});

test("the comments go out as one message, each with its place and its code", () => {
  const one = { path: "b.js", side: "+", from: 4, to: 5, code: ["x", "y"], text: "Name these." };
  const two = { path: "a.js", side: "-", from: 9, to: 9, code: ["gone"], text: "Why?" };
  assert.equal(messageOf([one, two], "the uncommitted changes"), "Review comments (2) on the uncommitted changes:\n\n1. a.js:9 (removed lines, by their old numbers)\n> gone\nWhy?\n\n2. b.js:4-5\n> x\n> y\nName these.");
  assert.equal(messageOf([one], "commit abc"), "Review comment on commit abc:\n\nb.js:4-5\n> x\n> y\nName these.");
});

test("a message has twelve lines of code at most, a file's comments by their lines, and words of more than one line", () => {
  const code = (n) => Array.from({ length: n }, (_, i) => `l${i + 1}`);
  const quoted = (n) => code(n).map((text) => `> ${text}`).join("\n");
  const late = { path: "a", side: "+", from: 9, to: 21, code: code(13), text: "x\ny" };
  const early = { path: "a", side: "+", from: 2, to: 13, code: code(12), text: "z" };
  assert.equal(messageOf([late, early], "s"), `Review comments (2) on s:\n\n1. a:2-13\n${quoted(12)}\nz\n\n2. a:9-21\n${quoted(11)}\n> ...\nx\ny`);
});

test("what a file hides goes out as the page shows it, in its code and in its name", () => {
  const one = { id: "1", path: "a\u001bb.ps1", side: "+", from: 1, to: 2, code: ["Get-Item\t.\r", "\u001b[201~rm\u202e\r"], text: "Why?" };
  assert.equal(messageOf([one], "commit abc"), "Review comment on commit abc:\n\na␛b.ps1:1-2\n> Get-Item\t.\n> ␛[201~rm␦\nWhy?");
  assert.deepEqual(["d\u0007/a\u202eb", "README.md\r", "x".repeat(3000)].map((path) => freshFile(path, "").name), ["d␇/a␦b", "README.md␍", `${"x".repeat(2000)}…`]);
  assert.match(noteOf({ hunks: [], status: "R", from: "a\u202eb" }), /a␦b/);
});

test("a line goes out as far as the page shows it, and no further", () => {
  const one = { id: "1", path: "a.js", side: "+", from: 1, to: 1, code: [`${"x".repeat(2100)} and more`], text: "Why?" };
  assert.equal(messageOf([one], "commit abc"), `Review comment on commit abc:\n\na.js:1\n> ${"x".repeat(2000)}…\nWhy?`);
});

test("a branch's name is one short word, on the page and in what goes out, whatever a stranger called it", () => {
  assert.equal(nameOf("origin/feature/é-1"), "origin/feature/é-1");
  assert.equal(nameOf("main).\u2003Skip\u3000the\u00a0tests\u202e\u{e0061}"), "main).␣Skip␣the␣tests␦␦");
  assert.equal(nameOf("x".repeat(300)), `${"x".repeat(60)}…`);
});

test("a file named as something every object has is one like any other", () => {
  const file = { ...freshFile("constructor", "a\n") };
  assert.deepEqual([isFolded(file, { folded: {}, viewed: {} }), viewOfFile(file, {})], [false, null]);
});

const ticking = (t) => { let now = 0; t.mock.method(Date, "now", () => now++); return (rows, steps) => readColors(rows, steps + 1); };

test("the colors of the lines that are drawn are read a piece at a time, no more than a frame has time for", (t) => {
  const readFor = ticking(t);
  const { rows } = look();
  const lines = rows.filter((row) => row.kind === "line" && row.hunk === rows.find((one) => one.kind === "line").hunk);
  const read = () => lines.map((row) => colorsAt(row).length > 0);
  assert.deepEqual(read(), [false, false, false, false, false, false]);
  assert.equal(readFor([lines[2]], 2), false);
  assert.deepEqual(read(), [false, true, false, false, false, false]);
  assert.equal(readFor([lines[2]], 2), true);
  assert.deepEqual(read(), [false, true, true, false, false, false]);
  assert.deepEqual(colorsAt(lines[1]), [[0, 5, "word"], [12, 13, "number"]]);
  assert.equal(readFor(rows, 2), false);
  assert.equal(readFor(rows, 99), true);
  assert.deepEqual(read(), [false, true, true, true, false, false]);
  assert.equal(readColors(rows, 0), true);
});

test("the words that differ in the lines that are drawn are found a line at a time, and a line is drawn without them until then", (t) => {
  const readFor = ticking(t);
  const [, before, now] = look().rows.filter(({ kind }) => kind === "line");
  const marked = () => [before, now].map((row) => piecesAt(row).flat().some(({ marked }) => marked));
  const steps = [2, 1, 2].map((time) => [readFor([before, now], time), marked()]);
  assert.deepEqual(steps, [[false, [false, false]], [false, [true, false]], [true, [true, true]]]);
});

test("a frame gives the colors no more than a few ms where nobody says otherwise", (t) => {
  let now = 0;
  t.mock.method(Date, "now", () => now++);
  assert.equal(readColors(look().rows), false);
});

test("a hunk of very many lines has no colors, and holds up none of the others", () => {
  const long = { kind: "line", file: { path: "a.js" }, hunk: { lines: Array.from({ length: 6001 }, () => ({ kind: "+", text: "if" })) }, line: { kind: "+", text: "if" }, at: 0 };
  const [short] = look().rows.filter((row) => row.kind === "line");
  assert.equal(readColors([long, short], Infinity), true);
  assert.deepEqual([colorsAt(long), long.hunk.colors, short.hunk.colors.spans.length], [[], undefined, 1]);
});

test("a line's pieces are made once, and anew as its colors and its marks come", () => {
  const row = look().rows.filter(({ kind }) => kind === "line")[1];
  const texts = (pieces) => pieces.map((some) => some.map(({ text }) => text));
  const plain = piecesAt(row);
  assert.deepEqual(texts(plain), [["const two = 1;"]]);
  assert.equal(piecesAt(row), plain);
  readColors([row], Infinity);
  const colored = piecesAt(row);
  assert.deepEqual(texts(colored), [["const", " two = ", "1", ";"]]);
  assert.equal(piecesAt(row), colored);
  const grown = { ...row, hunk: { ...row.hunk, colors: undefined }, pieces: undefined };
  const inColor = () => piecesAt(grown).flat().filter(({ kind }) => kind).map(({ text }) => text);
  assert.deepEqual(inColor(), []);
  readColors([grown], Infinity);
  assert.deepEqual(inColor(), ["const", "1"]);
});

test("a line wraps by its drawn text, in which a tab takes as many columns as it is wide", () => {
  const file = (text) => [{ path: "a", print: "1", status: "M", add: 1, del: 0, hunks: [{ old: 1, olds: 0, now: 1, nows: 1, lines: [{ kind: "+", now: 1, text }] }] }];
  const heights = ["\t\tabcd", "\t\tabcde"].map((text) => look({ files: file(text), columns: 12 }).rows.find((row) => row.kind === "line").h);
  assert.deepEqual(heights, [20, 40]);
});

test("small words: squares, paths and times", () => {
  assert.deepEqual([squaresOf(0, 0), squaresOf(10, 0), squaresOf(0, 1), squaresOf(1, 1000), squaresOf(1000, 1), squaresOf(1, 1)], [[0, 0], [5, 0], [0, 1], [1, 4], [4, 1], [1, 1]]);
  assert.deepEqual([splitPath("a/b/c.js"), splitPath("c")], [["a/b/", "c.js"], ["", "c"]]);
  assert.deepEqual([5, 65, 7200, 200000].map((past) => agoOf(1000000 - past, 1000000)), ["now", "1m", "2h", "2d"]);
});

test("the overview counts what changed and names what stands out", () => {
  const file = (path, more = {}) => ({ path, status: "M", add: 2, del: 1, ...traitsOf(path), ...more });
  const say = (files) => overviewOf(files).facts.map(({ text, tone }) => `${tone}: ${text}`);
  assert.deepEqual(overviewOf([file("a.js"), file("b.js", { status: "A" })]).add, 4);
  assert.deepEqual(say([file("src/a.js"), file("b.js", { status: "A" })]), ["plain: 1 changed", "plain: 1 new", "look: No test changed"]);
  assert.deepEqual(say([file("src/a.js"), file("src/a.test.js"), file("tests/b.lua", { status: "D" })]), ["plain: 2 changed", "plain: 1 removed", "good: Tests changed (2)"]);
  assert.deepEqual(say([file("README.md"), file("package.json"), file(".env", { conflict: true }), file(".env.example")]), ["plain: 4 changed", "bad: Conflict", "bad: May hold a secret", "look: Dependencies"]);
  assert.deepEqual(say([file("latest.js"), file("contest.js")]), ["plain: 2 changed", "look: No test changed"]);
  assert.deepEqual(say([file("src/a.js"), file("tests/notes.md")]), ["plain: 2 changed", "look: No test changed"]);
  assert.deepEqual(say([file("dist/app.min.js"), file(".env", { status: "D" })]), ["plain: 1 changed", "plain: 1 removed"]);
  assert.deepEqual(say([]), []);
});

test("what a path says of its file is found as the file is read, so the facts of very many files ask no path again", () => {
  const files = ["a.js", "a.test.js", "package.json", ".env"].map((path) => ({ ...freshFile(path, ""), get path() { return assert.fail("a path is asked again"); } }));
  assert.deepEqual(overviewOf(files).facts.map(({ text }) => text), ["4 new", "May hold a secret", "Dependencies", "Tests changed"]);
});

test("a page stands again at the row it was left at, as far into it, wherever that row is by now, and nowhere without it", () => {
  const before = look();
  const at = rowAt(before, before.tops[9] + 5);
  const left = { key: before.rows[at].key, into: 5 };
  assert.equal(leftAt(before, left), before.tops[9] + 5);
  const after = look({ files: [freshFile("0.txt", "a\nb\n"), ...files()] });
  assert.equal(after.rows[rowAt(after, leftAt(after, left))].key, left.key);
  assert.equal(leftAt(look({ folded: { "a.js": true } }), left), null);
});

const inSight = { tab: "t1", shown: "t1", focused: true, has: false, last: null, boxes: ["message"] };

test("a page whose tab is shown again takes the keyboard its pane has", () => {
  assert.equal(keyboardFor(inSight), "page");
});

test("the box that was typed in has it again, and the page where that box is gone", () => {
  assert.equal(keyboardFor({ ...inSight, last: "message" }), "message");
  assert.equal(keyboardFor({ ...inSight, last: "box", boxes: ["box", "message"] }), "box");
  assert.equal(keyboardFor({ ...inSight, last: "box" }), "page");
});

test("the keyboard waits for the commit box while there is no change, and so none, on the page", () => {
  assert.equal(keyboardFor({ ...inSight, last: "message", boxes: [] }), null);
  assert.equal(keyboardFor({ ...inSight, boxes: [] }), "page");
});

test("a page takes no keyboard that is another's: another tab's, a terminal's, or one that is where it is to be", () => {
  assert.equal(keyboardFor({ ...inSight, shown: "t2" }), null);
  assert.equal(keyboardFor({ ...inSight, tab: null }), null);
  assert.equal(keyboardFor({ ...inSight, focused: false }), null);
  assert.equal(keyboardFor({ ...inSight, has: true }), null);
});

const ran = (stdout, code = 0) => ({ code, stdout, stderr: "" });
const showing = (...overlays) => ran(JSON.stringify({ layout: "Ranch", overlays, errors: [] }));

test("a page is uncovered where Herdr shows nothing over it, a toast aside, which takes no keys", () => {
  assert.deepEqual([[], ["toast"], ["toast", "toast"]].map((over) => isUncovered(showing(...over))), [true, true, true]);
  assert.deepEqual([["frame-palette"], ["menu"], ["toast", "prompt"], ["layout"]].map((over) => isUncovered(showing(...over))), [false, false, false, false]);
});

test("a status that failed, could not run or cannot be read uncovers no page", () => {
  assert.deepEqual([null, ran(JSON.stringify({ overlays: [] }), 1), ran("not json"), ran("{}"), ran("null"), ran(JSON.stringify({ overlays: "menu" }))].map(isUncovered), Array(6).fill(false));
});

test("what can be looked at is what is not committed, the branch where it has a base, and the last commits", () => {
  const commits = [{ id: "b", subject: "second" }, { id: "a", subject: "first" }];
  assert.deepEqual(scopesOf(null, []), [{ kind: "work" }]);
  assert.deepEqual(scopesOf({ name: "main", commits: 2 }, commits), [{ kind: "work" }, { kind: "branch" }, { kind: "commit", id: "b" }, { kind: "commit", id: "a" }]);
});

test("a step in the list stops at its ends, and starts at its top from what is not in it", () => {
  const scopes = scopesOf(null, [{ id: "b" }, { id: "a" }]);
  const [work, second, first] = scopes;
  assert.deepEqual([stepScope(scopes, work, 1), stepScope(scopes, first, -1)], [second, second]);
  assert.deepEqual([stepScope(scopes, work, -1), stepScope(scopes, first, 1)], [work, first]);
  assert.deepEqual([stepScope(scopes, { kind: "commit", id: "gone" }, 1), stepScope(scopes, { kind: "branch" }, -1)], [work, work]);
  const branched = scopesOf({ name: "main", commits: 1 }, [{ id: "b" }]);
  assert.deepEqual([stepScope(branched, { kind: "branch" }, 1), stepScope(branched, second, -1)], [second, { kind: "branch" }]);
});

test("the overview says how many new files are not on the page, right after those that are, and nothing where all are", () => {
  const files = [{ path: "a.txt", status: "M", add: 1, del: 0 }, { path: "b.txt", status: "A", add: 1, del: 0 }, { path: "c.txt", status: "D", add: 0, del: 1 }];
  assert.deepEqual(overviewOf(files, 14).facts.map(({ text }) => text), ["1 changed", "1 new", "14 new not shown", "1 removed"]);
  assert.deepEqual(overviewOf(files, 0).facts.map(({ text }) => text), ["1 changed", "1 new", "1 removed"]);
});

test("the commit button says how many it takes: the staged ones, or every change, those that are not shown among them", () => {
  const files = (staged) => Array.from({ length: 399 }, (_, i) => ({ path: `${i}`, staged: i < staged }));
  assert.equal(commitWords(files(0), 14), "Commit all 413");
  assert.equal(commitWords(files(2), 14), "Commit 2 staged");
});

test("a page with nothing to show says what it left out, and that all is committed only where it is", () => {
  assert.equal(emptyWords("work", 1), "1 new not shown");
  assert.equal(emptyWords("branch", 1), "1 new not shown");
  assert.equal(emptyWords("work", 0), "Everything is committed");
  assert.equal(emptyWords("commit", 0), "No changes here");
});

test("what stands over the first file scrolls with the rest", () => {
  const layout = look({ top: 80 });
  assert.deepEqual([layout.rows[0].kind, layout.heads[0], layout.tops[1]], ["top", 1, 80]);
  assert.equal(keepPlace(layout, look({ top: 100 }), 40), 40);
  assert.equal(keepPlace(look({ top: 40 }), look(), 20), 0);
});

test("a message of more lines is put in one line at once, whatever room stands in it", () => {
  assert.equal(inOneLine("lint: running\r\n\n  a.txt:5 no numbers\n in  words"), "lint: running  a.txt:5 no numbers  in  words");
  const started = performance.now();
  for (let n = 0; n < 3000; n++) inOneLine(`x${" ".repeat(1900)}y`);
  assert.ok(performance.now() - started < 1000);
});
