// What the pane asks of git, with the program that runs it handed in, so Node can test it on real repos.
// A read writes nothing under .git: the folder's watch would see it, and each read would start the next.

import { changedSpan, givenOf, markHunk, patchOf, readPatch, seen } from "./diff.js";

const READ = ["--no-optional-locks", "-c", "core.fsmonitor=false", "-c", "diff.autoRefreshIndex=false"];
// The change in one shape, whatever the person's own git config makes of it, and by no program a config names.
const SHAPE = ["--no-color", "--full-index", "--no-ext-diff", "--no-textconv", "--src-prefix=a/", "--dst-prefix=b/", "--no-relative", "--submodule=short", "--ignore-submodules=dirty", "--diff-algorithm=histogram", "-M"];

/** A file with more changed lines than this is read when it is asked for. */
export const MOST_LINES = 3000;
// And so is each file past this many lines of all.
const BUDGET = 40000;
const MOST_NEW = 400;

const COMMIT = /^[0-9a-f]{40}(?:[0-9a-f]{24})?$/;

const literal = (path) => `:(top,literal)${path}`;
const without = (path) => `:(top,exclude,literal)${path}`;

/** Reads `git status --porcelain=v2 --branch -z`: the branch, how far it is from its upstream, and each path. */
export const readStatus = (out) => {
  const status = { branch: null, upstream: null, ahead: 0, behind: 0, staged: new Set(), unstaged: new Set(), conflicts: new Set(), fresh: [] };
  const parts = out.split("\0");
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (part.startsWith("# branch.head ")) status.branch = part.slice(14) === "(detached)" ? null : part.slice(14);
    else if (part.startsWith("# branch.upstream ")) status.upstream = part.slice(18);
    else if (part.startsWith("# branch.ab ")) [status.ahead, status.behind] = part.slice(12).split(" ").map((n) => Math.abs(Number(n)));
    else if (part.startsWith("? ")) status.fresh.push(part.slice(2));
    else if (/^[12u] /.test(part)) {
      const kind = part[0];
      const path = part.split(" ").slice(kind === "1" ? 8 : kind === "2" ? 9 : 10).join(" ");
      if (kind === "u") status.conflicts.add(path);
      if (part[2] !== "." && kind !== "u") status.staged.add(path);
      if (part[3] !== "." || kind === "u") status.unstaged.add(path);
      // The path it was renamed from comes as a part of its own.
      if (kind === "2") i++;
    }
  }
  return status;
};

/** Reads `git diff --raw --numstat -z`, which has every path twice: with its letter and the path it was renamed from,
 *  then with its counts, null for one that is no text. `plain` says that it is a file, and no link or repo. */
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

/** Whether a file is one that a program writes, by its name: it starts folded. */
export const isGenerated = (path) => GENERATED.test(path);

/** A short name for what a file's change is, so a viewed mark holds for that change alone. */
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

/** A file git does not know yet, as the patch that would add it. `text` is null for one that is no text. */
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

/** Git in one repo. `exec` is Herdr's, `read` gives a file's text or null, and rejects for one that is none. */
export const repoOf = ({ exec, read, root, on = null }) => {
  const options = { cwd: root, on };
  const run = (args, more = {}) => exec("git", args, { ...options, ...more });
  const ask = async (args) => {
    const { code, stdout } = await run([...READ, ...args]);
    return code === 0 ? stdout.replace(/\n$/, "") : null;
  };
  const must = async (args, more) => {
    const { code, stdout, stderr } = await run(args, more);
    if (code !== 0) throw new Error((stderr || stdout).trim() || `git ended with ${code}`);
    return stdout;
  };
  const empty = async () => (await must([...READ, "hash-object", "-t", "tree", "/dev/null"])).trim();

  const status = async () => readStatus(await must([...READ, "status", "--porcelain=v2", "--branch", "-z", "--untracked-files=all", "--ignore-submodules=dirty"]));

  /** What the branch is measured from: its upstream for the default branch, as what is not pushed, and the default
   *  branch for any other. Null where the repo has neither. */
  const base = async ({ branch, upstream }) => {
    const named = await ask(["symbolic-ref", "--short", "-q", "refs/remotes/origin/HEAD"]);
    let main = named;
    for (const name of ["origin/main", "origin/master", "main", "master"]) {
      if (main) break;
      if (await ask(["rev-parse", "--verify", "-q", `refs/${name.includes("/") ? "remotes" : "heads"}/${name}`])) main = name;
    }
    const isMain = main !== null && branch === main.replace(/^origin\//, "");
    const name = isMain ? upstream ?? (main === branch ? null : main) : main ?? upstream;
    if (!name) return null;
    const from = await ask(["merge-base", "HEAD", name]);
    if (!from) return null;
    return { name, from, commits: Number(await ask(["rev-list", "--count", `${from}..HEAD`]) ?? 0) };
  };

  /** The last commits: id, short id, subject, time in seconds, author, body, with nothing hidden in what they say. NUL
   *  alone parts them, as it is the one byte a message cannot hold: with any other a stranger's message writes a row of
   *  its own here. */
  const commits = async (count = 40) => {
    const parts = ((await ask(["log", "-z", "--no-show-signature", `-${count}`, "--format=%H%x00%h%x00%s%x00%ct%x00%an%x00%b"])) ?? "").split("\0");
    return Array.from({ length: Math.floor(parts.length / 6) }, (_, i) => {
      const [id, short, subject, at, author, body] = parts.slice(i * 6, i * 6 + 6);
      return { id, short, subject: seen(subject), at: Number(at), author: seen(author), body: body.trim().split("\n").map(seen).join("\n") };
    });
  };

  /** The two sides a scope compares, as git takes them: `to` is null for the files as they are on disk. */
  const sides = async (scope, now) => {
    // The id comes back from what was stored, and git takes a word that begins with a dash as an order.
    if (scope.kind === "commit" && !COMMIT.test(scope.id)) throw new Error("This is not a commit.");
    const head = await ask(["rev-parse", "--verify", "-q", "HEAD"]);
    if (scope.kind === "commit") return { from: (await ask(["rev-parse", "--verify", "-q", `${scope.id}^`])) ?? (await empty()), to: scope.id };
    if (scope.kind === "branch") return { from: (await base(now))?.from ?? head ?? (await empty()), to: null };
    return { from: head ?? (await empty()), to: null };
  };

  const range = ({ from, to }) => (to === null ? [from] : [from, to]);
  /** The files of a patch of git's. Herdr hands on the first 8 MiB of it and says nothing of the rest, so one that ends
   *  within a line is without its last file. */
  const patch = async (sides, paths) => {
    const out = await must([...READ, "diff", ...SHAPE, "-U3", "--inter-hunk-context=0", ...sides, "--", ...paths], { timeout: 60000 });
    const files = readPatch(out);
    if (out !== "" && !out.endsWith("\n")) files.pop();
    return files.map((file) => { file.hunks.forEach(markHunk); return finish(file); });
  };
  /** Those of the files git counted that are not all in what was read of its patch. A link in a file's place is two files
   *  of one path. */
  const missing = (counts, files) => {
    const sums = new Map();
    for (const { path, add, del } of files) { const [adds, dels] = sums.get(path) ?? [0, 0]; sums.set(path, [adds + add, dels + del]); }
    return counts.filter(({ path, add, del }) => { const sum = sums.get(path); return sum?.[0] !== (add ?? 0) || sum[1] !== (del ?? 0); });
  };
  /** Git's name for the text of each path as it is on disk, by no filter a config names, or none where it has none. */
  const blobs = async (paths) => (paths.length ? (await ask(["hash-object", "--no-filters", "--", ...paths]))?.split("\n") ?? [] : []);

  /** The files a scope changes, in the order of their paths, with the repo's status. `dropped` is how many new paths
   *  git names that are not among them, and none for a commit, which has no file of the disk. */
  const changes = async (scope) => {
    const now = await status();
    const between = await sides(scope, now);
    const counts = readCounts(await must([...READ, "diff", ...SHAPE, "--raw", "--numstat", "-z", ...range(between), "--"]));
    let sum = 0;
    const large = counts.filter(({ add, del }) => {
      const lines = (add ?? 0) + (del ?? 0);
      if (lines <= MOST_LINES && sum + lines <= BUDGET) { sum += lines; return false; }
      return true;
    });
    const shown = counts.length > large.length ? await patch(range(between), [":(top)", ...large.map(({ path }) => without(path))]) : [];
    const late = missing(counts, shown);
    const later = new Set(late.map(({ path }) => path));
    const files = shown.filter((file) => !later.has(file.path));
    const onDisk = between.to === null ? late.filter(({ status, plain }) => plain && status !== "D") : [];
    const names = await blobs(onDisk.map(({ path }) => path));
    for (const count of late) files.push(finish({ path: count.path, from: count.from, status: count.status, binary: false, mode: null, add: count.add ?? 0, del: count.del ?? 0, hunks: [], late: true, blob: names[onDisk.indexOf(count)] }));
    let dropped = 0;
    if (between.to === null) {
      const fresh = await Promise.all(now.fresh.slice(0, MOST_NEW).map(async (path) => {
        // A folder is a repo of its own in this one.
        if (path.endsWith("/")) return null;
        const text = await read(`${root}/${path}`, { on }).catch(() => null);
        const file = freshFile(path, text);
        return file.add > MOST_LINES ? { ...file, late: true, whole: file.hunks, hunks: [] } : file;
      }));
      const shown = fresh.filter(Boolean);
      files.push(...shown);
      dropped = now.fresh.length - shown.length;
    }
    // What is staged and stands on disk as it was committed is in no diff of the two, and the next commit takes it.
    const known = new Set(files.flatMap((file) => [file.path, file.from]));
    if (scope.kind === "work") for (const path of now.staged) if (!known.has(path)) files.push(finish({ path, from: null, status: "M", binary: false, mode: null, add: 0, del: 0, hunks: [], undone: true }));
    for (const file of files) {
      file.staged = between.to === null && (now.staged.has(file.path) || (file.from !== null && now.staged.has(file.from)));
      // A rename is staged once the old name's going is, too.
      file.left = between.to === null && file.from !== null && now.unstaged.has(file.from);
      file.unstaged = between.to === null && (file.fresh === true || file.left || now.unstaged.has(file.path));
      file.conflict = now.conflicts.has(file.path);
    }
    files.sort((a, b) => (a.path < b.path ? -1 : 1));
    return { status: now, between, files, dropped };
  };

  /** One file of a patch. Git is given both its names, as with the new one alone it tells a renamed file as a new one. */
  const one = async (sides, { path, from }) => (await patch(sides, [path, ...(from !== null ? [from] : [])].map(literal))).find((file) => file.path === path);

  /** One file that was left for later, whole. */
  const whole = async (file, between) => {
    if (file.whole) return { ...file, late: false, hunks: file.whole };
    const found = await one(range(between), file);
    if (missing([file], found ? [found] : []).length) throw new Error("This change is too large to show here.");
    return { ...file, ...found, print: file.print, late: false };
  };

  /** A file's text on the new side, for the lines between two hunks. */
  const text = (file, between) => (between.to === null ? read(`${root}/${file.path}`, { on }) : must([...READ, "show", `${between.to}:${file.path}`]));

  /** Stages files whole. One that is staged already is passed over, as git knows no path of a removal that is, and with
   *  no path at all it would take everything. */
  const stage = async (files) => {
    const paths = files.filter((file) => file.unstaged).flatMap((file) => [file.path, ...(file.left ? [file.from] : [])]);
    if (paths.length) await must(["add", "-A", "--", ...paths.map(literal)]);
  };
  const unstage = async (files) => {
    const paths = files.flatMap((file) => [file.path, ...(file.from !== null ? [file.from] : [])]).map(literal);
    if (await ask(["rev-parse", "--verify", "-q", "HEAD"])) return must(["reset", "-q", "HEAD", "--", ...paths]);
    return must(["rm", "-q", "-r", "--cached", "--", ...paths]);
  };

  // The patch goes to a file first, so what is thrown away can be had back, also after a restart of Herdr, and with it
  // the patch of what is staged of the same change, which may be an older text of it: left there, the next commit would
  // take it. The index goes first, as another git may hold it, and has it back where the disk does not take the patch.
  // Only the folder kept is the person's alone: git writes the file back by the mask it has.
  const TAKE_OUT = `set -e; f=$(umask 077; mkdir -p "$1"; mktemp "$1/$(date +%Y%m%d-%H%M%S).XXXXXX"); printf %s "$2" > "$f"
[ -z "$3" ] || (umask 077; printf %s "$3" > "$f.staged")
drop() { rm -f "$f" "$f.staged"; exit 1; }
[ -z "$3" ] || git apply -R --cached --whitespace=nowarn "$f.staged" || drop
git apply -R --whitespace=nowarn "$f" || { [ -z "$3" ] || git apply --cached --whitespace=nowarn "$f.staged"; drop; }
printf %s "$f"`;

  // A file git does not know goes away whole, as it is, so it may be of any kind.
  const TAKE_AWAY = `set -e; f=$(umask 077; mkdir -p "$1"; mktemp -d "$1/$(date +%Y%m%d-%H%M%S).XXXXXX"); mv -- "$2" "$f/file"; printf %s "$f/file"`;
  const BRING_BACK = `set -e; [ ! -e "$2" ] && [ ! -L "$2" ] || { echo "there is a file by that name again" >&2; exit 1; }; mkdir -p "$(dirname -- "$2")"; mv -- "$1" "$2"; rmdir -- "$(dirname -- "$1")"`;

  /** The patches that take hunks of a file out of it: one for the disk, and one for what is staged of the same change,
   *  or none. Both are told from the last commit, so one change stands at one place in both, whatever its words are. */
  const patchesOf = async (file, hunks) => {
    const { from } = await sides({ kind: "work" });
    const [onDisk, staged] = await Promise.all([one([from], file), file.staged ? one(["--cached", from], file) : null]);
    // A hunk that moved is not looked for: the first place alike may be another's.
    const mark = (of) => JSON.stringify(of?.hunks.map(givenOf).map(({ old, now, lines }) => [old, now, lines.map(({ kind, text, bare }) => [kind, text, bare])]));
    if (mark(onDisk) !== mark(file)) throw new Error(`${seen(file.path)} has changed since it was read, so nothing was discarded.`);
    const spans = hunks.map(givenOf).map(changedSpan);
    const same = staged?.hunks.filter((hunk) => { const [start, end] = changedSpan(hunk); return hunks.length === file.hunks.length || spans.some(([from, to]) => start <= to && from <= end); }) ?? [];
    return [patchOf(file, hunks), same.length ? patchOf(staged, same) : ""];
  };

  /** Takes hunks of a file out of it and out of what is staged, or a new file away, and gives what `putBack` has it back
   *  by. */
  const takeOut = async (file, hunks, keep) => {
    const patches = file.fresh ? [] : await patchesOf(file, hunks);
    // Herdr reads each byte that is no UTF-8 as this one letter, so git would write that in its place.
    if (patches.some((text) => text.includes("\ufffd"))) throw new Error("This change is not UTF-8 text, so it cannot be discarded here.");
    const { code, stdout, stderr } = await exec("/bin/sh", ["-c", ...(file.fresh ? [TAKE_AWAY, "sh", keep, `${root}/${file.path}`] : [TAKE_OUT, "sh", keep, ...patches])], options);
    if (code !== 0) throw new Error(stderr.trim() || "It could not be discarded.");
    return { saved: stdout, path: file.path, fresh: file.fresh === true, staged: Boolean(patches[1]) };
  };
  /** Puts back what was taken out, on disk and, where the index still has the place of it, as it was staged. */
  const putBack = async ({ saved, path, fresh, staged }) => {
    if (!fresh) {
      await must(["apply", "--whitespace=nowarn", saved]);
      if (staged) await run(["apply", "--cached", "--whitespace=nowarn", `${saved}.staged`]);
      return;
    }
    const { code, stderr } = await exec("/bin/sh", ["-c", BRING_BACK, "sh", saved, `${root}/${path}`], options);
    if (code !== 0) throw new Error(stderr.trim() || "It could not be put back.");
  };

  /** Whether git ignores every one of these paths, so a change of theirs changes nothing here. */
  const ignored = async (paths) => {
    const { code, stdout } = await run([...READ, "check-ignore", "--", ...paths.map((path) => (path.startsWith(`${root}/`) ? path.slice(root.length + 1) : path))]);
    return code === 0 && stdout.split("\n").length - 1 === paths.length;
  };

  /** Commits what is staged, or, with nothing staged, every change. */
  const commit = async (message, all) => {
    if (all && (await status()).conflicts.size) throw new Error("A file is in conflict. Settle it and stage it first.");
    if (all) await must(["add", "-A"]);
    await must(["commit", "-q", "-m", message], { timeout: 600000 });
    return ask(["log", "-1", "--format=%h"]);
  };

  return { root, status, base, commits, changes, whole, text, stage, unstage, takeOut, putBack, ignored, commit };
};

/** Git in the repo a folder is in, on the top of it: git names each file from there, whatever folder it is asked in,
 *  so a page that stood below would read and throw away another file of the same name. A folder in no repo is its own
 *  top. */
export const repoAt = async ({ exec, read, folder }) => {
  const git = await exec("git", [...READ, "rev-parse", "--show-toplevel"], { cwd: folder }).catch(() => null);
  const top = git?.code === 0 ? git.stdout.replace(/\n$/, "") : "";
  return repoOf({ exec, read, root: top || folder });
};
