import { seen, unended } from "./diff.js";

export const isCommitId = (text) => /^[0-9a-f]{40}(?:[0-9a-f]{24})?$/.test(text);

const remoteOf = (remotes, name) => remotes.filter((one) => name.startsWith(`${one}/`)).sort((a, b) => b.length - a.length)[0];

const readLog = (out) => {
  const parts = out.split("\0");
  const commits = [];
  for (let i = 0; i + 6 < parts.length; i += 6) {
    const [id, parents, short, subject, at, author] = parts.slice(i, i + 6);
    if (!isCommitId(id)) break;
    commits.push({ id, parents: parents ? parents.split(" ") : [], short, subject: seen(subject), at: Number(at), author: seen(author) });
  }
  return commits;
};

const readRefs = (out, remotes) => {
  const heads = [];
  const far = [];
  const tags = [];
  for (const row of out.split("\n")) {
    const [ref, own, peeled, upstream, track, at, symref] = row.split("\0");
    const id = peeled || own;
    if (symref !== "" || !isCommitId(id)) continue;
    const [, kind, name] = ref.match(/^refs\/(heads|remotes|tags)\/(.+)$/s) ?? [];
    if (kind === "tags") tags.push({ name, id, at: Number(at) });
    else if (kind === "heads") heads.push({ name, id, at: Number(at), upstream: upstream.replace(/^refs\/remotes\//, "") || null, gone: track === "gone", ahead: Number(/ahead (\d+)/.exec(track)?.[1] ?? 0), behind: Number(/behind (\d+)/.exec(track)?.[1] ?? 0) });
    else if (kind === "remotes") {
      const remote = remoteOf(remotes, name);
      if (remote) far.push({ name, remote, branch: name.slice(remote.length + 1), id, at: Number(at) });
    }
  }
  const byTime = (a, b) => b.at - a.at;
  return { heads: heads.sort(byTime), far: far.sort(byTime), tags };
};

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

export const readPast = ({ remotes, refs, history }) => {
  const names = remotes.split("\n").filter(Boolean);
  return { remotes: names, ...readRefs(refs, names), commits: inOrder(readLog(history)) };
};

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

const MOST_LANES = 7;
const LAST = MOST_LANES - 1;

export const linesOf = (rows) => {
  const lanes = [];
  const crowd = new Map();
  let tones = 0;
  let width = 1;
  const free = () => { const at = lanes.indexOf(null); return at >= 0 ? at : lanes.length < LAST ? lanes.push(null) - 1 : LAST; };
  const waits = (id) => { const at = lanes.findIndex((lane) => lane?.id === id); return at < 0 && crowd.has(id) ? LAST : at; };
  const waiting = (at, id) => (at < LAST ? lanes[at] : crowd.get(id));
  const lines = rows.map(({ id, parents, loose = false }) => {
    const known = waits(id);
    const line = { at: known < 0 ? free() : known, tone: known < 0 ? tones++ : waiting(known, id).tone, into: [], past: [], out: [] };
    lanes.forEach((lane, at) => {
      if (!lane) return;
      const { tone } = lane;
      if (lane.id !== id) { line.past.push({ at, tone, loose: lane.loose }); return; }
      line.into.push({ at, tone, loose: lane.loose });
      lanes[at] = null;
    });
    if (crowd.has(id)) { line.into.push({ at: LAST, tone: crowd.get(id).tone, loose: crowd.get(id).loose }); crowd.delete(id); }
    if (crowd.size) { const [first] = crowd.values(); line.past.push({ at: LAST, tone: first.tone, loose: first.loose }); }
    parents.forEach((parent, n) => {
      let at = waits(parent);
      if (at < 0 || (n === 0 && at > line.at)) {
        at = n === 0 ? line.at : free();
        const lane = { id: parent, tone: n === 0 ? line.tone : tones++, loose };
        if (at < LAST) lanes[at] = lane; else crowd.set(parent, lane);
      }
      if (!line.out.some((one) => one.at === at)) line.out.push({ at, tone: n === 0 ? line.tone : waiting(at, parent).tone, loose });
    });
    width = Math.max(width, crowd.size ? MOST_LANES : lanes.length, line.at + 1);
    while (lanes.length && lanes.at(-1) === null) lanes.pop();
    return line;
  });
  return { lines, width };
};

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

export const branchesBy = ({ heads, far }, text) => {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  const isFound = ({ name }) => words.every((word) => name.toLowerCase().includes(word));
  const known = new Set(heads.flatMap(({ name, upstream }) => [name, upstream]));
  return { heads: heads.filter(isFound), far: far.filter((one) => isFound(one) && !known.has(one.name) && !known.has(one.branch)) };
};

export const isBranchName = (text) => text !== "" && !/[\s~^:?*[\\\x00-\x1f\x7f]|\.\.|@\{|\/\/|\/$|\.$|\.lock(\/|$)|(^|\/)\./.test(text) && !/^[-/]/.test(text) && text !== "@" && text !== "HEAD";

export const pushOf = ({ remotes, heads }, { branch, upstream, ahead }) => {
  if (branch === null || !remotes.length) return null;
  const own = heads.find(({ name }) => name === branch);
  if (!own) return null;
  const remote = remoteOf(remotes, upstream ?? "");
  if (remote && !own.gone) return { branch, remote, to: upstream.slice(remote.length + 1), isFirst: false, commits: ahead };
  return { branch, remote: remotes.includes("origin") ? "origin" : remotes[0], to: branch, isFirst: true, commits: null };
};

const BOX = /^@ +(WARNING: .+!) +@$/;
const BEHIND = /^ ! \[rejected\] [^]*\((?:fetch first|non-fast-forward)\)$/;
const REFUSED = /^(?: ! \[remote rejected\] +[^ ]+ -> [^ ]+ \(([^]*?)\)?|error: remote unpack failed: ([^]*))$/;
const OVERWRITES = /^error: .+ would be overwritten by (?:checkout|merge):$/;
const PARTED = "fatal: Not possible to fast-forward, aborting.";
const UNHEARD = "fatal: Could not read from remote repository.";

const verdictAt = ({ act, code, stdout }, lines) => {
  const isStopped = (line) => line === PARTED || OVERWRITES.test(line);
  if (act === "switch") return lines.findIndex(isStopped);
  if (act === "push" && code === 1) return lines.findIndex((line) => line.startsWith(" ! [") || REFUSED.test(line));
  if (act === "pull" && (code === 128 || /^Updating /m.test(stdout))) return lines.findLastIndex(isStopped);
  return -1;
};

export const complaintOf = (ended, { branch, upstream }) => {
  const said = `${ended.stderr}\n${ended.stdout}`;
  const heard = said.split("\n").map(unended).filter((line) => line && !line.startsWith("remote:"));
  const warning = heard.map((line) => BOX.exec(line)?.[1]).find(Boolean);
  if (warning) return `${warning}\n${heard.filter((line) => !line.startsWith("@")).join("\n")}`;
  const at = verdictAt(ended, heard);
  const verdict = heard[at] ?? "";
  if (BEHIND.test(verdict)) return `${upstream ?? "The remote"} has commits that are not here yet. Pull first.`;
  const refusal = REFUSED.exec(verdict);
  if (refusal) return `The remote refused it: ${seen(refusal[1] ?? refusal[2])}.\n${said}`;
  if (verdict === PARTED) return `${branch} and ${upstream} have each gone on since they parted, so a pull needs a merge or a rebase.`;
  const files = OVERWRITES.test(verdict) ? heard.slice(at + 1).filter((line) => line.startsWith("\t")) : [];
  if (files.length) return `${seen(files[0].slice(1))}${files.length > 1 ? ` and ${files.length - 1} more` : ""} would be written over. Commit or discard what is changed there first.`;
  const end = heard.findIndex((line) => line.startsWith("fatal: "));
  const lines = end < 0 ? heard : heard.slice(0, end + 1);
  const isUnheard = heard[end] === UNHEARD;
  if (isUnheard && lines.includes("Host key verification failed.")) return `ssh does not know this host yet, and a page cannot answer. Do it once in a terminal, then here.\n${said}`;
  if (heard.some((line) => /^fatal: could not read (?:Username|Password) /.test(line)) || (isUnheard && lines.some((line) => /: Permission denied \([^()]+\)\.$/.test(line)))) return `The remote asks who you are, and a page cannot answer. Do it once in a terminal, then here.\n${said}`;
  const words = lines.map((line) => line.trim()).filter((line) => !line.startsWith("hint:"));
  const first = (...starts) => words.find((line) => starts.some((start) => line.startsWith(start)));
  return (first("ssh:") ?? first("fatal:", "error:") ?? first("! [")?.replace(/ +/g, " ") ?? words[0] ?? "").replace(/^(fatal|error): /, "") || said.trim();
};
