# 💤 LazyVim

A starter template for [LazyVim](https://github.com/LazyVim/LazyVim).
Refer to the [documentation](https://lazyvim.github.io/installation) to get started.

## The `herdr` module

This module, `lua/herdr/`, is how the `Ranch` layout of [Herdr](../herdr-app/docs/ranch/SPEC.md) asks a Neovim for its two views, by that spec.
`lua/config/autocmds.lua` starts it with one line, `require("herdr").setup()`.
It adds no plugin and holds no key: both views are LazyVim's own.

### The two views

- Files is the Snacks explorer, what `<leader>E` opens: the tree of the working directory.
- Changes is the git status picker, what `<leader>gs` opens: the changed files, with the picked file's diff beside the list.

### Herdr's two keys

Herdr's `keys.json` is not in this repo, so another Mac gets the two keys by hand, in `global` of `~/.config/herdr-app/keys.json`:

```json
"cmd-e": "tabs-nvim.files",
"cmd-g": "tabs-nvim.changes"
```

`cmd-e` is a press of Files and `cmd-g` a press of Changes, each as a click on the button of that name in the tab bar: it shows the view, and pressed in that view it puts Neovim away.
Herdr takes both keys, so Neovim gets neither.
In a layout that holds no `tabs-nvim`, each gives Herdr's toast that the command failed.
An edit makes the whole of `keys.json` that Mac's own: Herdr adds a later release's new default shortcuts to an untouched file only, so from then on they are added by hand.

### What Herdr calls

The calls are made for `nvim --server <socket> --remote-expr`, so Herdr types no key into Neovim.

- `require("herdr").go(view, dir)` moves the working directory to `dir`, then shows `view`, `"files"` or `"changes"`, with the keyboard in it.
  Files gives an open explorer the keyboard, and shows the current file in the tree.
  Changes is opened fresh at each call, so it never shows an older state.
  Outside a repo it gives the notice "Not a git repository" and opens nothing.
- `require("herdr").open(path, line, col, dir)` moves the working directory to `dir`, then opens the file at that line and column, in a window that holds a file, never in a view's.
  Each is counted from 1, and the column in bytes, as Neovim counts its own.
  With no line the file opens at its top.
  An open git status picker closes, and an open explorer stays.
  Where no window holds a file, the file gets a window of its own, beside the explorer when that is open, and takes none that holds something else: a view, a help page, a terminal, or the split Noice shows an error of many lines in.
  The dashboard is the place of a file, as Snacks marks it, and the file takes its window.
  What is no file there fails and opens nothing: a folder or a missing file.
  An error that comes up as a file is read, at a line taken for a modeline say, is told and leaves the file open, as with `:edit`.
  A file whose swap file an ended Neovim left, with unsaved work in it, opens all the same: Neovim shows its own words on the swap file, which is kept for `:recover`.
  A path from `dir` is made whole before it is read, so no name is one Neovim would run, as it runs a name that begins `term://`.

Both answer with the view Neovim then shows: `files`, `changes`, or nothing for none.
Both end Insert mode and Replace mode, as a file picked in a picker does, and Visual, Select and Operator-pending mode too, so no selection stretches and no operator takes the next key.
Both hide a float that has the keyboard, as lazygit's or `:Lazy`'s, so what they show is seen: a terminal in it runs on, and `<leader>gg` brings lazygit back.
Zen's window keeps the file opened in it.
Both are done in an event of the module's own, so a file opened has its type, and the title follows, even while which-key waits for a key.
A link to a folder, or a `/` after it, is that folder, so nothing moves when Neovim is there already.
A folder whose name holds a `$NAME` that is set cannot be gone to: Neovim's own `:cd` reads the variable there.

### The title

The module turns `title` on and keeps `titlestring` to a view and a name: `Files · init.lua`, `Changes · init.lua` or `nvim · dotfiles`.
The view is `Changes` while the git status picker is open, `Files` while the explorer is open and that picker is not, and `nvim` otherwise.
The name is the current file's, or the working directory's last part when no file is current.
The title follows a view opened or closed by hand too, so Herdr can read the view from it.
A control character of a name is in it as Neovim prints one, `^[` for an escape, so none reaches the terminal.
Should Snacks no longer answer as it did, after an update say, the title is Neovim's own from then on, and the module says so once.

### The explorer's column

The module keeps the explorer's column to its width through a screen made narrow, as a pane is while a second window is tiled beside Herdr's.
Neovim takes columns from a window of fixed width, as Snacks makes the explorer's, once the screen has no room for it, and gives none back when the screen is wide again, and Snacks lays the explorer out in whatever width that window has.
So the module holds the width the column is meant to have: the one its layout names, 40 columns as shipped, or the one last given it by hand while a file's window had more than `winwidth` columns.
When the screen gains columns they go to the column first, until it has that width again, so the files' windows together are no narrower than they were, and those side by side are alike.
A screen that loses columns is left to Neovim, and so is an explorer in a tab page that is not the shown one.
Should Snacks no longer answer as it did, the column is as wide as Neovim leaves it from then on, and the module says so once.

### Tests

From the repo's top:

```sh
nvim --clean --headless -l nvim/tests/view.test.lua
nvim --clean --headless -l nvim/tests/herdr.test.lua
nvim --clean --headless -l nvim/tests/harden.test.lua
```

Each prints its cases by name, and ends with 1 when one fails.
The first holds the pure rules of `lua/herdr/view.lua`, with no config and no plugin.
The second starts this config's Neovim with no screen, in a scratch repo under `/tmp` that it makes and removes, and asks it through a socket.
The third holds the hardening: it starts this config's Neovim in a scratch tree as somebody else might have written it, and fails when code of that tree runs.
The second and the third share their harness, `tests/scratch.lua`, which is no test and is loaded by its path.
That Neovim reads the plugins of whoever runs the test, so the plugins must be installed, and keeps its state and its cache in the scratch folder.
It asks no remote about those plugins: the harness writes into that state that lazy.nvim has just looked for updates.
It fetches no registry for mason either: the harness writes into that cache that mason has just looked at the registry of whoever runs the test, and a case fails where that one's cache notes no such look.
The repo's own checks run all three on scratch data, with the plugins as `lazy-lock.json` pins them, by the lines of "A scratch Neovim" in the [Ranch plan](../herdr-app/docs/ranch/plan.md).
