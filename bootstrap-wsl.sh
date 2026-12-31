#!/bin/bash
# Put this repo's LazyVim and its Herdr layout on a Windows PC that has Herdr, and Neovim in WSL's Ubuntu. In Ubuntu:
#
#     bash -c "$(curl -fsSL https://raw.githubusercontent.com/cmjoseph07/dotfiles/main/bootstrap-wsl.sh)"
set -euo pipefail

repo=https://github.com/cmjoseph07/dotfiles.git
dots=$HOME/dotfiles
lock=$dots/nvim/lazy-lock.json
config=${XDG_CONFIG_HOME:-$HOME/.config}/nvim
data=${XDG_DATA_HOME:-$HOME/.local/share}/nvim
bin=$HOME/.local/bin
# What comes in many files is made here and takes its place in one go, so that a run that is cut off leaves no half of it.
new=$data/new
tmp=$(mktemp -d)
log=$tmp/log
told='' missing=''
# A download that stands still for a minute ends.
export GIT_HTTP_LOW_SPEED_LIMIT=1000 GIT_HTTP_LOW_SPEED_TIME=60
# The plugins keep the ends of their lines, whatever your git makes of them for Windows.
export GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=core.autocrlf GIT_CONFIG_VALUE_0=false

ended() {
  local code=$?
  [ $code -eq 0 ] || [ -n "$told" ] || echo "Stopped. Paste the line again to go on from here." >&2
  # The log stays where something is missing.
  [ $code -ne 0 ] || [ -n "$missing" ] || rm -f "$log"
  find "$tmp" -mindepth 1 ! -path "$log" -delete
  rmdir "$tmp" 2> /dev/null || true
}
trap ended EXIT

say() { printf '%s\n' "$*"; }
fail() { say "$*" >&2; told=yes; exit 1; }
ask() { local answer; read -rp "$1 [Y/n] " answer < /dev/tty && [[ $answer != [nN]* ]]; }
# Whether Ubuntu itself has a program: the path in WSL goes on into the folders of Windows.
has() { local at; at=$(command -v "$1") && [[ $at != /mnt/* ]]; }
nvim_is() { nvim --clean --headless "+if has('nvim-$1') | qa | else | cq | endif" > /dev/null 2>&1 < /dev/null; }
# Whether a version is another one or newer: since <the oldest that will do> <version>
since() { printf '%s\n' "$1" "$2" | sort -V -C; }
# Run what has a lot to say, and let it be heard only where it fails.
quietly() {
  ! "$@" >> "$log" 2>&1 < /dev/null || return 0
  tail -n 20 "$log" >&2
  printf '\nAll of it is in %s\n' "$log" >&2
  return 1
}
# Fetch a file, and take none but the one whose sum is written here: fetch <url> <sum> <to> [<an option for curl>]
fetch() {
  curl -fL --connect-timeout 30 --speed-limit 1000 --speed-time 60 "${4:--sS}" -o "$3" "$1" &&
    echo "$2  $3" | sha256sum -c --quiet
}
# Name these at the end as missing. They hold up nothing else, as one server that is blocked would hold up all.
lacks() { local name; for name in "$@"; do missing+=${missing:+, }$name; done; }
# Put a link in a place, and keep what you had there beside it: link <to> <place> [sudo]
link() {
  [ "$(readlink "$2")" != "$1" ] || return 0
  if [ -e "$2" ] || [ -L "$2" ]; then
    "${@:3}" mv -T --backup=numbered "$2" "$2.before-lazyvim"
    say "Your own $2 is now $2.before-lazyvim"
  fi
  "${@:3}" ln -s "$1" "$2"
}
# The repo's file is in place, and yours is beside it as .yours. Put the two together, as git would, by the commit that both
# began at. Where they changed the same lines the repo's file counts: join <file> <commit> <the file's name in the repo>
join() {
  if ! cmp -s "$1" "$1.yours"; then
    git -C "$dots" show "$2:$3" > "$tmp/was" 2> /dev/null || return 0
    git merge-file -p "$1.yours" "$tmp/was" "$1" > "$tmp/both" 2> /dev/null || return 0
    cat "$tmp/both" > "$1"
  fi
  rm "$1.yours"
}

claude_settings() {
  python3 -I - "$claude" "$dots/herdr-app" "$@" <<'PY'
import contextlib, json, os, shlex, shutil, sys

path, repo, *wanted = sys.argv[1:]
path = os.path.realpath(path)
line, hook = (shlex.quote(f"{repo}/{name}") for name in ("mods/usage/statusline.py", "resume/claude.py"))
events = "SessionStart", "UserPromptSubmit"
settings = {}
try:
    if os.path.exists(path):
        with open(path, encoding="utf-8-sig") as file:
            settings = json.load(file)
    drawn = settings.get("statusLine") or {}
    command = drawn.get("command") or ""
    hooks = {event: [*((settings.get("hooks") or {}).get(event) or [])] for event in events}
    commands = {event: [one.get("command") or "" for group in hooks[event] for one in group.get("hooks") or []] for event in events}
    ours = [any(hook in command for command in commands[event]) for event in events]
    has = {"usage": "ours" if line in command else "yours" if command else "none", "resume": "ours" if all(ours) else "none"}
    if settings.get("disableAllHooks"):
        has = dict.fromkeys(has, "off")
except Exception:
    has = dict.fromkeys(("usage", "resume"), "unreadable")
linked_to_windows = path.startswith("/mnt/")
if linked_to_windows:
    has = dict.fromkeys(has, "windows")
if not wanted:
    print(*has.values())
    sys.exit()
still_missing = [name for name in wanted if has[name] != "ours"]
if not {has[name] for name in still_missing} <= {"none", "yours"}:
    sys.exit(1)
if not still_missing:
    sys.exit()

if "usage" in still_missing:
    new = f"python3 -I {line}"
    if command:
        ours_or_else_its_input = f"{{ {new} - 2> /dev/null || cat; }}"
        new = f"{ours_or_else_its_input} | eval {shlex.quote(command)}"
    settings["statusLine"] = {"type": "command", **drawn, "command": new}
if "resume" in still_missing:
    run_while_it_is_there = f"[ ! -e {hook} ] || exec python3 -I {hook}"
    new = {"hooks": [{"type": "command", "command": run_while_it_is_there, "async": True}]}
    added = {event: hooks[event] + [new] for event, there in zip(events, ours) if not there}
    settings["hooks"] = {**(settings.get("hooks") or {}), **added}
text = json.dumps(settings, indent=2, ensure_ascii=False, allow_nan=False) + "\n"
# There may be a token of yours in it.
os.umask(0o077)
new = f"{path}.{os.getpid()}.new"
with open(new, "w", encoding="utf-8", errors="backslashreplace") as file:
    file.write(text)
if os.path.exists(path):
    shutil.copymode(path, new)
    first_backup = f"{path}.before-ranch"
    with contextlib.suppress(FileExistsError):
        os.link(path, first_backup)
os.replace(new, path)
PY
}

set_socket_unless_chosen() {
  python3 -I - "$@" <<'PY'
import os, re, shutil, sys

path, socket = sys.argv[1:]
text = ""
try:
    os.makedirs(os.path.dirname(path), exist_ok=True)
    path = os.path.realpath(path)
    if os.path.exists(path):
        fails_if_read_only = "r+"
        with open(path, fails_if_read_only, encoding="utf-8-sig", newline="") as file:
            text = file.read()
    before_first_table = re.split(r"^\s*\[", text, flags=re.M)[0]
    chosen_by_owner = re.search(r"""^\s*["']?socket["']?\s*=""", before_first_table, re.M)
    if chosen_by_owner:
        sys.exit()
    new = f"{path}.{os.getpid()}.new"
    with open(new, "w", encoding="utf-8", newline="") as file:
        file.write(f'socket = "{socket}"\n{text}')
    if os.path.exists(path):
        shutil.copymode(path, new)
    os.replace(new, path)
except (OSError, ValueError) as why:
    sys.exit(f"{path}: {why}")
PY
}

lead_to_running_core() {
  local state=$1 running at holds_terminals=
  running=$(cat "$state/core.lock" 2> /dev/null) || true
  [ -S "$running" ] && [ "${running%/*}" != "$state" ] || return 0
  for at in "${running%/*}"/default{,.holder.*}.sock; do
    [ -S "$at" ] || continue
    ln -sfn "$at" "$state/${at##*/}"
    [[ $at != *.holder.* ]] || holds_terminals=yes
  done
  [ -n "$holds_terminals" ] || env PATH="$PATH:$bin" herdr-core server restart > /dev/null 2>&1 || true
}

move_socket_out_of_run_user() {
  [ -n "$runs_in$move" ] || return 0
  local state=$HOME/.local/state/herdr-core/default conf=$HOME/.config/herdr-core/config.toml
  set_socket_unless_chosen "$conf" "$state/default.sock" || lacks "what Herdr needs in $conf"
  if grep -qsxF "socket = \"$state/default.sock\"" "$conf"; then lead_to_running_core "$state"; fi
}

# Stop, with nothing changed, where this PC is not one for it.
check_pc() {
  command -v wslpath > /dev/null || fail "This is for Ubuntu in WSL."
  [ "$(id -u)" -ne 0 ] || fail "Run it as your own user, without sudo."
  local herdrs=(/mnt/c/Users/*/AppData/Local/Programs/herdr-app/herdr-app.exe)
  exe=${herdrs[0]}
  [ -f "$exe" ] || fail "Herdr is not where its installer for Windows puts it: $exe"
  [ ${#herdrs[@]} -eq 1 ] ||
    fail "More than one Windows user has a Herdr, and this cannot tell which is yours: ${herdrs[*]}"
  herdr=${exe%/AppData/*}/.config/herdr-app
  [ -w "${exe%/AppData/*}" ] ||
    fail "Ubuntu cannot write in your Windows folder yet. In PowerShell: wsl --shutdown, then open Ubuntu again."
  [ -e "$herdr/settings.json" ] && [ -e "$herdr/keys.json" ] ||
    fail "Herdr has no settings yet. Open it on Windows once, then paste the line again."
  distro=${WSL_DISTRO_NAME:-$(wslpath -w / | cut -d\\ -f4)}
  runs_in=$(python3 -I - "$herdr/settings.json" <<< '
import json, sys
print(json.load(open(sys.argv[1], encoding="utf-8")).get("wsl") or "")')
  [ -z "$runs_in" ] || [ "${runs_in,,}" = "${distro,,}" ] ||
    fail "Herdr's terminals run in $runs_in, and this is $distro. Paste the line in $runs_in."
  [ ! -e "$dots" ] || [[ $(git -C "$dots" config remote.origin.url) == *cmjoseph07/dotfiles* ]] ||
    fail "$dots is there already and is something else. This needs that name."
  [ -z "$(git -C "$dots" ls-files --unmerged 2> /dev/null)" ] ||
    fail "A merge of yours in $dots is not finished yet. What is left of it: git -C $dots status"
  case $(uname -m) in
    x86_64)
      nvim=nvim-linux-x86_64 nvim_sum=474430d53e6264f6d6dd18db42d6dc9df3a1b56ca9e88a325bbf860e1a811d87
      node=node-v26.15.1-linux-x64 node_sum=1866b4e5a0116e006cdffd40c32980429760613406df18fa5e8900efd0a662cd
      ;;
    aarch64)
      nvim=nvim-linux-arm64 nvim_sum=8f1f64a0bdb97247034038c3823c6cbad5bdf9ecd5751b85494b71c3ee04c815
      node=node-v26.15.1-linux-arm64 node_sum=445cbe20f8dd106dabd470c81bcb0f7758684dac81dc2b68dffcb8af6de927b5
      ;;
    *) fail "Neovim is not built for $(uname -m)." ;;
  esac
}

# Put into `need` the packages of Ubuntu whose programs are not here. gcc also brings libatomic, which node runs on.
look_for_programs() {
  need=()
  has cc || need+=(gcc)
  [ -e /usr/include/stdint.h ] || need+=(libc6-dev)
  has unzip || need+=(unzip)
  has rg || need+=(ripgrep)
  has fd || has fdfind || need+=(fd-find)
  has wl-copy || has xclip || has xsel || need+=(xclip)
}

# Ask every question here, before anything is changed.
ask_all() {
  # What you choose in Herdr after the first time is not the repo's to change, so its settings are written that once.
  first=yes move=
  [ ! -e "$herdr/keys.json.before-ranch" ] || first=
  if [ -n "$first" ] && [ -z "$runs_in" ]; then
    say "Herdr's terminals run on Windows now. Files, IDE and Changes need them in $distro, where your Neovim is."
    say "What is open in Herdr goes on running, but out of sight until you switch back: Settings, Machines, This computer."
    if ask "Open Herdr's terminals in $distro from now on?"; then move=yes; fi
  fi
  newer=
  if ! has nvim || ! nvim_is 0.11.2; then
    local at now
    at=$(command -v nvim) || at=
    now=$(nvim --version 2> /dev/null | sed -n '1s/^NVIM v//p') || true
    if [ -n "$at" ] && [ "${at%/*}" != /usr/local/bin ] && [[ ":${PATH%%"${at%/*}"*}" != *:/usr/local/bin:* ]]; then
      fail "LazyVim needs Neovim 0.11.2 or newer. Yours is ${now:-broken}, and first on your path, so update that one: $at"
    fi
    # The Neovim that would be installed is built for glibc 2.34.
    since 2.34 "$(getconf GNU_LIBC_VERSION | cut -d' ' -f2)" ||
      fail "LazyVim needs Neovim 0.11.2 or newer, and that needs Ubuntu 22.04 or newer."
    say "LazyVim needs Neovim 0.11.2 or newer, and yours is ${now:-not here}."
    ask "Install 0.12.6 in /opt/nvim-lazyvim, for nvim to start from now on?" || fail "Nothing was changed."
    newer=yes
  fi
  claude=${CLAUDE_CONFIG_DIR:-$HOME/.claude}/settings.json usage=absent resume=absent
  if has claude || [ -d "${claude%/*}" ]; then read -r usage resume < <(claude_settings); fi
  if [ "$usage" = none ] || [ "$usage" = yours ]; then
    say "Usage, under the agents list of Herdr, and the account, model and context of each agent come from the status line of Claude Code here."
    if [ "$usage" = none ]; then
      say "You have none. This one is a line under the prompt: the model, the context used and the week's limit used."
    else
      say "Yours stays as it is. A program before it keeps the numbers for Herdr."
    fi
    ask "Set it in $claude?" || usage=no
  fi
  if [ "$resume" = none ]; then
    say "After a restart Herdr opens the sessions of Claude Code again, each where it was, if a hook there tells it how."
    ask "Add that hook in $claude?" || resume=no
  fi
  look_for_programs
  # One of the language tools needs node 22, and Ubuntu 24.04 has 18.
  own_node=
  [ -x "$data/node/bin/npm" ] ||
    { has npm && node -e 'process.exit(+(parseInt(process.versions.node) < 22))' 2> /dev/null; } || own_node=node
  [ -n "${need[*]}$own_node" ] || return 0
  say "LazyVim's plugins and language tools also need programs that are not here:"
  [ -z "${need[*]}" ] || say "  from Ubuntu, with your password: ${need[*]}"
  [ -z "$own_node" ] || say "  in Neovim's own folder, for Neovim alone: node"
  if ! ask "Install them?"; then
    need=() own_node=
    say "Going on without them. Neovim will show errors as it starts until they are here. The same line asks again."
  fi
}

install_programs() {
  [ -z "$newer${need[*]}" ] || sudo true
  if [ -n "$newer" ]; then
    say "Installing Neovim"
    fetch "https://github.com/neovim/neovim/releases/download/v0.12.6/$nvim.tar.gz" "$nvim_sum" "$tmp/nvim.tar.gz"
    sudo rm -rf /opt/nvim-lazyvim
    sudo mkdir -p /opt/nvim-lazyvim
    sudo tar -xzf "$tmp/nvim.tar.gz" --strip-components=1 --no-same-owner -C /opt/nvim-lazyvim
    link /opt/nvim-lazyvim/bin/nvim /usr/local/bin/nvim sudo
    hash -r
  fi
  [ -z "${need[*]}$own_node" ] || say "Installing the programs, half a minute or so"
  if [ -n "${need[*]}" ]; then
    quietly sudo apt-get update || say "Going on without the package sources that failed."
    # An install that was cut off has to be brought to its end before Ubuntu takes another.
    quietly sudo env DEBIAN_FRONTEND=noninteractive dpkg --configure -a 2> /dev/null || true
    quietly sudo env DEBIAN_FRONTEND=noninteractive apt-get install -y -o DPkg::Lock::Timeout=300 "${need[@]}" || true
  fi
  # Nothing that comes after this can be root without asking you.
  [ -z "$newer${need[*]}" ] || sudo -k
  # apt fails for a package too that was broken before, so what counts is which programs are here now.
  [ -z "${need[*]}" ] || look_for_programs
  lacks "${need[@]}"
  if [ -n "$own_node" ]; then
    if fetch "https://nodejs.org/dist/v26.15.1/$node.tar.gz" "$node_sum" "$tmp/node.tar.gz"; then
      rm -rf "$new" "$data/node"
      mkdir -p "$new"
      tar -xzf "$tmp/node.tar.gz" --strip-components=1 -C "$new"
      mv -T "$new" "$data/node"
    else
      lacks node
    fi
  fi
}

# Clone the repo, or bring what is new in it to the clone. Your edits there stay.
get_repo() {
  say "Getting this repo into $dots"
  if [ ! -e "$dots" ]; then
    rm -rf "$new"
    git clone -q -c core.autocrlf=false "$repo" "$new"
    mv -T "$new" "$dots"
    return
  fi
  # Neovim writes in its list of versions here too, and the repo's is the one that counts.
  git -C "$dots" reset -q
  git -C "$dots" checkout -q -- "$lock"
  git -C "$dots" fetch -q origin main
  git -C "$dots" merge-base --is-ancestor HEAD FETCH_HEAD || git -C "$dots" merge-base --is-ancestor FETCH_HEAD HEAD ||
    fail "$dots has commits of yours, and the repo has new ones. Run this, then paste the line again:
  git -C $dots pull --rebase --autostash"
  # git writes over no edit of yours. So where the repo changed the same file, yours goes aside until the repo's is there.
  local was file news both=()
  was=$(git -C "$dots" rev-parse HEAD)
  while read -r file; do
    [ -e "$dots/$file" ] || continue
    if [ "$file" = nvim/lazyvim.json ]; then
      # LazyVim notes there which of its news it has shown, and that is no edit of yours.
      news=$(git -C "$dots" show "$was:$file" | sed -n 's/.*"NEWS.md": "\([0-9]*\)".*/\1/p')
      sed -i "s/\"NEWS.md\": \"[0-9]*\"/\"NEWS.md\": \"$news\"/" "$dots/$file"
    fi
    ! git -C "$dots" show "$was:$file" 2> /dev/null | cmp -s - "$dots/$file" || continue
    mv -T --backup=numbered "$dots/$file" "$dots/$file.yours"
    both+=("$file")
  done < <(git -C "$dots" diff --name-only --no-renames HEAD...FETCH_HEAD)
  git -C "$dots" merge -q --ff-only --no-autostash FETCH_HEAD || {
    for file in "${both[@]}"; do mv -T "$dots/$file.yours" "$dots/$file"; done
    exit 1
  }
  for file in "${both[@]}"; do join "$dots/$file" "$was" "$file"; done
}

# Neovim writes in its list of versions as it starts, so the repo's is put back before each start.
repos_list() {
  git -C "$dots" checkout -q -- "$lock"
  [ -z "$held" ] || sed -i "/$held/d" "$lock"
}

install_lazyvim() {
  say "Installing LazyVim, its plugins and their tools, a minute or two the first time"
  mkdir -p "${config%/*}" "$data/lazy"
  rmdir "$config" 2> /dev/null || true
  link "$dots/nvim" "$config"
  # LazyVim holds one plugin back for a Neovim older than 0.12, and the repo's list is made with a newer one.
  held=
  nvim_is 0.12 || held='"nvim-treesitter":'
  repos_list
  cp "$lock" "$tmp/list"
  # git leaves a lock where it was cut off, and refuses that folder from then on. Such a plugin is fetched anew.
  local cut plugin at commit
  for cut in "$data"/lazy/*/.git/*.lock; do
    [ ! -e "$cut" ] || rm -rf "${cut%/.git/*}"
  done
  # LazyVim names most of the other plugins, and what it has not named yet would come at its newest. So it is there before
  # the first start, at the version in the list, and so is the plugin manager.
  for plugin in folke/lazy.nvim LazyVim/LazyVim; do
    at=$data/lazy/${plugin#*/}
    if [ ! -e "$at" ]; then
      rm -rf "$new"
      quietly git clone --filter=blob:none "https://github.com/$plugin.git" "$new"
      mv -T "$new" "$at"
    fi
    commit=$(sed -n "s/.*\"${plugin#*/}\":.*\"commit\": \"\([0-9a-f]*\)\".*/\1/p" "$lock")
    if [ "$(git -C "$at" rev-parse HEAD)" != "$commit" ]; then
      quietly git -C "$at" fetch
      quietly git -C "$at" checkout "$commit"
    fi
  done
  quietly nvim --headless +qa
  repos_list
  # Where the network broke off a plugin's step to its version, files of it are gone. The plugin manager takes that for
  # edits of yours and leaves the plugin as it is, so they are put back, and one that you deleted comes back with them. A
  # file that is there is not touched.
  for plugin in "$data"/lazy/*/.git; do
    git -C "${plugin%/.git}" checkout-index -a -q -u 2> /dev/null || true
  done
  quietly nvim --headless '+Lazy! restore' +qa
  repos_list
  # An install of a tool or a parser that was cut off leaves a lock too, and is refused for as long as that is there.
  rm -rf "${XDG_CACHE_HOME:-$HOME/.cache}/tree-sitter/lock" "$data"/mason/staging/*.lock
  cat > "$tmp/tools.lua" <<'LUA'
-- Language servers and parsers come in the background: wait until 5 seconds pass without any. Then name what did not come.
local plugins = require("lazy.core.config").plugins
local preview = plugins["markdown-preview.nvim"]
local registry = require("mason-registry")
registry.refresh(function()
  require("mason-lspconfig.features.ensure_installed")()
end)
if preview then
  -- As the command :Lazy, any word of a failure that comes meanwhile, of another tool too, would end this file here.
  require("lazy").build({ plugins = { preview }, wait = true })
end
local busy = vim.uv.now()
vim.wait(600000, function()
  if #vim.api.nvim_get_proc_children(vim.fn.getpid()) > 0 then
    busy = vim.uv.now()
  end
  return vim.uv.now() - busy > 5000
end, 100)

local missing = {}
-- A plugin of the list that your own files leave out is not missed.
for name, listed in vim.spairs(vim.json.decode(table.concat(vim.fn.readfile(vim.env.HERE .. "/list")))) do
  local plugin = plugins[name]
  if plugin and not (plugin._.installed and require("lazy.manage.git").info(plugin.dir).commit == listed.commit) then
    table.insert(missing, name)
  end
end
-- This one's build fetches a program, which there is for this kind of computer alone, and says nothing where that fails.
if preview and vim.uv.os_uname().machine == "x86_64" and vim.fn.glob(preview.dir .. "/app/bin/*") == "" then
  table.insert(missing, "the program of markdown-preview.nvim")
end
local tools = vim.list_slice(LazyVim.opts("mason.nvim").ensure_installed)
local package_of = require("mason-lspconfig.mappings").get_mason_map().lspconfig_to_package
for _, server in ipairs(require("mason-lspconfig.settings").current.ensure_installed) do
  table.insert(tools, package_of[server] or server)
end
for _, tool in ipairs(tools) do
  if not registry.is_installed(tool) then
    table.insert(missing, tool)
  end
end
LazyVim.treesitter.get_installed(true)
local parsers = vim.tbl_filter(function(lang)
  return not LazyVim.treesitter.have(lang)
end, LazyVim.opts("nvim-treesitter").ensure_installed)
if #parsers > 0 then
  table.insert(missing, "syntax parsers (" .. table.concat(parsers, ", ") .. ")")
end
vim.fn.writefile(missing, vim.env.HERE .. "/missing")
LUA
  HERE=$tmp quietly nvim --headless '+Lazy! load mason.nvim nvim-treesitter nvim-lspconfig' \
    "+lua local ok, why = pcall(dofile, '$tmp/tools.lua'); if not ok then print(why); vim.cmd.cquit() end" +qa
  local names
  mapfile -t names < "$tmp/missing"
  lacks "${names[@]}"
  git -C "$dots" checkout -q -- "$lock"
}

put_ranch() {
  say "Putting the layout Ranch into Herdr"
  # A file there that is not as the last run left it is yours, and stays for as long as the repo has nothing new for it.
  local was file from at yours
  was=$(git -C "$dots" rev-parse -q --verify refs/ranch/put) || was=none
  while read -r file; do
    from=$dots/herdr-app/$file at=$herdr/$file
    ! cmp -s "$from" "$at" || continue
    mkdir -p "${at%/*}"
    yours=
    [ ! -e "$at" ] || git -C "$dots" show "$was:herdr-app/$file" 2> /dev/null | cmp -s - "$at" || yours=yes
    if [ -n "$yours" ]; then
      ! git -C "$dots" show "$was:herdr-app/$file" 2> /dev/null | cmp -s - "$from" || continue
      cp --backup=numbered "$at" "$at.yours"
    fi
    # Herdr reads a file as it changes, so it changes in one go.
    cp "$from" "$at.new"
    mv -T "$at.new" "$at"
    [ -z "$yours" ] || join "$at" "$was" "herdr-app/$file"
  done < <(cd "$dots/herdr-app" &&
    find mods themes layouts -type f ! -name '*.test.js' ! -name '*.fixture.js' ! -name '*.py' ! -name '*.yours*')
  git -C "$dots" update-ref refs/ranch/put HEAD
  if [ ! -x "$bin/herdr-app" ]; then
    mkdir -p "$bin"
    cat > "$bin/herdr-app" <<SH
#!/bin/bash
# Herdr on Windows, for its mods, which run here: written by bootstrap-wsl.sh.
exec $(printf %q "$exe") "\$@"
SH
    chmod 755 "$bin/herdr-app"
  fi
  if [ ! -e "$herdr/fonts/IoskeleyMonoTermNerdFont-BoldItalic.ttf" ]; then
    say "Its font, 172 MB:"
    fetch https://github.com/ahatem/IoskeleyMono/releases/download/v2.2.0/IoskeleyMono-Term-NerdFont.zip \
      25c601b1a561f73cbb0366931148861451a972463718d25e76bf869fd3d54754 "$tmp/font.zip" --progress-bar || {
      lacks "the font"
      return 0
    }
    python3 -I - "$tmp/font.zip" "$herdr/fonts" <<'PY'
import os, sys, zipfile

fonts, folder = zipfile.ZipFile(sys.argv[1]), sys.argv[2]
os.makedirs(folder, exist_ok=True)
for face in "Regular", "Bold", "Italic", "BoldItalic":
    name = f"IoskeleyMonoTermNerdFont-{face}.ttf"
    with open(f"{folder}/{name}.new", "wb") as file:
        file.write(fonts.read(f"Normal/{name}"))
    os.replace(f"{folder}/{name}.new", f"{folder}/{name}")
PY
  fi
}

put_claude() {
  local name names=()
  case $usage in none | yours) names+=(usage) ;; esac
  case $resume in none) names+=(resume) ;; esac
  [ ${#names[@]} -gt 0 ] || return 0
  if mkdir -p "${claude%/*}" && claude_settings "${names[@]}"; then
    for name in "${names[@]}"; do printf -v "$name" put; done
  else
    lacks "what Herdr needs in $claude"
  fi
}

# Choose the layout, the look and the shortcuts, which the first run alone does.
choose_ranch() {
  end="Done."
  [ -n "$first" ] || return 0
  [ -z "$move" ] || has herdr-core || [ -x "$bin/herdr-core" ] ||
    quietly bash -c 'set -o pipefail; curl -fsSL --connect-timeout 30 https://releases.herdr.dev/core/install.sh | sh'
  if timeout 30 "$exe" 'do' layout.switch --name Ranch > /dev/null 2>&1 < /dev/null; then
    end="Done. Close Herdr and open it again."
  else
    end="Done. Open Herdr again, press Ctrl+comma, choose Look, then Ranch."
  fi
  [ -n "$move$runs_in" ] || end+=" Files, IDE and Changes work once Settings, Machines, This computer is $distro."
  python3 -I - "$dots/herdr-app/settings.json" "$herdr" "${move:+$distro}" <<'PY'
import json, os, shutil, sys

repo, herdr, distro = sys.argv[1:]


def read(path):
    with open(path, encoding="utf-8") as file:
        return json.load(file)


def change(name, new):
    path = f"{herdr}/{name}"
    now = {**read(path), **new}
    with open(f"{path}.new", "w", encoding="utf-8") as file:
        file.write(json.dumps(now, indent=2, ensure_ascii=False) + "\n")
    if not os.path.exists(f"{path}.before-ranch"):
        shutil.copyfile(path, f"{path}.before-ranch.new")
        os.replace(f"{path}.before-ranch.new", f"{path}.before-ranch")
    os.replace(f"{path}.new", path)


look = {key: read(repo)[key] for key in ("theme", "font", "font_ligatures")}
change("settings.json", {**look, "wsl": distro} if distro else look)
# Herdr takes this file in place of its own shortcuts, so all that are in it stay. Its copy says that the first time is over,
# so this is the last thing that the first time does.
ranch = {"alt-e": "tabs-nvim.files", "alt-g": "tabs-nvim.changes"}
change("keys.json", {"global": {**ranch, **read(f"{herdr}/keys.json").get("global", {})}})
PY
}

say_end() {
  local yours
  yours=$(find "$dots" "$herdr"/{mods,themes,layouts} -name '*.yours*' ! -path '*/.git/*')
  if [ -n "$yours" ]; then
    say "You and the repo both changed these. The repo's is in place, and yours is beside it, with .yours after its name:"
    say "$yours"
  fi
  since 2.38 "$(git version | cut -d' ' -f3)" ||
    say "The git here is older than 2.38. With it, opening a file from someone else's folder in Neovim can run a command."
  [ -z "$missing" ] ||
    say "Not installed: $missing. Paste the line again to try once more. What went wrong is above, or in $log"
  case $usage in
    absent) say "Usage, under the agents list of Herdr, needs Claude Code in Ubuntu. Once you have it here, paste the line again." ;;
    unreadable) say "Claude Code's settings are left as they are, as this is no JSON that can be read: $claude" ;;
    off) say "Claude Code runs no hook and no status line here, as disableAllHooks says so, and Herdr needs both: $claude" ;;
    windows) say "Claude Code's settings are left as they are, as this is a file on Windows: $claude" ;;
    put) say "Usage shows under the agents list of Herdr after the next answer of Claude Code." ;;
  esac
  [ "$resume" != put ] ||
    say "Claude Code's sessions are there again after a restart. One that is open now, once you have written in it."
  say "$end"
}

main() {
  check_pc
  ask_all
  move_socket_out_of_run_user
  install_programs
  get_repo
  install_lazyvim
  put_ranch
  put_claude
  choose_ranch
  sync
  say_end
}

# Nothing runs before this line, so a download that was cut short does nothing.
main
