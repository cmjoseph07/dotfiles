// The history of every branch: which commits there are, the lines that join them, and which branch or tag points where. No
// herdr or gpui-kit import, so Node can test it.

import { seen } from "./diff.js";

const COMMIT = /^[0-9a-f]{40}(?:[0-9a-f]{24})?$/;

/** Reads the log of every branch: id, parents, short id, subject, time in seconds, author, each ended by a NUL, as that is
 *  the one byte a message cannot hold. A commit that was cut off is left out. */
const readLog = (out) => {
  const parts = out.split("\0");
  const commits = [];
  for (let i = 0; i + 6 < parts.length; i += 6) {
    const [id, parents, short, subject, at, author] = parts.slice(i, i + 6);
    if (!COMMIT.test(id)) break;
    commits.push({ id, parents: parents ? parents.split(" ") : [], short, subject: seen(subject), at: Number(at), author: seen(author) });
  }
  return commits;
};

/** Reads the refs, one a line: the branches here, those of the remotes, and the tags, each with the commit it leads to. */
const readRefs = (out, remotes) => {
  const heads = [];
  const far = [];
  const tags = [];
  for (const row of out.split("\n")) {
    const [ref, own, peeled, upstream, track, at, symref] = row.split("\0");
    const id = peeled || own;
    // A ref that only names another, as origin/HEAD does, is no branch.
    if (symref !== "" || !COMMIT.test(id)) continue;
    const [, kind, name] = ref.match(/^refs\/(heads|remotes|tags)\/(.+)$/) ?? [];
    if (kind === "tags") tags.push({ name, id, at: Number(at) });
    else if (kind === "heads") heads.push({ name, id, at: Number(at), upstream: upstream.replace(/^refs\/remotes\//, "") || null, gone: track === "gone", ahead: Number(/ahead (\d+)/.exec(track)?.[1] ?? 0), behind: Number(/behind (\d+)/.exec(track)?.[1] ?? 0) });
    else if (kind === "remotes") {
      // A remote's own name may hold a slash.
      const remote = remotes.filter((one) => name.startsWith(`${one}/`)).sort((a, b) => b.length - a.length)[0];
      if (remote) far.push({ name, remote, branch: name.slice(remote.length + 1), id, at: Number(at) });
    }
  }
  const byTime = (a, b) => b.at - a.at;
  return { heads: heads.sort(byTime), far: far.sort(byTime), tags };
};

/** The commits so that none stands under a parent of its own. Git gives them by their time, and a clock may have been wrong. */
export const inOrder = (commits) => {
  const place = new Map(commits.map(({ id }, i) => [id, i]));
  if (commits.every(({ parents }, i) => parents.every((id) => !(place.get(id) < i)))) return commits;
  const children = new Array(commits.length).fill(0);
  const above = commits.map(({ parents }) => parents.map((id) => place.get(id)).filter((i) => i !== undefined));
  for (const each of above) for (const i of each) children[i]++;
  const ready = commits.map((_, i) => i).filter((i) => children[i] === 0);
  const out = [];
  while (ready.length) {
    const at = ready.shift();
    out.push(commits[at]);
    for (const i of above[at]) if (--children[i] === 0) ready.splice(ready.findLastIndex((one) => one < i) + 1, 0, i);
  }
  return out;
};

/** What the read says of the repo beside its files. */
export const readPast = ({ remotes, refs, history }) => {
  const names = remotes.split("\n").filter(Boolean);
  return { remotes: names, ...readRefs(refs, names), commits: inOrder(readLog(history)) };
};

/** Every commit that one leads to, itself among them, as far as the history goes. */
const reach = (byId, id) => {
  const found = new Set();
  const left = [id];
  while (left.length) {
    const next = left.pop();
    if (found.has(next) || !byId.has(next)) continue;
    found.add(next);
    left.push(...byId.get(next).parents);
  }
  return found;
};

/** The lines of some rows, from the top. A lane is a column that waits for a commit. `into` come from over a row to its dot,
 *  `out` go from the dot to under it, and `past` pass it by. A lane that ended stays empty until another line takes it, so
 *  no line moves aside. A row with no id has no dot, and all pass it. */
export const linesOf = (rows) => {
  const lanes = [];
  let tones = 0;
  let width = 1;
  const free = () => { const at = lanes.indexOf(null); return at < 0 ? lanes.push(null) - 1 : at; };
  const waits = (id) => lanes.findIndex((lane) => lane?.id === id);
  const lines = rows.map(({ id, parents = [], loose = false }) => {
    const line = { at: null, tone: 0, into: [], past: [], out: [] };
    if (id !== undefined) {
      const known = waits(id);
      line.at = known < 0 ? free() : known;
      line.tone = known < 0 ? tones++ : lanes[known].tone;
    }
    lanes.forEach((lane, at) => {
      if (!lane) return;
      const { tone } = lane;
      if (lane.id !== id) { line.past.push({ at, tone, loose: lane.loose }); return; }
      line.into.push({ at, tone, loose: lane.loose });
      lanes[at] = null;
    });
    parents.forEach((parent, n) => {
      let at = waits(parent);
      // The first parent goes on in this lane, but where one further left waits for it already: this one ends there. Any
      // other parent is a branch that came in here, and has a lane of its own.
      if (at < 0 || (n === 0 && at > line.at)) {
        at = n === 0 ? line.at : free();
        lanes[at] = { id: parent, tone: n === 0 ? line.tone : tones++, loose };
      }
      line.out.push({ at, tone: n === 0 ? line.tone : lanes[at].tone, loose });
    });
    width = Math.max(width, lanes.length, (line.at ?? 0) + 1);
    while (lanes.length && lanes.at(-1) === null) lanes.pop();
    return line;
  });
  return { lines, width };
};

/** What stands beside each commit: the branches and tags that lead to it. A remote's branch at the same commit as the one
 *  here that follows it is told by that one. */
const badgesOf = ({ heads, far, tags }, branch) => {
  const badges = new Map();
  const add = (id, badge) => { if (!badges.has(id)) badges.set(id, []); badges.get(id).push(badge); };
  const told = new Set();
  const own = [...heads].sort((a, b) => (b.name === branch) - (a.name === branch));
  for (const { name, id, upstream } of own) {
    const there = far.find((one) => one.name === upstream && one.id === id);
    if (there) told.add(there.name);
    add(id, { kind: name === branch ? "here" : "head", name: seen(name), there: there ? seen(there.name) : null });
  }
  for (const { name, id } of far) if (!told.has(name)) add(id, { kind: "far", name: seen(name) });
  for (const { name, id } of tags) add(id, { kind: "tag", name: seen(name) });
  return badges;
};

export const historyOf = (past, { head, branch, upstream }) => {
  const { commits } = past;
  const byId = new Map(commits.map((one) => [one.id, one]));
  const there = past.far.find(({ name }) => name === upstream)?.id;
  const sent = there === undefined ? null : reach(byId, there);
  const mine = sent === null ? new Set() : new Set([...reach(byId, head)].filter((id) => !sent.has(id)));
  const badges = badgesOf(past, branch);
  const rows = [
    { key: "work", kind: "work", id: "work", parents: head ? [head] : [], loose: true },
    ...commits.map((one) => ({ key: one.id, kind: "commit", ...one, badges: badges.get(one.id) ?? [], here: one.id === head, isMine: mine.has(one.id) })),
  ];
  const { lines, width } = linesOf(rows);
  return { rows: rows.map((row, i) => ({ ...row, line: lines[i] })), width };
};

/** The branches a text finds, each once: those here, then those that only a remote has. */
export const branchesBy = ({ heads, far }, text) => {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  const isFound = ({ name }) => words.every((word) => name.toLowerCase().includes(word));
  const known = new Set(heads.flatMap(({ name, upstream }) => [name, upstream]));
  return { heads: heads.filter(isFound), far: far.filter((one) => isFound(one) && !known.has(one.name) && !known.has(one.branch)) };
};

/** Whether a text can name a new branch, as far as can be told without git. */
export const isBranchName = (text) => text !== "" && !/[\s~^:?*[\\\x00-\x1f\x7f]|\.\.|@\{|\/\/|\/$|\.$|\.lock(\/|$)|(^|\/)\./.test(text) && !/^[-/]/.test(text) && text !== "@" && text !== "HEAD";

/** Where a push of the branch goes and what of it is only here, or null where there is no remote or no branch. */
export const pushOf = ({ remotes, heads }, { branch, upstream, ahead }) => {
  if (branch === null || !remotes.length) return null;
  const own = heads.find(({ name }) => name === branch);
  const remote = remotes.filter((one) => upstream?.startsWith(`${one}/`)).sort((a, b) => b.length - a.length)[0];
  if (remote && own && !own.gone) return { branch, remote, to: upstream.slice(remote.length + 1), isFirst: false, commits: ahead };
  return own ? { branch, remote: remotes.includes("origin") ? "origin" : remotes[0], to: branch, isFirst: true, commits: null } : null;
};

/** What git said went wrong, in the words of the page where it is one of the common ones. */
export const complaintOf = (said, { branch, upstream }) => {
  if (/\[rejected\].*\((fetch first|non-fast-forward)\)/.test(said)) return `${upstream ?? "The remote"} has commits that are not here yet. Pull first.`;
  const refusal = /!\s+\[remote rejected\].*\((.+)\)/.exec(said);
  if (refusal) return `The remote refused it: ${seen(refusal[1])}.\n${said}`;
  if (/Not possible to fast-forward|Need to specify how to reconcile divergent/i.test(said)) return `${branch} and ${upstream} have each gone on since they parted, so a pull needs a merge or a rebase.`;
  const over = /would be overwritten by (?:checkout|merge):\n((?:\t.*\n?)+)/.exec(said);
  if (over) { const files = over[1].trim().split(/\n\t/); return `${seen(files[0])}${files.length > 1 ? ` and ${files.length - 1} more` : ""} would be written over. Commit or discard what is changed there first.`; }
  if (/could not read (Username|Password)|terminal prompts disabled|Permission denied \(publickey/i.test(said)) return `The remote asks who you are, and a page cannot answer. Do it once in a terminal, then here.\n${said}`;
  const lines = said.split("\n").map((line) => line.trim()).filter((line) => line && !line.startsWith("hint:"));
  return (lines.find((line) => line.startsWith("ssh:")) ?? lines.find((line) => /^(fatal|error):/.test(line)) ?? lines[0] ?? "").replace(/^(fatal|error): /, "") || said.trim();
};
