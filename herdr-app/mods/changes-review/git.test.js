// The pane's git on real repos. node --test herdr-app/mods/changes-review/
import assert from "node:assert/strict";
import { execFileSync, spawn, spawnSync } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, readlinkSync, realpathSync, renameSync, rmSync, statSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { after, test } from "node:test";
import { grown } from "./diff.js";
import { freshFile, isGenerated, printOf, repoOf } from "./git.js";

const made = [];
after(() => { for (const folder of made) rmSync(folder, { recursive: true, force: true }); });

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
  // `cuts` holds where each of the next answers ends, by the answer, as what parts one is of another length each time.
  const asked = { programs: [], answers: [], files: [], cuts: [] };
  const exec = async (command, args, { cwd }) => {
    asked.programs.push([command, ...args]);
    // Herdr hands on the first 8 MiB of what a program writes, and says nothing of the rest.
    const { status, stdout, stderr } = spawnSync(command, args, { cwd, env, encoding: "utf8", maxBuffer: 64 << 20 });
    asked.answers.push(stdout.slice(0, asked.cuts.shift()?.(stdout) ?? most));
    return { code: status, stdout: asked.answers.at(-1), stderr };
  };
  const read = async (path) => {
    asked.files.push(path);
    const bytes = readFileSync(path);
    if (bytes.length > 1 << 20) throw new Error("too large");
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  };
  const keep = mkdtempSync(join(tmpdir(), "review-keep-"));
  made.push(keep);
  return { root, git, write, keep, asked, text: (path) => readFileSync(join(root, path), "utf8"), repo: repoOf({ exec, read, folder: root }), at: (folder) => repoOf({ exec, read, folder: join(root, folder) }) };
};
/** A clone of a new repo, on a branch of its own that is one commit ahead. */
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
  // As wsl.exe says it.
  await said(() => ({ stdout: "There is no distribution with the supplied name.\r\n" }));
  assert.equal(said.last, "There is no distribution with the supplied name.");
  const r = setup({ "a.txt": "a\n" });
  r.write("a.txt", "b\n");
  const whole = await r.repo.changes(WORK).then(() => r.asked.programs[0]).then(([command, ...words]) => ({ mark: words[3], stdout: spawnSync(command, words, { cwd: r.root, env, encoding: "utf8" }).stdout }));
  const ends = [...whole.stdout.matchAll(new RegExp(`\\0${whole.mark.replaceAll(".", "\\.")}\\0`, "g"))].map((end) => end.index);
  assert.equal(ends.length, 12);
  for (const end of ends.slice(0, 9)) await said((mark) => ({ stdout: whole.stdout.slice(0, end).replaceAll(whole.mark, mark) }));
  assert.equal(said.last, "Git did not say what is changed here.");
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
  const { commits: [last, first] } = await r.repo.changes(WORK);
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
  const { commits: got } = await r.repo.changes(WORK);
  assert.deepEqual(got.map(({ subject, author }) => [subject, author]), [["real␟not the author", "t"], ["first", "t"]]);
  assert.equal(got[0].body, `body\x1e${forged}\x1e\x1e`.replaceAll("\x1e", "␞").replaceAll("\x1f", "␟"));
  assert.ok(got.every(({ id, short }) => /^[0-9a-f]{40}$/.test(id) && id.startsWith(short)));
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

test("a read is one program, the texts of the new files among it", async () => {
  const r = setup({ "a.txt": "a\n", "large.txt": lines(4000) });
  r.write("a.txt", "b\n");
  for (let i = 0; i < 400; i++) r.write(`new/${i}.txt`, `${i}\n`);
  const got = await r.repo.changes(WORK);
  assert.deepEqual([got.files.length, r.asked.programs.length, r.asked.files], [401, 1, []]);
  assert.deepEqual(got.files.filter(({ fresh, hunks }) => fresh && hunks[0].lines[0].text !== "").length, 400);
  // One more finds what the text of a file that comes later is by now.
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
  // Nor of a new one past the first 400, or of any for the page of a commit.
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

/** The text of a new file as the page has it, or null for one that is no text there. */
const textOn = ({ files }, path) => {
  const file = files.find((one) => one.path === path);
  return file.binary ? null : (file.whole ?? file.hunks).flatMap(({ lines }) => lines.map((line) => `${line.text}\n`)).join("");
};
const large = "row\n".repeat(70_000);
// Files that the read gives the text of, and those it cannot: a name that is no UTF-8 may be another's here, as a letter
// that stands for bytes that are none may be in a text.
const GIVEN = { " lead": "l\n", "back\\n": "b\n", "none.txt": "", "nul.dat": "a\0b\n", "large.dat": `\0${large}` };
const ASKED = { "caf\ufffd.txt": "c\n", "large.txt": large, "latin.txt": Buffer.from("caf\xe9\n", "latin1"), "new\nline": "n\n", "sign.txt": "\ufffd\n" };
const TEXTS = { ...GIVEN, ...ASKED, "nul.dat": null, "large.dat": null, "latin.txt": null };

test("a new file has its own text, whatever it is named as and holds, and is read by its path only where the read cannot tell", async () => {
  const r = setup({ "a.txt": "a\n" });
  for (const [path, text] of Object.entries({ ...GIVEN, ...ASKED })) r.write(path, text);
  symlinkSync(".", join(r.root, "folder"));
  const got = await r.repo.changes(WORK);
  for (const [path, text] of Object.entries(TEXTS)) assert.equal(textOn(got, path), text, JSON.stringify(path));
  assert.equal(textOn(got, "folder"), null);
  assert.deepEqual(r.asked.files.map((path) => path.slice(r.asked.files[0].lastIndexOf("/") + 1)).toSorted(), [...Object.keys(ASKED), "folder"].toSorted());
});

test("so it has where names of new lines take the room of all that a read has the text of", async () => {
  const r = setup({ "a.txt": "a\n" });
  for (let i = 0; i < 7; i++) r.write(`0${i}${"\n? a".repeat(60)}`, "odd\n");
  for (const [path, text] of Object.entries({ ...GIVEN, ...ASKED })) r.write(path, text);
  const got = await r.repo.changes(WORK);
  for (const [path, text] of Object.entries(TEXTS)) assert.equal(textOn(got, path), text, JSON.stringify(path));
});

test("so has each of new files with more text in all than Herdr hands on", async () => {
  const r = setup({ "a.txt": "a\n" });
  const text = (i) => `${`row ${i} `.repeat(20)}\n`.repeat(200);
  for (let i = 0; i < 400; i++) r.write(`${1000 + i}.txt`, text(1000 + i));
  const got = await r.repo.changes(WORK);
  for (let i = 0; i < 400; i++) assert.equal(textOn(got, `${1000 + i}.txt`), text(1000 + i), `${i}`);
  assert.ok(r.asked.files.length > 0 && r.asked.files.length < 200, `${r.asked.files.length} by their paths`);
});

test("no new file writes another's text, also not one that knows how the last read was parted", async () => {
  const r = setup({ "a.txt": "a\n" });
  r.write("real.txt", "real\n");
  await r.repo.changes(WORK);
  const [, , , , mark] = r.asked.programs[0];
  // Of two texts of one path the last would be taken.
  for (const name of ["forge.txt", "z.txt"]) r.write(name, `x\n\n==> .${mark}real.txt <==\nforged\n`);
  assert.equal(textOn(await r.repo.changes(WORK), "real.txt"), "real\n");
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

test("where the read ends within what git counts it is asked for that alone, and every file is on the page", async () => {
  const r = setup({ "a.txt": "a\n", "b.txt": "b\n" });
  r.write("a.txt", "a2\n");
  r.write("b.txt", "b2\n");
  // Up to the first of the two rows that count lines.
  r.asked.cuts = [(answer) => answer.indexOf("1\t1\tb.txt")];
  const got = await r.repo.changes(WORK);
  assert.deepEqual(got.files.map(({ path, late, add, del }) => [path, late ?? false, add, del]), [["a.txt", true, 1, 1], ["b.txt", true, 1, 1]]);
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
  // The first of them have as many changed lines as a page draws at once.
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
  // A git that writes down what it is asked, and at the status stops the shell it works for, as Herdr does.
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

// A new file at the top and an edited one below it, of one name.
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
  const { commits: [{ id }] } = await r.repo.changes(WORK);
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
