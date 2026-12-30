# 💤 LazyVim

A starter template for [LazyVim](https://github.com/LazyVim/LazyVim).
Refer to the [documentation](https://lazyvim.github.io/installation) to get started.

## The `herdr` module

This module, `lua/herdr/`, is how the `Ranch` layout of [Herdr](../herdr-app/docs/ranch/SPEC.md) asks a Neovim for Files and for IDE, by that spec.
`lua/config/autocmds.lua` starts it with one line, `require("herdr").setup()`.
It adds no plugin, and holds one key in the Files view alone: `Ctrl-E`.

### Files and IDE

Files is a Snacks picker over the whole of Neovim's screen, in one of two shapes, each of which says the key to the other in its title:

- The tree: the folders and files of the working directory, with the keyboard in it in Normal mode.
  Enter opens and closes a folder, and `/` goes to typing, which leaves the files it names, each in its folder.
- The list: every file of the folder, with the keyboard where one types.

`Ctrl-E` goes from one to the other: the list has what was typed in the tree, and the tree stands at the file the list stood at.
Files opens as a tree in a new Neovim, and after that in the shape it was last gone to there.
The tree opens at the current file, or at its top where it does not list that file, as with a hidden one.
The file it stands at is shown with its lines numbered: beside the names on a screen of 120 columns or more, and under them on a narrower one.
Enter on a file opens it alone, with Files gone.

IDE is no view: it is Neovim with Files closed, on the files as they were left, or on the dashboard where none is open.

The changes of a repo are no view of this Neovim: Herdr shows them as a page of its own.
`<leader>gs` is as LazyVim has it, and the git status picker it opens is to the module what any other picker is.

### Herdr's two keys

Herdr's `keys.json` is not in this repo, so another Mac gets the two keys by hand, in `global` of `~/.config/herdr-app/keys.json`:

```json
"cmd-e": "tabs-nvim.files",
"cmd-g": "tabs-nvim.changes"
```

Each is a click on the button of that name in the tab bar.
`cmd-e` is a press of Files: it shows the view, and pressed in that view it puts Neovim away.
`cmd-g` is a press of Changes, which asks nothing of this module: it shows Herdr's page of the repo's changes in Neovim's place, and pressed in that page it closes it.
IDE has a button and no key.
Herdr takes both keys, so Neovim gets neither.
In a layout that holds no `tabs-nvim`, each gives Herdr's toast that the command failed.
An edit makes the whole of `keys.json` that Mac's own: Herdr adds a later release's new default shortcuts to an untouched file only, so from then on they are added by hand.
On a Windows PC [`bootstrap-wsl.sh`](../bootstrap-wsl.sh) writes the two, as `alt-e` and `alt-g`.

### What Herdr calls

The calls are made for `nvim --server <socket> --remote-expr`, so Herdr types no key into Neovim.
The first one comes with the start, as `g:herdr_start`, and Neovim makes it by itself once its config is loaded.
One that fails is told in Neovim, as no one waits for its answer.

- `require("herdr").go(view, dir)` moves the working directory to `dir`, then shows `view`, `"files"` or `"ide"`, with the keyboard in it.
  An open Files is given the keyboard and keeps its shape and what is typed: the list is listed anew then, and the tree sees new files by itself.
  An explorer opened by hand in its column goes as the tree comes, as Snacks keeps one explorer in a tab page.
  `"ide"` closes Files and gives the file the keyboard.
  Any other name fails and opens nothing.
- `require("herdr").open(path, line, col, dir)` moves the working directory to `dir`, then opens the file at that line and column, in a window that holds a file, never in a view's.
  Each is counted from 1, and the column in bytes, as Neovim counts its own.
  With no line the file opens at its top.
  Files closes, and so does a picker opened by hand, as it loses the keyboard; an explorer in its column stays.
  Where no window holds a file, the file gets a window of its own, beside the explorer when that is open, and takes none that holds something else: a view, a help page, a terminal, or the split Noice shows an error of many lines in.
  The dashboard is the place of a file, as Snacks marks it, and the file takes its window.
  What is no file there fails and opens nothing: a folder or a missing file.
  An error that comes up as a file is read, a plugin's own say, is told and leaves the file open, as with `:edit`.
  A file whose swap file an ended Neovim left, with unsaved work in it, opens all the same: Neovim shows its own words on the swap file, which is kept for `:recover`.
  A path from `dir` is made whole before it is read, so no name is one Neovim would run, as it runs a name that begins `term://`.

Both answer with the view Neovim then shows: `files`, or nothing for none.
Both end Insert mode and Replace mode, as a file picked in a picker does, and Visual, Select and Operator-pending mode too, so no selection stretches and no operator takes the next key.
Both hide a float that has the keyboard, as lazygit's or `:Lazy`'s, so what they show is seen: a terminal in it runs on, and `<leader>gg` brings lazygit back.
Zen's window keeps the file opened in it.
Both are done in an event of the module's own, so a file opened has its type, and the title follows, even while which-key waits for a key.
A link to a folder, or a `/` after it, is that folder, so nothing moves when Neovim is there already.
A folder whose name holds a `$NAME` that is set cannot be gone to: Neovim's own `:cd` reads the variable there.

### The title

The module turns `title` on and keeps `titlestring` to a word and a name: `Files · init.lua` or `nvim · dotfiles`.
The word is `Files` while the Files view is open, and `nvim` otherwise, with an explorer in its column or a git status picker open too.
The name is the current file's, or the working directory's last part when no file is current.
The title follows a view closed by hand too, so Herdr can read the view from it.
A control character of a name is in it as Neovim prints one, `^[` for an escape, so none reaches the terminal.
Should Snacks no longer answer as it did, after an update say, the title is Neovim's own from then on, and the module says so once.

### The explorer's column

An explorer opened by hand, by `<leader>e` say, has a column beside the files, and is no view.
The module keeps that column to its width through a screen made narrow, as a pane is while a second window is tiled beside Herdr's.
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
nvim --clean --headless -l nvim/tests/theme.test.lua
```

Each prints its cases by name, and ends with 1 when one fails.
The first holds the pure rules of the title, `lua/herdr/view.lua`, with no config and no plugin.
The second starts this config's Neovim with no screen, in a scratch repo under `/tmp` that it makes and removes, and asks it through a socket.
The third holds the hardening: it starts this config's Neovim in a scratch tree as somebody else might have written it, and fails when code of that tree runs.
The fourth holds [the colors](#the-colors): it reads the cells this config's Neovim draws against Herdr's theme file, what lazygit is handed, and what a start does that lacks the plugin.
The last three share their harness, `tests/scratch.lua`, which is no test and is loaded by its path.
The harness hands each Neovim it starts the `git/config` beside this folder as git's global config, so this config's notice on a git without its key comes in the one case that takes the key away.
That Neovim reads the plugins of whoever runs the test, so the plugins must be installed, and keeps its state and its cache in the scratch folder.
Beside those plugins it writes what a start writes there anyway: a language server its log, Snacks the last words typed in a picker, and lazy.nvim, where a plugin is missing, its own help tags, the same to the byte.
It asks no remote about those plugins: the harness writes into that state that lazy.nvim has just looked for updates.
It fetches no registry for mason either: the harness writes into that cache that mason has just looked at the registry of whoever runs the test, and a case fails where that one's cache notes no such look.
The repo's own checks run all four on scratch data, with the plugins as `lazy-lock.json` pins them, by the lines of "A scratch Neovim" in the [Ranch plan](../herdr-app/docs/ranch/plan.md).

## On a Windows PC

[`bootstrap-wsl.sh`](../bootstrap-wsl.sh) installs this config in WSL's Ubuntu: `~/.config/nvim` becomes a link to this folder in its clone, `~/dotfiles`, and its next run takes the clone and the plugins to what this repo has then.
What a `:Lazy update` there writes into `lazy-lock.json` is dropped by that run, as the versions are this repo's; a plugin that only the PC has goes to its newest.
Every other edit in the clone stays, a plugin's file or an extra of `lazyvim.json` too, and is put together with what this repo changed in the same file.
Where both changed the same lines this repo's file counts, and the PC's is beside it with `.yours` after its name, which Neovim does not read.

Two things differ from this Mac.
Four of the language tools are programs of node, one of them of node 22, so where Ubuntu has none or an older one the script puts a node into Neovim's data folder, and `lua/config/lazy.lua` puts it first on the `PATH` of Neovim alone.
And on a Neovim older than 0.12, which Ubuntu 26.04 has, LazyVim holds `nvim-treesitter` at an older commit, as the one in `lazy-lock.json` installs no parser there.

## The colors

Neovim is drawn in Rosé Pine, in its dark main variant, by the plugin `rose-pine/neovim`, and `lua/plugins/theme.lua` has all that is set of it.
The palette is that of Herdr's theme file, `../herdr-app/themes/rose-pine.json`, so a pane with Neovim in it belongs to the window it is in; the [Ranch spec](../herdr-app/docs/ranch/SPEC.md#one-look-rosé-pine) has the look as a whole.

Two tones are lifted, as the plugin's own are too dark to be read on its background: `muted` is `#817e99`, and `pine` is `#3e8fb0`, that of the plugin's moon variant.
These have another color than the plugin gives them:

- A picker, with its border and its titles, has the background of the pane, as Files lies over the whole of it; what pops up keeps the plugin's.
- A diff has tints about half as strong as the plugin's, so the code on them is still read, and the numbers of its lines are in the full color of what came or went.
- The unchanged lines of a diff have no tint, as Snacks draws them like changed ones.
- Where two files stand side by side, the rows that one of them lacks are empty in their tint, where LazyVim fills them with slashes as bright as code.
- lazygit has the title of a panel in its border's color, so the border is one that can be read; it has one color for every author, where it makes one from each name, and the row one stands at is the same in a panel without the keyboard.
  A commit that is copied stands on the border's color, where Snacks has it in rose on the color of text.
  `../lazygit/config.yml` says the same for a shell, as the lazygit of a Neovim that Herdr opened does not read that file.
  What stands behind the row one is at, and behind a commit that is copied, is Neovim's here and the terminal's there.

A start that lacks the plugin, as the first one after a pull does, installs it in lazy.nvim's window.
With no network it is drawn in `habamax`, a scheme of Neovim's own, and nothing is said but what that window says.
lazy.nvim writes `lazy-lock.json` anew at such a start, without the line of what it could not install, and `git checkout nvim/lazy-lock.json` brings the line back.
Do that before the next start with a network: without the line lazy.nvim installs the plugin's newest commit, and writes that one into the lock.
Where it has, the line brought back does not change what is installed; `:Lazy restore rose-pine` after it does.

## A tree somebody else wrote

The property this config is hardened for: opening, reading and saving a file in a tree somebody else wrote runs no code of that tree.
No way in is known to be open but the seven of [Known and not closed](#known-and-not-closed).
A sweep of the whole config on 2026-12-25, every file type under names of six hostile shapes, with each language server, linter and formatter, found no other; it proves nothing.
The review after it found one more the same day, by reading a server's source: the folder `runtime.meta` names to lua_ls, closed as the table below has it.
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
| The type of a file below an `/etc/modutils/`, in whatever folder: Neovim's rule for it expands the path, which runs a command between backticks, and plugins ask for a type by a code fence's language and by each name in a list | A rule of this config's own for the same paths is asked first, and expands nothing | `lua/harden.lua` |
| A `.lazy.lua` of the working folder, which lazy.nvim reads as a spec | `local_spec = false` | `lua/config/lazy.lua` |
| A lint of Markdown, as `markdownlint-cli2` runs the code a config file of its working folder holds or names | A shell goes to the config folder and becomes the linter there, with the text over stdin and `--no-globs` | `lua/plugins/markdown.lua` |
| A save of Markdown, by markdownlint | The formatter runs `--format` over stdin, in the config folder, and `markdown-toc`, a program of node as it is, runs there too | `lua/plugins/markdown.lua` |
| A save of Markdown, by a `prettier` the tree holds | `prettier` is out of the formatters of Markdown and of `markdown.mdx` | `lua/plugins/markdown.lua` |
| The root's name in the status line, where a `%{}` in it was evaluated | The name stays, in its place, with each `%` escaped | `lua/plugins/harden.lua` |
| The folders bufferline puts before a name that two buffers share, where a `%{}` in one was evaluated | bufferline's own prefix stays, with each `%` escaped | `lua/plugins/harden.lua` |
| lua_ls asks whether to trust and load a plugin that the tree's `.luarc.json` names | The request is dismissed each time, in every tree, and is never shown | `lua/plugins/harden.lua` |
| lua_ls runs the `config.lua` of a folder that the tree's `.luarc.json` names, unless `workspace.checkThirdParty` is off | The server is started with a file of settings that ranks above the tree's, and one of its two keys turns it off | `lua/plugins/harden.lua`, `lua_ls.json` |
| lua_ls lays files of its own in the folder that `runtime.meta` of the tree's `.luarc.json` names, this config's own among those it can name, and takes away what else is there | The other key of that file holds the folder where the server has it by itself | `lua/plugins/harden.lua`, `lua_ls.json` |
| A JSON file's root that holds a `vscode-json-language-server` under `node_modules/.bin`, which was started before the one on `PATH` | The server is started by its bare name, whatever the root holds | `lua/plugins/harden.lua` |
| The first Python file, at which Neovim looks for its python3 provider by an `import` in the working folder | The four providers are off, python3, node, ruby and perl | `lua/harden.lua` |
| A thread, which starts with Lua's own `./?.lua` and `./?.so`, as blink.cmp's does once a completion is accepted | `new_work` and `new_thread` of `vim.uv` are wrapped, so that a thread takes Neovim's own two search paths first | `lua/harden.lua` |
| A folder named as a command between backticks, which Neovim's own scripts for Rust, Ruby, eRuby, Haml, Astro and Cucumber run as they look for a file | The scripts of a file type are held back from a buffer whose path, or whose working folder, holds a backtick, all but some that look for no file | `lua/harden.lua` |
| sqlite, which Snacks' picker looks for by a bare name | The system's sqlite is named by its absolute path, on macOS alone | `lua/plugins/harden.lua` |
| git asked about a file, where a bare repo set out in the file's folder ran its `core.fsmonitor` | `safe.bareRepository = explicit`, so git takes a bare repo only where it is named, by `--git-dir` or `GIT_DIR`; and the same key in Neovim's environment, for each git it starts, whatever git's own config says | `../git/config`, `lua/harden.lua` |

Up to its release 3.19.2 lua_ls takes either answer to its request for a yes, its No too, and from 3.19.3 the No refuses.
An answer of no item refuses on both, so the request gets that one.

lua_ls is handed the settings of `lua_ls.json` as a copy for each start, in Neovim's own temporary folder.
So a change of that file holds from the next start of the server, and what a code action of lua_ls sets goes into the tree's `.luarc.json` and never into this folder.

`git/config` is the global config of git while this repo is at `~/.config`, so its line holds for every git there: Neovim's plugins, Herdr's `tabs-nvim`, lazygit and the shell.
A bare repo of the owner's own is worked in by naming it.
Three settings more, in `lua/plugins/harden.lua`, close no way in: they hold a language server to its tree and to its Neovim.

- taplo is started with `--no-auto-config`, as it took the `.taplo.toml` of the working folder for every root that has none, and a schema named there could send out the text of a TOML file outside the tree; a root's own `.taplo.toml` holds.
- marksman is started in `/`, as its release 2026-02-08 writes empty files in a folder that a link of the working folder leads to.
  On Linux it is told to do without the ICU library besides, as it ends at once on an Ubuntu 26.04, which comes without one.
- A server that has not ended a tenth of a second after its Neovim quits is ended, as one that a file of a tree hangs would stay behind and keep a core busy.

The key in the environment goes behind the pairs of `GIT_CONFIG_COUNT` that are there already, and a terminal of Neovim inherits it.
What `git -c` hands on to the programs it starts, `GIT_CONFIG_PARAMETERS`, ranks above that key, and no tree can set it.

What the owner gives up by these, for good:

- `:python3` and the three other providers' commands, and with them Python's own completion by `Ctrl-X Ctrl-O`; no plugin here uses a provider.
- Below a folder with a backtick in its name, what the scripts of most file types set, the comment style among it; the file keeps its type, its highlighting, its indent and its language server, and Neovim says so once.
  A buffer once held back stays so until it is wiped and its file opened again, also where no backtick is left.
- Up to a tenth of a second at each quit with a language server on.
- A library that a tree teaches lua_ls by a `config.lua`; the rest of a tree's `.luarc.json` holds.

### Where a guard cannot hold

Where a guard cannot be set up, or what it stands on is missing, what it guards does not run, and Neovim says so, once, but for what is named after this list.
No fix falls back to the way it replaces.

- `lua/harden.lua` missing or in error: `init.lua` stops with that error, and no plugin is loaded.
- The shared rules missing: Markdown is neither linted nor formatted by markdownlint, and with the whole config folder gone `markdown-toc` does not run either.
- No `markdownlint-cli2` on `PATH`: Markdown is not linted.
- Another component before the root's in lualine's section c: lualine is not set up.
- No function of bufferline's to wrap: buffers that share a name are drawn by the name alone.
- A request of lua_ls as a warning, in words this config does not know: it is dismissed as well.
- `lua_ls.json` missing, no JSON, or without one of its two keys: lua_ls is not started, and a file opened once it is put right has its server again.
- No `vscode-json-language-server` or no `lua-language-server` on `PATH`: JSON, or Lua, has no language server.
  This is said where Mason has the server installed; where it has not, the server is never turned on, and Mason's own notices say that it installs it or that it failed.
- git's own config without `safe.bareRepository`: each git Neovim starts keeps to it all the same, by the environment, and the notice says that a git started elsewhere does not.
  Where this folder is a link into a clone kept elsewhere, as on a Windows PC, nothing is asked and nothing said: `git/config` is not git's there, and what git's own says is for that PC's owner to choose.
- A git older than 2.38, as the 2.34 of Ubuntu 22.04: it does not know that key, so it takes a bare repo for a repo and runs what that one names, in Neovim too.
  Neovim says nothing of it; `bootstrap-wsl.sh` does, at the end of each run there.
- A `GIT_CONFIG_COUNT` that git cannot read, or one without its pairs: every git refuses to run, and Neovim leaves it as it is.
  A count with a space or a `+` before its number is taken for such a one, though git reads it.
- The system's sqlite not loading at its path: no other name is tried.

For `prettier` there is no such state: its fix is a setting of this config, and stands on nothing that a case could take away.
The fix of `.lazy.lua` stands on lazy.nvim's option by its name, `local_spec`, and nothing says so were it renamed: lazy.nvim would then find a `.lazy.lua` again, behind Neovim's own question whether to trust the file.
The providers and the scripts of a file type stand on nothing a case could take away either: a release of Neovim that renames a switch, or adds its loader elsewhere, turns the case of the way in red.
Should luv take no text as a thread's code any more, each start of a thread fails with luv's own error, and no thread runs.
Two fixes can stop holding with nothing said, each by an act of the owner's.
One is accepted: a buffer whose `modeline` is turned on again, as by `:setlocal modeline`, has its file's modeline read when the file is read in again.
The other was found 2026-12-25 and is left: where the undo that a file type's script leaves in a buffer throws, as after `:delcommand -buffer RustFmt` by hand in a Rust one, the scripts are not held back at the next event that sets the type.

Two states run no code of a tree, and nothing says so either.
Shared rules that are there and cannot be read, by a slip in their YAML say, leave Markdown neither linted nor formatted by markdownlint.
And a root whose name holds a `%#`, a `#` after it and a `%*` at its end leaves the status line empty, as Neovim refuses the line lualine then makes.

### The lockfile rule

A commit that changes `lazy-lock.json` is made only after the lines of "A scratch Neovim" in the [Ranch plan](../herdr-app/docs/ranch/plan.md) pass on the new lock, whoever moved the lock and for whatever reason.
It is a rule, and no hook holds it.

Those lines run `harden.test.lua` with the three other test files; alone it is run from the repo's top, on the terms [Tests](#tests) has:

```sh
nvim --clean --headless -l nvim/tests/harden.test.lua
```

It has a case for each way in of the table above, for each of the three settings under it, and for each state the list after that names.
It also holds five names a tree chooses that are escaped by the plugin or the module that draws them: the branch's name, a file's name and a heading of a Markdown file in the status line, a file's name in the tab line, and a file's name in the title.
And it holds that no linter, no formatter and no language server that is on is a program the tree holds, under `node_modules/.bin`, `vendor/bin` or `bin`.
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
   A schema can also name any path the owner can read, and with taplo it can send out the text of the file it is named in, what the owner types there among it: so no secret belongs in a TOML file of a tree somebody else wrote.
4. The mise shim: `nvim`, `node` and `npm` are mise shims on this Mac, and a tool started in a tree through one has mise look for a config there.
   The pinned folder is meant to take the linter and the formatter of Markdown out of it (assumption 25), and no other tool is looked at.
   From the review of Checkpoint J, 2026-12-23, `markdown-toc` is pinned with them, so each tool of Markdown that node runs is out of it; no tool of another file type is looked at.
5. The picker input's status column, as the grill has it.
6. A tag jump and `gf`: a key that opens another file by a name the tree chose.
7. The `$NAME` finding of 2026-12-17: a folder whose name holds a `$NAME` chooses part of a toast's words, and a file in it cannot be opened (decisions log, 2026-12-17).

Beside the seven, and no way in, as none of it runs code: a small file or a link of a tree can have jsonls, bashls, taplo or marksman hang or fill the memory, and marksman reads the Markdown files a link of the tree leads to.
Each setting that would end this takes something from the owner, and is not set.
Snacks' picker reads a modeline by a parser of its own, for the colors of a file it previews alone: it picks among the parsers that are installed, and sets no option.
