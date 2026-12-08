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

### What Herdr calls

The calls are made for `nvim --server <socket> --remote-expr`, so Herdr types no key into Neovim.

- `require("herdr").go(view, dir)` moves the working directory to `dir`, then shows `view`, `"files"` or `"changes"`, with the keyboard in it.
  Files gives an open explorer the keyboard, and shows the current file in the tree.
  Changes is opened fresh at each call, so it never shows an older state.
  Outside a repo it gives the notice "Not a git repository" and opens nothing.
- `require("herdr").open(path, line, col, dir)` moves the working directory to `dir`, then opens the file at that line and column, in a window that holds a file, never in a view's.
  Each is counted from 1, and the column in bytes, as Neovim counts its own.
  With no line the file opens at its top.
  An open git status picker closes, and an open explorer stays: with the explorer alone left, the file gets a window beside it.
  What is no file there fails and opens nothing: a folder or a missing file.
  A path from `dir` is made whole before it is read, so no name is one Neovim would run, as it runs a name that begins `term://`.

Both answer with the view Neovim then shows: `files`, `changes`, or nothing for none.
Both end Insert mode, as a file picked in a picker does.
A link to a folder, or a `/` after it, is that folder, so nothing moves when Neovim is there already.
A folder whose name holds a `$NAME` that is set cannot be gone to: Neovim's own `:cd` reads the variable there.

### The title

The module turns `title` on and keeps `titlestring` to a view and a name: `Files · init.lua`, `Changes · init.lua` or `nvim · dotfiles`.
The view is `Changes` while the git status picker is open, `Files` while the explorer is open and that picker is not, and `nvim` otherwise.
The name is the current file's, or the working directory's last part when no file is current.
The title follows a view opened or closed by hand too, so Herdr can read the view from it.
A control character of a name is in it as Neovim prints one, `^[` for an escape, so none reaches the terminal.
Should Snacks no longer answer as it did, after an update say, the title is Neovim's own from then on, and the module says so once.

### Tests

From the repo's top:

```sh
nvim --clean --headless -l nvim/tests/view.test.lua
nvim --clean --headless -l nvim/tests/herdr.test.lua
```

Each prints its cases by name, and ends with 1 when one fails.
The first holds the pure rules of `lua/herdr/view.lua`, with no config and no plugin.
The second starts this config's Neovim with no screen, in a scratch repo under `/tmp` that it makes and removes, and asks it through a socket.
That Neovim reads the plugins of whoever runs the test, so the plugins must be installed, and keeps its state and its cache in the scratch folder.
The repo's own checks run both on scratch data, with the plugins as `lazy-lock.json` pins them, by the lines of "A scratch Neovim" in the [Ranch plan](../herdr-app/docs/ranch/plan.md).
