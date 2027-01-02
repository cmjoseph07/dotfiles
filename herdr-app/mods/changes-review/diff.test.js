import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { chmodSync, mkdtempSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { after, test } from "node:test";
import { PLAIN, drawn, grown, hiddenBefore, marksOf, pairLines, patchOf, readPatch, seen, sizeOf, unquote, wordMarks } from "./diff.js";

const made = [];
after(() => { for (const folder of made) rmSync(folder, { recursive: true, force: true }); });

const env = { PATH: process.env.PATH, HOME: "/nonexistent", GIT_CONFIG_GLOBAL: "/dev/null", GIT_CONFIG_NOSYSTEM: "1", GIT_AUTHOR_NAME: "t", GIT_AUTHOR_EMAIL: "t@t", GIT_COMMITTER_NAME: "t", GIT_COMMITTER_EMAIL: "t@t" };
const repo = (files) => {
  const root = mkdtempSync(join(tmpdir(), "review-diff-"));
  made.push(root);
  const git = (args, input) => execFileSync("git", args, { cwd: root, env, input, encoding: "utf8", stdio: ["pipe", "pipe", "pipe"] });
  const write = (path, text) => { mkdirSync(dirname(join(root, path)), { recursive: true }); writeFileSync(join(root, path), text); };
  git(["init", "-q"]);
  for (const [path, text] of Object.entries(files)) write(path, text);
  git(["add", "-A"]);
  git(["commit", "-qm", "first"]);
  return { root, git, write, read: (path) => readFileSync(join(root, path), "utf8"), diff: () => { git(["add", "-AN"]); return readPatch(git(["diff", "HEAD", "-M"])); } };
};
const numbered = (n, change = {}) => Array.from({ length: n }, (_, i) => change[i + 1] ?? `line ${i + 1}`).join("\n") + "\n";

test("a changed file has its counts, its hunks and each line's number on both sides", () => {
  const r = repo({ "src/a.txt": numbered(30) });
  r.write("src/a.txt", numbered(30, { 3: "three", 25: "line 25\nmore" }));
  const [file, ...rest] = r.diff();
  assert.equal(rest.length, 0);
  assert.deepEqual([file.path, file.from, file.status, file.add, file.del, file.hunks.length], ["src/a.txt", null, "M", 2, 1, 2]);
  assert.deepEqual(file.hunks[0].lines.filter((l) => l.kind !== " "), [{ kind: "-", old: 3, now: null, text: "line 3" }, { kind: "+", old: null, now: 3, text: "three" }]);
  assert.deepEqual(file.hunks[1].lines.find((l) => l.text === "line 26"), { kind: " ", old: 26, now: 27, text: "line 26" });
});

test("a new, an empty, a removed, a renamed, a binary file and one with a new mode each have their status", () => {
  const r = repo({ "gone.txt": "a\nb\n", "old name.txt": numbered(9), "run.sh": "x\n", "pic.bin": "\0\x01\x02" });
  r.write("new.txt", "one\ntwo");
  r.write("empty.txt", "");
  rmSync(join(r.root, "gone.txt"));
  renameSync(join(r.root, "old name.txt"), join(r.root, "new name.txt"));
  chmodSync(join(r.root, "run.sh"), 0o755);
  r.write("pic.bin", "\0\x01\x03");
  const by = Object.fromEntries(r.diff().map((file) => [file.path, file]));
  assert.deepEqual(Object.keys(by).sort(), ["empty.txt", "gone.txt", "new name.txt", "new.txt", "pic.bin", "run.sh"]);
  assert.deepEqual([by["new.txt"].status, by["new.txt"].add, by["new.txt"].hunks[0].lines.at(-1).bare], ["A", 2, true]);
  assert.deepEqual([by["empty.txt"].status, by["empty.txt"].hunks.length], ["A", 0]);
  assert.deepEqual([by["gone.txt"].status, by["gone.txt"].del], ["D", 2]);
  assert.deepEqual([by["new name.txt"].status, by["new name.txt"].from], ["R", "old name.txt"]);
  assert.equal(by["pic.bin"].binary, true);
  assert.equal(by["run.sh"].mode, "100644 to 100755");
});

test("removed lines one after the other have a number each, and so has what follows them", () => {
  const [file] = readPatch("diff --git a/a.js b/a.js\n--- a/a.js\n+++ b/a.js\n@@ -10,5 +10,3 @@\n x\n-one\n-two\n-three\n+new\n y\n");
  assert.deepEqual(file.hunks[0].lines.map(({ kind, old, now }) => [kind, old, now]), [[" ", 10, 10], ["-", 11, null], ["-", 12, null], ["-", 13, null], ["+", null, 11], [" ", 14, 12]]);
});

test("a line that looks like a head of git's is a line", () => {
  const r = repo({ "a.sql": "-- drop\nselect 1\n", "b.txt": "b\n" });
  r.write("a.sql", "++ x\ndiff --git a/b b/b\n@@ -1 +1 @@\nselect 1\n");
  r.write("b.txt", "c\n");
  const files = r.diff();
  assert.deepEqual(files.map((file) => [file.path, file.add, file.del]), [["a.sql", 3, 1], ["b.txt", 1, 1]]);
  assert.deepEqual(files[0].hunks[0].lines.map((l) => l.kind + l.text), ["--- drop", "+++ x", "+diff --git a/b b/b", "+@@ -1 +1 @@", " select 1"]);
});

test("a change is read whatever line stands over it, also one with a return or a line end of another kind within", () => {
  for (const over of ["one\rtwo", "one\u2028two", "one\u2029two"]) {
    const text = (word) => `${over}\n${numbered(12, { 9: word }).replaceAll("line", "  line")}`;
    const r = repo({ "a.txt": text("  one") });
    r.write("a.txt", text("  two"));
    const [file] = r.diff();
    assert.deepEqual([file.hunks.length, file.add, file.del, file.hunks[0].about], [1, 1, 1, over]);
  }
});

test("a name with a space, a quote, a tab, an accent or an emoji is read as it is", () => {
  const names = ["a b.txt", 'q"uote.txt', "t\tab.txt", "naïve.txt", "🤠.txt", "back\\slash.txt", " b/c.txt"];
  const r = repo(Object.fromEntries(names.map((name) => [name, "x\n"])));
  for (const name of names) r.write(name, "y\n");
  assert.deepEqual(r.diff().map((file) => file.path).sort(), [...names].sort());
  assert.equal(unquote('"\\303\\251\\n"'), "é\n");
  const none = repo({ 'q" x.bin': "\0a", 'a\\" b/c d.bin': "\0a" });
  for (const name of ['q" x.bin', 'a\\" b/c d.bin']) none.write(name, "\0b");
  assert.deepEqual(none.diff().map((file) => file.path).sort(), ['a\\" b/c d.bin', 'q" x.bin']);
});

test("one hunk goes back or goes in alone, by git's own apply", () => {
  const r = repo({ "a b.txt": numbered(40) });
  r.write("a b.txt", numbered(40, { 3: "three", 35: "x" }).replace(/\n$/, ""));
  const [file] = r.diff();
  assert.equal(file.hunks.length, 2);
  r.git(["apply", "-R", "--whitespace=nowarn", "-"], patchOf(file, [file.hunks[0]]));
  assert.equal(r.read("a b.txt"), numbered(40, { 35: "x" }).replace(/\n$/, ""));
  r.git(["apply", "--whitespace=nowarn", "-"], patchOf(file, [file.hunks[0]]));
  assert.equal(r.read("a b.txt"), numbered(40, { 3: "three", 35: "x" }).replace(/\n$/, ""));
  r.git(["apply", "-R", "--whitespace=nowarn", "-"], patchOf(file, [file.hunks[1]]));
  assert.equal(r.read("a b.txt"), numbered(40, { 3: "three" }));
});

test("some of a file's hunks go back from where they stand, and not from a place alike", () => {
  const blocks = (...tops) => tops.map((top) => `${top}\na\nb\nc\nd\ne\nf\ng\nh\ni\n`).join("");
  const r = repo({ "a.yml": blocks("on", "on", "on", "on", "on") });
  const more = `new\n${"x\n".repeat(9)}off`;
  r.write("a.yml", blocks(more, "on", "off", "off", "off"));
  const [file] = r.diff();
  r.git(["apply", "-R", "-"], patchOf(file, [file.hunks[0], file.hunks[2]]));
  assert.equal(r.read("a.yml"), blocks("on", "on", "off", "on", "off"));
});

test("the words that differ are marked, and none where little is alike", () => {
  const cut = (text, spans) => spans.map(([a, b]) => text.slice(a, b));
  const [a, b] = ["const wait = foo(a, b);", "const pause = foo(a, c, d);"];
  const marks = wordMarks(a, b);
  assert.deepEqual([cut(a, marks.before), cut(b, marks.after)], [["wait", "b"], ["pause", "c, d"]]);
  assert.deepEqual(wordMarks("alpha beta gamma", "one two three"), { before: [], after: [] });
  assert.deepEqual(wordMarks("same", "same"), { before: [], after: [] });
});

test("a block of lines put in the place of another is marked line by line", () => {
  const hunk = pairLines({ lines: [{ kind: "-", text: "a = 10" }, { kind: "-", text: "b = 1" }, { kind: "+", text: "a = 2" }, { kind: " ", text: "c" }] });
  assert.deepEqual(hunk.lines.map(marksOf), [[[4, 6]], [], [[4, 5]], []]);
});

test("a line is compared as its marks are asked for, once, and not as a change is read", () => {
  const { lines: [line] } = pairLines({ lines: [{ kind: "-", text: "a = 1" }, { kind: "+", text: "a = 2" }] });
  assert.equal(line.marks, undefined);
  assert.equal(marksOf(line), marksOf(line));
});

test("two lines that differ in very many words have no marks, and two as long that differ in fewer have theirs", () => {
  const line = (side, n) => `${"same ".repeat(90)}${Array.from({ length: n }, (_, i) => `${side}${i}`).join(" ")}`;
  const marks = (n) => wordMarks(line("a", n), line("b", n)).after.length > 0;
  assert.deepEqual([marks(95), marks(105)], [true, false]);
});

test("of a very long line the start alone is looked at, whatever its length", () => {
  const line = "a b ".repeat(5_000_000);
  const started = performance.now();
  for (let n = 0; n < 300; n++) drawn(line);
  assert.ok(performance.now() - started < 1000);
  assert.deepEqual([drawn(line), drawn(`${"x".repeat(2000)}\r`), drawn(`\u202e${"x".repeat(2000)}`)], [`${"a b ".repeat(500)}…`, "x".repeat(2000), `␦${"x".repeat(1999)}…`]);
});

test("a character that would draw as nothing, or turn the text around, is drawn as one that is seen", () => {
  assert.equal(drawn("a\u001b[31mb\u0007\u007f\u009bc"), "a␛[31mb␇␡␦c");
  assert.equal(drawn("if (user\u202e // admin\u2066)"), "if (user␦ // admin␦)");
  assert.equal(drawn("x\ry\r"), "x␍y");
  assert.equal(drawn("👩\u200d💻 é ❤\ufe0f 1\ufe0f\u20e3 👍🏽 👩🏽\u200d🚀"), "👩\u200d💻 é ❤\ufe0f 1\ufe0f\u20e3 👍🏽 👩🏽\u200d🚀");
});

test("each character of that kind is seen where it is the only one of its line", () => {
  const between = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => String.fromCharCode(from + i));
  const hidden = [...between(0, 8), ...between(10, 31), ...between(127, 159), "\u061c", "\u200e", "\u200f", ...between(0x202a, 0x202e), ...between(0x2066, 0x2069),
    "\u00ad", "\u034f", "\u115f", "\u180e", ...between(0x200b, 0x200d), "\u2028", "\u2029", ...between(0x2060, 0x2064), "\u3164", ...between(0xfe00, 0xfe0f), "\ufeff", "\uffa0", "\ufff9", "\u{e0001}", "\u{e0061}", "\u{e007f}", "\u{e0100}"];
  for (const letter of hidden) assert.match(drawn(`a${letter}b`), /^a[\u2400-\u2426]b$/, letter.codePointAt(0).toString(16));
  assert.equal(drawn("👩\u200d run 👩\ufe0f\ufe0f"), "👩␦ run 👩\ufe0f␦");
});

test("no letter that another sign is drawn for is taken for a plain one, and each weighs as ten, as one that is two wide does", () => {
  const letters = Array.from({ length: 0x10000 }, (_, code) => String.fromCharCode(code));
  assert.deepEqual(letters.filter((letter) => PLAIN.test(letter) && seen(letter) !== letter), []);
  const weight = (letter) => sizeOf({ path: "a", hunks: [{ lines: [{ text: letter }] }] }).letters;
  assert.deepEqual(["x", "\u00e9", "\u2500", "\u6f22", "\u25fd", "\u25fe", "\u007f", "\u0085", "\u00ad", "\u200b"].map(weight), [1, 1, 1, 10, 10, 10, 10, 10, 10, 10]);
});

test("a tab is filled to its next stop, and a line without end is cut", () => {
  assert.equal(drawn("\ta\tb"), "    a   b");
  assert.equal(drawn("abcd\te"), "abcd    e");
  assert.equal(drawn("a\t"), "a   ");
  assert.equal(drawn("x".repeat(5000)).length, 2001);
});

test("a line with a tab is filled at once, however many letters stand after the last one", () => {
  const started = performance.now();
  for (let n = 0; n < 3000; n++) drawn(`\t${"x".repeat(1900)}`);
  assert.ok(performance.now() - started < 1000);
});

test("lines between hunks are shown with their numbers on both sides, and the patch still holds", () => {
  const r = repo({ "a.txt": numbered(60) });
  const changed = numbered(60, { 10: "ten\nmore", 50: "fifty" });
  r.write("a.txt", changed);
  const [file] = r.diff();
  const texts = changed.replace(/\n$/, "").split("\n");
  assert.deepEqual([hiddenBefore(file, 0), hiddenBefore(file, 1)], [6, 33]);
  let more = grown(file, 1, texts, 20);
  assert.equal(hiddenBefore(more, 1), 13);
  assert.deepEqual(more.hunks[1].lines[0], { kind: " ", old: 27, now: 28, text: "line 27" });
  more = grown(more, 1, texts, 20);
  assert.equal(hiddenBefore(more, 1), 0);
  more = grown(more, 0, texts, 20);
  assert.deepEqual([hiddenBefore(more, 0), more.hunks[0].lines[0].text], [0, "line 1"]);
  more = grown(more, 1, texts, 20, true);
  assert.deepEqual([more.hunks[1].lines.at(-1), more.hunks[1].last], [{ kind: " ", old: 60, now: 61, text: "line 60" }, true]);
  r.git(["apply", "-R", "-"], patchOf(more, [more.hunks[0]]));
  assert.equal(r.read("a.txt"), numbered(60, { 50: "fifty" }));
});

test("in a block of lines put in the place of another the first is compared with the first and the second with the second", () => {
  const { lines } = pairLines({ lines: [{ kind: "-", text: "a = 10" }, { kind: "-", text: "b = 1" }, { kind: "+", text: "a = 2" }, { kind: "+", text: "b = 3" }] });
  assert.deepEqual(lines.map(marksOf), [[[4, 6]], [[4, 5]], [[4, 5]], [[4, 5]]]);
});

test("the words that differ are marked where they are drawn, also after a tab", () => {
  const { lines } = pairLines({ lines: [{ kind: "-", text: "\ta = 1" }, { kind: "+", text: "\ta = 2" }] });
  assert.deepEqual(lines.map((line) => marksOf(line).map(([from, to]) => drawn(line.text).slice(from, to))), [["1"], ["2"]]);
});
