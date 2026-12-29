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

On Windows, with [Herdr](https://herdr.dev) and WSL in place, run this in Ubuntu instead:

```bash
bash -c "$(curl -fsSL https://raw.githubusercontent.com/cmjoseph07/dotfiles/main/bootstrap-wsl.sh)"
```

It clones the repo by itself, installs all the setup needs, and keeps what was there before in `.config.before-bootstrap`.
The same line again is the update, for all but the versions of the tools: `mise upgrade` moves those, as on the Mac.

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
- `claude-code/` - Claude Code's status line, which feeds Herdr's sidebar the context and the limits, and its theme; `bootstrap-wsl.sh` links both into `~/.claude`, and on the Mac the files there are copies, which the tests hold equal
- `fish/` - shell config, see [fish/README.md](fish/README.md)
- `git/` - identity, behavior defaults, and global ignore, at git's XDG default paths so no absolute paths are needed
- `herdr-app/` - Herdr desktop app: only the personal `Ranch` layout and the picture of its tile in Settings, its two cloned sidebar mods, `tabs-nvim` (a clone of the tab bar that keeps one Neovim a tab), the `changes-review` mod (a repo's changes as one page beside the terminal: read, comment to the tab's agent, stage, commit, discard), the `usage` mod (the Claude Code limits, read out in the sidebar), `upstream/` (the shipped files the clones last took, and the drift test that compares them), `e2e/` (the pointer and key driver for checks against the live window, its test, and the test that holds every color of the look to one table), `themes/rose-pine.json` (the look), `settings.json`, and `docs/` are tracked; shipped layouts, mods, type files, and app state are rewritten by the app
  - The clones do not follow Herdr updates; the [card sidebar spec](herdr-app/docs/card-sidebar/SPEC.md) covers the design and the [clone upkeep spec](herdr-app/docs/clone-upkeep/SPEC.md) how to take a newer release into them
  - The [Ranch spec](herdr-app/docs/ranch/SPEC.md) is the spec of the layout and its setup: the two-line cards, the worktree groups, the usage readout and the driver's commands
  - The look is [Rosé Pine](https://rosepinetheme.com), one for everything: its colors are written in the theme and the tile's picture here, in `nvim/lua/plugins/theme.lua` and in `lazygit/`, and what else runs in a terminal names the terminal's own; the fifth file is Claude Code's, `claude-code/rose-pine.json`
  - What is discarded on the Changes page is first written to `~/.cache/herdr-ranch-discarded/`, and stays there until you clear it: nothing else does
  - On Windows, where `bootstrap-wsl.sh` sees to all of this:
    - The repo is there twice: at `%USERPROFILE%\.config`, as Herdr reads its folder on Windows, and at `~/.config` in Ubuntu, for the shell, Neovim and Claude Code
    - The `wsl` key of `settings.json` opens Herdr's new terminals in WSL's Ubuntu, from herdr-app v0.1.19, the first release that reads it; the distribution must be named `Ubuntu`, with no version after it
    - The font of `settings.json`, the IoskeleyMonoTerm Nerd Font, is in `herdr-app/fonts/`, where Herdr looks for fonts of its own
    - A mod's programs run in Ubuntu too: Files and IDE need Neovim and `nvim/` there, Changes needs `git`, and the usage readout `~/.claude/statusline.sh`
    - `alt-e` is Files and `alt-g` is Changes, as `cmd-e` and `cmd-g` are on the Mac
- `lazygit/` - lazygit's colors in a shell, and its graph of commits in signs that Herdr's terminals have; the lazygit in Neovim gets its colors from `nvim/`
- `mise/` - global tool versions (node lts, neovim stable, and on Linux the shell's tools, which Homebrew holds on the Mac); mise provisions these, so `bootstrap.fish` does not list them as system packages
- `nvim/` - LazyVim config, with the `herdr` module, which Herdr's `Ranch` layout asks for Files, for IDE and for a file at a line, see [nvim/README.md](nvim/README.md); `lazy-lock.json` pins plugin versions so a fresh clone reproduces the same setup
- `bootstrap.fish` - new machine setup
- `bootstrap-wsl.sh` - setup and update of a Windows PC, run in WSL's Ubuntu
