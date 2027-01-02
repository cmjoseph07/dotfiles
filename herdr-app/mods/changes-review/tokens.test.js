import assert from "node:assert/strict";
import { test } from "node:test";
import { colorHunk, colorsOf, languageOf } from "./tokens.js";

const read = (text, language, state) => colorsOf(text, language, state).spans.map(([a, b, kind]) => `${kind}:${text.slice(a, b)}`);

test("a file's language comes from its name", () => {
  assert.deepEqual(["a/b.test.js", "x.LUA", "Dockerfile", "a.b/c", "README.md", "x.unknown"].map(languageOf), ["js", "lua", "sh", null, "md", null]);
});

test("words, strings, numbers, calls, types and comments are told apart", () => {
  assert.deepEqual(read('const a = await run("x \\" y", 12) // done', "js"), ["word:const", "word:await", "call:run", 'text:"x \\" y"', "number:12", "note:// done"]);
  assert.deepEqual(read("local M = require('a') -- b", "lua"), ["word:local", "call:require", "text:'a'", "note:-- b"]);
  assert.deepEqual(read("class Foo extends View {", "js"), ["word:class", "type:Foo", "word:extends", "type:View"]);
  assert.deepEqual(read("a.default", "js"), []);
  assert.deepEqual(read("echo $# x#y # z", "sh"), ["note:# z"]);
  assert.deepEqual(read("## A head", "md"), ["word:## A head"]);
  assert.deepEqual(read("it's true: yes", "data"), ["word:true", "word:yes"]);
});

test("a comment and a string over lines go on, and end where they end", () => {
  const first = colorsOf("a /* b", "js");
  assert.deepEqual(read("c */ let d", "js", first.state), ["note:c */", "word:let"]);
  const string = colorsOf("x = `a", "js");
  assert.deepEqual(read("b` + 1", "js", string.state), ["text:b`", "number:1"]);
  assert.equal(colorsOf('x = "a', "js").state.at, null);
});

test("a comment one side of a hunk opens colors that side alone", () => {
  const texts = ["a", "/* b", "c", "d"];
  const colors = colorHunk([" ", "-", "-", "+"].map((kind, i) => ({ kind, text: texts[i] })), "js");
  colors.read(4);
  assert.deepEqual(colors.spans, [[], [[0, 4, "note"]], [[0, 1, "note"]], []]);
});

test("a line's colors stand where its text is drawn, after its tabs are filled", () => {
  const colors = colorHunk([{ kind: "+", text: "\tif (a)" }], "js");
  colors.read(1);
  assert.deepEqual(colors.spans, [[[4, 6, "word"]]]);
});

test("a hunk's colors read in pieces are those read at once, and none is read past the last line", () => {
  const texts = ["a /* b", "c", "d */ e", "const f = `g", "h` + 1", "// i"];
  const lines = ["+", "-", " ", "+", "+", "-"].map((kind, i) => ({ kind, text: texts[i] }));
  const [whole, pieces] = [colorHunk(lines, "js"), colorHunk(lines, "js")];
  whole.read(99);
  for (const [to, has] of [[1, 1], [1, 1], [3, 3], [2, 3], [99, 6]]) {
    pieces.read(to);
    assert.deepEqual(pieces.spans, whole.spans.slice(0, has));
  }
});

test("a line of very many quotes that are escaped is read at once, and what stands after a quote alone has its color", () => {
  const started = performance.now();
  const { spans } = colorsOf(`const text = "${'\\"a\\" '.repeat(20_000)}'b' 7`, "js");
  assert.ok(performance.now() - started < 1000);
  assert.deepEqual([spans[0], spans.slice(-2).map(([a, b, kind]) => [b - a, kind])], [[0, 5, "word"], [[3, "text"], [1, "number"]]]);
});

test("the spans of a line are in order and apart, whatever it holds", () => {
  const letters = "ab_$ 12\"'`/*#-[]<>\\().@é🤠";
  let seed = 7;
  const next = (n) => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; };
  for (const language of ["js", "lua", "py", "sh", "ps", "rs", "go", "c", "css", "sql", "data", "json", "html", "md"]) {
    for (let round = 0; round < 300; round++) {
      const text = Array.from({ length: next(30) }, () => letters[next(letters.length)]).join("");
      let at = 0;
      for (const [a, b] of colorsOf(text, language).spans) { assert.ok(a >= at && b > a && b <= text.length, `${language}: ${text}`); at = b; }
    }
  }
});
