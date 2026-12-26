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
  An error that comes up as a file is read, a plugin's own say, is told and leaves the file open, as with `:edit`.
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

## A tree somebody else wrote

The property this config is hardened for: opening, reading and saving a file in a tree somebody else wrote runs no code of that tree.
It does not hold everywhere yet: seven ways in are found and still open, and [Found since, and not closed](#found-since-and-not-closed) names them.
The [Ranch spec](../herdr-app/docs/ranch/SPEC.md#a-tree-somebody-else-wrote) has the whole of it, and its decisions log what was seen.

It is meant for a file opened by a Cmd-click on its path and for one opened by hand, in a tab's Neovim and in any other Neovim on this config.

- Opening is `nvim <file>`, `:edit` and the `herdr` module's `open`, with all the config does by itself then: the working folder moved, the status line, the tab line and the title drawn, the linter and the language servers started, and git asked about the file.
- Reading is looking at the file and moving in it.
- Saving is `:write`, with the formatters the config runs at a save.

Who wrote the tree controls all that a `git clone` delivers: the content of every file, every name of a file, a folder and a branch, which branch is the default one, and a bare repo set out as plain files inside the tree.
Code of the tree is a program or a script the tree holds, run; a file of the tree read as Lua, as Vim script, as JavaScript or as a shared library; and an expression in a name the tree chose, evaluated.

Outside the property is what the owner does by an act of their own, as running the tree's build, pressing a key that starts a shell or lazygit there, or answering yes to a trust prompt.
So are the plugin supply chain and what a clone cannot deliver.

### Every tree alike

Every tree is treated alike: a clone a minute old, the owner's own repos, and this repo.
No folder is trusted, nothing asks, and no setting lets a tree's own tools in.
So a repo's own markdownlint rules never apply and its own prettier never runs: Markdown everywhere is linted and formatted by `.markdownlint-cli2.yaml` of this folder alone.
Neovim reads a modeline in no file, the owner's own among them, and lazy.nvim a `.lazy.lua` in no folder.

### What each fix does

| Way in | The fix | In |
| --- | --- | --- |
| A `require` no plugin answers, looked for in the working folder | Every entry that is no absolute path is dropped from `package.path` and from `package.cpath`, as the first thing `init.lua` does | `lua/harden.lua` |
| A file's modeline | `modeline` is off, before any plugin is loaded | `lua/harden.lua` |
| A `.lazy.lua` of the working folder, which lazy.nvim reads as a spec | `local_spec = false` | `lua/config/lazy.lua` |
| A lint of Markdown, as `markdownlint-cli2` runs the code a config file of its working folder holds or names | A shell goes to the config folder and becomes the linter there, with the text over stdin and `--no-globs` | `lua/plugins/markdown.lua` |
| A save of Markdown, by markdownlint | The formatter runs `--format` over stdin, in the config folder, and `markdown-toc`, a program of node as it is, runs there too | `lua/plugins/markdown.lua` |
| A save of Markdown, by a `prettier` the tree holds | `prettier` is out of the formatters of Markdown and of `markdown.mdx` | `lua/plugins/markdown.lua` |
| The root's name in the status line, where a `%{}` in it was evaluated | The name stays, in its place, with each `%` escaped | `lua/plugins/harden.lua` |
| The folders bufferline puts before a name that two buffers share, where a `%{}` in one was evaluated | bufferline's own prefix stays, with each `%` escaped | `lua/plugins/harden.lua` |
| lua_ls asks whether to trust and load a plugin that the tree's `.luarc.json` names | The request is dismissed each time, in every tree, and is never shown | `lua/plugins/harden.lua` |
| sqlite, which Snacks' picker looks for by a bare name | The system's sqlite is named by its absolute path, on macOS alone | `lua/plugins/harden.lua` |
| git asked about a file, where a bare repo set out in the file's folder ran its `core.fsmonitor` | `safe.bareRepository = explicit`, so git takes a bare repo only where it is named, by `--git-dir` or `GIT_DIR` | `../git/config` |

Up to its release 3.19.2 lua_ls takes either answer to its request for a yes, its No too, and from 3.19.3 the No refuses.
An answer of no item refuses on both, so the request gets that one.

`git/config` is the global config of git while this repo is at `~/.config`, so its line holds for every git there: Neovim's plugins, Herdr's `tabs-nvim`, lazygit and the shell.
A bare repo of the owner's own is worked in by naming it.

### Where a guard cannot hold

Where a guard cannot be set up, or what it stands on is missing, what it guards does not run, and Neovim says so, once, but for what is named after this list.
No fix falls back to the way it replaces.

- `lua/harden.lua` missing or in error: `init.lua` stops with that error, and no plugin is loaded.
- The shared rules missing: Markdown is neither linted nor formatted by markdownlint, and with the whole config folder gone `markdown-toc` does not run either.
- No `markdownlint-cli2` on `PATH`: Markdown is not linted.
- Another component before the root's in lualine's section c: lualine is not set up.
- No function of bufferline's to wrap: buffers that share a name are drawn by the name alone.
- A request of lua_ls as a warning, in words this config does not know: it is dismissed as well.
- The system's sqlite not loading at its path: no other name is tried.

For `prettier` there is no such state: its fix is a setting of this config, and stands on nothing that a case could take away.
The fix of `.lazy.lua` stands on lazy.nvim's option by its name, `local_spec`, and nothing says so were it renamed: lazy.nvim would then find a `.lazy.lua` again, behind Neovim's own question whether to trust the file.
Two fixes can stop holding with nothing said.
A git that reads another global config, without the key, takes a bare repo of the tree as before; and a buffer whose `modeline` is turned on again, as by `:setlocal modeline`, has its file's modeline read when the file is read in again.
Whether that is closed too is Open question 41 of the [Ranch plan](../herdr-app/docs/ranch/plan.md).

Two states run no code of a tree, and nothing says so either.
Shared rules that are there and cannot be read, by a slip in their YAML say, leave Markdown neither linted nor formatted by markdownlint.
And a root whose name holds a `%#`, a `#` after it and a `%*` at its end leaves the status line empty, as Neovim refuses the line lualine then makes.

### The lockfile rule

A commit that changes `lazy-lock.json` is made only after the lines of "A scratch Neovim" in the [Ranch plan](../herdr-app/docs/ranch/plan.md) pass on the new lock, whoever moved the lock and for whatever reason.
It is a rule, and no hook holds it.

Those lines run `harden.test.lua` with the two other test files; alone it is run from the repo's top, on the terms [Tests](#tests) has:

```sh
nvim --clean --headless -l nvim/tests/harden.test.lua
```

It has a case for each way in of the table above, and for each state the list under it names.
It also holds five names a tree chooses that are escaped by the plugin or the module that draws them: the branch's name, a file's name and a heading of a Markdown file in the status line, a file's name in the tab line, and a file's name in the title.
So a release of a plugin that drops its escape, or moves what a fix stands on, turns a case red before its lock is committed, but for the name of `local_spec`, which no case holds.
The lock pins no program of Mason's, and some fixes stand on those: an update there of lua_ls, `markdownlint-cli2` or `markdown-toc` is held by no rule, and shows in this file once it is run again.

### Windows and WSL

The hardening is proven on the owner's Mac alone, and nothing of it is proven on Windows or in WSL.
There the sqlite path is not set, what counts as an absolute entry of `package.path` is not looked at, and whether `git/config` is git's global config is not shown.

### Known and not closed

Seven things are logged as known, and none of them is closed; they are in the words of the [Ranch spec](../herdr-app/docs/ranch/SPEC.md#known-and-not-closed), whose assumptions and decisions log they name:

1. An archive with a real `.git/config`: a tree unpacked from an archive can hold what a clone cannot deliver, and git runs what such a config names.
2. `.editorconfig`: Neovim reads a tree's own and sets a buffer's options by it.
3. The schema fetch of jsonls and of taplo: a file can name a schema, and the server fetches it from the address named.
4. The mise shim: `nvim`, `node` and `npm` are mise shims on this Mac, and a tool started in a tree through one has mise look for a config there.
   The pinned folder is meant to take the linter and the formatter of Markdown out of it (assumption 25), and no other tool is looked at.
   From the review of Checkpoint J, 2026-12-23, `markdown-toc` is pinned with them, so each tool of Markdown that node runs is out of it; no tool of another file type is looked at.
5. The picker input's status column, as the grill has it.
6. A tag jump and `gf`: a key that opens another file by a name the tree chose.
7. The `$NAME` finding of 2026-12-17: a folder whose name holds a `$NAME` chooses part of a toast's words, and a file in it cannot be opened (decisions log, 2026-12-17).

### Found since, and not closed

Seven ways in were found as the rest was built, each older than the hardening, and none is closed: each is open in this config today, and is closed only at the owner's word.

- jsonls, found 2026-12-23: a JSON file opened in a tree that holds a `vscode-json-language-server` under `node_modules/.bin` starts that program, as it is taken before the one on `PATH`.
- The python3 provider, found 2026-12-23: at the first Python file of a session Neovim looks for that provider by a `python3` started in the working folder, which imports before it drops that folder from its path, so a `types.py` of the tree is run, or a file named for any other module that import loads, 18 names in all with the Python 3.9.6 of this Mac.
- A worker thread, found 2026-12-23: it starts with Lua's own `./?.lua` and `./?.so`, whatever `lua/harden.lua` dropped, and blink.cmp asks for `blink_cmp_fuzzy` in one once a completion is accepted, so a file of that name in the working folder is run.
- lua_ls, found 2026-12-24: a tree's `.luarc.json` that sets `workspace.checkThirdParty` to anything but `false` or `Disable`, and names a folder of the tree in `workspace.userThirdParty`, has the server run the `config.lua` of each folder in it, once a Lua file of the tree is opened, and nothing is asked.
- A file's type, found 2026-12-25: Neovim's rule for a path with `/etc/modutils/` in it expands the path, which runs a command between backticks.
  render-markdown.nvim asks for the type of a code fence by the fence's language, so a Markdown file of any name whose fence is so named runs a script of the tree once it is opened.
  Snacks' pickers ask for the type of each file they list, so a list with a file so named runs it too, and so does opening that file.
- A folder named as a command between backticks, found 2026-12-25: a Rust, Ruby, eRuby, Haml or Astro file opened below it has Neovim's own script for that type look for a file from there up, which runs the command.
- The same folder and a Cucumber file, found 2026-12-25: `]d` and `[d`, which Neovim's script for that type takes for itself, run the command.

The first three are Open question 33 of the [Ranch plan](../herdr-app/docs/ranch/plan.md), the fourth is its Open question 37, and the last three are its Open question 43.
Question 33 has a gap of `harden.test.lua` too, which is no way in today: its case that no linter and no formatter is a program of the tree looks under `node_modules/.bin` alone, and conform and nvim-lint take some tools from `vendor/bin` and `bin` of a tree as well, none of them a tool this config lists.
