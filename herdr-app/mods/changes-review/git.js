import { changedSpan, drawAll, fits, givenOf, pairLines, patchOf, readPatch, roomIn, seen, sizeOf, without } from "./diff.js";
import { complaintOf, readPast } from "./history.js";
import { KEPT, MOST_LETTERS, MOST_LINES, MOST_NEW, PATCH, READ, ROOM, SHAPE, STATUS, isLossless, readAll } from "./read.js";
import { languageOf } from "./tokens.js";

const MS_A_TURN = 50;
const MOST_SAID = 100000;
const MOST_BODY = 6;
const MOST_HEAD = 40000;
const MOST_PATH = 4096;
const MOST_ROWS = 2 * ROOM.lines + 20;
const MOST_FILES = 20000;
const TOO_LARGE = "This change is too large to show here.";
const TOO_MANY = "More files are changed here than this page can show.";
const FILE_HEAD = "diff --git ";
const COMMIT = /^[0-9a-f]{40}(?:[0-9a-f]{24})?$/;
const { imul } = Math;

const named = (path) => { if (isLossless(path)) return path; throw new Error(`The name of ${seen(path)} is not UTF-8 text, so nothing can be done with it here.`); };
const literal = (path) => `:(top,literal)${named(path)}`;
const endOf = (said) => (said.length > MOST_SAID ? said.slice(said.indexOf("\n", said.length - MOST_SAID) + 1 || said.length) : said);
const partsOf = (patch) => {
  const parts = patch.split(`\n${FILE_HEAD}`).map((part, n) => (n ? FILE_HEAD + part : part));
  return patch.endsWith("\n") ? parts : parts.slice(0, -1);
};
const isEndless = (part) => part.indexOf("\n") > MOST_HEAD || part.split("\n", MOST_ROWS).length === MOST_ROWS;
const filesOf = (part) => {
  const files = readPatch(part);
  for (const file of files) file.hunks.forEach(pairLines);
  return files;
};
const lettersIn = (file) => file.hunks.reduce((sum, hunk) => hunk.lines.reduce((sum, line) => sum + line.text.length, sum), 0);
const runsOf = (words) => {
  const runs = [];
  let room = 0;
  for (const word of words) {
    room -= word.length + 3;
    if (room < 0) { runs.push([]); room = 16000 - word.length; }
    runs.at(-1).push(word);
  }
  return runs;
};

export const readStatus = (out) => {
  const status = { head: null, branch: null, upstream: null, ahead: 0, behind: 0, staged: new Set(), unstaged: new Set(), conflicts: new Set(), fresh: [] };
  const parts = out.split("\0");
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (part.startsWith("# branch.oid ")) status.head = part.slice(13) === "(initial)" ? null : part.slice(13);
    else if (part.startsWith("# branch.head ")) status.branch = part.slice(14) === "(detached)" ? null : part.slice(14);
    else if (part.startsWith("# branch.upstream ")) status.upstream = part.slice(18);
    else if (part.startsWith("# branch.ab ")) [status.ahead, status.behind] = part.slice(12).split(" ").map((n) => Math.abs(Number(n)));
    else if (part.startsWith("? ")) status.fresh.push(part.slice(2));
    else if (/^[12u] /.test(part)) {
      const kind = part[0];
      const facts = part.split(" ", kind === "1" ? 8 : kind === "2" ? 9 : 10);
      const path = part.slice(facts.join(" ").length + 1);
      if (kind === "u") status.conflicts.add(path);
      if (part[2] !== "." && kind !== "u") status.staged.add(path);
      if (part[3] !== "." || kind === "u") status.unstaged.add(path);
      if (kind === "2") i++;
    }
  }
  return status;
};

export const readCounts = (out) => {
  const parts = out.split("\0");
  const heads = new Map();
  const counts = new Map();
  for (let i = 0; i < parts.length; i++) {
    if (parts[i].startsWith(":")) {
      const [before, mode, id, , letter] = parts[i].split(" ");
      if (heads.size === MOST_FILES) throw new Error(TOO_MANY);
      const from = /^[RC]/.test(letter) ? parts[++i] : null;
      const path = parts[++i];
      heads.set(path, { from, status: /^[ADRC]/.test(letter) ? letter[0] : "M", plain: mode.startsWith("100"), wasId: before === `:${mode}` && letter === "M" ? id : null, many: (heads.get(path)?.many ?? 0) + (letter === "T" ? 2 : 1) });
      continue;
    }
    const at = parts[i].indexOf("\t", parts[i].indexOf("\t") + 1);
    if (at < 0) continue;
    const [add, del] = parts[i].slice(0, at).split("\t");
    let path = parts[i].slice(at + 1);
    if (path === "") { path = parts[i + 2]; i += 2; }
    const count = { path, ...heads.get(path), add: add === "-" ? null : Number(add), del: del === "-" ? null : Number(del) };
    const before = counts.get(path);
    counts.set(path, before ? { ...count, add: before.add + count.add, del: before.del + count.del } : count);
  }
  return [...counts.values()];
};

const GENERATED = /(^|\/)(package-lock\.json|npm-shrinkwrap\.json|lazy-lock\.json|bun\.lockb?|composer\.lock|go\.sum|[^/]+\.lock|pnpm-lock\.yaml|[^/]+\.(min\.(js|css)|snap|map))$|(^|\/)(node_modules|vendor)\//;
const TEST = /(^|[/._-])(tests?|specs?|__tests__)([/._-]|$)/i;
const DEPENDS = /(^|\/)(package\.json|requirements[^/]*\.txt|pyproject\.toml|Cargo\.toml|go\.mod|Gemfile|composer\.json|[^/]+\.csproj|build\.gradle(\.kts)?|pom\.xml)$/;
const SECRET = /(^|\/)(\.env(\.(?!example|sample|template)[^/]*)?|id_(rsa|ed25519|ecdsa)|[^/]+\.(pem|key|p12|pfx)|credentials\.json)$/i;
const NO_CODE = new Set([null, "md", "data", "json"]);

export const traitsOf = (path) => {
  const end = path.slice(-MOST_PATH);
  const generated = GENERATED.test(end);
  const isCode = !generated && !NO_CODE.has(languageOf(end));
  return { generated, isCode, isTest: isCode && TEST.test(end), isDependency: DEPENDS.test(end), isSecret: SECRET.test(end) };
};

export const printOf = (file) => {
  let a = 0xdeadbeef;
  let b = 0x41c6ce57;
  const eat = (text) => {
    for (let i = 0; i < text.length; i++) {
      const code = text.charCodeAt(i);
      a = imul(a ^ code, 2654435761);
      b = imul(b ^ code, 1597334677);
    }
  };
  eat(`${file.status}${file.mode}${String(file.from).slice(-MOST_PATH)}${file.binary}${file.late ? `${file.add} ${file.del}` : ""}`);
  for (const hunk of file.hunks) for (const line of hunk.lines) if (line.kind !== " ") eat(`${line.kind}${line.text}${line.bare ? "" : "\n"}`);
  return (a >>> 0).toString(36) + (b >>> 0).toString(36) + (file.blob ?? "");
};

const finish = (file) => Object.assign(file, traitsOf(file.path), { print: printOf(file), name: seen(file.path) });

export const freshFile = (path, text, mostLines = ROOM.lines, mostLetters = Infinity) => {
  const file = { path, from: null, status: "A", fresh: true, binary: text === null || text.includes("\0"), mode: null, add: 0, del: 0, hunks: [] };
  if (file.binary || text === "") return finish(file);
  const lines = text.split("\n");
  const bare = lines.at(-1) !== "";
  if (!bare) lines.pop();
  file.add = lines.length;
  if (file.add > mostLines || text.length - file.add > mostLetters) return finish({ ...file, late: true });
  file.hunks.push({ old: 0, now: 1, olds: 0, nows: lines.length, about: "", lines: lines.map((line, i) => ({ kind: "+", old: null, now: i + 1, text: line })) });
  if (bare) file.hunks[0].lines.at(-1).bare = true;
  return finish(file);
};

const readBase = (out) => {
  const [name, from, commits] = out.split("\0");
  return from ? { name, from, commits: Number(commits) } : null;
};

const readCommits = (out) => {
  const parts = out.split("\0");
  return Array.from({ length: Math.floor(parts.length / 6) }, (_, i) => {
    const [id, short, subject, at, author, body] = parts.slice(i * 6, i * 6 + 6);
    return { id, short, subject: seen(subject), at: Number(at), author: seen(author), body: body.trim().split("\n", MOST_BODY).map(seen).join("\n") };
  });
};

export const repoOf = ({ exec, read, folder }) => {
  let root = folder;
  let isFound = false;
  const run = (args, more = {}) => exec("git", args, { cwd: root, ...more });
  const ask = async (args) => {
    const { code, stdout } = await run([...READ, ...args]);
    return code === 0 ? stdout.replace(/\n$/, "") : null;
  };
  const must = async (args, more) => {
    const { code, stdout, stderr } = await run(args, more);
    if (code !== 0) throw new Error((stderr || stdout).trim() || `git ended with ${code}`);
    return stdout;
  };
  const countsOf = async (sides) => {
    const { code, stdout, stderr } = await exec("/bin/sh", ["-c", `git "$@" && printf '\\0'`, "sh", ...READ, "diff", ...SHAPE, "--raw", "--numstat", "-z", ...sides, "--"], { cwd: root, timeout: 60000 });
    if (code !== 0) throw new Error(stderr.trim() || `git ended with ${code}`);
    if (stdout !== "\0" && !stdout.endsWith("\0\0")) throw new Error(TOO_MANY);
    return stdout;
  };
  const last = async () => (await ask(["rev-parse", "--verify", "-q", "HEAD"])) ?? (await must([...READ, "hash-object", "-t", "tree", "/dev/null"])).trim();

  const range = ({ from, to }) => (to === null ? [from] : [from, to]);
  const inTurns = async (items, rest, make) => {
    const made = [];
    let begun = 0;
    for (const item of items) {
      if (Date.now() - begun > MS_A_TURN) { await rest(); begun = Date.now(); }
      made.push(await make(item));
    }
    return made;
  };
  const patch = async (sides, paths) => {
    const parts = partsOf(await must([...READ, "diff", ...SHAPE, ...PATCH, ...sides, "--", ...paths], { timeout: 60000 }));
    if (parts.some(isEndless)) throw new Error(TOO_LARGE);
    return parts.flatMap(filesOf);
  };
  const missing = (counts, files) => {
    const sums = new Map();
    for (const { path, add, del } of files) { const [adds, dels, many] = sums.get(path) ?? [0, 0, 0]; sums.set(path, [adds + add, dels + del, many + 1]); }
    return counts.filter(({ path, add, del, many }) => { const sum = sums.get(path); return !sum || sum[2] !== many || (add !== null && (sum[0] !== add || sum[1] !== del)); });
  };
  const blobs = async (paths) => {
    const ids = [];
    for (const run of runsOf(paths)) ids.push(...((await ask(["hash-object", "--no-filters", "--", ...run]))?.split("\n") ?? run.map(() => "")));
    return ids;
  };

  let past = { text: null, value: null };
  const pastOf = ({ remotes, refs, history }) => {
    const text = `${remotes}\0${refs}\0${history}`;
    if (text !== past.text) past = { text, value: readPast({ remotes, refs, history }) };
    return past.value;
  };

  const changes = async (scope, depth = 0, rest = () => {}) => {
    if (scope.kind === "commit" && !COMMIT.test(scope.id)) throw new Error("This is not a commit.");
    const got = await readAll(exec, root, scope, depth);
    if (isFound && got.top !== root) throw new Error("This folder is no longer the top of a repo.");
    if (got.top) { root = got.top; isFound = true; }
    const between = { from: got.from, to: scope.kind === "commit" ? scope.id : null };
    const now = readStatus(got.status ?? (await must([...READ, ...STATUS], { timeout: 60000 })));
    await rest();
    const counts = readCounts(got.counts ?? (await countsOf(range(between))));
    let room = ROOM;
    const isLarge = (file) => {
      if (file.add + file.del > MOST_LINES || lettersIn(file) > MOST_LETTERS) return true;
      const size = sizeOf(file);
      if (!fits(size, without(room, KEPT))) return true;
      room = without(room, size);
      drawAll(file);
      return false;
    };
    const shown = (await inTurns(partsOf(got.patch), rest, (part) => (isEndless(part) ? [] : filesOf(part).filter((file) => !isLarge(file)).map(finish)))).flat();
    const late = missing(counts, shown);
    const later = new Set(late.map(({ path }) => path));
    let files = shown.filter((file) => !later.has(file.path));
    files.push(...await inTurns(late, rest, ({ path, from, status, plain, wasId, add, del }) => finish({ path, from, status, plain, wasId: add === null ? wasId : null, binary: false, mode: null, add: add ?? 0, del: del ?? 0, hunks: [], late: true })));
    let dropped = 0;
    if (between.to === null) {
      const news = now.fresh.slice(0, MOST_NEW).filter((path) => !path.endsWith("/"));
      files.push(...await inTurns(news, rest, async (path) => {
        const text = news.indexOf(path) === news.lastIndexOf(path) ? got.textOf(path) : null;
        const file = freshFile(path, text === undefined ? await read(`${root}/${path}`).catch(() => null) : text, MOST_LINES, MOST_LETTERS);
        return file.late || isLarge(file) ? { ...file, late: true, hunks: [] } : file;
      }));
      dropped = now.fresh.length - news.length;
      const waiting = files.filter((file) => file.late && (file.fresh || (file.plain && file.status !== "D")) && isLossless(file.path));
      const ids = await blobs(waiting.map(({ path }) => path));
      waiting.forEach((file, n) => { file.print += ids[n]; });
      const touched = new Set(waiting.filter(({ wasId }, n) => wasId === ids[n]));
      files = files.filter((file) => !touched.has(file));
    }
    const known = new Set(files.flatMap((file) => [file.path, file.from]));
    if (scope.kind === "work") for (const path of now.staged) if (!known.has(path)) files.push(finish({ path, from: null, status: "M", binary: false, mode: null, add: 0, del: 0, hunks: [], undone: true }));
    for (const file of files) {
      file.staged = between.to === null && !file.fresh && (now.staged.has(file.path) || (file.from !== null && now.staged.has(file.from)));
      file.left = between.to === null && file.from !== null && now.unstaged.has(file.from);
      file.unstaged = between.to === null && (file.fresh === true || file.left || now.unstaged.has(file.path));
      file.conflict = now.conflicts.has(file.path);
    }
    files.sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
    files.forEach((file, i) => { const before = files[i - 1]; file.nth = before?.path === file.path ? before.nth + 1 : 0; });
    await rest();
    const answer = { status: now, base: readBase(got.base), past: pastOf(got), commits: readCommits(got.commits), picked: readCommits(got.picked)[0] ?? null, between, files, dropped, room };
    await rest();
    return answer;
  };

  const partsAt = async (sides, { path, from }) => (await patch(sides, [path, ...(from !== null ? [from] : [])].map(literal))).filter((file) => file.path === path);

  const onDisk = async (file) => {
    const text = await read(`${root}/${named(file.path)}`);
    if (text === null) throw new Error(`${file.name} is no longer there.`);
    return text;
  };
  const opened = async (file, between, most) => {
    const found = file.fresh ? [freshFile(file.path, await onDisk(file), most)] : await partsAt(range(between), file);
    const isIt = file.fresh ? !found[0].late : !missing([{ ...file, many: 1 }], found).length;
    return isIt ? { ...file, ...found[0], print: file.print, late: false } : null;
  };
  const whole = async (file, got) => {
    const { lines } = roomIn(got);
    const shown = file.add + file.del > lines ? null : await opened(file, got.between, lines);
    const size = shown && sizeOf(shown);
    if (!shown || !fits(size, roomIn(got))) throw new Error(TOO_LARGE);
    drawAll(shown);
    return { ...shown, size };
  };

  const text = async (file, between) => (between.to === null ? onDisk(file) : must([...READ, "show", `${between.to}:${named(file.path)}`]));

  const stage = async (files) => {
    const paths = files.filter((file) => file.unstaged).flatMap((file) => [file.path, ...(file.left ? [file.from] : [])]).map(literal);
    for (const run of runsOf(paths)) await must(["add", "-A", "--", ...run]);
  };
  const unstage = async (files) => {
    const paths = files.flatMap((file) => [file.path, ...(file.from !== null ? [file.from] : [])]).map(literal);
    const words = (await ask(["rev-parse", "--verify", "-q", "HEAD"])) ? ["reset", "-q", "HEAD"] : ["rm", "-q", "-r", "--cached"];
    for (const run of runsOf(paths)) await must([...words, "--", ...run]);
  };

  const KEEPS_THE_REST = `letters() { LC_ALL=C tr -d '\\r' | git hash-object --stdin; }
[ ! -f "$path" ] || [ -L "$path" ] || {
  id=$(git -c core.safecrlf=false hash-object -w --path="$path" -- "$path" 2> /dev/null) && [ "$(git cat-file --filters --path="$path" "$id" | letters)" = "$(letters < "./$path")" ]
} || { echo "Git would also write the rest of this file in other letters, as .gitattributes has it, so nothing was done." >&2; exit 1; }`;
  const TAKE_OUT = `path=$4; ${KEEPS_THE_REST}
set -e; f=$(umask 077; mkdir -p "$1"; mktemp "$1/$(date +%Y%m%d-%H%M%S).XXXXXX"); printf %s "$2" > "$f"
[ -z "$3" ] || (umask 077; printf %s "$3" > "$f.staged")
drop() { rm -f "$f" "$f.staged"; exit 1; }
[ -z "$3" ] || git apply -R --cached --whitespace=nowarn "$f.staged" || drop
git apply -R --whitespace=nowarn "$f" || { [ -z "$3" ] || git apply --cached --whitespace=nowarn "$f.staged"; drop; }
printf %s "$f"`;

  const PUT_BACK = `path=$2; ${KEEPS_THE_REST}
exec git apply --whitespace=nowarn "$1"`;
  const TAKE_AWAY = `set -e; f=$(umask 077; mkdir -p "$1"; mktemp -d "$1/$(date +%Y%m%d-%H%M%S).XXXXXX"); mv -- "$2" "$f/file"; printf %s "$f/file"`;
  const BRING_BACK = `set -e; [ ! -e "$2" ] && [ ! -L "$2" ] || { echo "there is a file by that name again" >&2; exit 1; }; mkdir -p "$(dirname -- "$2")"; mv -- "$1" "$2"; rmdir -- "$(dirname -- "$1")"`;

  const patchesOf = async (file, hunks) => {
    const from = await last();
    const [[onDisk], [staged]] = await Promise.all([partsAt([from], file), file.staged ? partsAt(["--cached", from], file) : []]);
    const mark = (of) => JSON.stringify(of?.hunks.map(givenOf).map(({ old, now, lines }) => [old, now, lines.map(({ kind, text, bare }) => [kind, text, bare])]));
    if (mark(onDisk) !== mark(file)) throw new Error(`${file.name} has changed since it was read, so nothing was discarded.`);
    const spans = hunks.map(givenOf).map(changedSpan);
    const same = staged?.hunks.filter((hunk) => { const [start, end] = changedSpan(hunk); return hunks.length === file.hunks.length || spans.some(([from, to]) => start <= to && from <= end); }) ?? [];
    return [patchOf(file, hunks), same.length ? patchOf(staged, same) : ""];
  };

  const takeOut = async (file, hunks, keep) => {
    const path = named(file.path);
    const patches = file.fresh ? [] : await patchesOf(file, hunks);
    if (!patches.every(isLossless)) throw new Error("This change is not UTF-8 text, so it cannot be discarded here.");
    const { code, stdout, stderr } = await exec("/bin/sh", ["-c", ...(file.fresh ? [TAKE_AWAY, "sh", keep, `${root}/${path}`] : [TAKE_OUT, "sh", keep, ...patches, path])], { cwd: root });
    if (code !== 0) throw new Error(stderr.trim() || "It could not be discarded.");
    return { saved: stdout, path, fresh: file.fresh === true, staged: Boolean(patches[1]) };
  };
  const putBack = async ({ saved, path, fresh, staged }) => {
    const { code, stderr } = await exec("/bin/sh", ["-c", ...(fresh ? [BRING_BACK, "sh", saved, `${root}/${path}`] : [PUT_BACK, "sh", saved, path])], { cwd: root });
    if (code !== 0) throw new Error(stderr.trim() || "It could not be put back.");
    if (staged) await run(["apply", "--cached", "--whitespace=nowarn", `${saved}.staged`]);
  };

  const ignored = async (paths) => {
    const { code, stdout } = await run([...READ, "check-ignore", "--", ...paths.map((path) => (path.startsWith(`${root}/`) ? path.slice(root.length + 1) : path))]);
    return code === 0 && stdout.split("\n").length - 1 === paths.length;
  };

  const commit = async (message, all) => {
    if (all && (await must([...READ, "ls-files", "--unmerged"]))) throw new Error("A file is in conflict. Settle it and stage it first.");
    if (all) await must(["add", "-A"]);
    await must(["commit", "-q", "-m", message], { timeout: 600000 });
    return ask(["log", "-1", "--format=%h"]);
  };

  const ASKS_NOTHING = 'export GIT_TERMINAL_PROMPT=0; exec git "$@"';
  const turn = async (args, status) => {
    const { code, stdout, stderr } = await exec("/bin/sh", ["-c", ASKS_NOTHING, "sh", ...args], { cwd: root, timeout: 600000 });
    if (code !== 0) throw new Error(complaintOf(`${endOf(stderr)}\n${endOf(stdout)}`, status) || `git ended with ${code}`);
  };
  const fetch = (status) => turn(["fetch", "--all", "--prune"], status);
  const pull = (status) => turn(["pull", "--no-rebase", "--no-autostash", "--ff-only"], status);
  const push = ({ branch, remote, to, isFirst }, status) => turn(["push", ...(isFirst ? ["--set-upstream"] : []), remote, `refs/heads/${branch}:refs/heads/${to}`], status);
  const switchTo = ({ name, remote, branch }, status) => turn(remote ? ["switch", "-c", branch, "--track", `refs/remotes/${name}`] : ["switch", "--no-guess", name], status);
  const branchOff = (name, status) => turn(["switch", "-c", name], status);

  return { fetch, pull, push, switchTo, branchOff, get root() { return root; }, changes, whole, text, stage, unstage, takeOut, putBack, ignored, commit };
};
