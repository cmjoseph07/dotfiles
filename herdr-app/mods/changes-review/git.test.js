// The pane's git on real repos. node --test herdr-app/mods/changes-review/
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, readlinkSync, realpathSync, renameSync, rmSync, statSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { after, test } from "node:test";
import { grown } from "./diff.js";
import { freshFile, isGenerated, printOf, repoAt, repoOf } from "./git.js";

const made = [];
after(() => { for (const folder of made) rmSync(folder, { recursive: true, force: true }); });

const env = { PATH: process.env.PATH, HOME: "/nonexistent", TMPDIR: tmpdir(), GIT_CONFIG_GLOBAL: "/dev/null", GIT_CONFIG_NOSYSTEM: "1", GIT_AUTHOR_NAME: "t", GIT_AUTHOR_EMAIL: "t@t", GIT_COMMITTER_NAME: "t", GIT_COMMITTER_EMAIL: "t@t" };
const setup = (files = {}, { most = 8 << 20 } = {}) => {
  const root = mkdtempSync(join(tmpdir(), "review-git-"));
  made.push(root);
  const git = (...args) => execFileSync("git", args, { cwd: root, env, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  const write = (path, text) => { mkdirSync(dirname(join(root, path)), { recursive: true }); writeFileSync(join(root, path), text); };
  git("init", "-q", "-b", "main");
  if (Object.keys(files).length) {
    for (const [path, text] of Object.entries(files)) write(path, text);
    git("add", "-A");
    git("commit", "-qm", "first");
  }
  const exec = async (command, args, { cwd }) => {
    // Herdr hands on the first 8 MiB of what a program writes, and says nothing of the rest.
    const { status, stdout, stderr } = spawnSync(command, args, { cwd, env, encoding: "utf8", maxBuffer: 64 << 20 });
    return { code: status, stdout: stdout.slice(0, most), stderr };
  };
  const read = async (path) => {
    const bytes = readFileSync(path);
    if (bytes.length > 1 << 20) throw new Error("too large");
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  };
  const keep = mkdtempSync(join(tmpdir(), "review-keep-"));
  made.push(keep);
  return { root, git, write, keep, text: (path) => readFileSync(join(root, path), "utf8"), repo: repoOf({ exec, read, root }), at: (folder) => repoAt({ exec, read, folder: join(root, folder) }) };
};
const lines = (n, change = {}) => Array.from({ length: n }, (_, i) => change[i + 1] ?? `line ${i + 1}`).join("\n") + "\n";
const brief = ({ files }) => files.map((file) => `${file.status} ${file.path} +${file.add} -${file.del}`);
const WORK = { kind: "work" };

test("what is not committed: changed, staged, new and removed files in the order of their paths", async () => {
  const r = setup({ "b.txt": lines(5), "a/x.txt": "x\n", "gone.txt": "1\n" });
  r.write("b.txt", lines(5, { 2: "two" }));
  r.write("a/new file.txt", "one\ntwo\n");
  r.write("a/x.txt", "y\n");
  rmSync(join(r.root, "gone.txt"));
  r.git("add", "b.txt");
  const got = await r.repo.changes(WORK);
  assert.deepEqual(brief(got), ["A a/new file.txt +2 -0", "M a/x.txt +1 -1", "M b.txt +1 -1", "D gone.txt +0 -1"]);
  assert.deepEqual(got.files.map((file) => [file.staged, file.unstaged]), [[false, true], [false, true], [true, false], [false, true]]);
  assert.equal(got.status.branch, "main");
});

test("a read leaves .git as it was, so the folder's watch sees nothing of it", async () => {
  const r = setup({ "a.txt": lines(5) });
  r.write("a.txt", lines(5));
  r.write("b.txt", "b\n");
  const seen = () => readdirSync(join(r.root, ".git"), { recursive: true }).map((path) => { const s = statSync(join(r.root, ".git", path)); return `${path} ${s.mtimeMs} ${s.ctimeMs} ${s.size}`; }).join("\n");
  const before = seen();
  await r.repo.changes(WORK);
  await r.repo.changes({ kind: "branch" });
  await r.repo.commits();
  assert.equal(seen(), before);
});

test("a repo with no commit, and one with nothing changed", async () => {
  const r = setup();
  r.write("a.txt", "a\n");
  r.write("b.txt", "b\n");
  r.git("add", "a.txt");
  assert.deepEqual(brief(await r.repo.changes(WORK)), ["A a.txt +1 -0", "A b.txt +1 -0"]);
  const clean = setup({ "a.txt": "a\n" });
  assert.deepEqual(brief(await clean.repo.changes(WORK)), []);
});

test("a branch is measured from the default one, and the default one from what is pushed", async () => {
  const r = setup({ "a.txt": "a\n" });
  assert.equal(await r.repo.base({ branch: "main", upstream: null }), null);
  const remote = mkdtempSync(join(tmpdir(), "review-remote-"));
  made.push(remote);
  execFileSync("git", ["init", "-q", "--bare", remote], { env });
  r.git("remote", "add", "origin", remote);
  r.git("push", "-qu", "origin", "main");
  r.write("a.txt", "a2\n");
  r.git("commit", "-qam", "second");
  let got = await r.repo.changes({ kind: "branch" });
  assert.deepEqual([brief(got), got.status.ahead], [["M a.txt +1 -1"], 1]);
  assert.deepEqual(await r.repo.base(got.status), { name: "origin/main", from: r.git("rev-parse", "origin/main").trim(), commits: 1 });
  r.git("push", "-q");
  r.git("checkout", "-qb", "work");
  r.write("b.txt", "b\n");
  r.git("add", "-A");
  r.git("commit", "-qm", "third");
  r.write("c.txt", "c\n");
  got = await r.repo.changes({ kind: "branch" });
  assert.deepEqual(brief(got), ["A b.txt +1 -0", "A c.txt +1 -0"]);
  assert.equal((await r.repo.base(got.status)).commits, 1);
});

// A merge of two branches that each changed the one line of a file.
const inConflict = (path) => {
  const r = setup({ [path]: "a\n" });
  r.git("switch", "-qc", "other");
  r.write(path, "other\n");
  r.git("commit", "-qam", "other");
  r.git("switch", "-q", "main");
  r.write(path, "main\n");
  r.git("commit", "-qam", "main");
  assert.throws(() => r.git("merge", "other"));
  return r;
};

test("a commit alone, the first one too, and the list of them", async () => {
  const r = setup({ "a.txt": "a\n" });
  r.write("a.txt", "b\n");
  r.git("commit", "-qam", "a subject | with, signs");
  r.write("a.txt", "not committed\n");
  const [last, first] = await r.repo.commits();
  assert.equal(last.body, "");
  assert.deepEqual([last.subject, first.subject, last.author], ["a subject | with, signs", "first", "t"]);
  assert.deepEqual(brief(await r.repo.changes({ kind: "commit", id: last.id })), ["M a.txt +1 -1"]);
  const got = await r.repo.changes({ kind: "commit", id: first.id });
  assert.deepEqual(brief(got), ["A a.txt +1 -0"]);
  assert.equal(await r.repo.text(got.files[0], got.between), "a\n");
});

// What a stranger's repo can bring: git takes any byte but NUL in a message, the two that part records and fields too.
test("a commit's message is no more than its message, whatever bytes it holds", async () => {
  const r = setup({ "a.txt": "a\n" });
  const forged = ["--output=../forged", "3f2c1aa", "Fix the build", "1700000000", "someone", ""].join("\x1f");
  r.write("a.txt", "b\n");
  r.git("commit", "-qam", `real\x1fnot the author\n\nbody\x1e${forged}\x1e\x1e`);
  const got = await r.repo.commits();
  assert.deepEqual(got.map(({ subject, author }) => [subject, author]), [["real␟not the author", "t"], ["first", "t"]]);
  assert.equal(got[0].body, `body\x1e${forged}\x1e\x1e`.replaceAll("\x1e", "␞").replaceAll("\x1f", "␟"));
  assert.ok(got.every(({ id, short }) => /^[0-9a-f]{40}$/.test(id) && id.startsWith(short)));
});

test("a commit is looked at by its id alone, and any other word is given to no git", async () => {
  const r = setup({ "a.txt": "a\n" });
  const out = join(r.root, "written");
  for (const id of [`--output=${out}`, "HEAD", "main", "", null]) await assert.rejects(r.repo.changes({ kind: "commit", id }), /not a commit/);
  assert.equal(existsSync(out), false);
});

test("the list of commits checks no signature, so it runs no program a config names for that", async () => {
  const r = setup({ "a.txt": "a\n" });
  const canary = join(r.root, "canary");
  r.write("sign.sh", `#!/bin/sh\n: > "${canary}"\n`);
  chmodSync(join(r.root, "sign.sh"), 0o755);
  const [tree, head] = [r.git("rev-parse", "HEAD^{tree}").trim(), r.git("rev-parse", "HEAD").trim()];
  r.write("signed", `tree ${tree}\nparent ${head}\nauthor t <t@t> 1700000000 +0000\ncommitter t <t@t> 1700000000 +0000\ngpgsig -----BEGIN PGP SIGNATURE-----\n \n x\n -----END PGP SIGNATURE-----\n\nsigned\n`);
  r.git("reset", "-q", "--soft", r.git("hash-object", "-t", "commit", "-w", "signed").trim());
  r.git("config", "log.showSignature", "true");
  r.git("config", "gpg.program", join(r.root, "sign.sh"));
  assert.deepEqual((await r.repo.commits()).map(({ subject }) => subject), ["signed", "first"]);
  assert.equal(existsSync(canary), false);
  spawnSync("git", ["log", "-1"], { cwd: r.root, env });
  assert.equal(existsSync(canary), true, "the signature is one that git would have checked");
});

// New files and a repo of its own: past the first 400 paths none is read, and the repo is none of them.
const withInner = (files) => {
  const r = setup({ "a.txt": "a\n" });
  for (let i = 0; i < files; i++) r.write(`new${i}.txt`, `${i}\n`);
  r.write("inner/x.txt", "x\n");
  execFileSync("git", ["init", "-q"], { cwd: join(r.root, "inner"), env });
  return r;
};

test("every new path that is not on the page is counted, a repo inside the repo among them", async () => {
  for (const [made, shown, left] of [[412, 399, 14], [0, 0, 1]]) {
    const { files, dropped } = await withInner(made).repo.changes(WORK);
    assert.deepEqual([files.length, dropped], [shown, left]);
  }
});

test("the page of a commit shows no new file of the disk, and counts none as left out", async () => {
  const r = withInner(412);
  const [{ id }] = await r.repo.commits();
  const { files, dropped } = await r.repo.changes({ kind: "commit", id });
  assert.deepEqual([files.length, dropped], [1, 0]);
});

test("a file with very many changed lines comes later, whole", async () => {
  const r = setup({ "big.txt": lines(10), "small.txt": "a\n" });
  r.write("big.txt", lines(5000));
  r.write("new big.txt", lines(4000));
  r.write("small.txt", "b\n");
  const got = await r.repo.changes(WORK);
  assert.deepEqual(got.files.map((file) => [file.path, file.late ?? false, file.add, file.hunks.length]), [["big.txt", true, 4990, 0], ["new big.txt", true, 4000, 0], ["small.txt", false, 1, 1]]);
  for (const file of got.files.slice(0, 2)) assert.deepEqual([(await r.repo.whole(file, got.between)).hunks.length, file.path], [1, file.path]);
});

test("a file that comes later has its letter, and comes as what it is", async () => {
  const big = lines(4000);
  const r = setup({ "gone.txt": big, "old.txt": big.replaceAll("line", "x") });
  rmSync(join(r.root, "gone.txt"));
  r.git("mv", "old.txt", "now.txt");
  r.write("now.txt", big.replace(/line (\d*[0246])\n/g, "y $1\n").replaceAll("line", "x"));
  r.write("add.txt", big.replaceAll("line", "another"));
  r.git("add", "add.txt");
  const got = await r.repo.changes(WORK);
  assert.deepEqual(got.files.map(({ status, path, from, late }) => [status, path, from, late]), [["A", "add.txt", null, true], ["D", "gone.txt", null, true], ["R", "now.txt", "old.txt", true]]);
  const now = await r.repo.whole(got.files[2], got.between);
  assert.deepEqual([now.status, now.from, now.late, now.add], ["R", "old.txt", false, got.files[2].add]);
  await r.repo.takeOut(now, now.hunks, r.keep);
  assert.equal(r.text("now.txt"), big.replaceAll("line", "x"));
});

test("a file that comes later, and one that is no text, are another once their text is, with as many lines", async () => {
  const r = setup({ "big.txt": lines(10), "x.bin": "a\0b", "gone.txt": lines(4000) });
  rmSync(join(r.root, "gone.txt"));
  const prints = async (word) => { r.write("big.txt", lines(5000, { 2000: word })); r.write("x.bin", `a\0${word}`); return (await r.repo.changes(WORK)).files.map(({ print }) => print); };
  const [good, evil, again] = [await prints("good"), await prints("evil"), await prints("good")];
  assert.deepEqual([good[0] === evil[0], good[1] === evil[1], good[2] === evil[2]], [false, true, false]);
  assert.deepEqual(again, good);
});

test("a file that is past what Herdr hands on of git's words comes later, and is on the page", async () => {
  const files = Object.fromEntries(["a.txt", "b.txt", "c.txt"].map((name) => [name, "x".repeat(3000) + "\n"]));
  const r = setup(files, { most: 9000 });
  for (const name of Object.keys(files)) r.write(name, "y".repeat(3000) + "\n");
  const got = await r.repo.changes(WORK);
  assert.deepEqual(got.files.map(({ path, late, add, del }) => [path, late ?? false, add, del]), [["a.txt", false, 1, 1], ["b.txt", true, 1, 1], ["c.txt", true, 1, 1]]);
  assert.equal((await r.repo.whole(got.files[2], got.between)).hunks.length, 1);
  r.write("a.txt", "z".repeat(9000) + "\n");
  const { files: [a], between } = await r.repo.changes(WORK);
  await assert.rejects(r.repo.whole(a, between), /too large/);
});

test("what is thrown away is out of the file and out of the index, and comes back", async () => {
  const r = setup({ "a.txt": lines(40) });
  const changed = lines(40, { 3: "three", 35: "x" });
  r.write("a.txt", changed);
  r.git("add", "-A");
  r.write("new.txt", "n\n");
  const { files: [a, fresh] } = await r.repo.changes(WORK);
  const saved = await r.repo.takeOut(a, [a.hunks[0]], r.keep);
  assert.equal(r.text("a.txt"), lines(40, { 35: "x" }));
  assert.equal(r.git("show", ":a.txt"), lines(40, { 35: "x" }));
  await r.repo.putBack(saved);
  assert.equal(r.text("a.txt"), changed);
  const both = await r.repo.takeOut(a, a.hunks, r.keep);
  assert.equal(r.text("a.txt"), lines(40));
  await r.repo.putBack(both);
  assert.equal(r.text("a.txt"), changed);
  const gone = await r.repo.takeOut(fresh, fresh.hunks, r.keep);
  assert.equal(existsSync(join(r.root, "new.txt")), false);
  r.write("new.txt", "another\n");
  await assert.rejects(r.repo.putBack(gone), /by that name again/);
  assert.equal(r.text("new.txt"), "another\n");
  rmSync(join(r.root, "new.txt"));
  await r.repo.putBack(gone);
  assert.equal(r.text("new.txt"), "n\n");
});

// A new file at the top and an edited one below it, of one name.
const twoNotes = () => {
  const r = setup({ "sub/notes.txt": "below\n" });
  r.write("sub/notes.txt", "below, edited\n");
  r.write("notes.txt", "at the top\n");
  return r;
};

test("a page opened below the top of its repo stands on the top, and lists each file with its own text", async () => {
  const r = twoNotes();
  const repo = await r.at("sub");
  const { files } = await repo.changes(WORK);
  assert.deepEqual(files.map((file) => [file.path, file.hunks[0].lines.filter((line) => line.kind === "+").map((line) => line.text)]), [["notes.txt", ["at the top"]], ["sub/notes.txt", ["below, edited"]]]);
  assert.equal(repo.root, realpathSync(r.root));
});

test("what is thrown away there is the file that was meant, and not the one of its name below", async () => {
  const r = twoNotes();
  const repo = await r.at("sub");
  const { files: [top] } = await repo.changes(WORK);
  const saved = await repo.takeOut(top, top.hunks, r.keep);
  assert.deepEqual([existsSync(join(r.root, "notes.txt")), r.text("sub/notes.txt")], [false, "below, edited\n"]);
  await repo.putBack(saved);
  assert.deepEqual([r.text("notes.txt"), r.text("sub/notes.txt")], ["at the top\n", "below, edited\n"]);
});

test("a folder in no repo is its own top, and git says at the read that it is none", async () => {
  const folder = mkdtempSync(join(tmpdir(), "review-none-"));
  made.push(folder);
  const repo = await setup().at(`../${basename(folder)}`);
  assert.equal(repo.root, folder);
  await assert.rejects(repo.changes(WORK), /not a git repository/);
});

test("a file of any kind that is thrown away comes back as it was", async () => {
  const r = setup({ "run.sh": "#!/bin/sh\n", "keep.txt": "k\n" });
  chmodSync(join(r.root, "run.sh"), 0o755);
  r.git("commit", "-qam", "runs");
  rmSync(join(r.root, "run.sh"));
  r.write("tool/x.bin", "a\0b");
  chmodSync(join(r.root, "tool/x.bin"), 0o755);
  symlinkSync("keep.txt", join(r.root, "z link"));
  const { files } = await r.repo.changes(WORK);
  assert.deepEqual(files.map((file) => file.path), ["run.sh", "tool/x.bin", "z link"]);
  const saved = [];
  for (const file of files) saved.push(await r.repo.takeOut(file, file.hunks, r.keep));
  assert.equal(statSync(join(r.root, "run.sh")).mode & 0o777, 0o755);
  assert.deepEqual(brief(await r.repo.changes(WORK)), []);
  for (const one of saved) await r.repo.putBack(one);
  assert.equal(existsSync(join(r.root, "run.sh")), false);
  assert.equal(r.text("tool/x.bin"), "a\0b");
  assert.equal(statSync(join(r.root, "tool/x.bin")).mode & 0o777, 0o755);
  assert.equal(readlinkSync(join(r.root, "z link")), "keep.txt");
});

test("a renamed file and one in conflict are each on the page once, by their own names", async () => {
  const r = setup({ "d/old name.txt": lines(30) });
  r.git("mv", "d/old name.txt", "d/new name.txt");
  r.write("d/new name.txt", lines(30, { 5: "five" }));
  const { files, status } = await r.repo.changes(WORK);
  assert.deepEqual(files.map((file) => [file.path, file.from, file.status, file.add, file.del, file.staged, file.unstaged, file.conflict]), [["d/new name.txt", "d/old name.txt", "R", 1, 1, true, true, false]]);
  assert.deepEqual([[...status.staged], [...status.unstaged]], [["d/new name.txt"], ["d/new name.txt"]]);
  const other = inConflict("a b.txt");
  assert.deepEqual((await other.repo.changes(WORK)).files.map((file) => [file.path, file.conflict, file.staged, file.unstaged]), [["a b.txt", true, false, true]]);
});

test("a staged new file of any name and mode is thrown away whole, and comes back as it was", async () => {
  const name = 'd/run "it"\t\\ é.sh';
  const r = setup({ "k.txt": "k\n" });
  r.write(name, "#!/bin/sh\nx  \nlast");
  chmodSync(join(r.root, name), 0o755);
  r.git("add", "-A");
  const { files: [file] } = await r.repo.changes(WORK);
  assert.equal(file.path, name);
  const saved = await r.repo.takeOut(file, file.hunks, r.keep);
  assert.deepEqual([existsSync(join(r.root, name)), r.git("ls-files")], [false, "k.txt\n"]);
  await r.repo.putBack(saved);
  assert.deepEqual([r.text(name), statSync(join(r.root, name)).mode & 0o777], ["#!/bin/sh\nx  \nlast", 0o755]);
});

test("the person's rules on blanks change nothing of what is thrown away, or of what comes back", async () => {
  for (const [was, is] of [["line 9", "nine  \t"], ["nine  \t", "line 9"]]) for (const rule of ["fix", "error"]) {
    const r = setup({ "a.txt": lines(20, { 9: was }) });
    r.git("config", "apply.whitespace", rule);
    r.write("a.txt", lines(20, { 9: is }));
    r.git("add", "-A");
    const { files: [a] } = await r.repo.changes(WORK);
    const saved = await r.repo.takeOut(a, a.hunks, r.keep);
    assert.deepEqual([r.text("a.txt"), r.git("show", ":a.txt")], [lines(20, { 9: was }), lines(20, { 9: was })]);
    await r.repo.putBack(saved);
    assert.deepEqual([r.text("a.txt"), r.git("show", ":a.txt")], [lines(20, { 9: is }), lines(20, { 9: is })]);
  }
});

test("a new file whose folder went with it comes back, and never over a link", async () => {
  const r = setup({ "k.txt": "k\n" });
  r.write("d/e/new.txt", "n\n");
  const { files: [fresh] } = await r.repo.changes(WORK);
  const saved = await r.repo.takeOut(fresh, fresh.hunks, r.keep);
  symlinkSync("nowhere", join(r.root, "d/e/new.txt"));
  await assert.rejects(r.repo.putBack(saved), /by that name again/);
  assert.equal(readlinkSync(join(r.root, "d/e/new.txt")), "nowhere");
  rmSync(join(r.root, "d"), { recursive: true });
  await r.repo.putBack(saved);
  assert.deepEqual([r.text("d/e/new.txt"), readdirSync(r.keep)], ["n\n", []]);
});

const index = (r) => r.git("status", "--porcelain").split("\n").filter(Boolean);

test("a change that was staged and then edited is thrown away out of the index too, and comes back in both", async () => {
  const r = setup({ "a.txt": lines(40), "b.txt": "b\n" });
  r.write("a.txt", lines(40, { 5: "STAGED", 30: "also staged" }));
  r.write("b.txt", "b2\n");
  r.git("add", "-A");
  r.write("a.txt", lines(40, { 5: "LATER", 30: "also staged" }));
  const { files: [a] } = await r.repo.changes(WORK);
  const saved = await r.repo.takeOut(a, [a.hunks[0]], r.keep);
  assert.equal(r.text("a.txt"), lines(40, { 30: "also staged" }));
  assert.equal(r.git("show", ":a.txt"), lines(40, { 30: "also staged" }));
  assert.equal(readdirSync(r.keep).every((name) => (statSync(join(r.keep, name)).mode & 0o777) === 0o600), true);
  await r.repo.putBack(saved);
  assert.equal(r.text("a.txt"), lines(40, { 5: "LATER", 30: "also staged" }));
  assert.equal(r.git("show", ":a.txt"), lines(40, { 5: "STAGED", 30: "also staged" }));
});

test("a change that is not staged leaves the staged ones of its file staged as it is thrown away", async () => {
  const r = setup({ "a.txt": lines(40) });
  r.write("a.txt", lines(40, { 5: "staged" }));
  r.git("add", "-A");
  r.write("a.txt", lines(40, { 5: "staged", 30: "not staged" }));
  const { files: [a] } = await r.repo.changes(WORK);
  await r.repo.putBack(await r.repo.takeOut(a, [a.hunks[1]], r.keep));
  await r.repo.takeOut(a, [a.hunks[1]], r.keep);
  assert.equal(r.text("a.txt"), lines(40, { 5: "staged" }));
  assert.deepEqual(index(r), ["M  a.txt"]);
});

test("what is staged goes with a file that is thrown away whole, also where it is no longer on disk", async () => {
  const r = setup({ "a.txt": lines(40) });
  r.write("a.txt", lines(40, { 5: "staged" }));
  r.git("add", "-A");
  r.write("a.txt", lines(40, { 30: "later" }));
  const { files: [a] } = await r.repo.changes(WORK);
  await r.repo.takeOut(a, a.hunks, r.keep);
  assert.deepEqual([r.text("a.txt"), index(r)], [lines(40), []]);
});

test("a line that is staged beside the one that was changed later is of the same change", async () => {
  const r = setup({ "a.txt": lines(40) });
  r.write("a.txt", lines(40, { 5: "line 5\nstaged" }));
  r.git("add", "-A");
  r.write("a.txt", lines(40, { 5: "later\nstaged", 30: "x" }));
  const { files: [a] } = await r.repo.changes(WORK);
  await r.repo.takeOut(a, [a.hunks[0]], r.keep);
  assert.deepEqual([r.text("a.txt"), index(r)], [lines(40, { 30: "x" }), [" M a.txt"]]);
});

test("a new file that was staged and then edited is thrown away whole, also in a repo with no commit", async () => {
  for (const r of [setup({ "a.txt": "a\n" }), setup()]) {
    r.write("n.txt", "one\n");
    r.git("add", "n.txt");
    r.write("n.txt", "one\ntwo\n");
    const file = (await r.repo.changes(WORK)).files.find(({ path }) => path === "n.txt");
    const saved = await r.repo.takeOut(file, file.hunks, r.keep);
    assert.deepEqual([existsSync(join(r.root, "n.txt")), index(r)], [false, []]);
    await r.repo.putBack(saved);
    assert.deepEqual([r.text("n.txt"), r.git("show", ":n.txt")], ["one\ntwo\n", "one\n"]);
  }
});

test("what is staged and no longer on disk is on the page, as the next commit takes it", async () => {
  const r = setup({ "a.txt": "a\n", "b.txt": "b\n" });
  r.write("a.txt", "staged\n");
  r.write("n.txt", "new\n");
  r.git("add", "-A");
  r.write("a.txt", "a\n");
  rmSync(join(r.root, "n.txt"));
  const got = await r.repo.changes(WORK);
  assert.deepEqual(got.files.map(({ path, staged, unstaged, undone, hunks }) => [path, staged, unstaged, undone, hunks]), [["a.txt", true, true, true, []], ["n.txt", true, true, true, []]]);
  assert.deepEqual(brief(await r.repo.changes({ kind: "branch" })), []);
  await r.repo.stage(got.files);
  assert.deepEqual([index(r), brief(await r.repo.changes(WORK))], [[], []]);
});

test("all is staged where a removal, a rename or an edited rename is staged already, and unstaged again", async () => {
  const r = setup({ "a.txt": lines(20), "b.txt": "b\n", "c.txt": "c\n", "d.txt": lines(30).replaceAll("line", "d") });
  r.git("rm", "-q", "b.txt");
  r.git("mv", "a.txt", "a2.txt");
  r.write("a2.txt", lines(20, { 9: "nine" }));
  r.write("c.txt", "c2\n");
  renameSync(join(r.root, "d.txt"), join(r.root, "d2.txt"));
  r.git("add", "d2.txt");
  const { files } = await r.repo.changes(WORK);
  assert.deepEqual(files.map((file) => [file.status, file.path, file.staged, file.unstaged]), [["R", "a2.txt", true, true], ["D", "b.txt", true, false], ["M", "c.txt", false, true], ["R", "d2.txt", true, true]]);
  await r.repo.stage(files);
  assert.deepEqual(index(r), ["R  a.txt -> a2.txt", "D  b.txt", "M  c.txt", "R  d.txt -> d2.txt"]);
  await r.repo.unstage((await r.repo.changes(WORK)).files);
  assert.deepEqual(index(r), [" D a.txt", " D b.txt", " M c.txt", " D d.txt", "?? a2.txt", "?? d2.txt"]);
  r.write("e.txt", "e\n");
  await r.repo.stage([]);
  assert.equal(index(r).at(-1), "?? e.txt");
});

test("a commit of all is refused while a file is in conflict, as it would take git's marks in", async () => {
  const r = inConflict("a.txt");
  await assert.rejects(r.repo.commit("merged", true), /conflict/);
  assert.deepEqual(index(r), ["UU a.txt"]);
});

test("a removal that cannot come back, as a folder has its place, stays staged", async () => {
  const r = setup({ "a": "a\n" });
  r.git("rm", "-q", "a");
  r.write("a/x.txt", "x\n");
  const { files: [a] } = await r.repo.changes(WORK);
  await assert.rejects(r.repo.takeOut(a, a.hunks, r.keep), /a/);
  assert.deepEqual([index(r), readdirSync(r.keep)], [["D  a", "?? a/"], []]);
  assert.equal(r.text("a/x.txt"), "x\n");
});

test("a change is not thrown away while another git holds the index, and nothing is changed", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  r.git("add", "-A");
  const { files: [a] } = await r.repo.changes(WORK);
  r.write(".git/index.lock", "");
  await assert.rejects(r.repo.takeOut(a, a.hunks, r.keep), /index\.lock/);
  assert.deepEqual([r.text("a.txt"), readdirSync(r.keep)], [lines(9, { 5: "five" }), []]);
});

test("a change that is not UTF-8 is not thrown away, as git's words of it are not the file's", async () => {
  const r = setup({ "a.txt": "a\n" });
  writeFileSync(join(r.root, "a.txt"), Buffer.from("caf\xe9\nx\n", "latin1"));
  r.git("commit", "-qam", "latin");
  r.write("a.txt", "cafe\nx\n");
  const { files: [a] } = await r.repo.changes(WORK);
  await assert.rejects(r.repo.takeOut(a, a.hunks, r.keep), /not UTF-8/);
  assert.deepEqual([r.text("a.txt"), readdirSync(r.keep)], ["cafe\nx\n", []]);
});

test("lines shown under a hunk to the end of a file with no last line end leave its patch as git gave it", async () => {
  for (const [text, more] of [[lines(9).trimEnd(), {}], [lines(9).replaceAll("\n", "\r\n"), { "core.autocrlf": "true" }]]) {
    const r = setup();
    for (const [key, value] of Object.entries(more)) r.git("config", key, value);
    r.write("a.txt", text);
    r.git("add", "-A");
    r.git("commit", "-qm", "first");
    r.write("a.txt", text.replace("line 2", "two"));
    const { files: [a] } = await r.repo.changes(WORK);
    const all = r.text("a.txt").replace(/\n$/, "").split("\n");
    const shown = grown(grown(a, 0, all, 2, true), 0, all, 20, true);
    assert.equal(shown.hunks[0].lines.length, 10);
    const saved = await r.repo.takeOut(shown, shown.hunks, r.keep);
    assert.equal(r.text("a.txt"), text);
    await r.repo.putBack(saved);
    assert.equal(r.text("a.txt"), text.replace("line 2", "two"));
  }
});

test("a path git ignores is told from one it does not", async () => {
  const r = setup({ ".gitignore": "out/\n*.log\n", "a.txt": "a\n" });
  assert.equal(await r.repo.ignored([join(r.root, "out/x"), join(r.root, "a.log")]), true);
  assert.equal(await r.repo.ignored([join(r.root, "out/x"), join(r.root, "a.txt")]), false);
  assert.equal(await r.repo.ignored([join(r.root, "a.txt")]), false);
});

test("a hunk that is no longer there is not thrown away, and nothing is changed", async () => {
  const r = setup({ "a.txt": lines(9) });
  r.write("a.txt", lines(9, { 5: "five" }));
  const { files: [a] } = await r.repo.changes(WORK);
  r.write("a.txt", lines(9, { 5: "other" }));
  await assert.rejects(r.repo.takeOut(a, a.hunks, r.keep), /has changed since/);
  assert.equal(r.text("a.txt"), lines(9, { 5: "other" }));
  assert.deepEqual(readdirSync(r.keep), []);
});

// Four blocks alike, each of which one of these changes the same line of, as a file of settings has them.
const blocks = (changed, over = "") => `top\n${over}${[1, 2, 3, 4].map((n) => `a\nb\nc\n${changed.includes(n) ? "off" : "on"}\nd\ne\nf\ng\nh\ni\n`).join("")}`;

test("of two changes alike the one that was meant is thrown away, and comes back to its own place", async () => {
  const r = setup({ "a.yml": blocks([]) });
  const more = "new\n".repeat(10);
  r.write("a.yml", blocks([2, 3], more));
  const { files: [a] } = await r.repo.changes(WORK);
  const saved = await r.repo.takeOut(a, [a.hunks[2]], r.keep);
  assert.equal(r.text("a.yml"), blocks([2], more));
  await r.repo.putBack(saved);
  assert.equal(r.text("a.yml"), blocks([2, 3], more));
});

test("of two staged changes alike the one that was meant goes out of the index, and one that is not staged takes none", async () => {
  const more = "new\n".repeat(10);
  for (const [staged, now, i, left] of [[blocks([2, 3], more), blocks([2, 3], more), 2, blocks([2], more)], [blocks([2]), blocks([2, 3]), 1, blocks([2])]]) {
    const r = setup({ "a.yml": blocks([]) });
    r.write("a.yml", staged);
    r.git("add", "-A");
    r.write("a.yml", now);
    const { files: [a] } = await r.repo.changes(WORK);
    await r.repo.takeOut(a, [a.hunks[i]], r.keep);
    assert.deepEqual([r.text("a.yml"), r.git("show", ":a.yml")], [left, left]);
  }
});

test("a change that moved since the page was read is not thrown away, as one alike may stand in its place", async () => {
  const more = "new\n".repeat(10);
  for (const committed of [false, true]) {
    const r = setup({ "a.yml": blocks([]) });
    r.write("a.yml", blocks([2, 3]));
    const { files: [a] } = await r.repo.changes(WORK);
    r.write("a.yml", blocks([], more));
    if (committed) r.git("commit", "-qam", "more");
    r.write("a.yml", blocks([2, 3], more));
    await assert.rejects(r.repo.takeOut(a, [a.hunks[1]], r.keep), /has changed since/);
    assert.equal(r.text("a.yml"), blocks([2, 3], more));
  }
});

test("staging, unstaging, and a commit of what is staged or of all", async () => {
  const r = setup({ "a.txt": "a\n", "b [x].txt": "b\n" });
  r.write("a.txt", "a2\n");
  r.write("b [x].txt", "b2\n");
  r.write("c.txt", "c\n");
  const [, b, c] = (await r.repo.changes(WORK)).files;
  await r.repo.stage([b, c]);
  await r.repo.unstage([c]);
  assert.deepEqual((await r.repo.changes(WORK)).files.map((file) => file.staged), [false, true, false]);
  assert.match(await r.repo.commit("only b", false), /^[0-9a-f]{7,}$/);
  assert.deepEqual(brief(await r.repo.changes(WORK)), ["M a.txt +1 -1", "A c.txt +1 -0"]);
  await r.repo.commit("rest", true);
  assert.deepEqual(brief(await r.repo.changes(WORK)), []);
  const bare = setup();
  bare.write("a.txt", "a\n");
  const { files } = await bare.repo.changes(WORK);
  await bare.repo.stage(files);
  await bare.repo.unstage(files);
  assert.deepEqual((await bare.repo.changes(WORK)).files.map((file) => file.staged), [false]);
});

test("a hook that refuses a commit is heard, and nothing is committed", async () => {
  const r = setup({ "a.txt": "a\n" });
  r.write(".git/hooks/pre-commit", "#!/bin/sh\necho 'no secrets here'\nexit 1\n");
  chmodSync(join(r.root, ".git/hooks/pre-commit"), 0o755);
  r.write("a.txt", "b\n");
  await assert.rejects(r.repo.commit("m", true), /no secrets here/);
  assert.equal(r.git("rev-list", "--count", "HEAD"), "1\n");
});

test("what is unstaged is the files that are named, and no other", async () => {
  const was = { "*.txt": "x\n", "other.txt": "x\n" };
  for (const r of [setup(was), setup()]) {
    for (const path of Object.keys(was)) r.write(path, "y\n");
    r.git("add", "-A");
    const { files } = await r.repo.changes(WORK);
    await r.repo.unstage([files[0]]);
    assert.deepEqual((await r.repo.changes(WORK)).files.map((file) => [file.path, file.staged]), [["*.txt", false], ["other.txt", true]]);
  }
});

test("a file's name is a name, whatever it holds, and no pattern of git's", async () => {
  const names = ["*.txt", ":(top)x", "-rf", "a\tb", "é 🤠"];
  const r = setup(Object.fromEntries([...names, "other.txt"].map((name) => [name, "x\n"])));
  for (const name of [...names, "other.txt"]) r.write(name, "y\n");
  await r.repo.stage((await r.repo.changes(WORK)).files.filter(({ path }) => ["*.txt", ":(top)x", "-rf"].includes(path)));
  const { files } = await r.repo.changes(WORK);
  assert.deepEqual(files.filter((file) => file.staged).map((file) => file.path).sort(), ["*.txt", "-rf", ":(top)x"]);
  assert.equal(files.length, 6);
});

test("the person's own git config does not change what is read", async () => {
  const r = setup({ "a.txt": lines(40) });
  r.write("a.txt", lines(40, { 3: "x", 20: "y" }));
  const plain = await r.repo.changes(WORK);
  for (const [key, value] of [["diff.noprefix", "true"], ["diff.mnemonicPrefix", "true"], ["color.ui", "always"], ["diff.external", "false"], ["diff.renames", "false"], ["diff.context", "0"], ["diff.interHunkContext", "20"], ["core.quotePath", "false"], ["status.showUntrackedFiles", "no"]]) r.git("config", key, value);
  r.write("é.txt", "e\n");
  const got = await r.repo.changes(WORK);
  assert.deepEqual(got.files[0], plain.files[0]);
  assert.equal(got.files[1].path, "é.txt");
});

test("nor of a file in a folder, or of a renamed one", async () => {
  const r = setup({ "src/a.txt": lines(40), "src/b.txt": lines(30) });
  r.write("src/a.txt", lines(40, { 3: "x" }));
  r.git("mv", "src/b.txt", "src/c.txt");
  r.write("src/c.txt", lines(30, { 3: "x" }));
  const plain = (await r.repo.changes(WORK)).files;
  assert.deepEqual(plain.map(({ path, status }) => [path, status]), [["src/a.txt", "M"], ["src/c.txt", "R"]]);
  for (const [key, value] of [["diff.noprefix", "true"], ["diff.renames", "false"]]) {
    r.git("config", key, value);
    assert.deepEqual((await r.repo.changes(WORK)).files, plain, key);
    r.git("config", "--unset", key);
  }
});

test("a program that a config names is run by no read", async () => {
  const r = setup({ "a.txt": "a\n", ".gitattributes": "*.txt diff=x\n" });
  const [seen, run] = [join(r.root, ".git/seen"), join(r.root, ".git/run.sh")];
  r.write(".git/run.sh", `#!/bin/sh\necho "$0" >> '${seen}'\ncat "$1" 2>/dev/null\nexit 0\n`);
  chmodSync(run, 0o755);
  for (const key of ["core.fsmonitor", "diff.x.textconv", "diff.x.command", "diff.external"]) r.git("config", key, run);
  r.write("a.txt", "b\n");
  r.git("diff");
  assert.equal(existsSync(seen), true, "the programs are ones that git would have run");
  rmSync(seen);
  await r.repo.changes(WORK);
  await r.repo.changes({ kind: "branch" });
  const [{ id }] = await r.repo.commits();
  const got = await r.repo.changes({ kind: "commit", id });
  await r.repo.text(got.files[1], got.between);
  await r.repo.ignored([join(r.root, "a.txt")]);
  assert.equal(existsSync(seen), false);
});

test("a file's print holds for its change and for no other, wherever its lines stand", () => {
  const one = freshFile("a", "x\ny\n");
  assert.equal(printOf(one), printOf(freshFile("a", "x\ny\n")));
  assert.notEqual(printOf(one), printOf(freshFile("a", "x\nz\n")));
  assert.deepEqual(["package-lock.json", "a/yarn.lock", "x.min.js", "lock.js", "src/a.ts"].map(isGenerated), [true, true, true, false, false]);
});
