# 🚀 cmjoseph07 dotfiles

> [!NOTE]
> An attempt to keep things elegant, simple and OS-agnostic.

## 📦 Setup

This repo is the `~/.config` directory itself.
On a fresh machine, install fish and git, clone, then run the bootstrap script.

```bash
git clone https://github.com/cmjoseph07/dotfiles.git ~/.config
fish ~/.config/bootstrap.fish
```

The bootstrap is idempotent: it installs fisher and its plugins, provisions mise tools, and prints an install command for anything still missing.
Everything in the configs is existence-guarded, so a machine without some tool skips it instead of erroring.
Windows is covered via WSL2.

A Windows PC that has Herdr, and Neovim in WSL's Ubuntu, can take two things alone from this repo, the LazyVim config and Herdr's `Ranch` layout, by one line in Ubuntu:

```bash
bash -c "$(curl -fsSL https://raw.githubusercontent.com/cmjoseph07/dotfiles/main/bootstrap-wsl.sh)"
```

The same line again updates both, and keeps what was changed there.
It writes in these places:

- `~/dotfiles`, the clone of this repo
- `~/.config/nvim`, which becomes a link to the clone's `nvim/`, and Neovim's own folders, for the plugins and their tools
- Herdr's folder on Windows, `%USERPROFILE%\.config\herdr-app`: the layout `Ranch` with its mods, theme, font and shortcuts
- `~/.local/bin/herdr-app`, by which two of the mods ask Herdr something
- `socket` in `~/.config/herdr-core/config.toml`, where Herdr's terminals run in Ubuntu, by which Herdr opens right after a restart of Windows
- Links in `~/.local/state/herdr-core/default`, where that `socket` is the one written here: to a core that still runs at its old place while the line is pasted and to what holds its terminals, so that nothing in them ends; a core there that has no terminal yet is started anew

And in these, where it is needed and you say yes:

- Ubuntu's packages, for the programs that LazyVim runs
- `/opt/nvim-lazyvim`, with a link to it in `/usr/local/bin`, for a Neovim that is new enough
- Herdr's setting of where its terminals run, with `herdr-core` in `~/.local/bin`
- `statusLine` in the settings of Claude Code in Ubuntu, which is where Herdr's Usage has its numbers from
- Two hooks in the same settings, by which its sessions are there again after a restart

What you have in one of these places stays, or is kept beside what comes, as `.before-lazyvim`, `.before-ranch` or `.yours`.
The shell, git and every other config stay as they are.

## 🐚 Shell

- [Fish](https://github.com/fish-shell/fish-shell) - The friendly interactive shell
  - [Fisher](https://github.com/jorgebucaran/fisher) - Plugin manager for fish
  - [Pure](https://github.com/pure-fish/pure) - Pretty, minimal and fast fish prompt, ported from zsh.

## 💻 Terminal

- [Herdr](https://herdr.dev) - Desktop app for terminals and coding agents, which keep running when its window is closed

## 🛠️ Tools

- [Atuin](https://github.com/atuinsh/atuin) - Shell history with sync, stats and context-aware search
- [Bat](https://github.com/sharkdp/bat) - Cat clone with syntax highlighting and Git integration
- [Eza](https://github.com/eza-community/eza) - Modern replacement for 'ls'
- [Fastfetch](https://github.com/fastfetch-cli/fastfetch) - Fast system information tool
- [Fd](https://github.com/sharkdp/fd) - Simple, fast and user-friendly alternative to 'find'
- [Fzf](https://github.com/junegunn/fzf) - Command-line fuzzy finder
- [Mise](https://github.com/jdx/mise) - dev tools, env vars, task runner
- [Neovim](https://github.com/neovim/neovim) - hyperextensible Vim-based text editor, and the default `$EDITOR`
- [Ripgrep](https://github.com/BurntSushi/ripgrep) - Recursively search directories for a regex pattern
- [Zoxide](https://github.com/ajeetdsouza/zoxide) - Smarter cd command inspired by z and autojump

## 🧭 Layout

- `atuin/` - shell history settings: compact inline UI, background daemon (autostarts on demand); the history db and sync key stay in `~/.local/share/atuin`
- `fish/` - shell config, see [fish/README.md](fish/README.md)
- `git/` - identity, behavior defaults, and global ignore, at git's XDG default paths so no absolute paths are needed
- `herdr-app/` - Herdr desktop app: only the personal `Ranch` layout and the picture of its tile in Settings, its two cloned sidebar mods, `tabs-nvim` (a clone of the tab bar that keeps one Neovim a tab), the `changes-review` mod (a repo's changes as one page beside the terminal: read, comment to the tab's agent, stage, commit, discard), `mods/usage/` (the status line that writes the context and the limits of Claude Code down on a Windows PC, for the agents list to read), `resume/` (the hook by which the sessions of Claude Code are there again after a restart), `upstream/` (the shipped files the clones last took, and the drift test that compares them), `e2e/` (the pointer and key driver for checks against the live window, its test, and the test that holds every color of the look to one table), `themes/rose-pine.json` (the look), `settings.json`, and `docs/` are tracked; shipped layouts, mods, type files, and app state are rewritten by the app
  - The clones do not follow Herdr updates; the [card sidebar spec](herdr-app/docs/card-sidebar/SPEC.md) covers the design and the [clone upkeep spec](herdr-app/docs/clone-upkeep/SPEC.md) how to take a newer release into them
  - The [Ranch spec](herdr-app/docs/ranch/SPEC.md) is the spec of the layout and its setup: the two-line cards, the worktree groups, the usage readout and the driver's commands
  - The look is [Rosé Pine](https://rosepinetheme.com), one for everything: its colors are written in the theme and the tile's picture here, in `nvim/lua/plugins/theme.lua` and in `lazygit/`, and what else runs in a terminal names the terminal's own; the fifth file, Claude Code's `~/.claude/themes/rose-pine.json`, is not in this repo, as `~/.claude/statusline.sh` is not
  - After a restart of the computer Herdr has its terminals again, each in its folder, and starts a program in one again only if the program has told it how, which Claude Code does not do by itself: `resume/claude.py` tells it, as a hook of Claude Code, and the session goes on where it was, but for an answer that was cut off
    - On a Mac it is added to `~/.claude/settings.json` by hand, under `hooks`, for `SessionStart` and for `UserPromptSubmit` alike: `{ "hooks": [{ "type": "command", "command": "[ ! -e ~/.config/herdr-app/resume/claude.py ] || exec python3 -I ~/.config/herdr-app/resume/claude.py", "async": true }] }`
    - By `async` no prompt waits for it, and by the test in front of it nothing is said once that file is gone
  - What is discarded on the Changes page is first written to `~/.cache/herdr-ranch-discarded/`, and stays there until you clear it: nothing else does
  - On Windows, `bootstrap-wsl.sh` puts the layout, its mods, the look and the font into `%USERPROFILE%\.config\herdr-app`, and `nvim/` into Ubuntu:
    - `Alt+E` is Files there, and `Alt+G` Changes
    - The `wsl` key of `settings.json` opens Herdr's new terminals in that Ubuntu, from herdr-app v0.1.19, the first release that reads it
    - The settings and the two shortcuts are written the first time alone, so what is chosen there later stays, and the files from before are beside them as `settings.json.before-ranch` and `keys.json.before-ranch`; as in any edited `keys.json`, a later release's new default shortcuts are added by hand
    - A mod or a layout edited there stays edited, together with what an update brings for the same file; where both changed the same lines the repo's file counts, and the PC's is beside it with `.yours` after its name
    - Usage, under the agents list, has its numbers from the status line of Claude Code in Ubuntu: `mods/usage/statusline.py` is put there, before one that is there already, which goes on as it was, and the settings from before are beside them as `settings.json.before-ranch`
    - The sessions of Claude Code in Ubuntu are there again after a restart too, by the same hook, which is asked for as the status line is
    - Herdr's core has its socket in `~/.local/state/herdr-core/default` there, by the line `socket` in `~/.config/herdr-core/config.toml`: the place that it takes by itself is not there yet while Windows is busy after a restart, and Herdr said "Permission denied" and offered to go on without WSL; the core moves there with the next restart after the line was pasted
    - Each program that a mod runs there begins some tenths of a second late, so a press of Files, IDE or Changes runs as few as it can
    - It is in use on such a PC since 2026-12-30, and a change to it is tried on stand-ins for one
- `lazygit/` - lazygit's colors in a shell, and its graph of commits in signs that Herdr's terminals have; the lazygit in Neovim gets its colors from `nvim/`
- `mise/` - global tool versions (node lts, neovim stable); mise provisions these, so `bootstrap.fish` does not list them as system packages
- `nvim/` - LazyVim config, with the `herdr` module, which Herdr's `Ranch` layout asks for Files, for IDE and for a file at a line, see [nvim/README.md](nvim/README.md); `lazy-lock.json` pins plugin versions so a fresh clone reproduces the same setup
- `bootstrap.fish` - new machine setup
- `bootstrap-wsl.sh` - the LazyVim config and the `Ranch` layout for a Windows PC, and their update; Setup names each place it writes in
