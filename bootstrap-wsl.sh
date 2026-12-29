#!/bin/bash
# Set up a Windows PC that has Herdr and WSL's Ubuntu. In Ubuntu, as your own user:
#
#     bash -c "$(curl -fsSL https://raw.githubusercontent.com/cmjoseph07/dotfiles/main/bootstrap-wsl.sh)"
#
# Idempotent, safe to re-run any time: the same line is the update. It clones this repo by itself, to ~/.config for what
# runs in Ubuntu and to %USERPROFILE%\.config for Herdr, which reads its folder on Windows.
# What was there before is kept: what the repo has too in .config.before-bootstrap, beside .config, and any other file
# beside itself as <name>.before-bootstrap.
set -euo pipefail

repo=https://github.com/cmjoseph07/dotfiles.git
font=https://github.com/ahatem/IoskeleyMono/releases/download/v2.2.0/IoskeleyMono-Term-NerdFont.zip
font_sum=25c601b1a561f73cbb0366931148861451a972463718d25e76bf869fd3d54754
dots=$HOME/.config
bin=$HOME/.local/bin
log=$HOME/.cache/bootstrap-wsl.log

step() { step=$1; printf '\n== %s ==\n' "$1"; }
say() { printf '%s\n' "$*"; }
fail() { say "$*" >&2; exit 1; }
trap '[ $? -eq 0 ] || say "Stopped at: $step. Mend what the lines above name, then run this again." >&2' EXIT

# Run what has a lot to say. It writes to the log and is heard only where it fails, and it gets no keys, as nobody would see
# what it asks.
quietly() { "$@" >> "$log" 2>&1 < /dev/null || { tail -n 20 "$log" >&2; say "The rest is in $log" >&2; return 1; }; }

# Move a file of this PC's own out of the way.
aside() { if [ -e "$1" ] || [ -L "$1" ]; then mv -f --backup=numbered "$1" "$1.before-bootstrap"; fi; }

# Have a file of the repo ($1) read at the place where a program looks for it ($2).
link() { [ "$(readlink "$2")" = "$1" ] || { aside "$2"; ln -s "$1" "$2"; }; }

# Change a JSON file by a jq filter, and leave it alone where nothing changes. One that is not there begins as $2.
change() {
  local file=$1 begin=$2 new; shift 2
  if [ ! -s "$file" ]; then jq "$@" <<< "$begin" > "$file"; return; fi
  new=$(jq "$@" "$file") || fail "$file is not valid JSON."
  [ "$(jq -S . "$file")" != "$(jq -S . <<< "$new")" ] || return 0
  [ -e "$file.before-bootstrap" ] || cp "$file" "$file.before-bootstrap"
  printf '%s\n' "$new" > "$file"
}

# Put the repo in a folder, beside what other programs keep there.
place() {
  local dir=$1 kept=$1.before-bootstrap others
  if [ -d "$dir/.git" ] && git -C "$dir" rev-parse -q --verify HEAD > /dev/null; then
    [[ $(git -C "$dir" remote get-url origin) == *cmjoseph07/dotfiles* ]] || fail "$dir is a git repo of something else."
    git -C "$dir" fetch -q
    # Where this PC's own version meets a change of the repo's, git would leave marks of a conflict in the file, which no
    # program can read, or write over a file it did not know. So that version goes aside first.
    git -C "$dir" diff --name-only --no-renames 'HEAD...@{upstream}' | while read -r file; do
      if git -C "$dir" cat-file -e "HEAD:$file" 2> /dev/null; then
        git -C "$dir" diff --quiet HEAD -- "$file" || { keep "$file"; git -C "$dir" checkout -q HEAD -- "$file"; }
      elif [ -e "$dir/$file" ]; then
        keep "$file"; rm "$dir/$file"
      fi
    done
    # Its other edits stay, and commits of its own go on top of what is new.
    git -C "$dir" merge -q --ff-only '@{upstream}' 2> /dev/null || git -C "$dir" rebase -q --autostash || {
      git -C "$dir" rebase --abort 2> /dev/null && say "$dir has commits that clash with the repo's, so it stays at those."
      exit 1
    }
  else
    git init -q -b main "$dir"
    git -C "$dir" config core.autocrlf false
    git -C "$dir" config remote.origin.url "$repo"
    git -C "$dir" config remote.origin.fetch '+refs/heads/*:refs/remotes/origin/*'
    git -C "$dir" fetch -q
    # Neovim reads every file of its folder, so an older config goes out whole.
    if [ -e "$dir/nvim" ] && [ ! -e "$kept/nvim" ]; then mkdir -p "$kept"; mv "$dir/nvim" "$kept/nvim"; fi
    git -C "$dir" ls-tree -r --name-only origin/main | while read -r file; do [ ! -e "$dir/$file" ] || keep "$file"; done
    git -C "$dir" checkout -q -f -B main --track origin/main
    # What was there before and is not the repo's stays, and this clone's git does not name it.
    others=$(git -C "$dir" ls-files -z --others --exclude-standard --directory | tr '\0' '\n')
    [ -z "$others" ] || sed 's,^,/,' <<< "$others" >> "$dir/.git/info/exclude"
  fi
  say "$dir is at $(git -C "$dir" log -1 --format='%h, %s')"
}

# Copy a file of the folder in hand to $kept, unless it is the repo's to the byte.
keep() {
  [ -e "$dir/$1" ] || return 0
  [ "$(git -C "$dir" hash-object "$dir/$1")" != "$(git -C "$dir" rev-parse -q --verify "origin/main:$1")" ] || return 0
  mkdir -p "$kept"
  (cd "$dir" && cp --parents --backup=numbered "$1" "$kept")
  say "The repo's $1 is in place now, and yours is in $kept"
}

step "Checks"
[ "$(uname -s)" = Linux ] && command -v wslpath > /dev/null || fail "This is for Ubuntu in WSL, not for this machine."
[ "$(id -u)" -ne 0 ] || fail "Run it as your own user, without sudo."
release=$(. /etc/os-release && printf '%s' "$VERSION_ID")
dpkg --compare-versions "$release" ge 22.04 || fail "Ubuntu $release is too old for these tools. Upgrade it first: sudo do-release-upgrade"
# Herdr on C: tells whose Windows this is. Where that is not one person's, Windows is asked, from C:, as cmd.exe cannot
# stand in a folder of Ubuntu's.
herdrs=(/mnt/c/Users/*/AppData/Local/Programs/herdr-app/herdr-app.exe)
if [ ${#herdrs[@]} -eq 1 ] && [ -f "${herdrs[0]}" ]; then
  exe=${herdrs[0]} config=${herdrs[0]%/AppData/*}/.config
else
  windows() { (cd /mnt/c && Windows/System32/cmd.exe /d /c "echo %$1%" 2> /dev/null < /dev/null | tr -d '\r'); }
  programs=$(windows LOCALAPPDATA) && profile=$(windows USERPROFILE) && [ -n "$programs" ] && [ -n "$profile" ] ||
    fail "Ubuntu could not ask Windows for its folders. In PowerShell: wsl --shutdown, then open Ubuntu again."
  exe=$(wslpath -u "$programs")/Programs/herdr-app/herdr-app.exe config=$(wslpath -u "$profile")/.config
fi
[ -f "$exe" ] || fail 'Herdr is not on Windows yet. In PowerShell: powershell -c "irm https://releases.herdr.dev/app/install.ps1 | iex"'
[ -e /mnt/c/Windows/System32/vcruntime140.dll ] || fail "Windows lacks a file that Herdr needs. Install https://aka.ms/vc14/vc_redist.x64.exe"
# A terminal of Herdr's does not say which distribution it is in. Herdr's settings do.
distro=${WSL_DISTRO_NAME:-$(sed -n 's/.*"wsl": *"\([^"]*\)".*/\1/p' "$config/herdr-app/settings.json" 2> /dev/null || true)}
[ "${distro:-Ubuntu}" = Ubuntu ] ||
  fail "This setup has Herdr open the distribution named Ubuntu, and this one is $distro. In PowerShell: wsl --install -d Ubuntu, and then run this there."
[ -O "${config%/.config}" ] || fail "Ubuntu does not own your Windows folder yet. In PowerShell: wsl --shutdown, then open Ubuntu again."
say "Herdr reads $config"
cd "$HOME"
mkdir -p "$bin" "${log%/*}"
: > "$log"

step "Ubuntu's packages, a minute or two, with your Ubuntu password"
sudo true || fail "Ubuntu did not take the password. To set a new one, in PowerShell: wsl -d Ubuntu -u root passwd $(id -un)"
quietly sudo apt-get update || say "Going on without the package sources that failed."
# Ubuntu 24.04 and older have fish 3, where the Enter key of this setup types over words.
dpkg --compare-versions "$(apt-cache policy fish | awk '/Candidate:/ { print $2 }')" ge 4 ||
  quietly sudo add-apt-repository -y ppa:fish-shell/release-4
quietly sudo env DEBIAN_FRONTEND=noninteractive apt-get install -y -o DPkg::Lock::Timeout=300 \
  build-essential curl fish git jq libicu-dev unzip wl-clipboard
sudo chsh -s /usr/bin/fish "$(id -un)"

step "The repo, in Ubuntu and on Windows"
place "$dots"
# The layout and its mods are clones of what Herdr ships, and need the version they were last taken from.
needed=$(jq -r '.cloned_from.version // empty' "$dots"/herdr-app/{layouts/Ranch,mods/*/mod}.json | sort -V | tail -n 1)
version=$(timeout 30 "$exe" --version 2> /dev/null < /dev/null | tr -d '\r' | awk '{ print $2 }') || true
[ -z "$version" ] || dpkg --compare-versions "$version" ge "$needed" ||
  fail "Herdr $version is too old for this layout, which needs $needed. Update it in Herdr: Ctrl+comma, Updates."
place "$config"

step "Neovim, node and the shell's tools"
[ -x "$bin/mise" ] || curl -fsSL https://mise.run | sh
"$bin/mise" install --yes
# Herdr looks in this folder before any other, and would open an older Neovim that is here.
aside "$bin/nvim"
export PATH="$HOME/.local/share/mise/shims:$bin:$PATH"

step "Neovim's plugins, a few minutes"
lock=$dots/nvim/lazy-lock.json plugins=$HOME/.local/share/nvim/lazy
# The mark says that a run was cut off in here, so what changed in the lock is no edit of yours.
if [ -n "$(git -C "$dots" config bootstrap.plugins)" ] || git -C "$dots" diff --quiet -- "$lock"; then
  git -C "$dots" config bootstrap.plugins begun
  git -C "$dots" restore "$lock"
  # Neovim would fetch its plugin manager itself, and wait for a key where that fails.
  if [ ! -e "$plugins/lazy.nvim" ]; then
    rm -rf "$plugins/lazy.nvim.new"
    quietly git clone --filter=blob:none --branch=stable https://github.com/folke/lazy.nvim.git "$plugins/lazy.nvim.new"
    mv "$plugins/lazy.nvim.new" "$plugins/lazy.nvim"
  fi
  # The first start installs the newest of each plugin and writes them down, so the repo's own list is put back after it.
  quietly nvim --headless +qa
  git -C "$dots" restore "$lock"
  quietly nvim --headless '+Lazy! restore' +qa
  missing=$(git -C "$dots" show HEAD:nvim/lazy-lock.json | jq -r 'to_entries[] | "\(.key) \(.value.commit)"' |
    while read -r name commit; do [ "$(git -C "$plugins/$name" rev-parse HEAD 2> /dev/null)" = "$commit" ] || printf ' %s' "$name"; done)
  [ -z "$missing" ] || fail "Not every plugin came:$missing. Run this again."
  # What was being built or installed as a run was cut off left a lock, and is refused for as long as that is there.
  rm -rf "$HOME/.cache/tree-sitter/lock" "$HOME"/.local/share/nvim/mason/staging/*.lock
  # Language servers, parsers and the preview's build are background work: wait until 5 seconds pass without any.
  quietly nvim --headless '+Lazy! load mason.nvim nvim-treesitter nvim-lspconfig' \
    "+lua require('mason-registry').refresh(function() require('mason-lspconfig.features.ensure_installed')() end)" \
    '+Lazy! build markdown-preview.nvim' \
    '+lua local busy = vim.uv.now(); if not vim.wait(600000, function() if #vim.api.nvim_get_proc_children(vim.fn.getpid()) > 0 then busy = vim.uv.now() end; return vim.uv.now() - busy > 5000 end, 100) then vim.cmd.cquit() end' \
    +qa || fail "The language servers and parsers are not all there. Run this again for the rest."
  git -C "$dots" config --unset bootstrap.plugins
else
  say "nvim/lazy-lock.json has changes of yours, so the plugins stay as they are."
fi

step "Claude Code"
[ -x "$bin/claude" ] || curl -fsSL https://claude.ai/install.sh | bash
claude=$HOME/.claude
mkdir -p "$claude/themes"
# The status line feeds the context and the limits that Herdr's sidebar shows.
link "$dots/claude-code/statusline.sh" "$claude/statusline.sh"
link "$dots/claude-code/rose-pine.json" "$claude/themes/rose-pine.json"
change "$claude/settings.json" '{}' --arg run "bash \"$claude/statusline.sh\"" \
  '.theme = "custom:rose-pine" | .statusLine = {type: "command", command: $run}'
say "The status line and the theme are in place."

step "Herdr"
[ -x "$bin/herdr-core" ] || curl -fsSL https://releases.herdr.dev/core/install.sh | sh
# Herdr puts no command of its own in Ubuntu, and two of the mods ask it what the window shows.
printf -v shim '#!/bin/bash\n# Herdr on Windows, for what runs in Ubuntu: written by bootstrap-wsl.sh.\nexec %q "$@"' "$exe"
if ! cmp -s "$bin/herdr-app" <<< "$shim"; then aside "$bin/herdr-app"; printf '%s\n' "$shim" > "$bin/herdr-app"; fi
chmod 755 "$bin/herdr-app"
# The font of settings.json, in the folder where Herdr looks for fonts of its own.
faces=(IoskeleyMonoTermNerdFont-{Regular,Bold,Italic,BoldItalic}.ttf)
if ! (cd "$config/herdr-app/fonts" && ls "${faces[@]}") > /dev/null 2>&1; then
  say "The font, 172 MB:"
  zip=$(mktemp)
  curl -fL --progress-bar -o "$zip" "$font"
  echo "$font_sum  $zip" | sha256sum -c --quiet
  mkdir -p "$config/herdr-app/fonts"
  unzip -o -q -j "$zip" "${faces[@]/#/Normal/}" -d "$config/herdr-app/fonts"
  rm -f "$zip"
fi
# cmd-e and cmd-g of the Mac. Herdr takes keys.json in place of its own shortcuts, not beside them, so where there is none
# yet, before Herdr's first start, the file begins as the one this version ships.
keys=$config/herdr-app/keys.json shipped=
[ -s "$keys" ] || shipped=$(curl -fsSL "https://raw.githubusercontent.com/herdrdev/herdr-app/v$version/defaults/keys.json") || true
if [ -s "$keys" ] || [ -n "$shipped" ]; then
  change "$keys" "$shipped" '.global = ({"alt-e": "tabs-nvim.files", "alt-g": "tabs-nvim.changes"} + .global)'
  say "Shortcuts: $(jq -r '[.global | to_entries[] | select(.value | tostring | startswith("tabs-nvim.")) | "\(.key) is \(.value)"] | join(", ")' "$keys")."
else
  say "Shortcuts: not yet. Open Herdr once, then run this again for alt-e (Files) and alt-g (Changes)."
fi

# The first time through, the layout is chosen too: a Herdr that is open shows it at once and remembers it. And its core,
# which runs on when the window is closed, gives what it starts the shell and the path it was started with itself, so it
# takes the new ones here. What runs in it stays.
step=end
if [ -n "$(git -C "$config" config bootstrap.done)" ]; then
  printf '\nDone.\n'
  exit
fi
next="Close Herdr and open it again."
timeout 30 "$bin/herdr-app" 'do' layout.switch --name Ranch > /dev/null 2>&1 < /dev/null ||
  next="Open Herdr, press Ctrl+comma, choose Look, then Ranch."
if pgrep -u "$(id -u)" -x herdr-core > /dev/null; then
  unset "${!HC_@}"
  SHELL=/usr/bin/fish fish -lc 'herdr-core server restart --fresh' > /dev/null ||
    next="In PowerShell: wsl --shutdown. $next"
fi
git -C "$config" config bootstrap.done yes
printf '\nDone. %s Ctrl+Shift+N then makes a space in Ubuntu.\n' "$next"
