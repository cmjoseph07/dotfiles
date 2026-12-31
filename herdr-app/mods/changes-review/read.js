// What a page shows of a repo, read by one program. On a PC whose repos are in WSL each program a mod runs is a new
// wsl.exe, some tenths of a second before it begins, so a read by one git after the other takes seconds there.
// A read writes nothing under .git: the folder's watch would see it, and each read would start the next.

export const READ = ["--no-optional-locks", "-c", "core.fsmonitor=false", "-c", "diff.autoRefreshIndex=false"];
// The change in one shape, whatever the person's own git config makes of it, and by no program a config names.
export const SHAPE = ["--no-color", "--full-index", "--no-ext-diff", "--no-textconv", "--src-prefix=a/", "--dst-prefix=b/", "--no-relative", "--submodule=short", "--ignore-submodules=dirty", "--diff-algorithm=histogram", "-M"];
export const STATUS = ["status", "--porcelain=v2", "--branch", "-z", "--untracked-files=all", "--ignore-submodules=dirty"];
export const PATCH = ["-U3", "--inter-hunk-context=0"];

/** How many new files are read. */
export const MOST_NEW = 400;
/** A file with more changed lines than this is read when it is asked for. */
export const MOST_LINES = 3000;
// And so is each file past this many lines of all.
export const BUDGET = 40000;
// Herdr hands on the first 8 MiB of what a program writes and says nothing of the rest. So all of it is cut below that,
// in bytes, and each part that can be long is cut by itself, so what comes after it is there. A new file is read this far.
const MOST = { all: 8000000, status: 3000000, refs: 500000, history: 500000, commits: 2000000, picked: 200000, patch: 6000000, text: 262144 };

const COMMIT = "--format=%H%x00%h%x00%s%x00%ct%x00%an%x00%b";

// $1 parts what is written, $2 is the kind of scope, $3 a commit's id, and $4 how many commits the history has, of every
// branch and tag. What grows with the repo is on no command line
// of Herdr's, as Windows takes 32767 letters of one.
// The git of macOS is a stand-in that looks for the real one at each start, which takes longer than most of what is asked
// here, so git is taken from where it says its own programs are. All of the answer goes through a pipe of its own: tee
// opens that one by its name, which the one Herdr gives may not let it. The base is what the branch is measured from: its
// upstream for the default branch, as what is not pushed, and the default branch for any other. It is asked for by its
// whole name, as a tag may have the short one. What is too large to be read is left out of the patch, by both its names
// where it is a renamed one, as without the new one the old one is a file that is gone. Herdr stops the shell it started
// where that takes too long, and what works in it ends then too.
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
    names { names--; if (isLarge) print ":(top,exclude,literal)" $0; next }
    /^[0-9]+\\t[0-9]+\\t/ {
      isLarge = ($1 + $2 > ${MOST_LINES} || sum + $1 + $2 > ${BUDGET})
      if (!isLarge) sum += $1 + $2
      path = substr($0, length($1 $2) + 3)
      if (path == "") names = 2
      else if (isLarge) print ":(top,exclude,literal)" path
    }'); } 3>&1
  part
  { set -f; IFS=$nl; says diff ${[...SHAPE, ...PATCH].join(" ")} "$from" \${to:+"$to"} -- ':(top)' $large && printf .; } | head -c ${MOST.patch}
  part

  [ -n "$to" ] || printf %s "\${fresh%.}" | while IFS= read -r path; do
    [ ! -f "$path" ] || printf '.%s%s\\0' "$mark" "$path"
  done | xargs -0 head -c ${MOST.text} -- "\${mark}dev/null"
  part
} | head -c ${MOST.all}`;

/** What parts the answer: the root, spelled as nothing in a repo can know it. head writes a file's name over its text as
 *  it was given it, so with this in its name a text that holds such a line of its own is not taken for two. */
const spelled = () => `/${Array.from({ length: 48 }, () => (Math.random() < 0.5 ? "/" : "./")).join("")}`;

/** The texts of the new files, by their paths, each to a limit. */
const textsIn = (part, mark) => {
  const files = part.split(`==> ${mark}dev/null <==\n`).flatMap((run) => run.split(`\n==> .${mark}`).slice(1));
  return files.map((file) => { const at = file.indexOf(" <==\n"); return [file.slice(0, at), file.slice(at + 5)]; });
};

// Whether a part is all there, at three bytes at the most for a letter, as it is cut by its bytes.
const isAll = (part, most) => 3 * part.length < most;
/** The patch, which is all there where it ends with a dot on a line of its own, and else goes to its last whole file. */
const wholeIn = (part) => (/(^|\n)\.$/.test(part) ? part.slice(0, -1) : part.slice(0, part.lastIndexOf("\ndiff --git ") + 1));

/** Runs the read of a scope, and gives its parts as git wrote them, the patch as far as it has whole files. What this read
 *  cannot tell is undefined: the status where it may be cut, the counts where all before them was too long, and by
 *  `textOf`, which gives a new file's text, or null for one that is no text, each new file that it has not all of. */
export const readAll = async (exec, folder, scope, depth = 0) => {
  const mark = spelled();
  const { stdout, stderr } = await exec("/bin/sh", ["-c", READING, "sh", mark, scope.kind, scope.kind === "commit" ? scope.id : "", String(depth)], { cwd: folder, timeout: 120000 });
  const parts = stdout.split(`\0${mark}\0`);
  const [top, status, base, remotes, refs, history, commits, picked, from, counts, patch = "", fresh = ""] = parts;
  // Each part ends with the mark. All before the counts has room at any length, so what ends there was stopped, and
  // where there is no part at all wsl.exe may say here why not.
  const ended = parts.length - 1;
  if (ended < 9 || stdout.includes(`\0${mark}!`)) throw new Error(stderr.trim() || (ended ? "" : stdout.trim()) || "Git did not say what is changed here.");
  const texts = textsIn(fresh, mark);
  if (ended < 12) texts.pop();
  const given = new Map(texts);
  const textOf = (path) => {
    const text = given.get(path);
    // Herdr reads each byte that is no UTF-8 as this one letter. So a name with it may be another's, and a text is not
    // told from one that holds it.
    if (text === undefined || path.includes("\ufffd")) return undefined;
    if (text.includes("\0")) return null;
    return isAll(text, MOST.text) && !text.includes("\ufffd") ? text : undefined;
  };
  return { top, status: isAll(status, MOST.status) ? status : undefined, base, remotes, refs, history, commits, picked, from, counts: ended > 9 ? counts : undefined, patch: wholeIn(patch), textOf };
};
