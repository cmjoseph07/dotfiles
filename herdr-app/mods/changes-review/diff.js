const LONGEST = 2000;
const TAB = 4;

const HIDDEN = /(?!(?<=[\p{Extended_Pictographic}\p{Emoji_Modifier}\ufe0f])\u200d(?=\p{Extended_Pictographic}))(?!(?<=\p{Emoji})\ufe0f)[\u0000-\u0008\u000a-\u001f\u007f-\u009f\u2028\u2029\p{Cf}\p{Default_Ignorable_Code_Point}]/gu;
const ODD = /[^\t -~]/;
const picture = (letter) => { const code = letter.charCodeAt(0); return code < 32 ? String.fromCharCode(0x2400 + code) : code === 127 ? "␡" : "␦"; };

export const seen = (text) => {
  const start = text.slice(0, LONGEST);
  return `${ODD.test(start) ? start.replace(HIDDEN, picture) : start}${text.length > LONGEST ? "…" : ""}`;
};

export const unended = (text) => (text.endsWith("\r") ? text.slice(0, -1) : text);
export const plain = (text) => seen(unended(text));

export const drawn = (text) => {
  const parts = plain(text).split("\t");
  const last = parts.pop();
  return parts.map((part) => part.padEnd(part.length - (part.length % TAB) + TAB)).join("") + last;
};

export const drawnOf = (line) => (line.drawn ??= drawn(line.text));
export const drawAll = ({ hunks }) => { for (const { lines } of hunks) for (const line of lines) drawnOf(line); };

export const PLAIN = /^[\u0020-\u007e\u00a0-\u00ac\u00ae-\u024f\u2010-\u2027\u2190-\u21ff\u2500-\u25fc\u25ff]*$/;
const USUAL_PATH = 200;
const ODD_COSTS = 10;
const weightOf = ({ text }) => {
  const start = unended(text).slice(0, LONGEST);
  const letters = start.replaceAll("\t", "");
  return letters.length * (PLAIN.test(letters) ? 1 : ODD_COSTS) + (start.length - letters.length) * ODD_COSTS;
};

export const sizeOf = ({ path, hunks }) => {
  const lines = hunks.flatMap((hunk) => hunk.lines);
  return { lines: lines.length, letters: lines.reduce((sum, line) => sum + weightOf(line), lines.length * Math.max(0, path.length - USUAL_PATH)) };
};
export const without = (room, size) => ({ lines: room.lines - size.lines, letters: room.letters - size.letters });
export const fits = (size, room) => size.lines <= room.lines && size.letters <= room.letters;
export const roomIn = ({ files, room }) => files.reduce((room, { size }) => (size ? without(room, size) : room), room);

const ESCAPES = { a: 7, b: 8, t: 9, n: 10, v: 11, f: 12, r: 13, '"': 34, "\\": 92 };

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

export const blankFile = (path, more = {}) => ({ path, from: null, status: "M", binary: false, mode: null, add: 0, del: 0, hunks: [], ...more });

const HUNK = /^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@ ?(.*)$/s;

export const readPatch = (patch) => {
  const lines = patch.split("\n");
  const files = [];
  let file = null;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith("diff --git ")) {
      const rest = line.slice(11);
      const half = /^"(?:[^"\\]|\\.)*"/.exec(rest)?.[0] ?? rest.slice(0, (rest.length - 1) / 2);
      file = blankFile(side(half) ?? "");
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
      else if (line.startsWith("index ")) file.blob = line.slice(6);
      else if (line.startsWith("Binary files ")) file.binary = true;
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
const MOST_WORDS = 400;
const MOST_COMPARED = 40000;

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
  if (n * m > MOST_COMPARED) return none;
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

export const pairLines = (hunk) => {
  for (let i = 0; i < hunk.lines.length;) {
    if (hunk.lines[i].kind !== "-") { i++; continue; }
    let gone = i;
    while (hunk.lines[gone]?.kind === "-") gone++;
    let come = gone;
    while (hunk.lines[come]?.kind === "+") come++;
    for (let pair = 0; pair < Math.min(gone - i, come - gone); pair++) {
      const before = hunk.lines[i + pair];
      const after = hunk.lines[gone + pair];
      before.against = after.text;
      after.against = before.text;
    }
    i = come;
  }
  return hunk;
};

const comparedOf = (line) => {
  if (line.against === undefined) return [];
  const [own, other] = [drawnOf(line), drawn(line.against)];
  return line.kind === "-" ? wordMarks(own, other).before : wordMarks(other, own).after;
};

export const marksOf = (line) => (line.marks ??= comparedOf(line));

const quoted = (path) => /[\u0000-\u001f"\\\u007f]/.test(path) ? `"${path.replace(/["\\]/g, "\\$&").replace(/[\u0000-\u001f\u007f]/g, (c) => `\\${c.charCodeAt(0).toString(8).padStart(3, "0")}`)}"` : path;

export const changedSpan = (hunk) => {
  let at = hunk.old;
  const changed = [];
  for (const { kind } of hunk.lines) {
    if (kind !== " ") changed.push(at);
    if (kind !== "+") at++;
  }
  return [changed[0], changed.at(-1)];
};

export const givenOf = (hunk) => hunk.given ?? hunk;

export const asOnDisk = (hunk, rows) => {
  const has = ({ now, text }, end) => now !== null && rows[now - hunk.now] === text + end;
  if (!hunk.lines.every((line) => line.now === null || has(line, "") || has(line, "\r"))) return null;
  const ended = (kind) => hunk.lines.filter((line) => line.kind === kind && !line.bare);
  const beside = ended(" ").length ? ended(" ") : ended("+");
  const isTurned = 2 * beside.filter((line) => has(line, "\r")).length > beside.length;
  const end = (line) => (has(line, "\r") || (line.now === null && isTurned && !line.bare && !line.text.endsWith("\r")) ? "\r" : "");
  return { ...hunk, lines: hunk.lines.map((line) => ({ ...line, text: line.text + end(line) })) };
};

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

const startOf = (hunk) => (hunk.nows === 0 ? hunk.now + 1 : hunk.now);
const endOf = (hunk) => startOf(hunk) + hunk.nows;

export const hiddenBefore = (file, i) => Math.max(0, startOf(file.hunks[i]) - (i === 0 ? 1 : endOf(file.hunks[i - 1])));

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
