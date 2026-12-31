import { changedSpan, givenOf, markHunk, patchOf, readPatch, seen } from "./diff.js";
import { complaintOf, readPast } from "./history.js";
import { BUDGET, MOST_LINES, MOST_NEW, PATCH, READ, SHAPE, STATUS, readAll } from "./read.js";

const COMMIT = /^[0-9a-f]{40}(?:[0-9a-f]{24})?$/;

const literal = (path) => `:(top,literal)${path}`;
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
      const path = part.split(" ").slice(kind === "1" ? 8 : kind === "2" ? 9 : 10).join(" ");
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
  const counts = [];
  for (let i = 0; i < parts.length; i++) {
    if (parts[i].startsWith(":")) {
      const [, mode, , , letter] = parts[i].split(" ");
      const from = /^[RC]/.test(letter) ? parts[++i] : null;
      heads.set(parts[++i], { from, status: /^[ADRC]/.test(letter) ? letter[0] : "M", plain: mode.startsWith("100") });
      continue;
    }
    const [add, del, ...rest] = parts[i].split("\t");
    if (!rest.length) continue;
    let path = rest.join("\t");
    if (path === "") { path = parts[i + 2]; i += 2; }
    counts.push({ path, ...heads.get(path), add: add === "-" ? null : Number(add), del: del === "-" ? null : Number(del) });
  }
  return counts;
};

const GENERATED = /(^|\/)(package-lock\.json|npm-shrinkwrap\.json|lazy-lock\.json|bun\.lockb?|composer\.lock|go\.sum|[^/]+\.lock|pnpm-lock\.yaml|[^/]+\.(min\.(js|css)|snap|map))$|(^|\/)(node_modules|vendor)\//;

export const isGenerated = (path) => GENERATED.test(path);

export const printOf = (file) => {
  let a = 0xdeadbeef;
  let b = 0x41c6ce57;
  const eat = (text) => {
    for (let i = 0; i < text.length; i++) {
      const code = text.charCodeAt(i);
      a = Math.imul(a ^ code, 2654435761);
      b = Math.imul(b ^ code, 1597334677);
    }
  };
  eat(`${file.status}${file.mode}${file.from}${file.binary}${file.late ? `${file.add} ${file.del}` : ""}${file.blob ?? ""}`);
  for (const hunk of file.hunks) for (const line of hunk.lines) if (line.kind !== " ") eat(`${line.kind}${line.text}\n`);
  return (a >>> 0).toString(36) + (b >>> 0).toString(36);
};

const finish = (file) => {
  file.print = printOf(file);
  file.generated = isGenerated(file.path);
  return file;
};

export const freshFile = (path, text) => {
  const file = { path, from: null, status: "A", fresh: true, binary: text === null || text.includes("\0"), mode: null, add: 0, del: 0, hunks: [] };
  if (!file.binary && text !== "") {
    const lines = text.split("\n");
    const bare = lines.at(-1) !== "";
    if (!bare) lines.pop();
    file.add = lines.length;
    file.hunks.push({ old: 0, now: 1, olds: 0, nows: lines.length, about: "", lines: lines.map((line, i) => ({ kind: "+", old: null, now: i + 1, text: line })) });
    if (bare) file.hunks[0].lines.at(-1).bare = true;
  }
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
    return { id, short, subject: seen(subject), at: Number(at), author: seen(author), body: body.trim().split("\n").map(seen).join("\n") };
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
  const last = async () => (await ask(["rev-parse", "--verify", "-q", "HEAD"])) ?? (await must([...READ, "hash-object", "-t", "tree", "/dev/null"])).trim();

  const range = ({ from, to }) => (to === null ? [from] : [from, to]);
  const filesOf = (out) => {
    const files = readPatch(out);
    if (out !== "" && !out.endsWith("\n")) files.pop();
    return files.map((file) => { file.hunks.forEach(markHunk); return finish(file); });
  };
  const patch = async (sides, paths) => filesOf(await must([...READ, "diff", ...SHAPE, ...PATCH, ...sides, "--", ...paths], { timeout: 60000 }));
  const missing = (counts, files) => {
    const sums = new Map();
    for (const { path, add, del } of files) { const [adds, dels] = sums.get(path) ?? [0, 0]; sums.set(path, [adds + add, dels + del]); }
    return counts.filter(({ path, add, del }) => { const sum = sums.get(path); return sum?.[0] !== (add ?? 0) || sum[1] !== (del ?? 0); });
  };
  const blobs = async (paths) => (await Promise.all(runsOf(paths).map(async (run) => (await ask(["hash-object", "--no-filters", "--", ...run]))?.split("\n") ?? run.map(() => undefined)))).flat();

  let past = { text: null, value: null };
  const pastOf = ({ remotes, refs, history }) => {
    const text = `${remotes}\0${refs}\0${history}`;
    if (text !== past.text) past = { text, value: readPast({ remotes, refs, history }) };
    return past.value;
  };

  const changes = async (scope, depth = 0) => {
    if (scope.kind === "commit" && !COMMIT.test(scope.id)) throw new Error("This is not a commit.");
    const got = await readAll(exec, root, scope, depth);
    if (isFound && got.top !== root) throw new Error("This folder is no longer the top of a repo.");
    if (got.top) { root = got.top; isFound = true; }
    const between = { from: got.from, to: scope.kind === "commit" ? scope.id : null };
    const now = readStatus(got.status ?? (await must([...READ, ...STATUS], { timeout: 60000 })));
    const counts = readCounts(got.counts ?? (await must([...READ, "diff", ...SHAPE, "--raw", "--numstat", "-z", ...range(between), "--"], { timeout: 60000 })));
    let sum = 0;
    const isLarge = ({ add, del }) => { const lines = (add ?? 0) + (del ?? 0); if (lines > MOST_LINES || sum + lines > BUDGET) return true; sum += lines; return false; };
    const large = new Set(counts.filter(isLarge).map(({ path }) => path));
    const shown = filesOf(got.patch).filter(({ path }) => !large.has(path));
    const late = missing(counts, shown);
    const later = new Set(late.map(({ path }) => path));
    const files = shown.filter((file) => !later.has(file.path));
    const onDisk = between.to === null ? late.filter(({ status, plain }) => plain && status !== "D") : [];
    const names = await blobs(onDisk.map(({ path }) => path));
    for (const count of late) files.push(finish({ path: count.path, from: count.from, status: count.status, binary: false, mode: null, add: count.add ?? 0, del: count.del ?? 0, hunks: [], late: true, blob: names[onDisk.indexOf(count)] }));
    let dropped = 0;
    if (between.to === null) {
      const fresh = await Promise.all(now.fresh.slice(0, MOST_NEW).map(async (path) => {
        if (path.endsWith("/")) return null;
        const text = got.textOf(path);
        const file = freshFile(path, text === undefined ? await read(`${root}/${path}`).catch(() => null) : text);
        return file.add > MOST_LINES ? { ...file, late: true, whole: file.hunks, hunks: [] } : file;
      }));
      const shown = fresh.filter(Boolean);
      files.push(...shown);
      dropped = now.fresh.length - shown.length;
    }
    const known = new Set(files.flatMap((file) => [file.path, file.from]));
    if (scope.kind === "work") for (const path of now.staged) if (!known.has(path)) files.push(finish({ path, from: null, status: "M", binary: false, mode: null, add: 0, del: 0, hunks: [], undone: true }));
    for (const file of files) {
      file.staged = between.to === null && (now.staged.has(file.path) || (file.from !== null && now.staged.has(file.from)));
      file.left = between.to === null && file.from !== null && now.unstaged.has(file.from);
      file.unstaged = between.to === null && (file.fresh === true || file.left || now.unstaged.has(file.path));
      file.conflict = now.conflicts.has(file.path);
    }
    files.sort((a, b) => (a.path < b.path ? -1 : 1));
    return { status: now, base: readBase(got.base), past: pastOf(got), commits: readCommits(got.commits), picked: readCommits(got.picked)[0] ?? null, between, files, dropped };
  };

  const one = async (sides, { path, from }) => (await patch(sides, [path, ...(from !== null ? [from] : [])].map(literal))).find((file) => file.path === path);

  const whole = async (file, between) => {
    if (file.whole) return { ...file, late: false, hunks: file.whole };
    const found = await one(range(between), file);
    if (missing([file], found ? [found] : []).length) throw new Error("This change is too large to show here.");
    return { ...file, ...found, print: file.print, late: false };
  };

  const text = (file, between) => (between.to === null ? read(`${root}/${file.path}`) : must([...READ, "show", `${between.to}:${file.path}`]));

  const stage = async (files) => {
    const paths = files.filter((file) => file.unstaged).flatMap((file) => [file.path, ...(file.left ? [file.from] : [])]).map(literal);
    for (const run of runsOf(paths)) await must(["add", "-A", "--", ...run]);
  };
  const unstage = async (files) => {
    const paths = files.flatMap((file) => [file.path, ...(file.from !== null ? [file.from] : [])]).map(literal);
    const words = (await ask(["rev-parse", "--verify", "-q", "HEAD"])) ? ["reset", "-q", "HEAD"] : ["rm", "-q", "-r", "--cached"];
    for (const run of runsOf(paths)) await must([...words, "--", ...run]);
  };

  const TAKE_OUT = `set -e; f=$(umask 077; mkdir -p "$1"; mktemp "$1/$(date +%Y%m%d-%H%M%S).XXXXXX"); printf %s "$2" > "$f"
[ -z "$3" ] || (umask 077; printf %s "$3" > "$f.staged")
drop() { rm -f "$f" "$f.staged"; exit 1; }
[ -z "$3" ] || git apply -R --cached --whitespace=nowarn "$f.staged" || drop
git apply -R --whitespace=nowarn "$f" || { [ -z "$3" ] || git apply --cached --whitespace=nowarn "$f.staged"; drop; }
printf %s "$f"`;

  const TAKE_AWAY = `set -e; f=$(umask 077; mkdir -p "$1"; mktemp -d "$1/$(date +%Y%m%d-%H%M%S).XXXXXX"); mv -- "$2" "$f/file"; printf %s "$f/file"`;
  const BRING_BACK = `set -e; [ ! -e "$2" ] && [ ! -L "$2" ] || { echo "there is a file by that name again" >&2; exit 1; }; mkdir -p "$(dirname -- "$2")"; mv -- "$1" "$2"; rmdir -- "$(dirname -- "$1")"`;

  const patchesOf = async (file, hunks) => {
    const from = await last();
    const [onDisk, staged] = await Promise.all([one([from], file), file.staged ? one(["--cached", from], file) : null]);
    const mark = (of) => JSON.stringify(of?.hunks.map(givenOf).map(({ old, now, lines }) => [old, now, lines.map(({ kind, text, bare }) => [kind, text, bare])]));
    if (mark(onDisk) !== mark(file)) throw new Error(`${seen(file.path)} has changed since it was read, so nothing was discarded.`);
    const spans = hunks.map(givenOf).map(changedSpan);
    const same = staged?.hunks.filter((hunk) => { const [start, end] = changedSpan(hunk); return hunks.length === file.hunks.length || spans.some(([from, to]) => start <= to && from <= end); }) ?? [];
    return [patchOf(file, hunks), same.length ? patchOf(staged, same) : ""];
  };

  const takeOut = async (file, hunks, keep) => {
    const patches = file.fresh ? [] : await patchesOf(file, hunks);
    if (patches.some((text) => text.includes("\ufffd"))) throw new Error("This change is not UTF-8 text, so it cannot be discarded here.");
    const { code, stdout, stderr } = await exec("/bin/sh", ["-c", ...(file.fresh ? [TAKE_AWAY, "sh", keep, `${root}/${file.path}`] : [TAKE_OUT, "sh", keep, ...patches])], { cwd: root });
    if (code !== 0) throw new Error(stderr.trim() || "It could not be discarded.");
    return { saved: stdout, path: file.path, fresh: file.fresh === true, staged: Boolean(patches[1]) };
  };
  const putBack = async ({ saved, path, fresh, staged }) => {
    if (!fresh) {
      await must(["apply", "--whitespace=nowarn", saved]);
      if (staged) await run(["apply", "--cached", "--whitespace=nowarn", `${saved}.staged`]);
      return;
    }
    const { code, stderr } = await exec("/bin/sh", ["-c", BRING_BACK, "sh", saved, `${root}/${path}`], { cwd: root });
    if (code !== 0) throw new Error(stderr.trim() || "It could not be put back.");
  };

  const ignored = async (paths) => {
    const { code, stdout } = await run([...READ, "check-ignore", "--", ...paths.map((path) => (path.startsWith(`${root}/`) ? path.slice(root.length + 1) : path))]);
    return code === 0 && stdout.split("\n").length - 1 === paths.length;
  };

  const commit = async (message, all) => {
    if (all && readStatus(await must([...READ, ...STATUS])).conflicts.size) throw new Error("A file is in conflict. Settle it and stage it first.");
    if (all) await must(["add", "-A"]);
    await must(["commit", "-q", "-m", message], { timeout: 600000 });
    return ask(["log", "-1", "--format=%h"]);
  };

  const ASKS_NOTHING = 'export GIT_TERMINAL_PROMPT=0; exec git "$@"';
  const turn = async (args, status) => {
    const { code, stdout, stderr } = await exec("/bin/sh", ["-c", ASKS_NOTHING, "sh", ...args], { cwd: root, timeout: 600000 });
    if (code !== 0) throw new Error(complaintOf(`${stderr}\n${stdout}`, status) || `git ended with ${code}`);
  };
  const fetch = (status) => turn(["fetch", "--all", "--prune"], status);
  const pull = (status) => turn(["pull", "--no-rebase", "--no-autostash", "--ff-only"], status);
  const push = ({ branch, remote, to, isFirst }, status) => turn(["push", ...(isFirst ? ["--set-upstream"] : []), remote, `refs/heads/${branch}:refs/heads/${to}`], status);
  const switchTo = ({ name, remote, branch }, status) => turn(remote ? ["switch", "-c", branch, "--track", `refs/remotes/${name}`] : ["switch", "--no-guess", name], status);
  const branchOff = (name, status) => turn(["switch", "-c", name], status);

  return { fetch, pull, push, switchTo, branchOff, get root() { return root; }, changes, whole, text, stage, unstage, takeOut, putBack, ignored, commit };
};
