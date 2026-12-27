// The colors of code: a small reader of words, strings, numbers and comments, enough to read a diff by.
// No herdr or gpui-kit import, so Node can test it.

import { drawnOf } from "./diff.js";

const words = (text) => new Set(text.split(" "));

const C_LIKE = "if else for while do switch case default break continue return struct enum union const static void sizeof typedef extern goto volatile inline";
const JS = "import from export default const let var function return if else for while do switch case break continue new class extends super this async await yield of in typeof instanceof throw try catch finally delete void static get set null undefined true false interface type enum implements declare readonly as namespace abstract private public protected satisfies keyof infer";

// `line`: what starts a comment to the line's end. `block`: what starts and ends one over lines. `strings`: the
// quotes of a string; one in `long` may run over lines.
const LANGUAGES = {
  js: { keys: words(JS), line: ["//"], block: ["/*", "*/"], strings: "\"'`", long: "`" },
  lua: { keys: words("and break do else elseif end false for function goto if in local nil not or repeat return then true until while self"), line: ["--"], block: ["--[[", "]]"], strings: "\"'", long: "" },
  py: { keys: words("and as assert async await break class continue def del elif else except False finally for from global if import in is lambda None nonlocal not or pass raise return True try while with yield match case self"), line: ["#"], strings: "\"'", long: "" },
  sh: { keys: words("if then else elif fi for while until do done case esac in function select return exit export local readonly declare set unset shift trap eval exec source end begin and or not test switch status"), line: ["#"], strings: "\"'`", long: "\"'" },
  ps: { keys: words("if else elseif foreach for while do until switch function param return begin process end try catch finally throw trap filter class enum using in break continue exit"), line: ["#"], block: ["<#", "#>"], strings: "\"'", long: "", loose: true },
  rs: { keys: words("as async await break const continue crate dyn else enum extern false fn for if impl in let loop match mod move mut pub ref return self Self static struct super trait true type unsafe use where while"), line: ["//"], block: ["/*", "*/"], strings: "\"", long: "\"" },
  go: { keys: words("break case chan const continue default defer else fallthrough for func go goto if import interface map package range return select struct switch type var nil true false"), line: ["//"], block: ["/*", "*/"], strings: "\"'`", long: "`" },
  c: { keys: words(`${C_LIKE} class namespace template typename public private protected virtual override new delete this using auto constexpr nullptr true false bool int long short char float double unsigned signed import package final abstract extends implements interface throws throw try catch finally var val fun let func guard protocol extension null nil async await string foreach in is as`), line: ["//"], block: ["/*", "*/"], strings: "\"'", long: "" },
  css: { keys: words("important media supports import keyframes from to and not"), line: [], block: ["/*", "*/"], strings: "\"'", long: "" },
  sql: { keys: words("select from where and or not null insert into values update set delete create table index view drop alter add column primary key foreign references join left right inner outer on group by order having limit offset as distinct case when then else end union all exists in is like between with returning begin commit rollback default unique check constraint true false"), line: ["--"], block: ["/*", "*/"], strings: "'\"", long: "'", loose: true },
  data: { keys: words("true false null yes no on off"), line: ["#"], strings: "\"'", long: "" },
  json: { keys: words("true false null"), line: ["//"], block: ["/*", "*/"], strings: "\"", long: "" },
  html: { keys: words(""), line: [], block: ["<!--", "-->"], strings: "\"'", long: "" },
  md: { keys: words(""), line: [], strings: "`", long: "" },
};

const ENDINGS = new Map(Object.entries({
  js: "js mjs cjs jsx ts tsx mts cts vue svelte astro", lua: "lua", py: "py pyi", sh: "sh bash zsh fish", ps: "ps1 psm1 psd1", rs: "rs", go: "go",
  c: "c h cc cpp hpp cs java kt kts swift m mm php dart scala", css: "css scss less", sql: "sql", data: "env toml yaml yml ini conf cfg tf hcl properties rb ex exs nix", json: "json jsonc json5 lock", html: "html htm xml svg", md: "md mdx markdown",
}).flatMap(([language, endings]) => endings.split(" ").map((ending) => [ending, language])));
const NAMES = new Map([["Dockerfile", "sh"], ["Makefile", "sh"], [".gitignore", "data"], [".gitconfig", "data"], [".zshrc", "sh"], [".bashrc", "sh"], ["Gemfile", "data"]]);

/** The language of a file by its name, or null for one with no colors. */
export const languageOf = (path) => {
  const name = path.slice(path.lastIndexOf("/") + 1);
  return NAMES.get(name) ?? ENDINGS.get(/\.([^.]+)$/.exec(name)?.[1].toLowerCase()) ?? null;
};

const WORD = /[\p{L}_$@][\p{L}\p{N}_$-]*/uy;
const PLAIN_WORD = /[\p{L}_$][\p{L}\p{N}_$]*/uy;
const NUMBER = /(?:0[xXbBoO][\da-fA-F_]+|\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?)/y;
const NOTHING = { at: null };

/** One line's colors as [start, end, kind], in order and apart, with what stands between them uncolored, and the state
 *  the next line starts in: a comment or a string that is still open. The kinds: word, text, note, number, call, type. */
export const colorsOf = (text, language, state = NOTHING) => {
  const rules = LANGUAGES[language];
  if (!rules) return { spans: [], state: NOTHING };
  const spans = [];
  const push = (start, end, kind) => { if (end > start) spans.push([start, end, kind]); };
  let open = state.at;
  let i = 0;
  // Goes on to the end of a comment or a string that is open, and says whether it ended in this line.
  const close = (start, end, kind, escapes) => {
    let at = i;
    for (;;) {
      const next = text.indexOf(end, at);
      if (next < 0) { push(start, text.length, kind); i = text.length; return false; }
      let slashes = 0;
      while (escapes && text[next - 1 - slashes] === "\\") slashes++;
      at = next + end.length;
      if (slashes % 2 === 0) { push(start, at, kind); i = at; return true; }
    }
  };
  if (open && close(0, open.end, open.kind, open.kind === "text")) open = null;
  if (language === "md" && !open) {
    if (/^\s{0,3}#{1,6}\s/.test(text)) return { spans: [[0, text.length, "word"]], state: NOTHING };
    if (/^\s*>/.test(text)) return { spans: [[0, text.length, "note"]], state: NOTHING };
  }
  while (i < text.length && !open) {
    const c = text[i];
    if (c === " ") { i++; continue; }
    if (rules.block && text.startsWith(rules.block[0], i)) {
      const start = i;
      i += rules.block[0].length;
      if (!close(start, rules.block[1], "note", false)) open = { end: rules.block[1], kind: "note" };
      continue;
    }
    // In a shell and in data a # inside a word is a letter of it.
    if (rules.line.some((mark) => text.startsWith(mark, i)) && (c !== "#" || i === 0 || /\s/.test(text[i - 1]))) { push(i, text.length, "note"); i = text.length; break; }
    if (rules.strings.includes(c)) {
      const start = i++;
      if (close(start, c, "text", true)) continue;
      if (rules.long.includes(c)) { open = { end: c, kind: "text" }; continue; }
      // A quote alone in its line is an apostrophe, or a line that is cut: the rest is read as code.
      spans.pop();
      i = start + 1;
      continue;
    }
    NUMBER.lastIndex = i;
    if (/\d/.test(c) && NUMBER.test(text)) { push(i, NUMBER.lastIndex, "number"); i = NUMBER.lastIndex; continue; }
    const reader = language === "css" || language === "ps" ? WORD : PLAIN_WORD;
    reader.lastIndex = i;
    if (reader.test(text)) {
      const end = reader.lastIndex;
      const word = text.slice(i, end);
      const bare = word.replace(/^@/, "");
      if (rules.keys.has(rules.loose ? bare.toLowerCase() : bare) && text[i - 1] !== ".") push(i, end, "word");
      else if (language === "html" ? /[</]/.test(text[i - 1] ?? "") : text[end] === "(") push(i, end, "call");
      else if (language !== "md" && language !== "html" && language !== "data" && /^\p{Lu}[\p{L}\p{N}]*\p{Ll}/u.test(word)) push(i, end, "type");
      else if ((language === "data" || language === "css") && /^\s*[:=]/.test(text.slice(end)) && !text.slice(0, i).trim()) push(i, end, "call");
      i = end;
      continue;
    }
    i++;
  }
  return { spans, state: open ? { at: open } : NOTHING };
};

/** The colors of a hunk's lines, by their drawn text: `spans` has those of the lines read, from the first one on, and
 *  `read` goes on until it has `to` of them. The two sides are read apart, so a comment that one side opens colors that
 *  side alone. */
export const colorHunk = (lines, language) => {
  const spans = [];
  let before = NOTHING;
  let now = NOTHING;
  const read = (to) => {
    for (const line of lines.slice(spans.length, to)) {
      const text = drawnOf(line);
      const one = colorsOf(text, language, line.kind === "-" ? before : now);
      const alike = before.at?.end === now.at?.end;
      if (line.kind !== "+") before = line.kind === "-" || alike ? one.state : colorsOf(text, language, before).state;
      if (line.kind !== "-") now = one.state;
      spans.push(one.spans);
    }
  };
  return { spans, read };
};
