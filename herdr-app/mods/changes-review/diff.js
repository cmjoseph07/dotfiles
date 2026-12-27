// Git's words read into files, hunks and lines: no herdr or gpui-kit import, so Node can test them.

// A line longer than this is cut, as one of a minified file is: it is drawn in one row, and measured whole.
const LONGEST = 2000;
const TAB = 4;

// What draws as nothing, breaks a line or turns the text around it: every control character but a tab, and what Unicode
// itself calls a format or one to be ignored, tag letters among them, which hold a whole sentence. Not within an emoji,
// which is made with some of them: a joiner between two pictures, and the mark that asks for a picture after one.
const HIDDEN = /(?!(?<=[\p{Extended_Pictographic}\p{Emoji_Modifier}\ufe0f])\u200d(?=\p{Extended_Pictographic}))(?!(?<=\p{Emoji})\ufe0f)[\u0000-\u0008\u000a-\u001f\u007f-\u009f\u2028\u2029\p{Cf}\p{Default_Ignorable_Code_Point}]/gu;
const ODD = /[^\t -~]/;
const picture = (letter) => { const code = letter.charCodeAt(0); return code < 32 ? String.fromCharCode(0x2400 + code) : code === 127 ? "␡" : "␦"; };

/** A text with nothing hidden in it, each character of that kind as one that is seen. */
export const seen = (text) => text.replace(HIDDEN, picture);

/** A line of a file as a person is shown it and an agent is sent it, so what somebody else wrote is the same to both:
 *  with nothing hidden, no longer than is drawn, and without the return that ends a line of a Windows file. */
export const plain = (text) => {
  // Most lines hold none of it, and one look at a line is a quarter of the work.
  const all = ODD.test(text) ? seen(text.replace(/\r$/, "")) : text;
  return all.length > LONGEST ? `${all.slice(0, LONGEST)}…` : all;
};

/** A line's text as it is drawn: a tab is drawn as nothing, so each is filled up to its next stop. */
export const drawn = (text) => {
  const cut = plain(text);
  return cut.includes("\t") ? cut.replace(/[^\t]*\t/g, (part) => part.slice(0, -1).padEnd(part.length - 1 - ((part.length - 1) % TAB) + TAB)) : cut;
};

/** The same of a line of a hunk, made once for each: it is asked for at every layout and every frame. */
export const drawnOf = (line) => (line.drawn ??= drawn(line.text));

const ESCAPES = { a: 7, b: 8, t: 9, n: 10, v: 11, f: 12, r: 13, '"': 34, "\\": 92 };

/** A path as git writes it in a patch, with its quotes and escapes undone: each \ooo is one byte of UTF-8. */
export const unquote = (path) => {
  if (!path.startsWith('"')) return path;
  const inner = path.slice(1, path.lastIndexOf('"'));
  let encoded = "";
  for (let i = 0; i < inner.length; i++) {
    if (inner[i] !== "\\") {
      const letter = String.fromCodePoint(inner.codePointAt(i));
      encoded += encodeURIComponent(letter);
      i += letter.length - 1;
      continue;
    }
    const octal = /^[0-7]{3}/.exec(inner.slice(i + 1))?.[0];
    const byte = octal ? parseInt(octal, 8) : ESCAPES[inner[i + 1]];
    encoded += `%${byte.toString(16).padStart(2, "0")}`;
    i += octal ? 3 : 1;
  }
  try { return decodeURIComponent(encoded); } catch { return inner; }
};

const side = (text) => {
  const path = unquote(text.replace(/\t$/, ""));
  return path === "/dev/null" ? null : path.replace(/^[^/]*\//, "");
};

const HUNK = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@ ?(.*)$/;

/** The files of a patch of `git diff`, in its order. Each has its path, the `from` it was renamed or copied from, its
 *  status as one letter, its counts, and its hunks of lines, which carry their numbers on both sides. A hunk is read
 *  by the counts its head gives, so a line that looks like another file's head is a line. */
export const readPatch = (patch) => {
  const lines = patch.split("\n");
  const files = [];
  let file = null;
  let index = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith("diff --git ")) {
      // With both names alike the head alone names a file that has no lines, as one with a new mode has.
      const rest = line.slice(11);
      const half = /^"(?:[^"\\]|\\.)*"/.exec(rest)?.[0] ?? rest.slice(0, (rest.length - 1) / 2);
      file = { path: side(half) ?? "", from: null, status: "M", binary: false, mode: null, add: 0, del: 0, hunks: [] };
      files.push(file);
      continue;
    }
    if (!file) continue;
    const head = HUNK.exec(line);
    if (!head) {
      if (line.startsWith("new file mode ")) Object.assign(file, { status: "A", bits: line.slice(14) });
      else if (line.startsWith("deleted file mode ")) Object.assign(file, { status: "D", bits: line.slice(18) });
      else if (line.startsWith("old mode ")) file.mode = line.slice(9);
      else if (line.startsWith("new mode ")) file.mode = `${file.mode} to ${line.slice(9)}`;
      else if (line.startsWith("rename from ")) { file.status = "R"; file.from = unquote(line.slice(12)); }
      else if (line.startsWith("copy from ")) { file.status = "C"; file.from = unquote(line.slice(10)); }
      else if (line.startsWith("rename to ")) file.path = unquote(line.slice(10));
      else if (line.startsWith("copy to ")) file.path = unquote(line.slice(8));
      else if (line.startsWith("index ")) index = line.slice(6);
      // Nothing else tells one text that is none from another.
      else if (line.startsWith("Binary files ")) Object.assign(file, { binary: true, blob: index });
      else if (line.startsWith("--- ") || line.startsWith("+++ ")) file.path = side(line.slice(4)) ?? file.path;
      continue;
    }
    let old = Number(head[1]);
    let now = Number(head[3]);
    let oldLeft = Number(head[2] ?? 1);
    let nowLeft = Number(head[4] ?? 1);
    const hunk = { old, now, olds: oldLeft, nows: nowLeft, about: head[5], lines: [] };
    file.hunks.push(hunk);
    while (i + 1 < lines.length && (oldLeft > 0 || nowLeft > 0 || lines[i + 1].startsWith("\\"))) {
      const raw = lines[++i];
      const text = raw.slice(1);
      if (raw[0] === "\\") { hunk.lines.at(-1).bare = true; continue; }
      if (raw[0] === "-") { hunk.lines.push({ kind: "-", old, now: null, text }); old++; oldLeft--; file.del++; continue; }
      if (raw[0] === "+") { hunk.lines.push({ kind: "+", old: null, now, text }); now++; nowLeft--; file.add++; continue; }
      hunk.lines.push({ kind: " ", old, now, text });
      old++; now++; oldLeft--; nowLeft--;
    }
  }
  return files;
};

const WORDS = /[\p{L}\p{N}_]+|\s+|[^\p{L}\p{N}_\s]/gu;
// Past this many words on a side the marks cost more than they tell.
const MOST_WORDS = 400;

/** Where two lines differ, word by word: the spans of each, as [start, end] of its text. None where the two have
 *  too little in common for the marks to tell more than the color of the line does. */
export const wordMarks = (before, after) => {
  const none = { before: [], after: [] };
  if (before === after) return none;
  const a = before.match(WORDS) ?? [];
  const b = after.match(WORDS) ?? [];
  if (!a.length || !b.length || a.length > MOST_WORDS || b.length > MOST_WORDS) return none;
  let head = 0;
  while (head < a.length && head < b.length && a[head] === b[head]) head++;
  let tail = 0;
  while (tail < a.length - head && tail < b.length - head && a[a.length - 1 - tail] === b[b.length - 1 - tail]) tail++;
  const n = a.length - head - tail;
  const m = b.length - head - tail;
  // The longest run of words the two middles share, in order.
  const best = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) best[i][j] = a[head + i] === b[head + j] ? best[i + 1][j + 1] + 1 : Math.max(best[i + 1][j], best[i][j + 1]);
  const keptA = new Set();
  const keptB = new Set();
  for (let i = 0, j = 0; i < n && j < m;) {
    if (a[head + i] === b[head + j]) { keptA.add(head + i++); keptB.add(head + j++); }
    else if (best[i + 1][j] >= best[i][j + 1]) i++;
    else j++;
  }
  const spans = (words, kept) => {
    const out = [];
    let at = 0;
    let same = 0;
    for (let i = 0; i < words.length; i++) {
      const end = at + words[i].length;
      if (i < head || i >= words.length - tail || kept.has(i)) { if (words[i].trim()) same += words[i].length; }
      else if (out.length && out.at(-1)[1] === at) out.at(-1)[1] = end;
      else out.push([at, end]);
      at = end;
    }
    return { out, same };
  };
  const left = spans(a, keptA);
  const right = spans(b, keptB);
  const longer = Math.max(before.trim().length, after.trim().length);
  return Math.max(left.same, right.same) < longer * 0.3 ? none : { before: left.out, after: right.out };
};

/** Gives each line of a hunk its marks: the lines taken out and the ones put in their place, first with first. */
export const markHunk = (hunk) => {
  for (let i = 0; i < hunk.lines.length;) {
    if (hunk.lines[i].kind !== "-") { i++; continue; }
    let gone = i;
    while (hunk.lines[gone]?.kind === "-") gone++;
    let come = gone;
    while (hunk.lines[come]?.kind === "+") come++;
    for (let pair = 0; pair < Math.min(gone - i, come - gone); pair++) {
      const before = hunk.lines[i + pair];
      const after = hunk.lines[gone + pair];
      const marks = wordMarks(drawn(before.text), drawn(after.text));
      before.marks = marks.before;
      after.marks = marks.after;
    }
    i = come;
  }
  return hunk;
};

const quoted = (path) => /[\u0000-\u001f"\\\u007f]/.test(path) ? `"${path.replace(/["\\]/g, "\\$&").replace(/[\u0000-\u001f\u007f]/g, (c) => `\\${c.charCodeAt(0).toString(8).padStart(3, "0")}`)}"` : path;

/** Where a hunk changes the old side: the first line of it that is changed, and the last, or the one that something new
 *  stands over. */
export const changedSpan = (hunk) => {
  let at = hunk.old;
  const changed = [];
  for (const { kind } of hunk.lines) {
    if (kind !== " ") changed.push(at);
    if (kind !== "+") at++;
  }
  return [changed[0], changed.at(-1)];
};

/** A hunk as git gave it: the lines shown over and under it since are read from the disk, where a file may end its lines
 *  and itself otherwise than git has it. */
export const givenOf = (hunk) => hunk.given ?? hunk;

/** Hunks of a file as a patch that `git apply` takes, to take them out of the file or to put them back in it. Git looks
 *  for each from the line its head names, and takes the first place alike: so where some are left out, a head names the
 *  line its hunk stands at with those in the file. */
export const patchOf = (file, shown) => {
  const hunks = shown.map(givenOf);
  let grew = 0;
  const olds = hunks.map((hunk) => { const old = shown.length < file.hunks.length ? hunk.now - grew : hunk.old; grew += hunk.nows - hunk.olds; return old; });
  const from = file.status === "A" ? "/dev/null" : quoted(`a/${file.path}`);
  const to = file.status === "D" ? "/dev/null" : quoted(`b/${file.path}`);
  const mode = file.status === "A" ? [`new file mode ${file.bits}`] : file.status === "D" ? [`deleted file mode ${file.bits}`] : [];
  const lines = hunks.flatMap((hunk, i) => [
    `@@ -${olds[i]},${hunk.olds} +${hunk.now},${hunk.nows} @@`,
    ...hunk.lines.flatMap((line) => [`${line.kind}${line.text}`, ...(line.bare ? ["\\ No newline at end of file"] : [])]),
  ]);
  return [`diff --git ${quoted(`a/${file.path}`)} ${quoted(`b/${file.path}`)}`, ...mode, `--- ${from}`, `+++ ${to}`, ...lines, ""].join("\n");
};

// The first line a hunk has on the new side: with none there, git names the line before.
const startOf = (hunk) => (hunk.nows === 0 ? hunk.now + 1 : hunk.now);
const endOf = (hunk) => startOf(hunk) + hunk.nows;

/** How many lines lie between a hunk and the one before it, or the file's top. */
export const hiddenBefore = (file, i) => Math.max(0, startOf(file.hunks[i]) - (i === 0 ? 1 : endOf(file.hunks[i - 1])));

/** A file with up to `count` more lines shown over a hunk, or under the last one. `texts` are the file's lines on
 *  the new side. */
export const grown = (file, i, texts, count, under = false) => {
  const hunk = file.hunks[i];
  const start = startOf(hunk);
  const end = endOf(hunk);
  const from = under ? end : Math.max(start - Math.min(count, hiddenBefore(file, i)), 1);
  const to = under ? Math.min(end + count, texts.length + 1) : start;
  const apart = under ? hunk.old + hunk.olds - end + (hunk.olds === 0 ? 1 : 0) : hunk.old + (hunk.olds === 0 ? 1 : 0) - start;
  const more = texts.slice(from - 1, to - 1).map((text, at) => ({ kind: " ", old: from + at + apart, now: from + at, text }));
  const next = { ...hunk, given: hunk.given ?? hunk, olds: hunk.olds + more.length, nows: hunk.nows + more.length, lines: under ? [...hunk.lines, ...more] : [...more, ...hunk.lines] };
  if (!under && more.length) Object.assign(next, { old: more[0].old, now: from });
  if (under) next.last = to > texts.length;
  delete next.colors;
  return { ...file, hunks: file.hunks.with(i, next) };
};
