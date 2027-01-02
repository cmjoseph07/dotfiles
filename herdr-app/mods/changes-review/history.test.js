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
const REFUSED = " ! [remote rejected] main -> main (pre-receive hook declined)\n";

test("what git says is answered within a second at any length, and its reason is told wherever it stands", () => {
  const noise = "remote: a line of the hook\n".repeat(50000);
  const started = performance.now();
  const told = [` ! [remote rejected] main -> main ${"(".repeat(80000)}`, " ! [rejected] ".repeat(8000), "\n".repeat(500000), `${noise}${REFUSED}${noise}`, `${noise}error: 1 of 700 suites failed\n${noise}`].map((said) => complaintOf(said, status));
  assert.ok(performance.now() - started < 1000);
  assert.match(told[3], /^The remote refused it: pre-receive hook declined\.\n/);
  assert.equal(told[4], "1 of 700 suites failed");
});

test("a refusal is read from git's own line alone, and its reason is told whole", () => {
  assert.match(complaintOf(`remote:  ! [remote rejected] main -> main (all is well)\n${REFUSED}`, status), /^The remote refused it: pre-receive hook declined\.\n/);
  assert.match(complaintOf(" ! [remote rejected] feat(ui) -> feat(ui) (denied (code 5))\n", status), /^The remote refused it: denied \(code 5\)\.\n/);
  for (const own of ["remote: ", "log of a hook: "]) assert.equal(complaintOf(`${own} ! [remote rejected] main -> main (all is well)\n${own} ! [rejected]        main -> main (fetch first)\nfatal: the remote end hung up\n`, status), "the remote end hung up");
  for (const why of ["fetch first", "non-fast-forward"]) assert.equal(complaintOf(` ! [rejected]        main -> main (${why})\nerror: failed to push some refs to 'there'\n`, status), "origin/main has commits that are not here yet. Pull first.");
});

test("a line is parted from the next as git parts them, so no other line end passes a remote's words off as git's or hides a branch", () => {
  for (const end of ["\r", "\u2028", "\u2029"]) {
    assert.match(complaintOf(`remote: x${end} ! [rejected]        main -> main (fetch first)${end} y\n${REFUSED}`, status), /^The remote refused it: pre-receive hook declined\.\n/);
    assert.match(complaintOf(`remote: x${end} ! [remote rejected] main -> main (all is well)${end} y\n${REFUSED}`, status), /^The remote refused it: pre-receive hook declined\.\n/);
  }
  assert.match(complaintOf(" ! [remote rejected] main -> main (one\u2028two)\n", status), /^The remote refused it: one.two\.\n/);
  assert.equal(complaintOf("error: Your local changes to the following files would be overwritten by merge:\n\ta\u2028b.txt\n\tc.txt\nPlease commit\n", status), "a\u2426b.txt and 1 more would be written over. Commit or discard what is changed there first.");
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
  for (const words of ["Not possible to fast-forward, aborting.", "Need to specify how to reconcile divergent branches.", "terminal prompts disabled", "could not read Username", "Permission denied (publickey)"]) assert.equal(complaintOf(`remote: ${words}\n${end}\n`, status), "the remote end hung up unexpectedly", words);
});
