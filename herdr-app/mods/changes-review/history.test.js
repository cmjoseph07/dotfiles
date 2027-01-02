import assert from "node:assert/strict";
import { test } from "node:test";
import { complaintOf, historyOf, pushOf, readPast } from "./history.js";

const idOf = (n) => n.toString(16).padStart(40, "0");
const commit = (n, parents = []) => ({ id: idOf(n), parents: parents.map(idOf), short: idOf(n).slice(0, 7), subject: `commit ${n}`, at: n, author: "t" });
const graphOf = (commits) => historyOf({ remotes: [], heads: [], far: [], tags: [], commits }, { head: commits[0].id, branch: null, upstream: null });
const most = ({ rows }, kind) => Math.max(...rows.map(({ line }) => line[kind].length));

test("a commit of very many parents, and very many merges of commits that are not read, give no row more than seven lines of a kind", () => {
  const parents = Array.from({ length: 2000 }, (_, i) => i + 2);
  const octopus = graphOf([commit(1, parents), ...parents.map((n) => commit(n))]);
  const merges = graphOf(Array.from({ length: 400 }, (_, i) => commit(i + 1, [i + 2, 1000 + i])));
  for (const graph of [octopus, merges]) assert.deepEqual([graph.width, ...["past", "into", "out"].map((kind) => most(graph, kind) <= 7)], [7, true, true, true]);
});

test("past the seventh line the rest are drawn on the last, one line for all that wait there", () => {
  const parents = Array.from({ length: 9 }, (_, i) => i + 2);
  const { rows } = graphOf([commit(1, parents), ...parents.map((n) => commit(n))]);
  const places = (n) => { const { line } = rows[n]; return [line.at, ...["past", "into", "out"].map((kind) => line[kind].map(({ at }) => at))]; };
  assert.deepEqual([places(1), places(2), places(8), places(10)], [
    [0, [], [0], [0, 1, 2, 3, 4, 5, 6]],
    [0, [1, 2, 3, 4, 5, 6], [0], []],
    [6, [6], [6], []],
    [6, [], [6], []],
  ]);
});

const status = { branch: "main", upstream: "origin/main" };
const pushed = (stderr, code = 1) => complaintOf({ act: "push", code, stdout: "", stderr }, status);
const unpushed = (stderr) => pushed(stderr, 128);
const pulled = (stderr, { code = 1, stdout = "Updating 1a2b3c4..5d6e7f8\n" } = {}) => complaintOf({ act: "pull", code, stdout, stderr }, status);
const unpulled = (stderr) => pulled(stderr, { stdout: "" });
const fetched = (stderr) => complaintOf({ act: "fetch", code: 128, stdout: "", stderr }, status);
const REFUSED = " ! [remote rejected] main -> main (pre-receive hook declined)\n";

test("what git says is answered within a second at any length, and its reason is told wherever it stands", () => {
  const noise = "remote: a line of the hook\n".repeat(50000);
  const started = performance.now();
  const told = [` ! [remote rejected] main -> main ${"(".repeat(80000)}`, " ! [rejected] ".repeat(8000), "\n".repeat(500000), `${noise}${REFUSED}${noise}`, `${noise}error: 1 of 700 suites failed\n${noise}`, `@ WARNING: ${"! ".repeat(40000)}`].map((said) => pushed(said));
  fetched(`${": Permission denied (".repeat(4000)}\nfatal: Could not read from remote repository.\n`);
  assert.ok(performance.now() - started < 1000);
  assert.match(told[3], /^The remote refused it: pre-receive hook declined\.\n/);
  assert.equal(told[4], "1 of 700 suites failed");
});

test("a refusal is read from git's own line alone, and its reason is told whole", () => {
  assert.match(pushed(`remote:  ! [remote rejected] main -> main (all is well)\n${REFUSED}`), /^The remote refused it: pre-receive hook declined\.\n/);
  assert.match(pushed(" ! [remote rejected] feat(ui) -> feat(ui) (denied (code 5))\n"), /^The remote refused it: denied \(code 5\)\.\n/);
  for (const own of ["remote: ", "log of a hook: "]) assert.equal(pushed(`${own} ! [remote rejected] main -> main (all is well)\n${own} ! [rejected]        main -> main (fetch first)\nfatal: the remote end hung up\n`), "the remote end hung up");
  for (const why of ["fetch first", "non-fast-forward"]) assert.equal(pushed(` ! [rejected]        main -> main (${why})\nerror: failed to push some refs to 'there'\n`), "origin/main has commits that are not here yet. Pull first.");
});

test("a line is parted from the next as git parts them, so no other line end passes a remote's words off as git's or hides a branch", () => {
  for (const end of ["\r", "\u2028", "\u2029"]) {
    assert.match(pushed(`remote: x${end} ! [rejected]        main -> main (fetch first)${end} y\n${REFUSED}`), /^The remote refused it: pre-receive hook declined\.\n/);
    assert.match(pushed(`remote: x${end} ! [remote rejected] main -> main (all is well)${end} y\n${REFUSED}`), /^The remote refused it: pre-receive hook declined\.\n/);
  }
  assert.match(pushed(" ! [remote rejected] main -> main (one\u2028two)\n"), /^The remote refused it: one.two\.\n/);
  assert.equal(pulled("error: Your local changes to the following files would be overwritten by merge:\n\ta\u2028b.txt\n\tc.txt\nPlease commit\n"), "a\u2426b.txt and 1 more would be written over. Commit or discard what is changed there first.");
  const row = (ref) => [ref, idOf(1), "", "", "", "1", ""].join("\0");
  const { heads, far, tags } = readPast({ remotes: "origin\n", refs: ["refs/heads/a\u2028b", "refs/remotes/origin/c\u2029d", "refs/tags/e\u2028f"].map(row).join("\n"), history: "" });
  assert.deepEqual([heads, far, tags].map(([one]) => one?.name), ["a\u2028b", "origin/c\u2029d", "e\u2028f"]);
});

test("a push goes to the upstream, and where that is gone or was never there to origin, else to the first remote", () => {
  const heads = [{ name: "main", gone: false }, { name: "old", gone: true }];
  const to = (remotes, branch, upstream) => { const at = pushOf({ remotes, heads }, { branch, upstream, ahead: 2 }); return [at.remote, at.to, at.isFirst]; };
  assert.deepEqual(to(["backup", "origin", "team", "team/fork"], "main", "team/fork/trunk"), ["team/fork", "trunk", false]);
  assert.deepEqual([to(["backup", "origin"], "old", "origin/old"), to(["backup", "origin"], "main", null), to(["backup", "team"], "main", null)], [["origin", "old", true], ["origin", "main", true], ["backup", "main", true]]);
});

test("a sentence of the remote passes for none of git's own", () => {
  const end = "fatal: the remote end hung up unexpectedly";
  for (const words of ["Not possible to fast-forward, aborting.", "Need to specify how to reconcile divergent branches.", "terminal prompts disabled", "could not read Username", "Permission denied (publickey)"]) for (const tell of [fetched, unpulled, unpushed]) assert.equal(tell(`remote: ${words}\n${end}\n`), "the remote end hung up unexpectedly", words);
});

test("what a remote writes into git's own line, or after it, is told by no sentence of the page", () => {
  const over = "error: Your local changes to the following files would be overwritten by merge:\n\tsrc/important.js";
  const behind = " ! [rejected]        main -> main (fetch first)";
  const parted = "fatal: Not possible to fast-forward, aborting.";
  for (const [line, words] of [
    ["fatal: remote error: x", "remote error: x"],
    ["fatal: invalid ls-refs response: x", "invalid ls-refs response: x"],
    ["fatal: unknown object format 'x", "unknown object format 'x"],
    ["fatal: git fetch-pack: expected ACK/NAK, got 'x", "git fetch-pack: expected ACK/NAK, got 'x"],
  ]) for (const more of [over, behind, parted, "ssh: sign in there", "Host key verification failed.\nfatal: Could not read from remote repository."]) {
    for (const tell of [fetched, unpulled, unpushed]) assert.equal(tell(`${line}\n${more}\n`), words, more);
  }
  assert.equal(unpushed(`remote: x\n${behind}\nfatal: the remote end hung up unexpectedly\n`), "the remote end hung up unexpectedly");
  assert.match(pushed(`To there\n ! [remote rejected] main -> main (x)\n${behind}\n${over}\n()\nerror: failed to push some refs to 'there'\n`), /^The remote refused it: x\.\n/);
  assert.match(pushed(`error: remote unpack failed: disk full\n${behind}\nTo there\n ! [remote rejected] main -> main (unpacker error)\nerror: failed to push some refs to 'there'\n`), /^The remote refused it: disk full\.\n/);
});

test("what a hook, a helper or the host of ssh writes before git does hides no reason of git's", () => {
  const before = "fatal: no upstream configured for branch 'x'\nerror: a line of a test that passed\n";
  const over = (path) => `error: Your local changes to the following files would be overwritten by merge:\n\t${path}\nPlease commit your changes or stash them before you merge.\nAborting\n`;
  const parted = "fatal: Not possible to fast-forward, aborting.\n";
  const isOver = "a.txt would be written over. Commit or discard what is changed there first.";
  const hasParted = "main and origin/main have each gone on since they parted, so a pull needs a merge or a rebase.";
  assert.equal(pushed(`${before}To there\n ! [rejected]        main -> main (fetch first)\nerror: failed to push some refs to 'there'\n`), "origin/main has commits that are not here yet. Pull first.");
  assert.match(pushed(`${before}To there\n${REFUSED}error: failed to push some refs to 'there'\n`), /^The remote refused it: pre-receive hook declined\.\n/);
  for (const noise of [before, over("src/important.js"), parted]) assert.deepEqual([pulled(`${noise}${over("a.txt")}`), pulled(`${noise}${parted}`, { code: 128, stdout: "" })], [isOver, hasParted]);
  assert.match(fetched("fatal: Cannot prompt because user interactivity has been disabled.\nfatal: could not read Username for 'https://there': terminal prompts disabled\n"), /^The remote asks who you are, and a page cannot answer\. /);
});

test("who you are is asked by git and by ssh in words of their own, and a host that cannot be reached is told as ssh says it", () => {
  const unheard = "fatal: Could not read from remote repository.\n\nPlease make sure you have the correct access rights\nand the repository exists.\n";
  const asked = "The remote asks who you are, and a page cannot answer. Do it once in a terminal, then here.";
  for (const [said, words] of [
    ["fatal: could not read Username for 'https://there': terminal prompts disabled\n", asked],
    ["fatal: could not read Password for 'https://me@there': terminal prompts disabled\n", asked],
    [`git@there: Permission denied (publickey).\r\n${unheard}`, asked],
    [`me@there: Permission denied (password).\r\n${unheard}`, asked],
    [`ssh: connect to host there port 22: Connection refused\r\n${unheard}`, "ssh: connect to host there port 22: Connection refused"],
  ]) for (const tell of [fetched, unpulled, unpushed]) assert.equal(tell(said).split("\n")[0], words, said);
});

test("the files that would be written over by a going to a branch are counted from all of git's lists, and where git names none its line stands", () => {
  const changed = "error: Your local changes to the following files would be overwritten by checkout:\n";
  const fresh = "error: The following untracked working tree files would be overwritten by checkout:\n";
  const switched = (stderr) => complaintOf({ act: "switch", code: 1, stdout: "", stderr }, status);
  assert.equal(switched(`${fresh}\ta.txt`), "a.txt would be written over. Commit or discard what is changed there first.");
  assert.equal(switched(`${changed}\ta.txt\n\tb.txt\nPlease commit your changes or stash them before you switch branches.\n${fresh}\tc.txt\nPlease move or remove them before you switch branches.\nAborting\n`), "a.txt and 2 more would be written over. Commit or discard what is changed there first.");
  assert.equal(switched(`${fresh}Aborting\n`), "The following untracked working tree files would be overwritten by checkout:");
});

test("a branch whose name has a space of another script or an end of a line in it is refused in the same words as any", () => {
  for (const name of ["a\u3000b", "a\u00a0b", "a\u2028b"]) {
    assert.match(pushed(` ! [remote rejected] ${name} -> ${name} (not today)\n`), /^The remote refused it: not today\.\n/);
    assert.equal(pushed(` ! [rejected]        ${name} -> ${name} (fetch first)\n`), "origin/main has commits that are not here yet. Pull first.");
  }
});

test("a tag that a fetch leaves as it is says so, as git has no other word for it", () => {
  assert.equal(fetched("From there\n ! [rejected] v1         -> v1  (would clobber existing tag)\n"), "! [rejected] v1 -> v1 (would clobber existing tag)");
});
