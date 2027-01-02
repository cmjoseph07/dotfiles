export const READ = ["--no-optional-locks", "-c", "core.fsmonitor=false", "-c", "core.hooksPath=/dev/null", "-c", "diff.autoRefreshIndex=false", "-c", "safe.bareRepository=explicit", "-c", "core.quotePath=false"];
export const SHAPE = ["--no-color", "--full-index", "--no-abbrev", "--no-ext-diff", "--no-textconv", "--src-prefix=a/", "--dst-prefix=b/", "--no-relative", "--submodule=short", "--ignore-submodules=dirty", "--diff-algorithm=histogram", "-M"];
export const STATUS = ["status", "--porcelain=v2", "--branch", "-z", "--untracked-files=all", "--ignore-submodules=dirty"];
export const PATCH = ["-U3", "--inter-hunk-context=0"];

export const MOST_NEW = 400;
export const MOST_LINES = 3000;
export const MOST_LETTERS = 500000;
export const ROOM = { lines: 60000, letters: 3000000 };
export const KEPT = { lines: 20000, letters: 1000000 };
const MOST = { all: 8000000, status: 3000000, refs: 500000, history: 500000, commits: 2000000, picked: 200000, leftOut: 100000, patch: 6000000, text: 262144 };

const COMMIT = "--format=%H%x00%h%x00%s%x00%ct%x00%an%x00%b";

const READING = `mark=$1 kind=$2 to=$3 depth=$4
nl='
'
programs=$(git --exec-path) && PATH=$programs:$PATH
git() { command git ${READ.join(" ")} "$@"; }
says() { git "$@" 2> /dev/null; }
part() { kill -0 $$ 2> /dev/null || exit; printf '\\0%s\\0' "$mark"; }
fail() { printf '\\0%s!' "$mark"; exit; }
{
  top=$(says rev-parse --show-toplevel && printf .) top=\${top%"$nl".}
  [ -z "$top" ] || cd "$top" || fail
  printf %s "$top"; part

  { facts=$(git ${STATUS.join(" ")} | head -c ${MOST.status} | tee /dev/fd/3 | LC_ALL=C tr '\\0' '\\n' | LC_ALL=C awk '
    !/^#/ { body = 1 }
    !body && $2 == "branch.oid" { head = substr($0, 14) }
    !body && $2 == "branch.head" { branch = substr($0, 15) }
    !body && $2 == "branch.upstream" { upstream = substr($0, 19) }
    /^[?] / && n++ < ${MOST_NEW} { fresh = fresh substr($0, 3) "\\n" }
    END { printf "%s\\n%s\\n%s\\n%s.", head, branch, upstream, fresh }'); } 3>&1
  part
  head=\${facts%%"$nl"*} facts=\${facts#*"$nl"}
  branch=\${facts%%"$nl"*} facts=\${facts#*"$nl"}
  upstream=\${facts%%"$nl"*} fresh=\${facts#*"$nl"}
  [ -n "$branch" ] || fail
  [ "$head" != "(initial)" ] || head=

  origin=refs/remotes/origin
  refs=$nl$(says for-each-ref --format='%(refname) %(symref)' $origin/HEAD $origin/main $origin/master refs/heads/main refs/heads/master)$nl
  main=
  case $refs in *"$nl$origin/HEAD refs/remotes/"*) main=\${refs#*"$nl$origin/HEAD "} main=\${main%%"$nl"*} ;; esac
  for ref in $origin/main $origin/master refs/heads/main refs/heads/master; do
    [ -z "$main" ] || break
    case $refs in *"$nl$ref "*) main=$ref ;; esac
  done
  from=\${main:-$upstream}
  case $main in "refs/heads/$branch") from=$upstream ;; "$origin/$branch") from=\${upstream:-$main} ;; esac
  base=; [ -z "$from" ] || base=$(says merge-base HEAD "$from")
  if [ -n "$base" ]; then
    name=\${from#refs/remotes/} name=\${name#refs/heads/}
    count=0; [ "$base" = "$head" ] || count=$(says rev-list --count "$base..HEAD")
    printf '%s\\0%s\\0%s' "$name" "$base" "$count"
  fi
  part

  says remote; part
  says for-each-ref --format='%(refname)%00%(objectname)%00%(*objectname)%00%(upstream)%00%(upstream:track,nobracket)%00%(creatordate:unix)%00%(symref)' refs/heads refs/remotes refs/tags | head -c ${MOST.refs}
  part
  [ "$depth" = 0 ] || says log -z --no-show-signature --branches --tags --remotes \${head:+HEAD} -n "$depth" --format=%H%x00%P%x00%h%x00%s%x00%ct%x00%an | head -c ${MOST.history}
  part

  says log -z --no-show-signature -40 ${COMMIT} | head -c ${MOST.commits}
  part
  [ -z "$to" ] || says log -1 -z --no-show-signature ${COMMIT} "$to" | head -c ${MOST.picked}
  part

  case $kind in
    commit) from=$(says rev-parse --verify -q "$to^") ;;
    branch) from=\${base:-$head} ;;
    *) from=$head ;;
  esac
  [ -n "$from" ] || from=$(git hash-object -t tree /dev/null)
  printf %s "$from"; part

  { large=$({ git diff ${SHAPE.join(" ")} --raw --numstat -z "$from" \${to:+"$to"} -- || fail; } | tee /dev/fd/3 | LC_ALL=C tr '\\0' '\\n' | LC_ALL=C awk -F '\\t' '
    function leaveOut(path) { if ((said += length(path) + 24) < ${MOST.leftOut}) print ":(top,exclude,literal)" path }
    names { names--; if (isLarge) leaveOut($0); next }
    /^[0-9]+\\t[0-9]+\\t/ {
      isLarge = ($1 + $2 > ${MOST_LINES} || sum + $1 + $2 > ${ROOM.lines - KEPT.lines})
      if (!isLarge) sum += $1 + $2
      path = substr($0, length($1 $2) + 3)
      if (path == "") names = 2
      else if (isLarge) leaveOut(path)
    }'); } 3>&1
  part
  { set -f; IFS=$nl; says diff ${[...SHAPE, ...PATCH].join(" ")} "$from" \${to:+"$to"} -- ':(top)' $large && printf .; } | head -c ${MOST.patch}
  part

  [ -n "$to" ] || printf %s "\${fresh%.}" | while IFS= read -r path; do
    [ ! -f "$path" ] || printf '.%s%s\\0' "$mark" "$path"
  done | xargs -0 head -c ${MOST.text} -- "\${mark}dev/null"
  part
} | head -c ${MOST.all}`;

const unguessableRoot = () => `/${Array.from({ length: 48 }, () => (Math.random() < 0.5 ? "/" : "./")).join("")}`;

const textsIn = (part, mark) => {
  const files = part.split(`==> ${mark}dev/null <==\n`).flatMap((run) => run.split(`\n==> .${mark}`).slice(1));
  return files.map((file) => { const at = file.indexOf(" <==\n"); return [file.slice(0, at), file.slice(at + 5)]; });
};

const isAll = (part, most) => 3 * part.length < most;
export const isLossless = (text) => !text.includes("\ufffd");
const wholeIn = (part) => (`\n${part.slice(-2)}`.endsWith("\n.") ? part.slice(0, -1) : part.slice(0, part.lastIndexOf("\ndiff --git ") + 1));

export const readAll = async (exec, folder, scope, depth = 0) => {
  const mark = unguessableRoot();
  const { stdout, stderr } = await exec("/bin/sh", ["-c", READING, "sh", mark, scope.kind, scope.kind === "commit" ? scope.id : "", String(depth)], { cwd: folder, timeout: 120000 });
  const parts = stdout.split(`\0${mark}\0`);
  const [top, status, base, remotes, refs, history, commits, picked, from, counts, patch = "", fresh = ""] = parts;
  const ended = parts.length - 1;
  if (ended < 9 || stdout.includes(`\0${mark}!`)) throw new Error(stderr.trim() || (ended ? "" : stdout.trim()) || "Git did not say what is changed here.");
  const texts = textsIn(fresh, mark);
  if (ended < 12) texts.pop();
  const given = new Map(texts);
  const textOf = (path) => {
    const text = given.get(path);
    if (text?.includes("\0")) return null;
    if (text !== undefined && isAll(text, MOST.text) && isLossless(text)) return text;
    return isLossless(path) ? undefined : null;
  };
  return { top, status: isAll(status, MOST.status) ? status : undefined, base, remotes, refs, history, commits, picked, from, counts: ended > 9 ? counts : undefined, patch: wholeIn(patch), textOf };
};
