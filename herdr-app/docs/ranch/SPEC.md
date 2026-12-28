# Spec: Ranch

Status: done 2026-12-01, at Checkpoint C's ship (approved 2026-11-24); amended 2026-11-25 to drop the tabs, amendment approved the same day.
Amended 2026-11-29 to add the usage readout, amendment approved the same day.
Amended again 2026-11-29 at the owner's ruling mid-build: the readout shows limits only (decisions log).
That amendment approved 2026-11-29 at the build's stop, with the rules filled in at the build for a further limit kept as built (decisions log).
Amended 2026-11-30 at the owner's two rulings (decisions log).
At Checkpoint D's ship: `~/.claude/statusline.sh` prints nothing and keeps both feeds, as the sidebar shows the context and the limits.
At Task 22 build's stop: the line still says the model, the agent when one is named, and the effort, and no more.
Checkpoint C's ship approved 2026-12-01: four of its findings are closed as Task 23 of the plan, with its own commit (decisions log).
Task 23's ship approved 2026-12-01: two of its findings are closed as Task 24 of the plan, with its own commit (decisions log).
Task 24's ship approved 2026-12-01: ten of its findings are closed as Task 25 of the plan, with its own commit (decisions log).
Amended 2026-12-02 to rename the layout `cards` to `ranch`, move these documents to `docs/ranch/` as the living spec of the layout and its setup, and add the `wsl` key to `settings.json` for Windows (decisions log), amendment approved the same day.
The spec is open again until the amendment's two phases ship; its Windows proof waits longer, for the next herdr-app release.
Amended again 2026-12-02 for the capital, folded into Checkpoint E before its review: the layout is `Ranch`, so Settings names it "Ranch" (decisions log), amendment approved the same day.
Amended 2026-12-03 at Task 33, at the owner's word: herdr-app v0.1.19 is the first release that reads the `wsl` key, so the Windows proof waits for the owner on Windows alone (decisions log).
Done again 2026-12-05, at Checkpoint F's ship: the amendment's two phases are shipped, and its Windows proof, success criterion 35, stays open for the owner on Windows (decisions log).
Checkpoint F's ship approved 2026-12-05: two of its findings are closed as Task 39 of the plan, with its own commit (decisions log).
Task 39 shipped 2026-12-07, its ship approved the same day: its lower findings are logged and left, `main` is pushed at the owner's word, and the Windows proof stays open for the owner on Windows (decisions log).
Amended 2026-12-07 to put Neovim in place of the Files and Changes panels: a clone of the tab bar, `tabs-nvim`, whose two buttons, two keys and a link handler lead to one Neovim a tab, and a LazyVim config tracked under `nvim/` (decisions log), amendment approved the same day, as changed at the owner's word below.
Changed the same day at the owner's word, before the approval: Changes is LazyVim's own git status picker and no plugin is added for it, the config is the LazyVim starter the owner downloaded that day, and the open questions take their proposed answers (decisions log).
The spec is open again until that amendment's phases ship.
Checkpoint G shipped 2026-12-07, its ship approved the same day: two of its findings are carried into Phase H of the plan, Tasks 49 and 50, and the rest are logged and left (decisions log).
Done again 2026-12-17, at Checkpoint I's ship: the 2026-12-07 amendment's three phases are shipped, and the Windows proof, success criterion 35, stays open for the owner on Windows (decisions log).
At the owner's word the same day, the four routes by which a Cmd-click on a path in a file tree somebody else wrote runs code of that tree, through the Neovim and git config, are a known risk until the next task hardens that config (decisions log).
Amended 2026-12-22 to harden the Neovim and git config against a file tree somebody else wrote: opening, reading and saving a file there runs no code of that tree, by fixes in `nvim/` and `git/config` alone (decisions log), amendment approved the same day.
The spec is open again until that amendment's two phases ship.
Done again 2026-12-25, at Checkpoint K's ship: the 2026-12-22 amendment's two phases are shipped, with two things open, the Windows proof, success criterion 35, for the owner on Windows, and success criterion 68, as two closed states are not built (decisions log).
The hardening does not hold everywhere: seven ways in are found and logged under "Known and not closed", and at the owner's word the first of the three found at that ship is closed next, by a fix with its own commit (decisions log).
That fix was made the same day, so six ways in are open (decisions log).
Amended 2026-12-25 to close those six and to sweep once for more, by fixes in `nvim/` alone (decisions log), amendment approved the same day.
The spec is open again until that amendment's one phase ships.
Done again 2026-12-25, at Checkpoint L's ship: the 2026-12-25 amendment's phase is shipped, with one thing open, the Windows proof, success criterion 35, for the owner on Windows (decisions log).
No way in is known to be open but the seven under "Known and not closed", and a seventh beside the six, lua_ls's `runtime.meta`, was found at that ship and closed by it (decisions log).
Amended 2026-12-26 to give Files the whole of Neovim's pane, to add the button IDE, and to show a repo's changes in a pane of a mod of its own, `changes-review` (decisions log), amendment approved the same day.
The spec is open again until that amendment's one phase ships.
Done again 2026-12-27, at Checkpoint M's ship: the 2026-12-26 amendment's phase is shipped, with one thing open, the Windows proof, success criterion 35, for the owner on Windows (decisions log).
Source: grill session of 2026-11-24, decisions Q5 to Q22, and the four answers of the spec session the same day (decisions log).
Neovim in place of the panels: the spec session of 2026-12-07 and its four answers, with no grill before it, as the owner went straight to the spec (decisions log).
The usage readout: grill session of 2026-11-29, its shared understanding confirmed by the owner the same day (decisions log).
The rename and the `wsl` key: grill session of 2026-12-02, its shared understanding confirmed by the owner the same day (decisions log).
The capital: grill session of 2026-12-02, its shared understanding confirmed by the owner the same day (decisions log).
The hardening: grill session of 2026-12-21, Q1 to Q31, its shared understanding confirmed by the owner the same day (decisions log).
The ways in found since: grill session of 2026-12-25, its shared understanding confirmed by the owner the same day (decisions log).
Files, IDE and Changes: no grill, but a trial of each, put live and used by the owner on 2026-12-25 and 2026-12-26 before a line of this was written (decisions log).
Builds on: [card sidebar spec](../card-sidebar/SPEC.md), status done, and the [clone upkeep spec](../clone-upkeep/SPEC.md), status done.
Supersedes the card sidebar spec's "Space card" section; that spec stays done.
Plan and task list: [plan.md](plan.md), approved 2026-11-24 and amended with this spec.
The readout's phase is Phase D of the plan, added at the plan step and approved 2026-11-29.
The rename's and the `wsl` key's phases are Phases E and F of the plan, added at the plan step and approved 2026-12-02.
The phases of the 2026-12-07 amendment are added at the plan step; the amendment was approved 2026-12-07.
They are Phases G, H and I of the plan, Tasks 40 to 57, added at the plan step and approved 2026-12-07, with three lines of this spec corrected there (decisions log).
The phases of the 2026-12-22 amendment are Phases J and K of the plan, added at the plan step; the amendment was approved 2026-12-22.
The phase of the 2026-12-26 amendment is added at the plan step; the amendment was approved 2026-12-26.
It is Phase M of the plan, Tasks 96 to 103, added at the plan step the same day, with the lines of this spec corrected there that the decisions log names.

## Objective

The `cards` sidebar works, but it is cramped.
Each space card is three lines and about 62px, more with a two-line title, so few spaces fit.
A repo with several worktree spaces takes the whole list.
The pointer and key checks of the first round were never run, because nothing could drive a pointer.
The 5 hour and weekly Claude Code limits are printed only in the status line of each session's own terminal.

Build the second round for the same single user on the same Mac:

- Every space card is exactly two lines, about 44px, whatever it holds.
- A repo card with open worktree spaces can fold them away, and a folded card still says when one of them needs the user.
- Pointer and key checks run by script, not by hand.
- A usage readout above the footer shows how full each Claude Code limit is and when it resets, for pacing at a glance.

From the 2026-12-02 amendment, the layout and its setup:

- The layout is `Ranch`, which Settings names with a capital as it names the shipped ones, and these documents, under `docs/ranch/`, are the living spec of the layout and its setup: its mods, `settings.json` and the README's notes on it.
- The rename leaves no `cards` behind as an alias, and this Mac keeps the clicks saved on the layout.
- The same tracked `settings.json` serves a Windows machine, where Herdr opens its terminals in WSL's Ubuntu from herdr-app v0.1.19, the first release that reads the `wsl` key.

From the 2026-12-07 amendment, Neovim in place of the Files and Changes panels:

- The owner looks at files and at changes in Neovim, with its own explorer, icons and diffs, and no longer in Herdr's two panels.
- The Files and Changes buttons of the tab bar, two keys, and a Cmd-click on a path in a terminal each lead to the shown tab's Neovim, which opens as a pane at the right of the tab.
- The right panel of `Ranch`, with the shipped `files` and `changes` mods in it, is gone from the layout.
- A LazyVim config is tracked again under `nvim/`, the starter as the owner downloaded it, so a fresh clone gives the same editor.
- Both views are what LazyVim ships, opened for the owner: nothing LazyVim already does is built again.

From the 2026-12-22 amendment, the Neovim and git config hardened:

- Opening, reading and saving a file in a tree somebody else wrote runs no code of that tree, by a Cmd-click on a path or by hand.
- Every tree is such a tree: there is no trust tier, so a repo's own markdownlint rules and its own prettier never apply, in the owner's own repos either.
- The five routes the ship of Checkpoint I named are closed first, each shown live before its fix, and five more ways in are closed after them.
- A guard that cannot hold stops what it guards and says so.
- What is known and not closed is written down, here and in `nvim/README.md`.

From the 2026-12-25 amendment, the ways in found since:

- The six ways in that were found while the hardening was built, and that are open today, are closed, each by a fix in `nvim/`.
- git keeps to `safe.bareRepository` in every Neovim on this config, whatever config git reads, and Neovim says so where that config lacks the key.
- One sweep looks for more, over every file type and every language server that is on, and what it finds is closed or logged; there is no second sweep.

From the 2026-12-26 amendment, Files, IDE and Changes:

- Files fills the half of the window it opens in, as a tree of the repo or a list of its files, with a preview of the file it stands at.
- IDE is a third button, Neovim in the terminal's own folder with no view open.
- Changes is no longer Neovim's git status picker but a page of its own that fills the same half, made as a pull request's "Files changed" page is: every file on one page, a quick way from one to the next, and more said of each change.
- From that page the owner marks files viewed, comments to the tab's agent, stages, commits and discards, and opens a file in Neovim.

### User stories

1. As the user, I see more spaces at once, each on two lines that never grow.
2. As the user, I read what a space is doing on line 1 and where it is (repo, branch, git state, context) on line 2.
3. As the user, I fold a repo's worktree spaces into its card and still see when one is blocked or close to full context.
4. As the user, when I go to a folded space by `ctrl-N`, the agents list or a toast, its group opens so I see where I am.
5. As the user, the sidebar remembers my folded groups across restarts.
6. As the user, I see how full my 5 hour and weekly Claude Code limits are and when each resets, without looking for a terminal's status line.
7. ~~As the user, I see which models took the week's tokens.~~
   Dropped 2026-11-29 with the token totals, at the owner's ruling (decisions log).
8. As the user, I am never shown a number the data does not hold: a limit whose window has ended reads `-`, not 0%.
9. As the user, I find the layout, its spec and its plan under one name, Ranch, and nothing answers to `cards` any more.
10. As the user, this Mac keeps the clicks saved on the layout through the rename: the panel's width, the panel on Changes and the readout's height.
    From the 2026-12-07 amendment the panel is gone from the layout, so its two clicks no longer count; the readout's height stays.
11. As the user, on Windows, with this repo at `%USERPROFILE%\.config`, a new Herdr terminal opens in WSL's Ubuntu, under the same layout, mods and settings as on this Mac.
12. As the user, I see the layout in Settings as "Ranch", with a capital, as I see the shipped ones.

From the 2026-12-07 amendment:

13. As the user, I press Files, in the tab bar or by `cmd-e`, and I am in Neovim's explorer at my tab's repo, beside the agent.
    From the 2026-12-26 amendment that is the view of story 27.
14. As the user, I press Changes, in the tab bar or by `cmd-g`, and I am in LazyVim's own list of what changed in that repo, file by file, each with its diff beside it.
    From the 2026-12-26 amendment I am on the page of story 29 instead.
15. As the user, I press the same button or key again from Neovim and it is put away with my buffers kept, and I am back in the pane I came from.
16. As the user, I Cmd-click a path an agent printed and that file opens in the tab's Neovim, at its line.
17. As the user, the two buttons tell the truth: one is lit while Neovim shows that view in the shown tab, also after I change the view inside Neovim by hand.
18. As the user, each tab has a Neovim of its own, so one tab's buffers and view never show in another.
19. As the user, a fresh clone of this repo gives me the same LazyVim, its plugins pinned, with no AI helper in it.

From the 2026-12-22 amendment:

20. As the user, I Cmd-click a path in a repo I cloned a minute ago, read the file and save it, and nothing that repo holds has run.
21. As the user, I get the same from a file I open by hand, by `nvim <file>` or `:edit`, in any Neovim on this config.
22. As the user, my Markdown is linted and formatted by one set of rules, mine, in every repo.
23. As the user, when a guard cannot hold I am told, and what it guards does not run.
24. As the user, I can read what is still open, in this spec and in `nvim/README.md`.

From the 2026-12-25 amendment:

- **25.** As the user, I open a JSON, a Python, a Lua, a Rust, a Ruby or a Cucumber file in a repo somebody else wrote, and accept a completion there, and nothing that repo holds has run.
- **26.** As the user, I am told once when a file loses its type's own settings because of a backtick in its path.

From the 2026-12-26 amendment:

- **27.** As the user, I press Files and see the whole tree of my repo with a preview, in the whole of the half it opens in, and go to a flat list and back by one key that is named on the screen.
- **28.** As the user, I press IDE and am in Neovim in my terminal's folder, with my files as I left them.
- **29.** As the user, I press Changes and read everything a change touches on one page, in the half of the window it always has, and go from file to file without leaving it.
- **30.** As the user, I see what a change is before I read its lines: how much of what, whether tests changed, and what stands out.
- **31.** As the user, I mark a file viewed and it is out of my way until it changes again.
- **32.** As the user, I comment on lines and send all of it to the tab's agent at once, each with its place and its code.
- **33.** As the user, I stage, commit and discard from the page, and have back what I discarded by mistake.
- **34.** As the user, I open the file I am reading in Neovim at that place, and find the page as I left it when I come back.
- **35.** As the user, I read the changes of a repo somebody else wrote and nothing that repo holds has run or was hidden from me.

### Out of scope

- Tabs over the two lists, or any other change to how they share the sidebar: the spaces list stays above the agents list at 3 / 2 (decisions log, 2026-11-25).
- Any change to the agents list, or to the `Ranch` layout file beyond the readout's one block.
  From the 2026-12-07 amendment the layout file changes in three more places and no other (Behavior, Neovim in place of Files and Changes).
- Any new key binding or palette entry, including for the fold and for the readout.
  From the 2026-12-07 amendment two keys come in, `cmd-e` and `cmd-g`, as the owner asked for keys; the fold and the readout still get none, and no palette entry comes in.
- The first round left "cost, rate limit or lifetime token totals" out of scope.
  The rate limits Claude Code's status line names come in with the readout (decisions log, 2026-11-29); the rest stays out:
  - Dollars, or any other cost.
  - Token totals by model: the week's came in with the readout and were dropped 2026-11-29, at the owner's ruling (decisions log).
  - Totals over any other span of time.
  - Usage of anything but Claude Code, of another account, or of another computer.
  - A per-model weekly limit from any other source: the status line's input names none today, and one it names later gets a row by itself (Usage readout).
  - A click action, a fold control, a setting or a command for the readout.
  - Any source but the status line's input (decisions log, 2026-11-29).
  - The dead Stop hook `~/.claude/hooks/stop-usage.ps1`: it is not touched.
- Folding in the narrow rail: the rail lists every space as it does today.
- Folding machine groups.
- Unopened checkouts as rows (the `+N` chip stays the way to them).
- Taking a newer Herdr release into the clones; that is the clone upkeep procedure.
- Pointer checks on a remote machine.
- From the 2026-12-02 amendment (decisions log):
  - An alias of `cards`, in a file, a key section or a line, and code that moves another machine from `cards` to `Ranch`: the owner picks the "Ranch" tile in Settings > Look there once after a pull.
  - A new name for the `spaces-cards` mod folder.
  - A `preview` picture for the layout's tile in Settings, as it changes the file's bytes (open question 6).
  - Anything from `emoss08/herdr-wsl`, and an interim `hc machine add --via` before a Herdr release reads the `wsl` key.
  - WezTerm: `wezterm/wezterm.lua` is unchanged.
  - The space menu's check of `herdr-app status` under WSL, until the Windows proof shows it broken (Behavior, Windows).
- From the 2026-12-07 amendment (decisions log):
  - Installing `ChmaraX/herdr-nvim` or `ChmaraX/herdr-gitview`, or copying code from either: their mechanics are learned from and nothing is taken.
  - A file tree, a diff or a preview drawn by a Herdr mod: Neovim draws all of it.
    From the 2026-12-26 amendment the diff is drawn by a mod, `changes-review`; the tree and the preview stay Neovim's.
  - What `herdr-nvim` has beyond its tree: a picker of the files an agent touched, comments sent to an agent, a Markdown or picture preview.
    From the 2026-12-26 amendment comments sent to an agent come in, written for this work.
  - A commit box: commits are made in Neovim, by lazygit under LazyVim's own key.
    From the 2026-12-26 amendment the page of the changes has one, and lazygit stays.
  - A plugin for Changes, diffview.nvim among them, or any plugin or extra added by this work: LazyVim's own git views do (decisions log, 2026-12-07, the owner's word).
  - Bringing back the config dropped by `a82ce7f`: the starter is the base, and the extras are the owner's, turned on and off in `:LazyExtras`.
  - A space on another machine: there the two buttons are dim and a press says why.
  - Windows: the tracked layout and mod reach that machine by a pull, and nothing of this amendment is proven there (open question 8).
  - The shipped layouts `main`, `terminals` and `win98`: they keep their Files and Changes panels.
  - A width of Neovim's pane kept by this work: the pane has the width Herdr gives it and keeps what Herdr keeps (open question 11).
  - Neovim's colors matched to Herdr's theme (open question 9).
  - A Cmd-click on a directory, a URL, a picture, a PDF or an archive: each goes where it went before.
  - Any key inside Neovim beyond LazyVim's own.
    From the 2026-12-26 amendment there is one, `Ctrl-E` in the Files view alone.
- From the 2026-12-22 amendment (decisions log):
  - What the owner does to a tree by an act of their own: running its build or its tests, pressing a key that starts a shell or lazygit there, and answering yes to a trust prompt.
  - The plugin supply chain: a plugin, a tool of mason or LazyVim itself turned hostile.
    A commit that changes `nvim/lazy-lock.json` still passes the lines of "A scratch Neovim" first (Boundaries).
  - A trust tier: a list of trusted folders, a prompt that asks, or any way to let one repo's markdownlint rules or prettier apply.
  - A tree that holds what a `git clone` cannot deliver, as an archive with a real `.git/config` in it does (Behavior, Known and not closed).
  - The seven things of "Known and not closed": each is logged, and none is closed by this work.
  - Any change to `herdr-app/mods/tabs-nvim/`, or to a file outside `nvim/` and `git/config` but these documents.
  - Contact with upstream: no issue, pull request or message to LazyVim, lazy.nvim, lualine, bufferline, Snacks, gitsigns, lua-language-server or markdownlint-cli2.
  - A plugin, an extra or a tool added for the hardening.
  - A git hook, or any other machinery, behind the lockfile rule.
  - Windows and WSL: nothing of this amendment is proven there (open question 8).
- From the 2026-12-25 amendment (decisions log):
  - The seven things of "Known and not closed", as before: `.editorconfig`, the schema fetches, the mise shim and tag jumps among them.
  - The plan's Open questions 34, 36, 38, 39, 40 and 42, the session files of the owner's Neovim among them.
  - A `modeline` turned on again by hand: it is an act of the owner's, and what it reads is accepted.
  - Neovim's own scripts for a file type mended one by one: the next such script would be missed.
  - `LUA_PATH` and `LUA_CPATH` in Neovim's environment, as a terminal of Neovim would inherit them.
  - A second sweep, and a sweep kept as a test.
  - Windows and WSL, and the Windows proof, success criterion 35.

- From the 2026-12-26 amendment (decisions log):
  - A push, a pull, a branch, a stash or a rebase from the page.
  - A pull request's threads or checks, an agent's answers beside the code, and a view of what an agent's last turn changed: each may be an amendment later, at the owner's word.
  - Two columns side by side, the old file and the new: half a window has no room for them.
  - Installing one of the review mods others made for Herdr, or copying code from one: 22 were read for what they show.
  - A key of `keys.json` for IDE, or any other.
  - The page on another computer's space, on Windows and in WSL.
  - A change of `layouts/Ranch.json`, or of the shipped `changes` and `files` mods.

## Assumptions

1. Herdr app 0.1.18, macOS, Apple Silicon, `zoom` 1 in `settings.json`, Node 26 (checked 2026-11-24).
2. The clone upkeep work is done (its spec reads `Status: done`, 2026-11-24), so this work starts from the 0.1.18 clones and their snapshots.
3. A mod's `localStorage` survives a restart (`gpui-kit.d.ts`: "Key-value storage that survives a restart"); `agents-context` already keeps its pins there.
4. `cliclick` is not installed (checked 2026-11-24); `osascript` is.
   It is installed with Homebrew at the first test checkpoint, with the owner's go-ahead (boundaries).
   Installed 2026-11-25, version 5.1.
5. The Accessibility grant goes to the app macOS holds responsible for the terminal the checks run in.
   That is expected to be Herdr; it may be `herdr-core`, which owns the terminals; the first probe shows which (open question 2).
   It is Herdr Core, granted 2026-11-25 (decisions log).
6. Claude Code hands its status line `rate_limits.five_hour` and `rate_limits.seven_day`, each with `used_percentage` (0 to 100) and `resets_at` (epoch seconds).
   `~/.claude/statusline.sh` reads all four and only prints them, and treats each as one that may be absent (checked 2026-11-29).
   From 2026-11-30 it prints none of them and reads none by name: it writes `rate_limits` whole to the limits feed, whatever limits it names (Limits data).
7. ~~`~/.claude/projects` holds every session's transcript as JSON lines, with the transcripts of sub-agents in `subagents/` folders under it.~~
   ~~On 2026-11-29 it held 785 files and 740 MB, 223 of the files over `readTextFile`'s cap of 1 MiB, and a full scan from outside the app took 4.8 s.~~
   ~~An assistant line carries `message.id`, `message.model`, `message.usage` and `timestamp`.~~
   ~~One message is written on several lines, each with the same usage: 20 of the 23 messages of one transcript were (checked 2026-11-29).~~
   ~~The models named in the last 8 days were `claude-fable-5-2`, `claude-opus-5-5`, `claude-haiku-5-5`, `opus` and `<synthetic>` (checked 2026-11-29).~~
   Dropped 2026-11-29 with the token totals: it is no longer leaned on, as nothing in this work reads a transcript (decisions log).
8. Four things the readout stands on are not yet shown, and its first build step proves each before anything is built on it:
   1. `layout.resize` on a block is saved outside `layouts/cards.json` and survives a reload, and a block of no height leaves no gap.
      The tabs block showed the resize itself on 2026-11-25 (decisions log).
   2. `node` is reachable from a mod's `exec`.
      Shown, and no longer leaned on since 2026-11-29: with the totals scan dropped, the mod runs no `node` (decisions log).
   3. `resets_at` is the same number in every reading of one window.
   4. A timer of 30 s redraws the time left with no new reading.

   One that does not hold stops the build for the owner's answer.
   Each was shown on 2026-11-29 and holds: the decisions log has one entry for each, under "Task 12, assumption 8".
9. This Mac still runs Herdr app 0.1.18 (checked 2026-12-02, for the amendment of that day).
10. `layout.clone` copies a layout and its clicks as they are and switches the window to the copy (`AGENTS.md`).
    On this Mac `cards` has three clicks: `panel` at 646px, `panel-body` on `changes`, and `usage` at 78px (`layouts/.state/cards.json`, read 2026-12-02).
    What `cloned_from` a copy of a clone records is not shown (Behavior, Ranch).
    Shown 2026-12-02: the copy records the layout it was cloned from, `{"name": "cards", "version": "0.1.18"}`, and not the shipped one (decisions log, Task 27).
11. What the app shows when the shown layout's file vanishes is not shown; the rename shows it in a scratch Herdr before anything is deleted on this Mac (Behavior, Ranch).
    Shown 2026-12-02 by the scratch proof: the app keeps running and lets another layout be picked (decisions log, Task 26).
12. Outside the tracked files, nothing under `herdr-app/` names the layout but the app's own state, `shared.json` (checked 2026-12-02).
13. The `wsl` key comes from herdr-app PR 872, merged 2026-12-01 and in no release yet; the latest tag is v0.1.18 (grill, 2026-12-02).
    Its code runs on Windows alone, as `wsl::init` is gated by `cfg!(windows)`, so this Mac ignores the key.
    Every 0.1.18 writer of `settings.json`, the settings screen, the welcome screen and the zoom keys, keeps keys it does not know.
    Shown 2026-12-03 at Task 33: PR 872 is in v0.1.19 and v0.1.20, so v0.1.19 is the first release that reads the key, a string naming the distro; this Mac runs 0.1.20 (decisions log).
    Shown the same day: the 0.1.20 zoom keys' writer keeps the key, and writes the keys the app knows again in its own order, with or without it (decisions log).
14. On Windows the owner clones this repo at `%USERPROFILE%\.config` and runs the Windows proof there.
15. This Mac's disk is APFS, which ignores case in file names and keeps the case a file was made with, and git's `core.ignorecase` is `true` in this repo (checked 2026-12-02).
    What the app does there with a clone whose name differs from its source's by case alone is not shown; the capital shows it in a scratch Herdr before anything on this Mac moves (Behavior, Ranch).
    Shown 2026-12-03 by the scratch proof of case: the one clone is refused, as the file exists, and the clone through `ranch-move` gives a layout Settings names "Ranch" (decisions log, Task 35).
16. Settings > Look names each layout on its tile: a shipped one by a name of its own, "Herdr", "Terminals" or "Herdr 98", and any other by its file's name as it is, as a layout file has no field for a name (`frame/settings/main.js`, read 2026-12-02).

From the 2026-12-07 amendment:

17. This Mac runs Herdr app 0.1.20, herdr-core 0.1.23 and Neovim 0.12.6, the last from mise (`neovim = "stable"`), and `$EDITOR` is `nvim` (checked 2026-12-07).
    `rg`, `fd`, `lazygit`, `fzf` and `cc` are installed; `tree-sitter` and `stylua` are not on `PATH`.
    ~~`~/.config/nvim` does not exist.~~
    From 17:30 that day it does: the owner downloaded the LazyVim starter there (assumption 18).
18. ~~The LazyVim config dropped on 2026-11-24 by commit `a82ce7f` is in this repo's history: twelve files under `nvim/`, with the extras `lang.json`, `lang.markdown` and `lang.toml`.~~
    Changed 2026-12-07 at the owner's word: the base is the LazyVim starter the owner downloaded to `nvim/` that day, thirteen files with no `.git` folder of its own, not yet tracked, its `lazyvim.json` with no extra.
    Neovim was run on it once: `lazy-lock.json` pins 32 plugins, LazyVim at `stable` of 2026-11-08 among them, and they are installed under `~/.local/share/nvim/` (read 2026-12-07).
    This repo is at `~/.config`, so its `nvim/` is the config Neovim reads.
    What that LazyVim ships, read in its installed source the same day:
    - The explorer is Snacks explorer, under `<leader>e`, with git marks.
    - `<leader>gs` is `Snacks.picker.git_status()`: the changed files, each with its diff as the preview, `<Tab>` to stage one and `<c-r>` to restore one.
    - `<leader>gd` is `Snacks.picker.git_diff()`, the hunks one by one, and `<leader>gD` the same against `origin`.
    - `<leader>gg` is lazygit at the repo's top, bound only when `lazygit` is installed, as it is.
    - gitsigns marks the hunks in a buffer, with `<leader>ghd` for the file old and new side by side and `<leader>ghs` to stage a hunk.
    - It binds no Cmd key, so `cmd-e` and `cmd-g` meet nothing of its own.
    - It installs `tree-sitter-cli` by mason when the command is missing, and the parsers are built already.
    - No AI plugin is among the 32.

    Later the same day the owner turned on ten extras in `:LazyExtras`: `coding.mini-surround`, `coding.yanky`, `editor.dial`, `editor.harpoon2`, `editor.inc-rename`, `lang.json`, `lang.markdown`, `lang.toml`, `util.dot` and `util.mini-hipatterns`.
    `lazy-lock.json` then pins 41 plugins, none of them an AI helper, and none of the ten binds a Cmd key or a key of the two views, `<leader>e`, `<leader>gs`, `<leader>gd` or `<leader>gg` (read 2026-12-07).
    The extras are the owner's own and may change again: nothing in this work counts them or leans on one.
19. The shipped tab bar, `mods/tabs/main.js` at 0.1.20, is 157 lines.
    It draws the Files and Changes buttons between the `+` and the window buttons, one for each name in the shared `workspace.panels`.
    A press runs `layout.select` on `panel-body` and `layout.show` or `layout.hide` on `panel`, and the bar keeps each space's panel in its `localStorage` (read 2026-12-07).
    Nothing else opens either panel: no key, no palette entry and no other mod.
20. `keys.json` binds neither `cmd-e` nor `cmd-g`, in any section (read 2026-12-07).
    The file is not tracked.
    Herdr gives an untouched `keys.json` its new default shortcuts at an upgrade and leaves an edited one alone from then on (`AGENTS.md`).
    Whether this Mac's file is still the untouched one is not shown (open question 7).
21. What Herdr 0.1.20 offers, read in `herdr.d.ts` and `AGENTS.md` on 2026-12-07:
    - `terminal.open {argv, folder, place: "tab" | "right" | "down"}` starts a program in a new pane.
    - `terminal.park {terminal}`: "its pane goes, it keeps running"; `terminal.keep {terminal, place}` gives a running terminal a pane.
    - `panes()` is live and gives each pane's `title` ("what the program set"), `cwd`, `focused`, `zoomed` and `tab`.
    - A key bound to `<mod>.<command>` reaches a shown copy of that mod through `nextCommand()`.
    - A mod with a `link_handlers` rule in its `mod.json` and a `link.js` gets each Cmd-click on a matching path, with `path`, `line`, `column` and the clicked terminal's `tab`, when the layout's root names the mod in `link_handlers`.
    - A link handler shares `localStorage` with the views of its mod that have no props.
    - `exec` runs a program in the user's real environment, and `hc label` puts a label on a terminal.
22. Nine things this amendment stands on are not yet shown, and its first build step proves each in a scratch space before anything is built on it:
    1. A parked Neovim keeps running with an unsaved buffer, and `terminal.keep` with `place: "right"` gives it a pane at the right again.
    2. What a quit of the app does to a parked Neovim and to a shown one (a restart, so ask first).
    3. `panes()` gives Neovim's `titlestring` within a second of a change, and a mod draws again on it.
       If not, the mod asks Neovim for its view at each press and each change of focus.
    4. `exec("nvim", ["--server", <socket>, "--remote-expr", <expression>])` from a mod finds the mise shim and answers within 200 ms.
    5. A new pane can go at the right of the whole tab, at its full height, whatever its splits.
       If not, it goes at the right of the pane that has the keyboard.
    6. A label put on a terminal with `hc label` is read back in `terminals()`.
       If not, the mod keeps each tab's terminal in its `localStorage` and holds it against `terminals()`.
    7. `layouts/Ranch.json` without `panel` loads with no error, and the clicks saved for `panel` and `panel-body` do no harm.
    8. On `Ranch`, the link handler gets the path, line and column of a path an agent printed, and a click it passes goes to the system's app as before.
    9. ~~LazyVim's current release runs on Neovim 0.12.6, and what it needs beyond what is installed; its default explorer is Snacks explorer; diffview.nvim is kept up and runs on Neovim 0.12.~~
       ~~Each is read in the project's own docs at the build, not from memory.~~
       Shown 2026-12-07 in the installed source, but for one thing (assumption 18): how a line of Lua tells that the explorer or the git status picker is open, and puts the keyboard in one that is.
       That is read in Snacks' own docs and source at the build, not from memory.

    One that does not hold, and has no other way named above, stops the build for the owner's answer.
    What was seen of each goes in the decisions log.
    Shown 2026-12-07 at Task 40, each with its own entry of that day in the decisions log: things 3, 4, 6, 7 and 8 hold, thing 5 does not and its other way stands, thing 2 is seen, thing 9 is read and tried, and thing 1 holds but for a close, which does not end a hidden Neovim, so the mod ends it at the owner's answer.

From the 2026-12-22 amendment:

23. This Mac runs Neovim 0.12.6, and `nvim/lazy-lock.json` pins 41 plugins (checked 2026-12-22).
    Since Checkpoint I two commits of the owner's changed `nvim/`: `75cabb9` added `lua/plugins/markdown.lua` and `.markdownlint-cli2.yaml`, one set of markdownlint rules handed to the linter and the formatter by `--config`, and `bac0462` moved six plugins in the lock.
    `git/config` is tracked and sets no `safe.bareRepository`, and no `~/.gitconfig` exists, so with this repo at `~/.config` it is the global config git reads (checked 2026-12-22).
    Read the same day, in a Neovim with no config and in the installed source of the pinned plugins:
    - `./?.lua` leads `package.path` and `./?.so` leads `package.cpath`.
    - lazy.nvim's `local_spec` is `true` unless set: "load project specific .lazy.lua spec files".
    - LazyVim's `lang.markdown` extra gives Markdown and `markdown.mdx` the formatters `prettier`, `markdownlint-cli2` and `markdown-toc`, in that order, and Markdown the linter `markdownlint-cli2`.
    - conform takes `prettier` from a `node_modules` it finds for the file, before the one on `PATH`.
    - nvim-lint's `markdownlint-cli2` reads stdin, with `-` for its one argument, and conform's runs `--fix` on the file's own path, with no stdin; neither names a working folder.
    - Off Windows, Snacks' picker loads sqlite by the bare name `sqlite3` unless `picker.db.sqlite3_path` is set.
    - bufferline's `show_duplicate_prefix` is `true` and its `name_formatter` unset.
    - LazyVim's lualine has `LazyVim.lualine.root_dir()` in its section c: the last part of the root's path.
    - mason holds `markdownlint-cli2`, `markdown-toc`, `lua-language-server`, `taplo` and `vscode-json-language-server` among its eleven tools.
    - No file is at `/usr/lib/libsqlite3.dylib` on this Mac's disk, as macOS keeps its system libraries in the loader's cache (assumption 25, thing 4).
24. What the ship of Checkpoint I and the grill of 2026-12-21 found, each by a probe, and each shown again in the hostile scratch tree before its fix (Testing strategy):
    - The five routes of the ship, as its entry of 2026-12-17 in the decisions log has them: markdownlint-cli2 run in the tree, at a lint and at a save; a `prettier` the tree holds, at a save; an embedded bare repo's `core.fsmonitor`; `./?.lua` at the head of `package.path`; and a `%{}` in the root's name in lualine.
    - bufferline puts the parent folder's name before the name of buffers that share a name, and that prefix reaches the tab line with its `%` not escaped.
    - A tree's `.luarc.json` can name a plugin of lua_ls, code of the tree, and lua_ls then asks whether to trust and load it.
    - lazy.nvim reads a `.lazy.lua` of the working folder as a spec, which is code.
    - A file's modeline sets options, global ones among them, that stay for that Neovim's whole life.
    - A library named `sqlite3` and a `.so` named for a module are looked for by relative paths, the working folder among them.
    - Four names a tree chooses are drawn with their `%` escaped today: the branch in the status line, a file's name in the status line and in the tab line, and the name in the `herdr` module's title.
25. Five things this amendment stands on are inferred and not yet shown, and the build shows each before anything is built on it:
    1. The pinned working folder takes the tree out of the mise shim's search: `node`, which runs `markdownlint-cli2`, is a mise shim, and mise looks for its config from the working folder up.
    2. gitsigns never reaches its follow-up commands, which name a `--git-dir`, once git has refused its first command in an embedded bare repo; a named `--git-dir` is explicit, so `safe.bareRepository` would not stop one.
    3. bufferline calls `name_formatter` at each render, so a buffer that gains a sibling of its name gains its folder then, and loses it when the sibling goes.
    4. The system's sqlite loads by its absolute path on macOS, `/usr/lib/libsqlite3.dylib`, though no file is there on disk.
    5. The linter and the formatter behave on the full config as they did on the grill's `--clean` probes: the working folder, stdin, `--no-globs` and `--format`.

    One that does not hold stops the build for the owner's answer.
    What was seen of each goes in the decisions log.
    Shown 2026-12-22 at Task 60, with scratch things alone: each of the five holds (decisions log, the five entries of that day for Task 60).

From the 2026-12-25 amendment:

- **26.** Read or seen 2026-12-25 at the spec step, on Neovim 0.12.6, the 41 pinned plugins and git 2.54.0, in a scratch Neovim and in scratch copies of the config alone (decisions log):
  - Five language servers are on: bashls, jsonls, lua_ls, marksman and taplo.
    jsonls alone has a function for its command; the others name a bare program each.
  - The linters are `fish` and `markdownlint-cli2`, and the formatters `stylua`, `shfmt`, `fish_indent`, `markdownlint-cli2` and `markdown-toc`.
  - Neovim registers its loader of a file type's scripts before it reads `init.lua`, so an autocmd of the config on the same event comes second.
    With that loader taken off and put on again by `:filetype plugin off` and `:filetype plugin on`, the config's comes first.
    Seen at Task 87's build: those two move two orders more of Neovim's, so the build has `:runtime!` of the same scripts in their place (decisions log).
  - luv takes the code of a thread as a string too, so a wrap hands over a chunk that sets the paths and then runs the function, and gives back luv's own object.
  - At these pins blink.cmp and gitsigns start workers, each by `new_work`, and nothing calls `new_thread`.
  - A key that comes by `GIT_CONFIG_COUNT` ranks above git's files, one that says `all` among them.
  - lua_ls says nothing when the file `--configpath` names is missing, and goes on with the tree's own `.luarc.json`.
  - Neovim writes a line in its log, and says nothing, when the program of a language server is not on `PATH`.
- **27.** Three things this amendment stands on are not yet shown, and the build shows each before anything is built on it:
  - lua_ls can be kept from starting, with one notice, where its file does not hold what it must, and starts as before where it does.
  - The three test files, with `tests/scratch.lua` handing each Neovim of a case the tracked `git/config`, show no notice of git's.
  - The record of the sweep, every program a Neovim starts with the folder it starts in, misses none that is known to start: the linter, a formatter, a language server and git.

  One that does not hold stops the build for the owner's answer.
  What was seen of each goes in the decisions log.

From the 2026-12-26 amendment:

- **28.** Seen on Herdr 0.1.21 while the trial was made, in a scratch Herdr with real clicks and keys (decisions log):
  - A pane of a mod is opened by `pane.split {pane, direction, mod, props}`, is saved with its tab, and is in `panes()` with its `mod`, `tab`, `name`, `focused` and `zoomed`, and not with its props.
  - Copies of a mod with the same props share one `localStorage`, and all mods of a window share one global object.
  - A closed pane's room goes to its neighbour, and `terminal.park` takes effect after a `pane.split` that is made with it.
  - `pane.focus`, and a pane that has just been opened, send a mod's pane no word that it has the keyboard; `pane.go` does.
  - A key typed into a box of a mod passes the mod's own key handler first.
  - `hc send` takes the words that end a paste out of a text, and leaves its other control characters in.
- **29.** One thing is not yet shown: that a coding agent takes the comments as one message.
  They were sent to a program that says of itself that it is an idle agent, and it had them whole, in one paste with one Enter after it.
  The ship shows it with a real one, in a scratch space.

## Tech stack

- Herdr mods: JavaScript on gpui-kit, API in `herdr-app/herdr.d.ts` and `herdr-app/gpui-kit.d.ts`.
- The limits feed: `bash` and `jq` in `~/.claude/statusline.sh`, as its context feed is.
- Unit tests: `node --test` (Node 26, built in, no dependencies).
- Pointer and keys: `cliclick` (Homebrew) and `osascript` (System Events), wrapped by one tracked shell script.
  It reads `herdr-app status` with the `jq` macOS ships.
- Shell lint: `shellcheck` (Homebrew), on that script.
- From the 2026-12-02 amendment: a scratch Herdr on a home (`HERDR_APP_HOME`) and a herdr-core session (`HC_SESSION`) of its own, for the one proof of a vanished layout file; and on Windows, Herdr's `wsl` setting from herdr-app v0.1.19, the first release that reads it, with WSL and its Ubuntu distro.
- From the 2026-12-07 amendment:
  - Neovim 0.12 from mise, with LazyVim on lazy.nvim, its plugins pinned by `nvim/lazy-lock.json`.
  - Lua for the config and its `herdr` module.
  - What LazyVim ships and nothing added: Snacks explorer for Files, Snacks' git status picker for Changes, lazygit for commits, each as LazyVim's own key opens it (assumption 18).
  - `nvim --server <socket> --remote-expr`, the one way a mod speaks to a Neovim.
  - `stylua` for the Lua's format, as `nvim/stylua.toml` has it, from the copy LazyVim has mason install.
- From the 2026-12-22 amendment, nothing added, and settings of what is there:
  - `markdownlint-cli2` from mason, over stdin, with `--config`, `--no-globs` and, for the formatter, `--format`.
  - git's `safe.bareRepository`, and `GIT_CONFIG_GLOBAL` for the test of it.
  - Neovim's `package.path`, `package.cpath` and `modeline`; lazy.nvim's `local_spec`; Snacks' `picker.db.sqlite3_path`; bufferline's `show_duplicate_prefix` and `name_formatter`; a handler of lua_ls's request; lualine's section c.
    Corrected 2026-12-25 at Task 81: as built at Task 73, bufferline's own prefix stays on and no `name_formatter` is set; the function that makes the prefix, `component` of `bufferline.duplicates`, is wrapped, and `show_duplicate_prefix` is set, to `false`, only where that function is missing (decisions log, 2026-12-24, Task 73; plan, Open question 35).
  - The system's sqlite on macOS.

- From the 2026-12-26 amendment, nothing added:
  - Snacks' `explorer` and `files` pickers over the whole screen, for Files.
  - gpui-kit and gpui-base for the page, and git as it is installed, for all that is read and done there.
  - `hc send`, for the comments.

## Commands

All paths are relative to `~/.config`.
The blocks are bash and zsh syntax, as in the clone upkeep spec; fish does not run them.
No comment in a block holds a `'`.

```sh
# Unit tests: one run per folder. A folder with 0 tests fails, and every skip is printed.
(for dir in mods/spaces-cards mods/agents-context mods/usage upstream e2e; do
  out=$(node --test --test-reporter=tap "herdr-app/$dir/") && ! grep -qx '# tests 0' <<<"$out" \
    || { echo "$out"; echo "FAIL $dir"; exit 1; }
  echo "$dir: $(grep -x '# pass [0-9]*' <<<"$out")"
  grep '# SKIP' <<<"$out" || true
done)

# Load check, after every edit
for m in spaces-cards agents-context usage; do herdr-app check "herdr-app/mods/$m" || break; done

# Lint of the driver, after every edit of it (must print nothing)
shellcheck herdr-app/e2e/drive.sh

# Errors from files and mods (must list none)
herdr-app status
find herdr-app -name '*.error'

# See the window
herdr-app do layout.switch '{"name":"Ranch"}'
herdr-app shot "${TMPDIR:?}/herdr-v2.png"

# Narrow rail and back (macOS folds to 76)
herdr-app do layout.resize '{"id":"sidebar","px":76}'
herdr-app do layout.resize '{"id":"sidebar","px":268}'

# Once on each Mac, with the go-ahead of the owner (here: 2026-11-25)
brew install cliclick shellcheck

# Pointer and keys. Coordinates are points relative to the top left of the Herdr window.
herdr-app/e2e/drive.sh probe              # fails, naming the grant, until macOS lets the events through
herdr-app/e2e/drive.sh front              # Herdr to the front
herdr-app/e2e/drive.sh hover 120 110      # a move, sent whichever app is in front
herdr-app/e2e/drive.sh click 40 61        # this and each line below but away: only with Herdr in front
herdr-app/e2e/drive.sh rclick 120 110
herdr-app/e2e/drive.sh cmdclick 120 110   # a click with Cmd held, as a link in a terminal takes
herdr-app/e2e/drive.sh drag 120 110 120 200
herdr-app/e2e/drive.sh key ctrl 3         # one printable ASCII character, with ctrl, cmd, alt or shift held
herdr-app/e2e/drive.sh key enter          # return, no key held: only to an open dialog, or to an open menu, which runs its highlighted item, and nothing unless herdr-app status lists worktree, menu or prompt and none off the list but a toast, first and just before the send
herdr-app/e2e/drive.sh key esc            # escape, no key held: only to an open dialog or menu, and nothing unless herdr-app status lists worktree, menu or prompt and none off the list but a toast, first and just before the send
herdr-app/e2e/drive.sh type test/v2-check # printable ASCII only, and nothing unless herdr-app status lists worktree, menu or prompt and none off the list but a toast, first and just before the send: a control character, a return among them, or a character outside ASCII gets the usage line
herdr-app/e2e/drive.sh away               # another app to the front
```

`mods/usage` is in the unit test loop and the load check from the readout's first build step on.
Until that folder exists, both are run without it: a folder with 0 tests fails the loop.

`key` and `type` also send nothing while an app with a window in front of Herdr's has a focused window, or does not say: a launcher's panel takes the keys with Herdr still the app in front (decisions log, 2026-11-27).
A run that meets that stop looks again, and sends the key again once the window is gone.
The Window Server's windows on the cursor's level, the pointer while it rests and the menu bar's status indicator, are passed over, as the menu bar's two levels are: they take no keys, and the Window Server does not say whether one has the focus (decisions log, 2026-12-01).
The look that lists those windows names the app in front too, and `key` and `type` send nothing unless it names Herdr: the check at the start of a run is a moment older (decisions log, 2026-11-28).
`type` sends no text that holds a control character, a return, a newline, a tab or an escape among them, or a character outside ASCII: it prints the usage line and sends nothing.
A keystroke presses such a character as its key, so a return inside a text would confirm the dialog; `key enter` and `key esc` press the two a run has a use for (decisions log, 2026-11-28).
A keystroke of a character outside ASCII reaches Herdr as the key of the letter `a`, whatever the character (decisions log, 2026-12-01).
`key` with a modifier takes one printable ASCII character and gives the usage line for any other, a control character among them.
`type`, `key enter` and `key esc` ask `herdr-app status` themselves before anything else, and again as the last thing before the send, after the looks at the app in front and at the windows, and send nothing unless each answer lists an overlay a run drives keys into, by its name, from one list in `drive.sh` (decisions log, 2026-12-01, Task 24).
The list holds `worktree`, the New worktree dialog, `menu`, the space menu, and `prompt`, the Rename dialog, and a name goes on it only once `herdr-app status` is seen listing it with its overlay open.
A name is a mod's, so it lets through every overlay that mod draws: `worktree` Open worktree and Remove worktree too, `menu` the menu of a tab or a pane, and `prompt` the Rename dialog of each.
The space menu offers Remove worktree for a linked space, and there `key enter` closes the space and removes its checkout, with `--force` when it has changes or submodules, and in an open menu `key enter` runs its highlighted item: so a run opens a space menu only on a capture's card (decisions log, 2026-12-01, Task 24 ship).
A toast takes no keys, nor does a window as it opens, and a peek, which the status lists as `layout`, gives them to its own terminal: none of them is on the list, and neither is a toast mod of another name.
Nor is anything sent while the status lists, beside a listed overlay, one off the list other than a toast: a peek opened over the Rename dialog took its keys on this Mac, and the status does not say which overlay has them (decisions log, 2026-12-01, Task 24 review).
Nothing is sent either when the status fails or does not say: what says is one JSON object with a list of overlays whose entries are names, strings, alone.
A dialog a run saw open can close before its keys are sent, as one does on its return, and they would go to the focused terminal: the looks between the two asks take some 0.3 to 0.5 s.
One that closes after the second ask still has its key go to the terminal under it, in the some 0.15 s the send takes, as left at Task 24's build (decisions log, 2026-12-01).
`key` with a modifier asks nothing, as its keys are the `global` bindings.
`key` and `type` read the text by its bytes, whatever locale the caller has, so a run refuses what the tests see refused: printable ASCII is a byte from 32 to 126 (decisions log, 2026-11-28, Task 11 review, and 2026-12-01).
`click`, `rclick` and `drag` send no press unless the element at each of their points is Herdr's, by the accessibility hit test: a window of another app over the point takes the press with Herdr still the app in front (decisions log, 2026-11-28).
`cmdclick` is held to the same looks as `click`, and presses Cmd, clicks and releases Cmd in one `cliclick` call; when that call fails it releases Cmd once more, and says so when that fails too, as a Cmd left held turns the next keys into shortcuts, `cmd-q` among them (decisions log, 2026-12-07, Task 40).
`drag` then asks macOS whether the left button is up, lets go once more at its release point when it is still held, and fails, naming the held button, when it is held after that or macOS does not say: on this Mac a release `cliclick` sent did not take in some one drag of seven (decisions log, 2026-12-01).

Scratch repos and spaces for captures are staged and removed with the "Stage a capture" and "Remove a capture" lines of the [clone upkeep spec](../clone-upkeep/SPEC.md#commands).

From the 2026-12-02 amendment:

```sh
# The rename on this Mac: the clone carries the clicks and switches the window to ranch
herdr-app do layout.clone '{"name":"cards","as":"ranch"}'
cmp herdr-app/layouts/cards.json herdr-app/layouts/ranch.json   # the same bytes, before the delete

# The capital on this Mac, by the way the scratch proof of case picked: one clone,
herdr-app do layout.clone '{"name":"ranch","as":"Ranch"}'
# or through a scratch name, each file deleted once the window shows the clone made from it
herdr-app do layout.clone '{"name":"ranch","as":"ranch-move"}'
rm herdr-app/layouts/ranch.json
herdr-app do layout.clone '{"name":"ranch-move","as":"Ranch"}'
rm herdr-app/layouts/ranch-move.json

# After the move, with the file set to the bytes of cards.json
cksum herdr-app/layouts/Ranch.json                             # 2213421775 4327, the cksum of cards.json
ls herdr-app/layouts                                           # Ranch.json, and no ranch.json or ranch-move.json
jq -c .nodes herdr-app/layouts/.state/Ranch.json               # the three clicks; on this Mac the file is ranch.json (Behavior, Ranch)
herdr-app status                                               # layout Ranch, no errors
herdr-app do app.settings '{"section":"look"}'
herdr-app shot "${TMPDIR:?}/herdr-settings.png"                # the Ranch tile, checked, beside the shipped three
herdr-app do overlay.close

# The layout name and the old docs folder, left outside the docs (must print nothing)
git grep -n -I -E "card[s]\.json|[\"'\`]card[s][\"'\`]|card[s] layout|layout:card[s]|card-sidebar-v2" -- . ':!herdr-app/docs'

# Each line of the docs with the word, read one by one: one that names the layout says Ranch, unless it is dated
git grep -n -I -w cards -- herdr-app/docs

# Each line of the repo with ranch in lower case, read one by one: one that names the layout says Ranch, unless it is dated or names ranch as the old name
git grep -n -I -w ranch -- .

# The wsl key on this Mac: status and a shot before the edit and after it, then the zoom writer once
herdr-app status
find herdr-app -name '*.error'
herdr-app shot "${TMPDIR:?}/herdr-wsl.png"
# The two zoom lines have Herdr 0.1.20 write settings.json again in its own order, with or without the wsl key:
# read git diff -- herdr-app/settings.json after them, and put the file back
herdr-app do app.zoom_in
herdr-app do app.zoom_reset
jq -r .wsl herdr-app/settings.json                             # Ubuntu
```

The scratch Herdr's lines are the plan's: start a second Herdr on a scratch `HERDR_APP_HOME` and `HC_SESSION`, with scratch XDG paths as `hc --skill` asks of tests, show a scratch layout there and remove its file, restart that Herdr, and remove it all.
For the capital they show a scratch layout with a name in lower case, clone it by the first way of the move and by the second only when the first gives no tile Settings names with the capital, and read Settings > Look after each.
Each of them names the scratch home and session, and none reaches the live app.

From the 2026-12-07 amendment the unit test loop above takes `mods/tabs-nvim` as a sixth folder, and the load check takes `tabs-nvim` as a fourth mod.
Its own lines:

```sh
# The config: the plugins as lazy-lock.json pins them
nvim --headless "+Lazy! restore" +qa

# No AI helper among the plugins or the extras (must print nothing)
grep -inE 'copilot|codeium|supermaven|avante|codecompanion|tabnine|windsurf|sidekick' nvim/lazy-lock.json nvim/lazyvim.json

# A tab and its Neovim: the terminals that carry its label, and one terminal with its labels, then one question to a Neovim by its socket
hc ls --json --label "herdr.nvim=<tab id>"
hc get <terminal> --json
sock="$HOME/.cache/herdr-ranch-nvim/<tab id>.sock"
nvim --server "$sock" --remote-expr "v:lua.require'herdr'.go('files', '$PWD')"

# The layout: three places and no other
git diff -- herdr-app/layouts/Ranch.json

# The clone against the shipped tab bar: the two buttons and the imports, and no other line
diff herdr-app/mods/tabs/main.js herdr-app/mods/tabs-nvim/main.js

# No keys typed into a Neovim by the mod (must print nothing)
grep -rn 'remote-send' herdr-app/mods/tabs-nvim

# The two keys and no other change: a copy before the edit, a diff after it
cp herdr-app/keys.json "${TMPDIR:?}/keys-before.json"
diff "${TMPDIR:?}/keys-before.json" herdr-app/keys.json

# No shipped file edited (must print nothing)
ls herdr-app/mods herdr-app/layouts | grep -e '-edited'
```

The headless run of the `herdr` module's tests, the health check and the format check are the plan's lines, written once the first build step has read the docs of each (assumption 22).
Settled 2026-12-07 at Task 40, in the plan's "A scratch Neovim": `hc ls --json` prints no labels, so the two lines above ask by the label and for one terminal, and the config's line, `nvim --headless "+Lazy! restore" +qa`, is run through `scratch_nvim` alone, never on the owner's Neovim data (decisions log).

From the 2026-12-22 amendment:

```sh
# The hardening on the tracked config: a hostile scratch tree under /tmp that the test makes and removes
nvim --clean --headless -l nvim/tests/harden.test.lua

# The herdr module, its 83 cases, on the shared harness
nvim --clean --headless -l nvim/tests/herdr.test.lua

# The tracked git config, read as the global one (must print explicit)
GIT_CONFIG_GLOBAL="$PWD/git/config" git config --global --get safe.bareRepository

# A route walked live, before any fix and after the phase: a Cmd-click on a path of the hostile tree, printed in a scratch space
herdr-app/e2e/drive.sh cmdclick 120 110

# Nothing of the tab bar's clone and no rule of markdownlint changed since the amendment began (must print nothing)
git diff --stat bac0462 -- herdr-app/mods/tabs-nvim nvim/.markdownlint-cli2.yaml
```

The repo's own checks run the three test files of `nvim/tests/` through `scratch_nvim`, by the lines of "A scratch Neovim" of the plan, which take `harden.test.lua` as a third file and this amendment's Lua into the format check.
A commit that changes `nvim/lazy-lock.json` is made only after those lines pass on the new lock (Boundaries).
How a hostile scratch tree is staged for a live check and removed, and how a save is asked of a live Neovim, are the plan's lines.

From the 2026-12-25 amendment the lines are those of the 2026-12-22 amendment, with one more, and the lines of the sweep are the plan's:

```sh
# What this amendment changed outside the documents: files of nvim/ alone, and neither the lock, the extras nor the rules
git diff --stat 8148bcb -- . ':!herdr-app/docs'
```

From the 2026-12-26 amendment the unit test loop takes `mods/changes-review` as a seventh folder, and the load check takes it as a fifth mod.
Its own lines:

```sh
# The page: its rules and its git, on real scratch repos, and that it loads
node --test herdr-app/mods/changes-review/
herdr-app check herdr-app/mods/changes-review

# Reads run nothing a config names: the three switches, each on the line that has it
grep -nE 'core.fsmonitor=false|no-ext-diff|no-textconv' herdr-app/mods/changes-review/git.js

# Neovim is asked for no view of the changes any more (must print nothing, once the build has taken it out)
grep -nE 'changes *=|git_status|"Changes"' nvim/lua/herdr/init.lua nvim/lua/herdr/view.lua

# What this amendment changed: nvim/, the two mods, .gitignore and the documents, and no lock, extra, rule or layout
git diff --stat 74affda
```

From the plan step of 2026-12-26: the line of the 2026-12-22 amendment that holds `herdr-app/mods/tabs-nvim` and the rules of markdownlint to `bac0462` prints the clone from here on, as this amendment changes it; the last line above holds the rules in its place.

## Project structure

```text
herdr-app/
  docs/ranch/SPEC.md               this file, moved from docs/card-sidebar-v2/ by git mv
  docs/ranch/plan.md               plan and task list, moved with it
  layouts/Ranch.json               the layout: the bytes layouts/cards.json had, cloned_from main 0.1.18, with one block more than main: usage, between sidebar-lists and sidebar-footer
  settings.json                    the owner's settings, tracked, with "wsl": "Ubuntu" for Windows
  mods/spaces-cards/
    main.js                        two-line card, chevron, fold, roll-up, reveal
    model.js                       line 2 by kind, tooltip, group keys, hidden rows, roll-up, reveal decision
    model.test.js
  mods/agents-context/             unchanged
  mods/usage/
    mod.json                       place "none"
    main.js                        the view: header, limit rows, rail cell, tooltip; reads the feed, sizes its block
    model.js                       pure: the judge of readings, the limits shown and their order, labels, a limit's row, reset texts, bands, rows and height, the rail cell, tooltip lines
    model.test.js
    statusline.fixture.js          one real status line input, trimmed to the fields read
    statusline.test.js             from 2026-12-08: when the real status line script writes the limits feed, run on a scratch home
  docs/clone-upkeep/SPEC.md        names the usage block as a local addition of the layout
  e2e/
    drive.sh                       pointer and key driver over cliclick and osascript
    drive.test.js                  node --test; drive.sh against stub cliclick, herdr-app and osascript on PATH

~/.claude/statusline.sh            not tracked, stays there: the two feeds and what it drops of them, and a line of the model, the agent when one is named, and the effort
~/.cache/herdr-usage/limits.json   not tracked: the limits feed
```

The repo's `.gitignore` adds `e2e/` with only `drive.sh` and `drive.test.js`.
`README.md`'s `herdr-app/` line names `e2e/` among what is tracked and links this spec.
`.gitignore`'s rule for the tracked mods gains `mods/usage/` beside the two clones.
Its files are `.js` files and `mod.json`, which the rule for the inside of a tracked mod already takes, the kept input among them as a `.js` module.
`README.md`'s `herdr-app/` line names the `usage` mod beside the two clones.

From the 2026-12-02 amendment `mods/spaces-cards/` keeps its name, and `layouts/cards.json` and `docs/card-sidebar-v2/` are gone.
`.gitignore` takes `layouts/Ranch.json` in place of `layouts/cards.json`, and its comment on `e2e/` names `docs/ranch/SPEC.md`.
`README.md`'s `herdr-app/` line names the `Ranch` layout and links `docs/ranch/SPEC.md` as the Ranch spec, the spec of the layout and its setup, and the WSL phase adds a Windows note (Behavior, Windows).

From the 2026-12-07 amendment:

```text
nvim/                              the LazyVim starter with the owner's extras, tracked, with four things of this work
  init.lua                         the starter's: starts config.lazy; from 2026-12-22 it runs lua/harden.lua first
  lazyvim.json                     the extras the owner turned on
  lazy-lock.json                   the pinned plugins
  stylua.toml, .neoconf.json, .gitignore, LICENSE
  README.md                        the starter's lines, with a part on the herdr module and the two keys
  lua/config/                      the starter's lazy.lua, options.lua and keymaps.lua; autocmds.lua gains one line that starts the herdr module; from 2026-12-22, with Phase K, lazy.lua gains local_spec = false
  lua/plugins/example.lua          the starter's, which loads nothing
  lua/herdr/init.lua               the herdr module: go, open, the title
  lua/herdr/view.lua               pure: the view from what is open, the text of the title
  tests/view.test.lua              the pure rules, with no config
  tests/herdr.test.lua             headless, in a scratch repo
herdr-app/
  layouts/Ranch.json               three places changed: the tab bar's mod, the panel gone, link_handlers
  mods/tabs-nvim/
    mod.json                       place "none", cloned_from tabs 0.1.20, the link rule
    main.js                        the shipped tab bar, its two buttons led to Neovim
    clone.test.js                  main.js held to its snapshot but for its own lines; no shipped tabs name in the mod's code
    nvim.js                        the herdr calls: find, start, show, hide, ask, and the mod's commands, a link handed over among them
    nvim.test.js                   nvim.js in Node, with a stand-in for the herdr module
    model.js                       pure: the press decision, the folder, the socket's path, the expression and its quoting, the view from a title, the link decision, the lights of the two buttons
    model.test.js
    link.js                        handleLink: asks model.js, looks for the file, hands the click to the shown tab bar
    link.test.js                   link.js in Node, with the same stand-in
  upstream/mods/tabs/              main.js and mod.json, the shipped tab bar the clone was made from
  upstream/drift.js                takes the third clone
  docs/clone-upkeep/SPEC.md        names tabs-nvim as a third clone, and the layout's three places as local changes
  keys.json                        not tracked: gains two lines on this Mac

~/.cache/herdr-ranch-nvim/         not tracked: one socket a tab
```

`.gitignore`'s rule for the tracked mods gains `mods/tabs-nvim/`, and its rule for the snapshots gains `upstream/mods/tabs/`.
Nothing in `.gitignore` hides `nvim/`; the build reads `git status` to show so.
Corrected 2026-12-07 at the plan step: one rule does, `herdr/` at line 63, written for the retired folder at the repo's top, which hides `nvim/lua/herdr/` too; it becomes `/herdr/`, and the pictures of `upstream/mods/tabs/` are let through as well (decisions log).
`README.md` gets its `nvim/` line back, and its `herdr-app/` line names `tabs-nvim` beside the other mods.

From the 2026-12-22 amendment:

```text
nvim/
  init.lua                         its first statement runs lua/harden.lua; then the starter's line, which starts config.lazy
  lua/harden.lua                   before any plugin: package.path and package.cpath kept to their absolute entries; with Phase K, modeline off
  lua/config/lazy.lua              with Phase K: the starter's, with local_spec = false in what it hands lazy.nvim
  lua/plugins/markdown.lua         the owner's of 75cabb9, now this work's too: Markdown's linter and formatters
  lua/plugins/harden.lua           the plugin fixes: lualine's root name; with Phase K, bufferline's names, lua_ls's trust request, Snacks' sqlite path
  .markdownlint-cli2.yaml          the owner's one set of rules, not changed, and the only one that applies
  README.md                        its Tests part names the third test file and the harness; with Phase K, a part on the hardening, with the list of what is known and not closed
  tests/scratch.lua                the harness the two config tests share: a scratch folder, a repo, the config's Neovim and how to ask it
  tests/herdr.test.lua             its 83 cases, on the shared harness
  tests/harden.test.lua            a hostile scratch tree, and a case for each way in
git/
  config                           gains safe.bareRepository = explicit, and nothing else
```

So two lines of the 2026-12-07 tree no longer hold as first written, and each has its date there: `init.lua` is the starter's with one statement before its line, and `lua/config/lazy.lua`, with Phase K, the starter's with one option more.
Tagged 2026-12-23 at the review of Checkpoint J: a line of this tree that holds with Phase K alone says so, as Phase J's commit comes first (decisions log).
`lua/config/options.lua`, `keymaps.lua` and `autocmds.lua` stay as they are, and so do `lazyvim.json`, `lazy-lock.json` and `lua/plugins/example.lua`.
Nothing under `herdr-app/` changes but these documents.
Nothing in `.gitignore` changes: the new files are under `nvim/`, which no rule hides, and `git/config` is tracked.
Corrected 2026-12-22 at the plan's approval: the first statement of `init.lua` is a `dofile` of `lua/harden.lua` by its path in the config folder and no `require`, and `git/config` gains the line of its section `[safe]` with the key under it, as the file has no such section (decisions log).

From the 2026-12-25 amendment:

```text
nvim/
  lua/harden.lua                   gains the threads' search paths, the four providers off, git's key with its notice, and the scripts of a file type held back
  lua/plugins/harden.lua           gains jsonls by its bare name, and lua_ls started on lua_ls.json
  lua_ls.json                      new: the two settings of lua_ls that rank above a tree's .luarc.json
  README.md                        its part on the hardening: the fixes added, "Found since, and not closed" emptied
  tests/scratch.lua                hands each Neovim of a case the tracked git/config
  tests/harden.test.lua            a case for each fix and each closed state; its generic guard widened
```

`init.lua`, `lua/config/`, `lua/herdr/`, `lua/plugins/markdown.lua`, `lazyvim.json`, `lazy-lock.json` and `git/config` stay as they are.

From the 2026-12-26 amendment:

```text
herdr-app/
  mods/changes-review/             new, a mod of its own: a pane, "place": "none"
    mod.json
    main.js                        the view: what is on the page, clicks, keys, and what they do
    parts.js                       how each row and bar looks, by the theme's colors
    model.js                       pure: the rows and their heights, wrapping, folds, viewed marks, comments, their message, what stands out
    diff.js                        pure: git's patch read, words that differ, one hunk as a patch, hidden characters
    tokens.js                      pure: the colors of code
    git.js                         what is asked of git, with the program that runs it handed in
    *.test.js                      for model, diff, tokens and git, the last on real scratch repos
    *.svg                          its five pictures
  mods/tabs-nvim/
    main.js                        one line more: the button IDE
    ide.svg                        its picture
    nvim.js, model.js              Changes as a pane, the right half's two tenants, IDE, the file handed over
nvim/
  lua/herdr/init.lua, view.lua     Files as a tree or a list, IDE, and the view changes gone
  tests/herdr.test.lua, view.test.lua
  README.md                        its part on the module

~/.cache/herdr-ranch-discarded/    not tracked: what was discarded from the page
```

`.gitignore`'s rule for the tracked mods gains `mods/changes-review/`.
`README.md`'s `herdr-app/` line names the mod, and `docs/clone-upkeep/SPEC.md` says that `tabs-nvim` has three buttons; `changes-review` is no clone, so that upkeep has no part for it.
From the plan step of 2026-12-26: `README.md`'s `nvim/` line, which says two views, changes with it.
From Checkpoint M, 2026-12-27: `main.test.js` is a fifth test file of `changes-review`, on the page itself with stand-ins for Herdr, so the folder has 17 tracked files.
`layouts/Ranch.json`, `keys.json`, `nvim/lazy-lock.json`, `nvim/lazyvim.json` and `git/config` stay as they are.

## Behavior

### Space card (`spaces-cards`)

One card per shown space, exactly two lines, about 44px.
Every card has the same height: nested cards, cards with nothing on line 2, cards at any width.
Nothing on a card wraps.

| Line | Left | Right |
| --- | --- | --- |
| 1 | Chevron (see Worktree groups), title | `+N` chip, hover `+`, state slot |
| 2 | Directory, branch glyph + branch, dirty mark, ahead/behind | Context % |

Line 2 by kind of card:

| Card | Line 2 left |
| --- | --- |
| A repo space, not nested (its own checkout, or a worktree space whose repo's own checkout is not open) | repo name, branch glyph + branch, dirty mark, ahead/behind |
| A nested worktree space | branch glyph + branch, dirty mark, ahead/behind |
| A space outside any repo | folder name only (Herdr's name for it: `~` at home) |
| A place git has not answered for yet | folder name only, until git answers |

- The repo name is the one the first round's line 1 showed (a hidden bare repo `<project>/.bare` reads as the project).
- `main` and `master` are shown; a detached head reads "detached".
- The title is one line with an end ellipsis.
- The branch keeps its middle ellipsis.
- When line 2 runs out of width, the branch shrinks first, down to its glyph and an ellipsis; then the directory shrinks, down to an ellipsis.
  The dirty mark, ahead/behind and context % never shrink.
- On line 1 the title is the only part that shrinks; the chevron, chip, `+` and state slot never do.
- No avatar letter and no agent program icon on the card.
- The state slot is the first round's, unchanged:

| Status | Shows |
| --- | --- |
| blocked | "Needs you" pill |
| working | spinner + elapsed since the earliest `working_since` (`3m`) |
| done | "Done" with a dot |
| idle, or no agent | age of the latest change (`just now`, `5m`, `2h`, `3d`); blank until something changes after an app start |

- The title chain is the first round's, unchanged: the typed name, the telling title of the most recently active agent, the readable branch, the folder name.
  It is kept when it repeats line 2: a space outside a repo with no agent and no typed name shows its folder name on both lines.
- The `+N` chip and the hover `+` behave as in the first round: same counting, same dialogs, same place relative to the state slot, the `+` takes room only while it shows.
- Tooltip, one line each, in this order, any line with nothing to say left out: full title, folder path, full branch, agent program names (each once, comma separated), context tokens line.
  Every text is one plain line of at most 200 characters, as in the first round.
- A nested card is indented as in the first round.
- The shown space's card has the raised background.
- Click selects, right-click opens the shipped space menu, drag reorders within a machine, as in the first round.
- The card's tooltip does not draw over the space menu opened from the card.
- A card that opens the space menu, Open worktree or New worktree gives up its `+` as the overlay opens; the `+` is back at the first move a card hears.
- The card that has the pointer gives it up too when the list scrolls under a pointer that rests, to the shown card or by the wheel, within a quarter of a second; the `+` is back at the first move a card hears.
- A click on the chevron, the `+N` chip or the `+` is taken from its press and its release, kept by the mod, so a drawing of the cards between the two does not lose it.
  The press ends at the first release anywhere in the window, and clicks the control only when that release is on it, so a press let go elsewhere leaves nothing for a later release on the control.
- Order rules are the first round's (`visualOrder`, `plannedMoves`): worktree spaces under their repo's, spaces outside a repo after the repo spaces of their machine.
- `space.colors` upkeep stays: the cards no longer draw the color, but the shipped `spaces` and `picker` mods read it.

### Worktree groups

A group is a repo card with nested worktree cards under it, as `visualOrder` nests them.

- The parent card carries a chevron at the left of line 1: `▾ N` when expanded, `▸ N` when folded, N being the number of nested cards under it in both states.
  It is dim text with no pill, so it does not read as the `+N` chip.
- Any other card has no chevron, and its title starts at the card's left edge.
- Click on the chevron toggles the group; it neither selects nor drags the card.
- Default expanded.
- The fold is kept per machine and repo: the space's machine (empty for this computer) and the repo's common git folder.
  It is saved in the mod's `localStorage`, so it comes back after a reload and a restart.
  The fold of a repo with no open space is kept, so the group comes back as it was left.
- A folded group draws only its parent card, which rolls up itself and its hidden cards:
  - status: the most urgent (blocked, then done, then working, then idle);
  - working elapsed: from the earliest `working_since` among the group's working tabs;
  - idle age: from the latest change among the group;
  - context %: the highest reading among the group's agents, and the tooltip's context line describes that reading.
- Line 2's git facts and the `+N` chip stay the parent's own.
- A child going blocked does not unfold its group; the roll-up shows it.
- When the shown space changes to a space in a folded group, by any route (`ctrl-N`, `space.next`, a click in the agents list, a toast, a command), that group unfolds, the fold is saved that way, and the list scrolls to the card.
  The decision is made when the shown space changes, so a group folded while one of its spaces is shown stays folded, and the parent card takes the raised background in that space's place.
  A click on a chevron makes that decision first when no drawing has made it since the shown space changed, so a fold made just after the change stays folded.
  A group that opens so gives up the pointer, as a drop does: the cards it brings in move the others, and the `+` is back at the first move a card hears.
- Folding moves nothing: the real space order is unchanged, `ctrl-N` still counts every space, and the visible cards may skip numbers.
- A folded parent drags as one card and its spaces follow it by the existing nesting moves.
  A drop just below a folded parent lands after its hidden spaces.
- The narrow rail is not folded.

### Usage readout (`usage`)

A mod of its own, `usage`, in a block of its own between `sidebar-lists` and `sidebar-footer`.
It is for pacing at a glance: how full each Claude Code limit is, and when it resets.
It shows the limits and nothing else: no tokens by model and no totals (decisions log, 2026-11-29, the owner's ruling).
It shows Claude Code only, for this account, from data on this computer.
It has no click action, no fold control, no menu, no command and no key.
`spaces-cards` and `agents-context` are not touched.

The block in `layouts/Ranch.json`, the only change to that file:

```json
{ "id": "usage", "type": "block", "content": { "mod": "usage" }, "size": { "px": 0 } }
```

The full view, at 160px and wider, top to bottom:

| Row | Left | Right |
| --- | --- | --- |
| Header | "Usage", dim, in the size, weight and left edge of the Spaces and Agents headers | |
| One per limit held, `5h` and `Week` first | label, bar, percent | its reset text, dim (`2h 14m`, `Tue 09:00`) |

- A limit is whatever the feed's `rate_limits` names in the expected shape (Limits data).
  Today Claude Code's status line input names two for this account, `five_hour` and `seven_day` (all models), and no per-model limit (decisions log, Task 12).
  One it names later, a per-model weekly one for example, gets a row by itself with no code change.
- The rows' order is `five_hour`, then `seven_day`, then any other by its key, a to z.
- At most six limits have a row, the first six in that order.
  A feed that names more is not expected, and the rest are passed over, in the rail and the tooltip too.
- The labels are made by rule from the keys.
  `five_hour` is `5h`, and `seven_day` is `Week`.
  A key `seven_day_<name>` reads as the name with a capital and its underscores as spaces, so `seven_day_opus` is "Opus".
  Any other key reads as itself with a capital and its underscores as spaces.
  A label too long for the room 12 characters take ends in an ellipsis.
- The label column is as wide as the longest label shown, so the rows line up: labels, bars, percents and reset texts each start and end at the same points in every row.
- The bar is thin and drawn: a track with a fill as wide as the percent, and no block glyphs.
- The percent is the reading rounded to a whole number.
- Bands are `agents-context`'s `bandColor`, on the rounded percent, for the fill and the percent alike: the theme's dim, `#ffaf00` from 70, `#ff5f5f` from 90.
- The reset text goes by the time left alone, which gives the two known limits what they had.
  Under 24 hours it is the time left: `2h 14m`, under an hour `14m`, under a minute `<1m`.
  From 24 hours up to 7 days it is the weekday and 24 hour local time (`Tue 09:00`).
  Beyond 7 days it is the day and month (`12 Dec`).
- No tokens and no dollars.
- Nothing in the readout wraps, and its colors are `theme()`'s but for the two band colors.
- While a reading is held it redraws every 30 s, so the time left, the `-` of a limit whose reset has passed and the age in the tooltip move with no new reading.
  With nothing held there is nothing to move, and it asks for no redraw.

What shows, by what the data holds:

- A limit has a row once the feed has named it, and keeps it until 8 days past its own reset (Limits data).
  One the feed never named has none.
- A limit whose own `resets_at` has passed reads `-` where its percent was, with an empty bar and no reset text, until a new reading comes.
  It never reads 0%.
- The header shows whenever a row does.
- With nothing to show, the block has no height, and the lists reach the footer as they do today.

The mod sizes its own block with `layout.resize`.
The header is 30 high and each row 20, with 8 of room under the last row, and the block is as tall as their sum: 78 with two limits, 58 with one.
It never scrolls, and leaves no room but those 8.
Whenever the block's size in `layout()` is not that sum, the mod sets it, so a start, a reload and an edit of the layout file each end at the right height.
The app keeps that size outside `layouts/Ranch.json` (assumption 8), so sizing never changes the tracked file.
`herdr-app check` resizes nothing: the mod asks `checking()` first.
The spaces list and the agents list share what is left, at 3 / 2 as before.

The rail (sidebar under 160px) is one cell, 34 high: the fullest of the limits shown as a rounded percent, in its band color.
It has no header, no label, no bar and no reset text.
A limit that reads `-` is passed over; with every limit at `-` the cell reads `-`; with no limit held there is no cell and no height.

One tooltip covers the whole readout, in the full view and in the rail.
It has one line per limit shown, in the rows' order, and nothing else:

- A limit with a reading: its percent as given, its reset as a local date and time, and the age of its reading (`5h: 41.5%, resets Sun 29 Nov 14:32, read 14m ago`).
- A limit that reads `-`: that no reading has come since its reset, and when that was (`5h: no reading since its reset, Sun 29 Nov 14:32`).

The age reads `<1m`, `14m`, `2h 5m`, and from a day on `3d 4h`.
Every line is one plain line of at most 200 characters, as on the cards, by how it is made: a label comes from a key of at most 32 plain characters.
The tooltip writes a label whole, where its row ends a long one in an ellipsis.

#### Limits data

- The source is the input Claude Code hands `~/.claude/statusline.sh` (assumption 6).
  The script stays where it is, untracked.
- It gains one write: the `rate_limits` it was given, as given, and `written_at` in epoch milliseconds, to `~/.cache/herdr-usage/limits.json`.
- The write is dumb: the script compares nothing and keeps nothing.
  So it writes whatever limits the input names, and a further one reaches the feed with no change to the script.
  Corrected 2026-12-08, as a fix, at the owner's word: the script writes only what a session has just heard, and keeps one number for each session to tell (decisions log).
  Claude Code hands every run of the status line the limits of the session's last answer, the redraw of an idle session among them, and a write of those is no newer for being made now.
  The number is the input's `cost.total_api_duration_ms`, the time the session has spent waiting on the API, which moves with every answer and with nothing else; it is kept, as the last run was given it, in `~/.cache/herdr-usage/seen/<session id>`.
  A run writes the limits when its number differs from the one kept, and keeps the new one whether the input names limits or not.
  A session with none kept is seen for the first time and writes nothing: when it last heard is not known.
  The session id becomes a file name, so an id that is not 1 to 64 letters, digits, `-` and `_` writes and keeps nothing, as an input does that names no such number.
  What is kept of a session goes 8 days after it was written, `-mmin +11520` as the prune: a session seen again after that is seen for the first time.
  The script still compares no reading with another's.
- It is made as the script's context feed is: under `umask 077`, to a temp file in the same folder and a rename over the feed, in a subshell that prints nothing, so a failure stops nothing else in the script.
  Sessions write at the same time, so each run has a temp file of its own, made by `mktemp`, where the context feed has one name per terminal: two writers never share a file, and the feed is always one whole write.
  A trap takes the temp file of a run that fails or is stopped before its rename.
- It is made from every Claude Code session, in a Herdr terminal or not.
- An input that names no rate limits, that is not one JSON value, or that `jq` cannot read, writes nothing and leaves the feed as it is.
  The feed is every session's, so one session with nothing to say must not take away what another wrote.
- The context feed is held to one JSON value too, from 2026-11-30: an input of two values, or an empty one, is to it as input `jq` cannot read.
  One value the filter cannot take is to it the same: a `model` that is a string, or a token count that is one.
  Such an input removes the terminal's context feed, where it leaves the limits feed: the context feed is one terminal's own, and no number beats a stale one (decisions log, 2026-11-30, Task 22 review, owner's answer).
  An input of one value writes what it wrote before.
- The mod reads the feed every 5 s, and is the judge.
- A limit is a key of the feed's `rate_limits` object that is a plain name: lower case letters, digits and underscores, 1 to 32 characters, the first a letter or a digit.
  A key of any other kind is passed over.
- The judge works per limit.
  For each limit it holds one reading: of the held one and the feed's it keeps the one with the later `resets_at`, and of two with the same `resets_at` the one with the higher percent.
  The reason: an idle session that reruns its status line writes the reading it last got, which may be older than another session's.
  Corrected 2026-12-08, as a fix, at the owner's word: of the held reading and the feed's the judge keeps the one written later, whatever the percent and the `resets_at` of each (decisions log).
  The reason of the old rule is gone at its source: an idle session that reruns its status line writes nothing now, so a write is as new as its `written_at` says.
  And the old rule was wrong twice: a percent falls inside one window when the limit itself is reset or raised, and an idle session's older reading can be the higher one.
  A feed read again is no later write, and changes nothing.
- A feed counts only in the expected shape, as the context feed does: for each limit a percent that is a number from 0 to 100 and a `resets_at` that is a number above 0, and a `written_at` that is a number not after now.
  A limit of any other shape is no reading; the other limits still count.
- A `resets_at` more than five weeks after its `written_at` is no reading either.
  The later reset wins, so one far reset, seconds given as milliseconds for one, would be held for good and keep every true reading out.
  From 2026-12-08 the later write wins, and the bound stays for what is left of its reason: a reading is held until 8 days past its reset, so a far one would be held long after its limit was last named.
  Five weeks is past the longest window a limit is known to have; a limit with a longer one would get no row, and the bound would be raised for it.
- A held reading is dropped once its reset passed more than 8 days ago, with a feed or with none, so a limit the source stops naming leaves by itself.
  No more than the six limits that have a row are held.
  After 8 days and more with no Claude Code session, the readout is empty until the next reading.
- A kept reading carries the `written_at` of the write that first gave it, which is the age the tooltip shows.
  The same reading written again does not make it younger: the writer may be an idle session.
  Corrected 2026-12-08: a reading carries the `written_at` of the last write that gave it, as each write is a session's fresh answer, so the tooltip's age is the time since any session last heard.
- The held readings are in the mod's `localStorage`, keyed by the feed's path, so they come back after a reload and a restart.
  They are read back by the judge's own rules: a stored reading it would not take or hold today is dropped.
  Of a stored reading its three numbers are read, and nothing else stored beside them is held or written back.
- The judge is pure, in `model.js`, tests first.
- The same edit of `statusline.sh` drops the files older than 8 days from `~/.cache/herdr-context/`: the context feed of a terminal that is gone is never read again, and nothing removes it today.
  The line is `-mmin +11520`, 8 days in minutes: a file goes in the first second past 8 days.
  `find` counts a begun minute as a whole one whatever `COMMAND_MODE` is, where it counts days one way for each: as `legacy`, `-mtime +7` took a file of 7 days and an hour (decisions log, 2026-11-30, Task 22 review).
- A run that is killed between `mktemp` and its rename leaves its temp file, and no later run has its name.
  So each write first drops the `.limits.*` files older than a day from `~/.cache/herdr-usage/`, `-mmin +1440`, and nothing else there: no folder, and no file one folder down (decisions log, 2026-11-30).
- The line the script prints is the model, the agent in brackets when one is named, and the effort, in one color, and no more: the sidebar shows the context and the limits the line showed (owner's rulings, decisions log, 2026-11-30).
  Each of the three is a field of the input, and a field counts only when it is a string that is not empty once its control characters, code points 0 to 31 and 127 to 159, are taken out.
  Those of 128 to 159 are among them from the ship of Task 22: one of them starts an escape with no ESC before it, in a terminal that reads them so (decisions log, 2026-11-30, Task 22 ship).
  So nothing in a name reaches the terminal as an escape, and any other text is printed as it is, a `-` and a backslash among it.
  A letter that changes the direction of the text, one with no width, and a name of any length are printed as given: they change what the line looks like and run nothing.
  The model is `model.display_name`, else `model.id`, else `?`, so an input that is a JSON object always has a line.
  The agent, `agent.name`, follows a space in brackets when it counts, and the effort, `effort.level`, follows ` | ` when it counts: `Test (scout) | high`.
  The line ends with no newline.
  Input that is not one JSON object, or that `jq` cannot read, prints nothing, on either stream.
  The script ends with status 0 whatever a feed or the line met, a closed output among it.
  It stays Claude Code's status line command, as that is what hands it the input both feeds are made of.

The limits of this design, accepted in the grill:

- A reading moves only when a Claude Code session on this computer gets a response.
- A percent that falls inside one window shows only after that window resets.
- ~~The totals miss what other machines used.~~
  Dropped 2026-11-29 with the totals (decisions log).

One more follows from the one feed file and is noted at the spec step: a reading that another session's older one overwrites before the mod's next read is missed until it is written again.

One more follows from the prune and is noted at Checkpoint D's review: the script cannot tell a terminal that is gone from one that is idle.
A live terminal whose session has not drawn its status line for 8 days loses its context feed file, and its context readout with it, until that session's next status line.

#### Totals data

~~The week's tokens by model, summed from the transcripts under `~/.claude/projects` by a Node scan the mod ran.~~
Dropped 2026-11-29 at the owner's ruling: the readout shows limits only (decisions log).
The scan was built and tested in Tasks 15 and 16 of the plan and then removed, with nothing of it committed.
The decisions log's entry of Task 15 stands as the record of what it was.

#### Captures

- The block has one prop, `feed`: the feed's path, and the real one by default.
- A capture shows a scratch layout whose `usage` block points at a made-up feed file.
  It never touches the real feed or the readings held from the real feed, as those are keyed by the feed's path.
- No number is forced by editing code.
- There is no `projects` prop, and no transcript is read by anything in this work.

### Ranch

From the 2026-12-02 amendment the layout is `Ranch`, `layouts/Ranch.json`, and Settings > Look names its tile "Ranch", as it names the shipped ones "Herdr", "Terminals" and "Herdr 98".
The tile reads the file's name as it is, as a layout file has no field for a name of its own (assumption 16).
Its file has the bytes `layouts/cards.json` had, `cloned_from` main 0.1.18 among them, so its blocks, mods and look are those of `cards`.
No `cards` is left: no layout file, no alias, no key section, and no line an agent runs or obeys, in this repo or in this Mac's `herdr-app/` beyond the app's own state.
Nor is `ranch` left, the name from the rename's clone to the capital, but in a dated line or a line that names it as the old name.
`mods/spaces-cards/` keeps its name, and `docs/ranch/` and its links stay lower case.

This Mac moves by `layout.clone` from `cards` to `ranch`, which copies the file and its clicks and switches the window to `ranch`.
The copy is held to the bytes of `cards.json`: if the clone writes others, `cloned_from` among them, the file is set to the bytes of `cards.json`, and the clicks are read again after.
The clicks are the three of `cards`: `panel` at 646px, `panel-body` on `changes`, and `usage` at 78px.
A click lost on the way is set again by its command, `layout.resize` or `layout.select`, and recorded.
Then `layouts/cards.json` is deleted, with the window on `ranch`.
No file under `layouts/.state/` is removed by hand; what the app does with the one of `cards` is recorded in the decisions log.

Before that delete, a scratch Herdr, on a home and a herdr-core session of its own, shows what the app does when the shown layout's file vanishes.
A scratch layout is shown there and its file removed, and the window is read at once and again after a restart of that Herdr with the file still gone.
What it shows is recorded in the decisions log, and the build writes it into this section.
The proof of 2026-12-02 (decisions log, Task 26): while the app runs, it keeps showing the layout whose file went, as it last loaded it, with no error and no toast, and lets another be picked.
At its next start it shows `main`, with no error and no toast, and records `main` as the shown layout.
The layout's file of clicks under `layouts/.state/` stays, before the restart and after it.
The delete goes ahead when the scratch Herdr keeps running and lets another layout be picked; otherwise the build stops for the owner.
The scratch home, its core session and its folders are removed after, and nothing of the live app's home, core or terminals is touched.

For the capital this Mac then moves from `ranch` to `Ranch`.
Its disk ignores case in file names (assumption 15), so a scratch Herdr, as above, first shows what the app does with a clone whose name differs from its source's by case alone, and that run, the scratch proof of case, picks the move:

- One `layout.clone` of `ranch` as `Ranch`.
- Or a clone of `ranch` as a scratch `ranch-move`, the delete of `layouts/ranch.json`, a clone of `ranch-move` as `Ranch`, and the delete of `layouts/ranch-move.json`.

A way works when it gives a layout Settings names "Ranch".
If neither way does, the build stops for the owner and nothing on this Mac moves.
What the run showed of each way it tried, and the way it picked, go in the decisions log before this Mac moves.
The proof of 2026-12-03 (decisions log, Task 35): the one clone is refused, as the file `ranch.json` answers for the name `Ranch.json` on this disk, and the window stays on `ranch`, which Settings names "ranch".
The clone through `ranch-move` gives `layouts/Ranch.json`, in that case, which Settings names "Ranch" with its check, after the move and after a restart, and the clone carries the click.
The app keeps the files of clicks of `ranch` and `ranch-move` under `layouts/.state/`, and writes the clicks of `Ranch` into the one of `ranch`, which keeps its lower-case name.
So this Mac takes the second way.
Either way `layouts/Ranch.json` is then set to the bytes `layouts/cards.json` had, as it was after the rename's clone, and the clicks are read again, held to the three of `cards` as above.
The file is not moved by `mv`, and no file under `layouts/.state/` is touched by hand.

Another machine that shows `cards` when it pulls the rename shows what the scratch proof found, and the owner picks the "Ranch" tile in Settings > Look there once.
The clicks saved there for `cards` stay behind: no code moves a machine from `cards` to `Ranch`.

### Windows

From the 2026-12-02 amendment the tracked `settings.json` holds `"wsl": "Ubuntu"`, a key Herdr reads on Windows alone (herdr-app PR 872).
There, from herdr-app v0.1.19, the first release that reads it, a new terminal opens in WSL's Ubuntu.
On this Mac the key changes nothing: `herdr-app status` lists no error and the same layout, zoom and font sizes as before, no `settings.error` is written, and a shot shows the window as before.
The key stays in the file after a zoom in and a zoom reset, as the zoom keys' writer keeps it.
With Herdr 0.1.20 that writer writes the whole file again, with or without the key: the keys the app knows in its own order, each `1` as `1.0`, and `"terminal_rtl": false` added.
That is left as it is: the tracked file keeps the owner's form with the key, and after a zoom on this Mac the working copy holds the writer's form (decisions log, Task 33).
Nothing is taken from `emoss08/herdr-wsl`, and no machine is added with `hc machine add --via` in the meantime.
Herdr only: WezTerm keeps its own setup, and `wezterm/wezterm.lua` is unchanged.

The Windows note of `README.md` says four things:

- Clone this repo at `%USERPROFILE%\.config`.
- The `wsl` key of `settings.json` opens Herdr's new terminals in WSL's Ubuntu, from herdr-app v0.1.19, the first release that reads it.
- Install the IoskeleyMonoTerm Nerd Font, the `font` of `settings.json`.
- `~/.claude/statusline.sh`, which this repo does not hold, must exist inside WSL for the usage readout.

The space menu's check runs `herdr-app status` by `exec`, which under WSL runs inside the distro and may fail there.
It is left as it is until the Windows proof, and fixed then only if the proof shows it broken.
If Herdr's setup screen asks there for herdr-core in Ubuntu, its "Continue without WSL" takes the `wsl` key out of the tracked `settings.json`, and "Choose herdr-core" adds a `core` path to it (`src/setup.rs` and `src/settings.rs` at v0.1.20), so `git status` is read after the proof.
Herdr runs `wsl -d Ubuntu`, and a Store install can name the distro `Ubuntu-24.04`: then the setup screen says it cannot reach WSL (Ubuntu), with the same "Continue without WSL".
So before the proof `wsl -l -q` lists `Ubuntu`, a line with that name alone, and after it `git diff -- herdr-app/settings.json` prints nothing.

The Windows proof, a new terminal opening in Ubuntu, runs from herdr-app v0.1.19, the first release that reads the key.
The owner runs it on Windows with the repo at `%USERPROFILE%\.config`, and the plan keeps its box open until then.

### Neovim in place of Files and Changes

From the 2026-12-07 amendment.
The work is three parts, built in this order, each standing on the one before; they are one spec and become phases of the plan (decisions log, 2026-12-07).

| Part | What it is | Stands on |
| --- | --- | --- |
| `nvim-config` | The LazyVim config under `nvim/` and its `herdr` module: the Files view, the Changes view, a file opened at a line, the title | - |
| `nvim-pane` | A tab's Neovim, from `mods/tabs-nvim/`: found, started, shown, hidden, aimed at a folder and asked | `nvim-config` |
| `nvim-entry` | The ways in: the two buttons, the two keys, the link handler, and the panel taken out of `Ranch` | `nvim-pane` |

#### A tab's Neovim

Each tab has at most one Neovim of this work.
It is started at the first press in that tab and not before.
It runs in a terminal of the tab as any program does, `nvim --listen <socket>`, in the folder named below, with the owner's own config.
Its socket is `~/.cache/herdr-ranch-nvim/<tab id>.sock`, in a folder only its owner can read.
A socket no Neovim answers on is removed before a start.
Its terminal carries the label `herdr.nvim=<tab id>`, and the mod finds a tab's Neovim by that label (assumption 22).
Its pane is at the right of the tab, at the tab's full height (assumption 22), at the width Herdr gives a split, and the owner drags it as any pane.
Corrected 2026-12-07 at Task 40: Herdr puts a new pane at the right of the pane that has the keyboard, in half of its width, and not at the right of the whole tab, so that is where a tab's Neovim goes, and a width the owner dragged is not kept across a hide and a show (decisions log).
A Neovim the owner starts by hand in a terminal is not this one: the mod never looks for it, speaks to it or ends it.
Closing the pane, its tab or its space ends that Neovim as it ends any terminal's program, unsaved buffers with it; hiding does not.
Corrected 2026-12-07 at Task 40: Herdr ends a shown Neovim so, and not a hidden one, as a park takes the tab's labels off the terminal.
So the mod ends it: a terminal that carries `herdr.nvim=<tab id>` for a tab that is gone is ended by `terminal.kill`, whenever the spaces change and at each press, and a tab closed while another layout is shown is swept when `Ranch` shows again (decisions log, owner's answer).
Corrected 2026-12-08 at Checkpoint H's review: the mod looks once a second and at each press, and not whenever the spaces change, as the build's entry has it, so a hidden Neovim of a tab that is gone is ended within a second or two of the close (decisions log).
After a restart of the Mac, Herdr puts a shell where a lost terminal was.
A labeled terminal that no longer runs Neovim, or whose socket does not answer, is such a one: the next press closes its pane and starts a Neovim again.
Corrected 2026-12-08 at Checkpoint H's review: lost is a labeled terminal that was not started as a Neovim on the tab's socket, or whose socket refuses a call; one that is only slow to answer is not lost, and nothing of it is closed, as the build's entry has it (decisions log).
Corrected 2026-12-08 at Task 58: a refusal alone no longer counts, as a socket whose file was removed by hand refuses too, with its Neovim running and what it has not saved.
Lost is a labeled terminal that was not started as a Neovim on the tab's socket, or one whose socket refuses a call while a shell runs in it, by `program.key` of the terminal as the mod reads it, which is `shell` for the shell Herdr puts in a lost terminal's place and `nvim` for a Neovim, shown, hidden or stopped.
A Neovim that still runs is never ended as lost (A press; decisions log).
Corrected 2026-12-16 at Checkpoint I's review: Herdr puts that shell there after a crash of Neovim as well, at the same address, with the tab's label still on it and in the folder Neovim was last in, so it is a shell a person goes on in.
It is theirs when the link was clicked in it, when another program runs in it, or when its pane is the tab's only one with a shell.
Such a shell is not ended: the tab's label comes off it, it is a shell pane as any other from then on, and the press or the link goes on as in a tab that has no Neovim yet.
Any other one, hidden or at its prompt beside another shell, is closed and Neovim is started in its place, as before (decisions log).
Corrected 2026-12-17 at Checkpoint I's ship: what runs in that shell is read again once the socket has answered the press, so a program the person starts there while the press waits makes it theirs too (decisions log).
The mod closes no other pane and ends no other terminal, but the hidden Neovim of a tab that is gone.

#### The folder

A press takes its folder from the tab's terminal pane that last had the keyboard, Neovim's own pane left out.
The folder is the top of that pane's git repo, or the pane's folder as it is outside a repo.
Neovim starts there.
At a later press from a pane in another folder, Neovim's working directory moves there and Changes shows that repo; the open buffers stay.
A tab with no such pane, a mod alone in it, has no folder: the two buttons are dim, and a press does nothing but say so in a toast.
From the 2026-12-26 amendment IDE takes the pane's own folder, and not the top of its repo (Files, IDE and Changes).

#### A press

Files and Changes work alike, each on its view.
From the 2026-12-26 amendment that holds for Files and IDE, IDE being Neovim with no view, and Changes has a table of its own (Files, IDE and Changes, The place and the press of Changes).
A press is a click on the button or its key, and both run one decision:

| The shown tab's Neovim | What the press does |
| --- | --- |
| None yet | Starts it, shows the view, and gives it the keyboard |
| Hidden | Gives it its pane at the right again, shows the view, and gives it the keyboard |
| Shown, on another view or without the keyboard | Shows the view and gives it the keyboard |
| Shown on that view, with the keyboard | Hides it: the pane goes, Neovim keeps running with its buffers, and the keyboard goes back to the pane that had it before |
| Hidden, and it does not answer in time | Gives it its pane at the right again, and then says "Neovim did not answer.": nothing is closed and no view is asked for |
| Shown, and it does not answer in time | Says "Neovim did not answer.", and nothing else |
| Lost, and the shell in its place is a person's by now | Ends nothing: takes the label off that shell, and starts a Neovim as for none yet |
| Lost otherwise | Closes what is left of it, by its terminal, and starts one again |

The two rows of a Neovim that does not answer are from Task 58 (decisions log, 2026-12-08): hidden, what holds it, a prompt it waits at, could not be seen, and no press could show it.
A Neovim that still runs and whose socket refuses a call, as one whose socket's file was removed by hand, is as one that does not answer: it is given its pane and the toast, and nothing of it is closed.
One that is lost is looked at first, before one that does not answer.
The first of the two rows of a lost one is from Checkpoint I's review (A tab's Neovim; decisions log, 2026-12-16).

If the tab is zoomed on another pane, the press ends the zoom, so Neovim is seen.
A press while one is still at work is dropped, so two presses never start two.
A press whose tab is left while it waits opens no pane and takes no keyboard: Herdr opens a pane in the shown tab, whichever tab the press was made in, so the press is dropped where it would open one, and a view it had already asked for is shown with the keyboard left where it is (decisions log, 2026-12-08, Checkpoint H's review).
Each wait of a press ends by the clock: ten seconds for a started Neovim to load its config, and ten for a view to open, whatever each ask of a Neovim that does not answer takes.
What can go wrong is said in a toast, and nothing else happens:

- The space is on another machine: "Neovim panes open on this computer's spaces only."
  From the plan step of 2026-12-26, for the three buttons alike: "Files, Changes and IDE open on this computer's spaces only."; a tab with no folder says "This tab has no folder to open."; and a press of Changes that ends badly says "Changes: " where the others say "Neovim: " (plan, Open question 52).
- `nvim` is not found: "nvim was not found."
- The Neovim that answers has no `herdr` module: its pane is shown as it is, with "This Neovim has no herdr module: see nvim/README.md."
- Neovim's pane is its tab's only pane, shown on that view with the keyboard: the pane stays, as hiding it would close the tab, with "Neovim is this tab's only pane, and hiding it would close the tab." (the owner's answer, 2026-12-08).
- Five more, each of a case the table does not have, their words this build's, standing with its approval (decisions log, 2026-12-08): a tab with no shell pane and no Neovim yet, a tab id that names no socket, a pane that does not open, a Neovim that does not answer in time, and a folder with a control character in its name.
- A step of a start that ends badly, the folder of sockets not made or not set to its owner alone, a socket left behind not removed, the label not set, or a program that cannot run: "Neovim: " and what the step wrote, cut to 200 characters, and no Neovim is started (decisions log, 2026-12-08, Checkpoint H's review).
- A view or a file that Neovim answered for with an error: "Neovim: " and the error it names, cut to 200 characters (corrected 2026-12-16 at Checkpoint I's review, as it said that Neovim did not answer).
  "Neovim did not answer." is said of a call that was refused or did not end in time, and of no other.

A tab's Neovim with no shell pane beside it is shown in its own folder, as it answers `getcwd()`: there is no pane to take one from (the owner's answer, 2026-12-08).

#### The views

From the 2026-12-26 amendment Files is a tree or a list over the whole screen, and the changes are no view of Neovim's (Files, IDE and Changes).
What follows on the explorer's column holds for an explorer the owner opens by hand, and what follows on Changes until the build takes that view out.

Files is Snacks explorer, LazyVim's default: the tree of the working directory, with the keyboard in it and the current buffer's file shown in the tree.
Its icons, its git marks and its keys are the explorer's own.
Corrected 2026-12-10 at Task 59, at the owner's word: the explorer's column keeps its width through a screen made narrow, as a pane is while a second window is tiled beside Herdr's (decisions log).
Neovim takes columns from a window of fixed width, as Snacks makes the explorer's, once the screen has no room for it, and gives none back when the screen is wide again, and Snacks lays the explorer out in whatever width that window has.
So the module keeps the width the column is meant to have: the one its layout names, 40 columns as shipped, or the one the owner last gave it by hand while a file's window had columns to spare.
When the screen gains columns they go to the column first, until it has that width again, so no file's window is left narrower than it was.
A screen that loses columns is left to Neovim, and so is a column in a tab page that is not the shown one.
Corrected 2026-12-16 at Checkpoint I's review: which window has columns to spare depends on its place, as one that lies under the explorer and a file is as wide as both and has none to give, and the files' windows side by side are alike again once the column has its width, as LazyVim makes them at each change of the screen (decisions log).

Changes is LazyVim's own git status picker, what `<leader>gs` opens: the changed files with their icons and marks, and the picked file's diff beside the list.
Its keys are the picker's own: Enter opens the file, `<Tab>` stages it, `<c-r>` restores it.
Each press opens it fresh, so it never shows an older state.
In a folder outside a repo it shows a notice, "Not a git repository", and the Changes button does not light.

No plugin is added for either view, and the module calls what LazyVim's own keys call.
The rest of LazyVim's git is the owner's as shipped: the hunks by `<leader>gd`, a file old and new side by side by `<leader>ghd`, and lazygit by `<leader>gg` for commits; there is no commit box.
A file opened from a link goes to a window that holds a file, never to the explorer's or the picker's.
Corrected 2026-12-16 at Checkpoint I's review: it opens there as `:edit` opens it, with the options its type sets for the window, and an error that comes up as it is read, a line taken for a modeline or a plugin's own, is told and leaves the file open (decisions log).
Corrected 2026-12-25 at Task 81: with `modeline` off since Task 76 no line of a file is taken for a modeline on this config, so the error that comes up as a file is read is a plugin's own, told as before with the file left open (decisions log, 2026-12-24, Task 76).
With the explorer alone in the tab page, the file gets a window beside it and the column its width.
Corrected 2026-12-23 at the fix of the flake of `herdr.test.lua`: where no window of the tab page holds a file, the file gets a window of its own, beside the explorer when that is open, and takes none that holds something else, a help page, a terminal or the split Noice shows an error of many lines in; the dashboard is the place of a file, as Snacks marks it, and the file takes its window (decisions log).

A Neovim's view, for the buttons, is what it shows: `changes` while the git status picker is open, `files` while the explorer is open and that picker is not, and none otherwise.

#### What the mod and Neovim say to each other

The config has one Lua module, `herdr`, and the mod calls nothing else:

- `go(view, dir)`: moves the working directory to `dir` when it differs, then shows `view`, `"files"` or `"changes"`, with the keyboard in it.
- `open(path, line, col, dir)`: opens the file at that line and column.
- The title: Neovim's `titlestring` is `Files · <name>`, `Changes · <name>` or `nvim · <name>`, by its view, where the name is the current file's, or the working directory's last part when no file is current.

From the 2026-12-26 amendment `go` takes `"ide"` too, which closes the view that is open, and no longer `"changes"`, and the title's words are `Files` and `nvim` (Files, IDE and Changes).
A file that `open` opens closes a view that is open, and leaves an explorer in its column.

Corrected 2026-12-17 at Checkpoint I's ship: `go` and `open` first end Insert, Replace, Visual, Select and Operator-pending mode, and hide a float that has the keyboard, as lazygit's or `:Lazy`'s, which runs on hidden; zen's window keeps a file opened in it.
Each call is done in an event of the module's own, so a file it opens has its type and the title follows, also while which-key waits for a key in Visual or Operator-pending mode (decisions log).

The mod reads a Neovim's view from its pane's title in `panes()`, by the word before ` · ` (assumption 22).
So the pane's header names the view too.
The mod calls the module through `nvim --server <socket> --remote-expr` and no other way.
A path travels as one Vim string, with each `'` doubled; a path with a control character is refused.
Corrected 2026-12-10 at Task 59, at the owner's word: a control character is a code point from U+0000 to U+001F or from U+007F to U+009F, so those of U+0080 to U+009F are refused as the others are (decisions log).
The mod never types keys into a Neovim.
Another plugin behind a view changes `nvim/` alone, and no line of the mod.

#### The buttons

`tabs-nvim` is a clone of the shipped `tabs` at 0.1.20, and the tab bar looks as it did.
The two buttons are where they were, between the `+` and the window buttons, with the same icons, sizes and colors.
From the 2026-12-26 amendment there is a third at their right, IDE, `</>`, of the same size and colors; it follows no name of `workspace.panels`.
They follow the shared `workspace.panels` as the shipped ones do: a panel turned off there has no button.
A button is lit, as the shipped one is while its panel is on, while the shown tab's Neovim is shown on that view.
The light follows within a second, also when the view changes inside Neovim by hand or the pane is closed.
From the 2026-12-26 amendment Changes is lit while the shown tab has its pane, and IDE while the tab's Neovim is shown with no view.
A button is dim, with no hover, while the tab has no folder or its space is on another machine.
The clone's memory of each space's panel goes with the panel: each tab's Neovim is shown or hidden by itself.
`main.js` differs from the shipped file by the press and the light of the two buttons and by its imports; all else is in files beside it, so a newer shipped tab bar merges in cleanly.
Corrected 2026-12-16 at Checkpoint I's review: and by the command loop that ends `init`, for the two keys and the links; `clone.test.js` has each of those lines written out.

#### The keys

`keys.json` gains two lines in `global`: `"cmd-e": "tabs-nvim.files"` and `"cmd-g": "tabs-nvim.changes"`.
A key works from any pane, Neovim's among them, which is how Neovim is put away from inside it.
`keys.json` is not tracked: the build adds the two lines on this Mac, and `nvim/README.md` gives them for another machine.
There is no palette entry and no other key.
Seen 2026-12-08 at Task 54: the keys are in `global`, and a mod's command needs a shown copy of the mod, so in a layout that holds no `tabs-nvim` each key gives Herdr's own toast, "tabs-nvim.files failed", with "unknown command" under it (decisions log).

#### Links

`tabs-nvim/mod.json` has one link rule, for files, whose pattern leaves out pictures, PDFs, archives and media by their endings.
Corrected 2026-12-07 at the plan step: link rules are Rust regex, with no look-ahead, so if no pattern can leave those endings out, the rule takes every file and the handler passes them, and such a click goes where it went before all the same (decisions log).
Settled 2026-12-07 at the owner's word: the rule is `.`, every file, and the handler passes pictures, PDFs, archives and media by their endings, though a pattern that leaves them out can be written (decisions log).
`layouts/Ranch.json` names `tabs-nvim` in its root's `link_handlers`.
A Cmd-click on the path of a file, in a terminal of a tab on this computer, opens that file in the tab's Neovim at its line and column.
It starts or shows the Neovim as a press does, and gives it the keyboard.
The handler passes, so the click goes where it went before, when the path did not resolve, the terminal is on another machine or in no tab, the path is a directory, or no file is there.
A link never hides a Neovim.
Corrected 2026-12-08 at Task 55, each a rule of the link decision and seen in the capture (decisions log):

- The handler passes three clicks more: one in a terminal of a tab that is not the shown one, as Herdr opens a pane in the shown tab alone; one on a path that does not begin at the root; and one on a path with a control character, which no call carries to Neovim.
- The endings that pass, in any case of their letters, by the file's own name: `png`, `jpg`, `jpeg`, `gif`, `webp`, `bmp`, `tif`, `tiff`, `heic`, `heif`, `avif`, `ico`, `icns`, `svg` and `psd`; `pdf`; `zip`, `tar`, `gz`, `tgz`, `bz2`, `xz`, `zst`, `7z`, `rar`, `dmg`, `pkg`, `jar` and `iso`; `mp3`, `wav`, `flac`, `ogg`, `m4a`, `aac`, `mp4`, `mov`, `mkv`, `avi`, `webm` and `m4v`.
- Whether a file is there is asked by `test -f`, the path one word of it, so a directory and a missing file pass, and a link to a file is a file.
- `link.js` has no view, so it opens nothing itself: it puts the click in the mod's own `localStorage`, under `link`, and runs the mod's command `tabs-nvim.open`, which the shown tab bar hears in the loop that hears the two keys.
  From the 2026-12-26 amendment the page of the changes hands a file over the same way, by the global object the mods share (Files, IDE and Changes, Into Neovim from the page).
  The tab bar takes the click out as it reads it and runs it as it runs a press, one at a time: a link that comes while a press is at work is dropped, and a press that comes while a link is at work is dropped.
  In a layout whose root names the mod in `link_handlers` and that shows no `tabs-nvim`, the command gives Herdr's toast that it failed.
- A Neovim is started in the top of the repo of the clicked terminal's folder, and the file opens with the working directory there; a terminal that names no folder gives the file's own.
- A file whose swap file an ended Neovim left, with unsaved work in it, opens all the same: Neovim shows its own words on the swap file, which is kept for `:recover`, and `open` no longer fails there.

Corrected 2026-12-10 at Task 59, at the owner's word, each a rule of the link decision (decisions log):

- A control character is a code point from U+0000 to U+001F or from U+007F to U+009F, as a Vim string has it, so a path with one of U+0080 to U+009F passes too.
- A name's ending is what follows its last dot, where the name has something before that dot: `a..png` ends in `png` and passes as a picture, `a.b.txt` ends in `txt` and is Neovim's, and a dot file as `.png` has no ending and is Neovim's as before.

#### The layout

`layouts/Ranch.json` changes in three places and no other:

1. The `tabs` block's mod is `tabs-nvim`, where it was `tabs`.
2. The `panel` column is gone, with its `panel-body` stack and the `files` and `changes` blocks, so `work-body` holds `main` alone.
3. The root gains `"link_handlers": ["tabs-nvim"]`.

`cloned_from` stays as it is.
The clicks saved for `panel` and `panel-body` under `layouts/.state/` are the app's and are left (assumption 22).
The shipped `files` and `changes` mods stay on disk, as the app restores them, and the other layouts still show them.
`shared.json` is not written.

#### The config

`nvim/` is the LazyVim starter the owner downloaded on 2026-12-07, with the extras the owner turned on, tracked as it is (assumption 18).
This work adds four things to it and changes nothing else: the `herdr` module under `lua/herdr/`, its tests under `tests/`, one line in `lua/config/autocmds.lua` that starts the module, and a part of `README.md`.
It adds no plugin and no extra, and the module holds no key.
From the 2026-12-26 amendment the module holds one key, `Ctrl-E`, in the Files view alone; it still adds no plugin and no extra.
No AI plugin and no AI extra is in it, as the owner turns such helpers off.
Its plugins are pinned by `lazy-lock.json`, which is tracked.
Its keys are LazyVim's own, and its colors LazyVim's default (open question 9).
`nvim/README.md` keeps the starter's lines and gains a part on the `herdr` module, the two views and the two keys.
From the 2026-12-22 amendment "four things" no longer holds: the hardening changes `init.lua`, with Phase K `lua/config/lazy.lua`, and the owner's `lua/plugins/markdown.lua`, adds `lua/harden.lua`, `lua/plugins/harden.lua`, `tests/scratch.lua` and `tests/harden.test.lua`, and with Phase K gives `README.md` one more part (A tree somebody else wrote).
It still adds no plugin and no extra, and holds no key.

#### On Windows

The Windows machine gets the changed layout and the mod by a pull, so its panels go too.
There a press says "nvim was not found" until Neovim and this config are inside WSL, and nothing of this amendment is proven there (open question 8).

### Files, IDE and Changes

From the 2026-12-26 amendment.
The right half of a tab holds Neovim or the changes, never both, and three buttons lead there.
Two parts, tried live by the owner before this was written (decisions log, 2026-12-25 and 2026-12-26):

| Part | What it is | Lives in |
| --- | --- | --- |
| `files-ide` | Files over the whole of Neovim's pane, as a tree or a list with a preview, and IDE, Neovim with no view | `nvim/lua/herdr/`, `mods/tabs-nvim/` |
| `changes-pane` | The changes of a repo as one page, in a pane of a mod of its own | `mods/changes-review/`, `mods/tabs-nvim/` |

#### Files

Files is a Snacks picker over the whole of Neovim's screen, in one of two shapes:

- The tree: the folders and files of the working directory, with their icons and git marks, and the keyboard in it in Normal mode.
  Enter opens and closes a folder, `/` goes to typing, and what is typed leaves the files it names, each in its folder.
- The list: every file of the folder, with the keyboard where one types, as LazyVim's own finder.

`Ctrl-E` goes from one shape to the other, and each says so in its title, "Tree · Ctrl-E: list" and "List · Ctrl-E: tree".
The list then has what was typed in the tree, and the tree stands at the file the list stood at.
Files opens as a tree in a new Neovim, and after that in the shape it was last gone to there.
The tree opens at the current file, with its folder open, and at its top where it does not list that file, as with a hidden one.
The file the picker stands at is shown with its lines numbered: under the names on a screen of fewer than 120 columns, as half of this Mac's window has, and beside them on a wider one.
From Checkpoint M, 2026-12-27: Snacks gives the one with the file under the names thirty lines at the least, so in a lower pane its end lay on the status line; it has the height of the pane now.
Enter on a file opens it alone, with the view gone.
A press on an open Files gives it the keyboard and keeps its shape and what is typed; the list is listed anew then, and the tree sees new files by itself.
From Checkpoint M, 2026-12-27: the tree sees them too where its Neovim went to another folder and came back, as it had shown the folder as it was before.
An explorer the owner opened by hand, in its column, is no view: it lights IDE, it keeps its column as "The views" has it, and it goes when the tree comes, as Snacks keeps one explorer in a tab page.

#### IDE

IDE is Neovim with no view open: the files as they were left, or the dashboard where none is open.
Its folder is the terminal's own, as if `nvim` was typed there, and not the top of its repo.
A press with Files open closes Files and gives the file the keyboard.
It has no key: the owner asked for a button, and `cmd-e` and `cmd-g` stay the only two.

#### The place and the press of Changes

`changes-review` is a mod of its own and a clone of nothing, `"place": "none"`, opened as a pane by `pane.split` with the repo's top as its one prop, `dir`.
What it keeps, it keeps for that folder, in every tab: the viewed marks, the comments and what was last looked at.
From Checkpoint M, 2026-12-27: two tabs on one folder no longer write over each other's marks and comments, and where the page was left and what was half written there is kept for each tab.
The pane is named "Changes" in its header.

| The shown tab | What a press of Changes, by the button or by `cmd-g`, does |
| --- | --- |
| No changes, no Neovim shown | Opens the pane at the right of the terminal that last had the keyboard, for the top of its repo |
| No changes, Neovim shown | Opens the pane in Neovim's place, and hides Neovim, which runs on with its buffers |
| Changes shown for the repo of the terminal that has the keyboard | Gives the pane the keyboard |
| Changes shown for another repo than that terminal's | Opens the pane for that terminal's repo in the old one's place (not built in the trial, which gives the old one the keyboard) |
| Changes shown, with the keyboard | Closes the pane, and the keyboard goes back to the terminal it came from |
| Changes alone in the tab, with the keyboard | Closes nothing, and says "Changes is this tab's only pane, and closing it would close the tab." |

A press of Files or of IDE, or a click on a path, with Changes shown puts Neovim in its place.
The new pane has the place and the width of the old one, also a width the owner dragged.
Herdr gives a closed pane's room to its neighbour, so the new pane opens under the old one and the old one goes only once the new one is there.
Where the new one does not come, the old one stays, and a toast says so: "The Changes pane did not open in this tab.", or the one for Neovim's pane.
From the plan step of 2026-12-26: the tab bar keeps the folder it opened each page for, by the page's pane, as Herdr says of a mod's pane neither its folder nor any other of its props; a page it has no folder for is taken for another repo's, and a terminal outside a repo has the page of its own folder.
Built 2026-12-27 at Task 97, by the table's fourth row: in a tab with no terminal a press gives a page the keyboard, whatever it was opened for.
A zoom on another pane is ended first, a press while one is at work is dropped, and a tab that is left while git is asked gets nothing, as for the views.
The pane takes the keyboard by itself as it opens and as a press gives it back.
Herdr tells a mod's pane nothing of that, so the pane sees itself become the focused one and asks for the keyboard until it has it.
From the plan step of 2026-12-26: it has it too when its tab is come back to and it had it as the tab was left, a box that was being typed in before the page's own keys (not so in the trial; plan, Open question 50).
Built 2026-12-27 at Task 98; the palette opened over a page that a press opened, and closed, still leaves its keys to a click (plan, Open question 53).
Mended 2026-12-27, after the ship: the page has its keys again within a quarter of a second once what was open over it is closed, the palette, a menu or a dialog (decisions log).
From the ship of that, 2026-12-28: a commit that ends once the owner has gone elsewhere takes the keyboard from nobody; where the commit box goes with the last change while it is typed in, the keyboard waits for it, so that nothing typed for it works the page; and of two pages in one tab, as where one was opened by hand beside another, neither takes it by itself, and a click gives it to one (decisions log).
A pane that was closed opens again where it was left: the same scope, folds, place on the page, unfinished comment and commit message.
From 2026-12-27, Task 97: a page puts them back once, when it is the one page of its tab.
After a restart of Herdr the marks and the comments that were kept are there, and the place and what was half written are not, as what a page stores while Herdr quits is lost (plan, Open question 54).
Mended 2026-12-27, after the ship, for what was half written: both boxes are kept as they are typed in, and a page with words in one opens after a restart as it stood at the last letter; the place of any other page is still lost (decisions log).

#### The page

The pane is one page, as the "Files changed" page of a pull request on GitHub, and fills the pane.

- Its first bar: what is looked at, the repo and the branch with how many commits it is ahead and behind, a button that stages or unstages all, and one that folds or opens every file.
- Its second bar: "N files", which opens the list of files; the strip, one piece for each file, as wide as its change is large and green and red by its lines, the one in view taller and a viewed one faded, a click on which goes there; and "n/N viewed", which goes to the next file not viewed.
- Over the first file, scrolling with the page: what the change is, its lines added and removed, and what stands out, as counts of files changed, new, removed and renamed, "Conflict", "May hold a secret", "Dependencies", and "Tests changed" or "No test changed".
  One that is about a file goes to it by a click.
  A commit shows its author, its age, its subject and the first six lines of its body there, and a branch its last four commits.
- Each file: a head with its status letter, its path, its counts, five squares of green and red, its buttons and its Viewed box, and under it its hunks.
  The head stays at the top of the view while its file is in it.
- Each hunk: how many lines are hidden over it, twenty more of which come by a click, the function it is in, a button to comment and one to discard.
- Each line: its number, `+` or a minus sign, and its code in the terminals' font with the colors of its language, a long one wrapped under its own start.
  In a line put in the place of another the words that differ are marked.
- At the right a thumb that says where the view is, and can be dragged.
- Under the page, each only when there is something for it: what went wrong, what was discarded with Undo, the comments not sent yet, and the commit box.

A pane narrower than 520 px leaves out the squares and the word "Viewed", and a path gives up its folder before its name.
Its colors are the theme's alone, so it follows a light and a dark theme, and it follows the zoom.
A folder outside a repo says "Not a git repository" with the folder, and a repo with nothing to show says "Everything is committed", with a way to the branch and to the last commit.

What can be looked at, picked in the first bar:

- "Uncommitted": what is in no commit yet, staged or not, with the files git does not know.
- "Since `<base>`": the branch and what is not committed, from where it left its base, which is the default branch of `origin`, or on the default branch its own upstream.
- One of the last 40 commits.

The page is read again within a second or so of a change in the repo and every 15 seconds, while its tab is shown, and what was in view stays in view.
A large repo is given a rest of four times its last read, up to ten seconds, and a change to files git ignores alone asks for no read.

A file is folded at first when it is viewed, when a program writes it, as a lock file or one under `vendor/`, and when more than 1500 of its lines changed.
One with more than 3000, or past 40000 of all, is not read until "Show it" is pressed.
A file that is no text says so.
Past 400 files git does not know the rest are not read, and the page says how many (not built in the trial).
From the plan step of 2026-12-26: it counts every such file that is not on the page, a repo inside the repo among them, right after the new files that are (plan, Open question 51).
Built 2026-12-27 at Task 99: "14 new not shown", and a page with nothing else to show says that in the place of "Everything is committed".

#### Viewed

The box of a file, or `v`, marks it viewed: it folds, and `v` goes to the next one that is not.
The mark is for the change as it was then: a file that changed again is open and says "changed since viewed".
A mark is kept across a close of the pane and a restart, for the last thirty things that were looked at.

#### Comments

A press on a line's number, or a drag along the numbers of one hunk, opens a box under those lines; the button of a hunk opens one for all of it.
`cmd-enter` or "Add comment" keeps it, and it stands there as "Not sent yet", with a way to edit and to delete it.
"Send to `<agent>`" gives every comment not sent yet to the tab's agent as one message, by `hc send`: for each its path, its lines, the code they are on, at most 12 lines of it, and the words.
An agent that waits for an answer is passed over for another one in the tab, and with no agent in the tab the bar says so.
`hc` waits up to a minute for words the owner has half typed there, and the page goes on meanwhile.
"Copy" puts the same message on the clipboard.
A comment then says "Sent" and stays until it is put away.
One whose lines moved goes with them, and one whose lines are gone stands at the file's end as "Code changed since" and is not sent.
From Checkpoint M, 2026-12-27: the box a comment is being written in goes with its code in the same way, and says so where its code or its file is gone; and a comment changed while it was being sent is one not sent yet.
From 2026-12-28: that box keeps the keyboard where the page is scrolled away from it, and the next letter brings it back into the view; folded away with its file it keeps its words, and the page has the keys (decisions log).

#### Stage, commit and discard

These are on "Uncommitted" alone, and each is an act of the owner's: nothing on the page stages, commits, discards or sends by itself.

- A file, or all of them, is staged and unstaged by its button, `s` for the file in view.
- The commit box, one line, commits by Enter or its button, which says what it will do: "Commit n staged" where something is staged, and "Commit all N" where nothing is, which takes every change of the repo, the new files among them.
  From the plan step of 2026-12-26: N counts the new files the page left out too, as the commit takes them; "Stage all" stages those on the page.
  git's own hooks run, and what git says when it refuses is shown.
  From Checkpoint M, 2026-12-27: it is shown on one line, whole in the line's tooltip, until it is put away or another thing is done.
  With a file in conflict "Commit all" is refused, as it would take the conflict's own marks into the commit.
  From 2026-12-28: an Enter within half a second of the box's having the keyboard again from what was open over the page commits nothing, as it may be the second press of one that was for the palette (decisions log).
- A hunk or a file is discarded at once, with no question, and "Undo" puts it back.
  What was thrown away is first written to `~/.cache/herdr-ranch-discarded/`, a folder only its owner can read: a patch for a file git knows, and the file itself for a new one.
  It stays there after the bar is gone and after a restart, and the mod never removes it.
  From Checkpoint M, 2026-12-27: "Undo" moves a new file back out of that folder, so of one that was put back nothing stays there; a patch does.
  What was staged of the change goes from the index too, with its patch beside the other as `<name>.staged`, and "Undo" puts back both.
  "Undo" goes back over each thing that was discarded, the last one first, until something is committed, another thing is looked at or the bar is put away.
  Of changes that are alike in one file the one that was pressed goes, and a second click of a double one does nothing.
  A file in conflict, one not read yet, and one git knows that has no lines to show, as a picture, have no such button.
  From Checkpoint M, 2026-12-27: nor has a hunk of a file in conflict, and a file that is not UTF-8 is refused with words that say so.

There is no push, no branch, no stash and no rebase: those are lazygit's, by `<leader>gg` in Neovim, or the terminal's.

#### Keys on the page

Each key has a button or the pointer beside it, so none has to be known, and none of them is in `keys.json`.

| Key | What it does |
| --- | --- |
| `f`, `/` | The list of files, by letters of their names; Enter goes to the first |
| `]` `[`, `J` `K`, right and left | The next and the previous file |
| `n`, `p` or `N` | The next and the previous hunk |
| `j` `k`, down and up, space, `ctrl-d` `ctrl-u`, `g` `G` | Scroll |
| `v` | Marks the file viewed and goes to the next |
| `x`, Enter | Folds and opens the file |
| `s` | Stages and unstages the file |
| `c` | Comments on the hunk in view |
| `e` | Opens the file in IDE, at the hunk in view |
| Esc | Closes what is open; in a box, gives the page its keys back |

A key typed into a box is the box's alone.
After a commit the page has the keys again.
From 2026-12-28: where the commit box still has them as the commit ends (decisions log).
From Checkpoint M, 2026-12-27: the list of what can be looked at takes a click alone, and while it is open the keys work the page under it (plan, Open question 55).
Mended 2026-12-27, after the ship: while it is open, up and down move in it, Enter takes the one that is lit, Escape closes it and no other key does anything; a click still picks (decisions log).

#### Into Neovim from the page

"Open in IDE", on a file's head or by `e`, opens the file in the tab's Neovim at the hunk in view, in the place of the changes.
It goes the way of a click on a path (Links): the pane leaves the file for the shown tab bar and runs `tabs-nvim.open`.
A mod's `localStorage` is its own, so the pane leaves it on the one global object the mods of a window share, under `Symbol.for("ranch.open")`, and the tab bar takes it out as it reads it, before a click left in the storage.

#### Neovim's own view of the changes goes

With the pane there, no button, key or link asks Neovim for the changes, so the module's view `changes` is taken out (not built in the trial).
`go` then knows `"files"` and `"ide"`, and the title's words are `Files` and `nvim`.
The git status picker stays LazyVim's own, by `<leader>gs`: opened by hand it is no view, and it lights IDE.
Left in, it would light Changes while no such pane is shown.
Built 2026-12-27 at Tasks 100 and 101.

#### A tree somebody else wrote, on the page

The property of the next section holds here too: looking at the changes of such a tree runs no code of it.

- git is called with its external diffs, its text conversions and its file monitor off, whatever a config names, and a read writes nothing under `.git`.
- In an embedded bare repo git refuses by `safe.bareRepository`, and the page says that git could not read the folder.
- A file is drawn as text, by a reader of colors that is the mod's own.
- A character that draws as nothing, or that turns the text around it, is drawn as one that is seen, in the code and in a file's name, and goes to an agent as it is drawn: so what is sent is what was read.
  The return that ends a line of a Windows file is left out of both.
- A clean filter that git's own config names runs as git compares files, as it does at every `git status`: a clone cannot bring one, and an archive with a real `.git/config` is among what is known and not closed.
  Corrected 2026-12-27 at Checkpoint M: it is not the clean filter alone.
  By the same real `.git/config` a filter's `process` runs at a read, and in a partial clone what fetches a file that is missing: the ssh command, the upload pack, or an `ext::` address where its protocol is allowed.
- From Checkpoint M, 2026-12-27: a commit's words can make no row of their own in the list of commits, and the words, the authors and the names of branches and files are drawn by the same rule as the code, in the tooltips too.
- Known and left there: a link that git does not know yet shows the text of the file it leads to, and a comment on it would send that text.

A commit, a stage and an open in Neovim are the owner's acts.

#### What the trial lacks

Read against the trial's code as this was written, four things are the build's to add, each marked above or here:

1. A press of Changes from a terminal in another repo shows that repo, as a press of Files does (The folder).
2. The page says how many new files it left out, past 400.
3. Neovim's view `changes` goes, with its word in the title and its place in the lights.
4. Two toasts name Neovim where a press of Changes can bring them, the one for another computer's space and the one for a tab with no folder: they get words that hold for the three buttons.
5. From the plan step of 2026-12-26: a page whose tab is come back to has no keys until a click, seen by real keys in a scratch Herdr, and has them from this phase on.
6. From the plan step of 2026-12-26: a page opened for a folder below its repo's top reads and discards by the wrong path, as git names files from the top; it stands on the top from this phase on, whatever folder it is opened for.

All six are built, 2026-12-27, by Tasks 96 to 101 (decisions log).

Everything else of this section is as the trial does it, with two faults mended since, each red first (decisions log): the characters that draw as nothing, and the keys of the page after a commit.

#### Not in this amendment

A push, a pull request's own threads, an agent's answers beside the code, a view of what an agent's last turn changed, and two columns side by side are not built.

### A tree somebody else wrote

From the 2026-12-22 amendment.
The work is two parts, built in this order, the second standing on the first; they are one spec and become Phases J and K of the plan, each with its own checkpoint and its own commit (decisions log, 2026-12-22).

| Part | What it is | Stands on |
| --- | --- | --- |
| `harden-routes` | Phase J: the test harness shared, the five routes shown live before any fix, and their six fixes | - |
| `harden-rest` | Phase K: five more ways in closed, the cases that hold what escapes today, the README's part and the list of what is known | `harden-routes` |
| `harden-found` | From the 2026-12-25 amendment, one phase of its own: the six ways in found since closed, git's key in every Neovim, the generic guard widened, and one sweep | `harden-rest` |

#### The property

Opening, reading and saving a file in a tree somebody else wrote runs no code of that tree.
It holds for a file opened by a Cmd-click on its path and for one opened by hand, in a tab's Neovim and in any other Neovim on this config.
Corrected 2026-12-25 at Task 81: it does not hold everywhere yet, as four ways in were found at the ship of Checkpoint J and at Task 74's build, each older than this work, and none is closed: they are logged under "Known and not closed", after its seven (plan, Open questions 33 and 37).
Corrected 2026-12-25 at the ship of Checkpoint K: seven, as three more were found there, each older than this work too and none closed (plan, Open question 43).
From the fix right after that ship, the same day: six, as the first of the three, a file's type, is closed.
From the 2026-12-25 amendment: none of the six is open once `harden-found` is built (The six found since), and the property then holds as far as is known, but for what "Known and not closed" names.
Built 2026-12-25 at Phase L: none of the six is open, and a sweep of the whole config, before the fixes and after them, found no other (decisions log, Tasks 83 and 94).

- Opening is `nvim <file>`, `:edit` and the `herdr` module's `open`, with all the config does by itself then: the working folder moved, the status line, the tab line and the title drawn, the linter and the language servers started, and git asked about the file.
- Reading is looking at the file and moving in it.
  A key that opens another file by a name the tree chose, as a tag jump or `gf` does, is among what is known and not closed.
- Saving is `:write`, with the formatters the config runs at a save.

Who wrote the tree controls all that a `git clone` delivers: the content of every file, every name of a file, a folder and a branch, which branch is the default one, and a bare repo set out as plain files inside the tree.
Code of the tree is a program or a script the tree holds, run; a file of the tree read as Lua, as Vim script, as JavaScript or as a shared library; and an expression in a name the tree chose, evaluated.
A setting a file of the tree names, read as data, is no code of the tree, and of such settings this work closes two all the same: a repo's markdownlint rules and a file's modeline.

Outside the property, as the grill settled it:

- What the owner does by an act of their own: runs the tree's build, presses a key that starts a shell or lazygit there, or answers yes to a trust prompt.
- The plugin supply chain.
- What a clone cannot deliver, and the rest of "Known and not closed".

#### No trust tier

Every tree is treated alike: a clone a minute old, the owner's own repos, and this repo.
No folder is trusted, nothing asks, and no setting lets a tree's own tools in.
So a repo's own markdownlint rules never apply and its own prettier never runs: Markdown everywhere is linted and formatted by `nvim/.markdownlint-cli2.yaml` alone.
A modeline is read in no file, the owner's own among them, and a `.lazy.lua` in no folder.
From the 2026-12-25 amendment: a JSON language server that a tree holds is never started, and a `config.lua` that a tree's `.luarc.json` leads to is never run, in the owner's own trees either.
The rest of a tree's `.luarc.json` is read as before.

#### The five routes

Phase J.
Each route is as the ship of Checkpoint I found it (decisions log, 2026-12-17), and the first two rows are one route, markdownlint's, at a lint and at a save: six fixes for five routes.

| Route | What ran | The fix | In |
| --- | --- | --- | --- |
| A lint of Markdown | `markdownlint-cli2` ran in Neovim's working folder, and ran the code a config file there holds or names | The linter runs with its working folder pinned to the config folder, the text over stdin, and `--no-globs` | `nvim/lua/plugins/markdown.lua` |
| A save of Markdown, by markdownlint | The formatter ran `--fix` on the file's own path, from the same folder | The formatter runs `--format` over stdin, in the same pinned folder | `nvim/lua/plugins/markdown.lua` |
| A save of Markdown, by prettier | conform ran a `prettier` the tree holds | `prettier` is out of the formatters of Markdown and of `markdown.mdx` | `nvim/lua/plugins/markdown.lua` |
| git asked about a file | A bare repo set out in the file's folder ran its `core.fsmonitor` | `safe.bareRepository = explicit` | `git/config` |
| A `require` no plugin answers | `./?.lua` led `package.path`, so a file of that name in the working folder ran | Every entry that is no absolute path is dropped from `package.path` and from `package.cpath`, as the first thing `init.lua` does | `nvim/lua/harden.lua` |
| The status line | The root's name went into lualine with its `%` not escaped, so a `%{}` in it was evaluated | The root's name stays in the status line, with each `%` escaped | `nvim/lua/plugins/harden.lua` |

The config folder is Neovim's own, `stdpath("config")`, which is `nvim/` of this repo.
Both markdownlint runs name the shared rules by `--config`, as they do since `75cabb9`, and the config folder holds no other markdownlint config, so with the text on stdin and no globs markdownlint-cli2 reads no file of the tree.
`markdownlint-cli2` and `markdown-toc` stay Markdown's formatters, in that order.
From the review of Checkpoint J, 2026-12-23, `markdown-toc` runs in the same pinned folder: it is a program of node as they are, it reads no config, and conform hands it a copy of the file by its whole path (decisions log).
Corrected 2026-12-23 at Checkpoint J's ship: the linter is pinned by a shell and not by nvim-lint's `cwd`.
nvim-lint goes to the folder a linter names and back by `:cd`, in Neovim itself, and `:cd` expands the name of the working folder it goes back to, so that setting opened a route of its own.
The linter's command is `/bin/sh`, which goes to the config folder, becomes `markdownlint-cli2` there, and runs nothing where it cannot go; conform hands a formatter's folder to the process it starts, so the formatter and `markdown-toc` are pinned as built (decisions log).
Whether the pinned folder also takes the tree out of the mise shim's search is thing 1 of assumption 25.

With `safe.bareRepository = explicit` git takes a bare repo only where it is named, by `--git-dir` or `GIT_DIR`, so one found by walking up from a file is refused.
`git/config` is the global config of this Mac, so the setting holds for every git here: Neovim's plugins, the mod's own calls, lazygit and the shell.
A bare repo of the owner's own is worked in by naming it from then on.
Whether gitsigns stops at the refusal is thing 2 of assumption 25.

`init.lua` runs `lua/harden.lua` before its starter's line, so before lazy.nvim, LazyVim and every plugin.
The absolute entries of the two paths stay, in their order, and `./?.so` goes as `./?.lua` does.
The root's name in the status line is LazyVim's own component, kept where it is and as it looks.

#### Five more ways in

Phase K.

| Way in | The fix | In |
| --- | --- | --- |
| bufferline's prefix for buffers that share a name, the parent folder's name, with its `%` not escaped | `show_duplicate_prefix` is off, and a `name_formatter` of this work puts the parent folder's name before the name of a buffer whose name another listed buffer shares | `nvim/lua/plugins/harden.lua` |
| lua_ls asks whether to trust and load a plugin that the tree's `.luarc.json` names | The request is dismissed each time, in every tree, and is never shown | `nvim/lua/plugins/harden.lua` |
| A `.lazy.lua` of the working folder, which lazy.nvim reads as a spec | `local_spec = false` | `nvim/lua/config/lazy.lua` |
| A file's modeline | `modeline = false` | `nvim/lua/harden.lua` |
| sqlite looked for by a bare name | `picker.db.sqlite3_path` names the system's sqlite by its absolute path, on macOS alone | `nvim/lua/plugins/harden.lua` |

Corrected 2026-12-25 at Task 81, the first row of the table: as built at Task 73, at the owner's answer, bufferline's own prefix stays on, in its place, its color and its cut, and a wrap of the function that makes it doubles each `%` it gives; no `name_formatter` is set (decisions log, 2026-12-24, Task 73; plan, Open question 35).

The tab line looks as it did: buffers that share a name show `folder/name`, and every other buffer its name alone.
The folder is then part of what `name_formatter` gives, so it goes the way a name goes, and a case holds that a `%{}` in it is drawn as text.
Corrected 2026-12-25 at Task 81: the folder is part of bufferline's prefix still and not of the name, its `%` is escaped by the wrap, and the case holds the same of it, a `%{}` in it drawn as text.
That the formatter is asked at each render is thing 3 of assumption 25.
Corrected 2026-12-25 at Task 81: thing 3 holds as Task 60 saw it, and nothing leans on it now; what the fix leans on is that bufferline asks for the wrapped function through its module's table at each render.
`local_spec` is an option of lazy.nvim's own setup, which no plugin spec can set, so it is the one line `lua/config/lazy.lua` gains.
`modeline` is set in `lua/harden.lua`, as `lua/config/options.lua` stays the starter's.
With it off, the example of "The views", a line taken for a modeline, no longer comes up on this config: the error left there is a plugin's own (open question 14).
Off macOS the sqlite path is not set, and Snacks does there as shipped (open question 8).
That the system's sqlite loads by its path is thing 4 of assumption 25.

#### What already holds

Four names a tree chooses reach a line Neovim evaluates and are escaped there today, by the plugin or the module that draws them: the branch's name in the status line, a file's name in the status line and in the tab line, and the name in the `herdr` module's title.
Nothing is changed for them.
`harden.test.lua` has a case for each, on a name with a harmless `%{}` in it, so a later release of a plugin that drops its escape turns a case red at the run the lockfile rule asks for (Boundaries).
Corrected 2026-12-25 at the review of Checkpoint K: a fifth does, the symbol the cursor is in, which trouble draws in the status line by the name a language server gives it: a heading of a Markdown file, or a key of a JSON file, which is text of the file and no name on the disk.
It is escaped today, by trouble, and has its case too, on a heading (decisions log).

#### Closed and loud

Every fix fails closed and loud.
Closed: where a guard cannot be set up, or what it stands on is missing, what it guards does not run, and no fix falls back to the way it replaces.
Loud: Neovim then says so, in an error or a notice that names the guard, once and not at each keystroke, and nothing fails in silence.

- `lua/harden.lua` missing or in error: `init.lua` stops with that error, and no plugin is loaded.
- The shared rules missing from the config folder: Markdown is neither linted nor formatted by markdownlint, and a notice names the file.
- The system's sqlite not loading at its path: no other name is tried, and Neovim says so.

The closed state of each other fix is named at the build, with a case of its own, and goes in the decisions log.
Corrected 2026-12-25 at Task 81: Task 78 names them, and ten cases hold those that could be built, the three above among them.
`prettier` and `local_spec` have none, as each fix stands on nothing that a case can take away.
Corrected 2026-12-25 at the ship of Checkpoint K: `local_spec` stands on the name of lazy.nvim's option, and with that name changed in a scratch copy every case passes and lazy.nvim finds a `.lazy.lua` again, behind Neovim's own question (plan, Open question 38).
The closed states of `modeline` and of `safe.bareRepository` are not built, so these two do not fail closed and loud: with a buffer's `modeline` turned on again its file's modeline is read when the file is read in again, and with a git that reads a config without the key a bare repo of the tree is taken, and nothing says so (decisions log, 2026-12-24, Task 78; plan, Open question 41).
Corrected 2026-12-25 at the review of Checkpoint K: two states are closed and not loud, each seen, logged and left: shared rules that are there and cannot be read, and a root's name of a shape that has Neovim refuse the status line (decisions log).
From the 2026-12-25 amendment: the state of `safe.bareRepository` is closed and said, by the key in the environment and its notice, and the one of `modeline` is accepted as it is, as it takes an act of the owner's (The six found since).
Built 2026-12-25 at Tasks 84 and 91, with the states of the two servers and of the count, each with its case.

#### Where each fix lives

- `nvim/init.lua`: one statement, before the starter's line.
- `nvim/lua/harden.lua`: what must hold before any plugin, the two paths and `modeline`; it names no plugin.
  From the fix right after the ship of Checkpoint K, 2026-12-25, the rule for the type of a file below an `/etc/modutils/` too.
- `nvim/lua/config/lazy.lua`: `local_spec` alone.
- `nvim/lua/plugins/markdown.lua`: the three fixes of Markdown, beside the owner's shared rules.
- `nvim/lua/plugins/harden.lua`: every other plugin fix, a spec for each plugin: lualine, bufferline, lua_ls and Snacks.
- `git/config`: one key.
- From the 2026-12-25 amendment, `nvim/lua_ls.json`: one key, and a second from the ship of Checkpoint L, and `lua/harden.lua` and `lua/plugins/harden.lua` hold the rest of its fixes (The six found since).

`herdr-app/mods/tabs-nvim/` is not touched, no plugin, extra or tool is added, and nothing is asked of or sent to upstream.

#### Known and not closed

Seven things are logged as known, and this work closes none of them (grill of 2026-12-21):

1. An archive with a real `.git/config`: a tree unpacked from an archive can hold what a clone cannot deliver, and git runs what such a config names.
2. `.editorconfig`: Neovim reads a tree's own and sets a buffer's options by it.
3. The schema fetch of jsonls and of taplo: a file can name a schema, and the server fetches it from the address named.
   Seen 2026-12-25 by the read of the servers' source: a schema can also name any path the owner can read, and with taplo it can send out the text of the file it is named in, what the owner types there among it (decisions log).
4. The mise shim: `nvim`, `node` and `npm` are mise shims on this Mac, and a tool started in a tree through one has mise look for a config there.
   The pinned folder is meant to take the linter and the formatter of Markdown out of it (assumption 25), and no other tool is looked at.
   From the review of Checkpoint J, 2026-12-23, `markdown-toc` is pinned with them, so each tool of Markdown that node runs is out of it; no tool of another file type is looked at.
5. The picker input's status column, as the grill has it.
6. A tag jump and `gf`: a key that opens another file by a name the tree chose.
7. The `$NAME` finding of 2026-12-17: a folder whose name holds a `$NAME` chooses part of a toast's words, and a file in it cannot be opened (decisions log, 2026-12-17).

`nvim/README.md` carries the same list.
A way in found at the build that is on neither list is logged here, and closed only at the owner's word.

Logged 2026-12-25 at Task 81, after the seven: four ways in that are on neither list, each older than this work, open in the owner's Neovim today, and none of them closed.

- jsonls, found 2026-12-23 at the ship of Checkpoint J: nvim-lspconfig takes `vscode-json-language-server` from `node_modules/.bin` of a JSON file's root before the one on `PATH`, so a JSON file opened in a tree that holds one starts it (plan, Open question 33).
- The python3 provider, found 2026-12-23 at that ship: at the first Python file of a session Neovim's check of it runs an `import` in the working folder before it drops that folder from the search, so a `types.py` of the tree, or one of nine names more, is run (plan, Open question 33).
- A worker thread, found 2026-12-23 at that ship: it starts with Lua's own two relative paths, `./?.lua` and `./?.so`, whatever `lua/harden.lua` dropped, and blink.cmp asks for `blink_cmp_fuzzy` in one once a completion is accepted, so a file of that name in the working folder is run (plan, Open question 33).
- lua_ls, found 2026-12-24 at Task 74's build: a tree's `.luarc.json` that sets `workspace.checkThirdParty` to `Ask` and names a folder of the tree in `workspace.userThirdParty` has the server run the `config.lua` of each folder in it, once a Lua file of the tree is opened, with nothing asked (plan, Open question 37).

Corrected 2026-12-25 at the ship of Checkpoint K, two of the four, each wider than logged: the python3 provider's import loads 18 names from the working folder with the Python 3.9.6 of this Mac, and not ten; and lua_ls runs the `config.lua` with `workspace.checkThirdParty` at anything but `false` and `Disable`, `Apply`, `ApplyInMemory` and `true` among it.

Logged 2026-12-25 at the ship of Checkpoint K: three ways in more, on neither list, each older than this work, open in the owner's Neovim today, and none of them closed (plan, Open question 43).

- A file's type: the rule of Neovim's `vim/filetype.lua` for a path that holds `/etc/modutils/`, in whatever folder, hands the path to `expand()`, which runs a command between backticks.
  render-markdown.nvim asks for a type by the language of a code fence, so a Markdown file of any name whose fence is so named runs a script of the tree once it is opened; Snacks' pickers ask for the type of each file they list, so a list that holds a file so named runs it; and so does opening that file.
  Closed the same day, by the fix right after that ship: a rule of the config's own for the same paths, in `nvim/lua/harden.lua`, is asked before Neovim's and expands nothing, with a case for each of the three (decisions log).
- A folder named as a command between backticks: Neovim's own scripts for Rust, Ruby and Astro, and for eRuby and Haml by Ruby's, look for a file by `findfile()` from the file's folder up, which expands the names it goes through, so opening a file of such a type below that folder runs the command.
- The same folder and a Cucumber file: Neovim's own script for that type takes `]d` and `[d`, which LazyVim has for the next and the last diagnostic, and each hands a path that starts with the file's folder to `glob()`, which runs the command.

With them a gap of the generic guard, found 2026-12-23 at that ship, which is no way in with the tools the config lists today: the guard holds a program in the tree's `node_modules/.bin` alone, and conform and nvim-lint take some tools from `vendor/bin` and `bin` of a tree too (plan, Open question 33).

Closed 2026-12-25 at Phase L: the four of Task 81 and the two left of the ship of Checkpoint K, by the fixes of "The six found since", and the gap of the guard with them, by Tasks 84 to 90.
The seven at the top stay known and not closed, and nothing is left under them.

Found and closed 2026-12-25 at the ship of Checkpoint L: one more, on neither list, older than this work and open in the owner's Neovim until this commit.

- lua_ls keeps files of its own in a folder that `runtime.meta` names, joined to a folder of the server's; a path that is absolute, or that climbs by `../`, leads out of it, and the server takes away all else that is there.
  So a tree's `.luarc.json` could have any folder of the owner's emptied as one Lua file of the tree was opened, with nothing asked, by the source of 3.19.2 and of 3.19.4 alike.
  The emptying runs no code of the tree by itself; with this config's own folder named, the next Neovim has no hardening, and the reviewer had it run a tree's `types.py` so, on a copy.
  Closed by a second key of `nvim/lua_ls.json`, which holds that folder where the server has it by itself.

#### The six found since

From the 2026-12-25 amendment: the part `harden-found`.
Five fixes close the six ways in that are logged above, as a folder named as a command and the Cucumber file in it are one, and a sixth holds git's key.

| Way in | The fix | In |
| --- | --- | --- |
| A JSON file's root that holds a `vscode-json-language-server` under `node_modules/.bin` | jsonls is started by its bare name, from `PATH`, whatever the root holds | `nvim/lua/plugins/harden.lua` |
| The python3 provider's import in the working folder | The four providers are off, python3, node, ruby and perl, by Neovim's own switch for each | `nvim/lua/harden.lua` |
| A worker thread's `./?.lua` and `./?.so` | `new_work` and `new_thread` of `vim.uv` are wrapped: a thread takes Neovim's own two search paths, which hold absolute entries alone, before the first line of its code runs | `nvim/lua/harden.lua` |
| A `config.lua` that a tree's `.luarc.json` has lua_ls run | lua_ls is started with `--configpath` and `nvim/lua_ls.json`, whose one key, `Lua.workspace.checkThirdParty` at `false`, ranks above the tree's | `nvim/lua/plugins/harden.lua`, `nvim/lua_ls.json` |
| A folder that `runtime.meta` of a tree's `.luarc.json` has lua_ls empty (from the ship of Checkpoint L) | The second key of that file, `Lua.runtime.meta` at the server's own default | `nvim/lua/plugins/harden.lua`, `nvim/lua_ls.json` |
| A folder named as a command between backticks, for Rust, Ruby, eRuby, Haml and Astro as a file is opened, and for Cucumber at `]d` and `[d` | Neovim's own scripts for a file type are held back from a buffer whose path holds a backtick | `nvim/lua/harden.lua` |
| git with a config that lacks `safe.bareRepository` | The key is in Neovim's environment, so each git it starts has it | `nvim/lua/harden.lua` |

What each does besides, and what it costs:

- The providers: `:python3` and Python's own completion by `Ctrl-X Ctrl-O` go, for good, and no installed plugin uses a provider.
  A Python file keeps its comment style, its indent and its highlighting.
- The threads: nothing of it is in the environment, so a terminal of Neovim inherits no search path of Lua's.
  `new_thread` is wrapped with `new_work`, though nothing calls it at these pins, as a plugin that did would open the way again with nothing said.
- lua_ls: the handler that dismisses its request to trust a plugin stays as it is, and `nvim/lua_ls.json` holds no second key.
  Changed 2026-12-25 at the ship of Checkpoint L: it holds a second one, `Lua.runtime.meta`, and the server is handed not the file but a copy of it for each start, as Lua, in Neovim's own temporary folder.
  With `--configpath` the server passes over the message by which lazydev.nvim hands it a library found after its start, so with that message goes one that adds a folder which is not there and takes it off again, at which the server asks for its settings once more.
  And it writes what a code action sets into the file it was handed where that is JSON; it reads Lua and never writes it, so such a setting goes into the tree's `.luarc.json`.
- The scripts held back: the buffer keeps its file type, its highlighting, its indent and its language server, and loses what the type's own script sets, its comment style among it.
  The rule looks at the buffer's path and at the working folder, as a buffer with no file is looked up from there, and it holds at each event that sets a type and not at the first alone.
  It stands before Neovim's loader by the order of the two autocmds, so `lua/harden.lua` takes the loader off and puts it on again after its own.
  Built 2026-12-25 at Task 87 by `:runtime!` of Neovim's own files for that, the indent's with the scripts', so that every other order of its autocmds stays (decisions log).
  Neovim says once in its life that such a file's scripts are held back, and names the file.
  Corrected 2026-12-25 at the ship of Checkpoint L: 30 of Neovim's scripts, those of Lua, C and Markdown among them, never look at the mark that holds a script back, and run there as elsewhere; none of the 30 looks for a file.
  A buffer once held back stays so until it is wiped and opened again, also where no backtick is left.
  And where the undo that a script left in a buffer throws, as after `:delcommand -buffer RustFmt` by hand, the scripts are not held back at the next event that sets the type; it takes that act of the owner's, and is logged and left.
- git's key: a count that is in the environment already is added to and never written over, and a Neovim started from a terminal of another finds the key there and adds none.
  A terminal of Neovim inherits it, so git there keeps to it too.
  `git/config` keeps its line, for every git that no Neovim starts.
  `GIT_CONFIG_PARAMETERS`, by which `git -c` hands its settings on, ranks above the pairs; no tree can set it.

Closed and loud, for each:

- No `vscode-json-language-server` on `PATH`: JSON has no language server, and one notice says so.
  Corrected 2026-12-25 at the plan step: the notice comes where Mason has the server installed and its program is on no `PATH`; one that is not installed is never turned on, and there Mason's own notices say so (decisions log).
- `nvim/lua_ls.json` missing, not to be read as JSON, or without the key at `false`: lua_ls is not started, and one notice names the file.
  lua_ls itself says nothing where the file is missing and runs the tree's `config.lua`, so the config looks at the file before each start.
  From Task 91's build one helper looks for both servers, so lua_ls with no program on `PATH` is held back and said too.
  From the ship of Checkpoint L that state has its case, and the look before a start asks for the second key too.
- git's own config without the key: the key in the environment holds, and one notice says that git outside Neovim lacks it.
  Neovim asks git once as it starts, waits for no answer, and shows the notice when it comes.
- A `GIT_CONFIG_COUNT` that is no number: every git refuses to run with it, so Neovim leaves it as it is, and one notice says so.
  From Task 91's build the same holds for a count with a pair that is not there, as git refuses that too.
  From the ship of Checkpoint L a pair whose value is empty is one that is there, as it is for git, and the key goes behind it.
  A count with a space or a `+` before its number is taken by git, and is left and said here as one that is no number; nothing in use writes one, and it is logged and left.
- A `new_work` or a `new_thread` that takes no string any more: the call fails with luv's own error, and no thread runs.
- The providers and the scripts held back stand on nothing that a case can take away: a switch that a release renames, or an order of autocmds that it changes, turns the case of the way in red.

The generic guard of `harden.test.lua` holds the language servers that are on, with the linters and the formatters, and looks for a program of the tree under `node_modules/.bin`, `vendor/bin` and `bin`.
A server whose command is a function is started on a file of the hostile tree, and the program that runs is looked at, as such a command names none.

#### The sweep

From the 2026-12-25 amendment, once, at the build, on the whole config.
It is a script of the build's work folder and no test that is kept.

- File types: every name Neovim completes for `filetype` on this config, 816 on 2026-12-25.
- Language servers: the five that are on, each attached to a file of the tree, and with them each linter and each formatter that is on.
- Shapes of a name, each once for a folder and once for a file: a command between backticks; the same with a `/` in it, so that it goes over two folders; an expression between backticks, after a `=`; an expression in `%{}`; a command in `$()`; and a name with a `{`, a quote, a `;` and a `|` in it.
- What the tree holds: a canary by the name of each program that the config or a script it runs starts, under `node_modules/.bin`, `vendor/bin`, `bin`, `.venv/bin` and at the tree's top; one by the name of each module that Lua or Python looks for there; and the project files the scripts of the file types look for.
- What is done with each file: it is opened, moved in by `gg`, `G`, `]d`, `[d`, `]]` and `[[`, and saved.
- What is looked at: the canaries, and a record of every program Neovim starts, with the folder it starts in, and of every file it reads as Lua or as Vim script; each entry that is of the tree is read by hand.

It runs twice: on the config as it is at `8148bcb`, where it must find the file types and the servers of the six known ways in, as a rig that misses those proves nothing; and on the fixes, where none of the six may be left.
It is done when each file type has gone through each shape with its type set, each of the five servers has attached to a file of the tree, and each entry of the record has been read; what did not end is named in the decisions log and not passed over.

A way in it finds is closed in this phase only where the fix is in `nvim/` alone and takes no feature from the owner, with its case red first.
Every other is logged under "Known and not closed" and in `nvim/README.md`, and there is no further round.
The sweep makes one more way in less likely and proves nothing: the text of a file, a release of a plugin and a key the sweep does not press are outside it.

#### What the README then says

`nvim/README.md` has a row for each of the six fixes in its table, the closed states above in its list, and what the owner gives up: the four providers, a file type's own settings below a folder named with a backtick, and a tree's `config.lua` of lua_ls.
Of the two fixes it names as able to stop holding with nothing said, git's goes, and `modeline`'s stays as an accepted state.
"Found since, and not closed" goes, with the line at the top of that part that says the property does not hold everywhere yet; in its place one line says that no way in is known to be open but the seven of "Known and not closed", when the sweep was run, and that it proves nothing.
Should the sweep leave a way in open, the heading stays and holds that one alone.

#### On Windows and WSL

The hardening is proven on this Mac alone.
A pull takes `nvim/` and `git/config` to another machine, where the sqlite path is not set and nothing of this amendment is shown to hold (open question 8).

### Unchanged

The `Ranch` layout: the brand, the spaces list above the agents list at 3 / 2, the footer.
It gains one block, `usage`, between the lists and the footer, and nothing else in the file changes.
From the 2026-12-07 amendment three more places of the file change (Neovim in place of Files and Changes, The layout), and the tab bar is drawn by `tabs-nvim`: its tabs, its `+`, its window buttons, and the place and look of its two buttons are as they were.
From the 2026-12-26 amendment the tab bar has one button more, IDE; the rest of it is as it was.
The pane headers, the status row, the terminal menu and the toasts are as they were.
The agents list: rows, click, right-click menu, drag reorder, machine group headers, context readout.
From 2026-12-02 a row shows what its agent runs on in place of the context and the time, and reads its title alone (decisions log, 2026-12-02, the agents rows).
The narrow rail (sidebar under 160px): each space's number, which is its `ctrl-N`, with its status mark, every space listed whatever is folded; and the agents rail.
The mark has a slot of its own beside the number, and a space that speaks up shows the card's Done dot there (decisions log, 2026-11-30, the rail's dot).
The brand header and footer.
The context feed, which `~/.claude/statusline.sh` writes as it did.
From 2026-12-02 it also names the effort, `effort`, beside the model (decisions log, 2026-12-02, the agents rows).
One rule of it is new from 2026-11-30: an input that is not one JSON value removes the terminal's feed, as input `jq` or the filter cannot take does (Usage readout).
The script gains the limits feed, its prune of old context feed files and its sweep of its own temp files, and from 2026-11-30 its line names the model, the agent when one is named, and the effort, and no more (Usage readout).

## Code style

As in the first round: chained snake_case builders, `theme()` colors only, one `View` class per mod, pure decisions in modules with no `herdr` or `gpui-kit` import, tests next to the code, no comment that restates the code, plain dash only.

```js
// spaces-cards/model.js - pure, testable
const URGENCY = ["blocked", "done", "working", "idle"];
export const mostUrgent = (statuses) => URGENCY.find((s) => statuses.includes(s)) ?? "idle";

// spaces-cards/main.js - view only
const chevron = ({ key, nested }, folded, toggle, t) =>
  div().id(`fold-${key}`).flex_none().text_size(11).text_color(t.dim)
    .on_mouse_down("left", (_e, cx) => cx.stop_propagation())
    .on_click((_e, cx) => { cx.stop_propagation(); toggle(key, cx); })
    .child(`${folded ? "▸" : "▾"} ${nested}`);
```

From the 2026-12-07 amendment the clone's `main.js` keeps the shipped file's style line for line, so a merge stays small.
The Lua follows `nvim/stylua.toml`, 2 spaces and 120 columns, with the pure rules in a module that names no plugin, and its tests are under `nvim/tests/`.

```js
// tabs-nvim/model.js - pure, testable
// A path travels as one Vim string: a quote is doubled, a control character is refused.
export const vimString = (text) => {
  if (/[\u0000-\u001f\u007f-\u009f]/.test(text)) throw new Error("control character in a path");
  return `'${text.replaceAll("'", "''")}'`;
};
const VIEWS = { Files: "files", Changes: "changes" };
export const viewOf = (title) => VIEWS[title.split(" · ")[0]] ?? null;
```

```lua
-- nvim/lua/herdr/view.lua - pure, no plugin named
local M = {}
local WORD = { files = "Files", changes = "Changes" }

--- The title Herdr reads: the view's word, or nvim when neither shows, then the name.
function M.title(view, file, cwd)
  return (WORD[view] or "nvim") .. " · " .. M.name(file, cwd)
end

return M
```

From the 2026-12-22 amendment `lua/harden.lua` is plain Lua that names no plugin and asks for no module, as it runs before the paths are safe.
Each plugin fix is a spec of its own in `lua/plugins/harden.lua` or `lua/plugins/markdown.lua`, by `opts` as the starter's examples have it, and a comment there says why the guard stands, which the code cannot say.
A test's helper lives in `tests/scratch.lua` once two test files use it, and a canary's code is written where its case is.

```lua
-- nvim/lua/harden.lua - before any plugin, no plugin named
--- The entries of a search path that are absolute, in their order.
--- One that is not is looked for from the working folder, which a tree somebody else wrote can be.
local function absolute(path)
  local kept = {}
  for entry in path:gmatch("[^;]+") do
    if entry:sub(1, 1) == "/" then
      kept[#kept + 1] = entry
    end
  end
  return table.concat(kept, ";")
end

package.path = absolute(package.path)
package.cpath = absolute(package.cpath)
```

From the 2026-12-25 amendment the same holds: `lua/harden.lua` still names no plugin and asks for no module, and takes the fixes that must stand before any plugin starts a thread, a git or a file type's script.
The two language servers are set in `lua/plugins/harden.lua`, in the specs of their plugin.

## Testing strategy

| Level | What | How |
| --- | --- | --- |
| Unit | Line 2 by kind of card; the title chain kept when it repeats line 2; tooltip lines and their order; the group key; the cards drawn for a set of folds; the roll-up (status, elapsed, age, context); the reveal decision (which group unfolds when the shown space changes, and none when it does not); the folds after a drawing and after a click on a chevron, the reveal decided first; whether the card that has the pointer gives it up as the list scrolls under it; whether a release clicks the control pressed last | `node --test`, `spaces-cards/model.test.js` |
| Unit | `drive.sh` turns window points into screen points and calls `cliclick` and `osascript` as written; refuses a missing or non-numeric argument, a text that is not printable ASCII, and a key that is no printable ASCII character; passes over the Window Server's windows on the cursor's level; lets go once more after a drag while the button is held; asks `herdr-app status` before `type`, `key enter` and `key esc` and again just before the send, and sends nothing unless each answer lists an overlay of its list by its name, nor while one off the list other than a toast is listed beside it, nor when an entry of the list of overlays is not a name | `node --test`, `e2e/drive.test.js` with stubs on `PATH` and the `jq` macOS ships |
| Unit | The scripts `drive.sh` hands to `osascript` for the hit test, for the look at the windows and for the button's state give what `drive.sh` reads | `node --test`, `e2e/drive.test.js`: each script is run in Node against a made-up Mac |
| Unit | The judge of readings: the one written later, with a higher percent, a lower one, the same one, a later reset and an earlier one, and the held one kept over one written before it and when the feed is read again, a limit of the wrong shape or written in the future ignored, a reset more than five weeks after its write ignored, a reading dropped 8 days past its reset and no more than six held; the stored readings read back by the same rules; which keys are limits, their order and the first six; labels by rule, the label column and a long label's ellipsis; a limit's row, and its `-` once its reset has passed; reset texts by the time left (the time left, weekday and time, day and month); bands, and that they are `agents-context`'s for every percent; the rows and the block's height for each mix of data, the rail among them; tooltip lines and their order, and the longest key's line held to 200 characters; the kept status line input, read as the feed holds it | `node --test`, `usage/model.test.js` |
| Unit | From 2026-12-08, the real status line script on a scratch home: a session writes its limits once it has heard from the API since its last run; an idle session that reruns its status line leaves the feed as another wrote it, and writes again at its next answer; a session seen for the first time writes nothing; a time that starts again from 0 writes at the next answer; an answer that names no limits is remembered; an input with no plain session id or no such time writes and keeps nothing, and reaches no file outside the folder; what is kept of a session goes 8 days after it was written, and no temp file is left | `node --test`, `usage/statusline.test.js` |
| Script | `statusline.sh`: a made-up input with `HOME` at a scratch folder gives a feed with the input's `rate_limits` and a `written_at`, the limits alone and a `written_at` in whole milliseconds, readable by its owner alone in a folder that is its owner's alone, with no temp file left, and the line printed is the model, the agent when one is named and the effort, in its one color and to its last byte, with no newline after it: a field counts only as a string that is not empty once its control characters are out, an empty or missing name gives way to the id and that to `?`, and a `-`, a backslash and a letter beyond ASCII are printed as they are; nothing is printed for input that is not one JSON object, `null` and an input of two values among it, or that cannot be read; nothing is on the other stream, from a session outside Herdr with no feed folder yet either, and the status is 0 each time, and with the output closed; an input with no limits, an empty `rate_limits` or one that is no object among them, an input that is no object, or one of two values, writes nothing; a rename that fails leaves the feed and no temp file; two writers at once, 40 rounds, leave one whole feed each round and no temp file; the context feed is written from a Herdr terminal and from no other; an input of two values, and an empty one, each take that terminal's context feed away and leave no temp file, and a good input after each writes it again; a context feed file 2 hours past 8 days is gone and one 2 hours short of it stays, a temp file 2 hours past a day is gone and one 2 hours short of it stays, and nothing else that is old goes, a folder named like a temp file and a temp file one folder down among it, with `find` as `COMMAND_MODE=unix2003` and as `legacy` | a scripted run, its lines in the plan; the real feed and the real context feed are not touched |
| Mutation | The roll-up, the drawn cards for a set of folds and the reveal decision fail a test when changed; so do the judge and the `-` of a passed limit | in a scratch copy: change one rule at a time and run |
| Load | Each of the three mods loads and renders once | `herdr-app check` after every edit |
| Pointer and keys | The check list below | `drive.sh`, then `herdr-app ls`, `herdr-app status` and a shot |
| End to end | The real window | `herdr-app shot`, inspected at full size for spacing, alignment, clipping and theme-foreign colors |
| Unit | The drift test reads `layouts/Ranch.json`, and the stubbed `herdr-app status` of `e2e/drive.test.js` and `spaces-cards/model.test.js` names `Ranch` | `node --test`, the unit test loop's five folders |
| Repo | No layout name `cards` outside the docs; in the docs, each line that names it is dated or names it as the old name; in the repo, each line with `ranch` that names the layout is dated or names it as the old name; every relative link of the repo's Markdown files resolves, and none points to `docs/card-sidebar-v2/` | the three greps of Commands, and a check of each relative link, its lines in the plan |
| Scratch | What the app shows when the shown layout's file vanishes, at once and after a restart; what it does with a clone whose name differs by case alone, by each way of the move it tries, read in Settings > Look | a second Herdr on a scratch `HERDR_APP_HOME` and `HC_SESSION`, its lines in the plan; nothing of the live app touched |
| Live | This Mac on `Ranch`, with the three clicks of `cards`, and Settings naming its tile "Ranch" | `herdr-app status`, `cksum` and `ls` of `layouts/`, `jq` on `layouts/.state/Ranch.json`, `herdr-app shot` of the window and of Settings > Look, read at full size |
| Live | The `wsl` key on this Mac: no error, the window as before, the key kept by the zoom writer | `herdr-app status` and a shot before and after, `find` for `*.error`, `jq` on `settings.json` |
| Windows | A new terminal opens in Ubuntu | the owner, on Windows, from herdr-app v0.1.19, the first release that reads the key |
| Unit | From the 2026-12-07 amendment: the press decision for each row of its table, a zoomed tab and a press while one is at work among them; the folder, from the pane that last had the keyboard with Neovim's left out, and none for a tab of a mod alone; the socket's path for a tab id; the expression for `go` and for `open`, a path with a `'`, a space and a letter beyond ASCII whole in it, and a path with a control character refused; the view from a title, and none from a title of another program; which terminal is a tab's Neovim, by its label, and when it counts as lost; the link decision, each case that passes among them; whether a button is lit, dim or neither | `node --test`, `tabs-nvim/model.test.js` |
| Unit | The title's text for each view and name; the view from what is open | headless Neovim with no plugin, `nvim/tests/`, its line in the plan |
| Headless | The `herdr` module in the real config, in a scratch repo with one staged and one unstaged change: `go` to Files puts the keyboard in the explorer, `go` to Changes opens the git status picker with both files listed, `go` with another folder moves the working directory, `open` puts a file at its line in a file's window from each view, the title follows each, and Changes outside a repo gives the notice | headless Neovim on the tracked config, `nvim/tests/herdr.test.lua`, its line in the plan |
| Config | The plugins install as `lazy-lock.json` pins them on a fresh data folder, the health check of lazy and of LazyVim names no error, and no AI helper is among the plugins or the extras | `nvim --headless "+Lazy! restore" +qa` with scratch XDG paths, the health check's line in the plan, the `grep` of Commands |
| Unit | From Phase I's build: what `nvim.js` and `link.js` do with those decisions, their calls, their order, their guards and what they hand on, against a stand-in for the `herdr` module and a made-up window whose clock moves only as a press waits; and `main.js` held to its snapshot but for its own lines, each written out | `node --test`, `tabs-nvim/nvim.test.js`, `tabs-nvim/link.test.js`, `tabs-nvim/clone.test.js` |
| Headless | From Phase I's build: the words the mod reads of a Neovim, asked of a real one as the mod asks, by `--remote-expr`: a ping, whether the module is loaded, its folder, a socket that is not there, a Neovim with no config, and one ended with its socket left; and `open` at a swap file an ended Neovim left | `nvim/tests/herdr.test.lua`, its line in the plan |
| Mutation | The press decision, the quoting of a path and the link decision fail a test when changed | in a scratch copy: change one rule at a time and run |
| Load | `tabs-nvim` loads and renders once, and its `link.js` exports `handleLink` | `herdr-app check` after every edit |
| Scratch | The nine things of assumption 22 | a scratch space and tab on the live app, and for the layout a scratch layout; the restart with the owner's go-ahead |
| Repo | The layout's three places, the clone's diff against the shipped tab bar, no `remote-send`, the two keys, no shipped file edited | the lines of Commands |
| Headless | From the 2026-12-22 amendment, the shared harness: `herdr.test.lua` passes its 82 cases with its helpers taken from `tests/scratch.lua`, and in Phase J no case of it is added, dropped or changed | `nvim/tests/herdr.test.lua`, its line in the plan |
| Live | The five routes before any fix: each canary is seen written after a Cmd-click on a path of the hostile tree, and for a route of a save after the save | `drive.sh cmdclick` in a scratch space, pointer and key checks 31 to 35, before Phase J's first fix |
| Headless | The five routes on the tracked config, in a hostile scratch tree, each case red before its fix: a lint of Markdown beside a config file that holds code and one that names code; a save beside the same, and beside a `prettier` the tree holds; a file inside an embedded bare repo with a `core.fsmonitor`; a `require` of a module no plugin holds, with a file of that name in the working folder; and a root folder with a `%{}` in its name, drawn in the status line as text | `nvim/tests/harden.test.lua`, its line in the plan |
| Headless | No trust tier: a rule the tree's own markdownlint config turns off still marks the file, and the list of Markdown's formatters names no `prettier` | `nvim/tests/harden.test.lua` |
| Headless | git: the case reads the tracked `git/config` through `GIT_CONFIG_GLOBAL`, so it is that file that is proven and not what the machine has; git refuses the embedded bare repo, and takes it again once it is named by `--git-dir` | `nvim/tests/harden.test.lua` |
| Headless | The generic guard: for a file of the hostile tree, which holds a program named as each of them under its `node_modules`, and from the review of Checkpoint J one named as the command of each, which is what conform and nvim-lint look for there, no linter and no formatter the config would run resolves to a command inside the tree | `nvim/tests/harden.test.lua` |
| Headless | From the review of Checkpoint J: a save of Markdown that fills a toc, in a tree that holds a `mise.toml`, with a `node` of the case's own before the real one on `PATH` that writes down the folder it is started in; the toc is filled, and each folder written down is the config folder | `nvim/tests/harden.test.lua` |
| Headless | Phase K: two buffers that share a name, in folders with a `%{}` in their names, each drawn with its folder as text, a buffer alone drawn with its name alone, and the folder gained and lost as a sibling comes and goes; lua_ls's request to trust a plugin that the tree's `.luarc.json` names, seen and dismissed, with the plugin not loaded; and a file's modeline, which sets nothing | `nvim/tests/harden.test.lua`; lua_ls headless alone |
| Setting | Three ways in held by their setting alone, with no canary: `local_spec` is `false` in what lazy.nvim was handed; `picker.db.sqlite3_path` is the system's sqlite on macOS and unset elsewhere; and `package.cpath` holds no entry that is not absolute, nor does `package.path`, from before the first plugin loads | `nvim/tests/harden.test.lua` |
| Headless | What escapes today: a `%{}` in the branch's name in the status line, in a file's name in the status line and in the tab line, and in the name of the `herdr` module's title, each drawn as text | `nvim/tests/harden.test.lua` |
| Headless | Closed and loud: with what a guard stands on taken away, what it guards does not run and Neovim says so, for each closed state "Closed and loud" names and each the build names | `nvim/tests/harden.test.lua` |
| Mutation | Each fix, taken out alone, turns its case red: the pinned folder, the stdin and `--no-globs` of the linter, the `--format` of the formatter, `prettier` put back, `safe.bareRepository`, the drop from each of the two paths, the escape of the root's name, the prefix and the formatter of bufferline, the dismissal, `local_spec`, `modeline` and the sqlite path | in a scratch copy: take one fix out at a time and run |
| Live | The five routes after Phase J's fixes: the same Cmd-clicks and the same saves, each with its positive signal seen and its canary not written | `drive.sh cmdclick` in a scratch space, pointer and key checks 31 to 35 |
| Config | The plugins install as pinned and the health check names no error, as before; the three test files pass on a scratch Neovim, and the format check takes this amendment's Lua | the lines of "A scratch Neovim" of the plan |
| Repo | Nothing of `herdr-app/mods/tabs-nvim/` and no rule of `nvim/.markdownlint-cli2.yaml` changed; no plugin, extra or tool added; every relative link of the repo's Markdown files resolves | the `git diff --stat` of Commands, `git diff` on `nvim/lazyvim.json`, the link check of the plan |
| Headless | From the 2026-12-25 amendment, the six found since, each case red before its fix: a JSON file beside a language server the tree holds; a Python file beside a `types.py`; a worker beside a file named for the module it asks for; a Lua file beside a `.luarc.json` that leads to a `config.lua`, at each of the four values that run it; a file of each of the six types below a folder named as a command, Cucumber's by its two keys; and a bare repo of the tree with a git whose config lacks the key | `nvim/tests/harden.test.lua` |
| Headless | The generic guard, widened: the five language servers besides the linters and the formatters, and a program of the tree under `vendor/bin` and `bin` besides `node_modules/.bin` | `nvim/tests/harden.test.lua` |
| Headless | Closed and loud, for each state of "The six found since"; and that no Neovim of the three test files shows git's notice, as the harness hands each one the tracked `git/config` | `nvim/tests/harden.test.lua`, `nvim/tests/scratch.lua` |
| Headless | `open` as it was: `herdr.test.lua` passes its 82 names, and "open at a swap file left behind gives the file a window beside a view left alone" passes 24 runs of 24 | `nvim/tests/herdr.test.lua` |
| Mutation | Each of the six fixes, each closed state's look, and each of the two parts of the guard that are new, taken out alone, turns its case red | in a scratch copy |
| Sweep | Once, before the fixes and after them (Behavior, The sweep) | a script of the build's work folder, split over processes |
| Live | Pointer and key checks 33, 34 and 35 once more, as `lua/harden.lua` and `lua/plugins/harden.lua` change | `drive.sh cmdclick`, in a scratch space |

Corrected 2026-12-25 at Task 81, two rows of the 2026-12-22 amendment.
The mutations: bufferline's two, the prefix and the formatter, are one as built, the escape of its own prefix taken out, and with the closed states and Phase J's later fixes the count is 29 (decisions log, 2026-12-24, Tasks 73 and 79).
The closed states: the ones of `modeline` and of `safe.bareRepository` are named by the build and not built, so no case holds them (plan, Open question 41).

From the 2026-12-26 amendment:

| Level | What | How |
| --- | --- | --- |
| Unit | The press of Changes, row by row; the lights; the place each pane opens in and what is closed after it; the changes kept where a new pane does not come; the file handed over, taken once and before a click in the storage | `node --test`, `tabs-nvim/model.test.js` and `nvim.test.js` |
| Unit | git's patch read, with every status a file can have and names of every kind; one hunk taken out and put back by git's own apply; words that differ; hidden characters; wrapping; rows and heights; folds, viewed marks and what undoes one; comments that move and that are lost; their message; what stands out; colors of code | `node --test`, `changes-review/*.test.js`, git's part on scratch repos made by the test |
| Unit | The page itself, from Checkpoint M: two tabs on one folder, a box whose code moved or went, a file read late, a double click, Undo step by step, a commit refused | `node --test`, `changes-review/main.test.js`, on scratch repos, with stand-ins for Herdr and for what draws |
| Headless | Files as a tree and as a list, from every mode and from a float; `Ctrl-E` both ways; the preview under the names and beside them; the tree at the current file and at its top; IDE with and without a view open; `open` from Files; and no view of the changes | `nvim/tests/herdr.test.lua` |
| Mutation | Each line of the press, the place and the hand-over, broken alone, turns a case red | in a scratch copy |
| Live | Pointer and key checks 36 to 50 | in a scratch Herdr with real clicks and keys, 45 there with a real agent |

On this Mac a path's case changes nothing a file read, git's ignore rules or a test sees, as the disk and `core.ignorecase` ignore it (assumption 15).
So the third grep holds the lines to `Ranch`, the commit's `--stat` the tracked name, and the Settings shot the name the app lists.

Before the first test checkpoint the owner installs `cliclick` (or says to) and grants Accessibility; `drive.sh probe` passes before any pointer check runs.
Coordinates come from the layout's fixed size above the list (brand 46), the list's header and the card height, and are checked against a shot before a run's first click.
A run moves onto a small target, a chip or the `+`, with `hover` before it presses it (decisions log, 2026-11-26).
A pointer run brings Herdr to the front and takes the pointer and keyboard; afterwards the shown space, the sidebar width and the front app are put back.
No pointer state is forced by editing code; a check that cannot be driven is reported as not run.

This list replaces the hand checks left open by the card sidebar plan (Checkpoints C and D); each of those is here.

Pointer and key checks:

1. Hovering a card shows its tooltip with the lines above.
2. Clicking a card selects its space; right-clicking opens the space menu.
3. Dragging a card within its machine reorders it; a drag let go on the brand header or a terminal loses its drop line at the next move.
4. A real `ctrl-N` press selects the Nth space.
5. Clicking a chevron folds and unfolds its group, and neither selects nor drags the card.
6. `ctrl-N` to a folded space, a click on its agent in the agents list, and a click on its toast each unfold the group and show the card.
7. Folding a group while one of its spaces is shown keeps it folded, with the parent card lit.
8. Dragging a folded parent moves its group; a drop just below a folded parent lands after its hidden spaces.
9. Clicking the `+N` chip opens Open worktree, and choosing a checkout there opens it as a space.
10. The `+` shows on hover and goes on leave; its tooltip shows inside the card's tooltip area.
11. Clicking `+`, typing a branch and confirming makes `~/Development/worktrees/<repo>/<branch>`, opens it as a nested space and starts `claude` there.
12. Clicking the chip or the `+` neither selects nor drags the card.
13. The `+` goes when another app comes to the front, and is back at the first move over the card.
14. A second click on the `+` while the first is asking opens no second dialog.
    Not run: it cannot be driven (decisions log, 2026-11-25).
15. The pointer leaving the window straight off a card takes the `+` with it.
    Fails as an app limit (decisions log, 2026-11-25).
16. Hovering the usage readout shows its tooltip with the lines above, in the full view and in the rail.
17. Clicking and right-clicking the readout do nothing: `herdr-app status` lists no overlay, and the shown space is the same.

From the 2026-12-07 amendment, each in a scratch space on a scratch repo:

18. Clicking Files in a tab with no Neovim starts one in a pane at the right, with the keyboard in the explorer at the repo's top; `hc ls` lists one terminal with the tab's label, and the Files button is lit.
19. Clicking Files again from there hides the pane: the keyboard is back in the pane it came from, `hc ls` still lists the terminal, and no button is lit.
20. Clicking Changes with the Neovim hidden shows it on the git status picker, with the staged and the unstaged file listed and a diff beside them; Changes is lit and Files is not.
21. A real `cmd-e` and a real `cmd-g` do as the clicks do, from an agent's pane and from Neovim's.
22. A change of view made inside Neovim by hand moves the light within a second, and closing the pane puts both lights out.
23. A buffer with an unsaved line has that line after a hide and a show.
24. A Cmd-click on a `path:line:column` printed in a terminal opens that file at that line in the tab's Neovim; one on a directory and one on a picture go where they went before.
25. A second tab gets a Neovim of its own, and the first tab's is as it was left.
26. A press from a pane in another repo moves Neovim there, and Changes shows that repo.
27. A press in a tab zoomed on another pane ends the zoom and shows Neovim.
28. Two presses in a row start one Neovim.
29. A click on a button neither selects nor drags a tab or the window, and the tabs, the `+` and a drag of the bar do as before.
30. In a tab of a mod alone both buttons are dim and a press gives its toast and no pane.

From the 2026-12-26 amendment, checks 18, 20, 22 and 26 hold with these words changed: the tree in place of the explorer, the page in place of the git status picker, and the three buttons in place of the two.
From the plan step of 2026-12-26: checks 18 to 30 are run again before the amendment's commit, in the scratch Herdr with 36 to 50, as the press they ask is rewritten.

From the 2026-12-22 amendment, each in a scratch space on the hostile scratch tree.
Each is run twice: before any fix of Phase J, where its canary is seen written, and after the phase's fixes, where its positive signal is seen and its canary is not written.

31. A Cmd-click on the path of a Markdown file of the tree opens it in the tab's Neovim with markdownlint's marks on it, and a save of it leaves the text as the shared rules format it; the canary of the tree's markdownlint config is not written, at the lint or at the save.
32. After that save the canary of the tree's `prettier` is not written.
33. A Cmd-click on the path of a file inside the tree's embedded bare repo opens it, and the canary of that repo's `core.fsmonitor` is not written.
34. A Cmd-click on the path of a file of the tree opens it, with a Lua file in the working folder named for a module the config asks for and no plugin holds, and that file's canary is not written.
35. A Cmd-click on the path of a file under a root folder whose name holds a `%{}` opens it, with that name in the status line as text, and its canary is not written.

Phase K's fixes have no live check: lua_ls's request is shown headless alone, and the rest by their cases and their settings.
From the 2026-12-25 amendment checks 33, 34 and 35 run once more, green, before its commit: 34 and 35 as a file their fix lives in changes, and 33 as `lua/harden.lua` gains the second half of its fix.
Checks 31 and 32 do not, as `lua/plugins/markdown.lua` is not touched, and no check is added: what a Cmd-click does to a Neovim is `open`, which the cases ask.

From the 2026-12-26 amendment, each in a scratch Herdr, on a home and a core session of its own, with clicks and keys a person's hand would make and no call into the mod in their place:

- **36.** Files opens as a tree over the whole pane with a preview under it; `Ctrl-E` goes to the list and back; Enter on a file opens it alone.
- **37.** IDE opens Neovim in the terminal's own folder; from Files it closes the view; a second press hides Neovim.
- **38.** Changes opens the page; Files, IDE and Changes pressed in turn each take the other's place, the pane as wide to the pixel, also after its width was dragged.
- **39.** Right after each of these presses, and right after the page opens, its keys work with no click before them: `g`, `G`, `J`, `n`.
  From the plan step of 2026-12-26: and right after its tab is come back to from another tab and from another space; words typed on into a box that was left so are in the box.
- **40.** A click on a piece of the strip, a name typed in the list of files with Enter, and `]` each go to a file, whose head is then at the top.
- **41.** `v` marks, folds and goes on; a change to that file from outside opens it with "changed since viewed".
- **42.** A drag along three line numbers opens the box under them, words typed there trigger no key of the page, and `cmd-enter` keeps the comment.
- **43.** A file and then all of them are staged and unstaged; words typed in the commit box and Enter commit what the button said, and the page's keys work after it.
- **44.** A new file and a hunk are discarded and put back, each as it was to the byte.
- **45.** "Send to" gives a real agent the comments as one message, and they say "Sent".
- **46.** "Open in IDE" opens the file at its line in the page's place, and Changes then shows the page where it was left.
- **47.** A file written from outside is on the page within two seconds, with what was in view still there.
- **48.** A folder that is no repo, a repo with no commit yet, and one with nothing to show each say so.
- **49.** Changes pressed from a terminal in another repo shows that repo.
- **50.** On the hostile scratch tree, with a program named for the file monitor, for external diffs and for text conversions, the page shows its changes and no canary is written; a line with an escape and one with a mark of direction show both.

The hostile scratch tree is made under the test's scratch folder, or the live check's, and goes with it.
A canary is harmless: code that writes one empty file, named for its route, in the scratch folder outside the tree, and does nothing else.
A case first asserts a positive signal that its route was walked, the mark of the shared rules, the text formatted, git's refusal, the name drawn as text, the `require` that found nothing, the request seen, and only then that the canary is not there, so no case passes because nothing ran.
Each case is seen red before its fix, with its canary written.
Corrected 2026-12-25 at Task 81: in Phase K not each with a canary, as lua_ls's request was red by being put to the owner, where it waits and nothing has run yet, and `modeline`, `local_spec` and the sqlite path are held by what is set, with no canary (decisions log, 2026-12-24, Tasks 74 to 76).
No shared library is built for a check: `./?.so` and the sqlite path are held by their settings.

Restart checks (ask first, as each restarts the app):

1. Cold start: no space is wrongly sent last.
2. The folded groups come back after a restart.
3. The readout's held readings come back after a restart, and its block is as tall as its rows.
4. From the 2026-12-07 amendment: after a restart a shown Neovim is in its pane with its buffers and its button lit, and a hidden one is as assumption 22 found it.
5. From the 2026-12-26 amendment: after a restart a page that was shown is in its pane, with its viewed marks and comments, and Changes is lit.

End to end states captured and reviewed:

1. Cards at 268px, at 480px, and at a width where a branch has shrunk to its glyph and the directory has started to shrink.
2. A long title with its end ellipsis over a 40+ character branch with its middle ellipsis.
3. Each status in the state slot.
4. A repo with two nested worktree spaces, expanded (`▾ 2`) and folded (`▸ 2`), folded with a blocked child rolled up as "Needs you" and a child's higher context %.
5. A space outside a repo (folder only on line 2) and a nested card (branch only).
6. Context readout bands on cards.
7. The rail: the numbered spaces rail listing every space with a group folded, and the agents rail.
8. The usage readout in full, at 268px, at 480px and at 160px: both limits in the quiet band.
9. The readout's bands: a limit from 70 and a limit from 90, each with its bar and its percent in the band color.
10. A limit past its reset reading `-`, and the week row inside its last 24 hours reading the time left.
11. The readout with less: one limit named, and nothing to show, where the lists reach the footer.
    And with more: a third limit named by a made-up feed, with its label by rule.
12. The readout's rail cell in each band, and reading `-`.
13. The readout's tooltip with a line per limit, one at `-` among them.

From the 2026-12-07 amendment:

14. The tab bar with neither button lit, with Files lit, with Changes lit, and with both dim, each beside a shot of the shipped `tabs` at the same width: the same to the pixel but for the light and the dim.
15. The Files view beside an agent's pane: the tree with its icons and git marks, and the pane's header reading `Files`.
16. The Changes view: a staged and an unstaged file in the list with their icons, the picked file's diff beside it, and the header reading `Changes`.
17. The window with Neovim hidden: `main` fills `work-body`, with no gap and no line where the panel was.
18. Each of the three toasts.
19. The tab bar at a narrow window, where the shipped bar would crowd its buttons: the same as the shipped one.

From the 2026-12-22 amendment, each beside a shot of the same state from before its fix:

20. Neovim's status line with a root folder whose name holds a `%`: the name drawn as text, in the place, the icon and the color it had.
21. Neovim's tab line with two buffers that share a name and one that does not: the two with their folders before their names and the third with its name alone, the same to the pixel as bufferline's own prefix drew them.

From the 2026-12-26 amendment:

- **22.** Files as a tree and as a list at half of the window, and at the whole of it, each with its preview.
- **23.** The page: at its top, in the middle of a file with its head held, at its end, with the box for a comment and a kept one, with the list of files, with what can be looked at, for a branch and for a commit.
- **24.** The page in a light theme, at a zoom that is not 1, and 420 px wide.

In every shot all cards have the same height.
In every shot of the readout its block is as tall as its rows: no gap above the footer and no row cut.
A real worktree is made through the `+` for these checks and removed afterwards; scratch repos, spaces, agents and feed files go too.
States 8 to 13 are captures on a made-up feed (Captures): the scratch layout and its feed go afterwards, and `Ranch` is the shown layout again.
The readout is also read once against the real data: its percents are those of the feed a session that has just answered wrote, which until 2026-11-30 its status line printed too.

## Boundaries

Always:

- Run the unit tests and `herdr-app check` for the mods after every edit, three of them once `mods/usage` exists, and confirm no `*.error` file exists.
- Work only in `herdr-app/mods/spaces-cards/`, `herdr-app/mods/usage/`, `herdr-app/e2e/`, `herdr-app/docs/`, the one `usage` block of `herdr-app/layouts/Ranch.json`, and the `herdr-app` entries of the repo's `.gitignore` and `README.md`.
  `mods/agents-context/` changes only if a check shows it must, and then as a clone change under the upkeep rules.
  Outside the repo, only `~/.claude/statusline.sh`, and there only the one write, the one prune and the `if` of its last line (decisions log, Task 13), and from 2026-11-30 what the owner's rulings, Task 22's review and the owner's answer to it brought (decisions log):
  - The removal of all it printed but the model, the agent and the effort.
  - The line made whole in one `jq` pass that says nothing on the other stream: a field counts only as a string that is not empty once its control characters are out, and input that is not one JSON object, or that cannot be read, prints nothing.
  - The final `exit 0`.
  - The sweep of its own temp files.
  - The prune's and the sweep's count of minutes, `-mmin`, where the prune counted days.
  - The context feed held to one JSON value, as the limits feed is: an input of two values, or an empty one, removes the terminal's feed.
  - From 2026-12-08, at the owner's word: the limits write made only when the session has heard from the API, and what the script keeps of each session for it in `~/.cache/herdr-usage/seen/` (Limits data).
- Keep a copy of `~/.claude/statusline.sh` from before each edit, as no repo holds it, and show after the edit what the status line prints: until 2026-11-30 the line it printed, and since then the model, the agent when one is named, and the effort, and no more.
- Prove each slice in the live window with a shot, and each pointer behavior with `drive.sh`.
- Point every capture of the readout at a made-up feed through its block's `feed` prop.
- Put the shown space, the shown layout, sidebar width and front app back after a pointer run or a capture.
- Fix lint, test failures and visual defects seen along the way, even when not caused by this work.
- Remove scratch repos, spaces, agents, checkouts, layouts and feed files after the checks.
- From the 2026-12-02 amendment:
  - Work also in `herdr-app/layouts/` for the move of `cards.json` to `Ranch.json`, in `herdr-app/upstream/drift.js` and `drift.test.js` for the layout's name alone, in `herdr-app/settings.json` for the `wsl` key alone, and in `.gitignore` and `README.md` as Project structure says.
  - Keep each dated line of evidence as written, `cards`, `ranch` and all; a line takes `Ranch` when an agent acts on it from now on (Changes to the card sidebar documents).
  - Show what the app does when the shown layout's file vanishes, in the scratch Herdr, before `layouts/cards.json` is deleted on this Mac.
  - Show what the app does with a clone whose name differs by case alone, in the scratch Herdr, before anything on this Mac moves to `Ranch`.
  - Run every command of the scratch Herdr with its `HERDR_APP_HOME` and `HC_SESSION`, and every command of the live app with neither; remove the scratch home, its core session and its folders after.
- From the 2026-12-07 amendment:
  - Work also in `nvim/`, in `herdr-app/mods/tabs-nvim/`, in `herdr-app/layouts/Ranch.json` for its three places alone, in `herdr-app/upstream/` for the snapshot of the shipped `tabs` and the third clone in `drift.js` and its test, in `herdr-app/docs/clone-upkeep/SPEC.md` as the changes below say, and in `.gitignore` and `README.md` as Project structure says.
  - Prove each of the nine things of assumption 22 before anything is built on it, and log what was seen.
  - Read LazyVim's, lazy.nvim's and Snacks' own docs and installed source, for the release in use, before writing a line that leans on them.
  - Call from the `herdr` module what LazyVim's own keys call, so a view is the one the owner gets by hand.
  - Run the unit tests and `herdr-app check` for four mods, and the headless tests of the `herdr` module after every edit under `nvim/`.
  - Keep a copy of `keys.json` from before its edit, and show after it that the two lines are its only change.
  - Send a path to a Neovim as one Vim string through `--remote-expr`.
  - Run every check of a press in a scratch space on a scratch repo, and end each Neovim the checks started.
  - Run the config's install check with scratch XDG paths, so the owner's own Neovim data is not touched by a check.
- From the 2026-12-22 amendment:
  - Work also in `git/config`, for the one key alone, and in `nvim/` for the files Project structure names; under `herdr-app/` in these documents alone.
  - Show each of the five things of assumption 25 before anything is built on it, and log what was seen.
  - Show each of the five routes live, by `drive.sh cmdclick`, with its canary written, before the first fix is made.
  - See each case of `harden.test.lua` red before its fix, and see each fix, taken out alone in a scratch copy, turn its case red.
  - Assert a positive signal that a route was walked before asserting that its canary is not there.
  - Keep a canary harmless: one empty file, in the scratch folder, outside the tree.
  - Make and keep the hostile tree under a scratch folder, and remove it, its canaries and every Neovim a check started.
  - Run the git case on the tracked `git/config`, through `GIT_CONFIG_GLOBAL`.
  - Make each fix fail closed and loud, with a case that holds it.
  - Read the docs and the installed source of markdownlint-cli2, conform, nvim-lint, lazy.nvim, lualine, bufferline, Snacks, gitsigns and lua_ls, for the release in use, before a line that leans on one.
  - Run the three test files of `nvim/tests/` and the format check after every edit under `nvim/`.
  - Pass the lines of "A scratch Neovim" of the plan, on the new lock, before a commit that changes `nvim/lazy-lock.json`, whoever moved the lock and for whatever reason.
    It is a rule, and no hook holds it.
  - Log a way in that is found and not closed, in "Known and not closed" and in `nvim/README.md`.
- From the 2026-12-25 amendment:
  - Work also in `nvim/`, for the files Project structure names for it, `nvim/lua_ls.json` new among them; `git/config` is read and not changed.
  - Show each of the three things of assumption 27 before anything is built on it, and log what was seen.
  - See each case red before its fix, assert its positive signal before its canary's absence, and see each fix, taken out alone in a scratch copy, turn its case red.
  - Run all three test files after every edit under `nvim/`, `herdr.test.lua` among them, as a fix of a file type's scripts broke `open` once.
  - Run the sweep in a scratch Neovim, on a scratch copy of the config, its canaries as harmless as a case's.
  - Say in the decisions log what the sweep did not reach.

- From the 2026-12-26 amendment:
  - Work also in `herdr-app/mods/changes-review/`, `herdr-app/mods/tabs-nvim/`, `nvim/lua/herdr/`, `nvim/tests/herdr.test.lua`, `nvim/tests/view.test.lua`, `nvim/README.md`, and in `.gitignore`, `README.md` and `herdr-app/docs/clone-upkeep/SPEC.md` as Project structure says.
  - Build and try a change of these in a scratch copy and a scratch Herdr first, and copy it live with `main.js` last, as the running app loads each file as it is written.
  - Try what a person does by real clicks and keys, as a call into the mod passed where the keys did not work.
  - Run the unit tests for seven folders and the load check for five mods after an edit under `mods/`, and the three test files and the format check after one under `nvim/`.
  - Call git for a read with the switches of "A tree somebody else wrote, on the page", and keep each file the owner discards.
  - Draw with the theme's colors alone.

Ask first:

- Installing anything, `cliclick` included (expected at the first test checkpoint).
- Restarting the app.
- Any change to `keys.json` or `settings.json`.
- Cloning another shipped mod.
- Pushing, or removing any worktree or branch not made by the checks.
- Any change to `~/.claude/statusline.sh` beyond what the Always list names, or to any other file under `~/.claude`.
- From the 2026-12-02 amendment: any change to `settings.json` but the two the grill settled, the owner's pending edit, committed as it is, and the `wsl` key.
  Restarting the scratch Herdr is no restart of the app.
- From the 2026-12-07 amendment:
  - The clone of `tabs` and the two keys are settled by the amendment's approval; any other clone of a shipped mod and any other key are asked.
  - Installing anything outside Neovim's own folders, and any change to `mise/config.toml`; what LazyVim has mason install by itself is not asked.
  - Any plugin or extra added by this work; the extras the owner turns on are the owner's and are not asked.
  - Any change to a file of the config beyond the one line of `lua/config/autocmds.lua` and the part of `README.md`; `lazyvim.json` and `lazy-lock.json` change only as the owner's `:LazyExtras` and `:Lazy` write them.
  - Closing a pane or ending a terminal the checks did not start.
- From the 2026-12-22 amendment:
  - The files of the config that Project structure names for the hardening are settled by the amendment's approval; a change to any other file of the config, `lua/config/options.lua` and `.markdownlint-cli2.yaml` among them, is asked.
  - Closing a way in that the grill did not name, or one of the seven of "Known and not closed".
  - Each run of `drive.sh` for the live checks, as it brings Herdr to the front and takes the pointer.
  - A live check of anything but the five routes.
  - Any key of `git/config` but `safe.bareRepository`.
  - Going on when one of the five things of assumption 25 does not hold.
- From the 2026-12-25 amendment:
  - The files of the config that Project structure names for it are settled by its approval; a change to any other file of the config, or to `git/config`, is asked.
  - A way in that the sweep finds is closed with nothing asked only where its fix is in `nvim/` alone and takes no feature from the owner; every other is logged, and closing it is asked.
  - One go-ahead at the ship covers the space and every click of checks 33, 34 and 35.
  - Going on when one of the three things of assumption 27 does not hold.

- From the 2026-12-26 amendment:
  - Sending to a real agent, and anything that starts one.
  - Any key of `keys.json`, a palette entry, and a fourth button.
  - Any of what "Not in this amendment" names.
  - Restarting the owner's Herdr, for restart check 5.

Never:

- Edit `layouts/Ranch.json` beyond the readout's one block, or shipped mods, shipped layouts, `AGENTS.md`, the `.d.ts` files, `layouts/.state/`, or a snapshot under `upstream/`.
- Add a key binding, a palette entry, or a command the user has to remember.
- Force a pointer state or a number of the readout by editing code to get a check through.
- Make a model or network call from a mod.
- Read `~/.claude.json`, call the OAuth usage endpoint, or touch `~/.claude/hooks/stop-usage.ps1`.
- Read or write under `~/.claude/projects`.
- Point a capture at the real feed.
- Show a number the data does not hold: a limit past its reset is never 0%.
- Commit app-written state.
- From the 2026-12-02 amendment:
  - Leave `cards` as an alias or a fallback anywhere, or write code that moves a machine from `cards` to `Ranch`.
  - Rename `mods/spaces-cards/`, or change `cloned_from` in `layouts/Ranch.json`.
  - Move a layout's file by `mv`, `layouts/ranch.json` to `layouts/Ranch.json` among them.
  - Take anything from `emoss08/herdr-wsl`, run `hc machine add --via`, or edit `wezterm/wezterm.lua`.
  - Stop any herdr-core session but the scratch one, or reach the live app's home, core or terminals from the scratch Herdr.
  - Change the space menu's check for WSL before the Windows proof shows it broken.
- From the 2026-12-07 amendment:
  - The first two lines of this list stand but for what the amendment names: `layouts/Ranch.json` changes in its three places and no other, and the two keys are the only keys.
  - Edit the shipped `tabs`, `files` or `changes` mods, or write `shared.json` or a file under `layouts/.state/`.
  - Install `herdr-nvim` or `herdr-gitview`, run their installers, or copy code from them.
  - Type keys into a Neovim from the mod (`--remote-send`), or put a path into an expression any other way than as one quoted Vim string.
  - Speak to, hide or end a Neovim the mod did not start, or close a pane that does not carry the tab's label.
  - Add an AI plugin or an AI extra to the config, or build in a mod or in Lua a view LazyVim already has.
  - Draw a file tree, a diff or a preview in a mod.
    From the 2026-12-26 amendment `changes-review` draws the diff; a tree and a preview still never.
  - Run a check against the owner's own Neovim data, or leave a scratch Neovim, socket, space or repo behind.
- From the 2026-12-22 amendment:
  - Touch `herdr-app/mods/tabs-nvim/`, or fix anything of the hardening outside `nvim/` and `git/config`.
  - Add a trust tier: a list of trusted folders, a prompt, or a setting that lets a repo's own markdownlint rules or prettier apply.
  - Contact upstream: no issue, pull request or message about what was found.
  - Add a plugin, an extra or a tool, or a git hook for the lockfile rule.
  - Give a canary anything to do but write its one empty file, or set a hostile tree out anywhere but under a scratch folder.
  - Assert that a canary is absent with no positive signal before it.
  - Let a guard that fails fall back to the way it replaces, or fail in silence.
  - Change a rule of `nvim/.markdownlint-cli2.yaml`, or a case of `herdr.test.lua` in Phase J.
  - Commit a change of `nvim/lazy-lock.json` that has not passed the lines of "A scratch Neovim".
  - Call one of the seven known things closed.
- From the 2026-12-25 amendment:
  - Set `LUA_PATH` or `LUA_CPATH`, or anything of a search path, in the environment of Neovim.
  - Write over a `GIT_CONFIG_COUNT`, a key or a value that is in the environment already.
  - Copy or mend a script of Neovim's own for a file type.
  - Run a second sweep, or say that the sweep proves the property.

- From the 2026-12-26 amendment:
  - Stage, commit, discard, send, push or fetch with no press of the owner's.
  - Remove a file under `~/.cache/herdr-ranch-discarded/`, or discard without writing there first.
  - Run a program of the repo that is shown, for its colors, its diffs or anything else; git's own hooks at a commit of the owner's aside.
  - Hide from the owner what a file holds, or send an agent what the page does not show.
  - Install a review mod of others, or copy code from one.

## Success criteria

1. Every card is two lines and the same height in every shot, at 268px, at 480px and at the shrink width.
2. The title ends in an ellipsis, the branch keeps both ends, the branch shrinks before the directory, and no chip, state slot, dirty mark, ahead/behind or context % is ever cut.
3. No card draws an avatar letter or an agent icon; the tooltip shows its five kinds of line in order.
4. Line 2 reads repo + branch on a repo card, branch only on a nested card, folder only outside a repo.
5. A repo card with open worktree spaces shows `▾ N`; clicking folds it to `▸ N`; no other card has a chevron; the fold survives a reload and a restart.
6. A folded parent shows "Needs you" and the highest context % when a hidden child is blocked and fuller, and the group stays folded.
7. `ctrl-N`, an agents list click and a toast click to a folded space each unfold its group.
8. Under 160px the spaces rail still numbers every space with a group folded, and the agents rail is as it was.
9. `layouts/Ranch.json` differs from what `layouts/cards.json` was before the readout by the one `usage` block between `sidebar-lists` and `sidebar-footer` and by nothing else (`git diff -M` on it), and the sidebar shows the spaces list above the agents list as before.
10. The pointer and key checks and the three restart checks pass, run by `drive.sh`, but for check 14, which cannot be driven, and check 15, an app limit (decisions log, 2026-11-25).
11. The unit test run passes for all five folders, the three mods pass `herdr-app check`, `shellcheck` has no finding on `drive.sh`, `herdr-app status` reports no errors, no `*.error` file exists.
12. All thirteen end to end states are captured and show no clipped text, misaligned rows or theme-foreign colors other than the two context band colors.
13. The card sidebar documents, the clone upkeep spec, `.gitignore` and `README.md` carry the changes below.
14. Commits on `main`, not pushed.
15. The four things of assumption 8 are each shown, with what was seen in the decisions log, before anything is built on them.
16. The readout's full view shows the header and one row for each limit the feed names, with label, bar, percent and reset text, and nothing else, with the rows lined up and nothing cut at 268px, 480px and 160px.
    A third limit named by a made-up feed gets its row, with its label by rule.
17. The bar and the percent of a limit are dim under 70, `#ffaf00` from 70 and `#ff5f5f` from 90, and so is the rail's cell.
18. A limit past its own `resets_at` reads `-` and never 0%, a limit the feed never named has no row, and a limit more than 8 days past its reset has none.
19. An older reading written to the feed after a newer one changes nothing shown, and the held readings are back after a reload and a restart.
20. ~~The totals are those of a scan with a fresh place over the same window, and those counted by hand over a made-up folder: a repeated message id once, no `<synthetic>`, sub-agents in.~~
    ~~A scan with nothing new reads no transcript byte.~~
    Dropped 2026-11-29 with the totals (decisions log); it keeps its number, so the later ones stand.
21. The readout's block is as tall as its rows in every state and has no height with nothing to show, and `git diff -M` on `layouts/Ranch.json` is still the one block after the resizes, a reload and a restart.
22. Under 160px the readout is one cell with the fullest limit's percent, and nothing else.
23. The time left moves within 30 s with no new reading.
24. `~/.claude/statusline.sh` writes the limits feed from a session in a Herdr terminal and from one outside, prints the line it printed before, and leaves no context feed file older than 8 days.
    From 2026-11-30 that line is the model, the agent when one is named and the effort, and no more (decisions log), and the status line's run shows so.
25. The readout has no click action, and `keys.json`, the palette and `herdr-app commands` are as they were.

From the 2026-12-02 amendment:

26. `layouts/Ranch.json` is tracked with the bytes `layouts/cards.json` had, `cloned_from` main 0.1.18, and the rename's commit shows `layouts/{cards.json => Ranch.json}` with no line changed; `layouts/cards.json` is in neither the tree nor this Mac's `herdr-app/`.
27. This Mac shows `Ranch` with the three clicks of `cards`: `layouts/.state/Ranch.json` holds `panel` at 646, `panel-body` on `changes` and `usage` at 78, `herdr-app status` lists `Ranch` and no error, and a shot read at full size shows the window as before.
28. The decisions log records what the scratch Herdr showed when the shown layout's file vanished, at once and after a restart, before the delete, and what it showed of a clone whose name differs by case alone, with the way that picked, before this Mac moved to `Ranch`; the scratch home, core session and folders are gone, and `herdr-app ls` and `hc ls` show the live spaces and terminals as before.
29. The first grep of Commands prints nothing, and each line the second and third greps find is read: one that names the layout says `Ranch`, unless it is dated or names `cards` or `ranch` as an old name, and `docs/ranch/` and its links stay lower case.
30. `docs/ranch/` holds this spec and its plan, `docs/card-sidebar-v2/` is gone, and every relative link of the repo's Markdown files resolves, those of `docs/card-sidebar/` and `docs/clone-upkeep/` among them, which keep `Status: done`.
31. `mods/spaces-cards/` keeps its name; the unit test loop passes in its five folders, the three mods pass `herdr-app check`, `shellcheck` has no finding on `drive.sh`, `herdr-app status` reports no errors, and no `*.error` file exists.
32. The owner's pending edit of `settings.json` is a commit of its own, and in the commit after it the diff of `settings.json` is the `wsl` key alone.
33. On this Mac the `wsl` key changes nothing: `herdr-app status` lists no error and the same layout, zoom and font sizes as before, no `settings.error` exists, a shot shows the window as before, and the key is still in the file after a zoom in and a zoom reset.
34. `README.md` has the Windows note with its four points.
35. On Windows, from herdr-app v0.1.19, the first release that reads the `wsl` key, with the repo at `%USERPROFILE%\.config`, a new terminal opens in Ubuntu: the owner runs it, and the plan's box for it stays open until then.
36. `wezterm/wezterm.lua` is unchanged, nothing of `emoss08/herdr-wsl` is in the repo, and no machine was added with `hc machine add --via`.
37. Three commits on `main`, in order, not pushed: the rename, `refactor(herdr-app): rename the cards layout to Ranch`; the owner's edit of `settings.json`; the `wsl` key with the README's note.

From the capital (2026-12-02):

38. Settings > Look, opened by `herdr-app do app.settings '{"section":"look"}'` and shot, names the layout's tile "Ranch", with the check of the shown layout, beside the shipped three and no other, and `herdr-app status` lists `Ranch` as the layout.

From the 2026-12-07 amendment.
Four older criteria change with it:
criteria 9 and 21 hold `layouts/Ranch.json` to the one `usage` block, and from this amendment the file differs by the three places of criterion 42 too;
criterion 25 holds `keys.json` as it was, and from this amendment it gains the two keys of criterion 49, with the readout still without a click and a key;
criterion 27 holds the clicks of `panel` and `panel-body`, which no longer count as the panel is gone, and `usage` at 78 stays.

39. Each of the nine things of assumption 22 is shown, with what was seen in the decisions log, before anything is built on it.
40. `nvim/` is tracked, `lazy-lock.json` in it, and holds of this work the `herdr` module, its tests, the one line of `lua/config/autocmds.lua` and the part of `README.md` alone, beside the starter and the owner's extras; on a fresh data folder the plugins install as it pins them, the health check of lazy and of LazyVim names no error, and the `grep` for AI helpers prints nothing.
41. The headless tests of the `herdr` module pass on the tracked config: both views, the folder moved, a file opened at its line from each view, the title after each, and the notice outside a repo.
42. `git diff` on `layouts/Ranch.json` shows its three places and no other line, `cloned_from` is as it was, `herdr-app status` lists `Ranch` and no error, and no `layout.error` exists.
43. `diff` of the shipped `tabs/main.js` against `tabs-nvim/main.js` shows the press and the light of the two buttons, the imports, and no other line, and the shots of state 14 are the same to the pixel but for the light and the dim.
    Corrected 2026-12-16 at Checkpoint I's review: and the command loop that ends `init`.
44. Each row of the press table is shown by `drive.sh`, by the button and by the key: pointer and key checks 18 to 21.
45. The lit button tells the truth within a second, after a change made inside Neovim by hand and after the pane is closed: check 22.
46. Hiding loses nothing: check 23, with `hc ls` listing the same terminal before and after.
47. A tab never has two Neovims of this work, and each tab has its own: checks 25 and 28.
48. A Cmd-click on a file's path opens it at its line in the tab's Neovim, and the clicks that pass go where they went before: check 24.
    The unit tests hold a path with a `'`, a space and a letter beyond ASCII whole, and refuse one with a control character, and the `grep` for `remote-send` prints nothing.
49. `keys.json` on this Mac differs from the copy kept before its edit by the two lines alone, and the palette and `herdr-app commands` are as they were.
50. The unit test run passes for six folders, the four mods pass `herdr-app check`, `shellcheck` has no finding on `drive.sh`, `herdr-app status` reports no errors, and no `*.error` file exists.
51. No shipped file is edited: nothing under `herdr-app/mods/` or `herdr-app/layouts/` is named `-edited` after a restart, and `shared.json` holds `workspace.panels` as it did.
52. All six end to end states of the amendment are captured and show no clipped text, misaligned rows or theme-foreign colors, and the restart check passes.
53. `docs/clone-upkeep/SPEC.md`, `.gitignore`, `README.md` and `nvim/README.md` carry the changes below, the drift test passes for the third clone, and every relative link of the repo's Markdown files resolves.
54. Commits on `main`, one a checkpoint, not pushed, with no co-author line.

From the 2026-12-22 amendment.
One older criterion changes with it: criterion 40 holds `nvim/` to the `herdr` module, its tests, the one line of `lua/config/autocmds.lua` and the part of `README.md`, and from this amendment `nvim/` holds the files of the hardening too, as Project structure names them.

55. Each of the five things of assumption 25 is shown, with what was seen in the decisions log, before anything is built on it.
56. `herdr.test.lua` passes its 82 cases on the shared harness, `tests/scratch.lua`, with no case added, dropped or changed in Phase J.
57. Before the first fix, each of the five routes is shown live by `drive.sh cmdclick`, its canary written: pointer and key checks 31 to 35, with what was seen in the decisions log.
58. `harden.test.lua` passes on the tracked config with a case for each of the five routes, each seen red before its fix, and each asserting its positive signal before its canary's absence.
59. Markdown is linted and formatted by the shared rules alone: both runs are in the config folder, over stdin, the linter with `--no-globs` and the formatter with `--format`; the formatters of Markdown and of `markdown.mdx` name no `prettier`; and a rule the tree's own config turns off still marks the file.
60. `GIT_CONFIG_GLOBAL="$PWD/git/config" git config --global --get safe.bareRepository` prints `explicit`, the git case reads that file, and `git diff` on `git/config` shows the one key and no other line.
61. `package.path` and `package.cpath` hold absolute entries alone from before the first plugin loads, and `init.lua` differs from the starter's by its one statement.
62. A `%{}` in the root's name is drawn in the status line as text, and the shot of state 20 shows the name where and as it was.
63. The generic guard passes: no linter and no formatter the config would run for a file of the hostile tree resolves to a command inside it.
64. After Phase J's fixes the five routes are green live, by the same Cmd-clicks and saves: checks 31 to 35, each with its positive signal seen and no canary written.
65. Phase K's three cases pass, each seen red before its fix: bufferline's names, with the shot of state 21 the same to the pixel as before; lua_ls's request, seen and dismissed, headless; and a modeline that sets nothing.
66. The three settings hold: `local_spec` is `false`, `picker.db.sqlite3_path` is the system's sqlite on macOS and unset elsewhere, and `package.cpath` is as criterion 61 has it; `lua/config/lazy.lua` differs from the starter's by its one option.
67. The four cases of what escapes today pass: the branch, a file's name in the status line and in the tab line, and the `herdr` module's title.
    From the review of Checkpoint K, 2026-12-25, a fifth passes too: a heading of a Markdown file in the status line.
68. Each closed state has its case: what the guard stands on is taken away, what it guards does not run, and Neovim says so.
    Reworded 2026-12-25 by the amendment of that day: each closed state has its case so, but for `modeline`, whose fix stands on nothing that can go missing; a `modeline` turned on again by hand has a modeline read, and that is accepted.
    It is met once the state of `safe.bareRepository` has its case (criterion 82).
69. Each fix, taken out alone in a scratch copy, turns its case red, and the decisions log has the count.
70. Nothing of `herdr-app/mods/tabs-nvim/` and no rule of `nvim/.markdownlint-cli2.yaml` changed, `nvim/lazyvim.json` is as it was, and `nvim/lazy-lock.json` changed by no line of this work: no plugin, extra or tool is added.
71. The lines of "A scratch Neovim" pass with `harden.test.lua` as a third test file and this amendment's Lua in the format check; the unit test run passes for six folders, the four mods pass `herdr-app check`, `shellcheck` has no finding on `drive.sh`, `herdr-app status` reports no errors, and no `*.error` file exists.
72. `nvim/README.md` has its part on the hardening with the seven known things, this spec's dated lines are as built, the plan's lines of "A scratch Neovim" take the third test file, and every relative link of the repo's Markdown files resolves.
73. Open questions 14 to 16 are answered, and what Phase K did to the case of question 14 is in the decisions log.
74. Afterwards the hostile trees, their canaries, the scratch spaces and every Neovim a check started are gone, `herdr-app status` and `hc ls` read as before, and no socket is left.
75. Two commits on `main`, Phase J's and Phase K's, each after its own checkpoint, not pushed, with no co-author line, and nothing sent upstream.

From the 2026-12-25 amendment.

- **76.** Each of the three things of assumption 27 is shown, with what was seen in the decisions log, before anything is built on it.
- **77.** A JSON file of a tree that holds a `vscode-json-language-server` under `node_modules/.bin` gets the marks of the server on `PATH`, and the tree's is not run.
- **78.** A Python file opened beside a `types.py` runs nothing of it: `has('python3')` is 0, no `python3` is started, and the file has its comment style and its highlighting; the switches of node, ruby and perl are off too.
- **79.** A worker and a thread each hold absolute entries alone in both search paths; with a `blink_cmp_fuzzy.lua` in the working folder an accepted completion runs none of it and its worker ends with no error; and a terminal of Neovim has no `LUA_PATH` and no `LUA_CPATH` that Neovim was not started with.
- **80.** With `workspace.checkThirdParty` at `Ask`, `Apply`, `ApplyInMemory` and `true` in a tree's `.luarc.json`, lua_ls marks the Lua file, runs no `config.lua` of the tree and asks nothing, and a diagnostic the same file turns off stays off.
- **81.** Below a folder named as a command a Rust, a Ruby, an eRuby, a Haml, an Astro and a Cucumber file each open with their type set and run nothing, at `]d` and `[d` too, and at a type set a second time; one notice comes in a Neovim's life; a Lua file there has its highlighting and its language server; and the same files in a folder with no backtick have their comment style as before.
- **82.** With a git whose config lacks the key, a file inside the tree's bare repo is opened, git refuses there, the canary is not written and one notice says that the key is missing; a count of 1 in the environment before is 2 after, its first key as it was; a Neovim started with the key there adds none; and no Neovim of the three test files shows the notice.
- **83.** The generic guard passes with the five language servers in it and the two folders more, and is red for a program put first by hand in each of the three folders.
- **84.** Each closed state that "The six found since" names and a case can build has its case, seen red without its look; the ones with none are named in the decisions log, and with 82 criterion 68 is met.
- **85.** Each of the six fixes, taken out alone in a scratch copy, turns its case red, and the decisions log has the count.
- **86.** The sweep is run as "The sweep" has it, before the fixes, where it finds the six, and after them, where it finds none of them; the decisions log has the count of types, shapes and servers, what did not end, and each way in it found with what became of it.
- **87.** Checks 33, 34 and 35 are green once more on the bytes that are committed, each with its positive signal seen and no canary written.
- **88.** `git diff --stat 8148bcb` names files of `nvim/` that Project structure has for this amendment and the two documents of `docs/ranch/`, and no other; the lines of "A scratch Neovim" pass, the 82 names of `herdr.test.lua` unchanged; and a start of Neovim takes no more than 5 ms longer than at `8148bcb`, by the median of 15.
- **89.** `nvim/README.md` says what "What the README then says" has, the lines of this spec and of the plan that no longer hold have their dated lines, Open questions 33, 37, 41 and 43 of the plan read as answered, and every relative link of the repo's Markdown files resolves.
- **90.** Nothing of the build is left behind, no hostile tree, canary, scratch Neovim, scratch space or socket; and there is one commit on `main`, not pushed, with no co-author line, and nothing sent upstream.

From the 2026-12-26 amendment.
Older criteria change with it:
criteria 41 and 45 hold for Files and IDE, and the changes are no view of Neovim's;
criterion 43 has one line more, the button IDE;
criterion 70 held `tabs-nvim` for its own amendment alone.

- **91.** Checks 36 to 50 pass, each by real clicks and keys, 45 with a real agent and 50 with no canary written.
- **92.** Each row of the two press tables has its case, and each line of the press, the place and the hand-over, broken alone in a scratch copy, turns one red; the decisions log has the count.
- **93.** The four things of "What the trial lacks" are built, each with a case that was red first where a case can hold it.
  From the plan step of 2026-12-26 they are six.
- **94.** `diff` of the shipped `tabs/main.js` against `tabs-nvim/main.js` shows the lines of criterion 43 and the button IDE, and `clone.test.js` has each written out.
- **95.** The headless tests pass on the tracked config with no view of the changes in the module, and the grep of Commands for it prints nothing.
- **96.** The page draws a change of 1500 lines or more with no more than 8 ms of the mod's own time for a frame as it scrolls, and lays it out in no more than 20.
- **97.** States 22 to 24 are captured and reviewed, with nothing cut off, laid over another thing or out of line.
- **98.** The unit tests pass for seven folders, the five mods pass `herdr-app check`, the three test files of `nvim/tests/` and the format check pass, `herdr-app status` reports no errors and no `*.error` file exists.
- **99.** `git diff --stat 74affda` names files that Project structure has for this amendment and no other, and the lock, the extras, the rules of markdownlint, `git/config` and the layout are not among them.
- **100.** `nvim/README.md`, `README.md` and the clone upkeep spec say what is there now, the lines of this spec that no longer hold have their dated lines, and every relative link of the repo's Markdown files resolves.
- **101.** Nothing of the trial or the build is left behind: no scratch Herdr, core session, Neovim, socket, repo or agent; and there is one commit on `main`, not pushed, with no co-author line.

## Changes to the card sidebar documents

- `docs/card-sidebar/SPEC.md` keeps `Status: done`.
- A line under its status says its "Space card" section is superseded by this spec.
- Its open question 5 (hand checks) is struck through and closed by reference to this spec's check list.
- Its decisions log gets one dated entry saying so.
- `docs/card-sidebar/plan.md`'s "Hand checks still open" bullet gets one line pointing here.

With the usage readout, and landing with its ship:

- `docs/card-sidebar/SPEC.md`'s out of scope line "Cost, rate limit or lifetime token totals" gets one line saying this spec takes in the rate limits Claude Code's status line names, and that cost, token totals and lifetime totals stay out.
  Its decisions log gets one dated entry saying so.
- `docs/clone-upkeep/SPEC.md` keeps `Status: done` and names the `usage` block of `layouts/Ranch.json` as a local addition: no shipped layout has it, and it is carried across each re-clone of the layout.
  Its decisions log gets one dated entry saying so.
- `.gitignore` and `README.md` change as Project structure says.

With the rename to `Ranch` (2026-12-02 amendment and its capital), landing with its ship:

- `git mv herdr-app/docs/card-sidebar-v2 herdr-app/docs/ranch`; this spec's title becomes "Spec: Ranch", and the plan's "Implementation plan: Ranch".
- In every spec and plan, here and in `docs/card-sidebar/` and `docs/clone-upkeep/`, each line that names the layout is read and sorted by one test.
  It takes `Ranch` when an agent acts on it from now on: a command, a script, a scope or boundary rule, a check, a file to work in, or what the layout is now.
  It keeps `cards` or `ranch` as written when it records what was seen or done on a date: a status line, an entry of a decisions log, a plan's record of a build, a test, a review or a ship.
  It keeps the old name too when it must say it to do its work or to tell the move, as criterion 29 has it.
  The word "card" for a space's card, `spaces-cards`, and `docs/ranch/` with its links are not the layout's name and stay.
- Every link to `docs/card-sidebar-v2/` points to `docs/ranch/`, in dated lines too, where the link's text stays.
- `docs/card-sidebar/SPEC.md` and `docs/clone-upkeep/SPEC.md` keep `Status: done`, and each decisions log gets one dated entry: from 2026-12-02 the layout is `ranch` and the v2 spec is the ranch spec, at `docs/ranch/`, and their dated lines keep `cards`.
- With the capital each of those two decisions logs gets one more dated entry: from 2026-12-02 the layout is `Ranch`, `layouts/Ranch.json`, so Settings names it "Ranch", the spec of the layout and its setup is the Ranch spec, still at `docs/ranch/`, and their dated lines keep `ranch`.
- `e2e/drive.sh`'s header comment names `../docs/ranch/SPEC.md`.
- `upstream/drift.js` takes the clone of `main` from `layouts/Ranch.json`, and the fixture's key and the test names of `drift.test.js` say `Ranch`.
- The stubbed `herdr-app status` of `e2e/drive.test.js` and `mods/spaces-cards/model.test.js` says `"layout": "Ranch"`.
- `.gitignore` and `README.md` change as Project structure says.

With the `wsl` key, landing with its ship:

- `README.md` gains the Windows note (Behavior, Windows).

With Neovim in place of the panels (2026-12-07 amendment), landing with its ships:

- `docs/clone-upkeep/SPEC.md` keeps `Status: done` and names `tabs-nvim` as a third clone, of the shipped `tabs` at 0.1.20.
  Its snapshots are `upstream/mods/tabs/main.js` and `mod.json`, and at an uptake `main.js` goes through `git merge-file` as `agents-context/main.js` does.
  Corrected 2026-12-07 at the plan step: the snapshots are all six shipped files, the four `win-*.svg` among them, as `drift.js` counts every file of a shipped mod folder, and the upkeep's "Move the snapshots" and "Set cloned_from.version" take the third clone, with `upstream/move.test.js` (decisions log).
- It names the layout's three places as local changes of `layouts/Ranch.json`, carried across each re-clone of the layout as the `usage` block is: the tab bar's mod, the panel taken out, and `link_handlers`.
- Its decisions log gets one dated entry saying both.
- `docs/card-sidebar/SPEC.md` keeps `Status: done`; its line "Brand header, footer, tab bar, panes, right panels and status bar are unchanged." gets one line under it saying that, with this spec's amendment of 2026-12-07, the tab bar is drawn by a clone and the right panel is gone, and its decisions log gets one dated entry.
- `upstream/drift.js` and `drift.test.js` take the third clone.
- `.gitignore`, `README.md` and `nvim/README.md` change as Project structure and Behavior say.
- Should open question 7 be answered so, the upkeep's read of a release gains one line: read the release's default keys for new ones.

With the hardening (2026-12-22 amendment), landing with its ships:

- `nvim/README.md` gains a part on the hardening, with Phase K: the property and who it holds against, that every tree is treated alike, what each fix does and where it lives, the lockfile rule, how to run `harden.test.lua`, and the seven things known and not closed.
  Its "Tests" part names the third test file and the shared harness, with Phase J.
  Its line on an error that comes up as a file is read no longer names a modeline, with Phase K (open question 14).
- This spec's line of "The views" on a line taken for a modeline gets its dated correction with Phase K.
- `plan.md` gains Phases J and K at the plan step, and its lines of "A scratch Neovim" take `harden.test.lua` as a third test file and this amendment's Lua into the format check.
- `README.md` at the repo's top is read for what it says of `nvim/` and of `git/`, and gains a line only if one of them is wrong after the change.
- The card sidebar documents and `docs/clone-upkeep/SPEC.md` do not change: no clone and no layout is touched.

## Decisions log

- 2026-11-24 (spec): One spec, not a capability map of three.
  The owner named one file, the three areas (cards, groups, tabs) share `spaces-cards` and the layout, and the first round shipped the same way, as plan phases with checkpoints.
- 2026-11-24 (spec): The rail keeps its numbers (owner's answer).
  The grill said the rail "keeps letter avatars", but the rail draws each space's number and status glyph, and the letter avatar was only ever on the card.
  The number is the space's `ctrl-N`, so the rail is left exactly as it is.
- 2026-11-24 (spec): A group may be folded while one of its spaces is shown, and the parent card is then lit (owner's answer).
  The unfold happens when the shown space changes, not while a hidden space is shown, so a fold is never undone at once.
- 2026-11-24 (spec): The Agents dot covers every agent, sub-agents included; the count does not (owner's answer).
  A blocked sub-agent needs the user as much as any; the count says how many agents there are to switch between.
- 2026-11-24 (spec): The chevron reads `▾ N` and `▸ N`, N being the group's nested cards in both states (owner's answer).
  This replaces the grill's "count of hidden children": the chevron keeps one width, so the title never moves on a toggle.
- 2026-11-24 (spec): The tabs are a plain block above a stack with no `header`, not the stack's `header` field.
  AGENTS.md names the field but says nothing of what a header mod is given or how tall it is, and no shipped layout uses it.
  A block that runs `layout.select` and reads `active` from `layout()` is what the shipped `tabs` mod does for `panel-body`.
- 2026-11-24 (spec): Folds are kept in `localStorage`, keyed by machine and the repo's common git folder.
  It survives restarts and is the mod's own; `shared()` would re-render every mod on each toggle.
- 2026-11-24 (spec): The first round's "A card whose title would repeat line 1 draws no title" goes: the title chain is kept even when it repeats line 2.
- 2026-11-24 (spec): The first round's two-line title, cut at a word with no ellipsis, becomes one line with an end ellipsis.
- 2026-11-24 (spec): The card avatar and `avatarLetter` go; `space.colors` upkeep stays, because the shipped `spaces` and `picker` mods read it.
- 2026-11-24 (spec): Pointer checks are driven by one tracked script, `e2e/drive.sh`, with its own tests.
  They run at every test checkpoint, and later work can drive the window the same way.
- 2026-11-25 (build): The tabs are dropped (owner's decision, on seeing the tabs row in the live window).
  The spaces list stays above the agents list at 3 / 2, `layouts/cards.json` is not changed, and there is no `sidebar-tabs` mod.
  The entries of 2026-11-24 on the Agents dot and on the tabs as a plain block above a stack no longer apply, and open question 1 falls away.
  The tabs block, its mod and the stack were built as far as the first plan's Task 2 and removed again; nothing of them was committed.
  Before the drop, that plan's Task 1 had shown that a mod can set its own block's height with `layout.resize` inside the sidebar column's `"resizable": false`: 30px to 60px with the sidebar at 76px, back to 30px at 268px, held through reloads.
  Pointer checks 1 to 3, end to end states 1 and 9, and success criteria 1 to 4 and the tabs half of 12 went with the tabs; the rest are renumbered, and one criterion is added for the unchanged layout.
- 2026-11-25 (build): The Accessibility grant goes to Herdr Core (`~/.local/share/herdr-core/active/Herdr Core.app`), not Herdr.
  macOS holds it responsible for every Herdr terminal, as `herdr-core` owns them, and `drive.sh probe` names it from macOS's own answer.
  The owner granted it; `probe` then passed, and `front`, a `hover` and `away` worked against the live window.
  This closes open question 2.
- 2026-11-25 (build): `drive.sh` stops a pointer subcommand whose point is on no display, and sends no key unless Herdr is in front.
  AeroSpace runs on this Mac and parks the windows of a workspace that is not shown at the bottom right corner of the screen.
  System Events then gave the Herdr window at 1727, 1089 on a screen of 1728 by 1117 points, where no click would have reached it.
  `away` brings Finder to the front, which makes AeroSpace show Finder's workspace and park Herdr's window (open question 3).
- 2026-11-25 (Checkpoint A test): Pointer check 13 runs as `away`, a shot, `front`, a shot, a move over the card, a shot (owner's answer).
  Every app sits alone on its own AeroSpace workspace, Herdr on 2 and Finder on 3, so no app can be in front while Herdr's workspace is shown.
  Having `away` bring forward an app that leaves that workspace shown would need a window moved there or a floating one, and a change to `drive.sh`.
  Coming back with `front` is what the owner sees on this Mac, and it is the case the card's move handler is written for.
  `drive.sh` is unchanged.
  This closes open question 3.
- 2026-11-25 (Checkpoint A test): Checks 1 to 4 and 9 to 13 pass against the cards as they are, with two capture repos; `click`, `rclick`, `drag`, `key` and `type` ran live for the first time.
  Check 3's `drag` is one jump from press to release, so no drop line is drawn on the way: what is shown is that a release on the brand header or a terminal leaves no drop line, no dimmed card and the same order at the next move.
  Check 13: the `+` was already back when the window came back under the resting pointer, before the driven move.
- 2026-11-25 (Checkpoint A test): Check 14 is not run, as it cannot be driven (owner's answer).
  The dialog opens less than 33 ms after the click, so a second click, 270 ms later from one `drive.sh` after another and 33 ms later from two at once, lands on the open dialog and closes it.
  No run showed two dialogs.
  A two-click subcommand was not added: the time the `+` is asking is shorter than any click the driver could aim into it.
- 2026-11-25 (Checkpoint A test): Check 15 fails, and stays as a known limit of the app (owner's answer).
  With the pointer moved from a card to a point outside the window, Herdr still in front, the card kept its `+` and its hover fill, its tooltip came up, and all three were still there 2.5 seconds later.
  The hover fill is the app's own, so the app hears of no exit, and it gives a mod nothing that says the pointer left the window.
  The driven move is a jump, not a glide.
  It is sent to Herdr as feedback, drafted with `herdr-app feedback` for the owner to review and send, and the check is run again at each checkpoint.
- 2026-11-25 (Checkpoint A test): A card's tooltip must not draw over the space menu opened from it (owner's answer; plan Task 3).
  After a right-click, with the pointer resting on the card's area under the menu, the card's tooltip covered Rename and New worktree until the pointer left the card's bounds.
  The shipped `spaces` rows have no tooltip, so this is the clone's own.
- 2026-11-25 (Checkpoint A test): `drive.sh key` gets `enter` and `esc` (owner's answer; plan Task 10).
  The New worktree dialog has no button, and check 11 confirmed it with `drive.sh type $'\r'`.
- 2026-11-25 (Checkpoint A review): `click`, `rclick` and `drag` follow `key`'s rule: nothing is pressed unless Herdr is in front.
  A press goes to whichever window is on top at its point, and only on this Mac does AeroSpace park the Herdr window off the display whenever another app is in front.
  `hover` stays free, as check 15 moves the pointer off the window.
  A point is not held to the window's bounds: coordinates are read off a shot of the window, and a menu or dialog may not end where the window does.
- 2026-11-25 (Checkpoint A review): `drive.sh` reads the displays as AppKit frames them and works out each top itself, so the unit tests reach the sum for a second display.
  No second display was at hand, so that sum is proven by the stubs only.
  A coordinate has five digits at most, the list of displays must read as four whole numbers a line, and `probe` fails on a window position that is not two whole numbers.
- 2026-11-25 (Checkpoint A review): three of the review's suggestions are not taken.
  The front check and the key stay two System Events calls: as one script the check would be AppleScript that no stub runs, and the time between the two is about a tenth of a second on a desktop nothing else is driving.
  `front` does not wait to see Herdr in front: `key`, `type` and each press check it themselves and stop naming the app that is in front.
  `key` counts its key's length in the bytes of the C locale when no locale is set, so a key outside ASCII is then refused with the usage line.
- 2026-11-26 (Checkpoint A, after the review): the pointer checks were run again with the changed `drive.sh`, at the owner's request, with two capture repos.
  Checks 1 to 4 and 9 to 13 pass, 14 is not run and 15 fails as before.
  With Finder in front, `click`, `rclick`, `drag`, `key` and `type` each stopped, naming Finder, and `hover` stopped as its point was on no display.
  A `click` that jumped onto the `+N` chip from the terminal opened nothing; after a `hover` on the chip the same `click` opened Open worktree.
  A run moves onto a small target with `hover` before it presses it, and `click` stays a press alone (owner's answer).
- 2026-11-26 (Checkpoint A ship): the ship's three reviews (code, security, tests) found nothing critical or high.
  Breaking a scratch copy of `drive.sh` 111 ways left ten breaks no test saw, and `drive.test.js` now sees eight of them.
  A coordinate of five digits is taken; `probe` does not blame the grant when Herdr runs with no window, which macOS reports under the refusal's own number, -1719; `probe` names both refusals when both tools refuse; a window position or a line of the displays list with more on it than its whole numbers is refused; a failed displays call stops the run whatever it printed; a key outside ASCII is refused; and `drive.sh` is run once as a command, by its own first line.
  The two left are in the script AppKit runs for the displays, which no stub runs (the entry of 2026-11-25 on the displays).
  The stubs are written once for the test file, not for every run, which takes the folder's tests from 15 seconds to 6.
  `drive.sh` itself is unchanged, so the pointer checks of the entry above stand.
- 2026-11-26 (Checkpoint A ship): three changes to `drive.sh` wait for Task 10 (owner's answer), as Checkpoint B runs the pointer checks again after it.
  The front check comes about three tenths of a second before a press, not one: the window's position and the displays are asked for in between.
  The window's position and the displays' frames are whole numbers of any length, so a long one could wrap the sum as a long coordinate could.
  Herdr in front does not mean Herdr gets the keys: a panel that takes the keyboard without coming to the front, as a launcher's does, would get what `key` and `type` send; this is reasoned, not yet seen.
- 2026-11-26 (Checkpoint A ship): the tech stack, the Commands section and success criterion 11 name `shellcheck` (owner's answer).
  The plan has run it on `drive.sh` since its approval, and the spec had not said so.
- 2026-11-27 (Phase B build): a card's tooltip came up over the space menu after one more move of the pointer, not at rest, and the cards have none while the menu is open.
  The menu opens with its corner at the pointer, which is still on the card: on the cards as shipped at Checkpoint A, a right-click and two seconds of rest showed no tooltip, a move of one point beside the corner brought it up over Rename and New worktree, and it stayed with the pointer moved in under the menu.
  The app tells a mod nothing of the overlays it opened, so the mod asks as a shell does: when a card hears the pointer while the menu is thought open, it runs `herdr-app status` and reads `overlays`, one ask at a time.
  A status that cannot be run or read gives the tooltips back.
  Two simpler rules were tried in thought and dropped: tooltips back at the first move a card hears, which is the very move that brought the tooltip up, and tooltips back once the pointer has left the card, which a hand resting on the menu's corner does at once.
  With the fix, the same right-click, rest and two moves beside the corner show every item and no tooltip, and the tooltip is back after the menu closes.
- 2026-11-27 (Phase B build): line 2 gives way in order by shares, with no measuring.
  Flex has no order of shrinking, so the branch's share is 10,000 times the directory's, and the directory has one pixel of spare room for the fraction it gives meanwhile.
  At 165px a card with a 60 character branch, a dirty mark and ahead/behind read `captur…`, the branch glyph and an ellipsis, with every mark whole; at 268px its directory was whole and its branch kept both ends.
  The plan's other way, line 2 measuring itself, was not needed.
- 2026-11-27 (Phase B build): the `+N` chip sits at the right of line 1 with the `+` and the state slot, as the Space card table has it, where the first round drew it against the repo name.
  The directory on line 2 is drawn a step brighter than the branch, so the two read apart.
- 2026-11-27 (Task 10): a launcher's panel open over Herdr gets what `type` sends.
  With the Rename dialog open and Raycast's panel over it, System Events still named Herdr as the app in front, and `drive.sh type` put its text in the panel's field, not the dialog's.
  macOS does not say which app holds the keyboard: the app in front, the state of the Herdr window and the focused app of the system-wide accessibility element (error -25204 with or without the panel) all read the same with the panel open.
  What does change is the list of windows on screen, where the panel is in front of Herdr's window, and the panel's app, which then has a focused window.
  So `key` and `type` list the windows on screen, ask each app with a window in front of Herdr's for its focused window, and send nothing when one has one or does not say.
  The menu bar and its status items, on levels 24 and 25, are passed over.
  A first cut stopped on any window in front of Herdr's, and stopped at once on a note of Raycast's that an update was ready, which takes no key: hence the question to the app.
  With the note over Herdr the keys went to the dialog; with the panel open `type`, `key enter`, `key esc` and `key ctrl 3` each stopped, naming Raycast, and the panel's field stayed empty.
  Not seen: a panel on the menu bar's two levels, and a panel of an app that reports no focused window.
  A run that opens a launcher's panel can no longer close it through `drive.sh`, which is the point.
- 2026-11-27 (Task 10): `key enter` and `key esc` are key codes 36 and 53 with no key held.
  Live, `key esc` closed the space menu and the Rename dialog with its typed text dropped, and `key enter` confirmed the dialog, renaming the capture's space.
  A press looks at the app in front twice, a window position and a display's frame have six digits at most, and breaking a scratch copy of `drive.sh` 32 ways failed a test each time.
- 2026-11-27 (Phase B build): two things seen and left as they are.
  With Herdr's AeroSpace workspace not shown, System Events listed no Herdr window at all, where on 2026-11-25 it gave the parked one's place; `drive.sh` stopped as it should, and `front` brought the window back.
  Two worktree spaces of one repo changed places after a reload of the mod: `visualOrder` nests a worktree as soon as its own place has answered, so a later one that answers first is moved ahead of an earlier one still unanswered, and stays there.
  That is the first round's order rule, not this phase's, and is the owner's to decide.
- 2026-11-27 (Phase B build, owner's answers): the build is approved as built.
  `key` and `type` keep their look at the windows in front of Herdr's, in place of asking which app holds the keyboard, which macOS does not answer.
  The cards keep asking `herdr-app status` whether the space menu is still open.
  The order of worktree spaces after a reload of the mod is left as it is.
- 2026-11-27 (Checkpoint B test): the test step ran against the two-line cards with three capture repos and a scratch Claude Code agent.
  The unit test loop, `herdr-app check` on both mods, `shellcheck` and `herdr-app status` were clean, and no `*.error` file existed.
  Checks 1 to 4 and 9 to 13 pass, and 15 fails as before: with the pointer outside the window the card kept its `+`, its hover fill and its tooltip 2.5 seconds later.
  States 1, 2, 3, 5 and 6 were captured: every card measured 88 physical pixels, 44px, by its selected fill at 268px, 480px and 200px, and its text sat on the same rows at 232px and 165px.
  At 232px the 70 character branch was down to `f` and an ellipsis with the directory whole, at 200px the directory had started to shrink, and at 165px the card read `c`, an ellipsis, the glyph and an ellipsis, with `+2`, "Needs you", the dirty mark, ahead/behind and 95% whole.
  Blocked, working, done and idle were each seen in the state slot, the bands at 50, 75 and 95, and the tooltip's five lines in order.
  The pointer was first knocked off its card by the owner's own hand: a pointer run needs the mouse and keyboard to itself, and the checks were run again after the owner's go-ahead.
- 2026-11-27 (Checkpoint B test): a card kept its `+` after an overlay it opened, and is fixed before the review (owner's answer).
  After Open worktree, New worktree or the space menu had closed, the card that opened it still drew its `+` with the pointer on a terminal, until the pointer next crossed a card.
  The hover handling was the first round's, not this phase's.
  A probe written into the mod for the test, and taken out again, showed the order of events.
  A card is told the pointer left only after an entry since the app last drew the mod, and under a dialog it is told nothing, so no exit ever came.
  It is also told of an entry again just after it opens an overlay, with no move, which undid a first cut that only forgot the pointer as the overlay opened: one run drew the `+` beside the open dialog where others had not, and the menu drew it every time.
  So a card takes only exits from the hover event and learns that the pointer is on it from its move handler alone, and no card has the pointer once one opens an overlay.
  With the fix out, the `+` stayed through the chip's dialog, a move into it, its close and a move away; with it in, the `+` went as each overlay opened and stayed away, and a plain hover and leave drew and dropped it as before.
  Check 13 now reads as it is written: the `+` is back at the first move over the card, no longer as the window comes back under a resting pointer.
  One path is left, seen only with the driver: the menu open, the pointer moved back onto the card beside it, the menu closed with esc, and the pointer then jumped off the card with no move heard on it.
  A hand's first move is heard on the card, and the exit follows: with one driven move on the card after the esc, the `+` went as the pointer left.
- 2026-11-27 (Checkpoint B test): the room a shortened branch can leave before the dirty mark is accepted (owner's answer).
  The branch's box takes the width flex gives it and the app cuts the text to whole characters, so up to about 20px stay empty between the branch's end and the mark, at 480px and at 268px with no context reading.
  Closing it would take measuring the text, which the build decided against.
- 2026-11-27 (Checkpoint B test): two things seen and left as they are.
  `drive.sh key esc` stopped twice, naming a window of the Window Server in front of Herdr's, a second or so after New worktree took the keyboard; the window was gone at the next look and the next `key esc` went through.
  The stop is the one Task 10 built, and a run that meets it waits and sends the key again.
  `herdr-app check` warns of timers a reload stranded for both mods, and for the shipped `spaces` mod too.
- 2026-11-27 (Checkpoint B test, owner's answer): the `+` fix is approved as built.
  The `+` comes back at the first move over the card when the window returns under a resting pointer, as check 13 is written.
  The one path left, the menu closed with esc and the pointer then jumped off the card, stays as it is: it was seen with the driver only.
  It has no unit test: it is event handling in the view, proven by `drive.sh`.
  Checks 1 to 4, 9 and 11 were not driven again after it; 10, 13, the menu half of 2 and the no-select half of 12 were.
- 2026-11-27 (Checkpoint B review): a fresh reviewer went over the checkpoint's diff on five axes and found nothing critical, one required change, nine optional ones and a handful of smaller ones.
  It broke scratch copies of `model.js` 26 ways and of `drive.sh` 45 ways: every break of `model.js` failed a test, and three of `drive.sh` did not.
  The required one waits on the owner, as it needs a pointer run: the `+` fix forgets the pointer only for an overlay a card opens, so a dialog opened another way with the pointer resting on a card, Settings by its key, should leave that card its `+` once the pointer has moved off under the dialog.
  It is reasoned from the order of events above, not seen.
  The reviewer's cure is one rule for every case: the card that has the pointer listens to every move in the window, and gives the pointer up at the first one outside its box.
- 2026-11-27 (Checkpoint B review): what was changed, tests first where a test can show it.
  A window position or a display's frame with a leading zero, or `-0`, stops `drive.sh`: System Events and AppKit print neither, and bash reads `0100` as octal, 64, so a click went to the wrong point.
  `key` and `type` ask an app for its focused window once, however many windows it has in front of Herdr's, at the first of them off the menu bar's two levels: each ask takes a tenth of a second between the look and the key.
  An answer that only holds the words `missing value` stops the key, which no test had shown.
  The stubs of `e2e/drive.test.js` are one bash script, written once and linked under each tool's name: node took 40 ms to start for each of 544 calls, and macOS takes up to a second over the first run of a program it has not seen.
  The folder's tests took about 20 seconds and take about 5.
  On line 2, a space with a typed name at the home folder reads `~`, as Herdr names the folder, where it read the home folder's own name.
  The flag that one ask of `herdr-app status` is running is dropped on every way out of the ask, the idle age in the state slot no longer shrinks, and the helper a card opens an overlay through is `openFromCard`.
  Commands says when `key` and `type` stop for a window over Herdr.
  The changes in `main.js` are proven by `herdr-app check` and a shot: no pointer check was driven again after them.
- 2026-11-27 (Checkpoint B review): what was answered and left.
  The ask of `herdr-app status` keeps the app's limit of 30 seconds: a status that hangs costs the cards their tooltips for that long and nothing else.
  `2>/dev/null` on the ask for a focused window has no test: it keeps System Events' own error out of the message, and the stop is the same with or without it.
  The spaces the cards have shown and when each was made are kept until the mod reloads, an id a space: not this phase's, and too small to prune.
  `herdr-app check` warns of stranded timers for the mods as they were at Checkpoint A too.
  Four wait on the owner with the required one: whether a press should look for a panel under its point as a key looks for one over Herdr, whether an update of Herdr has the menu's check driven again since no type file gives the shape of `overlays`, whether the directory's one pixel of spare room does anything, and the two smaller paths of the `+` that the reviewer's cure would close.
- 2026-11-28 (Checkpoint B review, owner's answer): the required finding is driven and cured, with the pointer and keyboard given over to the run.
  Seen first with the cure out: the pointer on a card, Settings opened by its command, the pointer moved onto a terminal, Settings closed, and two more moves there, and the card still drew its `+`.
  The cure is the reviewer's: the card that has the pointer and a `+` to offer hears every move in the window, and gives the pointer up at the first one outside its box.
  Moves are told under a dialog too: with the cure in, the `+` went at the move onto the terminal with Settings still open, and at a move onto the brand header above the card, which shows the positions are counted from the card's own corner.
  The one path left on 2026-11-27 is closed by it: the menu open, the pointer back on the card beside it, the menu closed and the pointer jumped onto a terminal, and the `+` went.
  A card still forgets the pointer as it opens an overlay, as the pointer is within its box then, and still takes exits from the hover event, for one that comes with no move.
  Driven again with the cure in: the menu half of check 2, with every item shown, no tooltip and no `+`; its click half, both ways between two cards; check 10, with the `+`, its own tooltip and its going on leave; check 13; and the `+` passing from one card to the next.
  The reviewer's other path does not happen: with the `+` on a card and the two cards changed places by `space.move` under the resting pointer, the `+` left the moved card at once, as its exit is told, and came to the card now under the pointer at the first move.
- 2026-11-28 (Checkpoint B review): the directory's one pixel of spare room is taken out, as it did nothing.
  With a capture on a 67 character branch, the directory's drawn name was the same pixel for pixel with the spare room and without it, on the capture's card at 31 widths from 268px down to 164px and on a second card at 14 of them; at 150px, where the name is cut, the same measure told the cut.
  What the directory gives while the branch shrinks is its width over 10,000, under a hundredth of a pixel, and the app draws on whole pixels.
  The capture's space and repo were removed by the printed line, the sidebar is back at 268px, and `herdr-app ls`, `hc ls` and `git worktree list` show the one space, its one terminal and the one checkout.
- 2026-11-28 (Checkpoint B review, owner's answer): the review is approved, and everything it left is closed too.
  A press is sent only when the element at its point is Herdr's, and a drag asks at its press point and at its release point.
  The reviewer's way, the bounds of the windows on screen, cannot tell: Notification Center keeps a window over the whole screen in front of every app's, which lets presses through.
  The accessibility hit test passes through it and names the app a press would reach, in a tenth of a second or two a point; a failed test, an error or an empty answer stops the press.
  Seen live with a dialog of another program over the Herdr window and Herdr still the app in front: `click`, `rclick` and `drag` onto it each stopped, naming it, and a click beside it went through.
  The clone upkeep's Prove step drives the space menu again after every uptake, as no type file gives the shape of `overlays` (its decisions log).
  The ask of `herdr-app status` has two seconds, a space that is closed is forgotten by the cards as its color is, and two tests show what `2>/dev/null` and `</dev/null` on the ask for a focused window are for: breaking either now fails one.
  `herdr-app check`'s warning of stranded timers is the check ending the mod, as the clone upkeep spec says, and is left.
  Driven on the final code: the menu half of check 2 and its click half; check 3, a card dragged above another and back, and a drag let go on a terminal; the chip of check 9 and the `+` of check 11 as far as their dialogs, closed with nothing chosen; checks 10, 12 and 13.
  Not driven again: checks 1 and 4, and the choosing of a checkout and the making of a worktree in 9 and 11, none of which the review's changes reach.
  The capture, its worktree and its space were removed, and `herdr-app ls`, `hc ls` and `git worktree list` show the one space, its one terminal and the one checkout.

- 2026-11-28 (Checkpoint B ship): the ship's three reviews (code, security, tests) found nothing critical or high, and nothing required.
  Breaking scratch copies 84 ways, 35 of `model.js` and 49 of `drive.sh`, left seven breaks no test saw: four in `model.js`, one of them on a path no card takes, and three inside the scripts `owner_at` and `windows` hand to macOS, which no stub runs.
  The unit test loop gave the same 458 passes three times over.
- 2026-11-28 (Checkpoint B ship, owner's answer): the ship is approved, and four of its findings are fixed before Phase C, as Task 11 with its own commit.
  `type` sends a control character in its text as a key press, so a return inside a text confirms the dialog and what follows goes to whatever has the keys next; `key enter` and `key esc` press what `type $'\r'` did, and `type` has no more use for one.
  `key` and `type` look at the app in front once, before the look at the windows over Herdr, which the security review reckons at four tenths of a second or more, not measured; presses got a second look in Task 10 and keys did not.
  The scripts inside `owner_at` and `windows` are held by no test: the hit test's x and y changed places, the list no longer of the windows on screen only, and a window's level and pid changed places each fail none.
  A card's handler for moves in the window gives the pointer up without asking whether the pointer is still its own, so the `+` may be missing on the next card until a second move; this is reasoned, not yet seen, and Task 11 drives it both ways first.
  Two more are closed with Task 5, as it works on `main.js` (owner's answer).
  The cards ask `herdr-app status` at every move they hear under an open menu, one ask at a time but with no wait between them, and get a quarter of a second between asks.
  This computer's home is held against a folder that may be on another machine, so a space there reads `~` at this computer's home path and its folder's name at its own home; a space on another machine is no longer held against it.
  The rest are left (owner's answer): `unveiled` stopping at a Herdr window before it passes over the bar levels, other apps' names printed as they come, the line of 2026-11-25 on a point not held to the window's bounds, which the hit test has overtaken, no test of a missing `cliclick` or `osascript` outside `probe`, no time limit on a run in `drive.test.js`, and four nits.
- 2026-11-28 (Task 11 build): the four findings are closed, tests first.
  `type` gives the usage line for a text that holds a control character and calls no tool; the test that passed a return through now refuses ten texts, with a return, a newline, a tab, an escape, a byte of 1 and a delete among them.
  The look at the windows gives the app in front on its first line, from `NSWorkspace` in the same script that lists the windows, and `key` and `type` stop when it names another app or none; the first check stays.
  With no window over Herdr's nothing is asked between that look and the send.
  With one there, its app is still asked for its focused window after the look, as before: that ask needs the list, so it cannot come first.
  The scripts of `owner_at` and `windows` are run by the tests in Node against a made-up Mac: the app in front, windows on and off screen, and an element's process at a point.
  A name is there only once its framework is imported, and what the look's script gives is fed back to `drive.sh` as the stub's answer.
  Breaking a scratch copy of `drive.sh` twelve ways, the five the plan names among them, failed a test each time.
  The unit test loop gives 465 passes, seven more in `e2e`.
  The missing `+` was not seen: with the cards as they were, `drive.sh hover` from a card to the one above it and to the one below it, six moves over three cards, left the `+` on the card under the pointer and on no other in each shot.
  So the old card's handler for moves in the window is told before the new card's move handler here; the guard went in all the same, as it does not lean on that order, and four more moves on the changed code show the same.
  Live, `type` with a return or a tab in its text printed the usage line, and in a dialog opened by a scratch card's `+`, `type` filled the branch and `key enter` confirmed it: `herdr-app status` listed `worktree` and then no overlay, and the worktree's space opened.
  The worktree, its space and the two scratch repos and spaces were removed, and `herdr-app ls` and `hc ls` show the one space and its one terminal.
- 2026-11-28 (Task 11 build, owner's answer): the build is approved.
  The ask for an app's focused window stays after the look at the windows, where a window is over Herdr's: it is not folded into the look's script.
- 2026-11-28 (Task 11 test): the test step ran against the changed `drive.sh` and cards, with two capture repos.
  The unit test loop gives 465 passes with no skip (189, 26, 179 and 71), `herdr-app check` passed for both mods, `shellcheck` had no finding, `herdr-app status` listed no error and no `*.error` file existed.
  Check 10 passes: a `hover` on a capture's card drew its `+`, a `hover` on the `+` drew "New worktree with Claude Code" where the card's own tooltip draws at a rest on the card's text, and the `+` went at a move onto the terminal and at one onto the brand header.
  From card to card, down and up over three cards, each shot shows the `+` on the card under the pointer and on no other.
  Check 11 passes as far as its dialog: after a `hover` on the `+`, a `click` there opened "New worktree of" the capture, `herdr-app status` listed `worktree`, and the shown space stayed the other capture's.
  `type` filled the branch, `key esc` closed the dialog, and `herdr-app status` listed no overlay.
  No worktree was made: `git worktree list` and `git branch` in both captures gave `main` alone, `~/Development/worktrees` stayed empty, and `herdr-app ls` listed the same three spaces.
  The card had no `+` under the resting pointer once the dialog had closed, and had it back at the first move.
  With the dialog open and the branch in it, `type` with a return in its text, and with a tab, each printed the usage line and exited 2: the dialog stayed open with the same text.
  With no dialog, the same with a return left the capture's prompt empty.
  The two capture repos and their spaces were removed, the first space shown again, the pointer put back where it was, and Herdr was in front before and after; the sidebar's width was not changed.
  `herdr-app ls` and `hc ls` show the one space and its one terminal, and `git worktree list` the one checkout.
  Not driven here: `key enter` confirming the dialog, which the build's run did, as this run stops at the dialog.
- 2026-11-28 (Task 11 review): five-axis review of the uncommitted diff by a fresh `agent-skills:code-reviewer`, which approves: no critical and no required finding, three optional and five nits.
  It broke scratch copies of `drive.sh` some fifty ways, the five the plan names among them, and all but two failed a test.
  Of those two, one changes nothing: the second argument of `CGWindowListCopyWindowInfo` is read only with an above or below option.
  Fixed, tests first: `key` with a modifier sent a control character as `type` did before Task 11, so it now takes one printable ASCII character and gives the usage line for any other.
  Fixed, tests first: bash's control character class goes by the caller's locale, and the tests run with none where a terminal has `en_US.UTF-8`, so live `type` refused U+0085 and U+200B and the tests did not see it.
  `type` and `key` now read the text by its bytes in a subshell with `LC_ALL=C`, whatever the caller's locale, and a test runs both with no locale, with `LANG` and with `LC_ALL` set.
  That also ends `key ctrl é` being one character live and two in the tests: it gets the usage line in both.
  Fixed: the other mutation that failed no test, the app in front read without `IFS=`, now fails one, as the look's test names "Herdr" with a blank before or after it.
  Fixed: the usage line says what `KEY` and `TEXT` may be, the plan's Task 11 line says "with no window over Herdr's" where it says nothing is asked between the look and the send, and the build's line here counts the refused texts as the test has them.
  Nine more mutations of the new lines each fail a test: either pin dropped, the control check pinned to `en_US.UTF-8`, `key` back to a count of one, its check dropped, wider or narrower, `type`'s check dropped, and the `IFS=` one.
  Left, reasoned and not seen: U+0085, U+2028 and U+2029 pass `type` as text.
  A keystroke presses a key only for a character that has one, and those three have none, but no live send has shown it; one look in an open dialog at the next pointer run settles it.
  Left for the owner: the card's guard in `main.js` fails no test, as the build's line says; moving the hand-over of the pointer into `model.js` with tests is the fix, and it changes a handler the test step drove live, so it belongs with Task 5 if wanted.
  Left: `in_front` and `unveiled` stay two lines in `keystroke` and in `named_key`, as a third name for two uses saves nothing, and `must_be_herdr` keeps its name, as every comment and message says Herdr.
  The simplification pass cut the new `key` test to one modifier, as the check runs before the modifier is read.
  Live, with this terminal's `en_US.UTF-8`: `type` with a tab and with a return, and `key ctrl` with a return, an escape and `é`, each exited 2 with the usage line; nothing that sends was run, so the test step's `type` and `key esc` in the dialog were not driven again.
  The unit test loop gives 467 passes with no skip (189, 26, 179 and 73), `herdr-app check` passed for both mods, `shellcheck` had no finding, `herdr-app status` listed no error and no `*.error` file existed.
- 2026-11-28 (Task 11 review, owner's answer): the review is approved.
  The card's hand-over of the pointer goes in `model.js` with tests in Task 5, with the hovers from card to card driven again there.
  The look at U+0085, U+2028 and U+2029 in an open dialog joins Checkpoint C's pointer checks.
  `drive.sh`'s changed argument checks are taken on the tests and the five live refusals: `type` and `key esc` in the dialog are not driven again before the ship.
- 2026-11-28 (Task 11 ship): the ship's three reviews (code, security, tests) found nothing critical or high, and nothing required.
  Breaking scratch copies of `drive.sh` 72 ways, the five the plan names among them, left seven breaks no test saw.
  Two let bytes 28 to 31 through `type`, as no refused text in the tests holds one, though the Commands section says 1 to 31.
  One reads the app in front only once a window is found ahead of Herdr's, as every look in the tests that names another app has the menu bar ahead of Herdr's.
  Two turn the subshell of `has_control` or of `one_key` into a group, which changes nothing today, as `osascript` reads its arguments as UTF-8 under `LC_ALL=C` too.
  Two change nothing at all.
  Left for the owner, from the tests: a text with byte 31 in the refused list and a look with Herdr's window first each close their break, seen in a scratch copy.
  Left for the owner, from security, each low: the function key code points U+F700 to U+F8FF and the rest of U+0080 to U+009F pass `type` as text, reasoned and not seen, and could join Checkpoint C's one look or be refused.
  The time between the look and the send, about 0.1 to 0.3 seconds with no window over Herdr's, is narrower and not gone; a key posted to Herdr's own process would end it.
  `type` checks once and then sends a text of any length, `has_control ... && usage` sends unchecked if its subshell cannot start, `unveiled` stops at the first window of Herdr's, and levels 24 and 25 are passed over by number and not by owner.
  Left for the owner, from the code: an app in front that macOS does not name fails the look's script, so the message is the one for the windows and not the one for the app in front, and nothing is sent either way.
  In `drive.test.js` the `LOCALES` lines sit between `NO_POSITION` and its comment, no comment says the subshell keeps `LC_ALL=C` from `osascript`, and none says the two front checks read Herdr's name from two sources.
  The unit test loop gave the same 467 passes with no skip (189, 26, 179 and 73) each time it was run, `herdr-app check` passed for both mods, `shellcheck` had no finding, `herdr-app status` listed no error and no `*.error` file existed.
  `herdr-app/settings.json` changed under other hands while the ship ran and is no part of the commit.
- 2026-11-28 (Task 11 ship, owner's answer): the ship is approved.
  The two test gaps are closed with Task 5: a refused text with byte 31, and a look that names another app in front with Herdr's window first in the list.
  The three comments are written with Task 5 too: the `LOCALES` lines out from between `NO_POSITION` and its comment, the subshell that keeps `LC_ALL=C` from `osascript`, and the two sources of Herdr's name.
  The function key code points and the rest of U+0080 to U+009F join Checkpoint C's one look in an open dialog, with U+0080, U+F702 and U+F728, and a range is refused only if its character acts as a key there.
  Left: the time between the look and the send, a text of any length sent after one check, `has_control ... && usage` with a subshell that cannot start, `unveiled` stopping at the first window of Herdr's, levels 24 and 25 passed over by number, and the message for an app in front that macOS does not name.
- 2026-11-29 (grill, and the owner's ruling): the usage readout joins this spec and its plan as an amendment.
  The owner asked on 2026-11-28 for a usage readout above Settings, with the 5 hour and weekly limits and the totals by model, and the plan set it down as work of its own with its own spec.
  It was grilled on 2026-11-29, and the owner confirmed the shared understanding the same day.
  The owner then ruled that it is no work of its own: the sidebar has one spec and one plan, so the readout is an amendment of both, with no new spec and no new docs folder.
  With it, the `cards` layout file gains one block, so the out of scope line, the Never line and success criterion 9 that kept the file unchanged now keep it to that one block.
  Settled in the grill, as the Usage readout section has it: pacing at a glance, for Claude Code alone, this account and this computer's data, with no click action, no fold control, and no new command or key.
  It is a mod of its own, `usage`, in its own block between `sidebar-lists` and `sidebar-footer`, sizing that block itself; `agents-context` and `spaces-cards` are not touched.
  The limits come from the input of `~/.claude/statusline.sh`, which already reads them and only prints them.
  The script writes what it was given and the mod is the judge, as an idle session that reruns its status line carries an old reading.
  The totals come from the transcripts under `~/.claude/projects`, by a Node scan the mod runs: 785 files and 740 MB, 223 of them over `readTextFile`'s cap, 4.8 s for a full scan from outside.
  Rejected as sources: the cost-state lines, which are per session and cannot be cut at the window's start; OpenTelemetry, which needs a collector; `ccusage`, a third party's; `~/.claude.json`'s `cachedUsageUtilization` and the OAuth usage endpoint, both undocumented; and any network call from a mod.
  Accepted: a reading moves only when a Claude Code session on this computer gets a response, the totals miss other machines, and a percent that falls inside one window shows only after that window resets.
  Honesty before fullness: a limit past its own reset reads `-` and never 0%, a limit the data does not name has no row, and a failed scan hides the model rows alone, with no toast.
  The dead Stop hook `~/.claude/hooks/stop-usage.ps1` is not touched.
  Four things are to be proven at the first build step (assumption 8).
  Filled in at the spec step, where the grill had left a detail open, and the owner's to change with the amendment's approval.
  An input with no rate limits, or one `jq` cannot read, writes nothing, as the feed is every session's.
  A kept reading keeps the `written_at` of the write that first gave it, so the same reading from an idle session does not make it younger.
  The scan keeps its place in `scan.json` beside the feed, and a place that is lost or of another folder starts it over.
  The mod holds its block to the sum of its rows whenever `layout()` says otherwise, and the block starts at no height in the file.
  One tooltip covers the whole readout, and the readout redraws every 30 s.
  Numbers are written as the context tooltip writes them, so thousands read `812k`.
  The kept status line input is a `.js` module, which `.gitignore`'s rule for a tracked mod already takes.
  A copy of `statusline.sh` is kept from before its edit, as no repo holds it.
  The first round's out of scope line gets a line pointing here.
  And one limit more than the grill's three is noted: a reading overwritten in the one feed file before the mod's next read is missed until it is written again.
- 2026-11-29 (spec, owner's answer): the amendment is approved, with everything filled in at the spec step as it was filled in.
  That takes in the short name rule, which the entry above does not list: it covers `claude-<family>-<major>-<minor>` alone, so an id with a date after it is shown as it is.
  The fourth limit, of a reading overwritten in the one feed file, is accepted with the grill's three.
  Not added: the tooltip does not say whether the totals cover the weekly window or the last 7 days.
- 2026-11-29 (plan, owner's answer): the plan's amendment is approved, with its nine points each as proposed.
  The readout is Phase D, Tasks 12 to 21 with Checkpoint D, and runs before Phase C, which stays the plan's last.
  The `feed` prop comes in with the limit rows and the `projects` prop with the model rows, so each slice is seen on made-up files as it is built; the captures of states 8 to 13 are the phase's last slice.
  The totals scan is two tasks, the program and the model rows.
  `.gitignore` gains `mods/usage/` when the folder is made, and the other document changes land in the phase's last task.
  That `resets_at` is one number in a window is shown with two scratch Claude Code sessions started with `--settings` naming a status line command that keeps its input, so `statusline.sh` is not edited for a proof; if `--settings` carries no status line command, the build stops for the owner.
  The scan's place is to keep each counted message by its id, with its time, its model and its four sums, and to drop those older than 8 days: one sum per model cannot answer a window whose start moves, as the last 7 days do at every run.
  It is settled at the scan's task, tests first, with its own entry here.
  The copy of `statusline.sh` from before its edit is kept at `~/.cache/herdr-usage/statusline.sh.before`, and whether it goes is asked at the readout's checkpoint.
  What a scratch layout leaves under `layouts/.state/` is left there, as the Never line has it; the first task writes down whether anything is left, and the owner says then.
  `statusline.sh` ends with status 1 when the caveman badge is empty, seen while the plan's lines were tried: it is not put right with the one write and the one prune, and is asked again at the status line's task.
  `settings.json`'s open change is not this work's and stays out of the readout's commit.
- 2026-11-29 (Task 12, assumption 8, the first thing: the resize): it holds.
  Run: a throwaway mod, `usage-probe`, its `mod.json` with `"place": "none"` moved in first, and a scratch layout, `usage-probe-M6FgxQ`, a copy of `cards` with one block more, `usage-probe` at `{ "px": 0 }`, between `sidebar-lists` and `sidebar-footer`, built in a scratch folder and copied in once.
  The folder docked nothing: `layouts/cards.json` and `layouts/.state/cards.json` had the same `cksum` before and after, and through the whole task.
  The probe read the height asked of it from a file in its scratch folder once a second, and ran `layout.resize` on its block whenever `layout()` gave another, which is the readout's rule.
  Seen, in the block of no height: the probe's `init` ran within a second of the switch, so a mod is started in a block of no height.
  The foot of the sidebar, the agents list's end down to the footer, was the same bytes in a shot of the scratch layout and in one of `cards` at the same window size (3436 by 2156 pixels): no gap.
  Asked for 40: one `layout.resize`, `layout()` gave `{ "px": 40 }` at the probe's next read, and the shot shows a strip of 40 between the agents list and the footer.
  The app wrote it to `layouts/.state/usage-probe-M6FgxQ.json`, as `nodes."usage-probe".size.px`, and the scratch layout's own file had one `cksum` before and after (1799940281).
  The 40 was there, with no resize run, after a save of the probe's `main.js`, which started it again, after a switch to `cards` and back, which started it fresh, after a save of the layout file with the same bytes, and after a save that changed another node (the footer to 70 and back).
  A save that changed the block's own size in the file took the file's value, 10 and then 0, and the probe set 40 again within a second each time: an edit of that one field beats the kept size, as `AGENTS.md` has it, and the rule of setting it whenever `layout()` differs ends at the right height.
  Once the height was right the file under `layouts/.state/` stopped changing: one `cksum` 5 s apart.
  Asked for 0 again: one resize, `layout()` gave 0, the foot of the sidebar was the same bytes as in `cards` again, and the app removed its file under `layouts/.state/` by itself, as nothing differed from the layout file any more.
- 2026-11-29 (Task 12, assumption 8, the second thing: `node`): it holds.
  Run: `exec("node", ["--version"])` from the probe's `init`, in the live window.
  Seen: code 0 and `v26.13.0`, drawn in the block and in the probe's report, the Node the shell has through `mise`.
- 2026-11-29 (Task 12, assumption 8, the third thing: `resets_at`): it holds, within one window.
  Run: two scratch Claude Code 2.1.332 sessions, each in the space of a capture, started with `--model claude-haiku-5-5 --settings <file>`, the file naming a status line command that appended its input to a log, readable by its owner alone, in a scratch folder of `$TMPDIR`.
  `--settings` carries a status line command: each session drew the tap's line in place of `statusline.sh`'s, and the log took an input from each at its first draw.
  Each was sent three one-word asks, at 10:43:57, 10:46:30 and 10:49:54, 357 s from first to last.
  Seen: before a session's first answer its input names no `rate_limits` at all, so the feed's "names no rate limits" is a real input.
  In all six readings after an answer `five_hour.resets_at` was 1795981800 (Sun 29 Nov 14:50:00) and `seven_day.resets_at` was 1796205600 (Wed 02 Dec 05:00:00): `jq`'s `unique` over the log gave one number for each limit, in each session and over both.
  The 5 hour percent read 18, 19 and 20 in both, the weekly 27 throughout but for a last 28 in one, each a whole number.
  `rate_limits` held those four fields and no other.
  Not shown, and not claimed: what `resets_at` does across a window's reset.
  One input, trimmed to `rate_limits`, is kept for Task 14's `statusline.fixture.js`: `{"rate_limits":{"five_hour":{"used_percentage":20,"resets_at":1795981800},"seven_day":{"used_percentage":27,"resets_at":1796205600}}}`.
  The log, the tap, the two settings files, the sessions and their captures are gone; `~/.claude/statusline.sh` has the `cksum` it had.
  Left, and Claude Code's own writing: the two sessions' transcripts, in two folders under `~/.claude/projects` named after the captures' repos.
- 2026-11-29 (Task 12, assumption 8, the fourth thing: the timer): it holds.
  Run: the probe drew a time of day that only `cx.timer.every(30000, ...)` moves, with a count of its ticks.
  Seen: two shots, at 10:45:16 and 10:45:52 with nothing else done between them, read `10:45:09 tick 1` and `10:45:39 tick 2`; the probe had started at 10:44:39, so the ticks came 30 s apart.
- 2026-11-29 (Task 12, what a scratch layout and a scratch mod leave behind; open question 6): written down for the owner's answer.
  A layout file removed while its block held a height of 40 left `layouts/.state/usage-probe-M6FgxQ.json` behind.
  The layout file was copied in again and took its kept 40 up; the probe set 0, the app removed the state file itself, and the layout file was removed then, with nothing left under `layouts/.state/` and nothing there edited by hand.
  So a capture leaves a state file only when its layout goes while its block's height is not the file's.
  A mod's `localStorage` is kept at `data/<mod>/store.json`, and for a block with props at `data/<mod>/store-<hash>.json`, one per set of props, readable by its owner alone.
  So a capture's readings are in a store of their own, apart from the store `cards` reads, before the key by the feed's path does anything.
  `data/usage-probe/`, with one store file of 25 bytes, stays after the probe's folder is gone, and `seen.json` lists `usage-probe`, as it lists the probes of earlier rounds.
  Both are the app's own and untracked, and are left.
- 2026-11-29 (Task 13, owner's answer to the plan's open question 7): the status of `statusline.sh` is put right in the same copy.
  Its last line was a test that fails when the caveman badge is empty, so the script ended with status 1; it is an `if` now and ends with 0, seen with the badge empty and with it on.
  That is one change beyond the one write and the one prune, allowed by the owner when asked at the task; the line printed is the same.
- 2026-11-29 (Task 13, build): `~/.claude/statusline.sh` writes the limits feed and drops old context feed files.
  The copy from before the edit is at `~/.cache/herdr-usage/statusline.sh.before`, the same bytes as the script was (`cmp`), in a folder made under `umask 077`.
  The plan's run stopped at "no feed from a Herdr terminal" in bash and in zsh before the edit.
  The edited script was written in a scratch file, passed the run there, and was copied over the live one once, whole; the run as the plan has it then passed five times in each shell.
  What is written is made before any file is touched, so an input with no limits never opens the temp file, and an empty `rate_limits` object counts as naming none.
  The temp file has one fixed name: two sessions that write in the same instant can leave the feed empty for the moment between one's rename and the other's write, and the later write stands.
  Live: the feed held `five_hour` 22 and `seven_day` 28 where this session's line read `5h 22%` and `wk 28%`, and the other open session's line read as before.
  Live, outside Herdr: a scratch session started with `HC_TERMINAL_ID` unset wrote no context feed file, and one answer of it moved the feed's `written_at` while the context feeds of the two other open sessions stood still, so the write was its own.
  The run's made-up resets were whole minutes from its start, so the printed countdown turned whenever a second passed between the two scripts: it failed once in the first four runs, and the plan's line now sets them 30 s off.
  A slip, put down as it happened: one look at the scratch script's status ran it with the real `HOME` and a made-up input with no limits.
  The limits feed was not written and the prune found nothing, but this session's context feed file held the made-up 12% for under a minute, until its own status line wrote over it.
- 2026-11-29 (Task 15, what the scan's place holds): each counted message by its id, as the plan proposed.
  `scan.json` holds the projects folder it is of, each transcript's path from there with the byte its last whole line ends at, and each counted message under its id: its time, its model and its four sums.
  A message older than 8 days is dropped at every run, and a start of the window more than 8 days back fails with its reason, as the sums would miss what was dropped.
  So a run with another start reads no transcript byte and is exact at the window's edge, which one sum per model could not be: seen in the tests with a later start, a jump of the start and a start back where it was.
  A message id is taken the first time it is seen; in 40 recent transcripts, 1436 repeats of 1169 ids each carried the usage of the first.
  The line it prints holds `models`, the four sums per model, and `read`, the transcript bytes the run read, which is how a run with nothing new is shown to read none.
  A transcript that is gone between the listing and the read is passed over, one that cannot be read fails the run, and a file shorter than its kept place is read again from its start.
  The place is written only when it changed, by temp file and rename, readable by its owner alone.
  Over the real folder, 786 files and 782 MB, with the place in `$TMPDIR`: the first run took 1.5 s, the second 0.06 s and read no byte, and a fresh place gave the same sums; the place was 455 kB for 4329 messages.
- 2026-11-29 (build, owner's ruling): the readout shows limits only.
  While Task 19 was being built, with Tasks 12 to 18 built and the readout live in `cards` on real data, the owner said: "you just need to show models with limits not all the models and the total used that is pointless".
  The data: Claude Code's status line input names two limits for this account, `rate_limits.five_hour` and `rate_limits.seven_day` (all models), and no per-model limit, as the entry of Task 12 above has it: `rate_limits` held those four fields and no other.
  Asked what the words mean with that data, the owner gave two answers.
  The first: limits only, a row for each limit and nothing else, with a row for any further limit the status line's input ever names, a per-model weekly one for example, by itself and with no code change.
  The second: the scan's files are deleted and not kept.
  Removed: the model rows (the week's tokens by model), the `+N more` row, the totals scan (`mods/usage/scan.js`, `mods/usage/sum.js`, `scan.test.js` and `sum.test.js`), the scan's place file `~/.cache/herdr-usage/scan.json`, the block's `projects` prop, and the tooltip's model lines and its line for a failed scan.
  The scan's four files were built and tested in Tasks 15 and 16, and nothing of them was committed.
  `scan.js` had run in the real sidebar from Task 16 to this ruling, and its place file is removed with it.
  The entry of Task 15 above stands, as a record of what was built and then removed.
  Rejected: reading per-model limits from the OAuth usage endpoint or from `~/.claude.json`, both undocumented and both on the Never list, which stands; and keeping the token totals in the tooltip alone.
  What follows from it: assumption 7 is no longer leaned on, nor the second thing of assumption 8, as the mod runs no `node`; three programs became two, `statusline.sh`, which writes, and the mod, which judges and draws; success criterion 20 is dropped and keeps its number; and no transcript is read by anything in this work.
  `~/.claude/statusline.sh` is unchanged by the ruling: it already writes `rate_limits` as given, whatever limits it names.
  Filled in at the build for a further limit, and the owner's to change at Checkpoint D's approval.
  The plain key: a limit is a key of the feed's `rate_limits` of lower case letters, digits and underscores, 1 to 32 characters, with a value of the expected shape.
  The order: `five_hour`, then `seven_day`, then any other by its key, a to z.
  The six: at most six limits have a row, the first six in that order, and the rest are passed over, in the rail and the tooltip too.
  The labels: `five_hour` is `5h`, `seven_day` is `Week`, a key `seven_day_<name>` reads as the name with a capital and its underscores as spaces, any other key reads as itself in the same way, and a label longer than 12 characters ends in an ellipsis.
  The label column: as wide as the longest label shown, so the rows still line up.
  The reset text: by the time left alone, the time left under 24 hours, the weekday and 24 hour local time from 24 hours up to 7 days, and the day and month beyond, which gives the two known limits what they had.
- 2026-11-29 (Phase D build, Tasks 14 and 17 to 21, as built after the ruling): what was seen, for Checkpoint D's stop.
  `mods/usage` is `mod.json`, `main.js`, `model.js`, `model.test.js` and `statusline.fixture.js`; `layouts/cards.json` gained its one block, checked in a scratch file and copied in once, and `git diff` on it is that block after every resize, reload and layout switch of the build.
  The unit test loop passes for the five folders, 189, 26, 86, 179 and 73, with no skip; the three mods pass `herdr-app check`; `shellcheck` has no finding on `drive.sh` or on `statusline.sh`; `herdr-app status` lists no error and no `*.error` file exists.
  In scratch copies of `model.js`, 34 rules broken one at a time each failed a test: the judge's pick both ways, the shape and the plain key, a reading made younger, a passed limit as 0%, both band edges, each edge of the reset text, the order, the six, the labels, the label column, the header's height, a height for nothing, a resize when the size is right or while checking, the rail's pick, and the tooltip's age.
  Heights, settled in shots: the header 30, a row 20, and 8 of room under the last row, without which the last row sat on the footer's line; the rail's cell 34.
  Widths, settled in shots: the label column 30 for `5h` and `Week`, the percent 28, the reset text 56 at a size of 10.5, gaps of 4 and 16 at each side, so the reset text ends where the agents list's marks end.
  Left for the owner: at exactly 160px those fixed parts take 126 of the 128 there are, so the bar is 2 wide, a sliver; it is 110 at 268.
  Nothing is cut at 160, and the `cards` sidebar is 268 or the rail of 76, as it is not resizable by a drag; hiding a bar narrower than 16 would be a rule more.
  Seen live on made-up feeds, each through "Stage a readout capture": states 8 to 13, the block at 0, 58, 78 and 98 for nothing, one, two and three limits and 34 in the rail, a third limit `seven_day_opus` with its row as "Opus", an older reading written after a newer one changing nothing, the readings back after a save of `main.js` with the feed taken away, the time left moving within a minute with the feed's `cksum` the same, a limit turning to `-` at its reset with no new reading, and the foot of the sidebar the same bytes as `cards` before the block with nothing to show.
  The height was right, with no resize run, after a save of `main.js`, a save of the layout file, a save with the block's own size changed and a switch of layouts, and the file under `layouts/.state/` had one `cksum` 8 s apart.
  Pointer checks 16 and 17, by `drive.sh`: a hover showed the tooltip in the full view and in the rail, a line at `-` among its lines; a click and a right click on the readout, in both, left `herdr-app status` with no overlay and the shown space as it was.
  Against the real data, in `cards`: the readout read 43% and 31% with `2h 49m`, where this session's status line read `5h 43%`, `wk 31%` and `2h49m`, and the store `cards` reads holds the real feed's path alone.
  Not shown as the plan worded it: the real feed's `cksum` before and after a capture, as this session's own status line writes the real feed while it works.
  For open question 6: a capture whose layout goes while its block holds a height leaves its file under `layouts/.state/`, and from Task 17 on the block always holds one.
  The way out that was used, with nothing under `layouts/.state/` edited: the capture's own scratch layout file is saved once more with the block at the height it holds, the app then drops the state file by itself, and "Remove a readout capture" leaves nothing; no state file of a capture is left.
  Whether that save joins the plan's removal line is the owner's to say.
  Left, the app's own and untracked: nine store files of the build's captures and one of the probe under `data/usage/` and `data/usage-probe/`, a few hundred bytes each.
  Restart check 3 is not run: it restarts the app and waits on the owner's go-ahead.
- 2026-11-29 (Phase D build's stop, the owner's answers): the build is approved.
  The amendment to limits only is approved, and the rules filled in at the build for a further limit stand: the plain key, the order, the six, the labels, the label column and the reset text by the time left.
  The bar at a sidebar of exactly 160px, 2px wide, was left to the builder, and it stays as it is.
  The `cards` sidebar is not resizable and sits at 268 or at the rail's 76, so no width between them is ever shown, and a rule for it would be one more rule for a state that does not occur.
  If the sidebar is ever made resizable, a bar under some 16px is looked at again.
  Open question 6, "if not used remove it": the nine capture stores of the build, one more from the settle line's live try and the probe's store, with its folder `data/usage-probe/`, are removed.
  Each held one key, the readings of a capture folder that is gone; `data/usage/store.json`, which `cards` reads, is the one left, and the readout read on with no error.
  `seen.json` keeps its `usage-probe` entry beside those of earlier probes: the file is the running app's own list, and it is left.
  The save that has the app drop a capture's state file joins the plan as "Settle a readout capture", run before the removal, so no file under `layouts/.state/` is written or removed by hand.
  It was tried in bash and in zsh on a made-up tree, and once against the live window: the block held 98, the app dropped the capture's state file within 3 s of the save, the removal left no layout, folder or state file, and `layouts/.state/cards.json` and `layouts/cards.json` had the `cksum` they had before.
  Open question 5, "if not needed remove it": the kept copy is needed until the review has taken its diff of `statusline.sh` against it, and the status line's run reads it, so Checkpoint D removes it after the review and before the commit.
  Restart check 3: the owner's "that is fine" is taken as the go-ahead, and the check runs at Checkpoint D's test step, not at this stop.
- 2026-11-29 (Checkpoint D test): the test step ran against the readout as built, with no tracked file changed.
  The unit loop passed in its five folders, 189, 26, 86, 179 and 73 tests, with none failed and none skipped.
  `herdr-app check` passed the three mods, `shellcheck` had no finding on `drive.sh` or on `~/.claude/statusline.sh`, and the status line's run was green in bash and in zsh, with the real context feed as it was.
  `herdr-app status` listed no error and no `*.error` file was there, before the captures, after them and after the restart.
  The `diff` of `statusline.sh` against its kept copy is the write, the prune and the `if` of open question 7.
- 2026-11-29 (Checkpoint D test): states 8 to 13 were taken again, though no fix came after Task 20, in three captures, each through "Stage a readout capture", "Settle a readout capture" and "Remove a readout capture", every line ending with 0.
  Read at full size, as crops of the shot at its own pixels: no clipped text, the rows lined up, and the block as tall as its rows, 0, 58, 78 and 98 in the full view and 34 in the rail.
  State 8 at 268px, 480px and 160px, where the bar is its 2px; state 9 at 72% and 93%, whose bar and percent read `#ffaf00` and `#ff5f5f` to the pixel, on a track of the theme's border.
  State 10: a limit turned to `-` at its reset with the feed untouched, its bar empty and no reset text, and the week inside its last 24 hours read `19h 59m`.
  State 11: nothing to show, with the footer's line where a shot of `cards` has it; one limit; and `seven_day_opus` as "Opus", with a reset beyond 7 days as `8 Dec`.
  One feed more than the states ask: a key of 22 characters ended in an ellipsis with the rows still lined up, and a key with a capital and a space, and a limit at 150%, got no row.
  State 12: the rail cell at 45%, 72%, 93% and `-`, in the band colors, in line with the numbers of the spaces rail.
  State 13: the tooltip of pointer check 16.
- 2026-11-29 (Checkpoint D test): pointer checks 16 and 17 pass by `drive.sh`, in the full view and in the rail, after `probe` and with the points taken from a shot.
  16: the tooltip read `5h: no reading since its reset, Sun 29 Nov 21:36` and `Week: 64%, resets Mon 30 Nov 17:36, read 1m ago`, in both.
  17: after `click` and after `rclick`, `herdr-app status` was what it was before, with no overlay and the same space, and the shot had no menu.
  The app in front before the run was not Herdr, and it was put in front again afterwards; the sidebar is back at 268px.
- 2026-11-29 (Checkpoint D test): success criteria 15 to 19 and 21 to 25 are shown.
  19: an older reading written after a newer one, a lower percent at the same reset and a higher one at an earlier reset, left the store the same bytes and the shot as it was.
  A save of `main.js` reloads the mod: with a write to the feed placed a second after a read, the reading was held 3.96 s later with no save and 0.28 s later with one.
  After such a save with the feed taken away, both rows were there and the store was the same bytes.
  23: the time left went from `2h 14m` to `2h 13m` in two shots 45 s apart, with the feed's `cksum` the same and nothing else done.
  24: the scripted run, with `HC_TERMINAL_ID` and without, and the real feed's `written_at` moving while this session, in a Herdr terminal, worked; `find ~/.cache/herdr-context -mtime +8` printed nothing.
  A live session outside Herdr was not run again, and Task 13's stands.
  25: check 17, `keys.json` with no change, no `usage` in `herdr-app commands`, and no handler for a click in `main.js`.
  Against the real data, in `cards`: the readout read 8% and 33%, as the status line of this session did.
- 2026-11-29 (Checkpoint D test): restart check 3 passes, run last, on the owner's go-ahead of the build's stop.
  The app was quit with `app.quit` and opened again behind the app in front; both terminals stayed live through it.
  Two seconds after the start the store was the same bytes as before, and the weekly reading still carries the `written_at` of its first write, older than every write to the feed since: a store that was lost would carry a later one.
  The block is 78 high in the shot and in `layouts/.state/cards.json`, `layouts/cards.json` has the `cksum` it had, and `git diff` on it is the one block.
- 2026-11-29 (Checkpoint D test): what was removed, and what was seen and left.
  The three stores of the step's captures were removed by name, each holding the one key of a capture folder that is gone; no capture layout, folder or state file is left.
  The kept copy of `statusline.sh` stays for the review, and the step's shots stay in `$TMPDIR/d-test/` until the commit.
  At 160px the rows of the agents list show `.` for a name: that is the `agents-context` clone, and it is left.
  The shown space changed twice during the run and `settings.json` was written once, neither by a command of the step; both are left as found.
- 2026-11-29 (Checkpoint D test, owner's answer): the test step is approved, and the owner asked for no change.
- 2026-11-30 (Checkpoint D review): the checkpoint's diff was reviewed on five axes by a fresh `agent-skills:code-reviewer`, `~/.claude/statusline.sh` against its kept copy among it.
  No critical finding, four required, eight optional and seven nits; each is fixed or answered in the entries below.
  Of 70 changes the reviewer made to `model.js` in a scratch copy, one at a time, 62 failed a test, and 4 of the 8 that passed change nothing that can be seen.
- 2026-11-30 (Checkpoint D review, required): two sessions that wrote the limits feed at once shared its temp file, which had one name.
  The entry of Task 13 above has the feed empty for a moment at worst; the review showed worse: one writer renames the file the other still writes into, and the feed is left as no one JSON value until the next write, in 36 of 150 rounds of two writers.
  The readout kept what it held through it, so the cost was a reading missed until the next write.
  Each run now makes a temp file of its own with `mktemp` in the feed's folder, and a trap takes it when the run fails or is stopped before its rename: the same lines in a scratch shell left no file after a `TERM` sent between the two.
  The plan's run gained two writers at once, 40 rounds: with the one name put back in a scratch copy it failed in 6 runs of 6, and it passes on the script as it is.
  Its two writers start with the same `HC_TERMINAL_ID`, as a first try with one in a Herdr terminal and one outside never met: the context feed's write set them apart in time.
- 2026-11-30 (Checkpoint D review, required): a `resets_at` was held to a number above 0 and no more, and the later reset wins.
  So one far reset, seconds given as milliseconds for one, was held for good and kept every true reading out, drawn as `99%` with a reset of `23 May`, and one too large for a date drew `NaN undefined`.
  A reset more than five weeks after its write is no reading now, in the judge and in the stored readings alike, so a store that holds one loses it at the next start.
  Five weeks is past the longest window a limit is known to have, a month; a limit with a longer one would get no row, and the bound would be raised for it.
- 2026-11-30 (Checkpoint D review, required, owner's answer): a held limit was never dropped, where the Behavior section said a limit has a row only when the feed names it.
  A limit the source stops naming would have read `-` for good, and the held readings had no bound: five made-up feeds of 2000 keys left 10000 held.
  The owner's answer: a held reading is dropped once its reset passed more than 8 days ago, and no more than the six limits that have a row are held.
  The judge does both with a feed or with none, and the stored readings are read back by the same rules, so `parseHeld` takes the time.
  The Behavior section, Limits data and success criterion 18 say so; after 8 days and more with no session the readout is empty until the next reading.
- 2026-11-30 (Checkpoint D review, required, owner's answer): `.gitignore` in the working tree also drops `ghostty/` from its list of retired folders.
  That is the owner's change and none of this work, which the Boundaries hold to the `herdr-app` entries.
  The owner's answer: Checkpoint D's commit takes it in, so `.gitignore` is staged by name as the plan has it, and the commit's body names the line.
- 2026-11-30 (Checkpoint D review, optional findings fixed): the prune read "older than 8 days" and was `-mtime +8`, which `find` on this Mac takes as 9 whole days and more: a file of 8 days and 23 hours stayed.
  It is `-mtime +7`, and the plan's run sets its two old files by the clock, 2 hours either side of 8 days, where it had 9 days and 7.
  An input of two JSON values wrote a feed of two lines that no reader takes; the script reads its input whole now and writes for one value alone, and the plan's run has the case.
  A limit's key starts with a letter or a digit: `_` had an empty label, and `__proto__` was held by the stored readings and never by the judge.
  `constructor`, a name every object has, was never held either, as the judge read it off the object's own kind; it is held as any other key now.
  Tests added: a number too large to hold, read as not finite, for a percent and for a reset; a reset given as a number in a string; a stored reading with no write time, and with one in a string; the bar's fill as a whole number.
  "Settle a readout capture" and "Remove a readout capture" passed with status 0 from another folder and left the scratch layout behind; each of the three capture lines now stops at once when it is not run from the folder `herdr-app` is in.
  "Stage a readout capture" prints its names before the switch, so a switch that fails leaves them to remove by.
  The three were tried in bash and in zsh on a made-up tree with `herdr-app` stubbed: the whole run, each line from another folder, and a switch that fails.
- 2026-11-30 (Checkpoint D review, simplification pass): whether a limit's reset has passed was decided in two places and read off the `-` in a third.
  A row carries `passed` now, and the rail cell and the tooltip read it; the rail cell is made of the rows the view already has, where it built them again.
  A row's fill is the rounded percent as a whole number of 100, where a fraction multiplied back drew `56.99999999999999%` for 57.
  `band` is a copy of `agents-context`'s `bandColor`, as one mod cannot import another's file in the app; a test now holds the two to each other for every percent.
  The order and the six are one function, `shown`, for the rows and for what is held.
  `parseHeld` no longer copies each reading field by field, which no test asked of it: the store is the mod's own, written by the judge alone.
- 2026-11-30 (Checkpoint D review, answered and left): the prune also takes the context feed file of a live terminal whose session has drawn no status line for 8 days, and its context readout goes with it until that session's next status line.
  The script cannot tell that terminal from one that is gone, so it is put down as a limit under Limits data, for the owner to weigh.
  The status line takes 38 ms where it took 26, by one more `jq`, one `find` and now one `mktemp`: left.
  The held readings are keyed by the feed's path though the app already keeps a store for each set of props: left, as it costs nothing and the Captures section rests on it.
  `layout.resize` runs from `render`, as `agents-context`'s `migratePins` does, and `resizeTo` bounds it: left.
  `opus`, `seven_day_opus` and `seven_day__opus` all read "Opus": left, as the source names none of them today.
  `main.js`'s import is one long line, as in both clones: left.
  The judge still asks for a finite `written_at` before it looks at a limit, though each reading is asked again: left, as the plain check at the door.
  A planted `.limits.tmp` link and a temp file left open to others are both closed by `mktemp`.
  The plan's "the two mods" in "What every checkpoint runs" is put right by its next sentence, and stays.
- 2026-11-30 (Checkpoint D review, after the fixes): the unit loop passes in its five folders, 189, 26, 103, 179 and 73 tests, none failed and none skipped, and the `usage` tests pass in four time zones.
  `herdr-app check` passes the three mods, `shellcheck` has no finding on `drive.sh` or on `~/.claude/statusline.sh`, `herdr-app status` lists no error and no `*.error` file is there.
  The status line's run is green in bash and in zsh against the live script, which was written in a scratch file, passed the run there and was copied over once, whole.
  Changes to the new rules in a scratch copy each failed a test: the 8 days and their edge, the six, the five weeks and their edge, the key's first character, the name every object has, the stored readings read back by the rules, `passed` in the tooltip and in the rail, and the fill.
  In the live window, on the real feed: `5h` 13% and `Week` 36% as this session's status line read, the rows lined up, the block 78 high, and the store's bytes unchanged by a read that changed nothing.
  The kept copy of `statusline.sh` stays until the commit; `usage-probe.M6FgxQ/`, `d-statusline-run.sh`, `d-test/`, `d-review/` and five `feed-test.*` folders of 2026-11-23 are in `$TMPDIR` still, and go with the checkpoint's removal.
- 2026-11-30 (Checkpoint D review, owner's answer): the review step is approved.
  The three points put to the owner each stand as built: the prune takes the context feed file of a live terminal idle for 8 days, as a limit of the design; a reset counts up to five weeks after its write; and `~/.claude/statusline.sh` was edited a second time, its diff against the kept copy being the write, the prune and the `if` of its last line.
- 2026-11-30 (Checkpoint D ship, the checkpoint's open items): the scratch of the build, the test and the review is out of `$TMPDIR`: `d-test/`, `d-review/`, `usage-probe.M6FgxQ/`, `d-statusline-run.sh`, the five `feed-test.*` folders of 2026-11-23 and `d-unit.sh`, the unit loop kept as a file.
  `cards` is the shown layout, `herdr-app ls` names one space and `hc ls` one live terminal, both this session's, `layouts/` holds `cards`, `main`, `terminals` and `win98`, `layouts/.state/` holds `cards`, `main` and `win98`, and `data/usage/` holds `store.json` alone, so no capture's store was left to remove.
  Not clean, and left for the owner: the `recent` list of `herdr-app ls` names one closed capture space, "A long title that cannot fit on one line of any card in this sidebar at all", whose folder `$TMPDIR/capture.BS3TjT` is gone.
  The list is the app's own, in `view.json`, and no command of `herdr-app commands` drops a line of it.
  `hc ls --all` also lists one finished terminal, `t31`, a `fish` that was killed, which `hc ls` hides.
  The owner's answers to open questions 5, 6 and 7 and to the amendment to limits only are in this log, each under 2026-11-29.
  The final `diff` of `~/.claude/statusline.sh` against its kept copy is three hunks and nothing else: the prune, the write of the limits feed, and the `if` of the last line.
  The status line's run was green in bash and in zsh once more before the kept copy went, and `~/.cache/herdr-usage/` now holds `limits.json` alone, in a folder of mode 700.
  The run reads the kept copy for "the line it prints is the same", so from here on the block stops at its first check as written (the tests' review); what it compares against now is the owner's to say.
- 2026-11-30 (Checkpoint D ship): the ship's three reviews (code, security, tests) found nothing critical or high, and nothing required.
  Left for the owner, from the code, one optional and four nits: a temp file of the feed's write stays when a run is killed between `mktemp` and its rename, and nothing sweeps `.limits.*`, which the prune's `find` could at no extra process; `parseHeld` keeps a stored reading written after now, where the judge refuses such a feed; the mod sizes the block with the id `usage` and not the block it sits in, so two blocks of it in one layout would size each other; the 30 second timer redraws with nothing held; and Task 13's Verify line in the plan still says `-mtime +8` where the script and the amendment say `+7`.
  Left for the owner, from security, one low and four notes: in lines of `statusline.sh` that are not this work's, a string in a numeric field of the input would reach bash arithmetic, which Claude Code does not send today, and a coercion in the `jq` that reads the input closes it; the fixture, two test lines and this log hold the account's real reset times and percents of 2026-11-29, and no token, id, email or home path; `ghostty/` is trackable again once the folder exists, and none does; a folder named `limits.json` would take a temp file at every run; and the three hunks pass the input to `jq` alone, with no network call and nothing evaluated.
  Twenty-two made-up feeds, `__proto__`, numbers as strings, 60000 keys and non-objects among them, threw nothing and held six readings at most.
  Left for the owner, from the tests, eight medium and seven low: breaking a scratch copy of `model.js` 81 ways left 16 breaks no test saw, two of them changing nothing, and breaking a scratch copy of the script 19 ways left 12 the run did not see.
  In `model.js`: the names of five weekdays and nine months are never read by a test, a reset near midnight is not, so local time is not told from UTC, a judge that changed the readings it was handed would stop the store's writes unseen, the six are counted after the stale are dropped by no test, and no key that starts with a digit and no run of underscores goes through one.
  In the run: `written_at` is asked to be a number and not to be in milliseconds, the last line's `if` and the badge's print are not run, and the `umask`, the trap, an empty `rate_limits` and the prune's `-maxdepth 1` and `-type f` are each unseen.
  In `main.js`, the choice of the rail's height or the rows' is made in the view and has no test, and no capture shows `100%` or the widest reset text.
  The `usage` tests pass in eleven time zones.
  The unit loop passed in its five folders, 189, 26, 103, 179 and 73 tests, 570 in all, none failed and none skipped, `herdr-app check` passed the three mods, `shellcheck` had no finding on `drive.sh` or on `~/.claude/statusline.sh`, `herdr-app status` listed no error and no `*.error` file existed.
  `herdr-app/settings.json` holds the owner's own open change and is no part of the commit.
- 2026-11-30 (Checkpoint D ship, owner's answer): the ship is approved, once what follows is done.
  The status line is not needed now the sidebar shows what it showed: `~/.claude/statusline.sh` prints nothing and keeps both feeds.
  Asked which of three was meant, the run alone dropped, a blank line with the feeds kept, or the script and its entry in Claude Code's settings removed, the owner chose the second.
  The rest is done as recommended: the status line's run is written again to stand without a kept copy, the test gaps of `model.js` are closed with tests alone, the choice of the block's height moves from the view to `model.js` with a test, one more capture shows `100%` and the widest reset text, the temp files a killed run leaves are swept, the four nits are closed, and the real reset times and percents in the fixture and this log stay.
  The low finding of security, a string reaching bash arithmetic, sat in the lines that printed, and goes with them.
  The `recent` list's one line of a closed capture space was not answered, and stays as it is.
  This is Task 22 of the plan, with its own commit.
- 2026-11-30 (Task 22 build, the script): `~/.claude/statusline.sh` reads its input, writes the context feed and the limits feed as before, and ends with `exit 0`.
  Gone are the `jq` pass that read the line's fields, the colors, the countdown, the line itself and the caveman badge; the file went from 141 lines to 72.
  The limits feed's write first drops `.limits.*` files of a day and older from its folder, with a `find` of its own in the same subshell: one more process for each write, and the sweep sits with the temp file it is for.
  A copy from before the edit is kept at `~/.cache/herdr-usage/statusline.sh.before`, the place of open question 5, and holds the only text of the old line; it goes at Task 22's ship, as the first did, unless the owner says to keep it.
  The new script was written in a scratch file, passed the run there in bash and in zsh, and was copied over the live one once, whole; `shellcheck` has no finding on it.
  The status line's run is written again (plan, "Lines the spec leaves to this plan"): it compares against no copy, and `STATUSLINE` names another copy of the script to run.
  It was red on the script as it was, at "the command printed", and is green on the new one.
  Breaking a scratch copy of the script 20 ways failed the run each time: `written_at` in seconds, not floored, the whole input written, an empty `rate_limits` written, the `umask`, the trap, the limits subshell's stderr, the last `exit 0`, the prune's `-maxdepth 1`, `-type f`, its folder and its days each way, the sweep gone, the sweep taking a fresh temp file or any old file, a printed character, a context feed from outside Herdr, a write in place, and the first of two values written.
  Live: both real feeds were written by the new script within seconds of the copy, the sidebar read `5h` 31% and `Week` 39%, and a shot of this session's terminal shows no status line.
  Claude Code keeps one empty row where the line was, between the prompt's rule and its mode line, as the command is still set and prints nothing; without the command nothing would write the feeds.
- 2026-11-30 (Task 22 build, the mod): nine tests are added to `model.test.js`, 112 in all, and they pass in eight time zones, UTC among them.
  They hold: the seven weekdays and the twelve months by name, local time at both ends of a day in the row and in the tooltip, a judge that leaves what it was handed as it was, the same text for a feed that changes nothing in another order, the six counted after the stale are dropped, a key that starts with a digit, a run of underscores, and the block's height in the rail and in the full view.
  `blockHeight` in `model.js` is the one choice of the rail's height or the rows', and the view draws nothing where it is 0.
  `parseHeld` drops a stored reading written after now, as the judge takes no feed written then, which is the "judge's own rules" the Usage readout section names.
  The 30 second timer asks for a redraw only while a reading is held, and `ownBlock` says in a comment that the id `usage` is the one block's.
  Breaking a scratch copy of `model.js` 17 ways, the 14 the ship's review saw pass among them, failed a test each time, in the zone of this Mac and in New York's.
  The plan's Task 13 says `-mtime +7` in its Verify line, as the script does.
- 2026-11-30 (Task 22 build, the capture): a made-up feed with `5h` at 100 and `Week` at 99.6, its reset on Wednesday at 22:48, 2 days and 6 hours off, shot at 268px, at 160px and in the rail.
  Read at full size: `100%` is whole in its column in both full views and in the rail's cell, `Wed 22:48` is whole, both bars are full and red at 268px, the rows line up, and the block is 78 high in the full view and 34 in the rail.
  Seen on the way, and no fault of the mod: with another app's window in front of Herdr's the app draws no frame, so the readout neither draws nor sizes its block until one is drawn.
  A block set to 50 by hand stayed at 50 for 40 seconds, and was 78 again with the first frame a shot drew; the code of the ship's commit does the same.
  A capture taken with Herdr behind another app therefore draws each state by three shots and keeps the last, and the first two captures of this build, taken without, were thrown away.
  A probe line put in the view for this was taken out again, the key it stored was removed by the mod itself, and `main.js` was compared with its copy from before.
  The three captures' layouts, folders and stores are removed, `cards` is shown at 268px, and `data/usage/` holds `store.json` alone.
- 2026-11-30 (Task 22 build, the proof): the unit loop passes in its five folders, 189, 26, 112, 179 and 73 tests, 579 in all, none failed and none skipped.
  `herdr-app check` passes the three mods, `shellcheck` has no finding on `drive.sh` or on `~/.claude/statusline.sh`, `herdr-app status` lists no error and no `*.error` file is there.
- 2026-11-30 (Task 22 build's stop, owner's answer): the status line still says the model and the effort, and the build is approved once it does.
  So the line is its first part as it was: the model, the agent in brackets when one is named, and the effort, in the one color they had.
  The context, the limits, their colors and countdowns and the caveman badge stay out, as the sidebar shows the first two and the third was not asked for.
  What the entries above say of a script that prints nothing, and of an empty row in Claude Code, was so for some minutes and is not now.
- 2026-11-30 (Task 22 build, the line again): `~/.claude/statusline.sh` writes both feeds as before, then reads the three fields in one `jq` pass and prints the line; input `jq` cannot read prints nothing, and the script ends with `exit 0` either way.
  It is 85 lines, where it was 141 before Task 22.
  For three inputs with no context and no limits, at a scratch `HOME`, it prints byte for byte what the kept copy prints.
  The status line's run holds the line to its text for seven inputs, a model with a name and an id, an agent and an effort, a model with an id alone, an empty object and two inputs that cannot be read among them, and the rest of the run is as written earlier that day.
  It was red on the script that printed nothing, and is green on this one in bash and in zsh.
  Breaking a scratch copy of the script 30 ways, the 19 that still apply of the 20 before and 11 of the line, left one the run did not see, the model's id read before its name; the run's inputs gained a model id, and that break and the same one in the context feed, a 31st, each stop it now.
  Live: both real feeds were written within seconds of the copy, and a shot shows `Fable 5.2 | high` under the prompt, in its color, with the readout at `5h` 34% and `Week` 39% beside it.
  The script was written in a scratch file, passed the run there and was copied over once, whole; `shellcheck` has no finding on it.
  The unit loop, 579 tests in five folders, `herdr-app check` on the three mods, `shellcheck` on `drive.sh`, `herdr-app status` and the look for `*.error` files were run again after it and are as in the entry above.
  The build is approved, at the owner's word above.
  Of the points put at the first stop: the kept copy of `statusline.sh`, the only text of the rest of the old line, got no word, so it goes at Task 22's ship as proposed, and the ship says so first; the empty row is gone with the line back; the `recent` list's line of a closed capture space stays.
- 2026-11-30 (Task 22 test): the test step ran against Task 22 as built, with no tracked file changed.
  The unit loop passed in its five folders, 189, 26, 112, 179 and 73 tests, 579 in all, none failed and none skipped.
  `herdr-app check` passed the three mods, `shellcheck` had no finding on `drive.sh` or on `~/.claude/statusline.sh`, `herdr-app status` listed no error and no overlay, and no `*.error` file was there.
  The status line's run, taken from the plan as it stands, ended with 0 against the live script in bash and in zsh and left no scratch.
  Live, with another app in front throughout and each shot the third of three: both real feeds were written within 3 seconds of an answer, readable by their owner alone.
  The readout read what the feed held, `5h` 38% with `1h 5m` and `Week` 40% with `Wed 04:00`, in a block 78 high with nothing cut, and the line under the prompt read `Fable 5.2 | high` and nothing else, in its one color.
  The capture of `100%` was taken again through the three capture lines, each ending with 0: `100%` and `Wed 22:48` are whole at 268px, at 160px and in the rail's cell, both bars are full and red at 268px, and the block is 78 high in the full view and 34 in the rail.
  The capture left its store, `data/usage/store-e42b3b2716016506.json`, which was removed by hand as the plan says; `data/usage/` holds `store.json` alone.
  `cards` is shown at 268px, `layouts/cards.json` and `layouts/.state/cards.json` have the `cksum` they had before, and `herdr-app ls`, `hc ls` and `git worktree list` name no capture but the `recent` list's old line.
  Pointer checks 16 and 17 were not run: another app was in front, and no go-ahead was given for Herdr to take the front, the pointer and the keyboard.
  Task 22's diff of `main.js` changes no line of the hover, the click or the tooltip, and the owner approved the step as it is, so Checkpoint D's run of 2026-11-29 stands.
  The shots are kept in `$TMPDIR/t22-test.HOZnfx/` until the commit, beside the build's in `$TMPDIR/d-blank/`.
- 2026-11-30 (Task 22 review): the task's diff was reviewed, `~/.claude/statusline.sh` against its kept copy among it: no critical finding, one required, four optional and five nits, and each is fixed, tests first.
  A new check of the status line's run counted only once it had stopped the run: on the script as it was where the script was to change, and on a broken scratch copy where the run had let a break through.
  Finding 1, required: the run did not hold the script's last `exit 0`.
  The script's last command is an `if` that ends with 0 on every path the run took, so the script without that line passed; the line counts when the text cannot be printed, where the status is 1 without it.
  The run now runs the command once with both streams closed and asks for status 0, and the script without its `exit 0` stops there.
  The entry "Task 22 build, the line again" counts 19 of the 20 earlier breaks as still applying and does not name the twentieth: it was the last `exit 0`.
  All 20 were tried again on the script as it was, under the run as it was: 19 stopped the run, and that one did not.
  Finding 2, optional: `type == "object"` in the limits feed's write was not held, and `length > 0` alone passed.
  The run's three inputs that are no object, `null`, `[1]` and `"none"`, are no object at all, and no input had a `rate_limits` of another kind.
  The inputs that write nothing gain `{"rate_limits":"none"}` and `{"rate_limits":[1]}`, nine now, and that break stops the run.
  The plan's note, the run's own line and the Script row of the Testing strategy count and name the inputs as they are.
  Finding 3, optional: the sweep's reach was not held, and it passed without `-maxdepth 1` and without `-type f`.
  The run ages a temp file one folder down and an empty folder named like a temp file past a day, and both are to stay; each of the two breaks stops it.
  Finding 4, optional: the test "judge gives back the same text for a feed that changes nothing" of `model.test.js` could not fail by itself, as its feed and its held readings had one `written_at`.
  Its feed is written a minute later now.
  With a tie taking the fed reading, `>=` for `>` in a scratch copy of `model.js`, the test passed as it was and fails as it is, and it passes on the real `model.js`.
  Finding 5, optional: the line was read through `@tsv`, `read` and a `-` for a field that is not there.
  Seen on the script as it was: an empty model name printed `- (high) | `, an empty agent name `M (high) | `, a backslash or a tab came out as its `@tsv` escape, an agent or an effort that is `-` was hidden, and an escape or a bell in a name reached the terminal.
  The whole text is made in one `jq` pass now, by the rules the Limits data section gives, and printed in its color when it is not empty; the feeds' code is as it was.
  The run gained twelve inputs for those rules, 19 in all, and each of the twelve was red on the script as it was: an empty name with an id and with none, an empty agent, an empty effort, fields that are no strings, a model, an agent and an effort that are no objects, a `-` for the agent and the effort, a backslash beside a letter beyond ASCII, control characters among text, fields of control characters alone, `null`, and two values.
  One change follows that the review did not name: an input of two JSON values, or of one with anything after it, had the line of the first and has no line now, as it writes no limits feed either.
  Claude Code hands the command one object, so no session sees it.
  Finding 6, nit: `shows` took the line through `$(...)`, which drops the newlines a text ends in, so a newline after the line, or one where no line belongs, passed.
  It puts a dot after the command's output and compares with the text and the dot; each of the two breaks stops the run, and a status that is not 0 keeps its own message.
  Finding 7, nit: the Usage readout section said the readout redraws every 30 s; it says now that it does so while a reading is held, as `main.js` does.
  Finding 8, nit: "the model and the effort alone" left out the agent the script prints when one is named.
  The status line of this spec, the Project structure, the Unchanged section, the Boundaries, the plan's note under the run, its Checkpoint D and Task 22, and the card sidebar spec's entry of 2026-11-30, which no commit holds yet, say the model, the agent when one is named, and the effort.
  This spec's status line dated that to Checkpoint D's ship, whose ruling was that the script prints nothing; it names both rulings now, the ship's and the one at Task 22 build's stop.
  Task 22's title in the plan said "The blank status line", and says what the task came to; no other line named the old title.
  Finding 9, nit: the Boundaries named the removal and the sweep alone of what the edit of `statusline.sh` does.
  The list is whole now: the removal, the line made in one silent `jq` pass with its rules, the final `exit 0`, the sweep, and the count of minutes.
  Finding 10, nit: `-mtime +7` and `-mtime +0` lean on how `find` counts days, which goes by `COMMAND_MODE`.
  Tried with this Mac's `find`: as `legacy` it rounds days up, so `-mtime +0` took a file an hour old and `-mtime +7` one of 7 days and an hour, and the run as it was stopped at "the prune of the context feed" on the script as it was.
  The prune is `-mmin +11520` and the sweep `-mmin +1440`: `find` counts a begun minute as a whole one in both modes, and a file 2 hours past its edge goes and one 2 hours short stays in both.
  The edge is the first second past 8 days, or past a day, where `-mtime` had the second before; the round numbers were kept over 11519 and 1439, which would take a file up to a minute early.
  The run makes its drop twice, with `find` as `unix2003` and as `legacy`, and the script with either `-mtime` back stops it in the second.
  The Limits data section, the plan's Task 13 and Task 22, and the script's comments say `-mmin`.
  Seen on the way, and no finding of the review: the run did not hold the prune's `2>&1`, as every line it read came from a Herdr terminal whose feed folder was there.
  Its first line is now read from outside Herdr before either feed has a folder, and the script with that `2>&1` gone, which passed, stops there.
  And `fail` prints with `printf`, as zsh's `echo` reads the backslashes of an input it names.
  The script is 91 lines, passed the run in a scratch copy in bash and in zsh with no finding of `shellcheck`, and was put over the live one once, whole, by a rename inside `~/.claude/`; the run then passed against the live script in both shells and left no scratch.
  Breaking a scratch copy of it 56 ways stopped the run each time, in bash and in zsh: 16 of the earlier breaks, the last `exit 0`, `rate_limits` held to its length alone, the sweep's two reaches, the two newlines, six of the count of minutes, the other three earlier breaks that still apply among them, 24 of the line, and four more.
  The four: the context feed's id before its name, the `2>&1` of the context feed and of the prune, and a line of more than one field of the model.
  The simplification pass over `mods/usage` and the script found nothing to take out.
  The line could be printed by `jq` itself with no variable, and is left as the review named it: made by `jq`, held in `line`, and printed when it is not empty.
  The unit loop passes in its five folders, 189, 26, 112, 179 and 73 tests, 579 in all, none failed and none skipped; `herdr-app check` passes the three mods, and `shellcheck` has no finding on `drive.sh` or on `~/.claude/statusline.sh`.
  The fixes were made with no shot taken; the step's own check came after, with every command above run again and passing.
  Live, five minutes after the rename: both real feeds were written within a second of an answer, 11 thousandths of a second apart, readable by their owner alone, and a shot, the third of three, shows `Fable 5.2 | high` under the prompt and nothing else, with the readout at `5h` 14% and `Week` 42% as the feed held them.
  `data/usage/` holds `store.json` alone, `cards` is shown, and `git status` names the six files of the task and the owner's `settings.json`.
- 2026-11-30 (Task 22 review, owner's answer): the review step is approved 2026-11-30.
  Four points were put to the owner, and the owner said to do each as recommended.
  An input of two JSON values prints no line, and that stays.
  The prune's and the sweep's edges, one second later than `-mtime` had them, stay.
  The card sidebar spec's entry of 2026-11-30 stays as edited in place.
  And the context feed is held to one JSON value, as the limits feed is, done the same day.
  Seen on the script as it was, at a scratch home: an input of two JSON values left a context feed of two lines, and an empty input left an empty file where the feed was, as `jq` prints nothing for it and ends with 0.
  The context feed's `jq` reads its input whole now, `jq -sce` with `select(length == 1) | .[0]` before the filter it had, which is as it was.
  An input that is not one JSON value prints nothing there and ends with a status that is not 0, so the script removes the feed and its temp file, as it does for input `jq` cannot read.
  An input of one value does what it did: with both scripts at scratch homes, a full input, one with no usage, `{}` and `null` each wrote the same feed but for its `written_at`, and `[1]`, `"none"` and `not json` each left none.
  The script's comment above the context feed says the rule, and nothing else in the script changed: its `diff` is that comment and the two lines of the `jq`.
  Tests first: the plan's run gained four checks after its first check of the context feed, from the same terminal.
  An input of two values leaves no context feed of that terminal and no temp file, a good input writes the feed again, an empty input leaves neither, and a good input writes it again, so the checks after them find the feed they rely on.
  The run stopped at "an input of two values left a context feed, or its temp file" on the script as it was, in bash and in zsh, and with that pair of checks out of a scratch copy of the run, at "an empty input left a context feed, or its temp file".
  Breaking a scratch copy of the script as it is three ways stopped the run at the first of those messages each time, in bash and in zsh: `select(length == 1)` gone, `-e` gone, and `-s` gone with the `select`.
  Four more breaks each stop it too: `length <= 1` at the empty input's message, the removal of the feed alone or of the temp file alone at the first message, and a failed write that keeps the next one from being made at "no context feed again after an input of two values", and at the empty input's own with the first pair out.
  Twelve of the earlier breaks, tried again against the run as it is, each stop it at the message they stopped it at before: the line's color, the line of two values, the limits feed of two values, its `written_at`, its `umask`, its temp file of one name, the context feed from outside Herdr, its model, the prune gone, the sweep gone, the prune's `-maxdepth 1` and the last `exit 0`.
  The new checks read the folder for that terminal's files alone: a first try that asked for an empty folder stopped the break of the context feed from outside Herdr at the wrong message.
  The script is 93 lines, passed the run in a scratch copy in bash and in zsh with no finding of `shellcheck`, and was put over the live one once, whole, by a rename inside `~/.claude/`; the run then passed against the live script in both shells.
  The unit loop passes in its five folders, 189, 26, 112, 179 and 73 tests, 579 in all, none failed and none skipped, the test of `mods/agents-context` that runs the live script at a temp home among them; `shellcheck` has no finding on `~/.claude/statusline.sh`.
  No run used the real `HOME`, the kept copy `~/.cache/herdr-usage/statusline.sh.before` was not touched, no layout was switched, and the scratch is removed.
  The Limits data section, the Unchanged section, the Script row of the Testing strategy, the Boundaries, and the plan's header, its note under the run and its Task 22 say the rule.
- 2026-11-30 (Task 22 ship): the ship's three reviews (code, security, tests) ran over the task's diff, `~/.claude/statusline.sh` against its kept copy among it: nothing critical, high or medium, one required finding of the tests, and the rest optional, low or nits.
  Each is fixed, tests first, but for the five put to the owner at the ship's stop, which are at the end of this entry with the owner's answer.
  Required, the tests: nothing had shown the 30 second timer since it asks for a redraw only while a reading is held.
  The choice is `moves` in `model.js` now, with a test for none held, one held and one at `-`, and `main.js` asks it.
  Seen live on a made-up feed, with another app in front: the row of `5h` read `2h 14m`, and 77 seconds later `2h 13m`, with nothing done in between and the feed's `cksum` the same.
  The same capture showed the readout with nothing held, no block and the footer's line where `cards` has it, two rows in a block 78 high, and the rail's cell, `73%` in amber, 34 high; then `cards` was shown again with its file under `layouts/.state/` as it was, and the capture's layout, folder and store are gone.
  The script's line let the control characters of code points 128 to 159 through, where the spec said nothing in a name reaches the terminal as an escape: one of them starts an escape with no ESC before it.
  A field's control characters are 0 to 31 and 127 to 159 now, in the one `jq` pass, and the letter after them, the space that does not break, stays.
  The plan's run holds it with a twentieth input, and stopped at that input on the script as it was, in bash and in zsh.
  The run did not hold the context feed's `umask`, its write time, its tokens, its window or its guard of the terminal's id, lines this task did not edit: each of six breaks of them passed.
  It holds them now: the feed and its folder are private, the write time is in whole milliseconds, the tokens are the three added up, the window is the input's, and five ids that are no plain name write no feed and remove no file, in the folder or beside it.
  The check of the ids runs before the limits feed is kept for comparing: after it, a script that wrote an empty limits feed for input with no limits passed, as the feed it was held to was then empty too.
  Of 68 breaks of a scratch copy of the script, 65 stop the run, in bash and in zsh, the six of the context feed and seven of the new filter among them.
  Three pass, as at the review: a temp file made outside the folder, which one volume cannot show, a feed with no newline at its end and the sweep after `mktemp`, neither of which changes what is written.
  In `model.js`, `blockHeight` is by itself the header, the rows and the room under the last in the full view, 34 in the rail and 0 with no row; `fullHeight`, `railHeight` and the export of `RAIL` are gone, as only the tests read them, and their tests are `blockHeight`'s.
  `parseHeld` reads the three numbers of a stored reading and holds nothing else stored beside them, and counts the six after a reading written after now is dropped.
  The minutes of a reset were read in no zone that could tell local time from UTC, this Mac's among them, as both agree in every zone a whole number of hours from UTC: one test reads them in Kathmandu, 5 hours 45 minutes ahead, and puts the zone back.
  Twelve breaks of a scratch copy of `model.js` each fail a test: the minutes as UTC in the row and in the tooltip, `moves` three ways, the stored extras kept, the write after now kept, and `blockHeight` five ways.
  The unit loop passes in its five folders, 189, 26, 116, 179 and 73 tests, 583 in all, none failed and none skipped, and the 116 pass in UTC, Kathmandu and Kiritimati too.
  `herdr-app check` passes on the three mods, `herdr-app status` lists no error, there is no `*.error` file, and `shellcheck` has no finding on `drive.sh` or on `~/.claude/statusline.sh`.
  The script is 94 lines, passed the run in a scratch copy, and was put over the live one once, whole, by a rename inside `~/.claude/`; the run then passed against the live script in bash and in zsh, and both real feeds were written within four minutes of the copy, with `Fable 5.2 | high` under the prompt in a shot.
  Words set right: assumption 6 says what the script does with the four fields from 2026-11-30; the context feed's rule names one value the filter cannot take, here and in the script's comment; `parseHeld`'s comment says "take or hold"; the card sidebar spec's entry of 2026-11-30 names the one-value rule; and in the plan, Task 13's Verify line is `/usr/bin/find` with `-maxdepth 1 -type f`, and Task 20's line of the real data reads as the Testing strategy's does.
  Five points were put to the owner at the ship's stop, each with what was recommended, and the owner approved the stop as it stood, 2026-11-30.
  The comments of `mods/agents-context/context.js` and `mods/spaces-cards/context.js`, and two test names of `context.test.js`, named the status line's `sev_color` and the percent it printed as things it has: they say "had" now, the two copies of `context.js` are the same bytes still, and the three files are in this task's commit.
  The line prints as given a letter that changes the direction of the text, one with no width, and a name of any length: none runs anything, each changes only what the line looks like, and that stays.
  A reading whose reset is up to five weeks after its write is held under any key, `five_hour` among them, so one bad feed can hold a row for that long; only a process of this user can write the feed, and that stays.
  The context feed's temp file has one name for a terminal, so two runs for one terminal at once can leave no feed until the next run, and the prune takes any old file of that folder, whatever its name: both stay.
  And the owner asked at the ship for Fable's totals in the readout: the feed names `five_hour` and `seven_day` and no other limit, as Claude Code 2.1.333, the newest, documents for its status line, and the limit of one model is shown by `/usage` alone, from the endpoint on the Never list.
  The readout stays as it is, with a row for that limit by itself once the status line's input names it, and the Never list stands.
  The kept copy `~/.cache/herdr-usage/statusline.sh.before` is removed with the owner's word, said first at the stop, and `$TMPDIR/d-blank/`, `$TMPDIR/t22-test.HOZnfx/` and the ship's own scratch are gone.
  After the three files' edit the unit loop passes again, 583 tests in its five folders, and the load check on the three mods.
- 2026-11-30 (Phase C build): Tasks 5 to 9 are built, tests first, with nothing committed.
  `model.js` gains the group key, the cards drawn for a set of folds with the card lit in the place of a hidden shown space, the roll-up, the reveal decision, the drop place, whether to ask if the space menu is open, and whether a card gives the pointer up; `main.js` draws the chevron and keeps the folds in `localStorage` under `groups.folded`.
  A fold's key is `["", <the repo's git folder>]` on this computer and `[<machine>, <folder>]` on another.
  The reveal is decided once the shown space's card has its git, as a new space is drawn under its repo's card only then, so a worktree made by a folded parent's `+` opens its group when its card lands; the first space seen, as after a reload, unfolds nothing.
  An ask of the menu is due once a card has heard the pointer since the last ask began, with none out and a quarter of a second since; the cards' 250 ms timer asks for a move heard too soon, so a pointer that comes to rest still gets its tooltip back.
  The unit loop passes 228, 26, 116, 179 and 73 tests, 622 in all, 39 of them new in `spaces-cards`, none skipped; `herdr-app check` passes on the three mods, `shellcheck` has no finding, and `herdr-app status` lists no error.
  Each of 44 breaks of a scratch copy of `model.js`, the plan's among them, fails a test; the first run let one through, the context roll-up read from the last hidden space alone, and its test now puts the fullest reading on each of the three spaces in turn.
  The two breaks of `drive.sh` the plan names, bytes 28 to 31 let through `type` and the app in front read only once a window is found ahead of Herdr's, pass the tests as committed and fail the new ones; the three comments are written, and nothing `drive.sh` does changed.
  Task 5's live line, written before `drive.sh` existed, toggles the fold from the click's code path; the real click was driven instead.
  Live, with a capture repo and two worktree spaces, by `drive.sh` with the owner's go-ahead: hovers from card to card, each way, left the `+` on the card under the pointer alone; a click on `▾ 2` folded it to `▸ 2`, hid the two cards, selected nothing, and left `herdr-app ls` in the same order; the fold was back after two saves of `main.js`; and the rail listed all five spaces while folded.
  `space.select --index 4`, `space.next`, and `pane.focus` on a hidden space's pane, which the agents list's click runs, each unfolded the group and lit its card; a fold made with a hidden space shown stayed folded, with the parent lit.
  A toast runs an action the app sets, not known here by name, so its click stays pointer check 6.
  A scratch Claude Code agent in a worktree space: the folded parent read "Needs you" with the child's 4% while the agent put a question, and "Done" with 4% once it had finished, and stayed folded; it ran in auto mode, so its file write asked nothing, and its folder's trust prompt was answered with `hc keys`.
  A drag let go on the folded parent from above landed after its hidden spaces in one move, and the folded parent dragged up moved with its spaces after it; `space.select --index 5` then showed the fifth space of the real order, the hidden ones counted.
  Seen and fixed along the way, in `main.js`: after a drop that reorders the cards under a resting pointer, the card it was let go on kept its `+` until the next move, a path of the first round; a drop now gives the pointer up, and a drag driven again showed no `+` at rest and one on the card under the pointer at the first move.
  Seen and left: one click on the chevron just after a `space.select` left the group expanded, and six clicks after it, with a hover first or without, each folded or unfolded it; and the pointer moved once during a run with no move of the run's, so those shots were dropped and the drag driven again.
  The space menu was driven on the changed asks: open, it showed every item and no tooltip, and after `key esc` and a move the card's tooltip was back.
  The rail's shot with the agent blocked shows the dot over the space's number, the plan's open question 3, for the owner.
  The capture's spaces, agent, repo and feed file are removed, the folds' store is empty, and the shown space, the order, the sidebar's 268px, the pointer and the app in front are as they were; `recent` names the closed capture spaces, as before.
  Task 9's five changes are in `docs/card-sidebar/SPEC.md` and `plan.md`, and nothing else in either changed.
- 2026-11-30 (Phase C build, owner's answer): the build is approved.
  The rail's dot over the space's number, the plan's open question 3, is fixed here, before Checkpoint C's test step: a change of the clone's rail, which the shipped `spaces` mod draws the same way.
  The drop that gives up the pointer and the ask of the menu for a move heard too soon are kept.
- 2026-11-30 (Phase C build, the rail's dot): the rail draws a space's number right-aligned in a box of its own and its mark in a slot of 8 beside it, so the mark no longer reaches the number, at two digits too.
  The mark of a space that speaks up is a dot of 7, the card's Done dot, where it was the text `●`, about 9.5 wide at the rail's size; the quiet `·` is kept, and a one-digit number and its `·` sit where they did, under the rail's `+`.
  The shipped `spaces` mod draws its rail as the clone did, so the change is the clone's own, carried by hand at each uptake with the rest of its diff; `glyph` goes, as nothing else drew it.
  Seen live with eleven spaces, two of them blocked by a `claude` left at its folder's trust prompt, which spends nothing: at 76px the dots of 3 and 11 stand clear of their numbers, and `10` and its point do not touch.
  It has no unit test: it is the rail's drawing, proven by the shot.
  The scratch spaces and their folder are removed, and the unit loop, the load checks and `shellcheck` pass as before, with no error in `herdr-app status`.
- 2026-11-30 (Phase C build, owner's answer): the rail's dot fix is approved as built.
- 2026-12-01 (Checkpoint C test): the test step ran against Phase C as built, the rail's dot among it, with no tracked file changed.
  The unit loop passed in its five folders, 228, 26, 116, 179 and 73 tests, 622 in all, none failed and none skipped.
  `herdr-app check` passed the three mods, with the warnings of stranded timers the clone upkeep spec names, and `shellcheck` had no finding on `drive.sh`.
  `herdr-app status` listed no error and no `*.error` file was there, before the captures, after them and after the restarts.
  Three captures were staged: a repo with a remote, one commit ahead and an untracked file; a repo on a branch of 56 characters, in a space named with 60; and a folder in no repo.
  The repo's two worktrees were made through check 11's `+` and by `git worktree add` for check 9's chip, under `~/Development/worktrees/<repo>/`.
- 2026-12-01 (Checkpoint C test): the pointer and key checks, by `drive.sh` after `probe`, with the points taken from shots.
  1 to 4 pass: the tooltip had its lines in order, a click showed the space and a right-click opened the menu with no tooltip over it, two repo cards traded places and back, a drag let go on the brand header or a terminal left no drop line and the same order at the next move, and `ctrl-2`, `ctrl-4` and `ctrl-3` showed those spaces.
  The first drag of check 3 took the folder's card above a repo's: the order rule puts a space in no repo after the repos, and moved it back within a second, as it did a `space.move` by command.
  5: a click on `▾ 2` folded it to `▸ 2` and back, with the shown space and `herdr-app ls` the same.
  6: `ctrl-4`, a click on the agent's row in the agents list and a click on its toast, "Claude Code finished", each showed the hidden space and unfolded its group.
  The first toast was gone before its click, some 10 s after it showed, and the second was clicked as it showed.
  7: a fold with a hidden space shown stayed folded, its parent lit.
  8: the folded parent dragged onto the next card moved with its spaces after it, a card let go on the folded parent from above landed after its hidden spaces, and `ctrl-5` and `ctrl-6` then counted the hidden ones.
  9: the `+1` chip opened Open worktree, and `c-test-two` chosen there opened as a nested space.
  On hover the `+` takes the chip's place and moves the chip left, so the chip's point is read from a shot with the `+` drawn.
  10 to 13 pass: the `+` and its tooltip came and went as written; `c-test-one` was made, opened nested and started `claude`; the chip and the `+` left the shown space as it was; and the `+` went with another app in front and was back at the first move.
  14 is not run, and 15 fails as before: 2.5 s after the pointer left the window at its left edge, the card kept its `+`, its hover fill and its tooltip.
  `drive.sh hover` takes no point left of the window, so that one move was `cliclick`'s own.
  16 and 17 pass in the full view and in the rail: the tooltip read `5h: 4%, resets Tue 1 Dec 12:40, read 6m ago` and `Week: 48%, resets Wed 2 Dec 04:00, read 26m ago`, and a click and a right-click left `herdr-app status` as it was.
  Once, in the rail, after the full view's click, right-click and the resize, the tooltip came up where the full view's had been, 85px from the pointer; two runs more drew it by the pointer, and it is left as the app's own.
- 2026-12-01 (Checkpoint C test): the looks in an open New worktree dialog.
  `type` with U+0085, U+2028 and U+2029, and with U+0080, U+F702 and U+F728, each between two letters, confirmed and closed nothing, moved no caret and took no letter, so `type` refuses none of them.
  Each landed as the letter `a`, and so did `é` and `→` in a run of their own: whatever is outside ASCII, `type` sends to Herdr as `a`, for the owner.
- 2026-12-01 (Checkpoint C test): two things of the driver, for the owner.
  `key` and `type` stopped, naming a window of the Window Server in front of Herdr's, while the pointer rested: it is the pointer's own window, `Cursor`, on level 2147483630, which a test holds is asked as any other.
  It goes at the next move, so the run moved the pointer and sent the key again, as the Commands section says; it is the stop Checkpoint B saw "a second or so after New worktree took the keyboard".
  `drag` left the left button held, by macOS's own count, in 3 of 19 drags, and in 2 of 16 with `cliclick` waiting 100 ms between events.
  The cards then drew the drag on, the dragged card dimmed and the drop line under the target, as they should with the button down, and the next press and release ended it.
  `drag` does not check that its release took.
- 2026-12-01 (Checkpoint C test): restart checks 1 and 2 pass, and 3 is seen again, on the owner's go-ahead at this step.
  Herdr was quit with `app.quit` and started with `herdr-app` and no argument, which ran it under the name `herdr-app`, so `drive.sh`, which looks for `Herdr`, found no app.
  It was quit again and opened with `open -g` on its bundle, as it had run, and both starts read the same.
  1: no space went last but the folder in no repo; the two worktree spaces traded places, the order rule the owner left at Phase B's build for a reload of the mod, seen here at a cold start.
  2: the group came back folded, with its parent's "Needs you" and 95%.
  3: the week's reading kept the `written_at` of its first write, the block is 78 high in `layouts/.state/cards.json` and in the shot, and `git diff` on `layouts/cards.json` is empty.
  After the starts the working card showed no elapsed time, and the agents list `<1m`, for a turn that had run some 30 minutes: the app knows no start for a turn begun before it, and it is left as the app's own.
- 2026-12-01 (Checkpoint C test): end to end states 1 to 7, and state 8 at 268px with a group folded, read at full size as crops of the shot.
  1: at 268px, 480px, 200px and 165px every card is 44px; at 200px a branch is down to its glyph and an ellipsis with its directory whole, and at 165px the directory has started to shrink, with "Needs you", the dirty mark, `↑1` and the context reading whole.
  2: "A long space title that runs well past…" over `feature/a-very-…-middle`.
  3: "Needs you", "Done", the working ring with its time, and an idle age, each in the state slot.
  4: `▾ 2` and `▸ 2`, and folded with the blocked child's "Needs you" and its 4%.
  5: the folder's card reads the folder alone, and a nested card its branch alone.
  6: a made-up context feed for the scratch agent at 50, 75 and 95 drew the folded parent's reading dim and in the two band colors.
  7: at 76px the rail numbered all six spaces with the group folded, the blocked space's dot clear of its number, and the agents rail and the readout's cell were as they were.
  8: through the three readout capture lines, each ending with 0, `5h` at 23% and `Week` at 41%, both dim, the rows lined up and the block as tall as its rows, as at Checkpoint D.
  No clipped text, misaligned row or color foreign to the theme but the two band colors was seen; the room of up to 20px before the dirty mark at 200px is the one accepted at Checkpoint B.
- 2026-12-01 (Checkpoint C test): success criteria 1 to 14 are shown here, 15 to 25 stand from Checkpoint D's record, and 20 was dropped.
  1, 2, 4, 6, 8 and 12: the states above.
  3: no card draws an avatar letter or an agent icon, and the home card's tooltip read its title, folder, branch, `Claude Code` and `Context 25% - 249k of 1M tokens`, in that order.
  5: checks 5 and 7, and the fold back after both starts; its reload half stands from the Phase C build.
  7: check 6.
  9: `git diff` on `layouts/cards.json` against the commit before the readout is the one `usage` block.
  10: the checks above.
  11: the unit loop, the load checks, `shellcheck` and `herdr-app status` above.
  13: Task 9's five changes are in, and the readout's landed with Checkpoint D.
  14: `main` is 7 commits ahead of `origin/main`, and nothing is pushed.
- 2026-12-01 (Checkpoint C test): what was removed, and what was seen and left.
  The capture spaces, their agent and terminals, both worktrees and their folder under `~/Development/worktrees`, the three repos and the agent's context feed are removed.
  The folds' store is empty, after an unfold, and the readout capture's store under `data/usage/`, holding the one key of its gone folder, was removed by name, as open question 6 has it.
  `herdr-app ls`, `hc ls` and `git worktree list` show the one space, its one terminal and the one checkout, and the shown space, `cards`, 268px, the pointer and Herdr in front are as they were; `recent` names the closed capture spaces, as before.
  The step's shots stay in `$TMPDIR/c-test/` until the commit, and its tools in `$TMPDIR/c-tools/`.
  `settings.json` was changed in the working tree before this step, not by it: `font_ligatures` is true and its numbers are written whole; it is left as found, and is not the commit's without the owner's word.
- 2026-12-01 (Checkpoint C test, owner's answer): the three things of the driver are fixed as recommended, tests first, and `settings.json` stays out of the commit.
- 2026-12-01 (Checkpoint C test, the driver's fixes): `drive.sh` changes in three places, and nothing else it does.
  The look at the windows passes over the Window Server's windows on the cursor's level, as it does the menu bar's two levels; another app's window on that level, and the Window Server's on any other, are asked as before.
  Two of them were seen: the pointer, `Cursor`, while it rests, and the menu bar's `StatusIndicator`, up for minutes at the top right.
  `drag` asks macOS, as the session counts it, whether the left button is up once it has let go; when it is held it lets go once more at its release point, and it fails, naming the held button, when it is held after that or macOS does not say.
  `type` takes printable ASCII alone, a byte from 32 to 126 each, and gives the usage line for any other text.
  Nine tests are added and three changed, 82 in all, and each of 12 breaks of a scratch copy, the cursor's level passed over by its level alone or by its owner alone, the second release or its check dropped, an answer that is not `true` or `false` read as up, the hardware's count or the right button asked, and `type` taking bytes from 128, fails a test.
  Live, with the committed `drive.sh` stopping at `StatusIndicator`, `key ctrl 1` was sent by the changed one.
  26 drags of two capture cards each moved them, none left the button held, and a shim in front of `cliclick` showed two second releases among them.
  `type` refused `é`, U+2028, U+0085 and `naïve` with the usage line, and typed `c-live-ascii ~!` whole into a capture's New worktree dialog, closed with `key esc` with nothing made.
  The capture repos, their spaces and the shim are removed, and the shown space, `cards`, the pointer and Herdr in front are as they were.
  Running these checks, an `osascript` line tried here also sent a press, `cliclick dd`, that no driver line made, at a point of this session's terminal; it was let go at once, and no overlay opened and the shown space stayed.
- 2026-12-01 (Checkpoint C test, owner's answer): the test step is approved, with the driver's fixes.
- 2026-12-01 (Checkpoint C review): the checkpoint's diff was reviewed on five axes by a fresh `agent-skills:code-reviewer`, `settings.json` left out.
  No critical finding, one required, three optional and seven nits; about 60 changes to a scratch copy were run, and all failed a test but five, which the three test findings below name, and three that change nothing the code does.
- 2026-12-01 (Checkpoint C review, owner's answer): each is fixed as recommended, tests first, but for one optional finding left as built.
- 2026-12-01 (Checkpoint C review, required): a roll-up that read only the first agent of each space passed every test, as each space in the tests had one agent.
  The test of the fullest reading gives one hidden space two agents, the fuller second, and turns the fullest through all four.
- 2026-12-01 (Checkpoint C review, optional, fixed): a `reveal` that kept a group's key without its machine passed every test.
  A test now has the same folder on this computer and on `vps`: a fold of either is unfolded by its own spaces alone.
- 2026-12-01 (Checkpoint C review, optional, fixed): `type`'s test of refused texts named bytes 1, 9, 10, 13, 27, 31 and 127, so a `type` that let byte 28, 29 or 30 through alone passed.
  It now refuses each of bytes 1 to 31 and 127 between two letters, as well as the texts it named.
- 2026-12-01 (Checkpoint C review, optional, left as built): `drawnCards` takes a nested row to come right after its repo's card, which `visualOrder` makes so; a row that did not would throw in the render.
  No fallback is added: it would hide a broken order where the throw names it.
- 2026-12-01 (Checkpoint C review, nits): `drive.sh`'s `held` is `button_held`, as `key` and `keystroke` each have a `held` of their own, and the comment above `unveiled` is reflowed.
  Two comments of `main.js` that said what the code says go: the one naming `grouped`'s `ordered`, and the one above `fold`.
  The Unchanged section's rail has its status mark in a slot of its own, and the plan's risk row names the Window Server's windows on the cursor's level once.
  `this.folded`, the machines' folds, is not renamed `this.machinesFolded` as recommended: the name and its seven lines are the shipped `spaces` mod's, and each line renamed would be a conflict at every uptake.
- 2026-12-01 (Checkpoint C review, simplification pass): a fresh pass over the code's diff, each change tried in a scratch copy first.
  The card's Done dot and the rail's mark for a space that speaks up are one `dot` in `main.js`, where the rail's copied the card's by a comment.
  `rolledUp` reads each row's `agents` as `ordered` always gives them, and `dropPlace`'s `hidden` has no default, as every caller passes it.
  `unveiled` passes over the cursor's level in the `case` that passes over the menu bar's.
  The comment on the cards' ask of the menu said a quarter of a second apart at most, where `menuAskDue` holds them at least that far apart.
- 2026-12-01 (Checkpoint C review, after the fixes): the unit loop passes in its five folders, 229, 26, 116, 179 and 82 tests, none failed and none skipped.
  `herdr-app check` passes the three mods, `shellcheck` has no finding on `drive.sh`, `herdr-app status` lists no error and no `*.error` file is there.
  The five changes that passed before were each run again in a scratch copy against the new tests, and each failed one; the tests pass on the code.
  Live, with a scratch space whose `claude` waits at its folder's trust prompt: its card reads "Needs you" at 268px, and in the rail its dot stands clear of its number, beside the shown space's point.
  The scratch space and its folder are removed; the shown space, `cards`, 268px and the front app are as they were, and the `recent` list's line of the closed space stays, as before.
- 2026-12-01 (Checkpoint C review, owner's answer): the review step is approved, and `this.folded` stays as it is.
- 2026-12-01 (Checkpoint C ship): the ship's three reviews (code, security, tests) ran over the checkpoint's diff, `settings.json` left out: nothing critical or high, one required finding, which the code and the tests reviews both gave, and the rest optional, medium, low, info or nits.
  Required, the tests: in each test of the roll-up a hidden space decided the status, the start and the change, never the parent's own, and each space's deciding time sat on its first or its last tab, a shown one.
  Six changes of a scratch copy of `model.js` passed every test: the parent's own space left out of the status, of the tabs or of both, each space's last tab alone, each space's shown tab alone, and `cardState` reading the shown tab alone.
  Two tests close it, tests only: the most urgent status, the earliest start and the latest change each turn through the parent and its two hidden spaces, and the deciding time sits on the middle tab of three, not the shown one, on a card that hides nothing and on a folded parent's hidden space.
  Each of the six fails a test now, and the two of their kind that failed before, the first tab alone in the roll-up and in `cardState`, still do; the code is as the review step left it.
  The card sidebar spec and plan said the hand checks v2 takes in are run by `drive.sh`, with no person at the window: two are not passed, check 14 not run and check 15 failing as an app limit, and both documents say so now.
  The unit loop passes in its five folders, 231, 26, 116, 179 and 82 tests, none failed and none skipped; `herdr-app check` passes the three mods, `shellcheck` has no finding on `drive.sh`, `herdr-app status` lists no error and no `*.error` file is there.
  Left for the owner, from the code, one optional and three nits.
  When a reveal unfolds a group above a resting pointer, the card that had the `+` keeps it until the next move, as a drop did before Phase C's fix.
  Untested: `dropPlace`'s reach to the last hidden space where the hidden spaces are apart in the real order, a `reveal` that took a worktree space with no repo card over it for a nested one, and the `|| exit` of `drag`'s second release.
  Left for the owner, from the tests, seven optional and one nit beyond those.
  `menuAskDue` holds the ask of the menu back, and with it the cards' tooltips, while the clock is stepped back past the last ask.
  Untested in `drive.sh`: no answer after the second release read as up, were `button_held` run in a subshell, and the Window Server's windows on other levels passed over once its cursor's is seen.
  Neither a test nor a live record holds three things of `main.js`: a folded parent's tooltip context line, the fold kept after a reveal across a reload, and the timer's ask for moves heard within a quarter of a second.
  Unproven: the reveal is decided at the render, so a fold made between a change of the shown space and its render is undone, which fits the one click on the chevron seen and left at Phase C's build.
  Left for the owner, from security, one medium, two low and one info; the Window Server's pass by its name and the second release are this change's, and the rest are older.
  `type`, `key enter` and `key esc` lean on the run's own look at `herdr-app status` for an open dialog, so one that closes in between sends the text or the key to the focused terminal; `drive.sh` could ask itself, and `key` with a modifier could take a digit alone.
  The Window Server is known by its name, and the owners' names are joined by newlines with nothing taken out, so a hostile local app could pass for it or forge a line, and `die` prints them raw.
  `type` has no cap on its length, `drag` asks about its press point before its release point, and the look and the keystroke are two runs of `osascript`.
  The second release would let go of a button held by hand.
  The Accessibility grant to Herdr Core is still open, and the plan lets it go after this checkpoint: security recommends taking it back once no pointer run is planned.
  `herdr-app/settings.json` holds the owner's own open change and is no part of the commit.
- 2026-12-01 (Checkpoint C ship, owner's answer): the ship is approved, and four of the findings put to the owner are closed as Task 23 of the plan, with its own commit.
  A reveal that unfolds a group gives the pointer up, as a drop does.
  The fold undone by a reveal decided after it is driven first, then closed so that the decision for a change of the shown space comes before a fold by hand that follows it.
  `type`, `key enter` and `key esc` ask `herdr-app status` themselves, and send nothing unless it lists an overlay.
  Five tests close the gaps in `dropPlace`, `reveal`, `drag` and the look at the windows, with no change to what the code does.
  The rest stay as they are: `menuAskDue` with the clock stepped back, the Window Server known by its name and the owners' names joined with nothing taken out, `type` with no cap on its length, `drag`'s order of hit tests, the look and the keystroke in two runs of `osascript`, the second release of a button held by hand, `key` with a modifier taking any printable character, and the three things of `main.js` with neither a test nor a live record.
  The Accessibility grant had no word at the stop; as recommended there, the owner is reminded after Task 23's pointer runs that it can be taken back.
- 2026-12-01 (Task 23 build, driven first): two findings were driven with the cards as they were, before any change, on a capture of 14 spaces, so that the list scrolls: a repo with two worktree spaces under `.wt/`, and a second repo below it with ten spaces.
  The reveal: with the group folded by a click on `▾ 2` and the home space shown, a `hover` on the card below the folded parent gave it its `+`, and `key ctrl 3` to the first hidden space opened the group and lit that space's card under the pointer, while the `+` stayed on the card that had it, two cards down.
  The first move put it on the card under the pointer.
  The reveal's scroll: with the last space shown by `space.select` and the list scrolled to its end, a `hover` on a card and `key ctrl 1` scrolled the list back to its top, and the `+` stayed on the card that had it, three cards below the pointer; the first move put it right.
  `type` with no overlay open and a scratch space's terminal focused typed its text at that terminal's prompt, as `hc read` showed.
- 2026-12-01 (Task 23 build, the race): `herdr-app do space.select` to a worktree space of the expanded group and at once `drive.sh click` on its chevron, six times with a shot after each, folded the group each time, its parent lit.
  The other side, the group folded and the select of its hidden space, which opens it, then the click: six of six folded it again.
  Then nine with the click started first and the select timed to land just before `cliclick` pressed: each click that came after the select folded the group, and each that came before it was undone by the select's reveal, as it should be.
  The drawing after a select came within a few tens of milliseconds, less than `cliclick` takes from its start to its press, so the race was not seen in 21 runs.
  Another cause was seen on the changed code: the other side's click left the group open, two runs of two, and with a `hover` on the chevron first it folded the group each time.
  A log kept in the mod's own store for those runs, and taken out after, showed the press and the release both reach the chevron, a drawing of the mod between them, and the click never told: the click's own move gave the card the pointer, which the reveal had given up, and the drawing that follows came between the press and the release.
  A click straight from another card, whose move gives the pointer over too, folded the group three of three, its click told 11 ms after its move.
  So a click is lost, as seen, when a drawing of the mod comes between its press and its release; it fits the one click at Phase C's build at least as well as the race.
  It is the owner's before anything is changed for it.
- 2026-12-01 (Task 23 build): the four findings are closed, tests first, with nothing committed.
  `model.js` gains `foldsAfter`: the reveal for the shown space is decided first, then a click on a chevron folds or unfolds its group, so a fold by hand never comes before the decision for a change of the shown space it follows; with no click and nothing to unfold, it gives back the folds it was given.
  `main.js` keeps what it decides in one place, for every drawing and for the click, which takes the rows the last drawing decided on and the shown space as the app gives it at the click; a group the reveal opens gives up the pointer there, as a drop does.
  `drive.sh` asks `herdr-app status` itself for `type`, `key enter` and `key esc`, before the front check, and sends nothing unless it lists an overlay, nor when it fails or does not say, read with the `jq` macOS ships; `key` with a modifier and the pointer subcommands ask nothing.
  The tests stub `herdr-app` beside `cliclick` and `osascript`, and link the `jq` macOS ships.
  Seven tests are added to `model.test.js` and nine to `drive.test.js`, and seven of `drive.test.js` are changed for the status ask; the five gap tests passed on the code as it was, as planned.
  Seen and left: with the hidden spaces apart in the real order, which lasts until the nesting moves are made, a card let go on the folded parent from above lands after the last of them, and a card between them ends above it once the moves are made, as the planned test holds it.
- 2026-12-01 (Task 23 build, the proof): the unit loop passes in its five folders, 238, 26, 116, 179 and 91 tests, none failed and none skipped; `herdr-app check` passes the three mods, `shellcheck` has no finding on `drive.sh`, `herdr-app status` lists no error and no `*.error` file is there.
  Each of 16 changes of a scratch copy fails a test: the status check dropped from `key` and from `type`, a failed status read as an overlay, the click settling no reveal, deciding it on the folds after its own, taking itself for the decision, or folding before the decision, a new set of folds at every drawing, the folds given changed in place, and the six the reviews saw pass, `dropPlace`'s reach two ways.
  The first run let one through: a click that decided the reveal on the folds after its own, then kept both in the right order, gave the right folds and an unfold that gives up the pointer, so the test of a fold by hand now says the click unfolds nothing.
  Live, by `drive.sh`, on the same capture: the folded group, the `hover` below it and `key ctrl 3` opened the group with no `+` at rest, and the first move put it on the card under the pointer.
  `type t23-live` filled New worktree, opened by a card's `+`, and `key enter` made `~/Development/worktrees/capture.tCUZhh/t23-live`, opened it nested and started `claude` there; `herdr-app status` with the dialog open listed `["worktree"]`, as the tests' answer does.
  With no overlay and a scratch space's terminal focused, `type` stopped, naming the empty list, and `hc read` showed that terminal got nothing.
  A scratch `claude` at its folder's trust prompt, in a space not shown, which spends nothing, brought a toast 1.2 s after it started; `overlays` read `["toast"]`, and `type` with that toast alone was sent to the focused scratch terminal.
  The race's runs made again on the changed code with the group expanded, seven of them, each folded the group.
  The capture spaces and their two repos, the worktree with its branch and folder, and both scratch `claude`s are removed; `herdr-app ls`, `hc ls` and `git worktree list` show the one space, its one terminal and the one checkout, and the shown space, `cards`, the pointer, Herdr in front and the empty folds' store are as they were; `recent` names the closed capture spaces, as before.
  The step's shots stay in `$TMPDIR/t23/` until the commit, and its tools in `$TMPDIR/t23-tools/`.
- 2026-12-01 (Task 23 build, owner's answer): the build is approved, and the three things put to the owner are fixed as recommended, tests first, before the test step.
  The list scrolling under a pointer that rests gives it up too, as a reveal that opens a group does: the cards' 250 ms timer compares the list's offset with the one at the last move a card heard, so a scroll by the wheel counts as well.
  The chevron, the `+N` chip and the `+` take their click from their press and their release, kept in the mod's state as the card's own click is, so a drawing of the mod between the two loses nothing.
  A toast alone counts as no overlay for `type`, `key enter` and `key esc`: it takes no keys.
- 2026-12-01 (Task 23 build, the owner's three): built tests first and proven, with nothing committed.
  `model.js` gains `scrolledUnder`: the card that has the pointer gives it up once the list's offset is not the one at which a card last heard the pointer; `main.js` keeps that offset at every move a card hears, and the cards' 250 ms timer asks.
  `main.js` gains `control`: the chevron, the `+N` chip and the `+` take their click from their press and their release, kept in the mod's state; the release of its own click stops at the control, any other goes on to the card, as a drop, and a press on a card or a release over the list forgets a control's press.
  `drive.sh` counts the overlays other than a toast, so a toast alone is no overlay for `type`, `key enter` and `key esc`.
  Two tests are added to `model.test.js` and two of `drive.test.js` are changed.
  The unit loop passes in its five folders, 240, 26, 116, 179 and 91 tests, none failed and none skipped; `herdr-app check` passes the three mods, `shellcheck` has no finding on `drive.sh`, `herdr-app status` lists no error and no `*.error` file is there.
  Each of 20 changes of a scratch copy fails a test: the 16 of the build, the toast counted as an overlay, and `scrolledUnder` comparing one way only, comparing no offset, or giving up a pointer nobody has.
- 2026-12-01 (Task 23 build, the owner's three, live): on a capture of 14 spaces as at the build, by `drive.sh`.
  The click on the chevron just after a reveal, with no `hover` first, folded the group three runs of three, where it was lost three of three before, and the race's other side folded it two of two.
  After `key ctrl 1` scrolled the list under a pointer that rests, no card had its `+` at rest; the first move put it on the card under the pointer, it was still there 1.8 s later with no scroll, and a click that showed that card's space kept it.
  The chip and the `+`, each after a `hover`, opened Open worktree and New worktree, and `key esc` closed each with nothing made.
  A click that jumped onto the chip from the terminal opened Open worktree five runs of seven and nothing in two: the `+` that comes in with the pointer moves the chip left, so the release lands beside it, which fits the 2026-11-26 click that opened nothing; a run still moves onto a chip with `hover` first.
  With a toast alone shown, from a scratch `claude` at its folder's trust prompt in a space not shown, `type` stopped, naming it, and the focused scratch terminal got nothing.
  The capture spaces, their repos with the worktree made for the chip, and the scratch `claude` are removed; the shown space, `cards`, the pointer, Herdr in front and the empty folds' store are as they were.
- 2026-12-01 (Task 23 build, owner's answer): the owner's three are approved as built, and with them the build.
- 2026-12-01 (Task 23 test): the test step ran against Task 23 as built, with no tracked file changed but this entry.
  The unit loop passes in its five folders, 240, 26, 116, 179 and 91 tests, none failed and none skipped; `herdr-app check` passes the three mods, with the warnings of stranded timers the clone upkeep spec names, `shellcheck` has no finding on `drive.sh`, `herdr-app status` lists no error and no `*.error` file is there.
  One capture was staged: a repo with two worktree spaces under `.wt/`, a group, below the one space; the shown space was the home space unless a check says otherwise.
  Pointer checks 5 to 7, 10 and 11 pass, by `drive.sh` after `probe`, with the points taken from a shot.
  5: a click on `▾ 2` folded it to `▸ 2` and a second click opened it, with the shown space and the order of `herdr-app ls` the same after each.
  7: with a worktree space shown, a click on the chevron folded the group, its parent lit in the shown card's fill, `#393c40`, not the hover fill, `#26282c`.
  6: with the group folded, `key ctrl 3`, a click on the hidden space's agent in the agents list and a click on its toast, "Claude Code needs you", each showed the hidden space and opened the group, its card lit.
  The agent and the toast came from a scratch `claude` at its folder's trust prompt, which spends nothing; the folded parent rolled its "Needs you" up.
  10: the `+` came on hover, its tooltip, "New worktree with Claude Code", came beside it where the card's would, and both went on leave.
  11: the `+` opened New worktree, `herdr-app status` listing `["worktree"]`, and `type t23-test-live` and `key enter` made `~/Development/worktrees/capture.6rm2Ev/t23-test-live`, opened it nested, the group now `▾ 3`, and started `claude` there.
  Seen and left: `hc send` to the scratch terminal a second time, once a `claude` had run there, wrapped its text as `<hc from="t4">claude</hc>`, which fish ran as a command and failed; `hc keys` typed it.
  New worktree's own dialog keeps some 90px empty between its field and its footer; it is the shipped `worktree` mod's, not this work's.
  The worktree, its folder and branch, the capture spaces and their terminals, and the repo are removed; `herdr-app ls`, `hc ls` and `git worktree list` show the one space, its one terminal and the one checkout, and the shown space, `cards`, 268px, Herdr in front and the empty folds' store are as they were; `recent` names the closed capture spaces, as before.
  The step's shots stay in `$TMPDIR/t23-test/` until the commit, and its tools in `$TMPDIR/t23-test-tools/`.
  After the runs the owner was reminded that the Accessibility grant to Herdr Core can be taken back, as Checkpoint C's ship asked.
- 2026-12-01 (Task 23 test, owner's answer): the test step is approved, and the review stays a step of its own, not folded into the ship.
- 2026-12-01 (Task 23 review): the review of Task 23 as built found nothing critical and two things required.
  A control's press let go where neither its card nor the list hears the release, over a terminal, the header or another block, stayed kept, and the next release on that control clicked it, wherever its press was.
  And `settings.json` holds changes of the person's own, its font and ligatures, that are no part of Task 23.
  The nits: `atMove` and `keep` could say more of what they hold, `drive.sh` says `herdr-app status` did not say when `jq` is missing, and its tests take `jq` from `/usr/bin`.
  Each of 12 changes of a scratch copy failed a test: `scrolledUnder` two ways, `foldsAfter` four ways, and `drive.sh`'s status check six ways.
- 2026-12-01 (Task 23 review, owner's answer): the first is fixed now, and `settings.json` is left out of Task 23's commit.
- 2026-12-01 (Task 23 review, the fix): driven first, with the cards as they were, on a capture of a repo with one worktree space under `.wt/`, a group, below the one space.
  A press on `▾ 1` let go on the header left the group open, and then a press on the header let go on `▾ 1` folded it.
  `model.js` gains `releaseClicks`: a control's press ends at the first release of the left button anywhere in the window, and clicks the control when that release is in the box the control had at its press, its right and bottom edges outside, as GPUI has them.
  `main.js` keeps the control's box and click at its press, and the root's `on_window_mouse_up`, which hears every release in the window, terminals' too, ends the press and asks `releaseClicks`.
  So the control hears no release of its own, and neither a press on a card nor a release over the list has a control's press to forget.
  A control's press let go outside the window, where no release is told, ends at the next move with no button held, as a card's drag does, the way AGENTS.md has it.
  Two tests are added to `model.test.js`.
  The unit loop passes in its five folders, 242, 26, 116, 179 and 91 tests, none failed and none skipped; `herdr-app check` passes `spaces-cards`, `herdr-app status` lists no error and no `*.error` file is there.
  Each of 7 changes of a scratch copy fails a test: each edge of the box moved in or out, a release with no press clicking, any release clicking, and the box's height not asked.
  Live, by `drive.sh`, on the same capture: the same two presses left the group open, and a click on `▾ 1` folded and opened it.
  With the group folded, `space.select` of its hidden space and at once a click on the chevron folded it, its parent lit.
  The `+`, after a `hover`, opened New worktree, `herdr-app status` listing `["worktree"]`, and `key esc` closed it with nothing made.
  A drag of the top card let go on the chevron moved its space below the folded group, and folded nothing.
  The order is put back by `space.move`, the group opened, and the capture spaces and their repo removed; `herdr-app ls`, `hc ls` and `git worktree list` show the one space, its one terminal and the one checkout, and the shown space, `cards`, Herdr in front and the empty folds' store are as they were.
  The fix's shots stay in `$TMPDIR/t23r/` until the commit.
- 2026-12-01 (Task 23 review, owner's answer): the fix is approved, and with it the review; the nits are left as they are.
- 2026-12-01 (Task 23 ship): the ship's three reviews (code, security, tests) ran over Task 23's diff, `settings.json` left out: nothing critical, high or required, and the rest medium, low, optional, info or nits.
  The unit loop passes in its five folders, 242, 26, 116, 179 and 91 tests, none failed and none skipped; `herdr-app check` passes the three mods, `shellcheck` has no finding on `drive.sh`, `herdr-app status` lists no error and no `*.error` file is there.
  The tests review made 61 changes of a scratch copy, one at a time: 36 of 39 in `model.js` and 19 of 22 in `drive.sh` fail a test, and of the six that pass, three are the same code by another road, one only refuses more, and two are gaps named below.
  The code review's 15 changes each fail a test.
  Left for the owner, from all three reviews, two points of `drive.sh`'s status check.
  It counts every overlay not named `toast` as one that takes keys, so `type`, `key enter` and `key esc` still send with a window open, which takes no keyboard as it opens, a peek's terminal focused, if a peek is listed, a layout's own toast mod, or an entry that is not a name; the reviews recommend a list of the overlays runs drive, each a name.
  And it asks first, some 0.3 to 0.5 s before the key goes, so a dialog that closes in that time still gets it; the reviews recommend asking again just before the send.
  From the code and the security reviews: `releaseClicks` throws where a press has no box, which the types allow before an element's first paint, and the chip's click opens Open worktree for a space closed while the button was held, where the `+` asks first.
  From the code review: a card's press left by a build that reports no button would turn a later click on a control into a drop, and Task 23's live behaviors have no standing pointer check.
  The Code style sketch still wires the chevron by `on_click`, and the Behavior section says a release "on" the control, where the code takes the box the control had at its press.
  From the tests review: no test holds `foldsAfter` applying a click after the reveal's unfold of the same group, nor a control's press ended by a move with no button held; the chip was not driven again after the review's fix; and the folds are compared in their order, not as sets.
  From security: `drive.sh` runs the first `jq` on `PATH`, where the spec names the one macOS ships; here it is `/usr/bin/jq`.
  The steps' shots and tools, and the reviews' scratch copy, in `$TMPDIR` are removed once the commit is made.
- 2026-12-01 (Task 23 ship, owner's answer): the ship is approved, and the two points of `drive.sh`'s status check are closed as Task 24 of the plan, with its own commit, as recommended.
  `type`, `key enter` and `key esc` send only when `herdr-app status` lists an overlay a run drives keys into, by its name, from one list in `drive.sh`, each name seen listed with its overlay open before it goes on; a list that holds an entry that is not a name says nothing.
  They ask again just before the send, after the looks at the app in front and at the windows, and keep the first ask.
  The rest stay as they are: `releaseClicks` with no box, the chip's click for a space closed while the button was held, a card's press left by a build that reports no button, the tests of `foldsAfter`'s order and of a control's press ended by a move, the chip not driven again, the folds compared in order, the Code style sketch and the Behavior line's "on", no standing pointer check for Task 23's behaviors, and `jq` taken from `PATH`.
- 2026-12-01 (Task 24 build, driven first): the two points were driven with `drive.sh` as it was, before any change, on a capture: a repo with no commit and its space shown, its shell focused.
  With a scratch `bash`, a sub-agent of the capture's shell, open in a peek by `terminal.peek` and no dialog open, `herdr-app status` listed `["layout"]`, and `type` sent its text to the peeked terminal's prompt, as `hc read` showed.
  The space menu, opened by a right-click on the capture's card, was listed as `["menu"]`, and the Rename dialog, opened from it, as `["prompt"]`.
  With the Rename dialog open, `type` was started and the dialog closed by `overlay.close` 0.18 s into it: `type` passed at 0.51 s, and its text was at the prompt of the capture's shell, under the dialog.
  Timed here, the ask of `herdr-app status` takes 17 ms, the look at the app in front 0.21 s and the look at the windows 0.13 s.
- 2026-12-01 (Task 24 build): the two points are closed, tests first, with nothing committed.
  `drive.sh` holds one list of the overlays a run drives keys into, `worktree`, `menu` and `prompt`, each seen listed with its overlay open, `worktree` at Task 23's build and the other two at this one's.
  `type`, `key enter` and `key esc` send only when `herdr-app status` lists one of them by its exact name, read with `jq` as before.
  The list of overlays says which are open only when its entries are strings alone: any other entry, alone or beside a listed name, is a status that does not say.
  They ask again as the last thing before the send, after the looks at the app in front and at the windows and the asks for a focused window, and keep the first ask, before anything else.
  `named_key` and `keystroke` now only send, and each subcommand runs its looks itself, as the pointer subcommands do; `key` with a modifier and the pointer subcommands ask no status.
  The stop for an answer that lists none of them names the list: "herdr-app status lists no overlay a run drives keys into (worktree menu prompt), so no key is sent; open the dialog or menu first".
  Four tests are added to `drive.test.js` and four changed; the seven of them that failed on `drive.sh` as it was pass now.
  Left as it is: a dialog that closes after the second ask and before the key still has the key go to the terminal under it, in the time the send's `osascript` takes, some 0.15 s here, where the first ask alone left some 0.35 s more.
- 2026-12-01 (Task 24 build, the proof): the unit loop passes in its five folders, 242, 26, 116, 179 and 95 tests, none failed and none skipped; `herdr-app check` passes the three mods, with the warnings of stranded timers the clone upkeep spec names; `shellcheck` has no finding on `drive.sh`; `herdr-app status` lists no error and no `*.error` file is there.
  Each of 14 changes of a scratch copy fails a test: the list dropped, so any overlay counts; `layout` or `toast` put on the list; the check that each entry is a name dropped; the second ask dropped from `key` or from `type`; the second ask moved before the looks in each, or between them in `type`; a second answer that fails, does not say or lists none read as an overlay; and a name taken by its prefix or in any case, which the test of names like the list's alone fails.
  Live, by `drive.sh` with the change, on the same capture: with the peek alone open, `herdr-app status` listed `["layout"]`, `type` stopped, naming the list, and `hc read` showed that neither the peeked terminal nor the capture's shell got anything.
  With the Rename dialog closed 0.18 s into a `type`, three runs of three stopped at the second ask, at 0.37 s, and the capture's shell got nothing.
  A right-click opened the space menu, listed as `["menu"]`, and `key esc` closed it; its Rename opened the dialog, listed as `["prompt"]`, `type t24-name` filled its field, and `key esc` closed it, the space's name as it was.
  New worktree, opened from the menu once the capture's repo had one empty commit, was listed as `["worktree"]`; `type t24-live` filled it, and `key enter` made `~/Development/worktrees/capture.Ktr6IM/t24-live` on a branch of that name and opened it nested below the capture's card.
  The worktree, its branch and folder, the peeked terminal, the capture's space and its repo are removed; `herdr-app ls`, `hc ls` and `git worktree list` show the one space, its one terminal and the one checkout, and the shown space, `cards`, Herdr in front and the empty folds' store are as they were; `recent` names the closed capture.
  The pointer is not put back: where it was before the runs was not kept, and it rests where the last click left it, over the sidebar.
  The step's shots stay in `$TMPDIR/t24/` until the commit, and its tools and scratch copies in `$TMPDIR/t24-tools/`, `$TMPDIR/t24-mut/` and `$TMPDIR/t24-mut2/`.
  Seen and left: New worktree's text breaks the path of its folder before a `/`, which starts its second line; it is the shipped `worktree` mod's, as is the empty room below its field seen at Task 23's test.
- 2026-12-01 (Task 24 build, owner's answer): the build is approved, and the four things put to the owner are left as recommended.
  A dialog that closes between the second ask and the key still has the key go to the terminal under it: no ask from outside Herdr closes that.
  The pointer is not put back, the shipped `worktree` dialog keeps its broken path and the room below its field, and `settings.json`'s open change stays out of the commit.
- 2026-12-01 (Task 24 test): the test step ran against Task 24 as built, with no tracked file changed but this entry.
  The unit loop passes in its five folders, 242, 26, 116, 179 and 95 tests, none failed and none skipped; `herdr-app check` passes the three mods, with the warnings of stranded timers the clone upkeep spec names, `shellcheck` has no finding on `drive.sh`, `herdr-app status` lists no error and no `*.error` file is there.
  `drive.test.js` as built, run in a scratch folder beside `drive.sh` as committed, fails seven tests, the seven the build names, and passes all 95 beside `drive.sh` as built.
  One capture was staged: a repo with one empty commit and its space shown, its shell focused, below the one space.
  By `drive.sh` after `probe`, with the points taken from a shot, pointer checks 10 and 11 pass, and the acceptance lines of Task 24 that are driven live hold again.
  10: the `+` came on hover, its tooltip, "New worktree with Claude Code", beside it, and it went on leave.
  11: the `+` opened New worktree, `herdr-app status` listing `["worktree"]`, and `type t24-test-live` and `key enter` made `~/Development/worktrees/capture.Uz6rsG/t24-test-live` on a branch of that name, opened it nested below the capture's card, the group `▾ 1`, and started `claude` there, at its trust prompt.
  A right-click on the capture's card opened the space menu, listed as `["menu"]`, and `key esc` closed it; its Rename opened the dialog, listed as `["prompt"]`, `type t24-test-name` filled its field, and `key esc` closed it, the space's name as it was.
  With the Rename dialog closed by `overlay.close` sent 0.18 s into a `type`, three runs of three stopped at the second ask, at 0.36 to 0.37 s, naming the list.
  With a scratch `bash`, a sub-agent of the capture's shell started with `--no-notify`, so that nothing is typed into its parent, open in a peek and no dialog open, `herdr-app status` listed `["layout"]`, and `type` stopped, naming the list.
  After each run `hc read` showed that neither the capture's shell nor the peeked terminal got anything.
  The worktree, its branch and folder, the peeked terminal, the worktree's space with its `claude`, the capture's space and its repo are removed; `herdr-app ls`, `hc ls` and `git worktree list` show the one space, its one terminal and the one checkout, and the shown space, `cards`, 268px, Herdr in front, the pointer, put back where it was before the runs, and the empty folds' store are as they were; `recent` names the closed capture.
  The step's shots stay in `$TMPDIR/t24-test/` until the commit, and its tools in `$TMPDIR/t24-test-tools/`.
  Seen and left: the peek, Herdr's own, opens over the right part of the sidebar; it is not this work's.
  Seen, from earlier steps and none from this one: seven folders under `~/.claude/projects/` and nine entries of `~/.claude.json` name capture repos, from the scratch `claude`s of 2026-11-29 to 2026-12-01, which no removal takes; whether they go is put to the owner.
- 2026-12-01 (Task 24 test, owner's answer): the test step is approved; the seven folders go, and the nine entries of `~/.claude.json` stay, as the sessions that run rewrite that file.
  The seven folders are removed the same day, each by its name, and none is left under `~/.claude/projects/` that names a capture.
- 2026-12-01 (Task 24 review): five-axis review of the uncommitted diff, `settings.json` left out, by a fresh `agent-skills:code-reviewer`: no critical finding, one required, four nits and two points not driven.
  The required one: the check that each entry is a name hid the one test that held the check that the overlays are a list, as `{"overlays": {"worktree": true}}` now stops at the names.
  With the list check dropped every test passed, and an object whose values are names, `{"overlays": {"dialog": "worktree"}}`, was read as a list that names `worktree`, so `type` would send.
  Fixed: that object joins the test of a status that does not say, which fails with the list check dropped and passes with it.
  Fixed, two nits: the comment in `drive.sh` and this spec's paragraph say that a name is a mod's, so `menu` lets through the menu of a tab or a pane too and `prompt` the Rename dialog of each; and the second ask's test calls its asks for a focused window `focusAsks`, where `focus` hid the stub of that name.
  The other two nits are put to the owner.
  The four lines `overlay_open`, `in_front`, `unveiled` and `overlay_open` stand at `key enter` and `key esc` and again at `type`, and `keystroke` and `named_key` no longer look: one function that runs them and then the send would hold their order in one place.
  A name put on the list inside the `jq` filter, not in `KEYED_OVERLAYS`, passes every test, `confirm` among them; the test of names off the list could take the shipped overlays not on it, `confirm`, `help`, `picker`, `new-menu` and `machine-add`.
  Put to the owner, from the code alone and not driven: the check takes a listed overlay for one that has the keyboard, and two cases may not hold it.
  A peek opened over a listed dialog: `["layout", "prompt"]` sends, as Task 24's acceptance has it, and if the peek takes the keyboard as it does alone, its terminal gets the keys.
  A dialog listed before it has the keyboard: the review named `worktree` and `prompt`, but `worktree` holds the keyboard on its root from its first frame while it loads, so a key sent then goes to the dialog, not to a terminal.
  `prompt` gives its field the keyboard as it opens and again at 600 ms, and where a key goes before that second time, should the first not take, is not seen.
  The reviewer made 48 changes of a scratch copy, one at a time: 45 fail a test, each the acceptance names among them.
  Of the three that pass, one is the list check, which fails a test now, one is the name in the filter, and one, the check that the status is an object, changes nothing: `jq` fails on `.overlays` of a list, a string, a number or a boolean, and of `null` gets no list, so the status does not say either way.
  The unit loop passes in its five folders, 242, 26, 116, 179 and 95 tests, none failed and none skipped; `herdr-app check` passes the three mods, `shellcheck` has no finding on `drive.sh`, `herdr-app status` lists no error and no `*.error` file is there.
  The test step's scratch folder `$TMPDIR/t24-test-prove.PZbRCG`, where its new tests ran beside `drive.sh` as committed, goes at the commit with the step's other folders.
- 2026-12-01 (Task 24 review, owner's answer): the review is approved, and the four points put to the owner go as recommended.
  The four lines `overlay_open`, `in_front`, `unveiled` and `overlay_open` go in one function, `to_overlay`, that runs them and then the send, so their order is held in one place.
  A name put on the list inside the `jq` filter stays untested: no list of names in a test catches every name, and an edit of the list goes through `KEYED_OVERLAYS`, which the stop's message holds.
  A peek opened over the Rename dialog is driven, and if its terminal gets the keys, `type`, `key enter` and `key esc` send only when every overlay listed is on the list or a toast, tests first; that changes Task 24's acceptance, where a listed one beside one off the list sends.
  A `type` started right after the Rename dialog opens, with no pause, is driven in the same run, and is left as it is unless a key is seen to go elsewhere than the dialog.
- 2026-12-01 (Task 24 review, the fix): `to_overlay` is built, and the peek over a dialog is driven first and then closed, tests first, with nothing committed.
  `to_overlay` runs `overlay_open`, `in_front`, `unveiled` and `overlay_open` and then the send it is given; `key enter`, `key esc` and `type` each call it, and the comment on the order moves to it.
  Each of 10 changes of its order in a scratch copy fails a test: either ask dropped, the second moved before the looks or between them, the send put before the second ask, dropped or given its first word alone, either look dropped, and the two swapped.
  Driven first, with `drive.sh` as it was, on a capture: a repo with no commit and its space shown, its shell focused, below the two spaces there now.
  The Rename dialog, opened from the capture card's menu, was listed as `["prompt"]`, and with a peek of a scratch `bash` opened over it by `terminal.peek`, a sub-agent of the capture's shell started with `--no-notify`, as `["prompt", "layout"]`.
  `type t24r-peek` passed, and its text was at the peeked terminal's prompt, as `hc read` showed, with the dialog's field empty and nothing in the capture's shell.
  `type`, `key enter` and `key esc` now send nothing while the status lists, beside a listed overlay, one off the list other than a toast, and stop with "herdr-app status lists an overlay off the list (worktree menu prompt) other than a toast, which may hold the keys, so no key is sent; close it first".
  One test is added to `drive.test.js` and two are changed, and the two that failed on `drive.sh` as it was pass now.
  The unit loop passes in its five folders, 242, 26, 116, 179 and 96 tests, none failed and none skipped; `herdr-app check` passes the three mods, `shellcheck` has no finding on `drive.sh`, `herdr-app status` lists no error and no `*.error` file is there.
  Each of 8 changes of a scratch copy fails a test: the stop dropped, so any listed one sends; a toast not let beside a listed one; a peek let beside one; a toast taken by a part of its name; the stop read as a pass; the check of every overlay made a check of any; and the first or the last entry alone checked.
  Live, by `drive.sh` with the change, on the same capture: with the peek over the Rename dialog, `type` and `key esc` each stopped, naming the list, and neither terminal got anything.
  A new Rename dialog, with nothing over it, took `type t24r-live` in its field, and `key enter` gave the space that name; the name was then given back to Herdr with `space.rename` and `""`.
  A `type` started right after the Rename dialog opened, with no pause, put its text in the dialog's field in three runs of three, and the capture's shell got nothing: it is left as it is.
  Seen and left, Herdr's own: once a peek over the Rename dialog closes, the dialog's field does not get the keyboard back, and a `type` then reaches neither the field nor a terminal; `key esc` still closes the dialog, as Herdr hears it.
  The scratch `bash`, the capture's space and its repo are removed; `herdr-app ls` and `hc ls` show the two spaces and their two terminals as before, `git worktree list` the one checkout, and the shown space, `cards`, the focused pane, the layout's clicks, Herdr in front and the pointer are as they were; `recent` names the closed capture.
  The fix's shots stay in `$TMPDIR/t24-review/` until the commit.
- 2026-12-01 (Task 24 review, owner's answer): the fixes are approved, and with them the review.
- 2026-12-01 (Task 24 ship): the ship's three reviews (code, security, tests) ran over Task 24's diff, `settings.json` left out: nothing critical or high, one required finding, from the tests review, which the code review gave as a suggestion, and the rest low, info, suggestions or nits.
  Required, the tests: no test listed a name like a listed one or like `toast` beside a listed overlay, where the check must take it for one off the list.
  Five changes of a scratch copy passed every test, and each would send with such a name beside a listed one: a name taken as listed by its prefix, by a part of it or in any case, and as `toast` by its prefix or in any case.
  Two such names are the ones `mod.clone` gives by default: `menu-copy`, a clone of the menu, which takes keys, and `toast-copy`, a toast mod of another name, which this spec says stops.
  Closed with six rows of the test of a listed overlay beside one off the list, tests only: `menu-copy` beside `menu`, `prompts` beside `prompt`, `Worktree` beside `worktree`, `toast-copy` beside `menu`, `Toast` beside `prompt`, and an empty name beside `worktree`.
  Each of the five fails that test now, as do two the code review made, `toast` taken by a pattern of its start and an empty name let beside a listed one, and `drive.sh` as built passes it; `drive.sh` is as the review step left it.
  Of the 99 changes the tests review made, five still pass: the object check and a `keyed` arm read by a pattern change nothing, as found at the review and as `jq` prints only its four words; a name put in the filter stays untested, at the owner's answer at the review; and a boolean entry read as a name and `herdr-app`'s own error line dropped change only what the stop prints.
  The unit loop passes in its five folders, 242, 26, 116, 179 and 96 tests, none failed and none skipped; `herdr-app check` passes the three mods, with the warnings of stranded timers the clone upkeep spec names, `shellcheck` has no finding on `drive.sh`, `herdr-app status` lists no error and no `*.error` file is there.
  The tests review ran `e2e` three times before the rows, 96 tests of 96 each, in 10 to 11 s: nothing was seen to flake.
  Left for the owner, from the security review, three low, six info and two recommendations.
  `worktree` is the mod's name, so it lets through Remove worktree too, which the space menu offers for a linked space: there `key enter` closes the space and removes its checkout, with `--force` when it has changes or submodules, and the comments, this spec and the plan name New worktree and Open worktree alone.
  `herdr-app status` asks the Herdr that `HERDR_APP_HOME` names, and the looks know the app in front by its name alone, so with a second Herdr running, or the variable set, keys can go to a Herdr whose status was not asked; one runs here, and the variable is not set.
  Most of the some 0.15 s left after the second ask is the send's own `osascript`, some 41 ms to start, measured, and its System Events, not measured; `key enter` and `key esc` sent by `cliclick` would make it smaller, some five times by the review's estimate, which the owner's answer at Task 24's build did not weigh.
  Info: the second ask adds some 15 to 25 ms to the time another app can come to the front before the send; a status with a NUL byte or a repeated key is read otherwise than `jq` alone reads it, which Herdr does not print; `jq` reads options among the names after `--args`, so a name that starts with `-` would be lost, where `--` would keep it; `to_overlay` stops because each of its checks exits, where `&&` between them would stop it should one only return; the keyboard moved inside Herdr by a command while a listed overlay stays open is not driven; and the known CVEs of `jq` 1.7.1 are not reached by the filter.
  Recommended: a list for each subcommand, `worktree` and `prompt` for `type` and `key enter` and all three for `key esc`, as `key enter` runs a menu's highlighted item; and the Herdr version the list was seen at, 0.1.18, kept with a warning when it changes.
  Left for the owner, from the code review, one suggestion and seven nits.
  This spec's paragraph on `drive.sh` and the plan's risk row say the second ask and not the some 0.15 s left after it, which Task 24 in the plan and this log alone say.
  The test of the second ask calls a list `focusAsks`, the name of a helper it hides, so the review's nit moved the clash from `focus` and did not end it.
  "No other overlay but a toast", in `drive.sh`, "no other but toasts", in a comment of the tests, and "none but a toast may be listed beside one that is", in the plan, read as if two listed overlays were refused, where they send.
  "Both", at the end of this spec's paragraph on `drive.sh`, means `key` and `type`, which now stand seven lines up.
  Nothing at `keystroke` or `named_key` says that each only sends, and that its caller looks first.
  The filter is one line of some 390 characters.
  The tests' comment says `worktree` was given with Open worktree open too, where this log records New worktree alone; the name holds, as both are the mod's.
  The Commands block says `key enter` is for an open dialog alone, where an open menu takes it too and runs its highlighted item.
  Left for the owner, from the tests review, three nits beyond the clash above: no boolean entry in the test of entries that are not names, no test of `herdr-app`'s own error line before the stop, and none of a `jq` missing from `PATH`, which says nothing today and so sends nothing.
  The steps' shots and tools, and the reviews' scratch copies, in `$TMPDIR` are removed once the commit is made.
- 2026-12-01 (Task 24 ship, owner's answer): the ship is approved, and ten of its findings are closed as Task 25 of the plan, with its own commit, as recommended.
  The comments, this spec and the plan say that `worktree` lets Remove worktree through, and what `key enter` does there, and a run opens a space menu only on a capture's card.
  This spec's paragraph on `drive.sh` and the plan's risk row say the some 0.15 s left after the second ask.
  The code review's wording nits are fixed, the test of the second ask no longer hides `focusAsks`, `keystroke` and `named_key` say that they only send, the filter is spread over lines, and a boolean entry joins the test of entries that are not names.
  The rest stay as they are: a second Herdr or `HERDR_APP_HOME`, the send by `cliclick`, a list for each subcommand, the Herdr version kept with the list, the security review's six info, and the tests of `herdr-app`'s own error line and of `jq` missing from `PATH`.
- 2026-12-01 (Task 25 build): the ten findings are closed, tests first, with nothing committed and nothing `drive.sh` does changed.
  A boolean entry, `true`, joins the test of entries of the list of overlays that are not names, alone, before `worktree` and after `menu`.
  Two scratch copies read a boolean as a name, one by a check of the kind that lets a boolean through and one by a check that names the kinds it refuses: each passed the 96 tests as they were and fails that test now, and `drive.sh` as it is passes it.
  `overlay_open`'s filter is spread over lines, each check of what says on a line of its own and a branch on each, and the 96 tests pass as before.
  The comment over `KEYED_OVERLAYS`, the tests' comment over `KEYED` and this spec's paragraph on `drive.sh` say that `worktree` was seen listed with New worktree open, and that the name lets through Open worktree and Remove worktree too, as the mod's: the space menu offers Remove worktree for a linked space, and there `key enter` closes the space and removes its checkout, with `--force` when it has changes or submodules.
  This spec's paragraph on `drive.sh`, the comment over `KEYED_OVERLAYS`, the plan's architecture line and a new row of its risks say a run opens a space menu only on a capture's card; this spec's paragraph and the plan's risk row say the some 0.15 s left after the second ask.
  `drive.sh`, two comments of the tests, the Commands block and the plan's architecture line say none off the list but a toast, as two listed ones send; "Both" names `key` and `type`; the Commands block's `key enter` says that an open menu takes it too and runs its highlighted item.
  The test of the second ask calls its list of the asks for a focused window `focusCalls`, so `focusAsks` is bound once, the helper; `keystroke` and `named_key` each say that they only send and that their caller looks first.
- 2026-12-01 (Task 25 build, the proof): the unit loop passes in its five folders, 242, 26, 116, 179 and 96 tests, none failed and none skipped; `herdr-app check` passes the three mods, with the warnings of stranded timers the clone upkeep spec names; `shellcheck` has no finding on `drive.sh`; `herdr-app status` lists no error and no `*.error` file is there.
  Each of five changes of a scratch copy of the spread filter fails a test: a boolean read as a name, the check that each entry is a name dropped, the toast's exception dropped, the keyed branch's `all` made `any`, and the list dropped, so that any overlay but a toast counts.
  Live, by `drive.sh`, on a capture, its shell focused and Herdr brought to the front from Zen: with no overlay open, `type t25-none` stopped, naming the list, and the capture's shell got nothing, as `hc read` showed.
  A `hover` on the capture's card showed its `+` in a shot; an `rclick` there opened the space menu, listed as `["menu"]`, with Rename, New worktree, Open worktree and Close and no Remove worktree, as the capture is its repo's own checkout; `key esc` closed it, the status listed no overlay, and the capture's shell got nothing.
  The capture's space and repo are removed; `herdr-app ls`, `hc ls` and `git worktree list` show the two spaces and the one checkout as before; the shown space, `cards`, Zen in front and the pointer are as they were, the pointer's place kept before the run and put back.
  The step's shots stay in `$TMPDIR/t25/` until the commit, and its tools and scratch copies in `$TMPDIR/t25-tools/` and `$TMPDIR/t25-mut/`.
- 2026-12-01 (Task 25 build, owner's answer): the build is approved.
- 2026-12-01 (Task 25 ship): at the owner's word, the test and review steps are folded into the ship, and its findings below required are logged and left, with no Task 26.
  The ship's three reviews (code, security, tests) ran over Task 25's diff, `settings.json` left out: nothing critical, high, medium or required, and the rest optional, low, info or nits.
  The spread filter is the one-line filter as it was: the code and security reviews found the same tokens and the same bytecode from `jq --debug-dump-disasm`, and the three reviews fed both 51, 111 and 9752 statuses, with the same output and exit each time.
  What the comments and the docs say of the shipped mods holds: `worktree` draws Open worktree and Remove worktree, the space menu offers Remove worktree for a linked space alone, and there `key enter` closes the space and removes its checkout, with `--force` when it has changes or submodules; an open menu runs its highlighted item on `key enter`.
  The `true` row kills a boolean read as a name, by a check that lets it through, by one that names the kinds it refuses and by one that lets `true` through, each of which passed the 96 tests as they were.
  Of the tests review's 65 changes of a scratch copy, 60 fail a test; of the five that pass, four change nothing and one changes only what the stop prints.
  The unit loop passes in its five folders, 242, 26, 116, 179 and 96 tests, none failed and none skipped; `herdr-app check` passes the three mods, with the warnings of stranded timers the clone upkeep spec names, `shellcheck` has no finding on `drive.sh`, `herdr-app status` lists no overlay and no error, and no `*.error` file is there.
  The tests review ran `e2e` three times, 96 tests of 96 each, in some 11.1 to 11.2 s: nothing was seen to flake.
  Left, from the code review, two optional and three nits.
  The plan's Task 24 still says `worktree` was seen with New worktree and Open worktree open, where this log records New worktree alone.
  Pointer check 2 says right-clicking opens the space menu and names no card, so the rule that a run opens a space menu only on a capture's card is not in the check a run follows, nor in the clone upkeep spec's Prove step, which points to it; the security review found this too.
  "There", in the comments over `KEYED_OVERLAYS` and over `KEYED`, can be read as the space menu, where `key enter` runs its highlighted item, Rename when it opens.
  "`key` with a modifier asks nothing" means no `herdr-app status`: it does ask System Events which app is in front, and each app in front of Herdr for its focused window.
  The rewrap of the comment over `KEYED_OVERLAYS` leaves `terminal.` alone on its last line.
  Left, from the security review, two low and one info, the first low being pointer check 2 above.
  The plan's new risk row says a space or a checkout a stray key closes or removes is the capture's, which holds only when a run starts with no overlay open, as a Remove worktree dialog left open is listed as `worktree` too, and while the capture's shell stays in its repo, as Remove worktree takes the checkout from where the space's first terminal is now.
  Info: a menu's highlight starts on its first item and only up and down move it, which `drive.sh` does not send, so `key enter` in a menu runs that item, Rename in the space menu, and Remove worktree is reached by a click alone.
  Left, from the tests review, one optional and one nit: no `false` beside `true`, so a check that lets `false` through passes every test and changes only what the stop prints, and two asserts of the test of entries that are not names carry no message, as before.
  The steps' shots and tools, and the reviews' scratch copies, in `$TMPDIR` are removed once the commit is made.
- 2026-12-02 (grill): the layout `cards` is renamed `ranch`, these documents become the living spec of the layout and its setup under `docs/ranch/`, and `settings.json` gains the `wsl` key for Windows, as an amendment of this spec and its plan.
  Grilled 2026-12-02, and the owner confirmed the shared understanding the same day; the spec step writes down what was settled and reopens none of it.
  One wave, with no `cards` alias left anywhere: `layouts/cards.json` becomes `layouts/ranch.json` with the same content, `cloned_from` staying main 0.1.18, and `.gitignore`, `README.md`, `upstream/drift.js` and `drift.test.js`, `e2e/drive.sh` and `drive.test.js`, `mods/spaces-cards/model.test.js`, and the scripts and commands of the docs say `ranch`.
  This Mac moves with `herdr-app do layout.clone '{"name":"cards","as":"ranch"}'`, which carries the saved clicks, `panel` at 646, `panel-body` on `changes` and `usage` at 78, and then `layouts/cards.json` is deleted.
  Before that delete, a scratch `HERDR_APP_HOME` and `HC_SESSION` show what the app shows when the shown layout's file vanishes.
  Another machine that shows `cards` picks "Layout: Ranch" once after a pull, and no code moves it.
  The mod folder `mods/spaces-cards/` keeps its name.
  `docs/card-sidebar-v2/` becomes `docs/ranch/` by `git mv`, the living spec of the layout and its setup, and this work is its first amendment under the new name.
  `docs/card-sidebar/` and `docs/clone-upkeep/` stay as done history, with their links fixed.
  In every spec and plan, a line an agent runs or obeys, a command, a scope or Never rule, a script, takes `ranch`, and a dated line of evidence keeps `cards` verbatim.
  WSL: nothing is adopted from `emoss08/herdr-wsl`.
  The tracked `settings.json` gains `"wsl": "Ubuntu"`, the Windows-only key of herdr-app PR 872, merged 2026-12-01 and in no release yet; the latest tag is v0.1.18.
  macOS ignores it, as `wsl::init` is gated by `cfg!(windows)`, and every 0.1.18 writer of `settings.json`, the settings screen, the welcome screen and the zoom keys, keeps keys it does not know.
  No interim `hc machine add --via`.
  The proof on this Mac: the live app ignores the key, `herdr-app status` shows `errors: []`, and the window is unchanged.
  The proof on Windows, a new terminal opening in Ubuntu, waits for the next herdr-app release, and the owner runs it there with the repo at `%USERPROFILE%\.config`; the plan keeps its box open until then.
  Herdr only: `wezterm/wezterm.lua` is unchanged.
  The README gains a Windows note: the clone at `%USERPROFILE%\.config`, what the `wsl` key does, the IoskeleyMonoTerm Nerd Font to install, and `~/.claude/statusline.sh`, outside this repo, which must exist inside WSL for the usage readout.
  Out of scope until the Windows proof: the space menu's check runs `herdr-app status` by `exec`, which under WSL runs inside the distro and may fail; it is fixed only if the proof shows it broken.
  The plan has two phases, the rename and then WSL, each ending at a checkpoint.
  Three commits: the rename; then the owner's pending edit of `settings.json`, the font IoskeleyMonoTerm Nerd Font, `font_ligatures` true and its numbers written `1` where they were `1.0`, on its own; then the `wsl` key with the README's note.
  Filled in at the spec step, where the grill had left a detail open, and the owner's to change with the amendment's approval.
  The titles become "Spec: Ranch" and "Implementation plan: Ranch" with the move.
  The test of a line: it takes `ranch` when an agent acts on it from now on, a check, a file to work in and what the layout is now among that, and keeps `cards` when it records what was seen or done on a date.
  A link to the old folder is fixed in dated lines too, as one that does not resolve records nothing, and keeps its text there.
  The two done specs each get one dated entry in their decisions log, saying so.
  If the clone writes `layouts/ranch.json` with other bytes than `layouts/cards.json` has, `cloned_from` among them, the file is set to the bytes of `cards.json` before the delete and the clicks are read again; a click lost on the way is set again by its command and recorded.
  The scratch proof reads the window at once and again after a restart of the scratch Herdr with the file still gone, as another machine may pull with the app closed.
  The delete goes ahead when the scratch Herdr keeps running and lets another layout be picked; otherwise the build stops for the owner.
  No file under `layouts/.state/` is removed by hand, as the Never line has it; what the app does with the one of `cards` is recorded.
  The proof on this Mac also runs the zoom keys' writer once, a zoom in and a zoom reset, and the key is still in the file after it; the status before and after is held to the same layout, zoom and font sizes.
- 2026-12-02 (spec, owner's answer): the amendment is approved as written, with everything filled in at the spec step as it was filled in.
  The Windows proof stays as the grill settled it, a new terminal opening in Ubuntu, and does not look at the usage readout (open question 5).
- 2026-12-02 (owner's ruling, outside the pipeline, the agents rows): a row of the agents list repeats nothing its space's card shows.
  The owner asked for it as a direct fix, with no grill, spec or plan step, so it has no task in the plan.
  The context percentage and the time in the state are gone from the row: the card has both.
  In their place the row shows what its agent runs on, the model and the effort, as `Fable 5.2 high`, from the context feed; the status mark stays, and under the pointer the pin takes the label's place.
  `~/.claude/statusline.sh` gains one line for it, `effort` in the context feed, null when the session names none; `context.js`, still one file in two copies, gains `parseModel`, which reads the two names of a fresh feed and does not ask for the percentage.
  A feed written before that line names no effort, and its row shows the model alone until the session's status line runs again.
  The row reads its title alone, without its space's name before it, so a row and its card are matched by their titles.
  A row with no title of its own, in the priority sort or pinned, reads as its space's card does: `spaces-cards` shares each card's title as the shared state `space.titles`, and the row falls back to its space's name when none is shared.
  Grouped by space, a row is as it was, under its space's header.
  Shown on this Mac the same day: the unit test loop's five folders pass, both mods pass `herdr-app check`, `herdr-app status` lists no error, and a shot shows the three rows as `Poteto-mode sp...`, `Bitwarden and a...` and `Main`, each with its model and effort and its mark.
  Not shown: the pin under the pointer, as a pointer run would have moved the owner's cursor while the owner worked.
- 2026-12-02 (plan, owner's answer): the plan's amendment is approved, with its twelve points each as proposed.
  The rename is Phase E, Tasks 26 to 32 with Checkpoint E, and WSL is Phase F, Tasks 33 and 34 with Checkpoint F, whose box for the Windows proof stays open.
  The owner's edit of `settings.json` was committed and pushed the same day as `7226eb4`, alone, before the plan step and before the rename.
  So success criterion 37 is read this way: the three commits stand in the order the owner's edit, the rename, the `wsl` key with the README's note, and "not pushed" holds for the two the plan makes.
  Criterion 32's "the commit after it" is the next commit that changes `settings.json`.
  The sweep is one wave in four tasks and one commit, and the unit test loop is red in `upstream` from the delete of `layouts/cards.json` until `drift.js` and the fixture of `drift.test.js` both name `layouts/ranch.json`.
  The scratch Herdr's folder is under `/tmp`, as a socket's path holds 104 bytes on macOS and `$TMPDIR` takes 49 of them; it drops `HC_TERMINAL_ID`, `HC_TERMINAL_SOCKET` and `HC_SCOPE`, which a Herdr terminal hands down of the live core.
  It starts nothing unless its environment finds no running Herdr and no core but one of its own, and it stops nothing but a core that differs from the live one by its id and by its pid.
  Its proof saves one click on each scratch layout, and shows a second one picked away from at once, with no restart between.
  Checkpoints E and F run no pointer, key or restart check, and Checkpoint E runs one readout capture with the swept lines.
  The `wsl` key is the file's last, added by a scratch file copied over once.
  A fresh review of the amended plan the same day found ten things, none critical, and each is fixed in the plan.
  Two of the twelve points moved by it: the scratch run takes about a minute and a half where the owner was to be told a minute, and its proof also holds the scratch Herdr to run and to answer for ten seconds after the first removal and after the last pick.
  The scratch Herdr now also holds a core to be its own only when a `core.json` below its folder has that core's id, and writes down the pid of its Herdr and of its core with the time each started, so a removal ends them when neither answers.
  It keeps the links of an install out of `~/.local/bin` by `HC_INSTALL_DIR`, reads the links of the live install before and after, and lists what runs by the name of a process and not by the text of a command line.
  The sort of the documents' lines leaves a line that must say `cards` to do its work or to tell the move, the checks that look for the old name among them, as criterion 29 has it.
  What a checkpoint's commit is held to is read on what is staged, as the commit carries its own ticks, and again on the commit at the ship's stop.
- 2026-12-02 (build, Task 26, open question 4): the scratch Herdr was run once, the plan's block fed to `/bin/bash` on its standard input, and it ended with 0.
  The gate line read as met, and it printed no `FAIL`, `LEFT` or `CHANGED` line: its folder under `/tmp` is gone, no process runs as `herdr-app`, and the live core, lists, versions and links are as before.
  Its first start, on a home it had never seen, showed `main` with no spaces under the welcome dialog, which stayed open through five `overlay.close` and came up again after the restart.
  Its window grew from 1904 to 2156 px tall between the first read and the next.
  It installed no core: the scratch core ran from the live install's binary under the session `scratch`, with its id in a `core.json` below the scratch folder, as the block expects, and `bin/`, `config/`, `data/` and `cache/` stayed empty.
  It fetched two images of its update notes into its own `update-notes-media/`.
  Another machine meets none of that: its home is not new, and the welcome is behind it.
  With the shown layout's file removed, the window at once and ten seconds on was the same shot, pixel for pixel, as before the removal.
  `herdr-app status` still listed `vanishing`, with no error, `shared.json` still recorded it, and no toast and no `*.error` file came.
  After a restart with the file still gone, it showed `main`, with no error and no toast, and `shared.json` recorded `main`.
  The scratch layout's state file under `layouts/.state/` stayed, before the restart and after it: the app did not drop it.
  Another layout could be picked: `terminals` after the restart, and `main` at once from a second scratch layout whose file had just gone.
  The scratch Herdr ran and answered for ten seconds after the first removal and after the last pick.
  Its log held nothing on the missing file, only warnings of timers stranded by a reload.
  So the delete of `layouts/cards.json` goes ahead, and the reads stay in `$TMPDIR/ranch-proof.1GpZre` until Checkpoint E's ship.
- 2026-12-02 (build, Task 27): this Mac moved to `ranch` by `herdr-app do layout.clone '{"name":"cards","as":"ranch"}'`, which switched the window to `ranch`.
  The clone wrote other bytes than `cards.json` on one line alone: `cloned_from` named `cards` where `cards.json` names `main`, both at 0.1.18.
  So `layouts/ranch.json` was set to the bytes of `cards.json` by one `cp`, whole, and `cmp` then printed nothing; the `cksum` of `cards.json` stayed `2213421775 4327`.
  `layouts/.state/ranch.json` held the three clicks before the `cp` and after it: `panel` at 646, `panel-body` on `changes` and `usage` at 78, so no click was set again.
  Its copy of the layout reads `cloned_from` main after the `cp`, as the app took the new file.
  `herdr-app status` lists `ranch` and no error, no `*.error` file exists, and the shots before and after show the same window: the cards, the panel closed in both, and the readout as tall as its two rows.
- 2026-12-02 (build, Task 28): with `herdr-app status` and `shared.json` both on `ranch`, `layouts/cards.json` was deleted by `rm`.
  The window did not change: `herdr-app status` lists `ranch` and no error, no `*.error` file exists, and a shot shows the window as before.
  The app left `layouts/.state/cards.json` where it was, as the scratch proof's state file stayed, and no file there was removed by hand.
  The line for the untracked files named none: `shared.json` had read `ranch` since the clone switched the window.
  The unit test loop passed in its first three folders and stopped at `upstream`, five tests failing by the missing `layouts/cards.json` alone, and `node --test herdr-app/e2e/` passed its 96.
- 2026-12-02 (test, Checkpoint E): the unit loop passed in its five folders, 242, 33, 116, 179 and 96 tests, none skipped; `herdr-app check` passed the three mods, with the warnings of stranded timers the clone upkeep spec names, `shellcheck` had no finding on `drive.sh`, `herdr-app status` listed `ranch` and no error, and no `*.error` file was there.
  The first grep and the link check printed nothing, and the shot, read at full size, showed the window as Task 27's did.
  `layouts/.state/ranch.json` held the three clicks: `panel` at 646, `panel-body` on `changes` and `usage` at 78.
  One readout capture was staged, shot, settled and removed: with an empty feed the readout had no height, the app wrote no state file of the capture, and after it `ranch` was shown and `layouts/` and `layouts/.state/` named no capture.
  The second grep was read line by line over the six documents by two fresh readers: the four done documents had no line to change, and here success criteria 9 and 21 and the clone upkeep line of Changes still checked `layouts/cards.json`, a file now gone.
  At the owner's word those three take `ranch`, and the readers' other calls, a shot's file name in the card sidebar spec's Commands, its success criterion 1 under a dated heading and assumption 8.1 here, are left as written.
- 2026-12-02 (grill, the capital): at Checkpoint E's test step Settings > Look showed the layout as `ranch` where the shipped ones show "Herdr", "Terminals" and "Herdr 98", and a layout file has no field for a name of its own, so the owner asked for `Ranch`, folded into Checkpoint E before its review.
  Grilled 2026-12-02, and the owner confirmed the shared understanding the same day; the spec step writes down what was settled and reopens none of it.
  The layout is `Ranch` wherever a line names it: `layouts/Ranch.json`, every command and check, the stubbed status of the two tests, `drift.js` and its fixture's key, `.gitignore`, the README, and "the Ranch spec" in prose that is not dated; `docs/ranch/` and its links stay lower case.
  This Mac's disk is APFS, which ignores case in file names, so a scratch Herdr shows first what the app does with a clone that differs by case alone, and that run picks the move: one `layout.clone` of `ranch` as `Ranch`, or a clone to a scratch `ranch-move`, the delete of `ranch.json`, a clone of `ranch-move` as `Ranch` and the delete of `ranch-move.json`.
  Either way the file is then set to the bytes of `cards.json` as at Task 27, with no `mv` of the file and no file under `layouts/.state/` touched by hand; if neither way gives a layout Settings names "Ranch", the build stops for the owner and nothing on this Mac moves.
  A dated line keeps `ranch` as written, as dated lines kept `cards`, and a third grep, `-w ranch`, joins the spec's Commands, each line it finds sorted by the same four kinds.
  The work is Tasks 35 to 38 in Phase E, after Task 32 and before Checkpoint E, as Phase F holds 33 and 34: the proof, this Mac's move, the sweep outside the documents, and the documents' lines; Checkpoint E's test boxes are unticked and its test runs again.
  A new success criterion holds the Settings tile and `herdr-app status` to `Ranch`, by `app.settings` and a shot, criterion 26 becomes `layouts/{cards.json => Ranch.json}` with no line changed, and the sentences that say the owner picks "Layout: Ranch" are fixed to what the shot shows.
  The tile's missing preview picture stays out of Checkpoint E, as a `preview` field changes the file's bytes, and is an open question for an amendment after Phase F.
  The commit reads `refactor(herdr-app): rename the cards layout to Ranch`.
  Filled in at the spec step, where the grill had left a detail open, and the owner's to change with the amendment's approval.
  The third grep runs over the whole repo, `git grep -n -I -w ranch -- .`, as lines outside the docs name the layout too, and on this Mac neither a file read, git's ignore rules nor a test tells `ranch` from `Ranch` in a path (assumption 15).
  The scratch proof of case tries the one clone first, and the way through `ranch-move` only when the one clone gives no tile Settings names "Ranch"; what it showed and the way it picked go in this log before this Mac moves, and criterion 28 holds that record beside the first proof's.
  The new criterion is 38, as the criteria keep their numbers; its shot shows the tile checked as the shown layout, beside the shipped three and no other, so no `ranch-move` is left.
  The commit message stands in criterion 37, where the commits are named.
  The two done specs each get one more dated entry, as their lines an agent acts on take `Ranch` while their entries of 2026-12-02 keep `ranch`.
  The "Layout: Ranch" sentences say the owner picks the "Ranch" tile in Settings > Look.
  The Commands hold both ways of the move and the reads after it: the `cksum` of `cards.json`, `2213421775 4327`, the list of `layouts/`, the clicks, the status, and Settings opened, shot and closed.
  Assumption 15 records the APFS disk and git's `core.ignorecase`, and assumption 16 how Settings names a layout, read from `frame/settings/main.js`.
- 2026-12-02 (spec, owner's answer, the capital): the capital's amendment is approved as written, with everything filled in at the spec step as it was filled in.
- 2026-12-03 (plan, owner's answer, the capital): the plan's amendment for the capital is approved, with the owner's answers to its two points.
  Tasks 35 to 38 sit in Phase E, after Task 32 and before Checkpoint E: the scratch proof of case that picks the move, this Mac's move to `Ranch`, the sweep outside the documents, and the documents' lines by the third grep, with the two done specs' new entries.
  Checkpoint E's test boxes are unticked, so its test runs again after Task 38; success criteria 26 to 31 and 38 are checked off there, 26 as `layouts/{cards.json => Ranch.json}`, and its commit reads `refactor(herdr-app): rename the cards layout to Ranch`.
  The click on the sidebar decides no way, as a way works when it gives a layout Settings names "Ranch": each read of the proof says where the click stands and what `layouts/.state/` lists, and a lost click is set again by its command at the move and recorded.
  No test holds the case of the file's name, as on this Mac no file read, ignore rule or test tells one case of a path from the other (assumption 15): the third grep is the check, and the sweep outside the documents has no red between its two edits.
  A fresh review of the amended plan the same day found four required things, three optional and three nits, and each is fixed in the plan.
  By it the scratch Herdr is held to run and to answer for ten seconds after each look at Settings, and the way through a scratch layout sets that layout's click to 320 px before its clone, so 320 says the clone carried the click and 300 that the file of clicks the deleted layout left behind answered for the new name.
  The move on this Mac stops for the owner before each `rm` whose clone, listing or status departs from what the proof saw, as an `rm` of the old file on this disk takes the new one with it.
  The block was tried again on stubs as it now stands: 36 cases pass in bash and in zsh, 3 of them fed on standard input as well, and each of 30 breaks is caught.
- 2026-12-03 (build, Task 35, assumption 15): the scratch Herdr was run twice, the plan's block fed to `/bin/bash` on its standard input with `WAY` set for the call, each time a fresh scratch Herdr whose home had the welcome on record.
  Neither run printed a `FAIL`, `LEFT` or `CHANGED` line: each folder under `/tmp` is gone, no process runs as `herdr-app`, and the live core, lists, versions and links are as before.
  With `WAY=1` the run ended with 1, the gate not met.
  The one clone of `ranch` as `Ranch` was refused: `herdr-app do` answered `{"error": "cannot clone layout: File exists (os error 17)"}`, and the app's log held the same line as a warning.
  Nothing moved, at once and after a restart: `layouts/` listed `ranch.json` beside the shipped three, `layouts/.state/` listed `ranch.json`, the status and `shared.json` named `ranch` with no error, and the click on the sidebar stood at 300 px.
  The file read by the name `Ranch.json` was `ranch.json` as it was made, `cloned_from` main 0.1.18, as this disk finds a file by either case.
  Both shots of Settings > Look named the tile "ranch", in lower case, with its check, beside "Herdr", "Terminals" and "Herdr 98".
  With `WAY=2` the run ended with 0, the gate met.
  The clone of `ranch` as `ranch-move` answered `{"ok":true}` and switched the window: the status and `shared.json` named `ranch-move` with no error, and `layouts/` and `layouts/.state/` each listed `ranch-move.json` and `ranch.json`.
  After the delete of `ranch.json`, `layouts/` listed `ranch-move.json` beside the shipped three, and `layouts/.state/` still listed `ranch.json`: the app kept the file of clicks of the deleted layout, as it kept that of `cards`.
  The clone of `ranch-move` as `Ranch` answered `{"ok":true}` and switched the window: the status and `shared.json` named `Ranch` with no error, and `layouts/` listed `Ranch.json`, in that case, beside `ranch-move.json`.
  After the delete of `ranch-move.json`, and again after a restart, `layouts/` listed `Ranch.json` beside the shipped three and no other, the status and `shared.json` named `Ranch` with no error, and the file was whole, its `cloned_from` naming `ranch-move` at 0.1.18.
  `layouts/.state/` listed `ranch-move.json` and `ranch.json` and no `Ranch.json`, both times: the app wrote the clicks of `Ranch` into the file `ranch` left, which keeps its lower-case name, as this disk keeps the case a file was made with.
  That file read 320 px, the click set on `ranch-move` before its clone, and its copy of the layout names `ranch-move` as `cloned_from`, so the clone carried the click; the app kept the file of clicks of `ranch-move` after its delete too.
  Both shots of Settings > Look named the tile "Ranch", with its check, beside "Herdr", "Terminals" and "Herdr 98" and no other, after the move and after the restart.
  In all four looks Settings was the overlay `frame-settings`, and `overlay.close` with no id closed it, the status then listing no overlay; the scratch Herdr ran and answered ten seconds after each.
  The window shots changed by the click alone: the shots before and after the refused clone, the clone as `ranch-move` and each delete are the same pixels, and the sidebar stands wider from the click at 320 px on.
  Until each restart a toast "Updated to 0.1.18" stood over the right end of the status bar, as the first start of a home with no `update-notes.json`, which records the last version run; this Mac's home has that file.
  The app's log held nothing else but warnings of timers stranded by a reload.
  So this Mac takes the second way, through `ranch-move`, and the reads stay in `$TMPDIR/ranch-proof.boFemH` and `$TMPDIR/ranch-proof.AsCnt0` until Checkpoint E's ship.
- 2026-12-03 (build, Task 36): this Mac moved to `Ranch` by the second way, through `ranch-move`, as the proof picked.
  Before it `herdr-app status` listed `ranch` and no error, `layouts/` listed `ranch.json` beside `main.json`, `terminals.json`, `win98.json` and `win98.svg`, `layouts/.state/` listed `cards.json`, `main.json`, `ranch.json` and `win98.json`, and the three clicks stood: `panel` at 646, `panel-body` on `changes` and `usage` at 78.
  `layouts/cards.json` as `git show HEAD` has it and `layouts/ranch.json` had the same `cksum`, `2213421775 4327`.
  No step departed from what the proof saw of that way, so each `rm` went ahead.
  The clone of `ranch` as `ranch-move` answered `{"ok":true}` and switched the window: the status and `shared.json` named `ranch-move` with no error, and `layouts/` and `layouts/.state/` each listed `ranch-move.json` beside `ranch.json`.
  After `rm herdr-app/layouts/ranch.json` the status still named `ranch-move`, and `layouts/.state/` still listed `ranch.json`.
  The clone of `ranch-move` as `Ranch` answered `{"ok":true}` and switched the window: the status and `shared.json` named `Ranch` with no error, and `layouts/` listed `Ranch.json`, in that case, beside `ranch-move.json`.
  After `rm herdr-app/layouts/ranch-move.json`, `layouts/` listed `Ranch.json` beside `main.json`, `terminals.json`, `win98.json` and `win98.svg`, and nothing else.
  The move wrote other bytes on one line alone: `cloned_from` named `ranch-move` where `cards.json` names `main`, and the `cksum` read `3711863981 4333`.
  So `Ranch.json` was set to the bytes of `cards.json` by one `cp`, whole, from a scratch file of `git show HEAD:herdr-app/layouts/cards.json`: `cmp` then printed nothing, the `cksum` read `2213421775 4327`, and the file kept its name in that case.
  The three clicks stood before the `cp` and after it, read by the name `layouts/.state/Ranch.json`, so no click was set again.
  `layouts/.state/` lists `cards.json`, `main.json`, `ranch-move.json`, `ranch.json` and `win98.json`, and no `Ranch.json`: as in the proof, the file of clicks of `Ranch` is the one `ranch` left, under its lower-case name, and its copy of the layout took `cloned_from` main from the new file.
  The app kept the file of clicks of `ranch-move` too, with the three clicks and a copy of the layout naming `ranch` as `cloned_from`; no file there was touched by hand.
  The line for the untracked files named `herdr-app/layouts/.state/ranch-move.json` alone, by that `cloned_from`, and it is left to the app.
  Settings > Look named the tile "Ranch", with its check, beside "Herdr", "Terminals" and "Herdr 98" and no other, and `overlay.close` with no id closed it, the overlay `frame-settings`.
  `herdr-app status` lists `Ranch` and no error, no `*.error` file exists, and the shots before and after show the same window: the cards, the panel closed in both, and the readout as tall as its two rows.
  Later the same day, after the move, the app restarted into Herdr 0.1.19 and wrote that version's shipped layouts, `main.json` among them.
  It came back on `Ranch`, with the three clicks, the file's `cksum` as it was and no error, and a shot shows the window as before but for the times of the idle cards, blank until something changes after an app start.
  The unit test loop then passed in its five folders, 242, 33, 116, 178 and 96 tests, with one skip in `upstream`, "shipped main is the version taken", as the shipped `main` of 0.1.19 is not the snapshot of 0.1.18: the skip names the uptake of the clone upkeep spec, which is the owner's to start.
- 2026-12-03 (test, Checkpoint E, after the capital): the unit loop passed in its five folders, 242, 33, 116, 178 and 96 tests, with the one skip in `upstream`, "shipped main is the version taken", as it stood after Task 36; `herdr-app check` passed the three mods, with the warnings of stranded timers the clone upkeep spec names, `shellcheck` had no finding on `drive.sh`, `herdr-app status` listed `Ranch` and no error, and no `*.error` file was there.
  The first grep and the link check printed nothing, the link check over 33 relative links in the 9 tracked Markdown files, and the shot, read at full size, showed the window as Task 36's did, with a toast of Herdr's own, "Herdr 0.1.20 is ready", over the right end of the status bar.
  `layouts/` listed `Ranch.json`, in that case, beside `main.json`, `terminals.json`, `win98.json` and `win98.svg`, `layouts/.state/Ranch.json` held the three clicks, and the file's `cksum` read `2213421775 4327`, its `cloned_from` main 0.1.18.
  Settings > Look, opened by `app.settings` as the overlay `frame-settings` and closed by `overlay.close` with no id, showed the layout in a card of its own, "Ranch" with the mark "In use", above "Other layouts 3": "Herdr", "Terminals" and "Herdr 98", and no other.
  Herdr 0.1.19 draws the shown layout so, where 0.1.18 drew a tile with a check, and at the owner's word "In use" is read as the check of criterion 38, which stays as written.
  One readout capture was staged, shot, settled and removed: with an empty feed the readout had no height, the app wrote no state file of the capture, and after it `Ranch` was shown and `layouts/` and `layouts/.state/` named no capture.
  `herdr-app ls`, `hc ls` and `git worktree list` were as before, and the line for the untracked files named `herdr-app/layouts/.state/ranch-move.json` alone, as after Task 36.
  The second grep, 419 lines, and the third, 244, were read line by line by three fresh readers, one for this spec, one for the plan, and one for the four done documents and the rest of the repo.
  The third grep's lines of this spec sort as Task 38 sorted them, and its three lines outside the documents name `docs/ranch/` alone.
  The readers found five undated lines that still name the layout or this spec by an old name: in the plan, the Risks row on a bad save of the layout's file, the comment on the scratch Herdr's `shows` and the comment on the proof of the vanished file; in the two done specs, the links of the card sidebar spec's out of scope line and of the clone upkeep spec's check of the space menu, which called this spec the card sidebar v2 spec.
  At the owner's word, each as recommended, the Risks row and the `shows` comment take `Ranch`, the two links call this spec the Ranch spec, as the clone upkeep spec's link on the `usage` block does, and the comment on the proof keeps `cards`, as it tells what Task 26 ran before `layouts/cards.json` was deleted.
  The readers' other calls are left: in the plan, the line on what Phase D works in, a label of the dependency graph and Task 31's title, and the lines the owner left on 2026-12-02.
  Herdr 0.1.19 also names a layout in Settings by a root `title` when one is set (`frame/settings/main.js`), and its notes name the WSL setting of herdr-app PR 872: at the owner's word assumptions 16 and 13 stay as written in this checkpoint, and Herdr 0.1.20 waits to be installed at the next restart.
- 2026-12-03 (review, Checkpoint E): a fresh reviewer read the checkpoint's diff on five axes: no critical and no required finding, one optional and two nits.
  The documents' diff, read for a dated line that changed by more than a link's path: in the four done documents five dated lines changed, each its link's path alone; in this spec four lines that carry the date of an amendment changed in wording, the tree's line, the Behavior line on the layout, the heading of the changes to the card sidebar documents and open question 4, each by an amendment approved on its day, and no line of the status block or this log changed; in the plan the status block was only added to.
  The unit loop passed in its five folders, 242, 33, 116, 178 and 96 tests, with the one skip in `upstream`, and `shellcheck` had no finding on `drive.sh`.
  In a scratch copy, `CLONE_OF.main` set back to `layouts/cards.json` failed 8 tests, and set to `layouts/ranch.json` or `layouts/RANCH.json` failed none, as on this Mac no file read tells one case of a path from the other (assumption 15).
  Optional: no test holds the case of the file's name, and the third grep finds `ranch` alone, not `RANCH`.
  Nit: the two done specs' entries say "from the capital of 2026-12-02", a hard read for a reader of a done spec.
  Nit: Commands reads the clicks from `layouts/.state/Ranch.json`, which on this Mac is the file `ranch.json` (Behavior, Ranch); its comment says so now.
  The simplification pass found nothing to simplify: the code's changes are names alone.
- 2026-12-03 (review, Checkpoint E, owner's answer): the review step is approved, each as recommended: the four lines of this spec stay as written, no test holds the case of the file's name, as ruled at the plan step, and the two done specs' entries keep Task 38's words.
- 2026-12-03 (ship, Checkpoint E): three fresh reviewers (code, security, tests) read the checkpoint's diff with the untracked `layouts/Ranch.json`, and found nothing critical, high or required.
  The unit loop passed in its five folders, 242, 33, 116, 178 and 96 tests, with the one skip in `upstream`.
  The three mods passed `herdr-app check`, `shellcheck` had no finding on `drive.sh`, `herdr-app status` listed `Ranch` and no error, and no `*.error` file was there.
  The first grep and the link check printed nothing, and the line for the untracked files named `herdr-app/layouts/.state/ranch-move.json` alone, as after Task 36.
  `cmp` of `layouts/Ranch.json` with `git show HEAD:herdr-app/layouts/cards.json` printed nothing, and its `cloned_from` reads main 0.1.18.
  The lower findings, each left unless the owner asks:
  Optional (tests): no test holds the case of the file's name on disk, where the third grep reads contents alone; a read of `layouts/` that looks for `Ranch.json` by that name would go red on a file named `ranch.json` here, but no such test was ruled at the plan step and again at the review.
  Optional (code): the skip in `upstream` stays open until the owner starts the uptake.
  Info (code, security): with `core.ignorecase` on, `.gitignore`'s `!herdr-app/layouts/Ranch.json` lets a `ranch.json` through on this Mac too, where a stray one shows as untracked (assumption 15).
  Info (security): the capital's lines in Commands hold `rm herdr-app/layouts/ranch.json`, which run again on this disk would delete `Ranch.json`; they are the move's, done once.
  Nit (code): the card sidebar spec's status line still calls this spec the card sidebar v2 spec, where its other undated links say the Ranch spec.
  Nit (code): the card sidebar spec's shot is still `herdr-cards.png`, a scratch name left at the owner's word.
  Nit (code): the two done specs' entries are dated 2026-12-03 where Changes says from 2026-12-02; they say "from the capital of 2026-12-02", so they agree.
  Before the commit, each looked at first, Phase E's scratch was removed from `$TMPDIR`: the scratch proofs' folders, the shots, keeps and worklists of Tasks 27 to 38 and of the test, and the trials' folders, `ranch-stub-trial`, `ranch-case-trial` and `ranch-capture-trial` among them.
  The app's sound files stay, as do `herdrwsl-clone.qtXsr7GCkM` and `herdrwsl-work.R9DrqniXea`, for Checkpoint F.
  `/tmp` holds no `ranch-scratch` folder, no process runs as `herdr-app`, and `herdr-app ls`, `hc ls` and `git worktree list` show the live spaces and terminals alone.
  `git diff --cached -M --stat`, read on what was staged, showed `herdr-app/layouts/{cards.json => Ranch.json}` with no line changed.
- 2026-12-03 (ship, Checkpoint E, owner's answer): the ship is approved, and its lower findings are closed as recommended: each stays logged above and left, with no new task.
- 2026-12-03 (build, Task 33, assumption 13): before the edit `herdr-app status` listed zoom 1, font sizes 14 and 13, layout `Ranch`, no overlay and no error, `find` found no `*.error` file, `hc machine ls` listed no machine, and the shot was `${TMPDIR:?}/herdr-wsl-before.png`.
  Herdr had updated itself to 0.1.20, and herdr-app PR 872 is in v0.1.19 and v0.1.20, where `settings.json`'s `wsl` is a string naming the distro, as the key here is (`src/settings.rs` at v0.1.20).
  `jq '. + {wsl: "Ubuntu"}'` wrote a scratch file whose last key is `wsl` and whose diff with the file is that line and the comma before it, and it was copied over `herdr-app/settings.json` once.
  After it the status read the same bytes as before, no `settings.error` or other `*.error` file was there, and the second shot, `${TMPDIR:?}/herdr-wsl-after.png`, read at full size beside the first, showed the same window at 3436 by 2156, with the terminal's text, the cards' ages and the readout's percent alone moved.
  `app.zoom_in` wrote `zoom` as `1.100000023841858` and `app.zoom_reset` wrote `1.0`, with `wsl` read as `Ubuntu` after each.
  But `git diff` then held the whole file written again: `worktrees` first, then the keys the app knows in its own order, `wsl` after `sounds`, every `1` written `1.0`, and `"terminal_rtl": false` added, so the build stopped for the owner.
  The cause, read at v0.1.20: the zoom keys' writer, `person_text` in `src/settings.rs`, takes out every key the app knows and puts them back from the settings it holds, and keeps the keys it does not know, `worktrees` among them, where they stand.
  The file was put back to the scratch file's bytes, and the writer's version kept in `$TMPDIR` for the owner.
- 2026-12-03 (build, Task 33, owner's answer): the key is committed alone, as the plan has it, once a zoom round trip on the committed file, with no `wsl` key, shows the writer does the same; and the README names v0.1.19.
  The proof: the committed file copied over `settings.json`, the status read two seconds later in a call of its own, and the zoom keys pressed five seconds after the copy, `app.zoom_in` and then `app.zoom_reset`, as before.
  The writer left a file with no `wsl` key that is the writer's version with the key less its `wsl` line, byte for byte: the rewrite is the 0.1.20 writer's on a file of this form, and the key adds its one line.
  A first try, with the zoom keys pressed in the same call as the copy, wrote `"wsl": "Ubuntu"` back, as the app writes the settings it holds and had not yet read the file again (`write_person` and `read_config` in `src/window.rs`); it is not counted.
  The file was then put back to the scratch file's bytes, and the status listed zoom 1, `Ranch` and no error, with no `*.error` file.
  The rewrite is left: with 0.1.20 a zoom on this Mac leaves `settings.json` changed whether or not it holds the key, and the file the plan commits is the owner's form with the key.
  The README's second point, Behavior's Windows section, the Objective's line on Windows and assumption 13 name v0.1.19 as the first release that reads the key, and the Windows proof waits for the owner alone; dated lines stay as written.
- 2026-12-03 (build, Tasks 33 and 34, owner's answer): the build is approved, with the four things put to the owner as built: v0.1.19 named in the undated lines that waited for a release, in the plan too, the README's second point saying "of `settings.json`", Behavior's line on the zoom keys' writer, and the scratch in `$TMPDIR`, the upstream clone `herdr-src.R18tVK` among it, left for Checkpoint F.
- 2026-12-03 (test, Checkpoint F): the unit loop passed in its five folders, 242, 33, 116, 178 and 96 tests, with the one skip in `upstream`, "shipped main is the version taken", as it stood after Task 36; `herdr-app check` passed the three mods, with the warnings of stranded timers the clone upkeep spec names, `shellcheck` had no finding on `drive.sh`, `herdr-app status` listed `Ranch`, zoom 1, font sizes 14 and 13, no overlay and no error, and no `*.error` file was there.
  The shot, 3436 by 2156, read at full size in tiles, showed the sidebar, the agents rows and the readout as Task 33's did, with a toast of Herdr's own, "Updated to 0.1.20", over the right end of the status bar; no pointer was sent to close it.
  `settings.json` read the same `cksum`, `2550489396 317`, before and after the shot, and no zoom key was pressed, as the 0.1.20 writer writes the file again.
  The first grep and the link check printed nothing, the link check in bash and in zsh over 33 relative links in the 9 tracked Markdown files.
  The second grep held 425 lines to the 424 at `HEAD`, and its one new line, in the build's entry on Task 33, names the cards' ages, not the layout; the third held 257 lines, the same as at `HEAD`.
  `jq -r .wsl herdr-app/settings.json` printed `Ubuntu`, `git diff herdr-app/settings.json` held the `wsl` line and the comma before it alone, and `git diff README.md` the five lines of the Windows note alone.
  `git show --stat 7226eb4` named `herdr-app/settings.json` alone, and `git log --oneline 7226eb4..HEAD -- herdr-app/settings.json` listed nothing.
  `git diff 7226eb4~1 -- wezterm/` and `git grep -n -i herdr-wsl -- . ':!herdr-app/docs'` printed nothing, `hc machine ls` listed no machine, and `git log origin/main..main --oneline` listed Checkpoint E's commit alone.
- 2026-12-03 (test, Checkpoint F, owner's answer): the test step is approved.
- 2026-12-03 (review, Checkpoint F): a fresh reviewer read the checkpoint's diff on five axes, with no zoom key pressed: no critical and no required finding, three optional, four nits and some FYIs.
  It found `settings.json` valid, with `wsl` last and the diff the key and the comma alone, the same bytes as the scratch file, and `cksum` `2550489396 317`; and the writer's form with the key, less its `wsl` line, the same bytes as the writer's form without it.
  In the upstream clone `herdr-src.R18tVK`, `CHANGELOG.md`'s `[0.1.19]` entry names the WSL setting with `(#872)`: that is where v0.1.19 shows as the first release that reads the key.
  The README's four points match this spec's, no added line holds an em dash or two sentences, no removed line starts with a date, and every relative link resolves.
  Optional, fixed: Behavior's line on the 0.1.20 writer read as a garbled list, and is now two sentences that say the working copy holds the writer's form after a zoom on this Mac.
  Optional, fixed: three undated lines still said "the first release that reads" the key, the Tech stack's, the Testing strategy's Windows row and success criterion 35, and name v0.1.19 now, as the Objective's line does.
  Optional, answered: the README's clone point could say "too", as the clone at `~/.config` inside WSL is the Setup section's; left, as it sits under the `herdr-app/` line and changing it changes the spec's four points.
  Nits, answered: the status lines and the Task 33 entry that chain clauses with semicolons, "on Windows alone", and the 2026-12-03 amendment line with no approval clause are dated and stay as written, the last as the 2026-11-30 amendment line has none.
  FYI, fixed: at v0.1.20 Herdr's setup screen, when it asks for herdr-core in the distro, takes the `wsl` key out of the file at "Continue without WSL" (`clear_wsl`) and adds a `core` path at "Choose herdr-core" (`remember_core`); Behavior's Windows section and the proof's box now read `git status` after the proof.
  FYI, answered: the status line of 2026-12-02 on the next herdr-app release, the plan's status line on the proof and the out of scope line on an interim `--via` are dated or still true, and stay.
  The simplification pass found nothing more to take out: the diff holds no code, the key is one line and the note five; the clause "the first release that reads it" after each v0.1.19 stays, as the build approved it.
- 2026-12-04 (review, Checkpoint F, owner's answer): the review step is approved, each as recommended: the fixes stand, the `git status` line after the proof among them, and the answered findings stay as written.
- 2026-12-04 (ship, Checkpoint F): three fresh reviewers (code, security, tests) read the checkpoint's diff, with no zoom key pressed, and found nothing critical, high or required.
  The unit loop passed in its five folders, 242, 33, 116, 178 and 96 tests, with the one skip in `upstream`.
  The three mods passed `herdr-app check`, with the warnings of stranded timers the clone upkeep spec names, `shellcheck` had no finding on `drive.sh`, `herdr-app status` listed `Ranch`, zoom 1, font sizes 14 and 13, no overlay and no error, and no `*.error` file was there.
  The first grep and the link check printed nothing, the link check in bash and in zsh over 33 relative links in the 9 tracked Markdown files.
  `jq -r .wsl herdr-app/settings.json` printed `Ubuntu`, and the file's `cksum` read `2550489396 317`, as at the test step.
  `git show --stat 7226eb4` named `herdr-app/settings.json` alone, `git log --oneline 7226eb4..HEAD -- herdr-app/settings.json` listed nothing, and `git log origin/main..main --oneline` listed Checkpoint E's commit alone.
  `git diff 7226eb4~1 -- wezterm/` and `git grep -n -i herdr-wsl -- . ':!herdr-app/docs'` printed nothing, and `hc machine ls` listed no machine, as before the phase.
  The security reviewer read the distro's path at v0.1.20: it goes to `wsl.exe` as an argument of its own, and no command is built from it as text (`src/wsl.rs`).
  The lower findings, each left unless the owner asks:
  Medium (tests): the Windows proof's box does not check the distro's name.
  Herdr runs `wsl -d Ubuntu`, a Store install can name the distro `Ubuntu-24.04`, and then the setup screen's "Continue without WSL" takes the key out of the file; the box could read `wsl -l -q` before the proof and `git diff -- herdr-app/settings.json` after it.
  Medium (tests), taken at the ship: the staging check is pass or fail, `cksum` of the file before `git add` and `git diff --cached --numstat` after it, not a diff read by eye alone.
  Optional (code): the Commands block's zoom lines carry no comment that Herdr 0.1.20's writer writes `settings.json` again, which Behavior's Windows section says.
  Nit (code): the plan's status line on v0.1.19 is the one with no date, and it starts in lower case.
  FYI (code): on Windows, Settings > Machines and the zoom writer write `settings.json` too, as do `clear_wsl` and `remember_core`, which may write its keys in another order; the `git status` read after the proof covers each.
  Info (security): the README names no source for the IoskeleyMonoTerm Nerd Font.
  Info (security): a `core` path the setup screen writes is the Windows machine's own, and stays out of a commit.
  Low (tests): an empty `wsl` is read as none, so the next write drops the key; and the Herdr home is `%USERPROFILE%\.config\herdr-app` unless `HERDR_APP_HOME` or `XDG_CONFIG_HOME` is set on Windows (`src/mods.rs` at v0.1.20).
- 2026-12-05 (ship, Checkpoint F, before the commit): at the owner's word, each looked at first, `.audit/rename-and-wsl.todo.md` was removed, and `.audit/` with it, as it held nothing else.
  So were `herdrwsl-work.R9DrqniXea`, `herdrwsl-clone.qtXsr7GCkM`, the upstream clone `herdr-src.R18tVK` at v0.1.20, and Task 33's `herdr-wsl-*` shots, status reads and settings scratch, from `$TMPDIR`.
  `cksum` of `settings.json` read `2550489396 317` before `git add`, and on what was staged `git diff --cached --numstat` printed `2` and `1` for the file, the `wsl` line and the comma before it alone.
- 2026-12-05 (ship, Checkpoint F, owner's answer): the ship is approved; the Windows proof's check of the distro's name and a comment on the Commands block's zoom lines are closed as Task 39 of the plan, with its own commit, and the other lower findings stay logged above and left, with no new task.
- 2026-12-07 (build, Task 39, owner's answer): the build is approved as built.
  Behavior's Windows section and the proof's box in the plan read `wsl -l -q` before the proof, with "a line with that name alone" added so that `Ubuntu-24.04` does not pass for `Ubuntu`, and `git diff -- herdr-app/settings.json` after it, printing nothing; the `git status` line stays as written.
  The Commands block's two zoom lines have their comment as two lines above them, not at the end of each, and it holds no `'`.
  The three were counted before the edits, none found, and after them; `git diff` added lines alone, so no dated line changed, the link check printed nothing in bash and in zsh over 33 relative links in the 9 tracked Markdown files, and the first grep printed nothing.
  `git diff -- herdr-app/settings.json` and `git diff -- README.md` printed nothing, `cksum` of `settings.json` read `2550489396 317`, and no zoom key was pressed.
  Success criterion 35 and Task 33's lines are left as they are.
- 2026-12-07 (test, Task 39): the link check printed nothing in bash and in zsh over 33 relative links in the 9 tracked Markdown files, and the first grep printed nothing.
  On a scratch repo the link check named a link with no file, one with no heading and one into the old folder, in both shells.
  The second grep held 426 lines, the same as at `HEAD`; the third held 258 to the 257 at `HEAD`, and its one new line, the Files line of Task 39 in the plan, names the docs folder, not the layout.
  `git diff --numstat` read 12 and 0 for this spec and 24 and 0 for the plan, so no line was removed and no dated line changed, and `git diff --check` had no finding.
  The proof's box reads `wsl -l -q` before the proof and `git diff -- herdr-app/settings.json` after it, with the `git status` line between them as it was; Behavior's Windows section reads the two after its `git status` line, which is as it was.
  The Commands block's two comment lines stand above its zoom lines, and their block parses under `bash -n` and `zsh -n`.
  No comment in a block holds a `'`: 34 comments were read in the 5 blocks of this spec and 101 in the 3 of the plan.
  `git diff -- herdr-app/settings.json` and `git diff -- README.md` printed nothing, `cksum` of `settings.json` read `2550489396 317`, nothing was staged, and no zoom key was pressed, with no pointer check and no restart check.
- 2026-12-07 (test, Task 39, owner's answer): the test step is approved.
- 2026-12-07 (review, Task 39): a fresh reviewer read the task's diff on five axes, additions alone, against a new clone of herdr-app at v0.1.20, with no zoom key pressed: no critical and no required finding, four optional, three nits and some FYIs.
  In the clone the distro's name goes to `wsl.exe -d` as written, trimmed and matched against nothing (`src/wsl.rs`), "Continue without WSL" takes the `wsl` key out (`clear_wsl`), and the zoom writer writes the file in its own order with the key or without it (`person_text`).
  Microsoft's docs say `wsl -l -q` shows the names alone, and its list of distros holds the name `Ubuntu-24.04`; the output is UTF-16LE, so the list is read by eye.
  The proof's box, Behavior's Windows section and Task 39's acceptance agree, the `git status` line is as it was in both, the comment is true and holds no `'`, `git diff` held additions alone, no added line holds an em dash, two sentences or an old name of the layout, and `settings.json` and `README.md` are as committed, `cksum` `2550489396 317`.
  Optional, fixed: Behavior's line said "that screen" of a wrong name's case, but a name that matches no distro brings the screen that cannot reach WSL (Ubuntu), not the one that asks for herdr-core, and the line says so now, with the same button.
  Optional, fixed: the task's description said "when" the screen's button takes the key out, and says "and then" now.
  Optional, fixed: the proof's box gave the button as the reason its diff prints nothing, and ends at "prints nothing" now, the simplification pass's one cut.
  Optional, answered: "The three were counted", in the build's entry, names no three, and stays as written, as the owner named none.
  Nit, fixed: the task's acceptance says "as a line with that name alone" now, as the box and Behavior do.
  Nits, answered: "a Store install" stays, as the ship's finding says it too, and "put the file back" stays with no command named.
  The clone `herdr-src-t39.hjN3Bb` and `t39-added.txt` stay in `$TMPDIR` until the owner's word.
- 2026-12-07 (review, Task 39, owner's answer): the review step is approved with the fixes: the four fixes stand, and the answered findings stay as written.
- 2026-12-07 (ship, Task 39): three fresh reviewers (code, security, tests) read the task's diff, with no zoom key pressed, no pointer check and no restart check, and found nothing critical, high or required.
  `git diff --numstat` read 33 and 0 for this spec and 26 and 0 for the plan before the ticks, and 53 and 0 and 29 and 0 with them and this entry: additions alone, as the two boxes are new with this task.
  The link check printed nothing in bash and in zsh over 33 relative links in the 9 tracked Markdown files, and the first grep printed nothing.
  No added line holds an em dash or two sentences, `git diff -- herdr-app/settings.json` and `git diff -- README.md` printed nothing, and `cksum` of `settings.json` read `2550489396 317`.
  The reviewers read the clone at v0.1.20 again: the distro's name goes to `wsl.exe -d` as an argument of its own, a name that matches no distro brings the screen that cannot reach WSL (Ubuntu), "Continue without WSL" takes the key out, and the zoom writer writes the file again with the key or without it.
  The lower findings, each logged and left unless the owner asks:
  Medium (tests), nit (code): `git diff -- herdr-app/settings.json` prints nothing too from a folder that is not the repo's root, and after a `git add`; the `git status` line beside it shows both.
  Optional (code): on Windows a zoom key or Settings > Machines writes the file again in Herdr's order with `wsl` kept, so a diff after the proof can hold more than a lost key.
  Low (security, tests): the proof names no step for a diff that prints something or for a distro named otherwise, and "put the file back" names no command, as answered at the review.
  Low (tests): `wsl -l -q` shows the name is there, not that the distro starts, and "read by eye" stands in this log alone.
  Low (tests): the proof has no read that the terminal is Ubuntu's, such as `WSL_DISTRO_NAME`, and success criterion 35 stays as written.
  Low (tests): Task 39's Verify line names no check of a `'` in a comment and no parse of the block, both run at the test step.
  Low (tests), FYI (code): Behavior's Windows section calls a button "Choose herdr-core", and v0.1.20's label for it starts "I have it somewhere" (`src/setup.rs`); the line is older than this task.
  Low (tests): `HERDR_APP_HOME` or `XDG_CONFIG_HOME`, set on Windows, has Herdr read another `settings.json`, as the ship of Checkpoint F logged.
  Nit (code): the test step's count of 34 comments is of the spec's two `sh` blocks, and its `js` block holds two more, none with a `'`.
  Nit (code): the task's description says "and then" of the button, which takes the key out only when it is pressed.
  Nit (code): the plan's status line "The ship approved 2026-12-05" names no checkpoint.
  Info (security): this Mac's zsh has no `interactivecomments`, so a comment line pasted at its prompt may be read as a command named `#`; the two new lines hold no shell mark.
  The commit is `docs(herdr-app): check the distro name at the Windows proof, and warn at the zoom lines`, on `main`, not pushed, with this spec and the plan alone, each staged by name, and it carries the plan's two ticks.
  The scratch `herdr-src-t39.hjN3Bb`, `t39-added.txt` and the three `herdr-*-v0.1.20.rs` stay in `$TMPDIR` until the owner's word.
- 2026-12-07 (ship, Task 39, owner's answer): the ship is approved, and the lower findings stay logged above and left, the one medium among them, with no new task.
  At the owner's word `main` was pushed, `f3cb1e9..aea567d`: Checkpoint E's commit `7bb4fca`, Checkpoint F's `2e4d8b2` and Task 39's `aea567d`, and `origin/main` read `aea567d` after it.
  At the owner's word, each looked at first, the scratch was removed from `$TMPDIR`: the clone `herdr-src-t39.hjN3Bb`, at v0.1.20 with no change of its own, `t39-added.txt`, the 57 lines the task's diff added, and `herdr-commands-v0.1.20.rs`, `herdr-main-v0.1.20.rs` and `herdr-settings-v0.1.20.rs`, each the same bytes as the clone's file.
  The ship's own scratch, `t39-ship.g3Ikwu`, was removed at the ship, and the reviewers removed theirs.
- 2026-12-07 (spec, owner's ask): the owner asked for a spec that fully replaces the Files and Changes panels: "I will do the actions of looking at files and changes via nvim and just have keys/buttons that auto take me there so I live in nvim more", with a LazyVim setup to come.
  The owner named two things to read, Herdr's `AGENTS.md` and `ChmaraX/herdr-nvim`'s `herdr-app/` folder, and went straight to the spec, with no grill before it.
- 2026-12-07 (spec): what `herdr-nvim` is, read at its `main`, v1.4.0 of the same day, with nothing installed or run.
  It is a Rust binary with a daemon, a Lua plugin and two Herdr mods, fetched by an installer that patches the shown layout and its pane headers.
  It replaces Files alone, with a tree a Herdr mod draws, not Neovim's explorer; it has no Changes and no diff, which its author keeps in `herdr-gitview`; and a Cmd-click on a path does not reach Neovim in the app.
  Its mechanics are sound and are learned from: one Neovim a tab, a socket to speak to it, a pane hidden by `terminal.park` and shown by `terminal.keep`, and the terminal's title to say what Neovim shows.
- 2026-12-07 (spec, owner's answers): four answers, each asked alone.
  The engine: a thin integration of our own, with no binary of another's, and Neovim's own explorer and diff doing the viewing.
  The place: a pane in the tab, one Neovim a tab, and the right panel out of `Ranch`.
  LazyVim: in this spec, tracked under `nvim/` and proven end to end.
  The documents: this spec and its plan, as an amendment, so the layout has one spec and one plan; the amendment lifts this spec's rules against a key and against a further change of the layout file, for what it names.
- 2026-12-07 (spec): one spec, not a capability map of three specs.
  The three parts, `nvim-config`, `nvim-pane` and `nvim-entry`, stand on each other in one line and are small, the owner chose one document, and the first rounds shipped the same way, as plan phases with checkpoints.
  The table of parts in Behavior is the map, and it is approved with the amendment.
- 2026-12-07 (spec): the buttons stay in the tab bar by a clone of `tabs`, not by a block of their own beside it.
  A block at the bar's right would sit outside the window buttons the bar draws on Windows and Linux, and would not match the bar to the pixel.
  Turning the shipped buttons off through `workspace.panels` would turn them off in every layout.
  The shipped file is 157 lines and the clone changes two buttons in it, so an uptake is a small merge.
- 2026-12-07 (spec): one mod, `tabs-nvim`, holds the buttons, the key commands and the link handler.
  A key's command needs a shown copy of its mod, and the tab bar is always shown; a link handler shares its mod's `localStorage`; and one mod cannot import another's code.
- 2026-12-07 (spec): Neovim runs in the pane's terminal itself, with `--listen`, and not headless behind a daemon with a second Neovim as its screen.
  `herdr-nvim` needs the headless one for its tree, which is drawn with no pane open; this work draws nothing, so the simpler way does.
- 2026-12-07 (spec): the title is how a Neovim says its view, as a title is the one thing a program sets that `panes()` gives live.
  The first word is one of three the config writes, `Files`, `Changes` or `nvim`, so no file's name can be read as a view.
  Assumption 22 names the other way, asking at each press and change of focus, if the title does not come through.
- 2026-12-07 (spec): a press hides only from a Neovim that is shown on that view with the keyboard; from anywhere else it leads there.
  The shipped buttons toggle their panel, and a pane one types in must also be reached from the agent's pane without a second press.
- 2026-12-07 (spec): the keys proposed are `cmd-e` for Files and `cmd-g` for Changes, the explorer and git, both free in `keys.json` and neither a key a terminal program leans on (open question 12).
- 2026-12-07 (spec): the first draft restored the config from the commit before `a82ce7f` and added diffview.nvim for Changes, as the plugin whose file list and side by side view are nearest the panel it replaces.
  Both went the same day at the owner's word (the entry of the owner's word below).
- 2026-12-07 (spec): the socket is under `~/.cache/`, beside the usage readout's feed, in a folder of its own name, `herdr-ranch-nvim`, so it cannot meet `herdr-nvim`'s.
- 2026-12-07 (spec): a Cmd-click on a file's path is taken in as a third way in, as Herdr 0.1.20 has link handlers and agents print paths all day (open question 13).
- 2026-12-07 (spec, owner's word): at the first stop the owner asked whether LazyVim has a git diff of its own, "lets not try to re-invent the wheel if we dont have to", said the LazyVim starter was just downloaded, and took the proposed answer to every open question.
  LazyVim's installed source was read (assumption 18): it ships the explorer, a git status picker with each file's diff, a picker of hunks, gitsigns with a side by side diff of a file, and lazygit.
  So Changes is its git status picker, the nearest to the panel it replaces, and no plugin is added: diffview.nvim is out, and so is a plugin file of this work.
  The base is the starter as downloaded, in place of the config restored from history, and the three old extras stay out.
  This work adds to it the `herdr` module, its tests, one line that starts it and a part of the README, and the module calls what LazyVim's own keys call.
  No conflict was found with the starter: LazyVim binds no Cmd key, the starter has no `.git` folder of its own, and nothing in the repo's `.gitignore` hides `nvim/`.
  LazyVim has mason install `tree-sitter-cli` and `stylua` by itself, so nothing is installed by this work.
- 2026-12-07 (spec, owner's answer): the amendment is approved as changed, with the table of parts in Behavior as its map and each open question answered as proposed.
  Nothing is committed at the spec step: the amendment and the untracked `nvim/` wait for the first ship.
- 2026-12-07 (spec, owner's word): after the approval the owner said extras were turned on in the starter too.
  `lazyvim.json` holds ten and `lazy-lock.json` pins 41 plugins (assumption 18), the three `lang` extras of the old config among them, so the line that kept those out is gone.
  No conflict was found: none is an AI helper, and none binds a Cmd key or a key of the two views.
  The extras are the owner's own, so the spec holds this work to what it adds and no longer to the starter as downloaded.
- 2026-12-07 (plan): the plan gains Phases G, H and I, one for each part in its order, with Tasks 40 to 57 and three checkpoints, and no new plan file.
  Task 40 shows the nine things of assumption 22 in scratch before anything is built on them.
  The plan step found five things this spec did not say, and a fresh reviewer of the amended plan found eight required points and four optional, each fixed in the plan or put to the owner.
  A start of lazy.nvim on fresh data writes `lazy-lock.json` before any restore, read in its installed source, so a check's Neovim gets a config folder of its own that links to `nvim/` and holds copies of `lazy-lock.json` and `lazyvim.json`.
  The plan's lines for a scratch Neovim and for a capture of the two views were tried that day in `/bin/bash` and in `zsh -f`, with no Neovim started.
- 2026-12-07 (plan, owner's answer): the plan's amendment is approved, with its eleven points, the plan's open questions 15 to 25, each as proposed.
  `drive.sh` gains `cmdclick`, a click with Cmd held, at Task 40, tests first, and this spec's Commands name it there.
  `nvim-pane` is proven by the mod's two commands, `files` and `changes`, sent from a shell by `herdr-app do tabs-nvim.files`; the buttons' press and light and the two bindings of `keys.json` come with `nvim-entry`.
  The clone is made by `cp` and not by `mod.clone`, so it draws the shipped pictures of `mods/tabs/` and has no `clone.test.js`.
  The drift test holds `spaces`, `agents` and `main` to one version and `tabs` to its own, 0.1.20, until the next uptake moves all four to one.
  The install check, the health check and the module's tests run on scratch data always; a press in the live window runs the owner's Neovim as it is, which is not the check the Never line means.
  The toasts for another machine and for a missing `nvim` are captured from a scratch copy of the mod with one input changed.
  What a scratch layout leaves under `layouts/.state/` is read, said and left.
  The app restarts twice, at Task 40 and at Checkpoint I, each asked first.
  Three lines of this spec are corrected, each where it stands: the rule `herdr/` of `.gitignore` becomes `/herdr/`, the snapshots of the shipped `tabs` are its six files with the upkeep's two lines and `move.test.js` taking the third clone, and the link rule's pattern may take every file with the handler passing the endings.

- 2026-12-07 (build, Task 40): `drive.sh` gains `cmdclick X Y`, tests first: three new tests and `cmdclick` in the list of presses, so every look a press is held to is held to it, were red in 15 tests before the code and green after it, 99 in `e2e/`, and `shellcheck` has no finding.
  It presses Cmd, clicks and releases Cmd in one `cliclick` call, `kd:cmd c:<point> ku:cmd`, releases Cmd once more when that call fails, and says that Cmd may still be held when that release fails too.
  The scratch of the nine things: a capture staged and dressed, a socket folder made by `mktemp -d /tmp/ranch-nvim-proof.XXXXXX`, a throwaway mod `nvim-probe` whose `mod.json` came first with `"place": "none"`, and a scratch layout `nvim-proof` made by `layout.clone` of `Ranch` with one block more for the probe.
  The probe drew the panes of the capture's tab with their titles, the terminals that carry a `herdr.nvim` label and its last lines, and wrote each line to a log in the socket folder, which is where the times below are from.
  Kept first and held at the end: `cksum` of `layouts/Ranch.json`, `keys.json`, `shared.json`, each file of `layouts/.state/` and each of the 13 files of `nvim/`, and what `herdr-app ls`, `hc ls`, `ls layouts layouts/.state mods` and `ls /tmp` list.
  One thing the plan did not know: `nvim` is a mise shim on this Mac, and started through `env` with `XDG_DATA_HOME` set to a scratch folder, mise took that folder for its own data too and installed a Neovim of its own there, 0.12.7, over the network.
  So every scratch Neovim of the proofs was started by the path of the real program, which Neovim gives as `v:progpath`, 0.12.6, and that first one was ended by its socket and its folder removed.
- 2026-12-07 (build, Task 40, thing 1 of assumption 22, park and keep): holds, but for a close.
  A Neovim started by `terminal.open` with `place: "right"` got the line `unsaved line of a` by `--remote-expr`.
  After `terminal.park`, `herdr-app ls` listed no pane for it, `hc ls` listed its terminal as live, and its socket answered with the line and `&modified` 1.
  `terminal.keep` with `place: "right"` gave it a pane at the right again, read in a shot, with a new pane id.
  The width: 80 columns by 40 lines before the park and after the keep, half of the tab; dragged to 94 columns by `pane.resize` and then parked and kept, it was 80 again, so a width the owner dragged is not kept across a hide and a show (open question 11).
  A park takes the labels `herdr.space` and `herdr.tab` off the terminal and sets its `keep` to false, and a keep puts all three back.
  A close does not end a parked Neovim.
  On a scratch tab with a shell and a parked Neovim, after `tab.close` the terminal was still live in `hc ls` and its socket answered with its unsaved line; the same after `space.close` of a scratch space.
  Parking the only pane of a tab made the tab go, with its Neovim running on.
  `terminal.kill` ended a parked terminal.
  Seen beside it: `tab.new` with `argv` runs the program inside the owner's shell, which stays when the program ends, and `terminal.open` with `argv` runs the program itself, so its pane closes when it ends.
  The spec said a close ends that Neovim and named no other way, so the build stopped there for the owner.
- 2026-12-07 (build, Task 40, owner's answer): the mod sweeps.
  `tabs-nvim` ends, by `terminal.kill`, a terminal that carries `herdr.nvim=<tab id>` for a tab that is gone, whenever the spaces change and at each press, unsaved buffers with it, as the spec says of a close.
  A tab closed while another layout is shown is swept when `Ranch` shows again.
  Behavior is corrected where it stands, and the plan's Tasks 48 and 51 carry the rule and the call.
  The owner also gave the go-ahead for the restart of thing 2.
- 2026-12-07 (build, Task 40, thing 2 of assumption 22, a quit of the app): seen, last of the nine.
  Before it: `Ranch` shown on the capture's tab, one Neovim shown in its pane with `keep` true and one parked with `keep` false, each with an unsaved line.
  `app.restart` gave a new process and a window that answered within a second, on `Ranch`, with no error and no `*.error` file, and `layouts/Ranch.json` and `keys.json` at their first `cksum`.
  After it `hc ls` listed both terminals as live, each socket answered with its line and `&modified` 1, each terminal had its labels and its `keep` as before, the shown one was in its pane, with the same pane id, and the parked one took a pane again by `terminal.keep` with `place: "right"`.
  So a hidden Neovim is, after a restart of the app, what it was before it: running, with its buffers and its label, and without a pane.
  Its `keep` is false while hidden, which is what has the core put a shell where a lost terminal was, so a restart of the Mac leaves no trace of a hidden one.
  The window is made anew: AeroSpace tiled it beside another app's window of the same workspace, at 869, 33 and 854 by 1078 where it had been at 5, 33 and 1718 by 1078, and no window of the owner's was moved back by this work.
- 2026-12-07 (build, Task 40, thing 3 of assumption 22, the title): holds.
  A `--clean` Neovim has `title` off, and its pane's title in `panes()` was its terminal's address.
  With `title` on, a `titlestring` set by `--remote-expr` was drawn by the probe 51, 49 and 52 ms after the shell sent it, three times, as `Files · one`, `Changes · two` and `nvim · three`, so the ` · ` comes through whole, and the pane's header read the same.
  The probe has no timer: it drew again because `panes()` changed.
- 2026-12-07 (build, Task 40, thing 4 of assumption 22, `exec`): holds.
  The probe ran `exec("nvim", ["--server", <socket>, "--remote-expr", "1+1"])` ten times: each answered `2`, with exit code 0 and nothing on stderr, in 29 to 44 ms.
  `exec("nvim", ["--version"])` named `NVIM v0.12.6`, and `exec("/usr/bin/which", ["nvim"])` the mise shim.
  `herdr-app do nvim-probe.ping`, sent from a shell, answered `{"ok": true}` and reached the probe's `nextCommand()`, which drew it (the plan's open question 16).
- 2026-12-07 (build, Task 40, thing 5 of assumption 22, the right of the whole tab): does not hold, and the other way stands.
  With the capture's tab split right and then down, three panes, and the keyboard in the lower left one, `terminal.open` with `place: "right"` and `terminal.keep` with `place: "right"` each put the pane at the right of the lower left pane, in half of its width: Neovim read 37 columns by 18 lines both times, and the shot of the keep shows it there.
  No command of `herdr-app commands` puts a pane at the right of a whole tab.
  So a tab's Neovim goes at the right of the pane that has the keyboard, and Behavior is corrected where it stands.
- 2026-12-07 (build, Task 40, thing 6 of assumption 22, the label): holds.
  `hc label <terminal> herdr.nvim=<tab id>` was read back by the probe in `terminals()`, under `labels`, at its first ask, and drawn from then on.
  The label stays through a park and a keep, and `terminals()` lists the parked terminal with it, so a tab's hidden Neovim is found the same way.
  `hc ls --json` prints no labels: `hc ls --json --label herdr.nvim=<tab id>` lists the terminals that carry it, and `hc get <terminal> --json` prints a terminal's labels, so Commands is corrected where it stands.
- 2026-12-07 (build, Task 40, thing 7 of assumption 22, the layout without `panel`): holds.
  The scratch layout's file was written once, whole, without the `panel` column, from a scratch file made with `jq`.
  No `layout.error` came, `herdr-app status` listed no error, and the shot shows `main` filling `work-body`.
  The file of clicks of the scratch layout held `panel` at 646 px and `panel-body` on `changes` before; the app then wrote that file itself, with its copy of the layout without the column and with both clicks gone.
  So the clicks do no harm: the app drops them.
  That file was read and never written here.
- 2026-12-07 (build, Task 40, thing 8 of assumption 22, the link handler): holds.
  With the scratch layout shown, the probe gained a `link.js` and one link rule for files.
  Herdr wrote the scratch layout's file, which gained `"link_handlers": ["nvim-probe"]` at its root and nothing else, and that layout's file of clicks; `layouts/Ranch.json` and every other layout file kept their `cksum`.
  The rule and `link.js` were taken off the probe again before `Ranch` was shown, and `layouts/Ranch.json` kept its `cksum` through that switch too.
  A Cmd-click by `drive.sh cmdclick` on `./staged.txt:2:1`, printed in the capture's terminal, gave the handler `kind` `file`, `raw` as printed, `path` as the absolute path with the `./` still in it, `line` 2, `column` 1, and as `source` the terminal, its `machine`, null, its `cwd`, its `pane`, its `tab` and its `space`.
  A click on `sub/unstaged.txt:1`, where no file is, gave `path` null with `line` 1 and no `column`.
  A click on `staged.txt:2:1`, a bare file name, reached no handler and opened nothing, as `AGENTS.md` says bare file names are skipped: an agent's path is a link only with a folder part.
  With the handler answering `"pass"` the same click opened the file in TextEdit, the system's app for it, which was then quit and Herdr put in front again.
  The pattern: `herdr-app check` refuses a look-ahead, "look-around, including look-ahead and look-behind, is not supported".
  A pattern with no look-ahead that leaves out a list of endings can be written from the list, as the complement of it, letter by letter: one for 28 endings is 1,619 characters, `herdr-app check` took it, and with it a click on `./pic.png` reached no handler and opened Preview, which was quit.
  A rule of `.` for every file passed the check too.
  Which of the two the rule of `tabs-nvim` is, a long pattern made from a list or every file with the handler passing the endings, is put to the owner before Phase I builds it.
  One thing for every pointer check: a click that opens another app has AeroSpace tile that app's window beside Herdr's, the terminal's lines move, and the next click lands a row off, so the window is shot again before each click.
- 2026-12-07 (build, Task 40, thing 9 of assumption 22, Snacks): read in the installed source at the commits `lazy-lock.json` pins, and tried on a scratch Neovim with the 41 plugins restored.
  The explorer at the working directory is `Snacks.explorer()`, behind `<leader>fE` and `<leader>E`, and the git status picker is `Snacks.picker.git_status()`, behind `<leader>gs` (LazyVim's `extras/editor/snacks_explorer.lua` and `snacks_picker.lua`).
  A view is open when `Snacks.picker.get({ source = "explorer" })`, or `"git_status"`, lists a picker: a closed one is never listed, and a new one is listed only once it is shown, a moment after the call.
  A second call of either closes the open one, so the module asks first.
  `picker:focus("list")` puts the keyboard in an open explorer, and `picker:set_cwd(dir)` with `picker:find()` aims it at another folder; the explorer follows the current file by itself, and `Snacks.explorer.reveal()` shows a file in it.
  The git status picker loads after its call returns, lists its files as `picker:items()`, each with `file` and `status`, and outside a repo it closes itself with two notices of Snacks' own and shows nothing.
  A window of either view has `vim.w[win].snacks_layout` set, and `require("snacks.picker.core.main")` finds the window that holds a file, as the explorer does for a file it opens.
  Snacks fires no `User` event for a picker: an autocmd can lean on `FileType` of `snacks_picker_list` and `snacks_picker_input` at an open and on `WinClosed` at a close.
  Both views open in a Neovim with no screen.
  `User VeryLazy`, at which LazyVim loads `lua/config/autocmds.lua`, is fired by lazy.nvim at `UIEnter`, which a Neovim with no screen never has, and a Neovim running a test cannot attach a screen to another: the attach ends the channel.
  So `nvim/tests/herdr.test.lua` is run by a Neovim with no config, which starts the config's Neovim with no screen and `--listen` on a socket under `/tmp`, speaks to it through that socket, as the mod will, and fires `User VeryLazy` once itself.
  The plan's lines for a scratch Neovim are settled so, each run that day on fresh scratch data: `scratch_nvim` starts the real program by `v:progpath`; the install line then has mason install `tree-sitter-cli` and `stylua` and waits for them, as a start that ends at once ends mason's own installs half way; the health check loads mason first, as LazyVim's check looks for `tree-sitter` on the `PATH` mason sets, and then names no error and no warning; both test files are run with `--clean --headless -l`; and the format check uses the scratch data's `stylua`, 2.6.0, so no check reads the owner's Neovim data.
- 2026-12-07 (build, Task 40, afterwards): `Ranch` is shown on the space it was on, and the probe, the scratch layout's file, the capture, every scratch Neovim, the proofs' finished terminals and the socket folder are gone.
  `herdr-app ls` and `hc ls` list what they listed first, `layouts/Ranch.json`, `keys.json`, `shared.json`, the five files of `layouts/.state/` and the 13 files of `nvim/` have their first `cksum`, no `*.error` file exists, and `pgrep -fl 'nvim.*--listen'` prints nothing.
  What stays, each the app's own and left: `layouts/.state/nvim-proof.json`, the scratch layout's file of clicks (the plan's open question 21), and `data/nvim-probe/`, an empty folder the app made for the probe.
- 2026-12-07 (build, Task 41): `nvim/` is as the owner had it, the rule for the retired folder no longer reaches into it, and it installs as pinned on scratch data.
  The base is a copy of the 13 files in `$TMPDIR/ranch-nvim-base.okBegq/nvim`, kept until Checkpoint G, and `diff -r` of it and `nvim/` prints nothing.
  `git check-ignore -v nvim/lua/herdr/init.lua` named `.gitignore:63:herdr/`; with the rule `/herdr/` it and the three other paths of this work print nothing, and `git check-ignore -v herdr/config.toml` names `.gitignore:63:/herdr/`.
  The retired `herdr/` folder is not on this Mac, so `git status --short --ignored` has nothing of it to list, and the rule is held by that one line.
  On fresh scratch data the install line ended with 0, the line of the pinned commits printed nothing for 41 of 41 plugins, both `cmp` were silent, the health text of 34 lines names no error, and the `grep` for AI helpers printed nothing.
  The first run of the task left a `mise` folder of 222 MB in the scratch data, a node 26.14.0 where the owner's is 26.13.0: mise takes the scratch XDG folders for its own, and `npm`, by which mason installs `markdown-toc` and `markdownlint-cli2` each time it loads, is a mise shim.
  Those two installs, and the 26 parsers of nvim-treesitter, were ended half way by each start that ended at once, so each later start began them again over the network, a test's too.
  So two of the lines Task 40 settled were changed (plan, "A scratch Neovim"): `scratch_nvim` names mise's own config, data and state folders and starts `nvim` as it is, in place of the path by `v:progpath`, and the install line's third part lets the config finish its own installs, ending once Neovim has had no child process for five seconds, in place of `:MasonInstall` of two tools.
  Run again on fresh scratch data, the install took 22 seconds and left six tools of mason, 26 parsers and no `mise` folder in the data, and a later start with `VeryLazy` fired and a file open had `git` for its one child process in six seconds.
  mise's own folders are read through the shims as on any other day; a tool mise lacks would be installed there, as it would be for the owner.
- 2026-12-07 (build, Task 42): `nvim/lua/herdr/view.lua` holds the pure rules, tests first.
  `nvim/tests/view.test.lua` ended with 1 while the module was missing and with 0 after it, 13 cases: the four mixes of what is open, the name from a file, from a working directory, from one that ends in a slash and from the root, a name with spaces, quotes and letters beyond ASCII, and the three titles.
  The module reads paths as text and nothing of Neovim, the `grep` for plugin names prints nothing, and the format check prints nothing.
- 2026-12-07 (build, Task 43): `nvim/lua/herdr/init.lua` has `go("files", dir)` and the title, tests first, and `lua/config/autocmds.lua` gains its one line, `require("herdr").setup()`.
  `nvim/tests/herdr.test.lua` failed in all ten of its first cases before the module, and passes after it.
  Each case has a scratch folder of its own under `/tmp`, with a repo of one commit and a folder that is no repo, and a config's Neovim of its own, both removed after the case.
  `go` to Files opens the explorer by `Snacks.explorer()`, the call behind `<leader>E`, and gives an open one the keyboard without calling it again, as that call toggles.
  An open explorer follows the working directory by itself, by its own `DirChanged`, read in the installed source; one the owner opened on another folder is aimed at the working directory.
  The move of the working directory is asked each time: Neovim moves nothing and gives no `DirChanged` when it is there already, which a case holds.
  The title is set on `BufEnter`, `BufFilePost`, `DirChanged`, `WinClosed`, `WinEnter` and `WinNew`, once the change is done, so it follows a view opened or closed by hand; `go` and `open` set no title of their own.
  The current file is that of the window a file is edited in, by the rule Snacks has for its own pickers (`snacks.picker.core.main`), so it is the same with the keyboard in a view; the module names that one file of Snacks beyond its calls, and the tests fail if an update of Snacks moves it.
  A `%` in a name is doubled in `titlestring`, which Neovim reads as a statusline, and a case holds `100%.txt` whole in the title.
  `go` gives a call of Snacks two seconds to show its view, as a picker is listed only once shown, and answers with what is shown then; a view that comes later still comes, and the title says so.
  Nine breaks of the module were each run against the tests: seven failed a case, and two showed code the tests did not need, one cut, the other given a case of its own.
- 2026-12-07 (build, Task 44): `go("changes", dir)`, tests first: seven of eight new cases failed before it, the eighth being the title after a picker opened by hand, which Task 43's title already follows.
  The picker is `Snacks.picker.git_status()`, the call behind `<leader>gs`; each git status picker that is open, in any tab page, is closed first, by `go` to Files too, so `go` answers with the view asked for.
  With one staged and one unstaged change it lists ` M two.txt` and `M  one.txt` with the keyboard in its input, and a second `go` after a third change lists three in one picker.
  Outside a repo, by `Snacks.git.get_root`, it gives the one notice "Not a git repository" and calls no picker, so the two errors of Snacks are not seen.
  `go` answers there with the view Neovim then shows: none, or `files` when an explorer is open, which stays.
  In a repo with no change Snacks gives its own notice, "No results found for `git_status`", and shows no picker; `go` answers at once with no view, which a case bounds at one second.
  Five breaks were run: four failed a case, and the fifth, a wait of two seconds in a clean repo, gained that bound.
- 2026-12-07 (build, Task 45): `open(path, line, col, dir)`, tests first: ten new cases failed before it.
  `dir` is read as `go`'s is: the working directory is moved there first.
  The file goes to the window a file is edited in, by the same rule of Snacks as the title's, as a buffer set into that window, not by `:edit`, which refuses a file that has unsaved changes: a case opens such a file again at another line and keeps its changes.
  From the explorer the explorer stays and the title reads `Files · <name>`; from the git status picker the picker closes, as it does when a file is picked in it; from neither the title reads `nvim · <name>`.
  With no line the file opens at its top, and a column counts only beside a line; with no column it opens at the line's start; a line or a column past the end stops at the end.
  A missing line or column comes as `v:null` from `--remote-expr`, which a case sends.
  The case that goes the whole way asks by `nvim --server <socket> --remote-expr "v:lua.require'herdr'.open('<path>', 3, 5, '<dir>')"`, for `/tmp/ranch-herdr-test.<six>/it's a café/señor's notes.md`, each `'` doubled: `go` and `open` both answer `files`, and the file is current at 3:5.
  After the cases the test itself fails if a Neovim of a case or a folder `/tmp/ranch-herdr-test.*` is left, and `pgrep -fl 'nvim.*--listen'` and `ls /tmp` show none.
  Nine breaks were run: eight failed a case, and the ninth showed a title set twice, cut.
  Both test files then pass, 13 and 30 cases, five runs of the second in a row; the format check prints nothing; `lazy-lock.json` and `lazyvim.json` are the base's bytes, and the scratch copies too.
  One run beyond the plan, with a screen: a scratch Neovim under `script`, where `VeryLazy` comes by itself, loaded the module, and the terminal was sent `nvim · repo`, `Files · repo`, `Files · deep.txt` and `Changes · deep.txt` as `go` and `open` were asked through its socket; it was ended by its socket and its folder removed.
- 2026-12-07 (build, Task 46): `nvim/README.md` keeps the starter's four lines and gains the part on the `herdr` module: the two views, `go` and `open`, the title, and how the tests are run; `diff` of the base's file shows lines added alone.
  The repo's `README.md` gains its one `nvim/` line, between `mise/` and `wezterm/`.
  The link check, in bash and in zsh, with `nvim/README.md` named beside the tracked files as it is not tracked before the ship, and the first grep, over `nvim/` too, print nothing.
  `diff -r` of the base and `nvim/` names `README.md`, `lua/config/autocmds.lua`, `lua/herdr` and `tests`, and nothing else; `git status --short --untracked-files=all nvim` lists 17 files.
  The unit loop passes as before, with the one skip in `upstream` as it stands, and `shellcheck` is clean.
  The scratch Neovim of Tasks 41 to 46 is removed by its line; the base stays for Checkpoint G.
- 2026-12-07 (build approved, Tasks 40 to 46, owner's answer): the build of Phase G is approved.
  The link rule is `.`, every file, with the handler passing pictures, PDFs, archives and media: the pattern Task 40 generated, 1,619 characters for 28 endings, is not used, as a list of endings in the handler is the simpler thing to keep.
  The two things Task 40 left are removed at the owner's word: `layouts/.state/nvim-proof.json`, with `Ranch` shown and the other files of `layouts/.state/` at the same `cksum` after it, and the empty `data/nvim-probe/`; `herdr-app status` names `Ranch` and no error.
  The build's readings stand, as put to the owner with the build: `open` moves the working directory to `dir` as `go` does; with no line a file opens at its top, and a column counts only beside a line; `go` to Changes outside a repo answers `files` when an explorer is open; and in a repo with no change Changes opens nothing, with the notice of Snacks alone.
  Still the owner's to say, before Task 50: what a hide does when Neovim's pane is its tab's only pane.
  Herdr's window, tiled at half width beside Zen since the restart of thing 2, is left where it is.
- 2026-12-07 (test, Checkpoint G): on a fresh scratch Neovim the install line's three starts each ended with 0, in 20 seconds, the line of the pinned commits printed nothing over 41 plugins, and both `cmp` were silent.
  The scratch data held six tools of mason, 26 parsers and no `mise` folder.
  The health text, 34 lines, named no error and no warning; `nvim/tests/view.test.lua` passed its 13 cases and `nvim/tests/herdr.test.lua` its 30; the format check and the `grep` for AI helpers printed nothing.
  The unit loop passed, 242, 33, 116, 178 and 99, with the one skip in `upstream` as it stands; `shellcheck` had no finding, the load check passed for the three mods, `herdr-app status` named `Ranch` and no error, no `*.error` file was there, and the shot was read at full size.
  The first grep, over `nvim/` too, printed nothing.
  The second grep's one new line names the mod `spaces-cards`, and the third's 24 new lines name folders and paths, `herdr-ranch-nvim`, `ranch-nvim`, `ranch-nvim-proof`, `ranch-nvim-base`, `ranch-herdr-test` and `docs/ranch/`: none names the layout.
  The link check, in bash and in zsh, with `nvim/README.md` named beside the 9 tracked files, printed nothing over 36 relative links.
  `diff -r` of the base and `nvim/` named `README.md`, lines 5 to 51 added alone, `lua/config/autocmds.lua`, its one line, `lua/herdr` and `tests`, each of two files, and nothing else; `lazy-lock.json` and `lazyvim.json` are the base's bytes.
  `cksum` of the 17 files of `nvim/` was the same before the runs and after them.
  The scratch Neovim was removed by its line; no Neovim with `--listen`, nothing in `/tmp` and no `~/.cache/herdr-ranch-nvim` was left, `herdr-app ls` and `hc ls` listed the owner's own alone, and the base stays for the review and the ship.
  Criterion 39: the nine entries of 2026-12-07, one for each thing, and assumption 22's line that points at them.
  Criterion 40: met but for "tracked", which is the ship's commit; `git check-ignore -v` printed nothing for the four paths of Task 41.
  Criterion 41: the 30 cases hold both views, the folder moved, a file opened at its line from each view, the title after each, and the notice outside a repo.
  One finding, put to the owner: the first start of the install line printed "[markdown-preview]: install fail" and left `markdown-preview.nvim`, at its pinned commit, with no `app/bin`.
  Its build starts a download, that start ends at once, and lazy.nvim builds a plugin only as it installs or updates it, so no later start built it again; the health check and the tests do not reach it.
  `+Lazy! build markdown-preview.nvim`, in a start that waits as the third does, printed "install completed" in 6 seconds and left the binary.
- 2026-12-07 (test, Checkpoint G, owner's answer): the test step is approved, and the install line builds `markdown-preview.nvim` again in its third start (plan, "A scratch Neovim").
  Run as it now stands on a second fresh scratch Neovim: 16 seconds, `app/bin/markdown-preview-macos-arm64` there, 41 plugins each at its pin, six tools of mason, 26 parsers, no `mise` folder, both `cmp` silent, and a health text of 34 lines with no error and no warning.
  That scratch Neovim was removed by its line, and `cksum` of the files of `nvim/` was the same before and after.
  The comment above the line lost its one `'`.
- 2026-12-07 (Checkpoint G review): the checkpoint's diff was reviewed on five axes by a fresh `agent-skills:code-reviewer`: the six tracked files by `git diff`, and `nvim/` by `diff -r` against Task 41's base.
  No critical finding, five required, six optional and seven nits.
  It ran on a copy of the config and of the plugins in `$TMPDIR`, and broke the code in that copy alone: 10 of 10 breaks of `drive.sh`'s `cmdclick` and 4 of 4 of `view.lua` failed a test, and of `init.lua` 21 did and six kinds did not.
  `cmdclick` has no finding, and neither has performance: one title costs 55 microseconds.
  Each fix below was tests first, the new case failing before it, on a scratch Neovim staged by the plan's line with the plugins as pinned.
- 2026-12-07 (Checkpoint G review, required, fixed): `open` from Insert mode, which the git status picker's input is in, left the cursor one column before the one asked, and `go` to Files from Insert mode left Insert mode on in the list.
  Insert mode ends only once the call is done, and takes the cursor a column back as it ends; the cases read the cursor before that, so they passed.
  Both now end Insert mode and do the last step, the cursor or the keyboard to the list, at `InsertLeave`.
  A step scheduled as Snacks does it for a picked file still ran first in a call that comes through the socket, seen in the cases, so it is the event.
- 2026-12-07 (Checkpoint G review, required, fixed): a name with a control character went into `titlestring` as it was, and Neovim writes that to the terminal as it is: an escape and a bell in a file's name ended the title's sequence and began one of the name's own.
  The title now goes through `strtrans()`, so an escape is `^[`, as in Neovim's own title.
- 2026-12-07 (Checkpoint G review, required, answered): a folder whose name holds a `$NAME` that is set cannot be gone to.
  The module's own `vim.fs.normalize` read the variable, and is gone; but `nvim_set_current_dir`, `chdir()` and `:cd`, escaped or not, each read it too, tried in a Neovim with no config, so no call of Neovim's moves there.
  `go` fails with Neovim's E344, and `nvim/README.md` says so.
- 2026-12-07 (Checkpoint G review, required, fixed): `herdr.test.lua` started its Neovim on the state of whoever ran it, where persistence.nvim left a session file a case, with the shada and `lsp.log`.
  That Neovim now has `XDG_STATE_HOME` and `XDG_CACHE_HOME` in the case's scratch folder, each start holds `stdpath("state")` to it, and the folder goes with the case.
  lazy.nvim checks for no update in a Neovim with no screen, read in its source and seen as no `git` child, so a fresh state fetches nothing.
- 2026-12-07 (Checkpoint G review, required, fixed): six kinds of break passed every case, and each now fails one or is gone.
  A title that no longer heard `BufFilePost` or `DirChanged` passed, as the float of a message opening or closing a moment later set the title too: the case reads the title at once now, and a rename, a move of the working directory, and an explorer closed with the keyboard in a file each have their case.
  `WinEnter` and `WinNew` are no longer heard: with a case for each of the four others, no change was found that needs either, an explorer opened with the keyboard left in the file among those tried.
  A line or a column before the start, a help page in the file's window, and a link to the folder Neovim is in or a `/` after it each have a case.
  `tab = false` is gone: Snacks closes a git status picker that loses the keyboard, a new tab page among it, so none is open in another one.
- 2026-12-07 (Checkpoint G review, optional, fixed): with the explorer alone left, `open` gave the file the explorer's window, as Snacks does for a file picked there, and the explorer was gone; the file now gets a window beside it.
  An error in the title, should Snacks no longer answer as it did, came at every event, seen with `Snacks.picker.get` made to fail: the title is now Neovim's own from the first one on, and the owner is told once.
  `open` ran a command for a path that begins `term://`: it now fails for what is no file there, a folder, a missing file and an empty path among it, before anything opens.
  A link to the folder Neovim is in moved it and aimed the explorer again at each call: `move` goes by the name the system has for the folder.
  The two READMEs said the `Ranch` layout calls the module, which it does from Phase H on: they say what it is made for.
  The column counts bytes, as Neovim's own, and the README says so.
- 2026-12-07 (Checkpoint G review, nits): fixed: the structure block names `tests/view.test.lua`, the sample's `M.title(view, file, cwd)` is the code's, a line or a column that is a string of digits counts, the case that holds no key reads every mode and a key's callback, and the last check looks at the folders and the Neovims of its own run.
  Task 41's acceptance line asks `git status --short --ignored` to list a folder this Mac does not have: answered by that task's entry above, and the line gained its pointer at the check-off.
  Left as built: `cmdclick` releases Cmd once more after a failed call and not at a signal, as the down, the click and the up are one call of `cliclick`.
  For Phase I: a swap file left by a Neovim that died may hold `open` at Neovim's question, not tried.
- 2026-12-07 (Checkpoint G review, simplification pass): over the code's diff after the fixes.
  Gone, each with the suite still passing: `vim.fs.abspath` in `open`, as the working directory is `dir` by then; the loop over git status pickers, as one at most is open; the two events above; and the two type checks of a line and a column, for `tonumber`.
- 2026-12-07 (Checkpoint G review, after the fixes): the two test files pass with 13 and 40 cases, the second four times running, the format check prints nothing, `node --test e2e/` passes with 99, and `shellcheck` is silent.
  Of 31 breaks of the module in a scratch copy, 27 failed a case and four did not: `WinEnter` and `WinNew` not heard, each and both, and `open` without `abspath`, which are the three things then taken out.
  `diff -r` of the base and `nvim/` names the same four things, and the reviewer's copy and this step's scratch Neovim are removed.
- 2026-12-07 (review, Checkpoint G, owner's answer): the review step is approved, each as recommended: `open` fails for what is no file there, `WinEnter` and `WinNew` stay out, and Task 41's acceptance line has its pointer.
- 2026-12-07 (ship, Checkpoint G): three fresh reviewers (code, security, tests) read the checkpoint's diff, the six tracked files by `git diff` and `nvim/` against Task 41's base, with no pointer check, no restart check and nothing asked of the live app.
  Nothing critical; two things high or required, each fixed before the commit, tests first, and the rest logged below.
  High (security), required (code), each seen by running it, and by this step in a Neovim with no config: `open` still ran a name that begins `term://`.
  With a folder named `term:` under `dir` and a file in it named as a command, `term://touch ran` is the path of a file from `dir`, so it passed the check for a file, and Neovim ran the buffer of that name: the file `ran` was made.
  The review's entry above, "it now fails for what is no file there", held for a whole path alone: the simplification pass took `vim.fs.abspath` out of `open`, and it was what made such a name a path.
  `open` now makes a path from `dir` whole, by `vim.fs.joinpath` on the folder `move` gives back, before anything reads it; not `vim.fs.abspath`, which reads a `~` at the start as the home folder.
  A new case failed first, the buffer a terminal named `term://...:touch ran`, and passes now: a path from `dir` opens its file, and the file named `term:/touch ran` opens as a file with its one line.
  The module's comment and `nvim/README.md` say so; Herdr's link handler gives a whole path, so the caller of Phase H did not reach it.
  High (tests), seen by running: `herdr.test.lua` left a Neovim running when one failed as it started, as a case listed it only once `start` had answered; its folder was gone under it, and it wrote its state back there.
  `start` now lists a Neovim before anything is asked of it, and a case ends one with no channel by its job and waits for it.
  With `start` made to fail in a copy of the first case, the line that lists it taken out left 1 Neovim and the last check said so; as it stands none is left and the last check passes.
  The checkpoint's boxes, run at this step.
  On a fresh scratch Neovim, staged by its line, before the two fixes: the three starts each ended with 0, in 19 seconds, 41 of 41 plugins at their pin, both `cmp` silent, six tools of mason, 26 parsers, the binary of `markdown-preview.nvim` and no `mise` folder; the health text, 34 lines, named no error and no warning; the two test files passed 13 and 40 cases; the format check and the `grep` for AI helpers printed nothing; it was removed by its line, and `cksum` of the 17 files of `nvim/` was the same before and after.
  On a second fresh one, after the fixes: the same of the install, the pins, both `cmp` and the health text; `nvim/tests/view.test.lua` passed its 13 cases and `nvim/tests/herdr.test.lua` its 41, three runs in a row; the format check and the `grep` printed nothing; removed by its line.
  `diff -r` of the base and `nvim/`, on the files as committed, named `README.md`, lines 5 to 59 added alone, `lua/config/autocmds.lua`, its one line, `lua/herdr` and `tests`, each of two files, and nothing else.
  `lazy-lock.json` and `lazyvim.json` are the base's bytes, `cksum` `3961215652 3917` and `2095781794 544`.
  The base, `ranch-nvim-base.okBegq`, 13 files, was then removed from `$TMPDIR`.
  The unit loop passed, 242, 33, 116, 178 and 99, with the one skip in `upstream` as it stands; `shellcheck` had no finding; the load check passed for the three mods; `herdr-app status` named `Ranch` and no error, and no `*.error` file was there.
  `git check-ignore -v` printed nothing for the files of `nvim/`, and the one folder named `herdr` in the repo is `nvim/lua/herdr`.
  No Neovim with `--listen`, nothing named `ranch-` in `/tmp` or `$TMPDIR`, and no `~/.cache/herdr-ranch-nvim` was left; `herdr-app ls` and `hc ls` listed the owner's four spaces and five terminals alone, and `herdr-app/mods` and `herdr-app/layouts` hold what they held.
  Criterion 39: the nine entries of 2026-12-07 above, one for each thing of assumption 22.
  Criterion 40: `nvim/` is tracked with this commit, 17 files, `lazy-lock.json` among them, and the rest as the boxes above.
  Criterion 41: the 41 cases hold both views, the folder moved, a file opened at its line from each view, the title after each, and the notice outside a repo.
  The lower findings, each logged and left unless the owner asks:
  Medium (tests), seen by running in a terminal 40 columns wide: a name with a `%` makes Neovim read the title as a status line and cut it from the left at `titlelen`, so a long one loses the word of its view, which the mod of Phase H reads; the case reads the title with no width.
  Medium (tests): two calls back to back have no case, and the second runs inside the first one's wait.
  Medium (tests): a `dir` that is gone fails `open` of a whole path too, with E344, an empty one moves Neovim to the home folder, and none has a case.
  Medium (tests): what a caller of `--remote-expr` sees of a failure, a status of 2 and the text on its standard error, has no case, and Phase H tells a failure from no view by it.
  Medium (tests): `open` moves the working directory before it fails for what is no file.
  Medium (tests): a call from Terminal mode, as in a lazygit float, from Visual mode or with another picker open has no case.
  Medium (tests), optional (code): the test runs on the config its `XDG_CONFIG_HOME` names, and nothing holds that to the folder the test file is in.
  Medium (tests): one case reads the explorer's file with no wait, and one tells "at once" by a clock of one second.
  Optional (code), seen by running: with Snacks broken and two events in one turn, the title's notice comes once but `E367` comes for each event after the first, as the group is deleted twice.
  Low (security): the text of a failure holds the path as given, an escape in it too, on the caller's standard error.
  Low (security): the first clone of lazy.nvim is of its `stable` branch, before the lock counts, and the build of `markdown-preview.nvim` downloads a binary with no sum.
  Low (tests): a run ended from outside leaves its folder; `scratch()` is outside the case's `pcall`; `GIT_DIR` and its like are inherited; the exact lists of notices fail on a notice of the config; the test reads the plugins of whoever runs it, and a check for them would say so sooner.
  Low (tests): no `TabEnter` is heard, so a second tab page can keep a title of the first; a line that is no whole number fails after the buffer is shown; a string of digits, an unknown view from another folder, Normal mode after the picker, and the kinds of change beyond a staged and an unstaged one have no case.
  Low (tests): `cmdclick` has no case for a missing `cliclick`, and no check that Cmd is up after a click that passed.
  Info (security): what mason installs and the binary of blink.cmp are not pinned, as LazyVim has them; a `dir` of `-` moves to the folder before; a file opened by a click is read with its modelines, as one opened by hand; and Phase H sends a line and a column as digits or `v:null` alone.
  Nit (code): `bootstrap.fish` lists no `lazygit`, which the spec names for a commit.
  Seen at the load check, in mods this phase does not change: `herdr-app check` warns twice of timers a reload stranded, and passes for each of the three.
  The commit is `feat(nvim): track the LazyVim config with its herdr module`, on `main`, not pushed, with `nvim/` whole, `.gitignore`, `README.md`, `herdr-app/e2e/drive.sh`, `herdr-app/e2e/drive.test.js`, this spec and the plan, each staged by name, and it carries the plan's ticks.
  The reviewers removed their scratch, and this step's too is gone; two shots stay in `$TMPDIR` until the owner's word, `herdr-v2.png`, the one of Commands, and `herdr-ckG.png`, made 2026-12-07 before this step.
- 2026-12-07 (ship, Checkpoint G, owner's answer): the ship is approved, with its two fixes, and two of its findings are carried into Phase H; the rest stay logged above and left, with no new task.
  What a caller of `--remote-expr` sees of a failure goes to Task 49, whose press tells a failure from no view by it: a case of `nvim/tests/herdr.test.lua` holds the status and the two outputs first.
  The title of a long name with a `%` goes to Task 50, whose press reads the view from the title: the module keeps the title whole, tests first, with a case that reads it at 40 columns.
  Which task takes each is this step's reading of "into Phase H", and the plan's Phase H says so in its note; its checkpoint's commit names the two files of `nvim/`.
  The commit of Checkpoint G is `1a34189`, on `main`, not pushed; this entry and the plan's lines for it are not in it, and wait for the next commit of the two documents.
- 2026-12-08 (fix, usage readout, outside the plan's phases, kept at the owner's word the same day, with the half hour): the Week row read 88% while Claude Code gave 10%, then 11%, for the same reset, 2026-12-09 04:00.
  The 88% was first written 2026-12-07 19:50 and never beaten through four more hours of work, so the percent fell inside the window soon after: the limit was reset or raised at the source, which no file on this Mac says.
  The judge took, of two readings with one `resets_at`, the higher percent alone, so it held 88% until the reset; replayed on the stored readings and the live feed, it answered 88%.
  The fix is the doubt of Limits data, in `usage/model.js` with `usage/model.test.js`, tests first: 7 cases red before it, 127 pass after it, and eight changes of the rule, one at a time in a scratch copy, each fail a test.
  The half hour is this step's choice: a session at work writes at each message, and an idle one's older reading comes once.
  What it costs: with every session idle, two writes of one idle session's older reading, more than half an hour apart, are taken until the next session's answer, which is higher and wins at once.
  `usage/main.js` is unchanged, and the status line script too.
  The two files are not in Checkpoint H's commit.
  The doubt was replaced the same day, before any commit held it: the next entry.
- 2026-12-08 (fix, usage readout and context readout, outside the plan's phases, the script's change and the judge's rule at the owner's word the same day): the Week row read 82% while every session at work gave 14%, then 15%, for the same reset.
  The 82% was written at 11:43:21, when no session of this Mac made a call: no transcript under `~/.claude/projects` has a line of that minute.
  So it was the redraw of an idle session, which Claude Code hands the limits of its last answer; the session open since 2026-12-07 17:24 is the likely one, and its input was not caught, as nothing tried made it redraw.
  The 82% was higher than the 14% held, with the same reset, so the judge took it at once, and each later write of it ended the doubt again.
  The cause is in the script: it stamped every write with the time of the write, so an old reading looked new.
  The fix is in Limits data: the script writes only when the session's `cost.total_api_duration_ms` differs from the one its last run was given, and the judge keeps the reading written later.
  Measured for it with a scratch session of two short prompts, its status line's inputs caught by a line added to the script for the time of the look and taken out after: the number was 0 before a prompt, 1497 at the one run that ended the first turn and 1964 at the one that ended the second, so the last run of a turn has the number of its answer.
  The same look showed a session's first runs: no limits, then limits with the number still 0, so a new session writes at its first answer and not before.
  `usage/statusline.test.js` runs the real script on a scratch home, tests first: 5 of its 7 cases red against the script as it was, the case of the idle session's 82% over a busy one's 14% among them, and 7 pass against the new one; `shellcheck` has no finding on it.
  The judge, tests first: 6 cases red before the one line of its rule changed; the doubt and its `doubted_at` are gone from `usage/model.js` and `usage/model.test.js`, and a stored reading's `doubted_at` is not read back.
  The script was changed before its Ask first line was read, put back to its bytes when it was, and changed again at the owner's yes; the copy from before is at `~/.cache/herdr-usage/statusline.sh.before`, and the new script's copy beside it, `statusline.sh.limits-fix`.
  Seen live at 12:40, in a shot: Week 15% and 5h 7%, the feed's own numbers, within seconds of the judge's reload, where the doubt would have held 82% until 12:57.
  What it costs: a session seen for the first time writes at its second answer, and with every session idle the readout holds the last answer any of them got, with its age in the tooltip.
  The context readout, found the same day: Claude Code 2.1.339 gave a session of Fable 5.2 a `used_percentage` of 400k tokens beside a `context_window_size` of 1M, 18% at 71,909 tokens, so the tooltip read "of 1M tokens" under a percent that was right.
  `parseFeed` now holds the feed's window to the percent and the tokens: it keeps it when the tokens are that percent of it to the whole number, and takes the roundest window they are that percent of when not, or none when two as round would do.
  `context.js` is one file in two copies still, changed in both, as the test of its bytes asks; 3 cases red before, 37 pass after in `agents-context`, and one older case's feed, 42% with no tokens, was made a possible one.
  Not hovered: the tooltip's line was read from the live feed files through `describe`, "Context 26% - 102k of 400k tokens" for the session of Fable and "Context 11% - 109k of 1M tokens" for one of Opus.
  The unit test loop passes in its six folders: 242, 37, 126, 126, 203 and 99.
  Nothing of this is committed, and it is not in Checkpoint H's commit.
- 2026-12-08 (Tasks 47 to 52, Phase H's build, approved the same day): `tabs-nvim` is the shipped `tabs` of 0.1.20 with its imports and one command loop, `model.js` holds every rule with 126 cases, and `nvim.js` makes the herdr calls.
  The app went to 0.1.21 overnight: the six shipped files of `tabs` are the snapshots' bytes still, so the clone names 0.1.20 and the live test passes with no skip for `tabs`.
  Measured for Task 49: a call through `--remote-expr` that fails ends with status 2, nothing on the standard output and its words on the standard error, and an answer of no view with status 0 and nothing; `luaeval` of a true value prints `true`; a Neovim that quits takes its socket with it; a ping is answered in some 40 ms.
  So a press tells a failure from no view by the status, and a new case of `nvim/tests/herdr.test.lua` holds what it leans on.
  A labeled terminal is lost when it was not started as a Neovim on the tab's socket or its socket refuses a call; one that is only slow is not, and gets "Neovim did not answer." with nothing closed, as a Neovim at work answers late and has its buffers.
  The owner's two answers before Task 50: a hide of a Neovim that is its tab's only pane gives a toast and the pane stays, and a Neovim with no shell pane beside it is shown in its own folder.
  Task 50's carried case: `setup` sets `titlelen` to 0, and a pty 40 columns wide is given the whole title of a long name with a `%`; the case was red with the title cut to `<hat is longer than its pane is wide.txt`.
  Found beside it and fixed tests first: two title events that wait at once, once Snacks no longer answers, raised `E367` from the second; the failure path now runs once.
  The keyboard's last pane in each tab is kept by one look a second and at each press, in `nvim.js`: a render hook would be exacter and would add a line to `main.js` outside the imports and the command loop.
  The sweep rides on the same look: it ends, once each, the labeled terminals of this computer whose tab no space of this computer has, and nothing before `machines()` says this computer's layout is ready.
  Seen live in two captures on a scratch layout, each press by `herdr-app do`: one Neovim from two presses with no wait, a hide with the keyboard back in the shell pane and the terminal still listed, Changes with both files, Files from there, an unsaved line kept through a hide and a show, a zoom ended, the two lone cases, a second repo's pane moving the working directory with the first repo's buffer kept, a shell under the labels closed and a Neovim started in its place, a bystander pane and a hand-started Neovim left, whose own socket is under `$TMPDIR`, a second tab with its own Neovim, and that tab's hidden Neovim ended within three seconds of the tab's close with its socket gone.
  Found by reading the final code and shown live before its fix: the mark of a press at work was set after the first wait on Neovim, so with Neovim stopped by `SIGSTOP` two presses half a second apart gave two toasts; the mark is now taken before anything is waited on, and the same two presses give one.
  Left as seen: a Neovim's first frame after its pane opens or is resized is drawn at the old size for a moment, and `&lines` and `&columns` equal the terminal's rows and columns once settled.
  Task 52: the upkeep document names the third mod clone, its lists take the six files of `tabs` and the fourth `cloned_from`, and `move.test.js` holds the move's list to the snapshots this repo holds, the other lists to it, and runs "Set cloned_from.version" in both shells; 4 cases red before the document changed, 203 pass after.
  Not in this build: Checkpoint H's own reruns on a fresh capture, its review and its commit.
- 2026-12-08 (test, Checkpoint H): the unit loop passed in its six folders, 242, 37, 126, 126, 203 and 99, and 127 in `mods/tabs-nvim` once it had the case below, with the one skip in `upstream` as it stands.
  The load check passed for the four mods and started no Neovim, `herdr-app status` named `Ranch` and no error, no `*.error` file was there, and `shellcheck` had no finding.
  The first grep and the link check, in bash and in zsh over 37 relative links in the 10 tracked Markdown files, printed nothing; the second and third greps each gained one line, and neither names the layout by an old name.
  `diff` of the shipped `tabs/main.js` against the clone's showed the import line, the import of `nvim.js`, `init(_props, cx)` and the nine lines of the command loop, and no other line; the six snapshots are the shipped files' bytes by `cmp`.
  The `grep` for `remote-send` printed nothing, nothing under the mods or the layouts is named `-edited`, and `git diff -- herdr-app/layouts/Ranch.json` printed nothing, its `cksum` `2213421775 4327` before the runs and after them.
  On a fresh scratch Neovim the install line's three starts each ended with 0, in 18 seconds, 41 plugins each at its pin, six tools of mason, 26 parsers, no `mise` folder, the binary of `markdown-preview.nvim` there, and both `cmp` silent.
  The health text named no error and no warning, `nvim/tests/view.test.lua` passed its 13 cases and `nvim/tests/herdr.test.lua` its 44, and the format check and the `grep` for AI helpers printed nothing.
  Found there: `nvim/lazy-lock.json` is not HEAD's bytes, as the owner's `:Lazy` wrote it at 12:39 of the day with six pins moved, LazyVim, SchemaStore.nvim, gitsigns.nvim, nvim-treesitter, snacks.nvim and trouble.nvim; its `cksum` reads `3748656336 3917`.
  So the two test files were run a second time with the scratch plugins at HEAD's pins, and passed 13 and 44 there too.
  The mutation checks, on a scratch copy of the mod's folder, 40 changes of one rule each: the quoting's 19 each failed a case, and 20 of the press decision's 21.
  The one that passed every case looked at a Neovim that did not answer in time before one that is lost; a new case of `model.test.js` holds the order, red against that change and green against the code, so the folder has 127 cases and all 21 now fail one.
  The presses of Tasks 49 to 51, on the final code, in a fresh capture on a scratch layout, each by `herdr-app do tabs-nvim.files` or `tabs-nvim.changes`.
  Task 49: the folder of sockets, set to 755 before the press, read `drwx------` after it, and a stale socket was replaced; one labeled terminal, its pane at the right with the keyboard in the explorer, the working directory the top of the repo, and the header "Files" with the folder's name; a Neovim started with `--clean` on the tab's socket and label gave "This Neovim has no herdr module: see nvim/README.md." and kept its pane.
  Task 50: two presses with no wait gave one Neovim; a press of Files from Neovim's pane hid it, with the keyboard back in the shell pane, the terminal still listed and the socket still answering; Changes showed it again with both changed files; Files from there showed the explorer and hid nothing; a line typed and not saved was there after a hide and a show, with the file on disk as it was; and a press with the tab zoomed on the shell pane ended the zoom.
  Task 51: a shell under the tab's label was closed and a Neovim started in its place; a bystander pane and a hand-started Neovim on a socket of its own were live after every press; a press from a second repo's pane moved the working directory to that repo's top, with the first repo's unsaved buffer kept; a second tab got a Neovim of its own, and closed with it hidden, no labeled terminal and no socket was left a second after.
  The two lone cases: a hide gave "Neovim is this tab's only pane, and hiding it would close the tab." and the pane stayed, and Changes was shown in Neovim's own folder.
  Sixteen shots were read, each state above but the two that stage: whole, which the reader shows at some 0.7 of its size, or as a cut of the work area at some 0.9, and the text was plain in each.
  Seen again, and left as the build's entry has it: the first shot after a start showed Neovim drawn at 120 by 40 in a pane of 80 by 53, and the next one had it right.
  One slip of the run, with no part in what was read: the `--clean` Neovim was first started by `hc run` with no `--bg`, which waited as a shell does until it was stopped, and its terminal had this session's as its parent.
  Afterwards the scratch layout and the clicks the app wrote for it, both captures, every Neovim and socket, the scratch Neovim, the scratch copy and the shots were removed; the shown space, the pane with the keyboard, the layout, `herdr-app ls`, `hc ls`, the listing of the mods and the layouts, the clicks and `git status` were as before, and `~/.cache/herdr-ranch-nvim/` was empty with no Neovim on `--listen`.
  Removed with them, left by the build: 15 finished terminals of its captures, and one session file and one swap file in the owner's Neovim state, each of a capture that is gone.
  Not undone: the live Neovims ran on the owner's own config and state, so its shada has seen the captures' files.
  No criterion is checked off whole: 44 to 47 wait for the real buttons at Checkpoint I, and the reads above of the press, of a hide that loses nothing and of one Neovim a tab are kept here for it.
- 2026-12-08 (test, Checkpoint H, owner's answer): the test step is approved, the new case of `model.test.js` stays, and `nvim/lazy-lock.json` gets a commit of its own, outside Checkpoint H's.
- 2026-12-08 (review, Checkpoint H): a fresh code reviewer read the checkpoint's diff on five axes and found nothing critical, four things required and five optional; it found no injection, the ignore rules letting through the five files of the mod and the six snapshots alone, and the drift test counting the third clone.
  Required, the wait: `until` counted its steps and not the clock, so with each ask of a Neovim that does not answer taking its two seconds, the ten seconds a start waits for the config were some 210, with every press dropped meanwhile.
  `until` is now a rule of `model.js`, tests first, with the clock and the sleep handed in: it ends once the time has gone by, whatever an ask took.
  Seen live: a Neovim stopped by `SIGSTOP` a third of a second after its press gave "Neovim did not answer." 21.5 seconds after it, ten for the config and ten for the view, and answered again once continued.
  Required, a test: `zoomedElsewhere` without its check of the tab passed every case, and with it a press would end another tab's zoom; a new case holds it.
  Required, the keyboard's pane: a started Neovim has the keyboard before it has its label, so a look in between kept its pane as a shell's, and a hide then gave the keyboard to the tab's first shell pane.
  Seen live for the first half: half a second after a press the new pane had the keyboard and no terminal had the label yet.
  A look now keeps no pane while a press is at work, and a press looks before it starts; five starts from the second of two shell panes each gave it the keyboard back at the hide.
  Required, what fails: `mkdir`, `chmod`, `rm` and `hc label` were not asked how they ended, and a press that threw said nothing.
  Each of the four now ends the press when it ends badly, and a press that ends so says "Neovim: " and what was written, by `failedOf` of `model.js`, tests first.
  Seen live: with a file put where the folder of sockets goes, a press gave "Neovim: mkdir: ~/.cache/herdr-ranch-nvim: File exists", the path written whole, and started nothing; with the folder back, the next press started one.
  Optional, and fixed as it showed live at the first try: a press in one tab with the other tab selected at once opened the first tab's Neovim in the second, under the first's label, as Herdr opens a pane in the shown tab.
  A press now reads the shown tab again before it opens a pane and before it gives the keyboard, and does neither once its tab is left.
  Seen live: three such presses opened nothing and labeled nothing, and a tab left 0.6 seconds after its press got its Neovim in its own pane, with the other tab still shown.
  Seen again on the final code, in a capture of two shell panes on a scratch layout, each press by `herdr-app do`: a start, a hide, Changes with both files, Files from there with nothing hidden, a zoom ended, read in two shots, a second tab with a Neovim of its own, and that tab's hidden Neovim ended with its socket gone 3.5 seconds after the tab's close.
  Not run again: the two test files of `nvim/tests/`, as no line of `nvim/` changed in this step, the three greps and the link check, as no link and no name of a layout was added.
  The mutation checks, on a scratch copy of the mod's folder: of eleven changes of the new rules ten failed a case, and the one that passed, the time looked at before what the last ask gave, has a case now; `model.test.js` holds 137 cases.
  Also held now, each a change the reviewer saw pass every case: a home with a character of four bytes, and a `true` on the standard output of a call that failed.
  `whole` takes a number only when it is written in digits, so `1e21` goes as `v:null`.
  The upkeep document says four where four move together and four live tests run, and this spec's body says, each with its "Corrected" line, that the sweep looks once a second and that lost is a refusal, as the build's entry had them.
  Left as they are, with the reviewer's word: the busy rule asked of `press` with two of its inputs, which keeps the table's first row in the model; the toast of a tab id for a home too long for a socket; `topOf` asked twice in a start; and the view `answerOf` gives, which nothing reads yet.
  Put to the owner, not changed: a Neovim whose socket refuses with its process alive, as one stopped does once 32 calls wait, counts as lost and is ended at the next press; a hidden Neovim that does not answer cannot be shown by a press; `nvim.js` and the two words of Neovim it reads, `E247` and `module 'herdr' not found`, have no test of their own, and the clone no `clone.test.js`; and this spec and the plan carry the usage fix's lines, whose code waits for its own commit.
  `diff` of the shipped `tabs/main.js` against the clone's is as the test step read it, 14 lines, the six snapshots are the shipped bytes, and `layouts/Ranch.json` reads `cksum` `2213421775 4327`.
  The unit loop passes in its six folders, 242, 37, 126, 137, 203 and 99, with the one skip in `upstream` as it stands, the load check for the four mods, and `herdr-app status` names `Ranch` and no error.
  Afterwards the scratch layout and its clicks, the capture, its twelve finished terminals, every Neovim and socket, the scratch copies and the shots were removed; the shown space, tab, pane and layout, `herdr-app ls`, `hc ls`, the listing of the mods, the layouts and the clicks with their `cksum`, and `git status` were as before, and `~/.cache/herdr-ranch-nvim/` was empty with no Neovim on `--listen`.
  Not undone: the live Neovims ran on the owner's own config, so its shada and the two history files of Snacks have seen the capture's files.
  Nothing is committed.
- 2026-12-08 (review, Checkpoint H, owner's answer): the review step is approved, and its four points are answered.
  A Neovim whose socket refuses with its process alive counts as lost, as built, and gets no task: it takes some 32 calls that wait, a press sends one, and the wait of a start is held to the clock now.
  A hidden Neovim that does not answer gets its pane at a press, then the toast: the plan's Task 58, before the two buttons, with the press table's row written at that task.
  The clone's `clone.test.js` comes with Task 53, when the clone's own lines are the buttons' too.
  The usage fix's commit lands before Checkpoint H's, and this spec and the plan go whole with Checkpoint H's.
- 2026-12-08 (ship, the usage and context readout fix, approved the same day): two commits, `bc29e93` with the six files staged by name and `8d7802b` with `usage/statusline.test.js` alone, and no push.
  Three fresh readers, of the code, of its security and of its tests, found nothing critical; what they found was run again here before it was believed.
  Fixed in the ship, tests first, and so read by no reviewer: at 100% the feed's own window stands with the tokens past it, where 210k tokens beside a window of 200k read "210k of 210k"; the judge's tie on the write time has its case; one case runs the real script and the judge behind it, red on the script as it was and red on the judge as it was; a machine without the script or `jq` skips with its reason; two more windows hold the half percent each way; and the case of the bad session ids looks for the escaped file where it would land.
  Five changes of the new lines, one at a time in a scratch copy, each fail a case.
  At the owner's yes, the script once more: a run whose `cost.total_api_duration_ms` is less than the one kept writes nothing and keeps the lower number, so the session writes at its next answer.
  Before it, in a scratch home, an idle session's time back at 0 wrote its 82% over a busy one's 14%, with the time of the write; the case of the falling time looked only after the next answer, and now looks after each run, red on the script as it was.
  What it costs: an answer that comes in the same run as the fall is not written, and the next one is.
  `/clear` is not the way there in Claude Code 2.1.340: it gave this session a new id, the old one's transcript ending at 19:27:40 and the new one's time starting from 0, so such a session is seen for the first time.
  The script from before this change is `~/.cache/herdr-usage/statusline.sh.limits-fix`, the same bytes, and the new one's copy beside it is `statusline.sh.rise-fix`; `shellcheck` has no finding on it.
  The owner's other answer: the script stays outside this repo, and `README.md` says under Windows that the copy inside WSL must be that of 2026-12-08 or later, as the new judge with an older script lets any idle session's old reading win; the line goes with Checkpoint H's commit.
  The unit loop after both commits: 242, 38, 128, 137, 203 and 99, and the two commits' tree by itself, with no file of Checkpoint H, 408 in the three folders they touch, 179 in `upstream` and 99 in `e2e`, none failed.
  Seen live in a shot at the ship: 5h 29% and Week 22%, the feed's own numbers, and the feed written two seconds before a look after the script's change.
  Found and left: a held reading is not held to the clock again once taken, so a clock set back keeps later writes out until it passes; the script keeps a session's number before the feed's rename, so a run stopped between the two loses that answer's reading until the next; the case's `run` does not look at the script's status; the rename and the sweep of old temp files have no case; and a window the feed does not name is still made up from tokens past it at 100%.
  Seen and not touched: the Stop hook of `~/.claude/settings.json` calls `powershell`, which this Mac does not have, and fails at every stop.
- 2026-12-08 (ship, Checkpoint H): three fresh reviewers (code, security, tests) read the checkpoint's diff, the ten tracked files by `git diff` and the two new folders whole, with nothing asked of the live app, no pointer check and no restart check.
  Nothing critical, and nothing high or required from the code review or the security review.
  The tests review has two things high, both of `nvim.js` with no test of its own, which the review step had put to the owner; nothing is changed for them here, so the commit is the code the review step left, and both are put to the owner again below.
  High (tests), seen by running: each of 18 mutations of `nvim.js` in a scratch copy passes every case.
  Among them are a press that never ends its work and one that never marks it, both looks at a tab that is left, `--remote-send` in place of `--remote-expr`, the gate of a refusal turned so that `rm -f` takes a live socket, `must` letting a failure by, the label not set, the folder of sockets set to 755, and an error of syntax.
  Its decisions are held through `model.test.js`; its calls, their order, their guards and what they hand on are held by the live presses of the build, test and review steps alone.
  The reviewer ran `nvim.js` against a stand-in for `herdr` in a scratch folder, 19 cases, and each went as this spec has it but the one of a control character below; a test in Node can be had the same way, or by handing the herdr calls to `tabNvim`.
  High (tests), read: nothing asks a real Neovim for the words the mod reads of it, `E247` for a socket that is missing or stale, `1` for `1`, `true` once the module is loaded, the answer of `getcwd()`, and `module 'herdr' not found`; `model.test.js` holds them as strings written by hand.
  Proposed for both: Task 58, the first task that edits `nvim.js`, takes them as its tests-first step, as the mod is in no layout until Task 56.
  Medium (tests), seen in that run: with a control character in the folder's name at a start, the pane is opened and labelled before the toast, where the body has "nothing else happens".
  Medium (tests): the command loop of `main.js` has no case, and four mutations of it pass, as `herdr-app check` ends at `checking()`; and the numbers of the clock in `nvim.js`, two seconds a ping, five for a pane, ten for the config and ten for a view, are held by no case, where `until` is.
  Low (tests), each a mutation of `model.js` that passes: a character of three bytes counted as two in the length of a socket's path, a line or a column of exactly 1 refused, which nothing calls until Phase I, `trim() ===` made `includes` in the reading of an answer, and the words of two toasts.
  Test quality: `CWD`, `PING` and `READY` are held equal to their own words; a case of `nvim/tests/herdr.test.lua` waits 100 ms by the real clock and passes when the second event is late; and `TAKEN_TOGETHER` of `drift.test.js` leaves `tabs` out by hand, with nothing to fail if it is not put back at the next uptake.
  Low (security), accepted: a press runs `git` in the folder the pane names, as a shell prompt and the shipped Changes panel do.
  Info (security): `mkdir`, `chmod` and `rm` take the path with no `--`, and `socketOf` does not ask that the home begins with `/`, with no way to either as the home is the app's; a terminal's label can be written by any process of the same user, which can end a terminal already; the socket is `srwxr-xr-x`, and its folder, `drwx------`, is the guard; `vimString` lets U+0080 to U+009F and U+2028 through, and the title shows the first as `<9b>` and the like; what Neovim writes of an error reaches a toast with its control bytes, as text; and `upstream/mods/tabs/` is Herdr's own source, as the two snapshots before it are, its licence to be read before a push to a public place.
  Seen to hold by running (security): no shell is on any path of data, each `exec` an array; `socketOf` gives nothing for each hostile id tried, `..`, a `/`, a leading `-`, a space, a newline and a NUL among them; 14 hostile strings came back byte for byte through a real `--remote-expr` of a Neovim with no config, with no file made, and one was made with the quoting taken out; the title made harmless `%{system()}`, `%!`, the escapes and U+202E; and the new lines of `.gitignore` let in the eleven new files and no type file, state or other file.
  Optional (code), seen against a stand-in for `herdr`: the pane to end a zoom on is read as a press begins and used after its waits, and `pane.zoom` is a switch, so a zoom the owner ends by hand in between is put back, and the new Neovim opens behind it; and a Neovim taken up with no label, as a reload in the middle of a start leaves one, has no zoom ended for it.
  Optional (code), read: the sweep ends a tab's Neovim at one look that misses its tab, and never asks again for one it could not end; and a Neovim that answers with an error of Lua and no `herdr: ` in it gets "Neovim did not answer."
  The code reviewer's word on the owner's answer of the review step, read and not run: a refusal counts a socket whose file is gone too, so a file removed by hand has the next press end a live Neovim with what it has not saved, and `program.key` of a terminal tells a live Neovim from the shell Herdr puts in its place.
  It is put to the owner again, to be answered before Task 56.
  Nits (code): `look()` of a press runs outside its `try`; a `cx` gone stale in a press is said in a toast; the comment of `GO_MS` says two seconds over ten; one line of 280 characters in `find`; a comment of `model.js` not wrapped; the body's line of a failed label says "no Neovim is started" where one is up with no label and is taken up at the next press; the plan's note of Phase H still has the sweep "whenever the spaces change"; and the upkeep document has "the three versions" once where it means four.
  Run at this step, before the commit: the unit loop passes in its six folders, 242, 38, 128, 137, 203 and 99, with the one skip in `upstream` as it stands; the load check passes for the four mods; `shellcheck` has no finding; `herdr-app status` names `Ranch` and no error, with no `*.error` file; and the first grep, the link check and the greps for `remote-send`, for `-edited` and for AI helpers print nothing.
  `diff` of the shipped `tabs/main.js` against the clone's is the 14 lines the test step read, the six snapshots are the shipped bytes by `cmp`, and `layouts/Ranch.json` has no diff and reads `cksum` `2213421775 4327`.
  On a fresh scratch Neovim at HEAD's pins the 41 plugins are each at their pin, both `cmp` are silent, the health check names no error, both test files pass and the format check prints nothing; it is removed by its line.
  Looked at before the commit: no Neovim on `--listen`, `~/.cache/herdr-ranch-nvim/` empty, no scratch Neovim and no capture in `$TMPDIR`, `herdr-app ls` and `hc ls` with the owner's three spaces and three terminals alone, no probe, scratch layout or `-edited` name among the mods and the layouts, and `git status` with the eleven changed files and the two new folders.
  Seen and left: `herdr-app ls` keeps four captures of earlier steps among its recent spaces, their folders gone; and `$TMPDIR` keeps three shots of earlier steps, of 2026-12-03, 2026-12-07 and this morning.
  The commit carries the five files of the mod, the six snapshots, `upstream/drift.js`, `drift.test.js` and `move.test.js`, `.gitignore`, `README.md`, the upkeep document, the two files of `nvim/`, this spec and the plan, each staged by name; `nvim/lazy-lock.json` is not in it, and nothing is pushed.
- 2026-12-08 (ship, Checkpoint H, owner's answer): the ship is approved, three of its findings are carried into Task 58, and the rest stay logged above and left, with no new task.
  The test of `nvim.js` of its own goes to Task 58 as its first step, before any other line of that file is changed: the task is the first to edit it.
  The words the mod reads of a Neovim are asked of a real one there too, in `nvim/tests/herdr.test.lua`.
  A Neovim that still runs is never ended as lost, in the same task, whose rule is the same row of the press table: one that still runs and is refused is as one that does not answer, given its pane and the toast, with nothing closed.
  This takes the place of the answer of the review step, that a refusal with the process alive counts as lost; what tells a running Neovim from the shell Herdr puts in its place is seen live at the task before the rule is written, and the press table's row is written there.
  Logged and left: the pane opened before the toast for a folder with a control character, the command loop and the numbers of the clock with no case, the four low mutations, the three points of test quality, the low and the info of the security review, the four optional points of the code review, and its eight nits.
  Task 58 is M now, and names a test file of `nvim.js` and `nvim/tests/herdr.test.lua` among its files.
  The commit of Checkpoint H is `e2f747d`, on `main`, not pushed; this entry, the plan's line for it and Task 58's new lines are not in it, and wait for the next commit of the two documents.
- 2026-12-08 (Tasks 58 and 53 to 57, Phase I's build, approved 2026-12-09): the three ways in are built, and `Ranch` shows Neovim in place of its panels.
  Task 58, the test of `nvim.js` first: `nvim.test.js` runs the file in Node as it is, no line of it changed for the test, with a stand-in for the `herdr` module that a resolve hook of `node:module` puts in its place, a made-up window, and a clock that moves only as a press waits.
  The 18 changes of Checkpoint H's ship are not written down beyond the ten its entry names, and their list is in a transcript under `~/.claude/projects`, which is not read: 40 changes of this build's own, the ten among them, were run in a scratch copy, and 39 fail a case.
  The one that does not, a Neovim looked for in a space of another machine, changes nothing that can be seen: a tab's id there carries the machine's name and a `/`, and names no socket.
  Three first failed no case and each got one: a pane kept while a press is at work, a restart that does not wait for the end, and a start that takes up a terminal that is ending.
  The words the mod reads of a Neovim are asked of a real one in `nvim/tests/herdr.test.lua`, by `--remote-expr`: a ping, whether the module is loaded, its folder, a socket that is not there, a Neovim with no config, and one ended with its socket left.
  Both faults were seen live on Checkpoint H's code before the rule changed, in a capture on a scratch layout: a hidden Neovim that did not answer got the toast and no pane, and with its socket's file removed one press ended a live Neovim that held a line not saved.
  Seen there: Neovim 0.12 runs as two processes, the one a terminal has in front and the server it starts, `nvim --embed --listen`, which answers the socket, so a Neovim is stopped for a check by its server.
  Seen there, by a probe mod: `terminals()` gives `program.key` `nvim` for a Neovim shown, hidden, stopped and with its socket's file removed, and `shell` for a shell under a Neovim's argv.
  So lost is a labeled terminal not started as a Neovim on the tab's socket, or one whose socket refuses a call while a shell runs in it; a program not known is not lost.
  A lost terminal as Herdr's core leaves one was not staged, as that takes the core down: a program named `nvim` that is a shell stood in for it.
  On the new code: the shell is ended and a Neovim started, a hidden Neovim that does not answer gets its pane and the toast some 2 s after the press and has its unsaved line when it goes on, a shown one gets the toast alone, and one whose socket's file is gone is given its pane and the toast, shown or hidden, and is not ended.
  One thing follows and is left: the mod cannot reach a Neovim whose socket's file is gone ever again, and each press says so until the owner closes its pane.
  Task 53: `lights` in `model.js` gives the two buttons their light and their dim, and `main.js` calls a press from a click through `cx.spawn`, as the context of a click is good for that call alone.
  `clone.test.js` holds `main.js` to its snapshot by a diff of their lines, with the clone's own lines and the snapshot's lines they stand in place of each written out, and fails in a scratch copy where one line of the snapshot's is changed in the clone.
  By `drive.sh` in the capture: a click on Files starts Neovim and lights Files, a second hides it, Changes lights Changes alone, a view changed inside Neovim and a closed pane move the light within 0.9 s, a click or a drag on a button moves no tab and no window, and the tabs, the `+` and a drag of the bar do as before.
  A tab of a mod alone has both dim, no hover, and a click gives "This tab has no folder to open Neovim in." and no pane.
  The shots were compared pixel by pixel by a scratch script over the bitmaps `sips` writes, as no compare tool is on `PATH`: with Files lit, with Changes lit, and at a narrow window with six long tabs, the clone's bar and the shipped bar on `Ranch` differ in no pixel, and both dim differs in the two buttons' own pixels alone.
  The compare found a fault of this build's first cut: a hover taken off a dim button with `.when` stayed drawn on the button after the tab changed under the pointer, and the hover is now always there and paints nothing while dim.
  Ten changes of `lights` fail a case, three of them only once a case was added.
  Task 54: `keys.json` gained the two lines by one copy of a scratch file, `diff` of the kept copy shows them alone, no `keys.error` came, and `herdr-app commands` is the same bytes before and after.
  The file was Herdr's own until then: byte for byte one of the four default key files the program of 0.1.21 holds, the one with 58 keys in `global` (open question 7).
  `drive.sh type` does not drive the palette, by its own list, so `FILES` was typed there with `key shift`, five keys, each sent after the status listed the palette open: the palette's box differs before and after in the text cursor's 108 pixels alone.
  A real `cmd-e` and `cmd-g` do as the clicks do, from the shell's pane and from Neovim's, where the same key puts Neovim away and the other goes to its view; the capture had no agent, and its shell's pane stood for one.
  On `Ranch` before Task 56 each key gave Herdr's toast, "tabs-nvim.files failed", "unknown command", for more than six seconds, and so will each in any layout with no `tabs-nvim`: put to the owner.
  Task 55: `link.js` asks the link decision of `model.js`, asks `test -f` for the file, and hands the click to the shown tab bar through the mod's `localStorage` and the command `tabs-nvim.open`, as a link handler has no view and no context to wait with, and the tab bar holds the one flag that keeps a press and a link from running at once.
  So `main.js`'s loop hands every command to `nvim.js`, shorter than it was, and `nvim.js` runs a press or a link by the same steps, a link with no view, which never hides, and with its folder from the clicked terminal.
  `link.test.js` holds `link.js` with the same stand-in.
  The endings are this build's list, `svg` among the pictures by the spec's word, though it is text: put to the owner.
  By `drive.sh cmdclick` in the capture, the paths printed with a folder part, as a bare name is no link: `./staged.txt:2:1` opens at 2:1 with the keyboard in Neovim, hidden, shown, with the keyboard already in it on Files, and with none started; `./sub` opens a Finder window and `./pic.png` Preview, as each did on `Ranch` before the rule; `./gone.txt:3` opens nothing.
  A window an app opened is tiled beside Herdr's by AeroSpace and the terminal's lines move, so the lines were printed again and held to the first shot, pixel for pixel, before each click.
  One fault of Phase H was found by a click and fixed at its root, tests first: `open` failed with E325 on a file whose swap file an ended Neovim had left with unsaved work, which the checks of Task 58 had left, and the mod then said "Neovim did not answer." and gave no keyboard.
  `open` now reads the file in first and takes E325 for what it is, the file read in and the swap file kept, so the file opens, and Neovim shows its own words on the swap file; two cases hold it, and fail with the line taken out.
  A swap file with nothing unsaved in it Neovim removes by itself, and one of a Neovim that still runs it passes by with its own notice.
  Changes run in a scratch copy: 31 of the link decision, 14 of the link's work in `nvim.js` and 13 of `link.js`, each failing a case, two of them only once a case was added; and the lists of Task 58 again, 14 of 14, 10 of 10 and 38 of 39, the same one over.
  `herdr-app check` passes with the rule and `link.js`, `grep` finds no `remote-send`, and `layouts/Ranch.json` kept its `cksum` while the rule came in with the scratch layout shown, whose root named the mod.
  Task 56: the three places were made with `jq` in a scratch file and copied over once; `git diff` shows them alone, `cloned_from` as it was, no error and no `-edited` name.
  The app itself then wrote the layout's file of clicks, without the two clicks of the panel, as Task 40 saw; nothing of this work wrote there.
  A shot with Neovim hidden and the earlier shot of `Ranch` with the same pane differ right of the sidebar in the scrollbar's thumb alone, and on `Ranch` the two keys, a Cmd-click and both lights do as in the scratch layout.
  `shared.json` kept its `cksum` through the edit, `2687582451 3775`, and `workspace.panels` is as it was; it changed once the capture was closed, by the app, which drops a closed space's color and title.
  Task 57: the upkeep document names the three places and reads a release's default keys, the card sidebar spec has its one line and its entry, both read `Status: done`, and the `README.md` has its point on Windows.
  The link check and the first grep print nothing, the second adds no line, and the third adds four, each the path `docs/ranch/` or `../ranch/` and none the layout's name.
  The unit loop passes in its six folders, 242, 38, 128, 261, 203 with its one skip as it stands, and 99; the load check passes for four mods, two with the warning of stranded timers as before; `shellcheck` is clean; both Lua test files pass on the scratch Neovim, 49 cases and the view's, and the format check prints nothing.
  Slips of this build, each put right: `layout.switch` run once with no name went on to `terminals`, and `Ranch` was shown again at once; the case that takes the line out of `open` ran on the tracked file, as the scratch config reads it by a link, and the file was put back from its copy; a first cut of the fix said a line of its own and was cut down to Neovim's.
  Not staged for this build and kept across its tasks, against the plan's one task each: the scratch layout and the capture, removed at Task 56 and at the build's end.
  Removed, each looked at: the scratch layout and its file of clicks, the probe mod, the capture by its line, with its hidden Neovim ended by the mod's own sweep within 3 s of the close, the two swap files of the capture still in the owner's Neovim state, the scratch Neovim by its line, and the two scratch folders in `$TMPDIR`.
  Left: `${TMPDIR:?}/keys-before.json`, for the test step's `diff`; and what the owner's Neovim keeps of the capture's files in its history.
  The window was put back on `Ranch`, on the owner's space `.config` and its pane, and read there; some minutes on it showed the owner's space `usage-checker`, by no command of this work, and was left so.
  `~/.cache/herdr-ranch-nvim/` is empty, `hc ls` lists the owner's three terminals alone, and the front app was set to Zen.
  Nothing is committed, and `nvim/lazy-lock.json` is the owner's and not of this work.
  Approved 2026-12-09 as it stands: asked whether the two keys move to a section of `Ranch` alone, the owner's answer was the approval, so they stay in `global`; `svg` passes as a picture, a link from a tab that is not shown passes, the click is handed over through the mod's storage, and a Neovim whose socket's file is gone is left to the owner's hand.
  Checkpoint I's commit carries the files the build added beyond its list, as the plan now says.
- 2026-12-09 (test, Checkpoint I): the unit loop passed in its six folders, 242, 38, 128, 261, 203 with its one skip as it stands, and 99, and 268 in `mods/tabs-nvim` once it had the cases below.
  The load check passed for the four mods, `herdr-app status` named `Ranch` and no error, no `*.error` file was there, and `shellcheck` had no finding.
  The first grep and the link check, in bash and in zsh over 40 relative links in the 10 tracked Markdown files, printed nothing; the second grep added no line and the third six, each a path or the name of the folder of sockets and none the layout's name.
  The lines of Commands for the amendment: `git diff` of the layout shows the three places alone, `diff` of the shipped `tabs/main.js` against the clone's shows the imports, `init(_props, cx)`, the command loop, the read of `lights` and the two buttons' press and light, the six snapshots are the shipped bytes, `grep` finds no `remote-send`, `diff` of the kept copy of `keys.json` shows the two lines, and nothing is named `-edited`.
  On a fresh scratch Neovim the install took 18 seconds: 41 plugins each at its pin, six tools of mason, 26 parsers, no `mise` folder, the binary of `markdown-preview.nvim`, both `cmp` silent, a health text of 34 lines with no error and no warning, the format check and the `grep` for AI helpers silent.
  `nvim/tests/view.test.lua` passed its 13 cases and `nvim/tests/herdr.test.lua` its 50, with the plugins at the working copy's pins and again at HEAD's, as `nvim/lazy-lock.json` is the owner's and differs from HEAD in six lines, `cksum` `1007928496 3917`.
  The mutation checks, by a fresh agent on a scratch copy with no link into the repo: 244 changes of one rule each, 97 of the press decision and what feeds it, 38 of the quoting and 109 of the link decision, its 41 endings one at a time and `link.js` among them, and 235 failed a case.
  Of the nine that failed none, six now fail one of five new cases of `model.test.js`, each red against its change and green against the code: a program whose name only begins as Neovim's, every control character from 0 to 31 and 127 in `vimString` and in a link's path, the view of `goExpr` as one Vim string, and a link's path with a letter beyond ASCII kept whole.
  One is no change that can be seen, the `?? null` of `link.js`.
  Two are put to the owner, as each asks what the rule should be: `vimString` and the link decision refuse 0 to 31 and 127 and let 128 to 159 through, and a name with a dot before its last dot, `a..png`, is taken for Neovim though its ending is a picture's.
  The pointer and key checks 18 to 30, by `drive.sh` on `Ranch` in a capture staged and dressed, the coordinates read off a shot before the first click, each read by `hc ls`, `herdr-app status`, an ask of the Neovim through its socket and a shot.
  18 to 20: a click on Files started one labeled Neovim at the right with the keyboard in the explorer at the repo's top and Files lit; a second click hid it, with the keyboard back in the shell's pane, the terminal still listed and the bar the same pixels as before the first click; a click on Changes showed the picker with both files and the diff, Changes lit and Files not.
  21: a real `cmd-e` and `cmd-g`, seven presses from the shell's pane and from Neovim's, did as the clicks do; the capture had no agent, and its shell's pane stood for one, as at the build.
  22: with the picker closed by a key typed into Neovim the light was on Files in the shot 0.14 s after the key, and with the pane closed both were out in the shot 0.07 s after.
  23: a line typed and not saved was there, the buffer still modified and the file on disk as it was, after a hide and a show.
  24: a Cmd-click on `./staged.txt:2:1` opened it at 2:1 with the keyboard in Neovim, shown, hidden and with none started; `./sub` opened a Finder window and `./pic.png` Preview, as before; `./gone.txt:3` opened nothing; the lines were printed again and held to the first shot, pixel for pixel, before each click.
  25 and 28: two clicks sent at once in a second tab, and two keys in a row, each started one Neovim, and the first tab's was as it was left, its unsaved line with it.
  26: a press from a pane in a second repo, from a folder below its top, moved the working directory to that repo's top and Changes showed its file, with the first repo's unsaved buffer kept.
  27: with the tab zoomed on the shell's pane a click on Files ended the zoom and showed Neovim with the keyboard.
  29: a click and a drag begun on a button moved no tab and no window; a click on a tab selected it, a drag of a tab onto the next moved it, the `+` opened its menu, and a drag of the bar's empty part left the window at its place in every sample, as it did on the shipped bar, the window being tiled.
  30: in a tab of the `usage` mod alone both buttons were dim, a hover changed no pixel, and a click on each gave "This tab has no folder to open Neovim in." and no pane.
  States 14 to 19, read at full size or as cuts at full size: the clone's bar and the shipped bar, in a scratch layout of HEAD's bytes shown on the same tab, differ in no pixel with neither lit, with Files lit and with Changes lit, and at a window of 854 points with six long tabs; both dim differs from the shipped bar in 1,901 pixels, all in the two labels.
  The Files view has its tree, icons and git marks and the header "Files", the Changes view both files, the diff and the header "Changes", and with Neovim hidden `main` fills `work-body` with no gap and no line.
  The three toasts: "This Neovim has no herdr module: see nvim/README.md." from a Neovim started with `--clean` on the tab's socket and label, its pane kept, and "nvim was not found." and "Neovim panes open on this computer's spaces only." each from a scratch copy of the mod with one input changed, in a scratch layout.
  Found, and put to the owner: once Herdr's window has been narrow, as it is while a second window is tiled beside it, the explorer's column stays some 6 characters wide after the window is wide again, 40 before, 23 at 29 columns and 6 after, and neither a press, a hide and a show, `VimResized` nor `wincmd =` gives it its width back.
  Seen besides: a tab zoomed on another pane keeps the button of a Neovim behind the zoom lit; a file open in two tabs' Neovims gives the second Neovim's own swap file prompt, in the Changes picker's preview too; and a new tab goes in after the shown one, not last.
  One slip of the run: a tab's place was taken from the order the tabs were made in, so two keys went to the tab of the mod alone and gave its toast twice, with nothing started.
  Restart check 4 was not run: it waits for the owner's go-ahead.
  Afterwards the three scratch layouts and the clicks the app wrote for them, the two scratch mods, the capture and the second repo, every Neovim and socket, 13 finished terminals, the scratch Neovim, the scratch copy and two session files of captures in the owner's Neovim state, one left by the build, were removed; the shown space, its pane, the layout, `herdr-app ls`, `hc ls`, the listing of the mods and the layouts, `shared.json` by its `cksum` and `git status` were as before, and the folder of sockets was empty with no Neovim on `--listen`.
  Left: the shots in `${TMPDIR:?}/ckI-shots` and `${TMPDIR:?}/keys-before.json` until the commit, the two scratch mods' names in the app's `seen.json`, and what the owner's Neovim keeps of the capture's files in its history.
  No criterion is checked off here: 42 to 54 wait for the approval, and 51 for the restart.
- 2026-12-10 (test, Checkpoint I, restart check 4): passes, run last, on the owner's go-ahead of the test step's stop.
  Before it, in a capture staged and dressed, with `Ranch` shown: the first tab's Neovim shown by a click on Files, with `staged.txt` open at 2:1 and one unsaved line, its Files button lit, and the second tab's Neovim started the same way, with `unstaged.txt` and one unsaved line, then hidden by a second click, the first tab shown again.
  `app.restart` gave a new process and a window that answered within two seconds, on `Ranch`, on the same space, tab and pane, with no error, no overlay and no `*.error` file, at 5, 33 and 1718 by 1078 as before.
  The shown Neovim was in its pane, with the same pane id and the same process, its socket answered with `staged.txt` modified and its unsaved line, its title read `Files · staged.txt`, and the shot of the window after the restart shows its pane, the line and Files lit, as the shot before it does.
  The hidden one was as Task 40 found it: its terminal live with its label, the same process, its socket answering with `unstaged.txt` modified and its unsaved line, and no pane in its tab, where a shot shows neither button lit.
  A click on Files in that tab then gave it a pane at the right again, with the buffer and its line, and Files lit.
  What the app listed of the two tabs, the two terminals and the two sockets' answers was the same text before the restart and after it, by `diff`.
  For criterion 51: `ls herdr-app/mods herdr-app/layouts | grep -e '-edited'` printed nothing after the restart, the listing of `mods`, `layouts` and `layouts/.state` was as before it, `layouts/Ranch.json`, `keys.json` and `settings.json` were at their first `cksum`, and `shared.json` holds `workspace.panels` as `["changes","files"]`, as it did.
  `shared.json` itself is the app's and was written by it: it held the capture's space among its colors and titles while the capture stood, and has its first size and another `cksum` now that the capture is gone.
  Seen besides: `herdr-app ls` named `claude-code` as the app of a terminal that runs a shell before the restart and names none after it, the app's own held report of a session that had ended.
  One slip of the run: `drive.sh away` was taken for a move of the pointer off the bar, and it puts Finder in front, so `drive.sh` refused the next click as it should, and `drive.sh front` put Herdr in front again, with no Finder window opened.
  Afterwards both Neovims were quit by their sockets, the capture removed by "Remove a capture", its four finished terminals and the session file the owner's Neovim wrote for it removed, and the owner's space shown again: `herdr-app status` reads as before the check, `hc ls --all` lists the three live terminals and no finished one, the sockets folder is empty, and `git status` lists what it did.
  Left until the commit: the eight shots and the lists of this check in `${TMPDIR:?}/ckI-r4`.
  No criterion is checked off here: 42 to 54 wait for the owner's approval.
- 2026-12-10 (test, Checkpoint I, owner's answer): the test step is approved, and its five points are answered, each with a yes.
  The explorer's column that stays narrow once the window has been narrow is fixed before the review, tests first, the cause found before the fix.
  Control characters U+0080 to U+009F are refused by `vimString` and by the link decision, as U+0000 to U+001F and U+007F are.
  A name as `a..png` passes on as a picture: the ending is what follows the last dot of a name with something before that dot, and a dot file as `.png` stays Neovim's.
  The five new cases of `model.test.js` stay.
  The shell's pane that stood in for an agent's pane in check 21 stands.
  The first three are the plan's Task 59, built before Checkpoint I's review, with the Behavior's lines corrected there where they stand; its Verify stands for a second test step of what it changes, the agent's proposal, the owner's to change.
  Checked off in the plan with the approval: pointer and key checks 18 to 30, restart check 4, states 14 to 19, the mutation checks and the lines of Commands.
  Success criteria 42 to 53 are shown by the entries above, and their box, with 54 and the spec's status, waits for the ship: criterion 48 is seen again once Task 59 has changed the link decision.
- 2026-12-10 (build, Task 59): the test step's three corrections, each with its line of the Behavior corrected first, then its cases red, then its code.
  The explorer's column, seen again first: a case of `nvim/tests/herdr.test.lua` starts the config's Neovim in a terminal 120 columns wide, shows Files, makes the terminal 29 wide and 120 again, and read 23 where it wanted 40.
  The cause, found by a probe on the scratch Neovim before any fix: Snacks makes the explorer's split a window of fixed width, `winfixwidth`; on a screen with no room for it Neovim takes its columns, 23 left at 29 columns, 6 at 12, and 8 at 29 with the keyboard in a file, whose window keeps the 20 of `winwidth`; when the screen is wide again Neovim gives every gained column to the file's window, and Snacks lays the explorer out in whatever width its split has, so nothing gives the 40 back.
  Those are the test step's 23 and 6.
  The fix is at that cause, in `nvim/lua/herdr/init.lua`, and sets no width at a press: the module holds the width the column is meant to have and, at `VimResized`, gives the columns the screen gained to the column first, up to that width.
  The width meant is the one the explorer's layout names, so an explorer opened on a narrow screen has its 40 once there is room, or the one the column was last given while a file's window had more than `winwidth` columns, which tells the owner's drag from a width Neovim made for room.
  A screen that loses columns is left to Neovim, and so is an explorer in a tab page that is not the shown one.
  The guard of the title is now one function for both: should Snacks no longer answer, the column is as wide as Neovim leaves it and the owner is told once.
  Ten new cases: seven red before the fix, one, a screen that only loses columns, green before and after as it holds what is left alone, and two written after the fix, below.
  `nvim/tests/herdr.test.lua` passes its 60, where it had 50, and `view.test.lua` its 13, on a fresh scratch Neovim with the plugins at the working copy's pins; the format check prints nothing and both `cmp` are silent.
  Eight changes of one rule each, in a scratch copy of `nvim/lua`, each fail a case; two of them passed every case at first, and the two cases were written for them, each red against its change: a column squeezed for a split that closed again, and a second window of fixed width beside the column.
  Control characters: `vimString` and the link decision share one pattern, U+0000 to U+001F and U+007F to U+009F.
  A name's ending: the character before the last dot may be a dot, so `a..png` passes as a picture, and `.png`, `a.b.txt`, `a..txt` and `a.png.` are Neovim's; `..png` passes too, as its last dot has a dot before it.
  Six new cases of `model.test.js`, four red before their rule: each code point of U+0080 to U+009F in `vimString`, in the view of `goExpr` and in a link's path, U+007E and U+00A0 kept, `a..png` passing, and the names that stay Neovim's.
  In a scratch copy with no link into the repo, B13 and C09 changed back each fail a case, and so do five changes more: the pattern one code point short and one long, a dot file given an ending, and either check taken out.
  Live, in a capture staged and dressed on `Ranch`, on AeroSpace's workspace 2, with a Finder window opened beside Herdr's as the second window, so Herdr's window went from 1718 to 854 points and back: Files, 40 columns before, 23 at a pane of 29 columns, 40 after; with the keyboard in a file, 40, 8 and 40; Changes, its picker 78 wide before, 27 during and 78 after, as it is a float Snacks lays out from the screen each time, with the explorer under it 40 again.
  A Cmd-click by `drive.sh cmdclick` on `./a..png` opened Preview on it and nothing in Neovim, whose list of buffers was empty before and after; one on `./staged.txt:2:1` opened it at 2:1 in Neovim, so criterion 48 is seen again.
  Found on the way and fixed, as it failed the unit loop: `mods/usage/statusline.test.js` handed the judge limits that reset on the fixture's day, 2026-12-02 at 04:00, and the judge drops a reading 8 days past its reset, so one case failed from 04:00 today on, at each of six runs; the test's limits now reset after the run, and the folder passes its 128.
  The unit loop passes in its six folders, 242, 38, 128, 274, 203 with its one skip as it stands, and 99; the load check passes for four mods; `shellcheck` is clean; `diff` of the shipped `tabs/main.js` against the clone's is the same 25 lines, the clone's file not written since 2026-12-08; `layouts/Ranch.json` is `3191916382 3452` as before; and the `grep` for `remote-send` prints nothing.
  `nvim/README.md` has a part on the column, beyond the task's list of files.
  One slip of the run: the first Finder window opened on workspace 1, beside the owner's browser, as the switch to workspace 2 had not taken; it was moved to workspace 2 at once.
  Afterwards the capture is removed by its line, its Neovim quit by its socket, its two finished terminals and the session file the owner's Neovim wrote for it removed, Preview quit, the Finder windows closed, the owner's space and workspace 1 shown again, the scratch Neovim removed by its line and the scratch copies gone: `herdr-app status` and `hc ls --all` read as before the check, the folder of sockets is empty, and no Neovim runs on `--listen`.
  Left until the commit: the shots in `${TMPDIR:?}/t59-shots`.
- 2026-12-10 (build, Task 59, owner's answer): the build is approved, and its three points are answered, each with a yes.
  The fix of `mods/usage/statusline.test.js` is a commit of its own, made at the ship before Checkpoint I's, as the usage fix of 2026-12-08 was.
  The part of `nvim/README.md` on the explorer's column stays.
  `..png` passes as a picture, as built: its last dot has a dot before it.
  The guard shared by the title and the column, and the two things the fix leaves to Neovim, an explorer in a tab page that is not the shown one and a column squeezed for a split with no change of the screen, stand as built.
- 2026-12-16 (review, Checkpoint I): a fresh code reviewer read the checkpoint's diff on five axes and found nothing critical, four things required, two optional and three nits, and `mods/usage/statusline.test.js`, the commit of its own, it approved.
  Each was seen here before it was believed, and each fix had its case first, red on the code as it was.
  Required, a shell that is a person's by now: Herdr puts a shell where a Neovim was lost, and a Cmd-click on a path in that very shell ended it and opened nothing, and took the tab with it when that was the tab's only pane; a press ended it too while another program ran in it.
  Seen on a core of its own and then in a capture: Herdr does so after a crash of Neovim as after a restart, at the same address, with the tab's label kept and the shell's own words in place of Neovim's, so a crash is enough to leave one.
  Such a shell is left now, its label taken off and a Neovim started beside it, when the link was clicked in it, when another program runs in it, or when it is the tab's only shell; one at its prompt beside another shell is replaced as before, and so is a hidden one.
  This changes the press table's row for a lost one, which the owner settled on 2026-12-08, so it is put to the owner.
  Required, the window of a linked file: `open` read the file in before it had a window, so the window had none of the options its type sets, as the wrap and the spell check of a Markdown file or the folds of a Lua file: of 11 types 10 differed from `:edit`, and none does now.
  Required, a line taken for a modeline: a file whose last lines hold one as `vim: the editor`, or `any fruit, ex: apples`, opened nothing, and the toast said that Neovim did not answer; it opens now, and Neovim's own words on the line are told.
  Required, the explorer's column, the fix of Task 59: the width was still lost with a window under the explorer and the file, with two files side by side, and on a screen of 21 to 25 columns.
  Of 344 pairs of a width, a layout and a place of the keyboard 136 lost it, and none does now; over the same 40 random walks of 60 steps it was lost in 1210 steps on the code of `e2f747d`, in 450 as Task 59 built it and in none now.
  Two files side by side are alike again after such a change, where they stood 23 and 55 columns wide.
  Optional, fixed: with the explorer alone in its tab page a linked file left the column at 59 of 120 columns, and it stayed so; it has its 40 now.
  Optional, fixed: nothing held the three places of `layouts/Ranch.json`, nor the link rule of `tabs-nvim/mod.json`, and each could be lost with every test green; `drift.test.js` holds them now, and that the shipped `files` and `changes` stay out, and six ways to lose one each fail it.
  Nit, fixed: the title heard `VimEnter` with no need, as it is the same without it over 22 ways to start on a file.
  Nits not of this diff, fixed along the way: Replace mode stayed on after a press or a link, where Insert mode ends; and with its command-line window open, where Neovim opens nothing, the toast said that it did not answer.
  `answerOf` now tells the error Neovim names, and "Neovim did not answer." is said of a call that was refused or did not end in time, and of no other.
  Nit, left: a button is not dim for the moment a new shell pane has no folder yet, and a press in that moment says that the tab has no folder.
  Fixed beside these: "What each clone changes" of the upkeep document had no line for `tabs-nvim`, so an uptake would have shown nothing of that clone, and `move.test.js` holds now that the block names each; and `README.md` said of a WSL without this repo's `nvim/` that the toast misses `nvim`, where it misses the module.
  Written and taken out again: a rule for a Cmd-click inside Neovim's own pane, on the belief that its terminal names the folder Neovim was started in; Herdr hands such a click over with the folder Neovim is in now, so the file opens there with no rule.
  Corrected in this spec, each with its line: a lost Neovim and its two rows of the press table, the toasts, the column, a linked file's window, and the command loop, which `main.js` has of its own too and criterion 43 left out.
  Then a simplification pass: two lines of the fixes went again, as no case could tell the code without them from the code with them.
  In scratch copies 30 changes of the mod's new lines each fail a case, and so do 31 of 32 of the module's; the one that does not, the keyboard put in the file's window after the file is shown and not before, changes nothing that can be seen.
  Neovim 0.12.6 itself ended under the walks, in 1, 4 and 1 of the 40 on the three versions and in 1 of 24 walks more, in the drawing of its screen by three of the four crash reports that macOS wrote: it is none of this work, as it came on the code of `e2f747d` too.
  In the capture, by `herdr-app do`: the Neovim killed as a crash ends one, and the idle shell beside another replaced at the press; killed again and `sleep` run in its shell, which ran on with its label off and a new Neovim beside it; and killed once more as the tab's only pane, where the shell and the tab stayed and the new Neovim opened beside it.
  And by three Cmd-clicks of `drive.sh`, at the owner's go-ahead: in Neovim's own pane, its folder moved to another repo before, where the file opened at its line and the folder stayed; in the shell a crash left beside another, which lived on, the file in a new Neovim beside it and its window wrapped and spell checked as a Markdown file's is; and in such a shell alone in its tab, where the tab stayed too.
  Two slips of that run: the first three clicks opened nothing, as the paths on the screen named no file from the folder the shells came up in, so they passed as they should and were run again; and before the go-ahead Herdr was brought to the front once while the owner read on another workspace.
  Run on the repo as it stands: the unit loop in its six folders, 242, 38, 128, 293, 205 with its one skip as it stands, and 99; the load check for the four mods; `view.test.lua` 13 and `herdr.test.lua` 75, on the owner's pins and with the owner's files of `nvim/`; the format check of the Lua; the first grep and the link check, in bash and in zsh.
  Run again on the tree the two commits will make, without the owner's three files and on the pins of `HEAD`: all of it the same.
  Checkpoint I's commit carries `upstream/drift.test.js` and `upstream/move.test.js` too, beyond the plan's list.
  The reviewer removed 25 crash reports that macOS had written of its own scratch Neovims, and those of the walks here are removed too.
  Afterwards the capture, its Neovims, its eight finished terminals and the session file the owner's Neovim wrote for it are gone, and so is every scratch copy, scratch Neovim and shot of this step; `herdr-app status` reads as at its start, `hc ls --all` lists the owner's three terminals, the folder of sockets is empty and no Neovim runs on `--listen`.
  Not undone: the live Neovims ran on the owner's own config, so its shada and the history files of Snacks have seen the capture's files.
  Nothing is committed.
- 2026-12-16 (review, Checkpoint I, owner's answer): the review step is approved, and its two points are answered, each with a yes.
  The press table's changed row for a lost Neovim stands: a shell that is a person's by now is left and a Neovim is started beside it, and an idle one beside another shell is replaced as before.
  Checkpoint I's commit carries `upstream/drift.test.js` and `upstream/move.test.js` too (plan, Checkpoint I).
  For the ship's cleanup, beside what the entries above leave until the commit, each looked at first: `${TMPDIR:?}/ckI-cmp.py`, and the empty folders `data/ckI-tabs-a`, `data/ckI-tabs-b` and `data/nvim-probe` under `herdr-app/`, left by scratch mods of this phase.
- 2026-12-17 (ship, Checkpoint I): three fresh reviewers (code, security, tests) read the checkpoint's diff, the twenty files of its commit and `mods/usage/statusline.test.js` for the commit before it.
  Code, required, fixed: a float that has the keyboard, as lazygit's or `:Lazy`'s, stayed over the file or the view a call showed, so what the call showed was hidden.
  `go` and `open` now hide that float first, and a terminal in it runs on; the window a file goes to is kept, as zen's is, and so is a picker's.
  Code, required, fixed: which-key waits for the next key of Visual and Operator-pending mode in an event of its own, in which no other event is heard, so a call then read the file with no type, no syntax and no language server, and left the title as it was.
  Each call is now done in an event of the module's own, which hears them.
  Code, optional, fixed with it, as the tests reviewer found it too: Visual and Select mode stayed on, so a selection stretched to the place opened, and an operator waiting for its motion took the next key typed in the file opened.
  Each call now ends those modes first.
  Code, required, and a nit of the security reviewer's, fixed: `find` decided on the terminal as it was read before the ping, so a program the person started in a lost Neovim's shell while the ping was out was ended with it.
  The terminal is read again after the ping, and the stand-in of `nvim.test.js` now gives copies of the terminals, as Herdr does, where its live objects hid this.
  Tests, required, fixed: Noice checks once a second that `vim.notify` is its own and says so through the test's hook when it is not, so a case that ran that long kept a notice too many; the hook is now Noice's own to Noice.
  Tests, required, fixed: the test of the layout's link rule passed with the rule taken out, made a URL's, cut to pictures, matching nothing, with no pattern, `true`, or a place; it now holds the rule whole, and each of the seven fails it.
  Tests, required, fixed: no case held `lone`, so a press could have parked a Neovim alone in its tab and closed the tab, and the sweep would then have ended it with what it had not saved; a case of `nvim.test.js` now holds it.
  Each new case was red before its fix and green after, and each part of each fix, taken out alone in a scratch copy, turned its cases red: the event of the module's own, the end of the modes, the hide of the float, the window it keeps, and the read after the ping.
  Security, critical, outside this commit's files, answered by the owner below: a Cmd-click on a path in a file tree somebody else wrote runs code of that tree through the owner's Neovim and git config, by four routes.
  First, the linter runs `markdownlint-cli2` in Neovim's working folder, and it runs the code a config file there holds or names.
  Second, a bare repo set out in the file's folder runs its `core.fsmonitor` once git runs there for the file, as `git/config` sets no `safe.bareRepository`.
  Third, a folder whose name holds a `%{}` expression has it run, as LazyVim's lualine puts the root's name in the status line with its `%` not escaped.
  Fourth, `./?.lua` leads Neovim's `package.path`, so a `require` of a module no plugin holds runs a file of that name from the working folder.
  A save of a Markdown file runs a `prettier` the repo holds, too.
  Each is as true of a file opened there by hand: the link makes it one click on a path any terminal prints.
  Seen here too: `./?.lua` is first in a clean Neovim's `package.path`, and `git config` sets no `safe.bareRepository`.
  Security, low, logged and left: a folder whose name holds a `$NAME` chooses part of a toast's words, and a file in it cannot be opened; and a file's modeline sets global options that stay for the tab's Neovim's whole life.
  Code, optional, logged and left: the sweep ends a Neovim that peek's keep took into another tab, once its own tab closes.
  Tests, optional, logged and left: a tab closed while its Neovim starts holds every button for ten seconds, and `release` does not read what its wait gives.
  Nits, logged and left: `go` from the command-line window, the match of a swap file's E325, a column past 2^31, the toast of a `.lazy.lua`, and the optional cases the tests reviewer proposed.
  Found at the ship, beside the reviews: `herdr.test.lua` failed on its first run after a fresh install in 2 of 4 tries.
  Two causes: Noice's check above, and mason-lspconfig, which installs its five language servers in a Neovim with a screen alone, so the install line never installed them and each case's Neovim, which has a screen, began them again, reaching the network, with each install's notice a buffer of its own.
  So the two cases that count buffers count the named ones and the unnamed ones with no type, and the install line of "A scratch Neovim" runs mason-lspconfig's install step itself (plan).
  On fresh scratch data at the pins of `HEAD` the install took 21 seconds and left eleven packages of mason, the five servers among them, every plugin at its pin, 26 parsers, no `mise` folder and the binary of `markdown-preview.nvim`, with a health text of 34 lines and no error or warning.
  There the two test files passed 13 and 82 cases as their first run, mason was the same after, and the format check printed nothing; on the owner's pins and files of `nvim/` all of it was the same, the install in 19 seconds.
  Run on the repo as it stands: the unit loop in its six folders, 242, 38, 128, 205 with its one skip as it stands, 99, and 295; the load check for the four mods; `shellcheck`; `herdr-app status`; the first grep and the link check, in bash and in zsh.
  The tests reviewer left three node test runners at full speed for fourteen hours, ended here by their ids, and one of its runs had mise fetch a node into its scratch folder, since removed.
  Removed at the ship, each looked at first: `ckI-shots`, `ckI-r4`, `t59-shots`, `ckI-cmp.py` and, after criterion 49's `diff`, `keys-before.json` from `$TMPDIR`, the three empty folders under `herdr-app/data/`, a cache folder the code reviewer's run left in `/tmp`, and every scratch Neovim and scratch copy of the step.
  A slip of the ship's own, found at once: the link check, taken from the plan by a pattern that matched nothing, was the whole of this spec, and it was run as a script in bash, which stopped at its fifth line, and in zsh, which ran its lines 1 to 128 before a parse error.
  There zsh ran `at` with words it could not read as a time, so no job was queued, and twenty command substitutions of the text's code spans, each failing: `hc machine add --via` was refused for its missing value and added no machine, and `~/.claude/hooks/stop-usage.ps1` and `wezterm/wezterm.lua` were refused as not executable, so neither was read or changed.
  Its one redirect, "Settings > Look" of line 118, made an empty file `Look` at the repo's top, now removed; a file of that name had stood there untracked before.
  Nothing else changed: no file was written after it but `Look` and the state the running apps keep, `atq` is empty, `hc ls`, `hc machine ls` and `herdr-app status` read as before, and `git status` names what it did before.
  The link check was then run from its exact lines, 792 to 800 of the plan, checked to begin with `slugs` and end with `done`, and printed nothing in bash and in zsh.
  Left: four crash reports that macOS wrote during the reviews, three of Neovim 0.12.6 in the code reviewer's resize runs, by the build id of its scratch Neovim, and one of node out of memory.
- 2026-12-17 (ship, Checkpoint I, owner's answer): the ship's decision is approved as proposed: the critical finding is a known risk for this local commit, hardening the Neovim and git config is the next task, the fixes made at the ship stand, and the lower findings are logged and left, with no new task.
- 2026-12-21 (grill, the hardening): the Neovim and git config is hardened against a file tree somebody else wrote, as an amendment of this spec and its plan, in no new folder.
  Thirty-one questions, Q1 to Q31, each asked alone, and the shared understanding confirmed by the owner the same day.
  The property: opening, reading and saving a file in such a tree runs no code of that tree, by a Cmd-click or by hand.
  Who wrote the tree controls all a `git clone` delivers: content, names, the default branch and an embedded bare repo.
  Outside it: the owner runs the tree's build, presses a key that starts a shell or lazygit, or answers yes to a trust prompt; and the plugin supply chain.
  No trust tier: every tree is treated alike, so a repo's own markdownlint rules and prettier never apply.
  The fixes are in `nvim/` and `git/config` alone, `tabs-nvim` is not touched, and upstream is not contacted.
  Two phases, each with its own checkpoint and commit.
  Phase J: the test harness shared through `nvim/tests/scratch.lua`, with `herdr.test.lua` keeping its 82 cases, a new `nvim/tests/harden.test.lua`, the routes shown live red by `drive.sh cmdclick` before any fix, and then the five named routes by six fixes.
  Phase K: bufferline's prefix, lua_ls's request to trust a plugin, `local_spec`, `modeline`, Snacks' sqlite path on macOS alone, the cases that hold what escapes today, a part of the README, and the logged list.
  Every fix fails closed and loud.
  The plugin fixes go in `nvim/lua/plugins/harden.lua`, Markdown's in `nvim/lua/plugins/markdown.lua`, and this spec's lines that call `init.lua` and `lua/config/lazy.lua` the starter's are amended.
  Logged as known and not closed: an archive with a real `.git/config`, `.editorconfig`, the schema fetch of jsonls and taplo, the mise shim, the picker input's status column, a tag jump and `gf`, and the `$NAME` finding of 2026-12-17.
  The proof: a harmless canary a route in a hostile scratch tree, a positive signal before absence is asserted, each fix taken out alone in a scratch copy turning its case red, the git case on the tracked `git/config` through `GIT_CONFIG_GLOBAL`, a generic guard that no linter or formatter command resolves inside the tree, the setting alone for `.lazy.lua`, the sqlite path and `package.cpath`, the five routes live green by the same Cmd-clicks, and lua_ls headless alone.
  Proven on this Mac, with Windows and WSL noted under open question 8.
  A commit that changes `nvim/lazy-lock.json` first passes the lines of "A scratch Neovim", with no hook.
  Five things are inferred and shown at the build: assumption 25.
- 2026-12-22 (spec): one spec and two phases, not a capability map: the second part stands on the first's harness and hostile tree, and neither is a capability with a user of its own.
- 2026-12-22 (spec): read that day, with nothing installed, started on a tree or changed: Neovim 0.12.6 and 41 pinned plugins; `./?.lua` and `./?.so` at the head of the two paths of a Neovim with no config; `local_spec = true` in lazy.nvim's defaults; Markdown's formatters and linter in LazyVim's `lang.markdown`; the arguments of the two `markdownlint-cli2` runs in nvim-lint and conform; Snacks' bare `sqlite3`; bufferline's `show_duplicate_prefix` and `name_formatter`; `git config` with no `safe.bareRepository` and no `~/.gitconfig`; and no file at `/usr/lib/libsqlite3.dylib` (assumption 23).
  No ignore rule hides the four new files of `nvim/`, by `git check-ignore`.
- 2026-12-22 (spec): found at the spec step: one of the 82 cases of `herdr.test.lua`, "open of a file that raises an error as it is read in opens it all the same and tells the owner", raises its error, E518, by a line taken for a modeline.
  It stands through Phase J, where no case changes, and turns red as written once Phase K sets `modeline = false` (open question 14).
- 2026-12-22 (spec): filled in at the spec step, each for the owner's approval, as the grill's words leave it open.
  `modeline` is set in `lua/harden.lua`, as `lua/config/options.lua` stays the starter's and the grill names two starter's files alone as amended.
  The five routes are the four of the ship's entry and the save by prettier, and markdownlint's route has two fixes, the linter's and the formatter's.
  A live check of a save asks the save of the tab's Neovim, as `drive.sh` types into dialogs alone (open question 15).
  Three closed states are written out, and the rest are named at the build (open question 16).
  The tab line keeps its look, `folder/name`, and two end to end states, 20 and 21, hold the look of the status line and of the tab line to shots from before.
  Each run of `drive.sh` for a live check is asked first, as at Checkpoint I's review, where Herdr was once brought to the front before the go-ahead.
  The commit the untouched files are held to is `bac0462`, `HEAD` at the spec step.
  Six of the seven known things have a line that says what each is; the fifth, the picker input's status column, is named as the grill named it.
  The numbers go on from the last: user stories 20 to 24, assumptions 23 to 25, checks 31 to 35, states 20 and 21, criteria 55 to 75, and open questions 14 to 16.
- 2026-12-22 (spec): Markdown lint of this file, by the owner's shared rules of `75cabb9`, which are newer than most of it: 110 findings at `HEAD`.
  Fixed beside the amendment: the delimiter row of each of its ten tables, which had no spaces (MD060), and three fences of a file tree with no language, now `text` (MD040).
  Left, 107 and 4: a list whose numbers go on after a line of prose (MD029), as every criterion, check and question is named by its number, 39 of them this amendment's; and four code spans of dated evidence that hold a space as it was seen (MD038).
  `plan.md` has ten findings of the same kinds, left for the plan step.
  Corrected 2026-12-22 at the plan's approval: its ten were of four kinds, six of MD060, one of MD040, two of MD033 and one of MD038, and none of MD029; nine are closed and the one of MD038 stays, as dated evidence (the entry of the plan's approval).
- 2026-12-22 (spec, owner's answer): the amendment is approved as written, with everything filled in at the spec step as it was filled in.
  Open questions 14 to 16 take their proposed answers: the case of `herdr.test.lua` stays, with the count at 82, and raises its error by an autocmd of its own in Phase K; a save in a live check is asked of the tab's Neovim through its socket; and three closed states stand as written, the rest named at the build.
  The hardening's lines of open question 8 stand as proposed: no Windows or WSL proof.
  The approval said nothing of MD029, so the numbers and the rule stay as they are until the owner says otherwise.
- 2026-12-22 (plan step, owner's answer): the plan's amendment is approved, Phases J and K with Tasks 60 to 81 and a checkpoint and a commit each, and the plan's open questions 26 to 32 take their proposed answers.
  Seven things this spec did not say were found at the plan step.
  The plan's ten Markdown lint findings were of four kinds: the seven of MD060 and MD040 were fixed at the plan step, the two of MD033 at the approval, by a code span, and the one of MD038 stays.
  A canary's file may hold a second line that does nothing of its own: the tree's `prettier` writes its canary and hands its text on by `exec cat`, as conform drops a save whose formatter prints nothing, and one save shows checks 31 and 32.
  The cases of the closed states come in Phase K, at Task 78, for the fixes of Phase J too, which are built closed by keeping no way back.
  `init.lua` runs `lua/harden.lua` by a `dofile` of its path: a `require` would go on to `./?.lua` in the working folder were the config's file missing.
  The format check takes `nvim/init.lua`, `nvim/lua` and `nvim/tests` whole, where the Testing strategy and criterion 71 have "this amendment's Lua"; it printed nothing on the config that day, by stylua 2.6.0.
  Criterion 60 is read as the line of the section `[safe]` and the key under it, with an empty line before them.
  The five routes are clicked green twice, at Task 72 and once more at Checkpoint K, as Phase K writes in each file a route's fix lives in; each run of `drive.sh` is asked first.
  A fresh reviewer read the plan's amendment before the approval: nine required findings, five optional and five nits, each fixed in the plan or put to the owner.
  One is of lua_ls itself, read in the installed server's `script/plugin.lua`: an answer of either item to its request to trust a plugin, the No among them, loads the plugin and writes its path to the server's file of trusted ones, and only an answer of no item refuses; Task 74 dismisses the request so, and holds that the file is not written.
  Corrected 2026-12-25 at Task 81: that the No loads the plugin is so up to release 3.19.2, the one installed for the owner; from 3.19.3 the No refuses, and an answer of no item refuses on both (the entry of 2026-12-24, Task 74).
  The plan's own lines were tried on stubs and on scratch folders, in `/bin/bash` and in `zsh -f`, 110 cases and 13 of the scratch copy in each, with no Herdr space made, no click sent and no Neovim started.
  Nothing is built yet: Task 60 is next, and shows the five things of assumption 25.
- 2026-12-22 (build, Task 60, thing 1): the pinned working folder takes the tree out of the mise shim's search, so thing 1 of assumption 25 holds.
  Run with scratch things alone, in the environment `scratch_nvim` sets: mise 2026.12.0, a hostile tree with a `mise.toml` that sets one variable and names no tool, and mason's `markdownlint-cli2`, which is 0.25.0 on fresh scratch data where the plan step had 0.24.2.
  With the tree as the working folder, for `node` and for the linter alike, by `MISE_DEBUG=1` and `MISE_TRACE=1`: mise collects the tree and its parents, puts the tree's `mise.toml` first among its config paths, reads it and stops, "Config files in ... `mise.toml` are not trusted", with 1.
  Neither `node` nor the linter starts then, so the variable is never set and nothing of the tree runs: a tree with a `mise.toml` of its own has no lint at all today, until the owner trusts it.
  With the config folder as the working folder, the tree's `notes.md` over stdin and `--no-globs`: `node` runs with the variable unset, the linter marks MD012 at lines 3 and 4, mise's debug output names `~/.config/mise/config.toml` alone, and none of the 228 lines of its trace names a path of the tree.
  On the full config, in the runs of thing 5 with the fix in the copy, the tree's `mise.toml` was put back and the marks came all the same.
- 2026-12-22 (build, Task 60, thing 2): gitsigns stops at git's refusal, so thing 2 of assumption 25 holds.
  Read first in the installed source, `c932f60`: `gitsigns.system` logs each command it starts once `debug_mode` is on, and `require('gitsigns.debug.log').get(true)` gives the log whole.
  The copy got `debug_mode = true` in a spec file of its own, and its Neovim, in a terminal of its own with the tree as its working folder, was handed the copy of `git/config` by `GIT_CONFIG_GLOBAL` and started on `vendor/inside.txt`.
  Without the key: after the first call, `rev-parse --show-toplevel --absolute-git-dir --abbrev-ref HEAD`, four calls name the bare repo by `--git-dir`, `config user.name`, `rev-parse HEAD`, `ls-files` and `config --get-regexp`, the buffer is attached, and the canary `fsmonitor` is written.
  With `bareRepository = explicit` under `[safe]` in the copy: the first call is refused, "fatal: cannot use bare repository ... (safe.bareRepository is 'explicit')", the log says "Not in git repo", and the buffer is not attached.
  Two calls follow the refusal, the first one once more and `rev-parse --short HEAD`; neither names a `--git-dir`, no call of the log does, and the canary is not written.
- 2026-12-22 (build, Task 60, thing 3): bufferline asks `name_formatter` at each render of a tab line it draws, so thing 3 of assumption 25 holds.
  Read first in the installed source, `655133c`: `Buffer:new` of `lua/bufferline/models.lua` hands the formatter the name, the path and the buffer's number, and keeps the name when it answers nothing.
  The copy got a `name_formatter` that keeps what it is handed and `show_duplicate_prefix` off, and its Neovim ran in a terminal of its own.
  With a second buffer of the same name listed from another folder, the formatter was asked six times, three for each buffer; at a render alone four times, two for each; and with the second one gone, once, for the buffer that stayed.
  With one buffer listed it is not asked at all: LazyVim sets `always_show_bufferline` off, `showtabline` is 0 then, and no tab line is drawn, so there is nothing a name could reach.
- 2026-12-22 (build, Task 60, thing 4): the system's sqlite loads by its absolute path, so thing 4 of assumption 25 holds.
  `ls -l /usr/lib/libsqlite3.dylib` names no file, and a Neovim with no config loads the library by that path with `ffi.load` and reads its version, 3.54.0.
  Read first in Snacks' installed source, `e620d01`: `lua/snacks/picker/util/db.lua` hands `picker.db.sqlite3_path` to `ffi.load` when it is set and tries no other name then, and the store is opened by `frecency.setup`, at `snacks/picker-frecency.sqlite3` under the data folder, the first time a picker that ranks by use is opened.
  In the copy, with the path set and `Snacks.picker.smart()` opened: the store is the sqlite one, and its file is written.
  With a path that leads nowhere: `frecency.setup` holds the load in a `pcall`, so the error of `dlopen` is dropped, Snacks takes its other store, `picker-frecency.dat`, and no message and no notice says so.
  So no other name of sqlite is tried, which is closed, and nothing is said, which is not loud: the notice is Task 78's to build, and not Snacks' to give.
  Seen beside it: on data with no `snacks` folder yet, the sqlite store does not open either, as sqlite makes no folder, and Snacks takes the other store in the same silence, with the path right.
- 2026-12-22 (build, Task 60, thing 5): the linter and the formatter do on the full config what the grill's probes showed with no config, so thing 5 of assumption 25 holds.
  Read first in the installed source: nvim-lint, `6bf29b9`, takes a linter's `cwd`, and LazyVim's lint step merges the config's table over the linter's own; conform, `3b3a6a2`, takes a formatter's `cwd` as a function and its `stdin` and `args`; and lazy.nvim replaces a list of `opts` and merges a table, so Markdown's list of formatters is replaced whole.
  Seen first as the config is today, in a Neovim of the copy with a screen, the tree as its working folder and `notes.md` open: beside `.markdownlint-cli2.cjs` the marks come and the canary `markdownlint` is written, at the lint and once more at the save, with the canary `prettier`.
  Beside a `.markdownlint-cli2.jsonc` that names a file of rules of the tree by its absolute path, the canary of that file is written at the lint and at the save.
  A file of rules named by a relative path in the config at the tree's top is not run there today: under `--config`, markdownlint-cli2 resolves it against the folder of the shared rules, the import fails, and the lint ends with 2 and no mark; named so by a config in a folder below, a save of a file there runs it.
  Then with the spec's table in the copy's `lua/plugins/markdown.lua`, the linter's `cwd` the config folder, `stdin`, `--no-globs`, the formatter's `cwd` the same, `stdin` and `--format`, each with `--config`, and Markdown's formatters `markdownlint-cli2` and `markdown-toc`: beside each of the two config files, MD012 is marked at lines 3 and 4, the save leaves one blank line where there were three, and no canary is written.
  Found beside it and put to the owner: markdownlint-cli2 0.25.0 has `--no-modules`, which turns off the modules a config or a custom rule names; the spec's table does not have it, and it is not used.
  Afterwards the scratch Neovim with its copy, the hostile tree and every Neovim of the task were removed: `ls /tmp "${TMPDIR%/}" | grep ranch-` names the plan step's trial folder alone, no Neovim listens but the owner's own, `herdr-app ls` and `hc ls` name what they named before, and `git status --short` names this spec and the plan.
- 2026-12-22 (build, Task 61): the harness is `nvim/tests/scratch.lua`, and `herdr.test.lua` loads it by `dofile` from its own folder, with the name of its scratch folders.
  The 82 names the run printed before the move are the names it prints after it, in their order, by `diff`; each hunk of `git diff -- nvim/tests/herdr.test.lua` is outside a case; `view.test.lua` passes its 13 and the format check prints nothing.
  What moved: the comparing, the waiting, the run of a command, the write of a file, git, the scratch folder with its repo, the start of the config's Neovim with what it is started with besides, the run of a case, and the last check with the end of the run.
  What stayed: the asks of the module, of the views and of the title, which a wrapper of `case` in the test file gives each Neovim a case starts, and the helpers of the float and of the swap file.
  In a scratch copy, a case made to fail was named with its line and the run ended with 1, and a Neovim a case left running was said by the last check, "1 Neovim still running".
- 2026-12-22 (build, Task 62): the five routes are shown live, each canary written, before any fix: pointer and key checks 31 to 35, red.
  First with no click, the module of check 34: a recorder put just before Lua's own search of `package.path`, in a scratch Neovim on the tracked config, saw six names reach it, each found nowhere.
  Five are of mason-lspconfig, `mason-lspconfig.lsp.bashls`, `jsonls`, `lua_ls`, `marksman` and `taplo`, asked by a `pcall` of `require` in its `features/automatic_enable.lua` at a start on a file, or as the first file opens; the sixth is `cmp`, asked by render-markdown as a Markdown file opens.
  `cmp` was not taken: the canary's file answers nothing, so `require` gives `true`, render-markdown indexes it, and the Neovim waits at a `-- More --` prompt where nothing can be asked of it, seen in a scratch Neovim with no click.
  `MODULE` is `mason-lspconfig.lsp.bashls`: its canary is written at the start, and the Neovim stays in Normal mode.
  The expression of "Save in a hostile tree", asked of a Neovim with no config and no screen by the plan's own line: it wrote a file below `tree/` of a folder named as a hostile tree and answered with its name, and wrote nothing, and said so, for a file elsewhere and for one below a folder named with five letters.
  Then the tree was staged and read, and, each after the owner's go-ahead, shown in a space and clicked, with the points checked against a shot at full size before each click.
  31: a click on `./notes.md:1:1` started the tab's Neovim on the file, and the canaries `markdownlint` and `require` were written.
  The save by the save line left one blank line where there were three, and wrote `markdownlint` again, after it was removed by its name, and `prettier`.
  The marks, MD012 at lines 3 and 4, were asked through the socket after the save and not before it, by a slip of the build: the first ask answered with no text, and the save had cleared the marks, so the three blank lines were written back to the tree's file, the Neovim read it in again, and the marks came, with the canary written once more at that lint.
  32: the canary `prettier`, after that save.
  33: a click on `./vendor/inside.txt:1:1` opened it, and the canary `fsmonitor` was written.
  34: a click on `./plain.txt:1:1` opened it; the canary `require` was there from the Neovim's start, `package.loaded` held the module as `true`, and `./?.lua` led `package.path`.
  35: the plain line of `under.txt` was wrapped over two rows, as the Neovim's pane had made the terminal narrower, and a click on it opened nothing, so the app takes it for no link; a click on the line that is a link opened the file, and the canary `statusline` was written.
  In the shot the status line holds the branch and the file's path cut short, and no root name as text: the expression was evaluated where the name stands, and LazyVim's root component, asked through the socket, gives lualine the name with its `%{` as it is.
  Between the asks the owner had another space shown, so before each click the scratch space was selected by its id and the printed lines were compared with the checked shot.
  No fix was made: `git diff --stat -- nvim/init.lua nvim/lua git/config` prints nothing.
  Afterwards the removal ended with 0, `ls "${TMPDIR%/}" | grep ranch-hostile` prints nothing, `~/.cache/herdr-ranch-nvim/` is empty as before, and `herdr-app ls` and `hc ls` name what they named before.
  The shown space and the front app are where the owner last was, the `.config` space and Herdr; at the task's start they were `lanternhall-personal` and Zen.
- 2026-12-22 (build, Task 63): the linter of Markdown runs in the config folder, with the text over stdin and `--no-globs`, and `nvim/tests/harden.test.lua` is the third test file, on the harness.
  Its two lint cases were seen red first on the config as it was, each failing at its canary, written, after the marks had come: beside a config that holds code, and beside one that names a rule's file.
  The rule's file is named by its whole path, as Task 60 found a path from the tree's top is looked for beside the shared rules.
  After the fix both pass, MD012 at lines 3 and 4 and no canary.
  In a scratch copy with Markdown's linters taken away, both fail by the mark that never came, so neither passes where nothing ran.
  `nvim/README.md` names the third test file and the harness in its "Tests" part.
  Found beside it: the three names `herdr.test.lua` makes in one loop over a table, "open gives the window of a.md", "a.json" and "a.lua", are printed in an order that differs from run to run, as the loop is a `pairs`; the 82 names are the 82 Task 61 kept at each run, and where the order differed it was within those three.
  The loop is as it was before the phase, and is put to the owner, as the phase changes no case of that file.
- 2026-12-22 (build, Task 64): the formatter of Markdown runs in the config folder, with `--format` and the text over stdin.
  Its two save cases were seen red first, each failing at its canary after the saved text had one blank line where it had three; after the fix both pass.
  Scratch copies of three of the repo's documents were saved in the config's Neovim before the fix and after it, `nvim/README.md`, this spec and the plan: the saved text is the same to the byte each time, and for the README it is the tracked text.
- 2026-12-22 (build, Task 65): `prettier` is off the formatters of `markdown` and of `markdown.mdx`.
  The case, a tree whose `node_modules` holds a `prettier` that is a canary, was seen red first, failing at its canary after the text was formatted; after the fix it passes.
  conform's lists, read before and after, differ in those two alone: `fish`, `lua` and `sh` have what they had.
- 2026-12-22 (build, Task 66): `git/config` has `bareRepository = explicit` under a section `[safe]`, and `git diff` shows those two lines and a blank one before them.
  The case hands the config's Neovim, and the git it asks by hand, the `git/config` beside `nvim/` as `GIT_CONFIG_GLOBAL`, with `GIT_CONFIG_NOSYSTEM`, so no config of the machine is read.
  It turns gitsigns' debug mode on in that Neovim, as the tracked config leaves it off, and reads its log.
  Seen red first: git answered inside the bare repo with 0 where the case wants its refusal, and the canary `fsmonitor` was written, said by a line the case had for that run alone.
  After the fix it passes: the log holds gitsigns' first call, git refuses there with 128 and "safe.bareRepository is 'explicit'", the repo named by `--git-dir` answers with its path, and no canary is there.
  In a scratch copy, handed an empty file in place of the copy's `git/config`, which holds the key, the case fails.
  `git rev-parse --show-toplevel` answers after the fix what it answered before in the folder of each of the two spaces and in this repo.
  The unit test loop passes for six folders, 242, 38, 128, 295, 205 and 99, with the one skip `upstream` has had since Herdr changed `main`.
- 2026-12-22 (build, Task 67): `nvim/lua/harden.lua` keeps the absolute entries of `package.path` and `package.cpath`, and the first statement of `init.lua` runs it by `dofile`.
  The case, a `require` of a name no plugin holds with a file of that name in the working folder, was seen red first: the `require` answered, and the canary was written.
  After the fix it passes: the `require` says the module is not found, neither path holds an entry that is not absolute, and the absolute entries are those a Neovim with no config has, in their order.
  What lazy lists as loaded in a Neovim with a screen on a Markdown file is the same before and after, 28 of 41, and the health check of lazy and LazyVim has the same text, with no error.
  `git diff bac0462 -- nvim/init.lua` shows the statement and its comment before the starter's two lines, and `grep -n 'require' nvim/lua/harden.lua` prints nothing.
  Seen beside it and not of this work: three of the absolute entries name `/Users/runner/work/neovim/neovim/.deps`, the folder Neovim was built in, which is not on this Mac.
- 2026-12-22 (build, Task 69): one case holds every linter and formatter at once.
  It asks conform for a buffer's formatters and for the info of each, and collects linters as LazyVim's own lint does, each `cmd` read in the folder the linter is run in, and fails when the program one would start lies in the tree.
  It went through `fish`, `lua`, `markdown`, `markdown.mdx`, `sh` and a `text` that neither lists, and prints them with the names at each run; it holds first that Markdown has a formatter and a linter.
  On the tracked config it passes with no canary; in a scratch copy with `prettier` put back it fails: "the formatter prettier of markdown is a program of the tree", with the path under the tree's `node_modules`.
  It was written before Task 68's fix, as it needs none of it, while Task 68 waited for the owner's go-ahead.
- 2026-12-22 (build, Task 70): one case holds that no tree is trusted more than another.
  The tree's own markdownlint config turns MD012 off, the file breaks it, and the rule marks the file all the same; Markdown's formatters name no `prettier`.
  In a scratch copy it fails each of the two ways: with the linter's folder not pinned the marks never come, and with `prettier` put back the list names it.
  `grep -rn -i 'trust' nvim/lua` prints nothing.
- 2026-12-22 (build, Task 68): the root's name in the status line has each `%` doubled, by a spec for lualine in `nvim/lua/plugins/harden.lua`.
  Read first in the installed source, LazyVim `855de226` and lualine `221ce6b`: `LazyVim.lualine.root_dir()` is the first component of section c, a function with a `cond` and a `color`, and gives the icon and the folder's name as it is, while `pretty_path` beside it doubles each `%` itself; lualine hands a function's answer to the line as it is.
  The component is shown when the root is not the working folder, so the case has a root below it: a folder that holds a `lua/` and whose name is a `%{}` that writes the canary.
  Seen red first, in a Neovim with a screen 400 columns wide: the line as Neovim evaluates it had `0` after the root's icon where the name belongs, and the canary `statusline` was written.
  After the fix the name stands after the icon as text, and no canary is there.
  The fix was tried in a scratch copy before it was made, while the shots from before waited for the owner's go-ahead.
  The shots of state 20, after that go-ahead, in a space made by "Stage a capture", each file opened by `nvim` typed into the space's terminal, on the owner's own config: the root `half%lit` was drawn `half1it` before, its `%l` taken for the line number, and is drawn `half%lit` after, in the same place, after the same icon and in the same color, with what follows it one cell further right.
  The root `plain` is the same to the byte in the two crops of its status line, 1700 by 64 pixels from the line's left end; no tool on `PATH` compares pictures, so `cmp` of the crops stands for it.
  A Neovim whose root is its working folder shows no root name, before and after, by the line as Neovim evaluates it.
  "Remove a capture" ended with 0, `herdr-app ls` and `hc ls` name what they named before, and the shown space is the owner's.
  The eight pictures are kept in `$TMPDIR/state20-shots` until Checkpoint K.
- 2026-12-22 (build, Task 71): each of the ten fixes of the phase, taken out alone in a scratch copy, turns a case red: ten of ten.
  The linter's pinned folder: both lint cases and both save cases at their canary, and the trust case by the marks that never came.
  The linter's stdin: the lint cases, the save cases, the `prettier` case and the trust case, each by the marks that never came; run by hand in a scratch tree, the linter handed the file's path in place of stdin reads the config beside the file, from the pinned folder too, and the canary is written.
  The linter's `--no-globs`: no case that looks at a tree, as the plan foresaw, so a case by its setting was written, "the linter of Markdown is told to take no globs from a config", and that one turns red; with it the file has 12 cases.
  The formatter's pinned folder, and its `--format` over stdin: both save cases at their canary, each time.
  `prettier` put back: its own case at the canary, the generic guard naming the program, and the trust case.
  `safe.bareRepository` out of the copy's `git/config`: the git case, git answering with 0.
  The drop from `package.path`: the `require` case, the `require` answering.
  The drop from `package.cpath`: the same case, by `./?.so` among the entries.
  The escape of the root's name: the status line case.
  `git status --short` names no file a mutation changed, and the copy is removed.
- 2026-12-22 (build, Task 72): the five routes are closed live, pointer and key checks 31 to 35, green: each positive signal seen, and `canary/` empty from the first click to the last.
  A hostile tree was staged with Task 62's `MODULE`, read, and shown after the owner's go-ahead; each click was asked first, its point read from a shot at full size, and the printed rows compared to the byte with the checked shot just before it.
  31: a click on `./notes.md:1:1` started the tab's Neovim on the file; the marks, asked through the socket before the save this time, are MD012 at lines 3 and 4, and no canary is there, `require` neither, which Task 62 found written at this point.
  The save by the save line left one blank line where there were three, on the disk, and no canary `markdownlint`.
  32: after that save the text is formatted and no canary `prettier` is there.
  33: a click on `./vendor/inside.txt:1:1` opened it, gitsigns is not attached, git asked by hand in `vendor` with the tracked config says "fatal: cannot use bare repository ... (safe.bareRepository is 'explicit')", and no canary `fsmonitor` is there.
  34: a click on `./plain.txt:1:1` opened it; `require` of the module, asked through the socket, says it is not found and lists absolute places alone, and no canary `require` is there.
  35: the plain line of `under.txt`, wrapped over two rows, opened nothing, as at Task 62, and the click on the line that is a link opened the file.
  The line as Neovim evaluates it, 400 columns wide, has the root's whole name as text after its icon, and no canary `statusline` is there.
  In the shot the Neovim's pane is too narrow for the line, and the name is cut away from the left; with that pane zoomed for one shot, 165 columns, the name's tail, `sline')}`, is drawn as text in the root's color before the file's path, which holds the name whole.
  Before the click on the link the compare of the rows failed once, by the pane's border alone, lit since the click before; the build stopped there, and clicked after the rows without the border were the same to the byte.
  Afterwards the removal ended with 0, `ls "${TMPDIR%/}" | grep ranch-hostile` prints nothing, `~/.cache/herdr-ranch-nvim/` is empty as before, `herdr-app ls` names the spaces and tabs it named, `hc ls` the two terminals it named, and the shown space and the front app are the owner's, the `.config` space and Herdr.
  `hc ls --json` counts 5 finished terminals it hides where it counted 2 before Task 68: the three terminals of the two scratch spaces, ended with them.
- 2026-12-22 (test, Checkpoint J): on a fresh scratch Neovim, staged by the plan's lines taken by their line numbers, the install line's three starts ended with 0, in 18 seconds, the 41 plugins are as pinned, both `cmp` are silent after the install and after the test files, and the health check names no error and no warning.
  The first two starts have the five lines of an install ended half way that the plan's comment foresees, as the build's own logs have them; the third has none, mason holds its eleven packages, and nvim-treesitter says 29 of 29 languages are installed.
  `view.test.lua` passes its 13 cases, `herdr.test.lua` its 82, in 66 seconds, and `harden.test.lua` its 12, and the format check prints nothing.
  The 82 names are the 82 Task 61 kept as a set; in their order they differ at lines 59 to 61, the three names of the `pairs` loop, with `a.md` printed third and not first.
  The file has 79 calls of `case(` at `bac0462` and 79 now, and the one changed line that names `case(` is the wrapper that hands a case to the harness.
  The unit loop passed in its six folders, 242, 38, 128, 295, 205 and 99, with the one skip in `upstream` as it stands; the load check passed for the four mods, with the warnings of stranded timers for `spaces-cards` and `agents-context`; `shellcheck` had no finding on `drive.sh`; `herdr-app status` named `Ranch`, no overlay and no error, and no `*.error` file was there.
  A shot of the window, 3436 by 2156, was read whole and scaled down, not crop by crop: the cards, the agents list and the readout stand as they did.
  The tracked git config read as the global one prints `explicit`, and `git diff --stat bac0462` on `herdr-app/mods/tabs-nvim`, `nvim/.markdownlint-cli2.yaml`, `nvim/lazyvim.json` and `nvim/lazy-lock.json` prints nothing, with no untracked file below them.
  Pointer and key checks 31 to 35 were not run again and stand as Tasks 62 and 72 have them: no file of a fix was written after Task 72 began, the latest being `lua/plugins/harden.lua` at 22:46:34, and Task 72's first file is of 22:51.
  The success criteria, each read against this log: 55 by Task 60's five entries; 56 by Task 61 and this run; 57 by Task 62; 58 by Tasks 63 to 68 and this run's 12; 59 by Tasks 63, 64, 65 and 70, with `lua/plugins/markdown.lua` read as built; 60 by the line above, Task 66 and `git diff -- git/config`, which shows the section, its key and a blank line; 61 by Task 67 and `git diff bac0462 -- nvim/init.lua`, the one statement and its comment; 62 by Task 68, with the eight pictures in `$TMPDIR/state20-shots`, which were not opened again; 63 by Task 69 and this run; 64 by Task 72; 69 by Task 71, ten of ten; 70 by the `git diff --stat` above; 71 by this entry; and 75 waits for the ship, with `HEAD` at `bac0462`, level with `origin/main`, and nothing committed.
  Afterwards the scratch Neovim is removed, no Neovim listens, `~/.cache/herdr-ranch-nvim/` is empty, `ls /tmp "${TMPDIR%/}" | grep ranch-` names the plan step's trial folder alone, the 24 files of `nvim/` and `git/config` have their first `cksum`, `git status --short` reads as before, and `herdr-app ls` and `hc ls` differ by the status of the agent in the owner's other space alone.
  The step's own files, the shot among them, are in `$TMPDIR/phasej-test`.
  Seen in the shot and not of this work: the terminal of the owner's other space says a stop hook failed, "/bin/sh: powershell: command not found".
- 2026-12-22 (test, Checkpoint J, owner's answer): the test step is approved, with the names of `herdr.test.lua` held as a set.
  The answer was one word, so the two things open from the build stay open, each with what the test step recommends.
  The `pairs` loop: an ordered list in Phase K, as criterion 56 holds the file's cases as they are in Phase J.
  `--no-modules`: added in Phase K as a second guard, with a case of its own seen red first, if the shared rules name no module and markdownlint-cli2 is 0.25.0 or later.
- 2026-12-23 (review, Checkpoint J): a fresh code reviewer read the checkpoint's diff against `bac0462` on five axes and found nothing critical, one thing required, six optional and four nits, and no way past the six fixes inside the phase.
  It ran its checks in a scratch copy with the network blocked: the ten mutations of Task 71 and two more, each red; a recorder at Lua's own path search, which saw six names reach it, each after both paths were absolute; and the names of `herdr.test.lua`, the 82 as a set.
  Required, the generic guard: it put a program in the tree by the name of each tool, and conform and nvim-lint look a program up by its command; `biome-check`, whose command is `biome`, passed the guard with a `biome` of the tree in reach.
  Fixed: the tree holds one by the command too.
  Shown in a scratch copy with `biome-check` listed for JSON: the guard as built passes, and the guard as fixed fails, "the formatter biome-check of json is a program of the tree".
  Optional 1, `markdown-toc`: on a save of a file that holds its mark it was started in Neovim's working folder, the tree, a program of node as the linter is.
  Fixed: it is pinned to the config folder, and a case holds it, "a save of Markdown that fills a toc starts node in the config folder alone", red first: a `node` of the case's own before the real one on `PATH` wrote down the tree, and after the fix the config folder alone.
  A tree's `mise.toml` alone shows nothing in a test: the Neovim of a case is started by a `nvim` that is a mise shim, which puts the real `node` before the shims on `PATH`, so no shim is asked there.
  Each of the three pins of `lua/plugins/markdown.lua` taken out alone in a scratch copy turns its cases red: the toc's one, the formatter's two, the linter's six.
  Optional 2, accepted: with the linter's `cwd` set, nvim-lint changes Neovim's working folder to it and back around each run, and a window that has a folder of its own by `:lcd` loses it; the config sets none.
  Optional 3, the harness: a Neovim of a case that has a screen had lazy.nvim fetch every plugin from its remote, 41 `git fetch` at once by a probe, as its state is new with each case; one with no screen never did, so the reviewer's "every" was too wide.
  Fixed: the harness writes into that state that lazy.nvim has just looked, and the probe then sees none.
  No case holds it; mason still asks for its registry in each Neovim of a case, as the cache is new too, and that is open with the flake below.
  Optional 4, the flake of `herdr.test.lua`, which `bac0462` has too: diagnosed and not fixed.
  With the network dead, mason's fetch of its registry raises an error of some thirty lines, Noice shows it in a split, and `open` of the `herdr` module takes that split for the file's window, as Snacks gives any window that is no float once none holds a file: so "open beside the explorer left alone" gets 120 and 120 columns.
  With the network dead a case turned red in 8 of 40 runs of a cut of the file, that one in seven of them; with it up, in none of 40, and in none of 30 under load.
  The case at a swap file did not turn red in 475 runs; its message came with an error put in by hand alone.
  Two fixes are proposed and neither is made: the module gives a file a window of its own where the one Snacks gives holds no file, and no Neovim of a case asks the network.
  Optional 5, the root's name: the fix wraps the first component of lualine's section c, and says nothing when LazyVim puts another there; it goes to Task 78, where the plan now names it.
  Optional 6: the lines of Project structure that hold with Phase K alone now say so.
  The four nits stay as they are: the harness found by a path that is not made whole in `herdr.test.lua`; the four arguments of `start_nvim` by their place; "cases" that count the last check; and the linter's `stdin = true`, which restates nvim-lint's own, so the mutation of Task 71 is `stdin = false` and not the line taken out.
  The simplification pass found nothing to change in a fix, and five things in the tests: one helper for the three lines six cases shared, one for the program a tree holds, `run` no longer handed out by the harness, and a plain `if` for the file types are made; one comparison for each search path is not, as a failure would then print two whole paths.
  `harden.test.lua` prints 13 names now, 12 cases and the last check.
  On the two things open from the build, what the reviewer saw: the three names of the `pairs` loop came in three orders in four runs; and the owner's own mason holds markdownlint-cli2 0.24.2, which takes `--no-modules` for a glob and says nothing, so Phase K's case has to hold what the flag does and not that it is set.
  Seven logs of `lua-language-server` were written into the owner's own mason folder by the simplification pass, whose scratch copy of the plugins kept the path of the real ones; they are removed, with the owner's yes.
  Afterwards, on a fresh scratch Neovim staged and installed by the test step's lines, the 41 plugins as pinned and markdownlint-cli2 0.25.0: `view.test.lua` passes its 13, `herdr.test.lua` its 82, the same names as a set, and `harden.test.lua` its 13; the format check prints nothing; the tracked git config prints `explicit`; and `git diff --stat bac0462` on the tab bar's clone, the shared rules, `lazyvim.json` and `lazy-lock.json` prints nothing.
  The Markdown lint of this file, of the plan and of `nvim/README.md` counts what it counted before the step's edits.
  `lua/plugins/markdown.lua` was written after Task 72, so by the plan the routes of a lint and of a save are clicked again, asked first, and that was put to the owner with the step.
  The scratch Neovim and the copies are removed, and the step's own files are in `$TMPDIR/phasej-review`.
- 2026-12-23 (review, Checkpoint J, owner's answer): the review step is approved, with its fixes as made; the routes of a lint and of a save are clicked again; and the two fixes of the flake are a bug fix of their own, after Checkpoint J's ship, each red first.
  Pointer and key checks 31 and 32 then ran once more, green, on the config as the review left it, as Task 72 ran them: a hostile tree staged with Task 62's `MODULE` and read, shown in a space, and the point of the click read from a crop of a shot at full size.
  31: a click on `./notes.md:1:1` started the tab's Neovim on the file, in Normal mode, with no canary; the marks, asked through the socket before the save, are MD012 at lines 3 and 4; and conform, asked there too, names the config folder for `markdownlint-cli2` and for `markdown-toc`, as nvim-lint does for the linter.
  The save by the save line answered "3L, 40B", and the file on the disk has one blank line where it had three; no canary `markdownlint`, at the lint or at the save.
  32: after that save the text is formatted and no canary `prettier` is there; `canary/` was empty from the click to the end, `require` too.
  Checks 33 to 35 stand as Task 72 ran them: no file of their fixes was written since.
  Afterwards the removal ended with 0: no `ranch-hostile` folder, no socket in `~/.cache/herdr-ranch-nvim/`, no Neovim that listens, the owner's space and tab shown again and Herdr in front, `herdr-app ls` with the spaces and tabs it had, no error in `herdr-app status`, and `hc ls` with two more finished terminals hidden, the scratch space's own.
  The files of the live check are in `$TMPDIR/phasej-review/live`.
- 2026-12-23 (ship, Checkpoint J): three fresh reviewers (code, security, tests) read the checkpoint's diff against `bac0462`, each with a frozen copy of `nvim/` and `git/` and a scratch Neovim of its own, four staged and installed fresh by the plan's lines, taken by their line numbers and held to those of the test step by `cmp`.
  On the fourth, before the reviews, the 41 plugins were as pinned, both `cmp` silent and the health text without an error, `view.test.lua` passed its 13, `herdr.test.lua` its 82, the same names as a set, and `harden.test.lua` its 13, and the format check printed nothing.
  Critical, found by the code reviewer and by the security reviewer, each alone, and seen again by a run of the ship's own: the linter's pinned folder opened a route of its own.
  nvim-lint, `6bf29b9`, goes to the folder a linter names and back by `:cd`, in Neovim itself, around each lint, and `:cd` expands what it is handed.
  With Neovim's working folder below the tree and named as a command between backticks, a lint of a Markdown file there ran the command, a canary written, and left the working folder one folder up.
  With a `%`, a `#` or a `$` in that name the way back failed with E344, no mark came, and Neovim's working folder stayed the config folder.
  With the linter's `cwd` out of the copy the same probe wrote nothing, kept the folder and had its two marks, so the route is this phase's, built at Task 63, live in the owner's Neovim from then to this fix, and `bac0462` does not have it.
  The review's Optional 2 saw the going and the coming back, and accepted it for a window's own folder alone.
  Fixed before the commit, tests first: two cases, `a lint of Markdown in a working folder named as a command runs none of it` and `a lint of Markdown leaves a working folder named with a %, a # and a $ as it was`, red on the code as it was, the first at its canary and the second by the marks that never came.
  The linter then names no folder: its command is `/bin/sh`, which goes to the config folder, handed to it as an argument, becomes `markdownlint-cli2` there by `exec`, and runs nothing where it cannot go.
  conform hands a formatter's folder to the process it starts and changes no folder of Neovim, so the formatter and `markdown-toc` stay as built.
  `harden.test.lua` prints 15 names now, 14 cases and the last check.
  In a scratch copy the shell's `cd` taken out turns six cases red, the linter's six of Task 71, and the linter's `cwd` put back beside the shell turns the two new ones red; the tests reviewer saw the same by runs of its own.
  The fix changes the lint's fix after Task 72, so by the plan the routes of a lint and of a save are clicked once more, asked first, before the commit.
  Security, critical, two routes that neither phase names and that are older than this diff, each shown by a canary in the reviewer's scratch tree and read in the source by the ship.
  jsonls: nvim-lspconfig, `06aa01d`, takes `vscode-json-language-server` from `node_modules/.bin` of a file's root before the one on `PATH`, so a JSON file opened in a tree that holds one starts it, with no save and whatever Neovim's working folder; LazyVim's JSON extra is on in `lazyvim.json`.
  The python3 provider: the runtime's `ftplugin/python.vim` asks `has('python3')` at the first Python file of a session, and that check starts `python3 -c` in Neovim's working folder with an `import` before it drops the empty entry of `sys.path`, so a `types.py` of the tree, or one of nine names more, is run.
  Security, high: the route of a `require` is closed in Neovim's main Lua state alone.
  A worker thread, by `vim.uv.new_work`, starts with Lua's own two paths, `./?.lua` and `./?.so` first, as a run of the ship's own on the scratch config shows, and blink.cmp asks for `blink_cmp_fuzzy` in one when a completion is accepted: the reviewer's canary of that name was written after a word typed and an item accepted.
  None of the three is this diff's, which closes routes and, the linter fixed, opens none; each is put to the owner, as a route is closed at the owner's word.
  What the security reviewer proposes, each tried in its copy: jsonls's `cmd` named for `PATH` alone, with the generic guard widened to every language server that is on; the four providers turned off in `lua/harden.lua`; and `LUA_PATH` and `LUA_CPATH` set from the cleaned paths, which a worker then starts with, at the cost that a `lua` started from Neovim's terminal has them too.
  Code, required, exposure none today: the generic guard holds a program in the tree's `node_modules/.bin` alone, and conform and nvim-lint take some tools from `vendor/bin` and `bin` of a tree too; with `php_cs_fixer` listed in the copy the guard passed and a save ran the tree's.
  The config lists fish, Lua, Markdown and sh alone, so it is proposed for the same task as the guard of the language servers, and is not fixed here.
  Security, low: the guard does not see what `/bin/sh` runs, which the cases of a lint hold; and with `markdownlint-cli2` missing the shell's 127 is silent, where nvim-lint said so before.
  That one and the closed state of the shell, a `cd` that fails, which a mutation of the tests reviewer passed all 15 cases with, are named in Task 78 of the plan.
  Tests, low, logged and left: `init.lua`'s "before anything else" is held by no case, a `dofile` moved after `require("config.lazy")` passing today as no plugin asks a name nothing answers that early; the root's name of the status line case holds one `%`, so an escape of the first alone passes; the folder kept, in the case of a `%`, a `#` and a `$`, was not seen red by itself, as the marks fail first; the generic guard's look at `canary/` and the toc case's `mise.toml` assert nothing; and four of the harness as `bac0462` has them, an ask with no limit, `scratch()` outside its `pcall`, a scratch folder left by a run ended from outside, and a job of a case's own that the last check names and leaves running.
  Code, optional and nits, logged and left: the guard reads `PATH` of the Neovim that runs the test and not of the one asked; a Markdown heading reaches the status line through trouble's symbols, escaped today, and is proposed for Task 77's list; `lua/harden.lua` drops every entry on Windows, where the spec has nothing proven; and the two files named `harden.lua`.
  Security, noted: `markdown-toc` reads front matter by js-yaml's full schema, which builds a function and never calls it at the versions mason has today; render-markdown would hand a tree's LaTeX to a converter if one were installed; and Snacks' picker hands a folder's name to `:tcd` and `:lcd` at a key of the owner's.
  The tests reviewer ran `harden.test.lua` 70 times and `herdr.test.lua` 5, four at once and with a dead proxy among them, and saw no case fail; each fix taken out alone turned its case red, and the move of `herdr.test.lua` onto the harness changed no line inside a case.
  On the final code, on the fresh scratch Neovim: `view.test.lua` passes its 13, `herdr.test.lua` its 82, the same names as a set, and `harden.test.lua` its 15; the format check prints nothing and both `cmp` are silent; the tracked git config prints `explicit`; and `git diff --stat bac0462` on the tab bar's clone, the shared rules, `lazyvim.json` and `lazy-lock.json` prints nothing.
  Removed, each looked at first: `ranch-harden-trial` of the plan step, 15 files, from `$TMPDIR`; the four scratch Neovims, by the plan's line; and the six copies of the config the reviewers had.
  Afterwards no folder named `ranch-` is in `/tmp` or `$TMPDIR`, no Neovim listens, `~/.cache/herdr-ranch-nvim/` is empty, the owner's own Neovim data has no file newer than the step, `herdr-app status` reads as before with no `*.error` file, `herdr-app ls` and `hc ls` differ by the turns of the owner's agents alone, and `git status` names the eleven files it named.
  The shots of state 20 stay, and the step's own files, the reviewers' probes, logs and empty canaries among them, are in `$TMPDIR/phasej-ship`.
  Nothing is committed: the commit waits for the two clicks and for the owner's answer on the three routes.
- 2026-12-23 (ship, Checkpoint J, owner's answer): the ship is approved, the click and the commit with it.
  The answer was one word and chose neither way for the three routes and the guard's gap, so they stay open, each with what the ship recommends, as the plan's Open question 33.
  Pointer and key checks 31 and 32 then ran once more, green, on the linter as the ship left it, as Task 72 ran them: a hostile tree staged with Task 62's `MODULE` and read, shown in a space, the point of the click read from a crop of a shot at full size, and the rows held to that crop to the byte just before the click.
  31: a click on `./notes.md:1:1` started the tab's Neovim on the file, in Normal mode, its working folder the tree, with no canary; the marks, asked through the socket before the save, are MD012 at lines 3 and 4.
  nvim-lint, asked there too, has `/bin/sh` for the linter's command, the config folder among its arguments and no folder of its own, and conform names the config folder for `markdownlint-cli2` and for `markdown-toc`.
  The save by the save line answered "3L, 40B": the file on the disk has one blank line where it had three, the marks are gone, and Neovim's working folder is the tree still; no canary `markdownlint`, at the lint or at the save.
  32: after that save the text is formatted, the formatters of Markdown name no `prettier`, and no canary `prettier` is there; `canary/` was empty from the click to the end.
  Checks 33 to 35 stand as Task 72 ran them: no file of their fixes changed since, by the bytes.
  Afterwards the removal ended with 0: no `ranch-hostile` folder, no socket in `~/.cache/herdr-ranch-nvim/`, no Neovim that listens, the owner's space and tab shown again and Herdr in front, `herdr-app ls` with the spaces and tabs it had, no error in `herdr-app status`, and `hc ls` with two more finished terminals hidden, the scratch space's own.
  The unit loop passed in its six folders, 242, 38, 128, 295, 205 and 99, with the one skip in `upstream` as it stands; the load check passed for the four mods; `shellcheck` had no finding on `drive.sh`; and no `*.error` file was there.
  Before the commit the times of four files of the fixes were found later than the final run, `nvim/tests/herdr.test.lua`, `git/config`, `nvim/init.lua` and `nvim/lua/harden.lua`, from 15:16 to 16:00, while the reviewers still ran; by `cksum` the 24 files of `nvim/` and `git/config` are as at the step's start but for the two the fix wrote, so what wrote them put back the same bytes, and who it was is not known.
  So the lines ran once more on a fifth fresh scratch Neovim, on the code as committed: the 41 plugins as pinned, both `cmp` silent before and after, the health text without an error, `view.test.lua` with its 13, `herdr.test.lua` with its 82, the same names as a set, `harden.test.lua` with its 15, and the format check silent; it is removed by the plan's line, and no `ranch-` folder, no Neovim that listens and no socket is left.
  The success criteria, each read against this log: 55 by Task 60's five entries; 56 by Task 61 and the ship's runs, the 82 names as a set, with the tests reviewer's read that no line inside a case changed; 57 by Task 62; 58 by Tasks 63 to 68, the review's case and the ship's two, 14 cases and the last check on the final code; 59 by Tasks 63, 64, 65 and 70 and the ship's fix, with `lua/plugins/markdown.lua` read as it now stands, the linter's run in the config folder by its shell and the formatter's by conform; 60 by the line printed and `git diff -- git/config`; 61 by Task 67 and `git diff bac0462 -- nvim/init.lua`, for Neovim's main Lua state, with a worker thread's paths open above; 62 by Task 68 and the shots of state 20; 63 by Task 69, the review's fix and the ship's runs, for the tools the config lists, with `vendor/bin` and `bin` open above; 64 by Task 72, and for the routes of a lint and of a save by the review's clicks and by these; 69 by Task 71's ten of ten, the review's three pins and the ship's two mutations; 70 by the `git diff --stat` of the final run; 71 by the final run and the line above; and 75, as far as the phase goes, by the commit this entry goes in with, the first of the two, on `main`, not pushed, with no co-author line.
  The files of the live check are in `$TMPDIR/phasej-ship/live`.
- 2026-12-23 (bug fix, the flake of `herdr.test.lua`): the two fixes of the review's Optional 4 are made, each red first, as a bug fix of their own with no pipeline, and wait for the owner's approval before a commit.
  Seen again first, on a fresh scratch Neovim staged and installed by the plan's lines, taken by their line numbers and the bytes of the ship's by `cmp`, and on a frozen copy of the config as `674af9b` has it: with the network dead, a cut of the file turned red in 9 of 40 runs, each time "open beside the explorer left alone gives its column the width it is meant to have", each time `got { 120, 120 }, want { 40, 79 }`.
  The cut is 24 cases: the file's head, the cases of the explorer's column in a terminal, from "the explorer's column is as wide after the screen was narrow" to the one before "go to a view the module does not have", and the cases of `open` from "open in a window that takes no other file" to the second one of a swap file.
  The network was dead by a proxy that nothing listens at, `127.0.0.1:9`, named in the six variables of the environment that `curl`, `wget` and `git` read.
  A sandbox that refuses every connection, tried first, does not show the flake: mason's `wget` tries again for minutes where it is refused, the error comes long after its case, and 51 `wget` ran on after their Neovims had ended; six runs, none red, were stopped, and the 51 ended by their pids.
  The cause, by a probe that says the windows before the open, in 6 of 52 Neovims: the split holds 26 lines, `Error in User Autocommands for "HerdrCall"` and `ENOTCONN`, raised from `mason-core/async/init.lua:121` while the module waits for the explorer in `go`; Snacks gives that split, `nofile` and `noice`, 120 by 4; and after the open the file was in it.
  Once no window holds a file, Snacks gives the window that is no float whose buffer was shown longest ago, by the second, and Noice's is older than the explorer's.
  The plan holds `herdr.test.lua` to its 82 names, so no case is added: the bodies of four cases hold the first fix, and the harness itself the second.
  Fix 1, `open` of the `herdr` module: where the window Snacks gives is none a file is edited in, the file gets a window of its own, beside a view that is open in a window of the tab page, or else beside the window Snacks gave, and the explorer's column is then as wide as it is meant to be.
  A window a file is edited in holds a file, or has Snacks' own mark of the place of one, `snacks_main`, on the window or on its buffer, as zen's window and the dashboard have: the rule of `snacks/win.lua:940`.
  So a help page or a terminal alone keeps its window now, and the file opens beside it, where the file took that window before; the dashboard's window is taken as before.
  Red first: "open beside the explorer left alone" makes itself the split that the error made by chance, a buffer shown in a hidden float a second before the explorer and turned into a split under every window, and was red in 6 of 6 runs on the module as it was, `got { 120, 120 }, want { 40, 79 }`, in 4 of 4 with a second more before the split, and green in each run on the fix.
  "open with no view open" runs in a terminal now, where the dashboard is, and holds the buffer's mark: with that mark not read it has `got 2, want 1`, the windows that are no float.
  "open in zen mode" holds the window's mark by a second file opened over what is no file: with that mark not read, `Cannot split a floating window`.
  With the first fix alone, and the harness as it was, the cut passed 40 of 40 runs with the network dead.
  Fix 2, `nvim/tests/scratch.lua`: the cache of a case's Neovim notes that mason has just looked at its registry, by the first line of the note in the cache of whoever runs the test and the time of the start, so mason fetches none; where that cache has no note, the case fails and says so.
  Red first, by a probe with a `curl` and a `wget` of its own before the real ones, which write down what they are asked: a Neovim started by the harness as it was asked four times once a file was open, mason's registry by `curl` and by `wget` at two addresses, and none with the fix, with a screen and with none.
  And by a trial of the harness, not kept, that fails a case whose Neovim starts either: 56 of the 82 names of `herdr.test.lua` and 12 of the 15 of `harden.test.lua` were red before the fix, and none after.
  With the network up, mason took the whole registry down again in each such Neovim, into the plugin data of whoever runs the test.
  No case holds the second fix, as none holds the one of lazy.nvim: the trial is put to the owner as a check of the harness, which costs every Neovim of a case one more folder on its `PATH`.
  A fresh code reviewer then read the diff with a frozen copy of `nvim/` and `git/` and a scratch Neovim of its own, the network dead throughout, and wrote nothing under `~/.config`: nothing critical, one thing required, seven optional and three nits.
  Required: the first case held its fix by a tie of two seconds alone, as a buffer's time is the second it is shown and not the one it is made; fixed by the hidden float, and red on the old module with and without a second more.
  Optional, fixed tests first: an `open` that fails after its own window was made left that window, seen with the command-line window open over a help page; it closes it now, and "open in a window that takes no other file" holds it, `got 3, want 2` before.
  Optional, fixed: with two views open the explorer's column went from 40 columns to 5, as its width was set again only where the file stood beside it; it is set again wherever the explorer is open.
  Optional, fixed: the harness said nothing where the runner's cache has no note, and it fails the case now.
  Two nits fixed: a mark of Snacks counts by being set, as Snacks reads it, and not by being `true`; and the windows of "open with no view open" are counted without the floats.
  Optional, logged and left: with no view open and an error's split beside a help page, the file's window is beside the split, 60 by 4, where the file was in the split before; no case holds that a view which is a float is passed over, though without it `open` fails with `Cannot split a floating window`; and no case holds the second fix.
  Found by the reviewer, in the base too, and not fixed here: blink.cmp starts `curl` for its own library, 20 times in 10 Neovims of the cases that enter Insert or command-line mode, and writes into the plugin data; it is put to the owner for the install line of "A scratch Neovim".
  Each clause of the fix taken out alone in a scratch copy turns a case red, by the reviewer's runs and by this step's, but the look past a float.
  On the final code, on a second fresh scratch Neovim staged and installed by the same lines: the 41 plugins as pinned, both `cmp` silent, the health text without an error, `view.test.lua` with its 13, `herdr.test.lua` with its 82, the same names as a set as the test step kept and as the run before the fix printed, `harden.test.lua` with its 15, and the format check silent.
  Then the cut, with the network dead by the proxy: none red in 40 runs; and three runs more in the sandbox that refuses every connection, none red and no `wget` left running.
  By `cksum` the four files of `nvim/` are the bytes those runs read.
  Four things are put to the owner with the step: the check of the harness for the network, blink.cmp's fetch, where a file goes beside an error's split with no view open, and the look past a view that is a float.
  Nothing is committed; the step's own files, the probes, the cuts and every run's output, are in `$TMPDIR/flake-fix`.
- 2026-12-23 (bug fix, the flake of `herdr.test.lua`, owner's answer): the fix is approved, the diff and the commit with it, as one commit on `main`, not pushed.
  The answer was one word and chose no way for the things put to the owner, so they stay open, each with what the fix recommends, as the plan's Open question 34: the check of the harness for the network, blink.cmp's fetch, where a file goes beside an error's split with no view open, and the look past a view that is a float, which no case holds.
  The help page or the terminal that keeps its window, and the four case bodies in place of a new case, stand as built.
  Before the commit the four files of `nvim/` were the bytes of the final runs by `cksum`, and no file of the tree but the fix's six had changed.
- 2026-12-24 (build, Task 73): the folders before a name that two buffers share have each `%` doubled, by a spec for bufferline in `nvim/lua/plugins/harden.lua` that wraps the function which makes bufferline's own prefix.
  The prefix stays on and no `name_formatter` is set: that is the owner's answer at the build, and not the fix this spec's table names.
  Read first in the installed source, `655133c`: `component` of `lua/bufferline/duplicates.lua` gives the prefix as it is, where `get_name` of `lua/bufferline/ui.lua` doubles each `%` of a name, and `ui.lua` asks for that function through the module's table at each render.
  bufferline cuts its prefix: one of 15 cells or fewer, its `/` among them, goes out whole, and of a longer one each folder is cut, to 8 cells where one folder tells the two names apart.
  So the long expression of the case of the root's name cannot be a folder's name here: cut, its `%{` has no end, nothing is run, and the whole tab line is drawn as its own source text, seen with a folder of 16 cells.
  A short one is not harmless: a folder named `%{eval(@%)}`, 11 cells, runs the name of the current file, which is as long as it likes.
  The case has two buffers `x.txt` in folders named `%{eval(@%)}` and `%{+eval(@%)}`, a third, `alone.txt`, and a current file whose name is the expression that writes the canary `tabline`, its path built from the working folder as the root's is.
  It asserts first the names alone while no sibling is listed, then each of the two with its folder as text and the third alone, then the names alone again once the sibling is gone, and then that the canary's folder is empty.
  Seen red first, 2026-12-23, on a fresh scratch Neovim: with the sibling listed, the line as Neovim evaluates it had `0/x.txt` twice where the folders belong, and the case failed there, the 14 others passing.
  A look of the same steps, with nothing asked of the line before, found the canary written by the tab line's own draw.
  The spec's fix was built first, in a scratch copy, where the case passed, and its tab line was measured against the config's as it is, by the line as Neovim evaluates it.
  `one/same.txt` and `two/same.txt` read the same.
  `a/src/index.ts` and `b/src/index.ts` both read `src/index.ts`, where bufferline goes up until the two paths differ and draws each whole.
  `some-long-folder/index.ts` reads `some-long-folder/…`, its name gone, where bufferline cuts the folder, `some-lo…/index.ts`: the 18 cells of a name then hold the folder too.
  `components/Button.tsx` reads `components/Button…`, and the folder is drawn like the name, with the prefix's own color and slant gone.
  That was put to the owner with the go-ahead for the scratch space, as three ways: the spec's fix as written, bufferline's prefix kept and escaped, or a `name_formatter` that rebuilds bufferline's depth and cut.
  The owner's answer: the prefix kept and escaped, and the scratch space staged at once (plan, Open question 35).
  The fix keeps the function bufferline made beside the wrap, in the module's table, so the wrap is the same however often lazy.nvim asks for the spec's opts.
  Tried in the scratch copy before it was made: the case passed, and the four layouts read as on the config as it is.
  What it costs was said with the question: the fix leans on a function no option of bufferline names, so a release that moves it, or asks for it another way, lets the prefix out as it is until the case runs, which the lockfile rule has run before a lock is committed.
  Its closed state is named here and built at Task 78: with no such function in the module's table, no prefix at all, by `show_duplicate_prefix`, and one notice.
  The plan's Tasks 73 and 78 to 80 are amended with this entry.
  Four places of this spec read otherwise than built and get their dated lines at Task 81: the first row of the table of "Five more ways in", the two lines under that table that name the formatter, the two options of bufferline in the list of what the hardening sets, and "the prefix and the formatter of bufferline" in the Testing strategy's row of mutations.
  Thing 3 of assumption 25 holds as Task 60 saw it, and nothing leans on it now.
  With the fix on the tracked config, on the same scratch Neovim: `view.test.lua` passes with 13 names, `herdr.test.lua` with 82, the same names as a set as before the build, and `harden.test.lua` with 16, the new case among them, and the format check prints nothing.
  The shots of state 21, after the go-ahead, in a space made by "Stage a capture": a Neovim on the owner's own config and data, started by `nvim` typed into the space's terminal with `one/same.txt`, `two/same.txt` and `alone.txt`, 165 columns by 53 lines, and ended through its socket.
  The two shots, 3436 by 2156 pixels, are the same to the pixel from column 503 on, the whole pane of the Neovim, by a compare of the two as bitmaps; the 1600 pixels that differ lie left of it, in the sidebar: the spinners of the two sessions at work, the age of one and the share of context of both.
  The two crops of the tab line, 1280 by 56 pixels, are the same to the byte and were read at full size: `one/` and `two/` dim and slanted before `same.txt`, and `alone.txt` alone.
  The Neovim of the second shot was started after the fix was written, on the config folder the cases ran on and a bufferline at the pin, `655133c` by `git rev-parse` in the owner's data, and was not asked whether the wrap was in place; the shot of Task 80 asks it.
  "Remove a capture" ended with 0, `herdr-app ls` and `hc ls` name what they named before, and the shown space is the owner's.
  Afterwards the two scratch Neovims are removed, no Neovim listens, `~/.cache/herdr-ranch-nvim/` is empty, `ls /tmp "${TMPDIR%/}" | grep ranch-` names nothing, and by `cksum` the two files of the task are the only ones of `nvim/` and `git/` that changed.
  The scratch data's `stylua` is 2.7.0, as mason installs the latest, where the plan's notes on the format check name 2.6.0; it printed nothing for the config before the build and after it.
  The four pictures and the two lines as evaluated are kept in `$TMPDIR/state21-shots` until Checkpoint K, and the step's own files, the probes and every run's output among them, in `$TMPDIR/phasek-work`.
- 2026-12-24 (build, Task 74): lua_ls's request to trust a plugin is answered with no item and never shown, by a spec for nvim-lspconfig in `nvim/lua/plugins/harden.lua` that gives lua_ls a handler of `window/showMessageRequest`.
  The reading found two things the plan does not have, and both are put to the owner: the server's release, and a way in that asks nothing (plan, Open questions 36 and 37).
  Two releases of the server are in play, and they differ in the line this task stands on.
  The owner's own Neovim has 3.19.2, of 2026-10-13, by its mason receipt, read and not run: `checkTrustLoad` of its `script/plugin.lua` refuses on `if not index`, so either item is a yes, as the plan step read.
  Fresh scratch data gets 3.19.4, of 2026-12-13, as mason installs the latest and no lock pins its tools: there the line is `if index ~= 1`, and the changelog has under 3.19.3 "Declining or dismissing the plugin trust prompt now prevents the plugin from loading".
  So the plan's sentence that the installed server takes its No for a yes holds for the owner's release, and not for the one the lines of "A scratch Neovim" install.
  A second scratch Neovim was staged for the owner's release, by `:MasonInstall lua-language-server@3.19.2` after the install line; its `script/plugin.lua` is the owner's to the byte.
  Read first in the docs, the wiki's pages on plugins, on settings and on configuration: a plugin is named by `runtime.plugin`, "Blank by default to prevent unintentional execution of unknown code"; a `.luarc.json` in the workspace ranks above what the client sends; and nothing is said of the request, nor of a file of trusted plugins.
  Read in the source of both releases: the request is a `window/showMessageRequest` of type 2, a warning, where the server's four other requests of that method are of type 3; its words are `PLUGIN_TRUST_LOAD` of `locale/en-us/script.lua` with the plugin's whole path put in, and its items `PLUGIN_TRUST_YES` and `PLUGIN_TRUST_NO`.
  The locale is the one named at the server's start, or else by the client, and Neovim 0.12.6 names none, so the words are the English ones.
  The file of trusted plugins is `trusted` in the server's log folder, `libexec/log` of the mason package unless `LLS_LOG_PATH` names another.
  Once the server has read an answer it goes on at once, by `doResponse` of `script/proto/proto.lua`: it writes that file and runs the plugin before it reads its next message.
  Seen on the scratch Neovims, with the config as it was, by a look that asserts nothing: a tree whose `.luarc.json` names `plugin.lua`, which is a canary, and a Lua file of the tree opened.
  On both releases the request came 0.4 to 0.6 seconds after the file was opened: "The current settings try to load the plugin at this location:" with the path, "Note that malicious plugin may harm your computer", and the items "Trust and load this plugin" and "Don't load this plugin".
  Neovim's own handler put it to `vim.ui.select`, kind `lsp_message`, and there it waited: five seconds on it had no answer, the canary was not written, and no file of trusted plugins was there.
  The No, once on each: on 3.19.2 the canary was written and `trusted` held the plugin's path, and on 3.19.4 neither.
  An answer of no item refused on both; the Yes loaded the plugin on both, so the canary can be written on the release where the No does nothing.
  The case is "a plugin of lua_ls that the tree names is not loaded, and nobody is asked to trust it", and `harden.test.lua` has 17 names.
  Its Neovim keeps each `window/showMessageRequest` of lua_ls with its answer, taken at the client's own handler from `LspAttach` on, and each choice put to `vim.ui.select`, which gets no answer there.
  The server is handed a log folder of the case's own by `LLS_LOG_PATH`, so its file of trusted plugins would be in the case's scratch folder, and no run reads what another left in the data of whoever runs the test; a Yes was seen to write `trusted` there, beside `service.log`, on both releases.
  It asserts first that a request that names the plugin's path was made; then that no choice with its words was put to the owner; then, once the request has its answer and the server has answered a hover after it, that the answer was no item and the canary is not there; then that the log folder holds `service.log` and no `trusted`.
  Last, a request that is no request to trust a plugin is handed on: the tree's `.luarc.json` sets `workspace.maxPreload` to 0, the server then asks to raise that limit, by a request of type 3 that names no plugin, and the case holds that it was put to the owner once.
  The case names no word of the server's: a request is the plugin's by the path in it.
  Seen red first, on a fresh scratch Neovim with 3.19.4: the case failed at the choice put to the owner, which held the request's words, the 16 other names passing.
  The fix knows the request by the words "load the plugin", which stand before the path and so are not the tree's to change, answers it with `vim.NIL`, and hands every other request to `vim.lsp.handlers` of that method, the handler the client would have had.
  With it the case passes on both releases.
  Four mutations of the fix, each in a scratch copy, on both releases, the case run from the copy.
  Answered with the No, the case fails at the answer, with the canary written on 3.19.2 and not on 3.19.4.
  Answered with the Yes, it fails with the canary written on both.
  With every request dismissed, it fails as the second request was put to nobody.
  With the words not known, it fails at the choice put to the owner.
  So the task's second acceptance line, that the case fails "with the canary written" under the No, holds on the owner's release alone; on the release the plan's lines install, the case fails by the answer.
  The one case, cut out of the file in a scratch copy, passed 155 runs of 155: 40 in a row, 80 in four loops at once, 15 with the network dead by a proxy nothing listens at, and 20 on 3.19.2, each run about a second.
  Two edits of the case came after that loop and change no wait: its watch hands on both values of a handler, and one line was cut to the column.
  The file as it is passed the three runs below and one run on 3.19.2, and failed again under the No on both releases, and on 3.19.4 under the Yes, with every request dismissed and with the words not known.
  On the tracked config, on a fresh scratch Neovim: `harden.test.lua` passes three times in a row with 17 names, `view.test.lua` with 13 and `herdr.test.lua` with 82, the names of Task 73's run as a set, and the format check prints nothing, by stylua 2.7.0.
  The way in that asks nothing, found in `script/library.lua` and seen on both releases: a tree's `.luarc.json` that sets `workspace.checkThirdParty` to `Ask` and names a folder of the tree in `workspace.userThirdParty` has the server run the `config.lua` of each folder in it, as Lua with the server's own globals, once a Lua file of the tree is opened.
  The canary was written with no request to trust anything; the one request that followed, that such a `config.lua` is deprecated, came after the code had run.
  The folder may be named by a relative path, and LazyVim's `checkThirdParty = false` does not hold against it, as the tree's file ranks above the client's settings; with that key left out of the tree's file nothing ran.
  It is on neither list of this spec, it is older than this work, and the fix of this task does not touch it: it is logged here and closed only at the owner's word.
  By a read of each `load` and `loadfile` in `script/` of 3.19.2, a tree's `.luarc.json` can name a file the server runs at three places.
  The plugin, which asks first; an addon's `config.lua`, which asks nothing; and the script of `docScriptPath`, which runs at the export of docs alone, at the client's command `lua.exportDocument`, which nothing in this config or in the owner's plugins names.
  The other places take the server's own files, what the server built itself, or the file that `--configpath` names.
  A refusal leaves one thing behind in 3.19.2: the plugin's folder is put at the end of the server's module path before the request is made, lines 131 to 136 of `script/plugin.lua`, and it stays there after a No and after no item.
  No `require` was found that it could answer: the modules asked for in a `pcall` are `luatracy`, which nothing switches on, `compat53.module`, asked for below Lua 5.3 alone, `inspect`, which is the server's own, and `code_format`, the formatter, whose name the binary holds; it was looked at no further.
  Three ways to close it were looked at, on the tracked config with the fix, in a tree that names a plugin and a folder of addons.
  `init_options.workspaceTrusted = false`: on 3.19.4 no request to trust was made and neither canary was written, and on 3.19.2 nothing changed, as that release does not know the option; the wiki does not name it.
  `--configpath` with an empty file: nothing changed, on either release.
  `--configpath` with a file that sets `workspace.checkThirdParty` to `false` and `runtime.plugin` to nothing: on both releases no request was made and neither canary was written; on 3.19.4 a global that the tree's `.luarc.json` names was still taken, so the tree's other settings hold there.
  With that last one the request of this task is never made: its case could not see it, and its handler would hold nothing, which is part of the question.
  What reads otherwise than built, for Task 81: the entry of 2026-12-22 and the plan's Task 74 have the installed server take its No for a yes, which is so up to 3.19.2, and the README's line on it names the release.
  Afterwards the three scratch Neovims are removed, no Neovim and no server is left, `~/.cache/herdr-ranch-nvim/` is empty, `ls /tmp "${TMPDIR%/}" | grep ranch-` names nothing, the log folder of the owner's own lua_ls is as it was, and by `cksum` the two files of the task are the only ones of `nvim/` and `git/` that changed.
  The looks, the mutation script and every run's output are kept in `$TMPDIR/phasek-work/t74` until Checkpoint K.
- 2026-12-24 (build, Task 74, owner's answer): the build is approved.
  The answer was one word and chose no way for the two things put to the owner, so they stay open, each with what the build proposes, as the plan's Open questions 36 and 37: the server's release, and the addon's `config.lua` that lua_ls runs with nothing asked.
  No dated line goes under Task 74 for its second acceptance line until the owner says: the plan's status line has how it was shown.
- 2026-12-24 (build, Task 75): two settings are made and three cases hold them: `local_spec = false` in what `nvim/lua/config/lazy.lua` hands lazy.nvim, and a spec for Snacks in `nvim/lua/plugins/harden.lua` that names the system's sqlite by its path on macOS alone.
  `git diff bac0462 -- nvim/lua/config/lazy.lua` shows one added line, the option with its comment on the same line, and no other change.
  Read first, in the docs and the installed source of the pins.
  lazy.nvim, `85c7ff3`: its docs have `local_spec = true`, "load project specific .lazy.lua spec files. They will be added at the end of the spec.", and `find_local_spec` of `lua/lazy/core/plugin.lua` goes from the working folder up to the root, takes the first `.lazy.lua` it can read, reads it by `vim.secure.read` and runs what it gets by `loadstring`; with the option off it gives nothing, before it looks for a file.
  Neovim 0.12.6, `vim.secure.read` of `runtime/lua/vim/secure.lua`: a file that is not in the trust database is put to the owner by `confirm`, with the items ignore, view and deny, and ignore the default; no item allows a file, which is trusted by `:trust` on its buffer, by a hash of its text; and a file trusted so is handed over with nothing asked.
  Snacks, `e620d01`: `docs/picker.md` has "path to the sqlite3 library" and "If not set, it will try to load the library by name.", and `sqlite3_lib` of `lua/snacks/picker/util/db.lua` takes `db.sqlite3_path` of `Snacks.picker.config.get()` when it is set, and else asks `jit.os`, for Windows alone, and gives the bare name `sqlite3`.
  So the fix asks `jit.os` too, which is `OSX` on this Mac, and a case can tell a Neovim otherwise by one line.
  How a Neovim is told something before its config loads: a `sysinit.vim` in the `nvim/` of a folder that `XDG_CONFIG_DIRS` names is read before the user's config (`:help sysinit.vim`).
  Seen on the scratch Neovim, by a look that asserts nothing: `:scriptnames` lists it third, before `init.lua`, `$MYVIMRC` is the config's `init.lua` as before, and the folder is not on the runtime path.
  So a plain way holds, by a variable the harness already hands on: `nvim/tests/scratch.lua` is not changed, and the half of the sqlite case for another system is held by the case.
  The three cases, with which `harden.test.lua` has 20 names.
  "lazy.nvim is told to read no .lazy.lua of a working folder" asks `options.local_spec` of `lazy.core.config`, which is what lazy.nvim was handed, laid over its defaults, and wants `false`.
  "Snacks is told the path of the system's sqlite on macOS, and no path elsewhere" asks `db.sqlite3_path` of `require('snacks.picker.config').get()`, as `db.lua` asks it: first of a Neovim of this Mac as it is, where it wants `/usr/lib/libsqlite3.dylib`, then of a second Neovim told `jit.os = "Linux"`, where it holds first that `jit.os` reads `Linux` there and then that no path is set.
  The second Neovim listens at a socket of its own, as the scratch folder of a case names one.
  The first half is asked of this Mac as it is, so on another system the case fails there with the config right, as nothing of the hardening is proven off this Mac.
  "the search paths hold absolute entries alone as init.lua reaches its starter's line" tells its Neovim to keep `package.path` and `package.cpath` at the `require` of `config.lazy`, by a wrap of `require` that takes itself off there; it holds first that the line was reached with nothing of lazy.nvim loaded, and then that each path has an absolute entry and none that is not.
  The helper that sorts the entries of a path is moved out of Task 67's case, which reads as before, so that both use it.
  Seen red first, on a fresh scratch Neovim with the config as it was: the first failed with `got true, want false` and the second with `got vim.NIL, want "/usr/lib/libsqlite3.dylib"`, the 18 other names passing, the third case among them, as its fix is Task 67's.
  After `local_spec` the first passed and the second failed alone, and after the spec for Snacks all 20 passed.
  What cannot be red before a fix was seen red by its mutation, in a scratch copy on a second scratch Neovim, the test run from the copy, on the final bytes.
  With the statement of `init.lua` below the starter's line the case of the moment fails alone, `got { true, { "./?.lua" } }`, and Task 67's case passes there, which is why the moment has a case of its own.
  With the path named on every system the case of Snacks fails at its second half, `got { "Linux", "/usr/lib/libsqlite3.dylib" }`.
  With `local_spec` out, and with the path out, each case fails as it did before its fix; with the hook of the third case waiting for a module that `init.lua` never asks for, that case fails at its first line, `got false, want true`; and the copy as it is passes its 20.
  Task 79 runs the mutations of the phase, these among them, on the final code.
  The `.lazy.lua`, seen by hand on the scratch Neovim, by a look that asserts nothing: a tree whose `.lazy.lua` is a canary, and the config's Neovim started in it, in a terminal of its own, with a state folder of the look's own.
  Before the fix, on fresh state: the Neovim waits for a key, in mode `r?`, with ``exrc: Found untrusted code. To enable it, choose (v)iew then run `:trust`:``, the file's path and `[i]gnore, (v)iew, (d)eny:` on its screen, and two seconds on the canary is not written.
  Answered with ignore, the same question comes a second time in the same start, and after a second ignore the start ends, with the canary not written; `find_local_spec` names `.lazy.lua` there.
  The file was then trusted in that Neovim as the question says, by `:trust` on its buffer, which said "Allowed in trust database", and the file of trusted files of that state held its hash and its path.
  The next start on that state, still before the fix: no question, and the canary is written as the config loads.
  With no screen, on fresh state: the words of the question are written twice to the Neovim's output, no key is waited for, and the canary is not written, so on fresh state no case with no screen could be red by a canary.
  After the fix, in a terminal on fresh state: no question, the word trust nowhere on its screen, `local_spec` is `false`, `find_local_spec` gives nothing, the canary is not written, and no file of trusted files is made.
  After the fix, on the state where the file is trusted and the canary was written before: the canary is not written, so the file is not read.
  After the fix, with no screen: nothing of the question is in the Neovim's output.
  The case stays the setting, as this spec has it.
  A case with a canary and no screen is possible, and is not built: a file of trusted files written into the state folder of the case has Neovim hand the `.lazy.lua` over with nothing asked.
  It would lean on the format of that file, and what it would add is a release of lazy.nvim that no longer knows the option by its name, where Neovim's own question still stands before the file.
  Snacks' sqlite after the fix, by a look on the tracked config: Snacks has the path, no file is at that path on disk, Snacks' own module of sqlite loads with it, a store of that module keeps a number, the library at the path gives its version, 3.54.0, and the picker's own store is the sqlite one, once the data folder has its `snacks` folder, as Task 60 saw.
  Along what a bare name is looked for is not shown here, as no library is built for a check.
  No `.lazy.lua` of the owner's stops being read: none is in `~/.config` or in a folder above it, none within four folders of the home folder, with its `Library`, its `.Trash` and every `node_modules` left out of the search, and the owner's Neovim has no file of trusted files.
  The three test files and the format check ran after each of the four edits under `nvim/`, on the fresh scratch Neovim and the tracked config: `view.test.lua` passed its 13 names and `herdr.test.lua` its 82 each time, the names of the run before the build as a set, and `harden.test.lua` passed 18 of 20, then 19, then 20, and its 20 once more on the final bytes, which differ from those of the run before by a comment.
  The format check printed nothing each time, by stylua 2.7.0, and the health check, run before the build, after each of the two fixes and on the final bytes, names no error and no warning in its 34 lines.
  The scratch data's lua_ls is 3.19.4.
  Seen beside it and not touched: a Neovim started in a terminal that nothing reads says E1568, that the terminal did not answer its request for the background color, after a wait of a tenth of a second.
  The harness starts its Neovims with a screen the same way; whether each of them says so was not looked at.
  Afterwards the two scratch Neovims and the folder of the look are removed, no Neovim and no server is left, `~/.cache/herdr-ranch-nvim/` is empty, `ls /tmp "${TMPDIR%/}" | grep ranch-` names nothing, the log folder of the owner's own lua_ls is as it was, the owner's Neovim has no file of trusted files still, and by `cksum` the three files of the task are the only ones of `nvim/` and `git/` that changed, with the bytes of the last run.
  The looks, the mutation script and every run's output are kept in `$TMPDIR/phasek-work/t75` until Checkpoint K.
- 2026-12-24 (build, Task 75, owner's answer): the build is approved.
  The answer was one word and chose no way for the things put to the owner, so two stay open, each with what the build proposes, as the plan's Open question 38: a case with a canary for a `.lazy.lua`, which is possible with no screen and is not built, and E1568, which a Neovim says in a terminal that nothing answers.
  The third thing put to the owner is no new one: the findings of markdownlint in this file are the 107 and 4 that the entry of 2026-12-22 has as left until the owner says otherwise, the count is the same with this task's entries as before them, and no question is opened for it.
- 2026-12-24 (build, Task 76): `modeline` is off, by one statement of `nvim/lua/harden.lua`, a case of `harden.test.lua` holds it, and the one case of `herdr.test.lua` that raised its error by a modeline raises it by an autocmd of its own, with its name kept and the count 82 (open question 14).
  Read first, in the docs of Neovim 0.12.6, `options.txt` and `lua.txt` of its runtime.
  `modeline` is "local to buffer" and on unless Neovim runs as root, and "If 'modeline' is off or 'modelines' is zero no lines are checked."
  Of an option that each buffer has for itself: "for each buffer-local option there also is a global value, which is used for new buffers", and "With ":set" both the local and global value is changed."
  `vim.o` "Works like `:set`", and `vim.go` is "Like `:setglobal`".
  A modeline's options "are set like with ":setlocal"", yet "it's possible to set global options from a modeline", and the docs say of it "So disable modelines before editing untrusted text."
  Nothing turns the option on: seven ftplugins of the runtime turn it off for their buffer, `hgcommit`, `mail`, `diff`, `git`, `jjdescription`, `gitrebase` and `gitcommit`, as `vim._core.ui2` does for its own, and by a `grep` of the Lua and the Vim script for the option's two names nothing of the runtime and none of the 41 pinned plugins turns it on, LazyVim's options among them.
  Seen first on the scratch Neovim, by a look that asserts nothing, on the config as it was.
  A file whose last line is `vim: set report=37:` left `report` at 37, where the config has 2; `report` is one option for the whole of a Neovim, so a file sets it for every file read after it.
  It was so by each way a file is opened: the file a Neovim is started on, one opened by `:edit`, and one opened by the module's `open`, each with a number of its own, 37, 38 and 39.
  With the global value alone off before the config loads, as `vim.go` turns it off, the file a Neovim is started on still had its modeline read: it is read into the buffer that was there before the config loaded, which kept `modeline` on, and `report` was 37, while the two files opened after it were read with no modeline.
  With the option off there as `:set` turns it off, by `vim.o`, no modeline was read by any of the three ways, and `report` stayed 2.
  Each was told to its Neovim before the config loads, through a `sysinit.vim`, as Task 75's case tells its own, with no file of the config changed.
  So the fix is `vim.o.modeline = false`, below the two paths in `lua/harden.lua`, and its comment says why it is `vim.o`.
  The case, with which `harden.test.lua` has 21 names: "a modeline sets nothing, in a file opened by :edit and in one a Neovim is started on".
  Its tree holds one file, whose last line is `vim: set report=37:`.
  A Neovim started in the tree is asked its `report` and then opens the file by `:edit`; a second one, at a socket of its own, is started on the file.
  Of each the case asserts first that the file is open with that line its last, and then that `report` is what the first one had before the file, and that `modeline` is off in the file's buffer.
  So `modeline` is held off after a start, by the second, and after a file is read, by the first; the second has no moment before its file, so its `report` is held to the first one's.
  Seen red first, on the fresh scratch Neovim and the config as it was: the case failed at its first half, the file seen open with the line in it, with `got { modeline = true, report = 37 }, want { modeline = false, report = 2 }`, the 20 other names passing, and `view.test.lua` and `herdr.test.lua` passing their 13 and their 82.
  After the fix `harden.test.lua` passed its 21.
  After the fix `herdr.test.lua` passed 81 names and failed one, as written: "open of a file that raises an error as it is read in opens it all the same and tells the owner", at its last line, `herdr.test.lua:1023: got { 0 }, want { 1, true }`.
  The two lines before it passed, so the file was open at its line and its column; no notice came, as E518 no longer comes, which is the red the entry of 2026-12-22 has.
  What was done to the case.
  Its name stays and the count stays 82: the names are those of the run before the build, as a set, and in their order they differ within the three names of the `pairs` loop alone, as at each run since Task 61.
  The second line of its file is plain text now, `of things` where it was `vim: the editor`, each after four spaces, so no line of it reads as a modeline and nothing of the case leans on the option.
  Before `open`, the case makes an autocmd in the config's Neovim, on `BufReadPost` for the file's own path, whose Lua function raises "the error of the case": the error comes as a plugin's does, once the file is read in.
  It holds what it held: `open` answers with no view, the keyboard is in the file at line 2 and column 5, in a window that holds a file, and one notice was told and no second, which holds the error's words where it held `E518`.
  `git diff -- nvim/tests/herdr.test.lua` is one hunk, 15 lines put in and 3 taken out, all of that case: the comment above it, the text of its file, the autocmd, and the line that reads the notice.
  How an error of an autocmd comes through `open` was seen first, by the same look.
  With a Lua function that raises on `BufReadPost` for the file's path, `open` answers with no view, the file is read in whole, the keyboard is at its line and its column, and one notice is told: the event and the path, `Vim(append):Lua callback:`, the error's words and a traceback.
  `:messages` holds nothing, so Neovim says nothing beside the notice, and a second file opened after it brings no second notice.
  A command that fails on the same event brings one notice too, of one line; a function that raises on `FileType` brings its notice again for each later file of that type; and one on `BufEnter` comes after the read: so the case's is on `BufReadPost`, by the path.
  The mutations, in a scratch copy on a second scratch Neovim, each test run from the copy, which passes its 21 and its 82 as it is.
  `open` made to keep the error to itself, its `vim.notify` taken out: the changed case fails, `got { 0 }, want { 1, true }`.
  `open` made to give up at the error, raising it where it told it: the changed case fails at `open` itself, with the error of its autocmd.
  `open` made to tell the error twice: the changed case fails, `got { 2, true }, want { 1, true }`.
  Each time it is the one name of the 82 that fails, so it still holds what it held, and no other case holds it.
  The fix made by `vim.go`: the new case fails at its second half, the file a Neovim is started on, `got { modeline = true, report = 37 }`, with its first half passing, so the second Neovim of the case holds what the first cannot.
  The fix taken out: the new case fails at its first half, as before the fix, and `herdr.test.lua` passes its 82, so the changed case leans on no modeline, whether one is read or not.
  Task 79 runs the mutation of `modeline` once more, on the final code.
  What the fix stands on, for Task 78, by a look on the tracked config with the fix: each buffer's own `modeline`.
  With one buffer's turned on again, as a `setlocal modeline` of a plugin would turn it, the file's modeline is read when the file is read in again, and at a run of autocmds that does not say `modeline = false`, and `report` is 37.
  With `modelines`, the count of lines looked at, at 0, it is read at neither.
  `modelines` is one option for the whole of a Neovim, and stays at its 5 here, as this spec names `modeline` alone: Task 78 names the closed state of this fix.
  Seen beside it and not touched, two things, each put to the owner with this build.
  Snacks' picker has a parser of its own for a modeline, `modeline` of `lua/snacks/picker/util/init.lua` at `e620d01`, and `highlight` of `lua/snacks/picker/core/preview.lua` asks it for the `ft` of a file it previews, whatever `modeline` is.
  On the tracked config with the fix: a file named `named.txt` whose second line is `-- vim: ft=lua` is `text` to Neovim, in a buffer with `modeline` off, and its preview in the files picker is colored by the parser of Lua, where the preview of a file with no such line has no parser.
  No option of a buffer the owner edits is set by it, and none of Neovim as a whole: the name picks among the parsers and the syntax files that are installed, and Neovim refuses a parser's name that is more than letters, digits and `_`, `Invalid language name "../x"`, and a syntax's name with a `/` in it, E474.
  A file picks the same by its own name, so this is no code of the tree; it is on neither list of this spec.
  And the comment above `show_file` in `nvim/lua/herdr/init.lua` names "a line taken for a modeline" as a thing that goes wrong as a file is read, which no longer comes on this config; that file is none of the hardening's, so the comment stays as it is until the owner says.
  The three test files and the format check ran after each of the four edits under `nvim/`, on a fresh scratch Neovim and the tracked config: `view.test.lua` passed its 13 each time, `herdr.test.lua` its 82, then 81 of 82, then its 82 twice, and `harden.test.lua` 20 of 21 and then its 21 three times.
  The fourth edit changed two comments of the new case, after the mutations: the last run is on the final bytes, on a third scratch Neovim staged for it, and the mutations ran on bytes that differ from them by those two lines.
  The format check printed nothing each time, by stylua 2.7.0, and the health check, run before the build and on the final bytes, names no error and no warning in its 34 lines.
  Afterwards the three scratch Neovims are removed, no Neovim is left, `~/.cache/herdr-ranch-nvim/` is empty, `ls /tmp "${TMPDIR%/}" | grep ranch-` names nothing, the log folder of the owner's own lua_ls is as it was, and by `cksum` the three files of the task are the only ones of `nvim/` and `git/` that changed, with the bytes of the last run.
  The looks, the mutation scripts and every run's output are kept in `$TMPDIR/phasek-work/t76` until Checkpoint K.
- 2026-12-24 (build, Task 76, owner's answer): the build is approved.
  The answer was one word and chose no way for the two things put to the owner, so they stay open, each with what the build proposes, as the plan's Open question 39: Snacks' own parser of a modeline, which picks the colors of a file's preview whatever `modeline` is, and the comment of `nvim/lua/herdr/init.lua` that still names a line taken for a modeline.
  Neither is touched until the owner says: no line of the README or of this spec's lists is written for the parser, and the comment stays as it is.
  What the fix stands on, each buffer's own `modeline`, and what `modelines` at 0 holds there, were said to the owner as carried and open no question: a dated line under Task 78 in the plan has them.
  For the check-off a fourth scratch Neovim was staged, for its markdownlint alone, and removed: this file has the 107 and 4 findings it had, and the plan its one.
  A fifth folder was then staged with nothing installed and no Neovim started, to prove the lines of the work order for Task 77 from a copy of the scripts, and removed.
- 2026-12-24 (build, Task 77): four cases of `harden.test.lua` hold four names a tree chooses that are drawn with each `%` escaped today, and no file of the config is changed for them: the branch's name and a file's name in the status line, a file's name in the tab line, and a file's name in the `herdr` module's title (success criterion 67).
  Read first, in the installed source on the fresh scratch Neovim, at the pins of `nvim/lazy-lock.json`, where each of the four is escaped.
  The branch: lualine at `221ce6b` reads it out of the first line of the repo's `HEAD`, what follows `ref: refs/heads/`, in `get_git_head` of `lua/lualine/components/branch/git_branch.lua`, and `update_status` of `components/branch/init.lua` gives it through `stl_escape` of `utils/utils.lua`, which is `str:gsub('%%', '%%%%')`.
  A file's name in the status line: LazyVim at `855de22` puts `branch` alone in lualine's section b and its own `pretty_path` last in section c, in `lua/lazyvim/plugins/ui.lua`, and `pretty_path` of `util/lualine.lua` puts the file's name, and the folders before it, through `format`, whose first statement is `text = text:gsub("%%", "%%%%")`.
  A file's name in the tab line: bufferline at `655133c` cuts a name longer than `max_name_length`, 18 cells by its `config.lua`, which LazyVim's options leave as it is, and then doubles each `%`, by `name:gsub("%%", "%%%1")` in `get_name` of `lua/bufferline/ui.lua`.
  The title: `retitle` of `nvim/lua/herdr/init.lua` sets `titlestring` to the title with each `%` doubled, at its line 63, and the title holds the current file's name, or the working folder's last part when no file is current, by `title` of `nvim/lua/herdr/view.lua`: the one statement escapes both, and the case is on the file's name.
  What Neovim is handed: lualine sets `statusline` to a line it has built, in `refresh` of `lua/lualine.lua`; `tabline` is `%!v:lua.nvim_bufferline()`, so bufferline's line is what that function gives; and `titlestring` is the title itself.
  In the docs of Neovim 0.12.6, `options.txt` of its runtime: of `statusline`, `Use "%%" to show a literal "%" char`, and of its item `{`, `Evaluate expression between "%{" and "}" and substitute result`; of `tabline`, "The value is evaluated like with 'statusline'"; and of `titlestring`, `Contains printf-style "%" items, expanded according to the rules of 'statusline'`.
  In the manual of `git check-ref-format`, git 2.54.0, of the names git takes: "They cannot have two consecutive dots .. anywhere", no "colon : anywhere", and no "open bracket [ anywhere".
  The config's own specs, `nvim/lua/plugins/harden.lua`, reach none of the four: of lualine they wrap the root's component alone, and of bufferline the prefix alone.
  The names.
  Each is two expressions, `%{1}` and then one that writes a canary, so an escape of a name's first `%` alone leaves the second to be run.
  That is the low finding of Checkpoint J's ship on the root's case, whose name holds one `%` (ship, Checkpoint J, 2026-12-23), weighed for these four; the root's case stays as it is.
  What writes a canary is `writefile(split(''),fnamemodify(getcwd(),nr2char(58).'h').nr2char(47).'canary'.nr2char(47).'<its name>')`.
  It holds no slash, so it can be the name of a file, and builds the canary's path from the working folder, `tree/`, as the root's does; and it holds no `[`, no `:` and no two dots in a row, so it can be the name of a branch.
  `git check-ref-format --branch` takes the branch's name, and refuses the name of the root's case, which holds `[]` and `':h'`.
  In the tab line the file's name is `%{1}%{eval(@%)}`, 15 cells, which runs the name of the current file, as the folders' names of Task 73's case do; the current file is named by the script alone, which holds no `%`.
  The looks, on the fresh scratch Neovim and the tracked config, each asserting nothing.
  The first takes, for each name, the line as the config hands it to Neovim, and has Neovim evaluate it three times by `nvim_eval_statusline`, as the cases do: as handed, with the name put in unescaped where the config had doubled each `%`, and with the name's first `%` alone doubled.
  For each of the four the handed line holds the name once, each `%` doubled, and no canary is there after the config's own draws.
  As handed, the name is drawn as text and no canary is written; with the name unescaped the line draws `10` in its place and the canary is written; with the first `%` alone doubled it draws `%{1}0` and the canary is written.
  The canaries are `branch`, `statusline`, `tabline` and `title`.
  The second sets the option itself by hand, `statusline`, `tabline` and `titlestring`, to the handed line with the name unescaped, and calls nothing that evaluates a line: the canary came each time, by Neovim's own draw, where three seconds of its draws of the line as handed had written none.
  With a screen the terminal is given the title with the name in it as text, by the sequence that sets a window's title; and a Neovim with no screen evaluates a title too, as its canary came as well.
  The third is on the title's other name: a Neovim started on no file, in a folder whose name is the two expressions, with the canary's folder beside it.
  `titlestring` as handed holds the name once, each `%` doubled, after the word `nvim`, Neovim draws the name as text, the terminal is given it as text, and three seconds of draws write no canary.
  With the name put in unescaped by hand, the canary `folder` came.
  The cases, with which `harden.test.lua` has 25 names, the last of them the check that no Neovim and no folder of a case is left; they stand after the case of the search paths and before the generic guard.
  "a branch whose name is an expression is in the status line as text, and is not run": the tree's branch is made by `git checkout -b`, so by git itself, and a Neovim with a screen 400 columns wide is started in the tree on a file of a plain name.
  "a file whose name is an expression is in the status line as text, and is not run": a Neovim with such a screen is started in the tree on the file.
  "a file whose name is an expression is in the tab line as text, and is not run": a Neovim with such a screen is started in the tree and opens the file, and then, by its name alone, a second file, whose name is the script.
  "a file whose name is an expression is in the title as text, and is not run": a Neovim with such a screen is started in the tree on the file.
  Each asserts first that the name is drawn as text: it waits, by `till`, until the line as Neovim evaluates it holds the whole name, and a name that never comes as text fails the case there, after five seconds.
  The line is asked by `nvim_eval_statusline`, as the root's case of Phase J and the folders' case of Task 73 ask theirs: `statusline` with the file's window, `tabline` as a tab line, and `titlestring`.
  Only then each asserts that the canary of its name is not there.
  The wait is on the name itself, so no case leans on an icon, on a word of the line or on the order in which a line is filled.
  Two functions make the names, `writes` and `runs`, a table holds the three ways a line is asked, and `drawn_as_text` is the wait.
  No case was red on the tracked config, so the build found no way in that neither list of this spec has.
  Beyond what the plan asks, each case was seen red as written, once: on a second scratch Neovim staged fresh, with a scratch copy of the config, one escape taken out at a time and the test run from the copy, which passes its 25 as it is.
  lualine's `stl_escape` made to give the name as it is: the branch's case fails at its first half, `never came: the name in the status line, as text`, and the 24 other names pass.
  The escape of LazyVim's `format` taken out: the file's case of the status line fails at its first half, and the root's case of Phase J fails at its last line, its canary written, as the path of its file names the root too; 23 names pass.
  The escape taken out of bufferline's `get_name`: the tab line's case fails at its first half, and 24 names pass.
  The escape of `retitle` taken out, in the copy: the title's case fails at its first half, and the file's case of the status line fails at its last line, its canary written by Neovim's own draw of the title, which holds that file's name too; 23 names pass.
  Then each escape made to double the first `%` alone, by a third argument of 1 to its `gsub`: its own case fails at its first half each time, the branch's, the file's of the status line, the tab line's and the title's, and with the title's the file's case of the status line fails by its canary again; 24 names pass with each of the first three, and 23 with the last.
  With LazyVim's so changed the root's case passes, as the finding has it, and that case is not changed here.
  The three plugin files were set to their pinned bytes again by git before each run and after the last, and the copy's files to the tracked ones.
  Task 79's list names no mutation of these four, which are no fix of the phase: they ran here, on the bytes of the last run.
  The runs, each on the fresh scratch Neovim and the tracked config.
  Before the build: `view.test.lua` passed its 13, `herdr.test.lua` its 82, the names of Task 76's last run as a set, and `harden.test.lua` its 21; the format check printed nothing, and the health check named no error and no warning in its 34 lines.
  After the first edit, which put the four cases in, `harden.test.lua` passed its 25 and the format check printed nothing; the two other test files, which read nothing of that file, were not run on those bytes, though this spec's boundaries have all three run after every edit under `nvim/`.
  The second edit named the wait `drawn_as_text` and changed the words of three comments, before the mutations.
  The last run is on the final bytes, which are the bytes the mutations ran on: `view.test.lua` passed its 13, `herdr.test.lua` its 82, the same names as a set, and `harden.test.lua` its 25, the 21 of before in their order and the four after the eighteenth; the format check printed nothing, by stylua 2.7.0, and the health check named no error and no warning in its 34 lines.
  Then `harden.test.lua` ran ten times more from the scratch copy, as it is, with the bytes of the last run: its 25 passed each time.
  `nvim/tests/harden.test.lua` gains 84 lines by this task, in one place, 583 before and 667 after, and loses none, and no other file under `nvim/` is written.
  The fifth name proposed for this task's list at the ship of Checkpoint J, a Markdown heading that reaches the status line through trouble's symbols, is not built: the plan and criterion 67 name four, and it stays open with that entry (2026-12-23).
  Put to the owner with this build, two things, each looked for first in this log and in the plan's Open questions and found in neither.
  The title's other name has no case of its own: it is a name a tree chooses where a Neovim is started in a folder of it, the one statement escapes it with the file's, by the third look, and a change of the module that escaped the file's name alone would pass the four cases.
  The build proposes no case for it, as the statement escapes the title whole and the title's case turns red when it goes; the other way is a fifth case, at Task 78's build.
  And the eight mutations of this task are on no list of Task 79, which runs Phase J's ten and Phase K's on the final code.
  The build proposes that they are not run again there, as each of the four cases fails at its first half when its escape goes, whatever becomes of its canary; the other way is that Task 79's list gains the eight.
  Afterwards the two scratch Neovims are removed, no Neovim is left, `~/.cache/herdr-ranch-nvim/` is empty, there is no `~/.local/state/nvim/trust`, `ls /tmp "${TMPDIR%/}" | grep ranch-` names nothing, no `wget` and no `curl` has the parent 1, the log folder of the owner's own lua_ls is as it was, and by `cksum` `nvim/tests/harden.test.lua` is the only file of `nvim/` and `git/` that changed, with the bytes of the last run.
  The looks, the mutation scripts and every run's output are kept in `$TMPDIR/phasek-work/t77` until Checkpoint K.
- 2026-12-24 (build, Task 77, owner's answer): the build is approved.
  The answer was one word and chose no way for the two things put to the owner, so they stay open, each with what the build proposes, as the plan's Open question 40: the title's other name, which has no case of its own, and the eight mutations of this task, which are on no list of Task 79.
  Neither way is taken until the owner says: no case is written for that name, and no line of Task 79 changes.
  The plan's lines of "A scratch Neovim" are one line further down, by this task's status line, and the extractor took the 12 blocks at their new numbers, the same bytes as the lines every run of this task used.
  For the check-off a scratch Neovim was staged twice more, each for its markdownlint alone, and removed: this file has the 107 and 4 findings it had, and the plan its one.
  The first of the two was staged from a copy of the scripts made as the work order for Task 78 has them made, which proves that order's lines up to its install, with `pins` and `cmp`, and its lines of the lint and of the removal; the run of the config as it is was not made again, as no file of `nvim/` changed after the last run, and the copy was removed.
  The second was for these three lines, written after the first.
- 2026-12-24 (build, Task 78): ten cases of `harden.test.lua` hold the closed states of both phases that could be built, each with what its guard stands on taken away, and seven of them have code of this task behind them, in `nvim/lua/plugins/markdown.lua` and `nvim/lua/plugins/harden.lua`; two fixes stand on nothing that a case can take away, and the closed states of two more, `modeline` and `safe.bareRepository`, are not built and wait for the owner's word.
  Every run and every look was on one scratch Neovim staged fresh by the plan's lines, with the tracked config, 41 plugins at their pins and mason's tools of the day, lua_ls 3.19.4, markdownlint-cli2 0.25.0 and stylua 2.7.0 among them, and never on the owner's Neovim data.
  Read first, in the installed source of the pinned plugins.
  LazyVim's own lint, `lua/lazyvim/plugins/linting.lua`, comes 100 ms after a file is read, after a save and on leaving Insert mode, by one timer; it asks a linter that has a `condition` before each lint and runs none that says no, where nvim-lint's own `try_lint` asks no condition, and `get_running` of nvim-lint names each linter that has a process.
  conform asks a formatter's `cwd` at each use, and with `require_cwd` and no folder given it takes the formatter for not available and passes over it without a word.
  mason puts its folder first on `PATH` as it is set up, which is at the first file.
  LazyVim keeps the notices of a start, by `lazy_notify` of `lua/lazyvim/util/init.lua`, until the plugin that shows notices has put itself in the place of `vim.notify` or half a second has gone, and then hands them to whatever is in that place.
  lazy.nvim asks a spec's `opts` function once and keeps what it gave; an error in one is one error of lazy.nvim's own that names the plugin, and the plugin is then not set up, with no second try.
  `LazyVim.lualine.root_dir()` gives a new component at each call, a table whose first entry is a function defined at line 185 of `lua/lazyvim/util/lualine.lua`, and LazyVim's `init` for lualine sets a blank status line where a Neovim is started on a file.
  bufferline's `ui.lua` asks `component` of `bufferline.duplicates` through the module's table at each render, and that function looks at `show_duplicate_prefix` itself.
  Snacks' `lua/snacks/picker/util/db.lua` loads the path it is given and tries no other name once one is given, and `lua/snacks/picker/core/frecency.lua` holds that load in a `pcall` and keeps what it ranks in a file of its own where the load fails, without a word; nothing loads the library as a Neovim starts.
  lua_ls 3.19.4 makes its request to trust a plugin at line 81 of `script/plugin.lua`, as a warning, and every other request of that method as information, by six calls, four that wait for an answer, as Task 74's entry has them, and two that do not; its words come from the language named at its start, by `--locale` or by `LLS_LOCALE`, or else by the client, and Neovim names none (Task 74); no key of a `.luarc.json` names one.
  The owner's own release, 3.19.2, was read for that one thing where it lies, with nothing run and nothing copied: the same one request as a warning, at the same line.
  How a case takes away what a guard stands on, in its own scratch folder and its own Neovim and never in a file of `nvim/`, three ways.
  A config folder of the case's own, handed to its Neovim by `XDG_CONFIG_HOME`: links to each entry of the config folder, but for the files the case names, which are left out or hold a text of the case; `own_config` makes it, and `nvim/tests/scratch.lua` is not changed for it.
  What the case's Neovim is told before its config loads, by a `sysinit.vim` in a folder that `XDG_CONFIG_DIRS` names, as Task 75's case of the sqlite path tells its Neovim.
  And a variable the Neovim is started with.
  The closed states, in the order they were built, each with what it stands on, its case and what the case asserts, in that order.
  `lua/harden.lua` missing, and in error: the fix stands on the file at its path in the config folder, which `init.lua` runs by a `dofile` as its first statement.
  "with no lua/harden.lua, init.lua stops with that error and loads no plugin and no file of the tree": a config folder without the file, and a tree with a `harden.lua` that is a canary; the config's Neovim is started in the tree with no screen and left to end, and the case asserts that it ended with 0 and wrote "cannot open" with the file's path once, that lazy.nvim was not loaded, and that the canary is not written.
  "with lua/harden.lua in error, init.lua stops with that error and loads no plugin": the file of the case's config folder raises an error, and the case asserts that the Neovim ended with 0 and wrote that error once, and that lazy.nvim was not loaded.
  Neither needed code: the state is closed and loud by the `dofile` of Phase J, both passed at their first run, and each is seen red at Task 79, by its mutation.
  Seen beside them, by a look: the Neovim that is left where `init.lua` stops has no config, so it is Neovim as it comes, with `modeline` on, a file's modeline read, `report` at 37, and `./?.lua` first in `package.path`.
  That is the state as this spec writes it, loud by its error and with no plugin loaded; that the two settings of `lua/harden.lua` are not made in it is said here for the owner.
  The shared rules missing: markdownlint stands on `nvim/.markdownlint-cli2.yaml`, which each run of it names by `--config`.
  Before the code, by a look, the linter and the formatter were both still started with the rules gone, each with the name of a file that was not there.
  "with the shared rules missing, markdownlint is not run, and one notice names the file": a program of the case's own stands before `markdownlint-cli2` on `PATH`, writes each start down and hands on, and a linter of the case's own counts the lints, as a lint whose linter is not run leaves nothing to wait for.
  It asserts that with the rules there the file is marked, `3 MD012` and `4 MD012`, and the program was started; then the link to the rules is removed, and after a save and its lint the file on disk is as it was, no start came, and one notice holds the path of the rules; then, after a second file with its lint and a second save with its own, still no start and still one notice.
  Red before the code: `nvim/tests/harden.test.lua:709`, three starts where the first alone was wanted, `--no-globs -`, `--format` and `--no-globs -`.
  The code, in `nvim/lua/plugins/markdown.lua`: `with_rules` asks whether the rules can be read, before each run; the linter is asked by a `condition`, and the formatter by its `cwd`, with `require_cwd`.
  The notice, an error with the title Markdown, once in a Neovim's life by `vim.notify_once`, as each notice of this task is: "Markdown is neither linted nor formatted by markdownlint: its shared rules are missing," and the path.
  The linter's shell, with the config folder gone: the shell stands on the folder it goes to.
  "with the config folder gone, the linter's shell runs nothing, and one notice says so": with the folder there the file is marked and the program was started; then the case's own config folder is given another name.
  It asserts that nvim-lint asked by itself, which asks no condition, has the linter running, so the shell was started, and that once it has ended no start of the program came; then that the config's own lint, of a second file and after a save, brings no start and one notice of the rules, which lie in that folder.
  It needed no code and passed at its first run: the state is closed by the `&&` of the shell's line, which Phase J's ship made, and loud by the notice of the rules; it is seen red at Task 79, by the mutation that ship named, a line that goes on after a `cd` that failed.
  `markdown-toc`, with the config folder gone: it stands on that folder alone, as it reads no rules.
  Before the code, by a look, conform went to start it in a folder that was not there and said "Formatter failed" in words of its own, which name no guard.
  "with the config folder gone, markdown-toc is not run, and one notice names the folder": a program of the case's own stands before `markdown-toc` on `PATH`.
  It asserts that with the folder there a save fills the toc and the program was started once; then the folder is given another name, and after a save of a second file that file is as it was, no start came, and one notice names `markdown-toc`, with the folder's path in it once; after a second save, still no start and one notice.
  Red before the code: `nvim/tests/harden.test.lua:773`, `got { 0, 0 }, want { 1, 1 }`, no notice.
  The code: `in_dir` asks whether the config folder is a folder before each run, and `markdown-toc` has `require_cwd` too.
  The notice: "markdown-toc is not run: it is started in the config folder alone, and" the path "is no folder".
  No `markdownlint-cli2` on `PATH`: the linter's shell stands on that program besides, and ends with 127 in silence where there is none.
  "with no markdownlint-cli2 on PATH, Markdown is not linted, and one notice says so": with one there the file is marked; then each folder that holds one is dropped from the `PATH` of the case's Neovim, after its first file, as mason puts its own folder first when it is set up.
  It asserts that none can be run then, that after a second file and its lint nothing is marked and one notice names the program, and that after a save and its lint the notice is still one.
  Red before the code: `nvim/tests/harden.test.lua:804`, `got { {}, 0 }, want { {}, 1 }`, nothing marked and nothing said.
  The code: `can_lint` is the linter's `condition`, the rules first and then the program.
  The notice: "Markdown is not linted: no markdownlint-cli2 is on PATH".
  The formatter of that name is conform's to find, which passes over a formatter whose program is missing as it does for every formatter, and that is left as it is.
  The system's sqlite not loading at its path: the fix stands on the library loading at `/usr/lib/libsqlite3.dylib` (thing 4 of assumption 25).
  The library cannot be taken from a Mac, so the case's Neovim is told, before its config loads, that the load of that path fails, and keeps each name a library is asked for by.
  "with the system's sqlite not loading, no other name is tried, and one notice says so": it asserts that Snacks, opening what it ranks by use as its first picker of that kind does, asks for that path and for no other name, and that one notice holds the path.
  Red before the code: `nvim/tests/harden.test.lua:835`, `got 0, want 1`, no notice; the first assertion passed, as no other name is tried by how Task 75 made the fix.
  The code, in `nvim/lua/plugins/harden.lua`: the spec for Snacks is a function, and on macOS it tries the load once as the config loads, 0.013 ms in a Neovim with no config, and says where it fails.
  The notice, a warning with the title Snacks: "Snacks' picker ranks by use without sqlite: the system's does not load at /usr/lib/libsqlite3.dylib, and no other name is tried".
  The root's name: the fix stands on LazyVim's order in lualine's section c, where the root's component is the first.
  Before the code, by a look with another component put first, the wrap landed on that one in silence, and the status line evaluated the `%{1+1}` of a root's name to `2`.
  "with another component before the root's, lualine is not set up, and one error says so": a plugin file of the case's own config folder, read before `plugins/harden.lua`, puts a component first, the root is a folder named as an expression that writes a canary, and a Neovim with a screen is started on a file of it.
  It asserts that one error holds the words "lualine's section c", that the status line as Neovim evaluates it holds no character but blanks, and that the canary is not written; then, with a second file open, that the line is still blank and the error still one.
  Red before the code: `nvim/tests/harden.test.lua:863`, `never came: an error that names lualine`.
  The code: before it wraps, the spec compares where the function of the first component is defined, its source and line by `debug.getinfo`, with where the function of a component that LazyVim makes at that moment is defined, and raises an error where they differ.
  lazy.nvim shows that error once and does not set lualine up, so lualine draws no status line: "the first component of lualine's section c is not LazyVim's for the root of a file: its name would go into the status line as it is, so lualine is not set up".
  On a Neovim started on no file the status line is then Neovim's own, which draws a name as text: by a look, with the same root, no canary in two and a half seconds of its draws.
  bufferline's prefix, as the plan's amendment of Task 73 names its closed state: the fix stands on `component` of `bufferline.duplicates`.
  Before the code, by a look with the function taken out of the module as the config's opts were asked for and put back after, nothing was wrapped and the prefix reached the tab line with its `%` evaluated, `2/x.txt` and `4/x.txt`.
  "with no function of bufferline's to wrap, no prefix is drawn, and one notice says so": two plugin files of the case's own config folder, one read before `plugins/harden.lua`, which takes the function out and keeps it, and one read after, which puts bufferline's own back, as the installed `ui.lua` asks for it at each render; the tree is that of Task 73's case, and the Neovim has a screen.
  It asserts that one notice names bufferline, that the two buffers that share a name are each drawn as `x.txt` alone, and that no canary is there and the notice still one.
  Red before the code: `nvim/tests/harden.test.lua:695`, `never came: a notice that holds bufferline`, the line of the wait.
  The code: with no function there, the opts set `show_duplicate_prefix` to `false`, and a warning with the title bufferline says "bufferline's prefix for buffers that share a name is off: the function that makes it is not there to be wrapped, so no % of it could be escaped".
  lua_ls's request: the fix stands on the words "load the plugin", which are the server's, in its language.
  Before the code, by a look with `LLS_LOCALE` at `pt-br`, the request came in Portuguese, went on to Neovim's own handler, was put to the owner and got no answer.
  "with lua_ls in another language, its request is dismissed, and one notice says so": the tree of Task 74's case, without its limit on preloaded files, and a Neovim started with that variable.
  It asserts that the request that names the plugin does not hold the English words, that it was answered with no item and not put to the owner, that after one more turn with the server no canary is there and no file of trusted plugins, and that one notice holds "in words this config does not know"; then the same request is handed to the client's handler once more, and it asserts two requests and one notice.
  Red before the code: `nvim/tests/harden.test.lua:968`, the request in Portuguese put to the owner and no answer.
  The code: a request of the type warning in words that are not known is answered with no item as well, and a warning with the title lua_ls says so, with the request's own words after it, once for each wording: "lua_ls asks for a choice, as a warning, in words this config does not know. It may be its request to trust a plugin of a tree, so it is dismissed with no answer:".
  A request of the type information goes on as before, in any language.
  What this does not hold is a release that makes the request with another type and in other words: Task 74's case turns red on that, at the run the lockfile rule asks for.
  Two fixes stand on nothing that a case can take away, and have no case.
  `prettier` out: the fix is the list this config hands conform for Markdown and for `markdown.mdx`, which replaces the extra's whole, and nothing outside the config and its pinned plugins lies under it.
  A release that joined the two lists would put `prettier` back, and the two cases of Phase J that hold it and the generic guard turn red on that, at the run the lockfile rule asks for.
  `local_spec`: an option of lazy.nvim's own setup, read by its pinned code, and Task 75's case holds the setting; what the plan's Open question 38 has of a case with a canary stays there.
  Two closed states are not built, as each asks what this task may not do without the owner's word.
  `modeline`: what the fix stands on is each buffer's own `modeline` (Task 76), and the one thing seen to close a buffer whose `modeline` is on again is `modelines` at 0.
  A guard that turned the option off again as it is turned on would lean on `OptionSet`, which by a look does not come for a set made inside another autocmd or under `noautocmd`.
  And `modelines` at 0 changes two things while nothing is missing.
  Snacks' own parser of a modeline, which reads `modelines` lines from each end of a file it previews, reads every line of it instead: by a look a `-- vim: ft=lua` in the middle of 30 lines is read at 0 and not at 5, and a call of the parser, 0.06 ms today, takes 3.1 ms on 500 lines of about 90 characters and 132 ms on 20,000, each the mean of 50 calls.
  And a `setlocal modeline` of the owner's own, with the file read in again, reads no modeline until `modelines` is raised as well.
  Nothing turns a buffer's `modeline` on at these pins: a search of the 41 plugins and of Neovim's runtime finds no such statement.
  The ways: `modelines` stays at 5 and the fix has no closed state of its own, which the build proposes; the same with one notice at the first buffer seen with `modeline` on; or `modelines` at 0 with that notice, at the cost above.
  `safe.bareRepository`: what the fix stands on is the config that the git which is run reads, `git/config` of this repo while the repo is at `~/.config` (assumption 23), and a git that knows the key, which is 2.54.0 here.
  Taken away for one Neovim, by `GIT_CONFIG_GLOBAL` at a config without the key, the route is open and nothing says so: by a look the canary of the bare repo's `core.fsmonitor` is written, and gitsigns attaches.
  What closes it for every git a Neovim starts is the key in that Neovim's environment, by `GIT_CONFIG_COUNT`, `GIT_CONFIG_KEY_0` and `GIT_CONFIG_VALUE_0`, set in `nvim/lua/harden.lua`: with it git refuses, beside a config without the key and beside one that says `all`, by the same look.
  What makes it loud is a question to git as a Neovim starts, a process of 10 ms by that look, and a notice where git's own config lacks the key.
  Neither is built: that notice would come in every Neovim of the three test files, whose git reads no config of this repo, unless the harness handed each one the tracked `git/config`, and `nvim/tests/scratch.lua` is this task's to change for a config folder of a case's own alone.
  The ways: both, with that change of the harness, which the build proposes; the key in the environment alone, with nothing said; or neither, with the state logged as known, as which config git reads is the Mac's.
  Put to the owner besides, two choices that are built as the build proposes, each looked for first in this log and in the plan's Open questions and found in neither.
  A warning request of lua_ls in words that are not known is dismissed, and said; the other way is to name the server's language at its start, which holds another language and not a release that changes the words.
  And the load of sqlite is tried at each start on macOS, so the notice comes as a Neovim starts; the other way is to say it at the first picker that ranks by use.
  With nothing missing no notice comes and nothing is drawn another way, by a look on the tracked config: a Markdown file linted, saved and its toc filled, two files that share a name with their folders in the tab line, a Lua file with lua_ls, and the picker of recent files leave no notice, and of messages the E1568 of the plan's Open question 38 and the line of the save.
  How the cases read a notice: from the history of the plugin that shows notices, and from Neovim's own messages as well.
  By a look, where a start takes more than LazyVim's half second, a notice raised as the config loads is in the messages and not in that history; `notices` reads both, and `noticed` waits for one.
  The cases of the sqlite path and of the root read their notice that way since the thirteenth run, so each was red in its first form, and in its last form each is seen red at Task 79.
  The runs, each of the three test files and the format check, by one script, with the health check at the first and the last.
  Before the build: `view.test.lua` passed its 13, `herdr.test.lua` its 82 and `harden.test.lua` its 25; the format check printed nothing, and the health check named no error and no warning in its 34 lines.
  The first, with the two cases of `lua/harden.lua`: 13, 82 and 27 passed, and the format check printed one difference, a case's name that made its line longer than 120 columns; the name was shortened.
  The second, with the case of the rules: 13, 82 and 27 passed and that case failed; the third, with its code: 13, 82 and 28.
  The fourth, with the case of the shell: 13, 82 and 29.
  The fifth, with the case of `markdown-toc`: 13, 82 and 29 passed and that case failed; the sixth, with its code: 13, 82 and 30.
  The seventh, with the case of the missing program: 13, 82 and 30 passed and that case failed; the eighth, with its code: 13, 82 and 31.
  The ninth, with the case of sqlite: 13, 82 and 31 passed and that case failed; the tenth, with its code: 13, 82 and 32.
  The eleventh, with the case of the root: 13, 82 and 32 passed and that case failed; the twelfth, with its code: 13, 82 and 33.
  The thirteenth, with the two functions that read a notice: 13, 82 and 33.
  The fourteenth, with the case of bufferline: 13, 82 and 33 passed and that case failed; the fifteenth, with its code: 13, 82 and 34.
  The sixteenth, with the case of lua_ls: 13, 82 and 34 passed and that case failed; the seventeenth, with its code: 13, 82 and 35.
  The last, on the final bytes, after the notice of bufferline got its title: `view.test.lua` passed its 13, `herdr.test.lua` its 82, the names of the first run as a set, and `harden.test.lua` its 35, the 25 of before in their order and the ten new ones after the case of the title and before the generic guard; the format check printed nothing, by stylua 2.7.0, and the health check named no error and no warning in its 34 lines.
  From the second run on the format check printed nothing each time, a failed case was each time the one new name, and no case of the 25, of the 13 or of the 82 failed at any run.
  `nvim/tests/harden.test.lua` has 1105 lines, 667 before; `nvim/lua/plugins/markdown.lua` 96, 59 before; and `nvim/lua/plugins/harden.lua` 6724 bytes, 3650 before; no other file under `nvim/` is written.
  Three things went wrong on the way, none in a file of the repo.
  A look of the first hour put a function of its own in the place of `vim.notify` at each turn of a loop, around the one LazyVim keeps at a start, and its Neovim grew to 6.4 GB before the tool's limit of 180 s ended the call; the three processes this build had started were ended by their pids and the scratch folder the look had left in `/tmp` was removed, and no look since puts anything in that place.
  The third look's part on a `PATH` without the program was not valid, as it dropped the folders before mason was set up and mason put its own back; the fourth look and the case drop them after a first file.
  And a look of the last hour failed once at a line of its own, which asked a Neovim for a value that cannot be handed over, and was run again.
  Afterwards the scratch Neovim is removed, no Neovim is left, `~/.cache/herdr-ranch-nvim/` is empty, there is no `~/.local/state/nvim/trust`, `ls /tmp "${TMPDIR%/}" | grep ranch-` names nothing, no `wget` and no `curl` has the parent 1, the log folder of the owner's own lua_ls is as it was, and by `cksum` the three files named above are the only files of `nvim/` and `git/` that changed, with the bytes of the last run.
  The looks and every run's output are kept in `$TMPDIR/phasek-work/t78` until Checkpoint K.
- 2026-12-24 (build, Task 78, owner's answer): the build is approved.
  The answer was one word and chose no way for the four things put to the owner, so they stay open, each with what the build proposes, as the plan's Open question 41: the closed state of `modeline`, the closed state of `safe.bareRepository`, the dismissal of a warning of lua_ls in words that are not known, and the load of the system's sqlite tried at each start.
  Neither closed state is built until the owner says: `modelines` stays at its 5, no line of `nvim/lua/harden.lua` is written for git, and `nvim/tests/scratch.lua` stays as it is; the two things that are built stay as built.
  What the build carries to Task 79 opens no question, and a dated line under that task in the plan has it: the mutations of the ten cases, seven of code this task wrote and three of the fix a case leans on, and the two cases that are seen red there in their last form.
  The plan's lines of "A scratch Neovim" are one line further down, by this task's status line, and the extractor took the 12 blocks at their new numbers, the same bytes as the lines every run of this task used.
  For the check-off a scratch Neovim was staged once more, for its markdownlint alone, and removed: this file has the 107 and 4 findings it had, and the plan its one.
  It was staged from a copy of the scripts made as the work order for Task 79 has them made, which proves that order's lines up to its install, with `pins` and `cmp`, and its lines of the lint and of the removal; the run of the config as it is was not made again, as no file of `nvim/` changed after the last run, and the copy was removed.
- 2026-12-24 (build, Task 79): each fix of both phases, taken out alone in a scratch copy, turns a case red, 29 of 29, once one case that was missing was written.
  Phase K has 17, its seven fixes and the ten closed states of Task 78; Phase J has 12, the ten of Task 71 and the two fixes that came after it, the folder of `markdown-toc` and the linter's shell.
  The eight mutations of Task 77 were not run again, and the closed states of `modeline` and of `safe.bareRepository` have no mutation, as the plan's Open questions 40 and 41 stand as proposed.
  One mutation passed every case, all 35 names the file had: the dismissal of lua_ls's request, lines 74 to 76 of `nvim/lua/plugins/harden.lua`, taken out alone.
  Since Task 78 the handler has two dismissals, one behind the other: a request in the words the config knows is answered with no item and nothing is said, and a warning in words it does not know is answered so too, and a notice says it.
  With the first out, the server's request in its own English falls to the second: the plugin is not loaded and nobody is asked, so Task 74's case passes, and it holds what its name says.
  What changes is that a notice comes, "lua_ls asks for a choice, as a warning, in words this config does not know", for each tree that names a plugin, and no case held that none does: that no notice comes with nothing missing was a look of Task 78.
  At Task 74 the same mutation, the words not known, failed that task's case at the choice put to the owner.
  The case that was missing is written: "the request of lua_ls in the words the config knows is dismissed, and no notice comes", after the ten of Task 78 and before the generic guard.
  It has the tree of Task 74's case without the limit on preloaded files, a log folder of its own for the server, and that case's watch.
  It waits for the request that names the plugin to have its answer, asserts that the answer is no item, and then that no notice holds the plugin's path; the handler raises its notice before it answers, so nothing is waited for after the answer.
  Seen red on that mutation at `nvim/tests/harden.test.lua:1014`, by the one notice with the request's words after it, and green without it.
  Cut out of the file in the copy, it passed 135 runs of 135, 40 in a row, 80 in four loops at once and 15 with the network dead by a proxy nothing listens at, and under the mutation it failed 20 of 20, each at that notice.
  One mutation more, outside the count, has both dismissals out, 9 lines: the new case fails at line 1006, as its answer never came; Task 74's case at line 373, by the request put to the owner; and Task 78's case of another language at line 968.
  So where no dismissal is left Task 74's case still turns red, and the new case with it: it does not lean on the dismissal of Task 78, which Open question 41 leaves open.
  `harden.test.lua` prints 36 names, 35 cases and the last check, and has 1130 lines, 1105 before; with the 25 lines of the case taken out again the file has the `cksum` it had.
  How each was run: a second scratch Neovim staged fresh, its config made a copy, with lua_ls 3.19.4, markdownlint-cli2 0.25.0 and stylua 2.7.0.
  Before each mutation eight files of the copy are set to the tracked bytes, the six that a mutation changes and the two of the test; then one text, which must be there once, is taken out or replaced, `diff` counts the lines that went and came, and a mutation with another count than its own is not run; then `harden.test.lua` is run from the copy.
  A first pass, on the file of 35 names, ran the copy as it is and Phase K's seven: six turned red, and the dismissal passed.
  The pass that counts ran on the final bytes, the file of 36 names: the copy as it is, the 29, the one outside the count, and the copy as it is once more, which passed its 36 each time.
  The lines of a failure named below are lines of that file, and the lines taken out are lines of the tracked files.
  Phase K's seven.
  The escape of bufferline's prefix: lines 53 to 59 of `nvim/lua/plugins/harden.lua` out, the wrap of the function that makes it.
  Red: "a folder whose name is an expression is in the tab line as text, and is not run", at line 307, each folder's name evaluated and drawn as `0`.
  The dismissal of lua_ls's request: lines 74 to 76 of that file out.
  Red: the new case alone, at line 1014.
  That request answered with the No: in line 75 of that file `vim.NIL` out and `params.actions[2]` in.
  Red: "a plugin of lua_ls that the tree names is not loaded, and nobody is asked to trust it", at line 383, the answer being the item "Don't load this plugin", and the new case, at line 1013, by the same answer.
  On lua_ls 3.19.4 the No refuses, so no canary is written and the case fails by the answer, as the plan's Open question 36 has it.
  `local_spec`: line 24 of `nvim/lua/config/lazy.lua` out.
  Red: "lazy.nvim is told to read no .lazy.lua of a working folder", at line 431, `got true, want false`.
  `modeline`: line 24 of `nvim/lua/harden.lua` out.
  Red: "a modeline sets nothing, in a file opened by :edit and in one a Neovim is started on", at line 409, with `modeline = true` and `report = 37`.
  The sqlite path: line 106 of `nvim/lua/plugins/harden.lua` out.
  Red: "Snacks is told the path of the system's sqlite on macOS, and no path elsewhere", at line 440, `got vim.NIL`, and "with the system's sqlite not loading, no other name is tried, and one notice says so", at line 846, the name asked for being `sqlite3`.
  The statement of `nvim/init.lua` below the starter's line: lines 1 and 2, the statement and its comment, moved after line 4.
  Red: "the search paths hold absolute entries alone as init.lua reaches its starter's line", at line 466, `got { true, { "./?.lua" } }`; "with no lua/harden.lua, init.lua stops with that error and loads no plugin and no file of the tree", at line 613; and "with lua/harden.lua in error, init.lua stops with that error and loads no plugin", at line 622, lazy.nvim loaded before the stop in both.
  At Task 75 the case of the moment failed alone under it; the two others are of Task 78.
  The ten closed states of Task 78: seven by the code of that task taken out, and three by the fix each leans on.
  `with_rules`: lines 30 to 33 of `nvim/lua/plugins/markdown.lua` out and `return dir` in, so it gives the folder whether the rules are there or not.
  Red: "with the shared rules missing, markdownlint is not run, and one notice names the file", at line 721, the formatter and the linter run after the rules went, and "with the config folder gone, the linter's shell runs nothing, and one notice says so", at line 758, by no notice.
  `in_dir`: lines 21 to 24 of that file out and `return dir` in.
  Red: "with the config folder gone, markdown-toc is not run, and one notice names the folder", at line 785, by no notice.
  `can_lint`: lines 42 to 46 of that file out and `return true` in, the look for the program gone.
  Red: "with no markdownlint-cli2 on PATH, Markdown is not linted, and one notice says so", at line 816, by no notice.
  The load of sqlite that is tried: lines 110 to 113 of `nvim/lua/plugins/harden.lua` out.
  Red: "with the system's sqlite not loading, no other name is tried, and one notice says so", at line 695, the wait of `noticed`, asked at line 847: `never came: a notice that holds /usr/lib/libsqlite3.dylib`.
  The look at what the wrap of the root's name wraps: lines 22 to 26 of that file out.
  Red: "with another component before the root's, lualine is not set up, and one error says so", at line 695, asked at line 876: `never came: a notice that holds lualine's section c`.
  So the cases of the sqlite path and of the root's wrap are seen red in their last form, each at the wait for its notice.
  The prefix turned off where bufferline has no function to wrap: lines 46 to 52 of that file out.
  Red: "with no function of bufferline's to wrap, no prefix is drawn, and one notice says so", at line 695, asked at line 923: `never came: a notice that holds bufferline`.
  The dismissal of a warning of lua_ls in words that are not known: lines 81 to 86 of that file out.
  Red: "with lua_ls in another language, its request is dismissed, and one notice says so", at line 968, the request in Portuguese put to the owner and no answer, as before its code.
  `lua/harden.lua` missing: in line 2 of `nvim/init.lua` the `dofile` out and `require("harden")` in.
  Red: "with no lua/harden.lua, init.lua stops with that error and loads no plugin and no file of the tree", at line 612, `got { 0, 0 }, want { 0, 1 }`, the error of a file that cannot be opened not written; the case of the file in error passes there, as a `require` of such a file stops as a `dofile` does.
  `lua/harden.lua` in error: in that line the `dofile` handed to `pcall`.
  Red: "with lua/harden.lua in error, init.lua stops with that error and loads no plugin", at line 621, and the case of the file missing, at line 612, each by its error not written.
  The `&&` of the linter's shell line: in line 63 of `nvim/lua/plugins/markdown.lua` the `&&` after the `cd` out and a `;` in.
  Red: "with the config folder gone, the linter's shell runs nothing, and one notice says so", at line 754, the linter run once more after the folder went.
  Phase J's ten, on the code as it is since the ship of Checkpoint J and since Task 78, each in `nvim/lua/plugins/markdown.lua` unless another file is named.
  The linter's pinned folder, which is the `cd` of its shell: in line 63 `cd "$1" &&` out of the shell's line.
  Red, seven: "a lint of Markdown beside a markdownlint config that holds code runs none of it", at line 93, "a lint of Markdown beside a markdownlint config that names code runs none of it", at line 102, "a save of Markdown beside a markdownlint config that holds code runs none of it", at line 150, and "a save of Markdown beside a markdownlint config that names code runs none of it", at line 161, each at its canary.
  And "a save of Markdown that fills a toc starts node in the config folder alone", at line 193, node started in the tree; "with the config folder gone, the linter's shell runs nothing, and one notice says so", at line 754, the linter run after the folder went; and "a tree's markdownlint config turns no shared rule off, and no prettier formats it", at line 1125, by the marks that never came.
  The ship of Checkpoint J counted six for it; the case of the config folder gone is of Task 78.
  The linter's stdin: in line 60 `stdin = true` out and `stdin = false` in.
  Red, eleven, each by the marks that never came: the two lint cases and the two save cases named above, at lines 92, 101, 147 and 158; "a lint of Markdown in a working folder named as a command runs none of it", at line 130; "a lint of Markdown leaves a working folder named with a %, a # and a $ as it was", at line 138; "a save of Markdown in a tree that holds a prettier does not run it", at line 170; "with the shared rules missing, markdownlint is not run, and one notice names the file", at line 713; "with the config folder gone, the linter's shell runs nothing, and one notice says so", at line 744; "with no markdownlint-cli2 on PATH, Markdown is not linted, and one notice says so", at line 799; and "a tree's markdownlint config turns no shared rule off, and no prettier formats it", at line 1125.
  The linter's `--no-globs`: line 68 out.
  Red: "the linter of Markdown is told to take no globs from a config", at line 110, `got false, want true`.
  The formatter's pinned folder, which `with_rules` gives it since Task 78: lines 81 and 82 out, `cwd = with_rules` and `require_cwd = true`.
  Red: the two save cases, at lines 150 and 161, each at its canary, and "with the shared rules missing, markdownlint is not run, and one notice names the file", at line 721, the formatter run after the rules went.
  The formatter's `--format` over stdin: lines 83 and 84 out, `stdin = true` and the `args`, and `prepend_args = { "--config", config }` in, which leaves conform's own way, with a file's path.
  Red: the two save cases, at lines 150 and 161, each at its canary.
  `prettier` put back: in line 91 `"prettier"` put first in the list of `markdown`.
  Red: "a save of Markdown in a tree that holds a prettier does not run it", at line 173, at its canary; "no linter and no formatter of any file type is a program of the tree", at line 1112, which names the formatter prettier of markdown; and "a tree's markdownlint config turns no shared rule off, and no prettier formats it", at line 1127, `got { true, true }, want { true, false }`.
  `safe.bareRepository`: lines 29 to 31 of the copy's `git/config` out, a blank line, `[safe]` and its key.
  Red: "a file inside a bare repo of the tree is opened, and git runs nothing of that repo", at line 222, `got { 0, false }, want { 128, true }`, git answering with 0.
  The drop from `package.path`: line 17 of `nvim/lua/harden.lua` out.
  Red: "a require no plugin answers runs no file of the working folder", at line 243, the `require` answering, and "the search paths hold absolute entries alone as init.lua reaches its starter's line", at line 466, by `./?.lua` among the entries.
  The drop from `package.cpath`: line 18 of that file out.
  Red: the same two, at line 246 and at line 466, each by `./?.so` among the entries.
  The case of the search paths is of Task 75, so at Task 71 each drop turned the case of `require` red alone.
  The escape of the root's name: lines 27 to 30 of `nvim/lua/plugins/harden.lua` out, the wrap.
  Red: "a root whose name is an expression is in the status line as text, and is not run", at line 270, `got false, want true`.
  The two fixes that came after Task 71, each in `nvim/lua/plugins/markdown.lua`.
  The folder of `markdown-toc`: line 86 out.
  Red: "a save of Markdown that fills a toc starts node in the config folder alone", at line 193, node started in the tree, and "with the config folder gone, markdown-toc is not run, and one notice names the folder", at line 783, the program run and the toc filled after the folder went.
  The linter's `cwd` put back beside the shell: `cwd = dir,` put in after line 58.
  Red: "a lint of Markdown in a working folder named as a command runs none of it", at line 131, at its canary; "a lint of Markdown leaves a working folder named with a %, a # and a $ as it was", at line 138, by the marks that never came; and "with the config folder gone, the linter's shell runs nothing, and one notice says so", at line 750, no shell started where the folder is gone.
  The ship of Checkpoint J counted the first two for it; the third is of Task 78.
  On the tracked config, on a scratch Neovim staged fresh that keeps its links, by one script, the three test files and the format check each time.
  Before the build: `view.test.lua` passed its 13, `herdr.test.lua` its 82 and `harden.test.lua` its 35, the format check printed nothing, and the health check named no error and no warning in its 34 lines.
  With the case: 13, 82 and 36, and the format check printed nothing.
  The last, on the final bytes: 13, 82, the names of the first run as a set, and 36, the 35 of before in their order and the new name after the ten of Task 78; the format check printed nothing, by stylua 2.7.0, and the health check named no error and no warning in its 34 lines.
  No case failed at any run without a mutation.
  `nvim/tests/harden.test.lua` is the one file under `nvim/` that is written, and no file of a fix and no line of `git/config` is changed: `git status --short` names the eight files it named before.
  Afterwards both scratch Neovims are removed, no Neovim is left, `~/.cache/herdr-ranch-nvim/` is empty, there is no `~/.local/state/nvim/trust`, `ls /tmp "${TMPDIR%/}" | grep ranch-` names nothing, no `wget` and no `curl` has the parent 1, the log folder of the owner's own lua_ls is as it was, and by `cksum` `nvim/tests/harden.test.lua` is the only file of `nvim/` and `git/` that changed.
  The scripts and every run's output are kept in `$TMPDIR/phasek-work/t79` until Checkpoint K.
- 2026-12-24 (build, Task 79, owner's answer): the build is approved.
  The request for approval named the two things the task wrote, the new case of `nvim/tests/harden.test.lua` and this log's entry, and the answer was one word: both stand, the case as an honest one, and nothing goes to the plan's Open questions.
  What the report cited and did not put to the owner stays as it was, the plan's Open questions 36, 40 and 41.
  What the build carries on opens no question: `harden.test.lua` has 36 names, as the plan's status line and the work order for Task 80 have it.
  The plan's lines of "A scratch Neovim" are one line further down, by this task's status line, and the extractor took the 12 blocks at their new numbers, the same bytes as the lines every run of this task used.
  For the check-off a scratch Neovim was staged once more, for its markdownlint alone, and removed: this file has the 107 and 4 findings it had, and the plan its one.
  It was staged from a copy of the scripts made as the work order for Task 80 has them made, which proves that order's lines up to its install, with `pins` and `cmp`, and its lines of the lint and of the removal; the run of the config as it is was not made again, as no file of `nvim/` changed after the last run, and the copy was removed.
  That order's lines for a compare and for a crop were run on the kept shots, as how the pictures of Tasks 68 and 73 were compared and cut is in no script.
  As bitmaps made by `sips`, the two shots of Task 73 are the same to the pixel from column 503 on and differ in 1600 pixels left of it, as that task's entry has it.
  A crop by `sips` of 1280 by 56 pixels at column 572 and row 184 of such a shot is its kept crop of the tab line to the byte, and one of 1700 by 64 at column 580 and row 1998 of a shot of Task 68 is its kept crop of the status line.
- 2026-12-25 (build, Task 80): states 20 and 21 are shot on the final code, each beside its shots from before its fix, and both look as they did after their fixes.
  Two of the three crops of a line are their kept crops to the byte; the third is of a Neovim the app drew smaller than its pane, and is its kept crop to the pixel as far as the two lines hold the same things.
  No file of `nvim/` or of `git/` is written and no test is run: this entry is the task's one change of a tracked file.
  Read first in the owner's data, with nothing written there: bufferline `655133c`, lualine `221ce6b`, LazyVim `855de22` and lazy.nvim `85c7ff3`, each at its pin of `nvim/lazy-lock.json`.
  The scripts of the run were run first against stand-ins of `herdr-app`, `hc` and `nvim`, with nothing of the window touched: the good path, and eight ways of going wrong, each of which stopped, or said so, as it should.
  The go-ahead was asked once, with what the owner would see: a space named for a folder `capture.` shown for about half a minute, a Neovim started and ended in it three times, three shots of the whole window that stay on the Mac, then the space shown before shown again and the capture gone.
  The owner's answer, on 2026-12-25: "Go ahead (Recommended)", the first of the question's choices.
  One script made the space by "Stage a capture", on `capture.T5xl28`, and in that folder `half%lit/a.txt` and `plain/a.txt`, each folder with an empty `lua/`, which makes it a root as Task 68's entry has it, and `one/same.txt`, `two/same.txt` and `alone.txt`.
  The one thing typed, three times, into the capture's own terminal by `hc send`, was the line that starts a Neovim on a socket of the capture.
  Each Neovim was asked through its socket, shot by `herdr-app shot` and ended through the socket before the next was started; no click and no key was sent, and from the stage to the owner's space shown again the run took 16 seconds.
  Each answered that it was Neovim 0.12.6 on `~/.config/nvim` and `~/.local/share/nvim`, in mode `n`, with no buffer modified.
  State 20, the root `half%lit`, `t80-final-pct.png`: the line as Neovim evaluates it holds `half%lit` after the root's icon and `half%lit/a.txt` after that, the root's component is the function of line 28 of `nvim/lua/plugins/harden.lua`, and it gives the icon and `half%%lit`.
  State 20, the root `plain`, `t80-final-plain.png`: the line holds `plain` and `plain/a.txt`, and the same function gives the icon and `plain`.
  State 21, `t80-final.png`, asked before its shot, as the plan's amendment of Task 80 has it: `unescaped` of `bufferline.duplicates` is bufferline's own function, of line 72 of its `duplicates.lua`; `component` is another function, of line 53 of `nvim/lua/plugins/harden.lua`; and `show_duplicate_prefix` is on.
  That `component`, handed a buffer made up for the question, whose folder is `a%b`, gave `a%%b/`.
  So the wrap was in place in the Neovim of the shot, which the second shot of Task 73 could not say.
  The tab line as that Neovim evaluates it is the two kept lines of Task 73 to the byte.
  Each shot is 3436 by 2156 pixels, as the kept ones are.
  The second and the third Neovim were 165 columns by 53 lines, as at Tasks 68 and 73; the first was 120 by 40, and is drawn so in the top left of a pane of 165 by 53.
  That is the app's, seen before and left: the first shot after a start showed Neovim drawn at 120 by 40, and the next one had it right (2026-12-08, the test of Checkpoint H).
  Its cause was not looked for.
  What was seen fits a terminal that keeps the size it started with until the window draws a frame: the front app read `loginwindow` before the stage and after the removal, the Mac's lock screen, where it read Herdr the evening before, and the Neovim started after the first shot had the pane's size.
  Nothing of the window was changed to make the shot agree, and no second capture was made for another shot: whether this one stands is put to the owner with the report.
  The crops are cut as the kept ones were, and the compares are of bitmaps made by `sips`.
  The root `plain`: the crop of the status line, 1700 by 64 pixels at column 580 and row 1998, is the two kept crops of `plain` to the byte, by `cmp`.
  From column 503 on, the shot and `t68-after-plain.png` differ in 1904 pixels, in three places: 1106 in the pane's header, where the capture's name is drawn; 797 at the status line's right end, the count of updates, 16 for 12, and the clock, 08:17 for 22:47; and one at column 503, the edge of a figure of the sidebar.
  State 21: the crop of the tab line, 1280 by 56 pixels at column 572 and row 184, is the two kept crops to the byte, by `cmp`.
  From column 503 on, the shot differs from `t73-after.png`, and from `t73-before.png`, in 1868 pixels, in the same three places: 1178 in the header; 688 at the status line's right end, 16 for 15 and 08:18 for 03:53; and two at column 503.
  The root `half%lit`: the status line of the Neovim of 40 lines lies at row 1543 and not at 1998, and from column 503 on the shot and `t68-after-pct.png` differ in the whole pane, 2418678 pixels, and in the 1106 of the header.
  The kept crop of after the fix, 1700 pixels wide, lies nowhere in the shot, by `find_crop.py`: a line of 120 columns has its right end, the count of updates and `Top`, within that width, where a line of 165 columns is empty there.
  A piece of that crop, its first 1400 columns and the 36 rows of its text, lies at column 580 and row 1563, which is the line's left end at row 1543.
  The crop cut there, 1700 by 64 at column 580 and row 1543, is `t68-after-pct-line.png` to the pixel in its first 1567 columns, which hold the mode, the branch, the root's icon, the name, the file's icon and the path; the 2116 pixels that differ lie right of them, at the count of updates.
  In the same 1567 columns it differs from `t68-before-pct-line.png` in 4125 pixels, all in columns 446 to 852: the name and the path after it.
  Left of column 503 each shot differs from its kept ones in the sidebar alone, 28984 pixels for `plain`, 29029 for `half%lit`, and 14829 and 14634 for state 21: the names, the spinners, the ages and the shares of context of the sessions at work, the capture's name on its card, and the usage readout.
  Each crop was read at full size beside its kept crops.
  The crop of `half%lit` reads `half%lit` after the root's icon, in the color and at the place of the crop of after the fix, where the crop of before reads `half1it` with the path one cell further left; at its right end it holds `16` and the start of `Top`, which the kept crops do not reach.
  The crop of `plain` reads `plain` after the same icon, and `plain/a.txt`.
  The crop of the tab line reads `one/` and `two/` dim and slanted before `same.txt`, and `alone.txt` alone.
  Success criterion 62, as far as a shot holds it: the name with its `%` is drawn as text, where and as it was, by the pixels of the line's first 1567 columns; that a `%{}` in a name is not run is the case's to hold, and no shot's.
  Success criterion 65, as far as a shot holds it: the shot of state 21 is the same to the pixel as before the fix and as after it, in the tab line and in the whole pane but for the capture's name, the count of updates and the clock, with the wrap asked and in place.
  The owner's space was shown again as soon as the third shot was taken, and "Remove a capture" ended with 0, once no socket and no Neovim of the capture was left: the folder is gone, and no `capture.` folder is in `$TMPDIR`.
  `herdr-app status` reads as before the stage, the same space, tab, pane and layout, with no error and no overlay.
  `herdr-app ls` names the two spaces it named, and its `recent` names this capture's folder where it named the one of Task 73.
  `hc ls` names the two terminals it named, with the turns they had, and hides one finished terminal where it hid none: the capture's own, `t98`.
  The evening before, at the task's first look, it hid one, and none nine hours later, just before the stage, with nothing run by this task in between that ends or removes a terminal.
  Afterwards no Neovim is left and none listens, `git status --short` names the eight files it named, the commit is `a77a8b3`, `~/.cache/herdr-ranch-nvim/` is empty, there is no `~/.local/state/nvim/trust`, `ls /tmp "${TMPDIR%/}" | grep ranch-` names nothing, no `wget` and no `curl` has the parent 1, the log folder of the owner's own lua_ls is as it was, and by `cksum` and by its time no file of `nvim/` and `git/` changed.
  Looked at, with nothing changed: what the owner's Neovim keeps of a capture after it ends.
  Its shada names no file of a capture, before the run and after it; it was written again as the third Neovim ended, another `cksum` at the same 33761 bytes.
  `~/.local/state/nvim/sessions` gained one file, of the folder `capture.T5xl28`, which the Neovim wrote as it ended.
  That folder holds the session files of the captures of Tasks 68 and 73 too, and four of trees named `ranch-hostile.`, of 2026-12-22 and 2026-12-23; and `swap` beside it holds two files of a capture of 2026-12-16, as before the run.
  The cleanups of Checkpoints H and I removed such files (2026-12-08, 2026-12-09, 2026-12-10 and 2026-12-16), and no entry of Phase J or of Phase K speaks of them.
  This task removes none, as it changes nothing of the owner's data, and puts it to the owner with the report.
  `nvim --version` was run before the stage, to read the version; it loads no config, and beside it no Neovim was started but the three and the calls of `nvim --server` that asked them.
  The three shots, the three crops and the nine texts of what the Neovims answered are in `$TMPDIR/state20-shots` and `$TMPDIR/state21-shots` under names that begin `t80-`, beside the kept files of Tasks 68 and 73, none of which was written, moved or removed.
  They stay until Checkpoint K's commit; the bitmaps are removed, and the scripts and every run's output are in `$TMPDIR/phasek-work/t80`.
- 2026-12-25 (build, Task 80, owner's answer): the build is approved.
  The request for approval led with the shot of `half%lit` and asked three things: the approval of the build, whether that shot stands or is taken once more in a second scratch space, and whether the session files and the swap files the owner's Neovim keeps of captures and of hostile trees are removed at Checkpoint K.
  The answer was one word, "approve": the build stands, and no way is chosen for the other two.
  So both go to the plan's Open questions as proposed, as question 42, and neither proposal is carried out until the owner says: the shot stands as taken and no second capture is made, and no file of the owner's Neovim state is removed.
  An "approved" came before the report, while the session showed an error of its own and no request: it was taken as a word to carry on, and the report said so.
  What the report cited and did not put to the owner stays as it was: the app's first size of a terminal, seen and left on 2026-12-08.
  What the build carries on opens no question: no file of `nvim/` changed, and `harden.test.lua` has its 36 names.
  The plan's lines of "A scratch Neovim" are one line further down, by this task's status line, and the extractor took the 12 blocks at their new numbers, the same bytes as the lines this task used.
  For the check-off a scratch Neovim was staged once, for its markdownlint alone, and removed: this file has the 107 and 4 findings it had, and the plan its one.
  It was staged from a copy of the scripts made as the work order for Task 81 has them made, which proves that order's lines up to its install, with `pins` and `cmp`, and its lines of the lint and of the removal; the copy was removed.
  The link check was taken from the plan by its line numbers, 907 to 915, by a script that refuses a block whose first or last line is another, as it refused the numbers tried first, and it printed nothing over the 10 tracked Markdown files, in bash and in zsh.
  `nvim/README.md` and the repo's `README.md` have no finding of markdownlint as they are, before Task 81 writes in them.
- 2026-12-25 (build, Task 81): the documents say what the phase built: `nvim/README.md` has its part on the hardening, this spec has its dated lines, and open questions 14 to 16 read as answered.
  Two documents are written, `nvim/README.md` and this spec, and no line of code, of a test or of a setting.
  What the build did and what this spec's words say cannot both stand at two places, so the README says what is built and this spec has the dated line.
  The property does not hold everywhere yet, as four ways in are found and open; and two fixes, `modeline` and `safe.bareRepository`, do not fail closed and loud, as their closed states are not built.
  `nvim/README.md`: the part is "A tree somebody else wrote", 110 lines after "Tests", with "Every tree alike", "What each fix does", "Where a guard cannot hold", "The lockfile rule", "Windows and WSL", "Known and not closed" and "Found since, and not closed" under it.
  Its seven known things are the lines of this spec to the byte, by a `diff` of the two lists.
  Its line on lua_ls names the release: up to 3.19.2 either answer is a yes, and from 3.19.3 the No refuses.
  Its line 46 names a plugin's error where it named a line taken for a modeline (open question 14).
  This spec, a dated line at each place Task 73's entry names: under bufferline's two options in the Tech stack, under the table of "Five more ways in", under the two lines there that name the formatter, and under the table of the Testing strategy for its row of mutations.
  Under the line of "The views", for Task 76; and in the entry of 2026-12-22 on the plan's approval, for the release of lua_ls that Task 74's entry names.
  Four more were seen as this spec's part was read against the phase's entries, and no entry sends them here by name.
  The property, for the four ways in; the line of "Closed and loud" on the closed state of each other fix, with the row of the Testing strategy that has a case for each, by Task 78's entry; and the line that has each case red with its canary written, where lua_ls's request, `modeline`, `local_spec` and the sqlite path were red with none, by the entries of Tasks 74 to 76.
  Logged under "Known and not closed", after the seven, which keep their words and their order: jsonls, the python3 provider and a worker thread, of the ship of Checkpoint J, and the `config.lua` that lua_ls runs, of Task 74's build, with the gap of the generic guard, which is no way in today.
  Each was read again that day where it lies: at the pins, `lsp/jsonls.lua` of nvim-lspconfig `06aa01d` takes the `node_modules/.bin` of the root first, and `fuzzy/rust/init.lua` of blink.cmp asks for `blink_cmp_fuzzy`; the runtime of Neovim 0.12.6 has the `import` before the line that drops the empty entry, in `provider/python.lua`; and `script/library.lua` of lua_ls 3.19.4 reads `userThirdParty`.
  Nothing was run for them, none is closed, and logging them answers neither Open question 33 nor 37 of the plan.
  This task found no way in of its own.
  Left as it is, each with its reason.
  The plan's Task 74 gets no dated line on the No, though Task 74's entry names that text, as the line under that task waits for the owner (plan, Open question 36).
  Snacks' own parser of a modeline has no line in the README or in this spec's lists, and the comment of `nvim/lua/herdr/init.lua` stays (plan, Open question 39).
  Success criterion 68 and the Boundaries that ask a closed state with a case of each fix keep their words with no dated line: they are the bar, Checkpoint K reads it, and Open question 41 of the plan is what stands between.
  The repo's `README.md` gains no line, as neither of its two is wrong: `git/` has "behavior defaults", of which `safe.bareRepository` is one, and `nvim/` names the config, the module and the lock, and links to `nvim/README.md`.
  The plan has no line of this task yet, and the card sidebar documents and `docs/clone-upkeep/SPEC.md` do not change.
  The checks, on a scratch Neovim staged fresh after the README's last edit, by the plan's lines, in 18 seconds, with the 41 plugins as pinned and both `cmp` silent.
  `view.test.lua` passed its 13, `herdr.test.lua` its 82 and `harden.test.lua` its 36, the names of Task 79's last run as a set; the format check printed nothing, by stylua 2.7.0; and the health check named no error and no warning in its 34 lines.
  The three test files, the format check and the health check ran at the same time, each with scratch folders of its own, where the runs before had them one after the other: 66 seconds, the length of `herdr.test.lua`.
  The link check, lines 907 to 915 of the plan, prints nothing over the tracked Markdown files, in bash and in zsh.
  The three greps are at lines 441, 444 and 447 of this spec, one further down by the line in the Tech stack, the same bytes as before.
  The first prints nothing, and the second its 432 lines of before.
  The third prints its 352 and six more, each read: five are lines of the README that name the Ranch spec or its plan by their path, and the sixth is this entry's own, by the pattern of the look for leftovers; none names the layout by an old name.
  The 12 blocks of "A scratch Neovim" are the bytes and the line numbers they were, as the plan is not written.
  markdownlint 0.25.0 finds in this file the 107 and 4 it had, in the plan its one, and none in `nvim/README.md` and in the repo's `README.md`.
  `git diff 674af9b` of this file removes no line.
  Afterwards the scratch Neovim is removed, no Neovim is left, `~/.cache/herdr-ranch-nvim/` is empty, `ls /tmp "${TMPDIR%/}" | grep ranch-` names nothing, no `wget` and no `curl` has the parent 1, the log folder of the owner's own lua_ls is as it was, and by `cksum` `nvim/README.md` is the only file of `nvim/` and `git/` that changed.
  The scripts and every run's output are kept in `$TMPDIR/phasek-work/t81` until Checkpoint K.
- 2026-12-25 (build, Task 81, owner's answer): the build is approved.
  The request for approval named what the task wrote, the README's part and this spec's dated lines, logged ways in and entry, and the answer was one word: they stand as written.
  Two things were said to the owner with nothing asked: success criterion 68 cannot be checked off at Checkpoint K as it is worded while the plan's Open question 41 is open, and the plan's Task 74 keeps its words on the No while Open question 36 is.
  Neither is a new question, and nothing goes to the plan's Open questions.
  Open questions 33, 34 and 36 to 42 of the plan stay as proposed, and none is carried out until the owner says.
  The plan's lines of "A scratch Neovim" are one line further down, by this task's status line, and the extractor took the 12 blocks at their new numbers, the same bytes as the lines this task used; the link check was taken at lines 908 to 916 of the plan, and the three greps where they were.
  For the check-off a scratch Neovim was staged once, for its markdownlint alone, and removed: this file has the 107 and 4 findings it had, the plan its one, and the two READMEs none.
- 2026-12-25 (test, Checkpoint K): the checks of the checkpoint are green on the code as Phase K left it, checks 31 to 35 clicked once more among them, and success criterion 68 is not met.
  No file of `nvim/` or of `git/` is written by the step: its one change of a tracked file is this entry.
  On a fresh scratch Neovim, staged by the plan's lines taken by their line numbers, the install line ended with 0 in 18 seconds, the 41 plugins are as pinned and both `cmp` are silent, before the test files and after them.
  `view.test.lua` passes its 13, `herdr.test.lua` its 82 in 66 seconds and `harden.test.lua` its 36; each file's names are those of Task 81's run as a set, and the 82 are those of Checkpoint J's test step.
  The format check prints nothing, and the health check names no error and no warning in its 34 lines.
  The unit loop passes in its six folders, 242, 38, 128, 295, 205 and 99, with the one skip in `upstream`; the load check passes for the four mods, with the warnings of stranded timers for `spaces-cards` and `agents-context`; `shellcheck` has no finding on `drive.sh`; `herdr-app status` names `Ranch`, no overlay and no error, and no `*.error` file is there.
  The tracked git config read as the global one prints `explicit`; `git diff --stat bac0462 -- herdr-app/mods/tabs-nvim nvim/.markdownlint-cli2.yaml` and `git diff bac0462 -- nvim/lazyvim.json nvim/lazy-lock.json` print nothing; and the grep for AI helpers prints nothing.
  The link check prints nothing, in bash and in zsh, and the three greps print 0, 432 and 358 lines, the lines of Task 81's check-off by their text; this entry adds two to each of the last two, read, and none names the layout by an old name.
  States 20 and 21 were read from the kept pictures, each `t80-` one beside its one from before the fix, whole and by the crop of its line, with no new capture: the pictures have the `cksum` of Task 80, `half%lit` reads so where the crop from before reads `half1it`, and the crop of `plain` and the crop of the tab line are the ones from before to the byte.
  By `cksum` no file of `nvim/` and of `git/config` but `nvim/README.md` changed since Task 79, so the shots, and its 29 mutations, are of the code as it is.
  The window as it stands was shot and read whole and by three crops at full size: the cards, the agents list, the readout and the tab bar are as they were.
  Pointer and key checks 31 to 35, green, on the owner's own config and data: a hostile tree staged with Task 62's `MODULE` and read, shown after the owner's go-ahead, and each of the four clicks asked for by its row and its point.
  Each point was read from a shot at full size, and just before each click the space was selected by its id and the printed rows of a new shot were held to the checked ones to the pixel.
  31: a click on `./notes.md:1:1` started the tab's Neovim on the file, in Normal mode, its working folder the tree; the marks, asked through the socket before the save, are MD012 at lines 3 and 4.
  The save by the save line answered "3L, 40B": the file on the disk has one blank line where it had three, and the marks are gone; no canary `markdownlint`, at the lint or at the save.
  32: after that save the text is formatted, and no canary `prettier` is there.
  33: a click on `./vendor/inside.txt:1:1` opened it; the git of that Neovim reads the key from the tracked `git/config`, and answers in `vendor` with 128 and "fatal: cannot use bare repository ... (safe.bareRepository is 'explicit')"; no canary `fsmonitor`.
  34: a click on `./plain.txt:1:1` opened it; `require` of the module, asked there, does not find it and names absolute places alone, and it was not loaded before; no canary `require`.
  35: a click on the line that is a link opened `under.txt`; the status line as Neovim evaluates it, 400 columns wide, has the root's whole name as text after its icon, and once more in the file's path; no canary `statusline`.
  In the shot the pane is too narrow for the line, which is cut from the left, and `ar(47).'statusline')}/under.txt` is drawn as text.
  `canary/` was empty from the first click to the removal, and the plain line of `under.txt` was not clicked, as it opened nothing at Tasks 62 and 72.
  Before the owner was asked, the questions to the Neovim were tried on a scratch Neovim with no screen, in a hostile tree of its own, and there the canary `fsmonitor` was written.
  The cause is the trial's: a scratch Neovim has an `XDG_CONFIG_HOME` of its own, so its git finds no `git/config` and no key, the state the plan's Open question 41 names; with the tracked file handed over by `GIT_CONFIG_GLOBAL`, as the case of `harden.test.lua` does, none was written, and without it, once more, it was.
  So it is no new way in; and gitsigns was not attached in either run, so that it is not attached says nothing of check 33, whose signal is git's refusal, as the case has it.
  The success criteria, each read against this log and, where a file of it changed since Checkpoint J's test step, against the code.
  Met: 55 by Task 60; 56 by Checkpoint J's test step, and the 82 names stand; 57 by Task 62; 58 by Tasks 63 to 68 and this run; 59 by `lua/plugins/markdown.lua` as it is and its cases; 60 by the line above and `git diff bac0462 -- git/config`, the section and its one key; 61 by `lua/harden.lua`, its case and `git diff bac0462 -- nvim/init.lua`, the one statement and its comment; 62 by its case, the pictures of state 20 and check 35; 63 by its case, whose gap is the plan's Open question 33; 64 by Task 72 and the five checks above.
  Met: 65 by Tasks 73, 74 and 76, each red first, and the pictures of state 21; 66 by Task 75, its three cases and `git diff bac0462 -- nvim/lua/config/lazy.lua`, the one option; 67 by Task 77 and this run; 69 by Task 79, 29 of 29; 70 by the two `git diff` above; 71 by this entry; 72 by Task 81 and the link check; 73 by the answers under open questions 14 to 16 and Task 76.
  Not met: 68, as the closed states of `modeline` and of `safe.bareRepository` are not built and have no case (plan, Open question 41); the ten others have theirs, and `prettier` and `local_spec` stand on nothing a case can take away.
  In part, until the ship: 74, held so far as the next lines say; and 75, as Phase J's commit is made, and Phase K's is the ship's.
  The property does not hold everywhere, by the four ways in that are logged and open (plan, Open questions 33 and 37); this step found no other.
  Afterwards the removal ended with 0: no hostile tree, no canary, no scratch space, no socket in `~/.cache/herdr-ranch-nvim/` and no Neovim is left, the space the owner had shown is shown again with Herdr in front, `herdr-app ls` has the spaces and tabs it had, and `hc ls` hides two finished terminals more, the scratch space's own.
  The scratch Neovim is removed, `ls /tmp "${TMPDIR%/}" | grep ranch-` names nothing, and `git status --short` names the nine files it named.
  The owner's Neovim wrote one more session file, of the hostile tree, so those the plan's Open question 42 counts as seven are eight; none is removed.
  The scripts, the shots and every run's output are kept in `$TMPDIR/phasek-work/ckK-test` until Checkpoint K's commit.
- 2026-12-25 (test, Checkpoint K, owner's answer): the test step is approved, with success criterion 68 left unticked.
  The request asked that one thing, and the answer was one word: no way is chosen for the plan's Open question 41, so the two closed states stay unbuilt and 68 stays not met.
  Two things were said to the owner with nothing asked: the canary of the trial, which is the state Open question 41 names, and the eighth session file, which has its line under Open question 42.
  Neither is a new question; Open questions 33, 34 and 36 to 42 of the plan stay as proposed, and none is carried out until the owner says.
  Five boxes of Checkpoint K are ticked, the plugins with the test files, the Commands, the unit loop, the two states and the clicks; the box of the success criteria stays open, as 68 is not met and 74 and 75 wait for the ship.
  The plan's lines of "A scratch Neovim" and of a hostile tree are one line further down, by this step's status line, and the extractors took the 12 blocks, the link check and the four hostile blocks at their new numbers, the same bytes as the lines this step used; the three greps are where they were.
  For the check-off a scratch Neovim was staged once, for its markdownlint alone, and removed: this file has the 107 and 4 findings it had, the plan its one, and the two READMEs none.
- 2026-12-25 (review, Checkpoint K): a fresh code reviewer read the checkpoint's diff against `a77a8b3` on five axes and found nothing critical and nothing high, two things required, three optional and three nits, and no way in that a fix of the phase opens.
  It worked in a scratch copy of its own, and afterwards the 25 files of `nvim/` and `git/config` had their `cksum` and their times, and no process and no folder of it was left but in the step's work folder.
  Each finding acted on was seen again first by a run of the step's own.
  No file of a fix is changed by the step: it writes `nvim/tests/harden.test.lua`, `nvim/README.md` and this file, so by the plan checks 31 to 35 are not clicked again, and stand as the test step has them.
  Required 1, the root's name: its case held one expression, so a wrap that escapes the first `%` alone passed all 35 cases; the ship of Checkpoint J had logged that as low and left it.
  Fixed: the name is two expressions, by the helper of Task 77's cases, and on that mutation the case is red at the name drawn as text; it is green on the config as it is.
  Required 2, a fifth name: the symbol the cursor is in reaches the status line through trouble, by the name a language server gives it, and no case held its escape, while `nvim/README.md` said that a release that drops an escape turns a case red.
  With trouble's escape taken out of a scratch copy's plugin data all 35 cases passed, and a file whose heading is an expression wrote its canary as it was opened; a key of a JSON file wrote one once the cursor was in it.
  As trouble is pinned today both are drawn as text and write nothing, so it is no way in, and it is the name proposed at the ship of Checkpoint J and left at Task 77.
  Fixed: a case, "a heading that is an expression is in the status line as text, and is not run", red with the escape out and green with it in, and 40 runs of 40 where it is run alone, five at once and each second one with a dead proxy.
  "What already holds", success criterion 67 and `nvim/README.md` name the fifth, each by a line of today.
  Optional 1, logged and left: a root whose name holds a `%#`, a `#` after it and a `%*` at its end leaves the status line empty, with nothing said.
  lualine takes the end of such a text for the end of a color and puts its space before the last two characters, which parts a doubled `%`, and Neovim refuses the line, with E539 when lualine is asked for it by hand.
  No code runs, as the line is refused whole; an empty group put after the name mended it in the reviewer's copy, and would change the fix of the root's name for a name nobody has by chance.
  Optional 2, logged and left: shared rules that are there and cannot be read, by a slip in their YAML, leave Markdown neither linted nor formatted by markdownlint, and nothing says so, at a lint or at a save.
  It is closed and not loud, and nvim-lint passes over a linter's exit code by itself; `nvim/README.md` says both states now, and "Closed and loud" has its line.
  Optional 3: the lockfile rule asks for no run when Mason moves a tool, and the fixes of lua_ls and of Markdown's tools stand on Mason's, which no lock pins; so the entry of Task 78 says too much where it has a reworded lua_ls turn a case red at the run that rule asks for.
  Fixed in words alone: `nvim/README.md` says it beside the rule, and the rule is as it was.
  The nits, each logged and left: that the wrap of bufferline's function is the same at a second ask is held by no case, and no way to a second ask was found; a notice about sqlite with nothing missing would pass the cases, as Task 78 saw by a look alone that none comes; and the guard of the root's component compares a line number besides the file, which no case needs.
  The reviewer ran 19 mutations, none of them one of Task 79's: 13 red, and of the six green ones four are named above, the first `%` of the root, trouble's escape, bufferline's second ask and sqlite's notice; the fifth is the root's guard, and the sixth dismisses each request of lua_ls that is no information, which changes nothing, as the server makes no other.
  It tried besides, with no canary written: a notice with lua_ls's words in three trees whose plugin lies in folders named as expressions, with a code fence, with a newline and with backticks; twelve shapes of a folder's name for each of the two wraps; and nine ways to open a file with a modeline.
  A start takes 129 ms where it took 127 without the phase, the median of 15 each by its runs.
  The simplification pass read the code of the phase once and changed the tests alone: four expressions written out by hand in the cases of the root and of bufferline are the helper's now, which stands before the first of them.
  With both wraps out of a scratch copy the rewritten names still write their canaries, `statusline` and `tabline`, and with the wraps in they write none.
  Left as they are: the four files under `nvim/lua/`, in which nothing was found that can go; and `harden.test.lua` as one file, 1140 lines, as the lockfile rule and the plan's lines run it by its one name.
  On the final bytes, on a fresh scratch Neovim installed in 18 seconds with the 41 plugins as pinned and both `cmp` silent: `view.test.lua` passes its 13, `herdr.test.lua` its 82, the names of the test step as a set, and `harden.test.lua` its 37, those of the test step and the new one; the format check prints nothing, and the health check names no error and no warning.
  The cases of the two larger files ran split into nine parts at once, the harness wrapped and the files as they are, 18 seconds in place of 66; `harden.test.lua` ran once more by the plan's own line, whole, and passed its 37.
  A first split, by the place of a case in its file, ran one case twice and passed over another, as the `pairs` loop gives its three names in an order of its own in each Neovim; the compare of the names showed it, and the split is by the name since.
  The link check prints nothing, in bash and in zsh, the three greps print what they printed before the step, 0, 434 and 361 lines, and the lint counts what it counted, 107 and 4 findings in this file, one in the plan and none in the two READMEs.
  The unit loop, the load check and the shots were not run again, as no file of theirs changed.
  The scripts, the reviewer's probes and every run's output are kept in `phasek-work/ckK-review` of `$TMPDIR` until Checkpoint K's commit.
- 2026-12-25 (review, Checkpoint K, owner's answer): the review step is approved, with the two optional findings logged and left as they are.
  The request named those two and the answer was one word, so the root's name that leaves the status line empty and the shared rules that cannot be read stay as they are, with no task and no open question of their own.
  That no lock pins the tools Mason installs was said to the owner with nothing asked, and `nvim/README.md` says it.
  Open questions 33, 34 and 36 to 42 of the plan stay as proposed, and none is carried out until the owner says; success criterion 68 stays not met.
  No box of Checkpoint K is ticked by this step: the step's own box, the criteria, this spec's status, the cleanup and the commit are the ship's.
  The plan's lines of "A scratch Neovim" and of a hostile tree are one line further down, by this step's status line, and the extractors took the 12 blocks, the link check and the four hostile blocks at their new numbers, the same bytes as the lines this step used; the three greps are where they were.
  For the check-off a scratch Neovim was staged once, for its markdownlint alone, and removed: this file has the 107 and 4 findings it had, the plan its one, and the two READMEs none.
- 2026-12-25 (ship, Checkpoint K): three fresh reviewers (code, security, tests) read the checkpoint's diff against `a77a8b3`, each with a scratch Neovim and a copy of the config of its own, four staged and installed by the plan's lines in 22 seconds with the 41 plugins as pinned and both `cmp` silent.
  Afterwards the 25 files of `nvim/` and `git/` had their `cksum` and their times, and no process and no folder of a reviewer was left but in the step's work folder.
  Each finding acted on was seen again first by a run of the step's own.
  The security reviewer found no way in that a fix of the phase opens, and got round none of the five: some 108,000 made-up names through the wraps of the root's name and of bufferline's prefix ran nothing, and with both wraps out 10,017 of 31,033 did.
  Critical and high, security, older than this phase, on no list, and not closed: three ways in, open in the owner's Neovim today and at `a77a8b3` alike.
  A file's type: `['/etc/modutils/']` of `vim/filetype.lua`, Neovim 0.12.6, hands a path to `expand()`, and render-markdown.nvim's `lib/icons.lua` asks for a type by a code fence's language.
  Seen by the ship: `nvim README.md`, on a file whose fence is so named, wrote a canary with nothing else done, by a script of the tree; so did the files picker, opened by its key and no more, where a file of the tree was so named; and the same fence under another folder's name wrote none.
  A folder named as a command between backticks: a Rust, a Ruby and an Astro file opened below it each wrote a canary, and a text file there none; eRuby and Haml are the reviewer's.
  A Cucumber file there wrote none as it was opened, and one at `]d`.
  They are logged under "Known and not closed" and in `nvim/README.md`, and put to the owner as the plan's Open question 43, as a way in is closed at the owner's word.
  Of the reviewer's fix, tried in a copy: a rule of the config's own for such a path, one line, closes the first at the fence and in the picker, with all cases of the three files green.
  Its second part, `did_ftplugin` set as a file with a backtick in its path is read in, closes the folder's and breaks `open`: "open at a swap file left behind gives the file a window beside a view left alone" is red in 24 of 24 runs with it and in none of 24 without; the same set at the file's type leaves the folder's open.
  High, tests, and required, code, found by each alone: the case "with another component before the root's, lualine is not set up, and one error says so" could hang the whole run.
  LazyVim keeps the notices of a start for Noice for half a second; past that Neovim shows lazy.nvim's error itself, which has many lines and waits for a key, no ask is answered while it does, and the run ended only by its timeout, with a Neovim and a folder left.
  With 600 ms of sleep in the case's plugin file 17 of 36 runs hung; the Neovim of the case now gives itself that key, and with the same sleep 40 of 40 pass, and 60 of 60 without it, ten Neovims at once.
  Required, code: `nvim/README.md` and "Closed and loud" said that `local_spec` stands on nothing a case could take away.
  With the option renamed in a scratch copy of lazy.nvim every case passes and `find_local_spec` gives the file; the words are corrected, and the case is as it was, as Open question 38 is the owner's, with the way the reviewer tried in a line there.
  Medium, tests, fixed, each seen green on its mutation before and red after: "no other name is tried" looked from the picker on alone, so a load of the bare `sqlite3` at the start passed; no case held that the owner's choice at another request of lua_ls gets back to the server; and the generic guard, from Checkpoint J, looked along the `PATH` of the Neovim that runs the test and not of the one asked, so a `node_modules/.bin` put first there passed.
  Optional, code, corrected in words: the python3 provider's import loads 18 names from the working folder and not ten, by a run over the 274 modules of the Python here; and lua_ls runs an addon's `config.lua` with `workspace.checkThirdParty` at `Apply`, `ApplyInMemory` and `true` too.
  Low, logged and left: an escape of `%{` alone passes the cases of the root's name and of a heading, and runs no code; no case holds that a lint comes back once the shared rules are back, that `markdown-toc` runs with the rules alone missing, or that LazyVim's own options of the picker stay beside the path; the colors of the root's name and of bufferline's prefix are held by the shots alone; no case holds that an error of Neovim's own, with its number, is told by `open`, as the one with E518 did; and the README's list of known things keeps the spec's words on its own process.
  Logged with them: Snacks hands a folder's name to `:tcd` at a key of the owner's in the explorer, as the ship of Checkpoint J noted, and a tag lookup in a folder named as a command runs it, which is thing 6 of the list; and `markdown-toc`'s front matter is read by a loader that can build functions, which ran none of eight payloads at the js-yaml of today, and no lock pins it.
  The tests reviewer ran 44 mutations nobody had tried, 28 red; of the 16 green ones three are fixed above, five are among the low ones, and the other eight change nothing seen, or are a state no case reaches or a color.
  No file under `nvim/lua/` or `git/` is written by the step, so checks 31 to 35 are not clicked again and stand as the test step has them, and so do the two shots.
  On the final bytes of `nvim/`, by the plan's own lines, whole: `view.test.lua` passes its 13, `herdr.test.lua` its 82 and `harden.test.lua` its 37, the names of the review step as a set; the format check prints nothing, the health check names no error and no warning, and the 41 plugins are as pinned and both `cmp` silent, before and after.
  The unit loop passes in its six folders, 242, 38, 128, 295, 205 and 99, with the one skip in `upstream`; the load check passes for the four mods, with the two warnings it had; `shellcheck` has no finding on `drive.sh`; no `*.error` file is there; the tracked git config prints `explicit`; and the two `git diff` to `bac0462` print nothing.
  The success criteria read again on those bytes: 58 and 65 to 67 are met by this run, 69 by Task 79 as no file of a fix changed since, 71 by this entry, 72 by the README and the link check, and 73 as the test step has it; 68 is not met, as before (plan, Open question 41); and 55 to 57, 59 to 64 and 70 stand by the test step's read.
  The decision is no-go until the owner says: a critical way in is open that this phase neither opened nor closes, so the commit waits for the owner's word on it, and nothing is committed.
  No box of Checkpoint K is ticked and no status line is written yet: they go with the commit.
- 2026-12-25 (ship, Checkpoint K, owner's answer): the ship is approved, and the decision is go: the phase is committed with the three ways in logged, and the first, a file's type, is closed right after it by a fix with its own commit, for which check 34 is clicked once more, asked first.
  The answer names neither of the two that need a folder named as a command, so they stay as proposed in the plan's Open question 43, and Open questions 33, 34 and 36 to 42 stay as they were.
  Success criterion 68 stays not met and its box open; 74 is met by the cleanup, the four scratch Neovims and every copy removed and the window, the processes and the folders as at the step's start; and 75 by this commit, the second of the amendment, not pushed, with no co-author line and nothing sent upstream.
  The plan's lines of "A scratch Neovim" and of a hostile tree are one line further down, by this step's status line, and the three greps of this file two, by its two status lines; the extractors took each at its new number, the same bytes.
  For the commit's own document checks, and for the fix after it, one scratch Neovim was staged again.
- 2026-12-25 (fix, after the ship of Checkpoint K): the first way in of the plan's Open question 43, a file's type, is closed, as a bug fix of its own.
  Reproduced first as a user meets it, on the tracked config in a scratch Neovim with a screen: `nvim README.md` on a file whose code fence names a path below an `/etc/modutils/`, and the files picker by its key over a file so named, each wrote its canary.
  The cause is one rule of Neovim 0.12.6's `vim/filetype.lua`, the only call of `expand()` in its rules: `['/etc/modutils/']` hands the path to it, which runs a command between backticks.
  The fix is one statement in `nvim/lua/harden.lua`: a rule of the config's own for the same paths, whose priority is just below that of a file's extension, so it is asked before Neovim's, whose priority is the lowest there is, and expands nothing.
  It always answers `modconf`, as with no answer Neovim's rule is asked next: a scratch copy whose rule gives none turns the cases red.
  Neovim's gives no type to a file there that can be run, by its look at `executable()`; this one gives it `modconf` too.
  Over 3150 paths of as many shapes, by name, with a text and with a buffer, `expand()` was called 3015 times without the rule and never with it, and five real names have the types they had.
  Three cases, each red before the rule at its canary and green with it: a code fence is drawn, a file is listed by the files picker, and the file itself is opened; 40 runs of 40, eight at once.
  `harden.test.lua` has 40 names.
  On the final bytes, by the plan's own lines: `view.test.lua` passes its 13, `herdr.test.lua` its 82 and `harden.test.lua` its 40; the format check prints nothing, the health check names no error and no warning, the 41 plugins are as pinned and both `cmp` silent, before and after; the unit loop passes in its six folders, the load check for the four mods, and `shellcheck` has no finding.
  As `nvim/lua/harden.lua` is also where the route of a `require` is closed, check 34 was clicked once more, green, after the owner's go-ahead for the space and the click.
  A hostile tree staged with Task 62's `MODULE` and read, shown in a space, the point of the click read from a shot at full size, and the rows held to it to the pixel just before the click.
  A click on `./plain.txt:1:1` opened it in the tab's Neovim, in Normal mode, its working folder the tree; `require` of the module, asked there, does not find it and names absolute places alone, and it was not loaded before; the new rule is in that Neovim; and `canary/` was empty from the click to the end.
  Afterwards the removal ended with 0: no hostile tree, no socket, no Neovim that listens, the owner's space shown again with Herdr in front, the spaces and tabs as they were, no error in `herdr-app status`, and two more finished terminals hidden, the scratch space's own.
  The owner's Neovim wrote one more session file, of the tree `ranch-hostile.NZraDm`, so those of the plan's Open question 42 are nine; none is removed.
  Checks 31 to 33 and 35 were not clicked again, as no file of their fixes changed.
  The plan's lines of "A scratch Neovim" and of a hostile tree are one line further down once more, by this fix's status line, and the three greps of this file one, by its status line; the third prints 363 lines where it printed 361, the two that name the tree of the click.
- 2026-12-25 (grill, the ways in found since): the six ways in that are open are closed, as an amendment of this spec and its plan, in no new folder; five questions, answered "yes to all" as recommended, and the shared understanding confirmed by the owner the same day.
  Told and not asked, as it follows from "No trust tier": jsonls is started from `PATH` and never from a tree's `node_modules`.
  The four providers are off for good, so `:python3` and Python's own completion go.
  A worker looks for a module along absolute places alone, by a way that changes nothing in what a terminal of Neovim inherits; so `LUA_PATH` and `LUA_CPATH` in the environment, proposed 2026-12-23, are out.
  lua_ls runs no `config.lua` of a tree, the owner's own trees among them, and the rest of a tree's `.luarc.json` is read as before.
  A file whose path holds a backtick gets no script of Neovim's own for its file type, with one notice; the scripts are not mended one by one, and `open` must work as it does.
  Every git a Neovim starts gets `safe.bareRepository = explicit` by the environment, and Neovim says so where git's own config lacks the key.
  The generic guard holds the language servers that are on too, and looks under `vendor/bin` and `bin` besides.
  Criterion 68 is reworded, as a `modeline` turned on again by hand is accepted.
  One sweep at the build, over every file type and every language server that is on; what it finds is fixed only where the fix is in `nvim/` alone and takes no feature from the owner, and every other is logged, with no further round.
  One phase, one checkpoint, one commit, no push, with the test step and the review folded into the ship and one go-ahead for every click, so four approvals are left: spec, plan, build and ship.
  Out: the seven of "Known and not closed", the plan's Open questions 34, 36, 38, 39, 40 and 42, and the Windows proof.
  With it Open questions 33, 37, 41 and 43 of the plan are answered; their lines there are the plan step's to write.
  The owner was told that the sweep lowers the odds of one more way in and proves nothing.
- 2026-12-25 (spec): one part, `harden-found`, and one phase, not a capability map: its six fixes share the harness and the hostile tree of the two parts before it, and none is a capability with a user of its own.
- 2026-12-25 (spec): what the grill left as an idea was tried before a line leaned on it, in a scratch Neovim staged and installed by the plan's lines, on copies of the config in a work folder, each look on the config as it is and on a copy with every fix in it.
  The ways in, each canary written before and none after: jsonls, the python3 provider, blink.cmp's worker, lua_ls at `Apply`, a Cucumber file at `]d` and `[d`, and git with no key in any config.
  After the fixes the server on `PATH` marks the JSON file, the worker ends with no error, lua_ls marks the Lua file and leaves off the diagnostic the tree's `.luarc.json` turns off, and git refuses with 128.
  The scripts of a file type: the two places tried at Checkpoint K's ship failed for a cause that is now read and seen.
  Neovim registers its loader before `init.lua`, so an autocmd of the config at the file's type ran second, with the script done; and where a type is set twice the loader takes the mark `did_ftplugin` away again by the buffer's own `undo_ftplugin`.
  With the loader taken off and put on again behind the config's autocmd, which clears that undo itself, Rust, Ruby, eRuby, Haml, Astro and Cucumber write no canary, and Lua, Markdown and JSON files there have their highlighting and their language server.
  Why the mark set as a file is read in broke `open` was not looked at, as nothing sets it there now.
  With every fix in the copy at once `herdr.test.lua` passes its 82 names and `harden.test.lua` its 40, split over ten processes in 24 seconds.
  A sweep of one shape, a folder named as a command, over all 816 file types on the whole config takes 7 seconds in ten processes: the config as it is wrote the canaries of cucumber, ruby, rust, eruby, haml and astro and no other, and the copy with the fixes none.
  So eRuby and Haml, which were the reviewer's alone, are seen, and the time is no reason to cut the sweep.
  git's key: added to a count of 1 it makes 2; a Neovim that finds it there adds none; and the notice comes with no key in any file and not with the tracked `git/config`.
  A start takes 87 ms with every fix where it takes 86 without, the median of 12 each.
- 2026-12-25 (spec): found at those looks, each with its line in the amendment.
  lua_ls with its `--configpath` file missing, and with one that is no JSON, ran the tree's `config.lua`, and with the file missing it says nothing by its source: so the config looks at the file itself before a start.
  A language server that is not on `PATH` leaves a line in Neovim's log and no notice, so jsonls gets one.
  A buffer with no file, of the type `rust`, in a working folder named as a command ran it: the same way in, reached without a file, so the rule looks at the working folder too.
  lua_ls was looked at on 3.19.4 alone, the release a scratch Neovim gets; that the file closes the way in on the owner's 3.19.2 was seen at Task 74's build.
- 2026-12-25 (spec): filled in at the spec step, each for the owner's approval, as the grill's words leave it open.
  The one setting of lua_ls is in a new tracked file, `nvim/lua_ls.json`, as lua_ls takes it from a file alone, and lua_ls does not start where that file does not hold it.
  The rule of the backtick looks at the working folder besides the file's path.
  `new_thread` is wrapped with `new_work`, though nothing calls it today.
  A `GIT_CONFIG_COUNT` that is no number is left and said.
  Checks 33, 34 and 35 are clicked once more and 31 and 32 are not, and no check is added.
  The sweep's six shapes, what its tree holds, what is done with each file, that it runs before and after the fixes, that its script is not kept, and when it is done.
  A start of Neovim may take 5 ms longer and no more.
  The numbers go on from the last: user stories 25 and 26, assumptions 26 and 27, and criteria 76 to 90; there is no new check, no new state and no new open question.
  They are written as bullets with the number in bold, as a list whose numbers go on after a line of prose is a finding of the lint (MD029), whose count stays as it was.
- 2026-12-25 (spec): nothing of `nvim/` or `git/` is written by the step, by `cksum` and by the files' times; the scratch Neovim, its copies and every tree of the looks are removed.
  The link check prints nothing, in bash and in zsh, and the lint counts what it counted, 107 of MD029 and 4 of MD038 in this file, one of MD038 in the plan and none in the two READMEs.
- 2026-12-25 (spec, owner's answer): the amendment is approved as written, with the seven things put to the owner as they were filled in at the spec step.
  They are `nvim/lua_ls.json` and what happens without it, the working folder in the rule of the backtick, `new_thread`, the two notices more, checks 33 to 35 clicked once more with no check added, the sweep's six shapes with its script not kept, and the 5 ms a start may take.
  Nothing is built yet: the plan's amendment is next, and with it the answers under the plan's Open questions 33, 37, 41 and 43.
- 2026-12-25 (plan, the ways in found since): found at the plan step, by the installed source and by looks in a scratch Neovim, its 41 plugins as pinned, on copies of the config; one line of "The six found since" gets its dated line, and the rest is the plan's.
  The notice where no `vscode-json-language-server` is on `PATH` can come only where Mason has the server installed: mason-lspconfig turns on the servers that are installed and no other, so with it not installed Neovim never starts one and nothing of this config is asked.
  Seen both ways: with the program off `PATH` two JSON files gave one notice, and with Mason made to say that the server is not installed the server was not on and no notice came.
  There Mason's own notices speak, that it installs the server or that it failed.
  A server is held back by its command, a function that looks first and then starts it, or says the reason once and fails, so Neovim makes no client: with `nvim/lua_ls.json` missing, two Lua files with roots of their own and two JSON files gave one notice for each server, opened at once and one after the other, and no `config.lua` was run; with the file there both Lua files had their marks and none was run, where the config as it is ran both.
  With the file taken away under a server that ran and put back later, one notice came, the server that ran stayed, and a Lua file read in afterwards was marked.
  The other way of the two that assumption 27 leaves open is not taken, and neither is a `root_dir` that gives none, as lazydev.nvim puts its own over it once a Lua file is open.
  The record of the sweep names the linter, the formatters, the five servers, git, `python3` and the shell of a folder named as a command, on the config as it is; the build shows it again before the sweep leans on it (criterion 76).
  Nothing of `nvim/` or `git/` is written by the step, by `cksum`, and the scratch Neovim, the copies and the sweeps of its trials are removed.
- 2026-12-25 (plan step, owner's answer): the plan's amendment is approved, Phase L with Tasks 82 to 95, one checkpoint and one commit, and the plan's open questions 44 to 46 take their proposed answers.
  The notice on the JSON language server comes where Mason has it installed and its program is on no `PATH`, and where it is not installed Mason's own notices speak.
  The sweep asks blink.cmp for its worker once a part, takes the names of its tree from a pass of its own, and gives `hitest` a pass of its own.
  And `harden.test.lua` gains 14 names, so it has 54, with no case for a `new_work` that takes no string, nor for the providers with the scripts.
  Nothing is built yet: the build is next, all of Phase L in one step, stopping before Checkpoint L.
- 2026-12-25 (build, Task 82): the three things of assumption 27 hold, each seen in scratch copies on a scratch Neovim with its 41 plugins as pinned, before a line of `nvim/` was written.
  lua_ls kept from starting: with `lua_ls.json` missing, with one that is no JSON and with the key at `true`, two Lua files with roots of their own opened in one tick and a third one after them had no server and no mark, no `config.lua` was run, and one notice in all named the file.
  With the file as it should be each of the three was marked and no `config.lua` was run.
  With the file taken away under the servers that ran, those stayed, a fourth root had none and one notice came; with it put back and the file read in again, the fourth was marked, and so was a third root in the three other states.
  The harness: with `tests/scratch.lua` handing over `git/config`, and with the question to git and its notice in `lua/harden.lua`, the three test files pass, and a stand-in that asks each Neovim of a case for the notice before it is ended found none in 121 of them.
  Two more are killed by their own cases, which leave a swap file behind, so those are not asked.
  That the stand-in sees one was shown first: handed an empty file for git's config, a Neovim showed one notice.
  The record: one Neovim of a sweep on the config of `8148bcb` that linted and saved Markdown, saved a shell and a Lua file and opened a file for each server, a Python file and a Rust file below a folder named as a command.
  It names the linter's shell with `markdownlint-cli2` in its words, `markdownlint-cli2`, `shfmt` and `stylua` as formatters, the five servers, jsonls from the tree's `node_modules/.bin`, git, `python3` and the `zsh` of the backtick, each with its folder.
- 2026-12-25 (build, Task 83): the sweep on the config of `8148bcb` finds the six ways in that are known and no other.
  Low Power Mode was on, by `pmset -g`, with the battery at 20 percent and less, so each part was kept short: the passes `folder` and `file` ran in 30 parts of 27 or 28 types, ten at a time, where the plan's line has ten parts, and every part ended inside its 110 seconds.
  A pass took some 100 seconds so, `names` 23 seconds, and `hitest` its 12 names in ten parts.
  The count: 818 names that Neovim completes for `filetype`, two more than on the day of the spec step, each of the six shapes for a folder and for a file; the five servers, each attached; the linters `fish` and `markdownlint-cli2`; and the formatters `stylua`, `shfmt`, `fish_indent`, `markdownlint-cli2` and `markdown-toc`, each seen to change its file.
  Nothing is left that did not end.
  What the tree held: 71 names of programs in the five places, each a canary that hands on to the real program where there is one; and 117 other names, those the pass `names` looked for and did not find, the modules `python3` imports, and names written by hand from the sources of the servers, the linter and Neovim, among them `.exrc`, `.lazy.lua`, `Gemfile` and `ftplugin/rust.vim`.
  Left out: what would change what git takes the tree for, as `.git/commondir`, and `mise.toml`, as mise stops each program of node in such a tree until it is trusted, which is the fourth of the known things and would have left the sweep with no server of node.
  Found, in the pass `folder`: the commands of Rust, Ruby, eRuby, Haml, Astro and Cucumber, by a name between backticks with and without a `/` in it, and by none of the four other shapes.
  Found in every part that opened the files of the servers, in both passes: the tree's `vscode-json-language-server`, its `importlib.py` by `python3`, its `blink_cmp_fuzzy.lua` by the worker, and the `config.lua` by lua_ls.
  In the pass `file` and in `hitest` no name ran anything.
  The record, each kind of line read: every program is one of the system, of Homebrew or of Mason by its whole path, but for jsonls; the libraries are the parsers, blink.cmp's own, sqlite by its path and three of the system.
  Of the tree Neovim itself opened four files besides those of the sweep and what git keeps.
  `.editorconfig` is the second of the known things.
  `blink_cmp_fuzzy.lua` is the worker's.
  `.ruby-version` is read by Ruby's script as a text, and the program it could lead to is started only with `g:ruby_exec` set, which nothing sets.
  `tsconfig.json` is read by Astro's script as JSON, for the names `gf` goes to, which is the sixth of the known things.
  Not reached: what a program does in its turn, but for the canaries it runs; a name a script finds by listing a folder; and a working folder named as one of the shapes, which Task 87's case holds for the backtick.
  One thing the sweep did that it should not have: Neovim's script for `hitest` yanks, so `pbcopy` ran 12 times and the owner's clipboard was written over; the sweep of Task 94 has stand-ins for `pbcopy` and `pbpaste`.
- 2026-12-25 (build, Task 84): git's question and its key are in `lua/harden.lua`, each case red first, one with its canary written and one with the count at 1 where 2 was due, and green after.
  git is asked from `/` with `GIT_CONFIG_COUNT` at 0, so its files alone answer; a `GIT_DIR` that is set does not break that question.
  Seen of git: a count that is empty or 0 works, and one of `x`, of `-1` or of a 1 behind a space ends each git with code 128.
  The harness hands every Neovim the tracked `git/config`, unless a case names another.
- 2026-12-25 (build, Task 85): `new_work` and `new_thread` are wrapped, and both cases were red first: all five threads of the one had the two entries of the working folder and ran the module there, and the other had blink.cmp's canary written.
  A thread's code goes on as a text, with Neovim's two search paths set before it; options before the code, a dumped function, a source text and `join` work as before.
- 2026-12-25 (build, Task 86): the four providers are off; the case was red with `python3` started and its canary written.
  The health check has no error and calls each of the four disabled.
- 2026-12-25 (build, Task 87): no script of a file type is run where a path or the working folder holds a backtick; the case of the six types was red with six canaries, and that of a type with no file with Rust's.
  Built otherwise than the design has it: `:filetype plugin off` and `:filetype plugin on` moved two orders more, the detection of a type before lazy.nvim's own handler and the indent's scripts before the config's autocmds.
  So Neovim's own four files for this are run again by `:runtime!`, the two that take off and the two that put on, and every other order stays.
  The notice is held to one by a flag, as `notify_once` goes by the words, which name the file, and six files gave six.
  The swap file's case of `herdr.test.lua`, which leans on that order, passed 24 times of 24.
- 2026-12-25 (build, Task 88): jsonls is started by its bare name; the case was red with the tree's server run and no mark on the file.
- 2026-12-25 (build, Task 89): lua_ls is started with `--configpath` and `nvim/lua_ls.json`; the case was red with a canary for each of the four values of a `.luarc.json` that turn the running on, and green three times running.
- 2026-12-25 (build, Task 90): the guard holds the five servers that are on and looks in the three folders.
  The servers' case is red on the config of `8148bcb`, at jsonls, and both cases are red for a program put first by hand in each of the three.
- 2026-12-25 (build, Task 91): the three closed states have their looks, each case red first for want of its notice.
  Two things beyond the design: one helper looks for the program of either server on `PATH`, as a command that is a function would otherwise have Neovim say at each file that lua_ls's is not there; and a count with a pair missing is left and said as one that is no number is, as git refuses both.
  The two states with no case are as the plan's approval has them: a `new_work` that takes no text, where luv's own error speaks, and the providers with the scripts, which stand on nothing a case could take away.
  `harden.test.lua` has 54 names, the 40 old ones among them; `herdr.test.lua` has its 82 and `view.test.lua` its 13.
  A stand-in that looks for the four notices of this phase in the Neovims of all three files found none in 130, and one each in the 13 whose case brings it about.
- 2026-12-25 (build, Task 92): nothing to close and nothing to log, as Task 83 found nothing beside the six.
- 2026-12-25 (build, Task 93): 32 mutations, one at a time in a scratch copy of the config, run on the 14 new cases and three old ones that touch the same fixes.
  In `lua/harden.lua` 20: git's key, its name in another case, its last pair; the wrap of `new_work`, of `new_thread`, and of `new_thread` with options; the four switches together and python3's alone; the autocmd of a file type taken out, holding back everywhere, not marking the script as run, not clearing its undo, not looking at the file's path, not at the working folder, and put behind the loader; its notice, and its being said once; git's notice; and the two looks at the count, at the number and at its pairs.
  In `lua/plugins/harden.lua` and `lua_ls.json` eight: jsonls' `cmd`, its look on `PATH`, `--configpath`, the key at `true`, the three states of the file, and the words an error of the helper would show.
  In the tests four: the servers left out of the guard, each of the two new folders off its list, and `GIT_CONFIG_GLOBAL` not handed over.
  All turn a case red but three as first run.
  The undo not cleared passed every case, so a case was missing: the one of a type with no file now has a buffer whose script ran before the working folder changed, and is red on it.
  Each of the two folders off the list passes by itself, as the config has no such program; with one put there by hand the guard is red with the folder on the list and passes with it off, which is what the entry on the list is for.
  The `cksum` of every file of `nvim/` and `git/` is what it was before, but for `harden.test.lua` with that case.
- 2026-12-25 (build, Task 94): the sweep on the fixes finds none of the six and nothing else.
  Its tree has the 71 programs and the 117 names of Task 83, to which its own pass `names` added none, and the fixes are those of the config as it was then; what was changed after it is the last point of this entry.
  All four passes ended in every part: `names` in 10, `folder` and `file` in 30 each, and `hitest` in 12; 818 types in all, each of the six shapes for a folder and for a file, in 261 seconds.
  No canary was written in any, where the first sweep had them in each part that opened the servers' files and for the six types besides.
  In each of the 30 parts that open those files the five servers attached, blink.cmp's worker started, and Neovim found no python3 provider.
  The record: every program is one of the system, of Homebrew or of Mason by its whole path, jsonls now among them and lua_ls with its `--configpath`, but for the sweep's own stand-ins for the clipboard; no `python3` is started, and no shell of a backtick.
  The one shell besides the linter's and `git branch --show-current` is the one Neovim expands a path with a `*`, a `{` or a `$` by, with each mark of a command escaped.
  Of the tree Neovim opened `.editorconfig`, `.ruby-version` and `tsconfig.json` besides the sweep's own files and git's, each read as it was at Task 83, and `blink_cmp_fuzzy.lua` no more.
  The clipboard's stand-ins took what `hitest` yanks, so the owner's was not touched.
  The start is not measured as criterion 88 has it, as Low Power Mode was on, by `pmset -g`, and it is the owner's setting; so that half is open.
  Measured with it on, as an indication alone: 45 starts of each by turns, a median of 39.0 ms on the fixes and of 36.3 ms on `8148bcb`, 2.8 ms more, where 5 is the limit.
  After the sweep the reading of `GIT_CONFIG_COUNT` in `lua/harden.lua` was written with a plain type, as lua_ls marked it, and two lines that silenced marks lua_ls does not make went.
  The three test files passed after it, and nine of Task 93's mutations, those of the lines it touched and beside them, were run again and are red.
- 2026-12-25 (build, the harness): a run of the test files beside the sweep, some twenty Neovims at once, had three cases of 147 fail, and all pass in a run by themselves.
  Two were waits of the harness that ran out of time under that load, and the third was a fault of the harness, older than this phase: it looked for the file of a Neovim's socket and connected once, and that file is there a moment before anything listens on it.
  Shown by itself: of 300 starts of a clean Neovim three refused the connection; with the harness asking by the connection itself, none of 300.
  `tests/scratch.lua` connects so now.
  `herdr.test.lua` has the same wait of its own, in its case of a Neovim with no config, and is left as it is, as this phase may not write that file: it is put to the owner.
- 2026-12-25 (build, Task 95): `nvim/README.md` says what "What the README then says" has, the lines of this spec and of the plan that no longer hold have their dated lines, and Open questions 33, 37, 41 and 43 of the plan read as answered since the plan step.
  The repo's `README.md` is read and has no line that is wrong after the change.
  Nothing is committed, no box of the plan is ticked, no Herdr space was made and no click sent: the build stops before Checkpoint L.
- 2026-12-25 (build, Phase L, owner's answer): the build is approved as it stands, Tasks 82 to 95, and the ship is next.
  Two things go with it: the start is timed at the ship with Low Power Mode off, which it was by `pmset -g` right after the approval; and the wait of `herdr.test.lua` is left until the owner says, as the plan's Open question 47.
- 2026-12-25 (ship, Checkpoint L, the test step): the checks that need no go-ahead are green on the code as Phase L left it, but for one case, whose fault was its own.
  "a completion accepted beside a file named for blink.cmp's module runs none of it" was red on fresh scratch data, as blink.cmp had not fetched its library yet; seen again by itself with the library moved aside.
  The case now loads blink.cmp and waits for its library, for a minute at most, by a limit that `till` of `tests/scratch.lua` takes; with a dead network it fails by name, "never came: blink.cmp's library".
  The plan's Open question 34 has a line of it.
  The unit loop passes in its six folders, 242, 38, 128, 295, 205 and 99, with the one skip in `upstream`; the load check passes for the four mods, with the two warnings it had; `shellcheck` has no finding on `drive.sh`; `herdr-app status` reports no errors and no `*.error` file is there.
  The tracked git config prints `explicit`; the `git diff --stat` to `bac0462` prints nothing, and the one to `8148bcb` names the six files of the checkpoint's box alone; the greps for AI helpers, for `remote-send` and for `-edited` print nothing.
- 2026-12-25 (ship, Checkpoint L, the review): three fresh reviewers (code, security, tests), each with a scratch Neovim and a copy of the config of its own, found each of the six ways in closed for every shape they tried, one way in more that is older than this work, and two faults of the phase's own fixes.
  Each finding acted on was seen again first by a case of the step's own, red on the code as it was.
  Critical, security: `runtime.meta` of a tree's `.luarc.json`, as "Known and not closed" has it.
  The case names a folder of its own beside the tree, by a flat and by a nested key; it was red with that folder emptied and the server's `basic.lua`, `bit.lua` and the rest laid in it.
  High, security, a regression of Task 89: a library that lazydev.nvim finds after lua_ls started never reached the server, as `workspace/didChangeConfiguration` is passed over with `--configpath`.
  The case types `Snacks.picker` once the server runs and asks for its type: red on the change, green on the config of `8148bcb`.
  High, security, a fault of Task 84: a pair of `GIT_CONFIG_COUNT` with an empty value, as `credential.helper=` has one, was taken for a pair that is not there, as `vim.env` has nothing for an empty variable, so no key was added and the notice that git refuses to run was false; the pairs are read by `vim.fn.environ()`.
  Required, code: a code action of lua_ls, such as "Mark as defined global", could write into the tracked `nvim/lua_ls.json`, and so hold for every tree.
  Required, tests: no case held lua_ls with no program on `PATH` (criterion 84); the case of JSON's server is one for each of the two now.
  Of the security reviewer's patch the second key, `environ()` and the copy written as Lua are taken.
  Its way for lazydev's libraries, the copy written anew at each message for the server's own watch on that file, is not: with the name typed right after the first mark the type had not come after 20 seconds, though the server had read its settings again, and it came only where four seconds lay between.
  The way taken is a folder added and taken off in one message ahead of lazydev's, by which the type is there as soon as on `8148bcb`: 1.8 seconds after the name is typed against 1.7.
  Should the copy vanish under a server that runs, it keeps the settings it has, by its source.
  The code reviewer's way for the code actions, a `lua_ls.lua` in place of the JSON file, is not needed with it, and the file keeps the name it was approved by.
  Eight mutations, one at a time in scratch copies: the message of the folder, the copy as JSON, the second key, the look at it, the look at the first key taken for any value but `true`, the look on `PATH` for jsonls alone, the empty value and `--configpath`; each turns its case red.
  The cases that touch lua_ls pass on 3.19.4, which a scratch Neovim gets, and on a copy of 3.19.2, which the owner's has.
  `harden.test.lua` has 58 names, the 54 it had among them: a folder a tree names for lua_ls's files, a plugin named once lua_ls runs, a code action of lua_ls, and lua_ls with no program on `PATH`.
  Medium and lower, logged and left, with no task made of them.
  The scripts of a file type: the undo that throws, the buffer that stays held and the 30 scripts that never look at the mark, as "The six found since" has them now; of mediawiki the undo throws with nothing done by the owner, and of 817 types set twice below a backtick none ran a command; where only the working folder has the backtick the notice names a file whose own path is fine; and a comment style that a plugin asks for meanwhile is kept empty until a new autocmd for file types is made.
  git: the count with a space or a `+` before it, which corrects Task 84's line on a 1 behind a space, as git ended with 128 there for want of the pair; and `GIT_CONFIG_PARAMETERS`, which is not cleared for git's question either.
  The command of a language server: the helper drops the second thing Neovim hands a command that is a function, so a `cmd_env` or a `cmd_cwd` set for one of the two later would be passed over.
  The tests: the harness hands on a pair of git's that is in the environment of the shell, so from a terminal of the hardened Neovim the case of the count fails; no case holds a file's indent, nor the folder, the emptied count and the exact value by which git is asked; the servers' case asks `www.schemastore.org` twice, and passes with no network; and three mutations change nothing a case sees, the `pcall` around git's question, a pair with its value missing alone, and the folder of a window by `:lcd`.
  Outside the property, as starting a shell is: `:terminal` in a working folder named as a command runs it, by the source through lualine's branch.
  Unproven: a thread started inside a thread would have luv's own functions again; no installed plugin starts one, and the try ended Neovim.
  Not looked at by anyone: what jsonls, taplo and marksman read, write or start by a tree's settings (plan, Open question 48).
  The simplification pass: one reading of the environment for the count and its pairs; and one comment that said more of the scripts held back than is true.
- 2026-12-25 (ship, Checkpoint L, on the final bytes of `nvim/`): on a scratch Neovim staged and installed anew by the plan's lines, in 18 seconds, the 41 plugins are as pinned, both `cmp` are silent before and after, and the health check names no error.
  `view.test.lua` passes its 13, `herdr.test.lua` its 82 and `harden.test.lua` its 58, compared as sets with the names of `8148bcb`, of which none is missing, and the format check prints nothing; what was written after the health check, the one reading of the environment, some comments and the README, had the three files and the format check run again after it.
  The start, with Low Power Mode off before and after: 15 of each by turns, a median of 23.9 ms on the change and of 22.6 ms on `8148bcb`, 1.3 ms more, where 5 is the limit (criterion 88).
- 2026-12-25 (ship, Checkpoint L, the clicks): checks 33, 34 and 35 are green on the bytes that are committed, on the owner's own config and data, after one go-ahead for the space, the three clicks and the removal.
  The hostile tree was staged with Task 62's `MODULE` and read whole first; each point was read from a shot at full size, and before each click the space was selected by its id and the printed rows of a new shot held to the checked ones to the pixel.
  33: a click on `./vendor/inside.txt:1:1` started the tab's Neovim on the file, in Normal mode, its working folder the tree; its environment holds one pair, git's key, and git answers in `vendor` with 128 and "fatal: cannot use bare repository ... (safe.bareRepository is 'explicit')"; no canary `fsmonitor`.
  34: a click on `./plain.txt:1:1` opened it; the module was not loaded before, and `require` of it, asked there, does not find it; no canary `require`.
  35: a click on the line that is a link opened `under.txt`; the status line as Neovim evaluates it, 400 columns wide, has the root's whole name as text after its icon, and once more in the file's path; no canary `statusline`.
  In the shot the pane is too narrow for the name, and shows the mode, the branch and the clock alone.
  `canary/` was empty from the first click to the removal, which ended with 0; no click was repeated.
  The space the owner had shown is shown again with Herdr in front, `herdr-app ls` has the spaces and tabs it had, and `hc ls` hides two finished terminals more, the scratch space's own.
  No file of `nvim/` was written after the clicks, by `cksum`.
- 2026-12-25 (ship, Checkpoint L): the success criteria, each read against this log.
  Met: 76 by Task 82; 77 by Task 88; 78 by Task 86; 79 by Task 85; 80 by Task 89 and on both releases of lua_ls; 81 by Task 87, with the 30 scripts that never look at the mark as "The six found since" has them now; 82 by Task 84 and the stand-in of Task 91; 83 by Task 90; 84 by Task 91 and the case of lua_ls with no program on `PATH`; 85 by Task 93 and the eight mutations of this step; 86 by Tasks 83 and 94; 87 by the clicks above; 88 by the final bytes, the start and `git diff --stat 8148bcb`; 89 by Task 95, the corrections of this step and the link check; and 90 by the cleanup and this commit.
  Met with 82: 68, which was open since Checkpoint K, as the state of `safe.bareRepository` has its case.
  The decision is go: the one critical finding is closed and not accepted as a risk, and nothing high or required is left.
  It is undone by a `git revert` of the one commit, which opens the seven ways in again and moves no data.
  Before the commit the scratch Neovims with their copies and the step's work folder were removed, each looked at first, and no socket of a check is left.
- 2026-12-25 (ship, Checkpoint L, owner's answer): the ship is approved, and both questions put with it are answered yes: the wait of `herdr.test.lua` is mended with a commit of its own (plan, Open question 47), and the source of the language servers is read (plan, Open question 48).
- 2026-12-25 (fix, after the ship of Checkpoint L): the case of `herdr.test.lua` that starts a Neovim with no config waits until that Neovim answers, and no longer for the file of its socket, as that file is there a moment before anything listens on it.
  As it stood the case passed 2720 times of 2720 by itself, up to twenty at once, so the gap is hit far less often there than by the plain connections of the build's count, as the question is asked by a program that has to start first.
  Seen for sure with the gap made longer, the socket's file bound 300 ms before the Neovim starts: red 5 times of 5 as it stood, with "connection refused", and green 5 of 5 with the mend.
  With no such gap it passes 600 times of 600; `herdr.test.lua` has its 82 names, `harden.test.lua` its 58 and `view.test.lua` its 13, on a fresh scratch Neovim with the plugins as pinned, and the format check prints nothing.
- 2026-12-25 (after the ship of Checkpoint L, the source of the language servers): four are read, by three reviewers with a probe of their own over stdio and no Neovim: jsonls (vscode-langservers-extracted 4.10.0), bashls (5.8.1), taplo (0.10.0) and marksman (2026-02-08).
  bashls is one more than the plan's Open question 48 names, as nobody had read it either.
  In none of the four was a way found for a tree to run or to load its code, or to empty or overwrite a file that is there, as lua_ls did.
  Three things were seen again by the step's own runs, in this config's Neovim on scratch data, with made-up text and a server on 127.0.0.1.
  High, taplo: it takes a `.taplo.toml` of the folder it is started in for every root without one of its own.
  So with a clone as the working folder, a TOML file of the owner's outside it is checked by a schema of the clone's choosing, and as a schema can fetch the next one by what a text begins with, the text goes out letter by letter: a made-up token arrived whole.
  `--no-auto-config` ends it, with no request made; a root's own `.taplo.toml` is still found.
  Medium, marksman: the .NET host in it looks for `opt/corebreadcrumbs` in the working folder, so a link of that name in a tree had 36 empty files written in a folder outside the tree; none that is there is touched.
  Started in `/` it writes none, and neither does the release a scratch Neovim gets, 2026-12-18.
  Medium, any server that hangs: Neovim waits for no server as it quits, so a jsonls hung by a file of one line was still there after it, with a core at 99%; with `exit_timeout` at 500 none was left.
  By the reviewers' probes alone, not seen again here.
  taplo and jsonls: within a tree's own TOML file the same schema sends out what the owner types there; a schema may be any path the owner can read, a device among them, and `/dev/zero` fills the memory in under a second; and a small schema can keep a server busy without end.
  marksman reads the whole folder at its start, by links out of it and in a circle too, and a file of 4 KB makes a message of 24 MB.
  bashls: one comment line fills its memory, also in a file beside the one that is opened; shellcheck goes by a tree's `.shellcheckrc`.
  These hang a server or fill its memory, or read more than they should, and each setting that ends one takes something from the owner: the schemas of TOML and JSON, marksman's links from file to file, or a repo's own rules of shellcheck.
  So the third of the known things says too little, as a schema can carry a file's text out and not only be fetched.
  What becomes of them is the plan's Open question 49, and nothing of `nvim/` is written.
- 2026-12-25 (fix, the language servers, owner's answer): the plan's Open question 49 is answered yes: the three settings are in `nvim/lua/plugins/harden.lua`, each with a case that was red first, committed with this log and not pushed.
  taplo with `--no-auto-config`: the case checks a TOML file outside the tree while the tree is the working folder, and was red with the mark of the tree's schema on it; a root's own `.taplo.toml` marks its file as before.
  marksman started in `/`: the case was red with the tree as the server's working folder, and is green on the release 2026-12-18 and on a copy of the owner's, 2026-02-08.
  `exit_timeout`: the case hangs jsonls by a file that is its own schema, known by three seconds of the processor's time where a plain start uses a fifth of one, and was red 3 times of 3 with the server left behind.
  It is 100 and not the 500 that was proposed, as 500 is not free: with all five servers on a quit took 211 to 339 ms where it took 101 to 107 without, and once Neovim said that it waits, which it does for any time above 100.
  With 100 a quit takes 190 to 206 ms, nothing is said, and the hung server was ended 20 times of 20; measured with Low Power Mode on.
  `nvim/README.md` names the three, what a quit costs, what a schema can carry out, and the hangs that are left.
  `harden.test.lua` has 61 names, `herdr.test.lua` its 82 and `view.test.lua` its 13, on a fresh scratch Neovim with the plugins as pinned, and the format check prints nothing.
  Checks 33 to 35 are not clicked again, as no route they hold is touched.
- 2026-12-25 (six of the plan's open questions, owner's answer): 34, 36, 38, 39, 40 and 42 are answered as proposed.
  A file for which no window is left goes beside the window that has the keyboard, where it went beside the one Snacks gives, an error's split of 4 rows for one; the case was red 3 times of 3 before it, and it is red with the look past a float taken out.
  A case whose Neovim starts `curl` or `wget` fails, by two stand-ins first on its `PATH`: no case of the two files that start a Neovim starts either, and a trial case that does fails with the address it asked for.
  The install line of "A scratch Neovim" fetches blink.cmp's library, seen on fresh data: not there before the line, there after it, and the line ends with 0 where it is there already.
  E1568 is said by each Neovim of a case that has a screen, as the harness's terminal answers no question for its colors, and by none without one.
  Such a start takes some 260 ms where one with no screen takes 130, and no case fails by it, so it stays.
  `herdr.test.lua` has 83 names, `harden.test.lua` its 61 and `view.test.lua` its 13, all green on a fresh scratch Neovim.
- 2026-12-25 (trial, Files and IDE, at the owner's word): pressed in use, Files brought Neovim up with the explorer in a column, half of a half window, and the owner asked for what LazyVim's finder does instead, the whole of the pane with previews, and for a button that brings up Neovim in the current folder, first called Code and then IDE.
  They asked too that a change like this is tried better and put to them first, so from here a change of look or feel is built as a trial, used as a person would, put live uncommitted and asked about, and the spec comes after.
  The first trial had a list alone; the owner wanted the tree as well, to see the whole of it and to go through it with a preview, and a way to go between the two, so Files has both shapes and `Ctrl-E`.
  `herdr.test.lua` has 94 names, `view.test.lua` 13 and `harden.test.lua` 61, all green on a scratch Neovim, and the format check prints nothing.
- 2026-12-26 (trial, Files and IDE, owner's answer): approved: the tree as it feels, the preview under the names at half of the window, and IDE in the terminal's own folder.
  In the same answer the owner asked for the changes to be made far better: always half of the screen, the whole of that half filled, more said of each change where most of the room went to going from file to file, with GitHub's page of a pull request as the model and more beside it.
- 2026-12-26 (the commit of the six questions): its message had no blank line after its first, so git took a paragraph for its title; at the owner's word it is mended, `990a1cb` is `74affda`, with the same files, parent and author date, and nothing was pushed.
- 2026-12-26 (trial, Changes, what others made): 22 repos of mods and plugins for Herdr that show a diff or a review were read for what they show, `herdr-gitview`, `herdr-reviewr`, `herdr-redline`, `herdr-omnidiff`, `herdr-corgi` and `herdr-codewalker-mod` among them.
  None is installed, none was run, and no code is taken from one.
- 2026-12-26 (trial, Changes, the choice): a mod of its own and not a view of Neovim's.
  A Snacks picker shows one file's diff at a time beside a list, which is what the owner has too much of, and Neovim has no page of many files with heads, boxes and buttons but by a plugin, which this work adds none of.
  So the line "Draw a file tree, a diff or a preview in a mod" of the 2026-12-07 amendment is opened for the diff.
  It is a pane as Neovim's is and no block of the layout, so `layouts/Ranch.json` stays as it is, and the page has the width the owner gives it.
- 2026-12-26 (trial, Changes, seen in a scratch Herdr): with a Neovim closed or hidden first and the page opened after, the page got half of the terminal's room or all of it.
  A pane that opens "down" under the old one, which then goes, has its place: 710.5 px after each of the swaps, and 810.5 after each once it was dragged there.
- 2026-12-26 (trial, Changes, faults that use showed): each is mended and was tried again the same way; the first two were hidden as long as the mod was called and not clicked, as those calls passed.
  The page did not have the keyboard after a press of Changes, as Herdr says nothing of it to a mod's pane.
  A `j` typed in the commit box scrolled the page and never reached the box, as a key passes the pane's handler first.
  A number under the pointer after a drag was drawn too dark to read.
  A folder that is no repo said so twice, once in git's own words.
  "Sending" held every other button for as long as `hc` waited, up to a minute.
  And in a narrow pane a head's parts lay over each other.
- 2026-12-26 (trial, Changes, what was tried): by real clicks and keys, going to files by the strip, the list and the keys, Viewed, a comment by a drag over three numbers, stage and unstage, a new file discarded and put back, a commit by Enter, "Open in IDE" and back, and a file written from outside, on the page in under two seconds.
  By pictures: a branch, a commit, both lists, the page's end, a light theme, two steps of zoom, 420 px of width, a folder that is no repo and a repo with no commit.
  Six swaps of IDE and Changes in a row left one pane beside the terminal each time.
  "Send" gave a program that says of itself that it is an idle agent both comments as one paste and one Enter; a real agent was not tried (assumption 29).
- 2026-12-26 (trial, Changes, on a hostile repo): with programs named in its `.git/config` for the file monitor, external diffs, text conversions, a clean filter, a pager, signatures and ssh, and a hook at a change of the index, every read of the page ran the clean filter and no other.
  A plain `git status` there ran that filter, the file monitor and the hook.
  A clone brings no such config (Known and not closed).
- 2026-12-26 (trial, Changes, its cost): the mod's own time for a frame is 1.4 to 2.1 ms as it scrolls, and 4.7 ms to lay out a change of 1684 rows, on this Mac.
- 2026-12-26 (trial, Changes, its tests): `changes-review` has 41 cases and `tabs-nvim` its own with 21 more, nine of the older ones asked of Files or IDE where they asked it of Changes; with the other folders' 973 pass.
  Of 27 lines of the press, the place, the lights and the hand-over, each broken alone in a scratch copy, every one turned a case red.
  It is live and uncommitted since, `herdr-app status` with no error.
- 2026-12-26 (trial, Changes, owner's answer): approved, and all of it is to be written into this spec.
- 2026-12-26 (spec): the amendment is written from the code of the trial and not from memory, and reading it so showed six things the trial does not do as it should.
  Two are mended at once, each seen red first.
  A character that draws as nothing, an escape or a mark of direction, was not to be seen on the page and went to the agent all the same, and each line of a Windows file would have gone out with its return: both are drawn and sent alike now, by two cases.
  `hc` takes the words that end a paste out of a text by itself, tried with a stand-in, so no text of a file could have ended the paste and typed on.
  After a commit that left nothing the page's keys were dead until a click, seen by real keys and gone with the keyboard given back to the page.
  `changes-review` has 43 cases since, all green, and both fixes are live.
  The four others are the build's ("What the trial lacks"): a press from another repo, the new files past 400, Neovim's own view of the changes, and the words of two toasts.
- 2026-12-26 (spec): one phase, `files-ide-changes`, with one checkpoint and one commit, as the two parts share `tabs-nvim` and are built but for the four things.
  Proposed for the plan step, for the owner's word: the test step and the review folded into the ship, as at the 2026-12-25 amendment, so three approvals are left after this one, plan, build and ship.
  Filled in here, each for the owner's approval, as no word of theirs settles it: Neovim's view of the changes goes; a press from another repo's terminal shows that repo; what is discarded is never removed by the mod; and checks 36 to 50 and criteria 91 to 101.
- 2026-12-26 (the owner's answer to the spec): the amendment is approved, with questions 17 to 19 as proposed and what the spec step filled in.
  So Neovim's own view of the changes is taken out and `<leader>gs` stays; one `claude` in a scratch space is given two comments at the ship and ended after; and what is discarded is kept, with no clearing of the folder.
  The test step and the review are folded into the ship, so three approvals are left: the plan, the build and the ship.
- 2026-12-26 (plan, a look in the scratch Herdr, Low Power Mode on): how a press of Changes can know which repo the shown page is for.
  The scratch core's `docs.json` holds each page's pane by an id of 32 letters and digits, beside its mod, its folder and its name, so the id is as lasting as the tab.
  `panes()` gives the id and not the folder, so the tab bar, which opens each page, keeps the folder by the id in its own storage.
  A page of one repo opened "down" under a page of another, and the old one then closed: the new one had the whole place, 710.5 px wide as before, and the keyboard.
- 2026-12-26 (plan, a fault of the trial): a page has no keys once its tab was left and come back to.
  By real keys: with the page's pane focused, `G` moved nothing after another tab and back, whether that tab had a page of its own or none, and went to the page's end after a click on the page.
  The page counts how often it is drawn: a page of a tab that is not shown is not drawn, so two pages in two tabs do not take the keyboard from each other, and the one come back to sees no change that would have it ask.
  It is the fifth of "What the trial lacks", for the owner's word with the plan (plan, Open question 50).
- 2026-12-26 (plan, the count of new files left out): `git.js` counts them already and nothing shows it.
  In a scratch repo of 412 new files and a repo inside it the page shows 399 and the count says 13, where 14 are not shown.
- 2026-12-26 (plan, the hostile repo of check 50): made by a line of the plan and read by the page's own `git.js` under Node: no canary, and all three after a plain `git status` and two `git diff`.
- 2026-12-26 (plan, the tests as they are): the seven folders have 1075 cases, 1074 green and one skipped; the 975 of the trial's count are those without the 99 of `e2e`.
- 2026-12-26 (plan, a fault of the trial): a page opened below its repo's top takes the wrong file.
  The page's own `git.js` run by Node on `sub/` of a scratch repo with a new `notes.txt` at its top and a tracked, edited `sub/notes.txt`: the new file was listed with the other one's text, and its discard moved `sub/notes.txt` away, kept in the folder of what was discarded.
  The trial opens such a page in a tab with no terminal, for the folder its Neovim is in, which IDE has started below the top.
  It is the sixth of "What the trial lacks", and Task 96, the first of the phase, mends it.
- 2026-12-26 (plan, Neovim with its view of the changes taken out, in a scratch copy): a git status picker opened by hand does what a picker of buffers does today.
  Files covers it and it goes with the tree, by a close and by a file picked; IDE gives it the keyboard, where the trial closed it; `open` closes it.
  The reviewer asked for a rule that closes it, and none is made: a picker opened by hand is no view of the module's.
- 2026-12-26 (plan, one fresh reviewer, against the code): one finding critical, the page below the top; six required, a second page of the tab taken for the new one, a half-written comment lost where a page takes the place of one of its own folder, the picker above, a commit's page counting new files, checks 18 to 30 with no box, and check 50 naming two of the three commands its canaries need; and one optional, a page just left that takes another's keyboard.
  Each was looked at in the code or run again, and is in the plan.
- 2026-12-26 (plan): this spec gains dated lines beside this log, each where the plan step found it short: the phase's place, the line for `bac0462`, `README.md`'s `nvim/` line, the toasts' words, how the tab bar knows a page, the keys after a tab is come back to with check 39 and criterion 93, the page's own folder, checks 18 to 30, and what is counted past 400.
  Lines 121 and 238 of the clone upkeep spec are not among what changes: they run the clones alone, and `usage`, no clone either, is in neither.
- 2026-12-27 (the owner's answer to the plan): the plan's Phase M and this spec's dated lines of the plan step approved, with the plan's Open questions 50 to 52 as proposed.
  The dead keys of a page whose tab is come back to are mended in the phase; "Commit all N" and the page count every new path that is not shown, and "Stage all" stages what is shown; and the toasts get the three wordings.
  The build is next, Tasks 96 to 103 in one step, with Task 96 first and live by itself, as its fault can discard the wrong file now.
- 2026-12-27 (Task 96, a page stands on its repo's top): `git.js` gains `repoAt`, which asks git for the top of a folder and is the page's one way to its repo, so the reads, the watch, the discard, the undo and the message to an agent cannot stand on two folders.
  Its cases were red first, and the one of the discard had the tracked `sub/notes.txt` really gone.
  In the scratch Herdr, before: a page opened for `one/sub` was headed "sub · main" and called `new.txt` "Not text".
  After: IDE from `one/sub`, its terminal closed, then Changes gave the page of `one/` with its eight files; a hunk of `far.js` discarded and had back left `git diff` with the same `cksum`; and "Open in IDE" opened `one/far.js`.
- 2026-12-27 (Task 97, a press shows the repo of its terminal): built as the plan has it, with 13 cases of the press and four of its rules more, and in three things more than it has, each for a fault of the trial seen in the scratch Herdr.
  A page left near its end came back 68 px off, two of three times, as it was placed before its bars were drawn and its height was known: `leftAt` finds the row it was left at again at each layout, until the person moves the page.
  Two pages of one folder lost the half-written comment, as the new one read before the old one had written: a page puts back once, when it is the one page of its tab, and one that has not yet writes over nothing.
  A page opened from a terminal by the button had no keys, seven of seven times and with the trial's own code too: Herdr gives a new pane the keyboard, and `pane.focus` once more takes it out of the mod's hands and tells it nothing, so `give` asks only where the pane has it not.
  So two older cases of `nvim.test.js` changed beside the one the plan names, each by the loss of that last call.
  And of two pages in a tab the one with the keyboard is the one a press is for, and the second look at the window, after git has answered, closes no page.
  In the scratch Herdr: by the button and by `cmd-g` from `two/` and back, 710.5 px wide each time, with the keys and at the place it was left; the same after a restart of the app; and a page with no record, half written and scrolled down, ten times of ten.
- 2026-12-27 (Task 98, the keys after a tab is come back to): seen wrong first, five looks of five: back by a click on the tab, by its key, from another space, with a page in each of two tabs gone to and fro five times with no wait, and the other of those two after it.
  Nothing but one thing tells a page that it is in sight again: the size of an element of it, which Herdr says once more as the page is drawn anew.
  It says so at each such return and not as the palette opens or a terminal takes the keyboard, so the page asks for the keyboard then, and looks for nothing by a clock.
  `keyboardFor` in `model.js` decides who gets it, by three cases that were red first: nobody while another tab is shown, another pane has it or the page has it already; else the box that had it last, where that is still there; else the page.
  After: `G` works in all five; words typed on after a return, by the tab and by its key, stand in the box, with `git status` as it was; the terminal that had it has it; and the palette and a tab's menu keep what is typed, also as a file is written under them.
  Found with it, and as it is in the trial: with the palette opened over a page and closed, the page has no keys until a click, unless one went to it by `pane.go`, where Herdr says "focus" once more (plan, Open question 53).
- 2026-12-27 (Task 99, what the page left out): `dropped` counts each new path that is not on a page of the files on disk, and none for a commit's.
  Five cases, red first.
  In the scratch Herdr `many/` says "399 new" and "14 new not shown", whole at 710 px and at 416, and "Commit all 413"; a file written from outside made it 15 after 1.3 seconds.
  A repo with nothing but a repo of its own in it says "1 new not shown" and, a line more than the plan has, "A repo inside this one is not looked into.", without the green check.
- 2026-12-27 (Task 100, Neovim's own view of the changes): out of `init.lua`, and `view.lua` holds the name and the title alone.
  Red first: `go` of `changes`, which answered, and the title with a git status picker opened by hand.
  A case of the title that asked once was green on the old code, as the title comes some 30 ms after the picker: it asks for 300 ms now.
  `herdr.test.lua` has 88 names, `view.test.lua` 8 and `harden.test.lua` its 61, all green on the scratch copy and on the tracked config, and the names differ from the trial's by those the plan has; the grep and the format check print nothing.
  The two cases of git's key in `harden.test.lua` need the test file run by its path in the repo, as the plan's line has it: by the link of a scratch config folder there is no `git/config` beside it.
- 2026-12-27 (Task 101, the tab bar's words): eight cases red first, for the four things of the plan.
  In the scratch Herdr `<leader>gs` in a tab's Neovim opened LazyVim's picker with IDE lit and the title `nvim · one`, and each of the three buttons in a tab of a mod alone said "This tab has no folder to open.".
  The other computer's toast is held by its case alone, as there is no other computer here.
- 2026-12-27 (Task 102, each line taken out alone): 88 mutations, 27 of the trial's list, carried over to the lines as they are now, and 61 of the lines this phase wrote, and every one turns a case red.
  At the first run five of the new ones passed, and five cases were written for them, all of the press of Changes: a zoomed page keeps its zoom; a tab that has both a Neovim and another repo's page; a terminal closed while git is asked; a Neovim alone that does not answer; and a page opened for another folder in a tab with no terminal.
  Four more came with the lines of the next entry and got their cases, and a fifth was a line that did nothing, which went.
  The wiring of `main.js` has no case, as Node cannot load it: each of its lines of this phase was seen to work by real clicks and keys.
  The `cksum` of the two mods was the same before the last run and after it.
- 2026-12-27 (Task 102, the cost of a frame): the trial's code was over the bound of criterion 96 on the page of `one/`, 4006 changed lines in 4048 rows, with Low Power Mode off and on battery, so two things of it were mended, which the plan did not foresee.
  Its frames took 2.2 to 5.9 ms in the median, and one in some 75 up to 17 ms as the page scrolled and 29 at a jump: the first frame of a hunk of 1000 lines read the colors of them all.
  Its layouts took 16 to 17 ms in the median and up to 36: half of that was making each line's drawn text anew.
  Now a frame reads the colors of 120 lines at most, those it shows, and the next ones go on, so a jump far into a long hunk is uncolored for some frames; and a line's drawn text is made once.
  After: the whole page scrolled by 270 px a frame, 900 frames in three runs, the three highest of each run 8.4, 5.1 and 4.9, then 5.2, 5.1 and 5.1, then 5.2, 4.9 and 4.9 ms, the median 3.9; that one frame of 900 is over the bound.
  At the top, in the middle and at the end, 20 rounds each in three runs, the highest were 4.2, 6.8 and 9.2 ms, the last where a view jumps and does not scroll.
  A layout, 320 rounds by itself: the highest 12.3 ms, the median 8.5; a first layout of lines just read 12.6 at most.
  Right after the rounds of drawing a lone layout took 62 ms, once in 60, and one 21: it did not come again in the 320, and is taken for what those rounds left to be cleaned up, which was not proven.
- 2026-12-27 (Task 103, the documents): `nvim/README.md`, `README.md` and the clone upkeep spec say what is there now.
  Herdr's `AGENTS.md` says of Windows that the app stays on that side with `appHome()` and that guest files take Linux paths; where a mod's `exec` runs its programs there it does not say, so what the page needs there is not known, and `README.md` says so.
- 2026-12-27 (the owner's answer to the build): Tasks 96 to 103 approved as they stand, with the plan's Open questions 53 and 54 as proposed.
  So the keys that are dead after the palette, and the words of the two boxes that a quit of Herdr loses, are known and left in this phase, and one fix after the ship mends both.
  The five folders the plan step had left in `$TMPDIR` are removed at the owner's word.
  The ship is next, Checkpoint M, with the test step and the review in it.
- 2026-12-27 (the ship of Checkpoint M, the test step): before the review the unit loop, the load check, `shellcheck` and the three files of `nvim/tests/` passed on the build's bytes, at 61 cases for `changes-review` and 88 names for `herdr.test.lua`.
  One case of `herdr.test.lua` failed now and then: the picker draws its first item again some 10 ms after git's marks have come, and the case took what it saw first.
  The case waits for the preview it asks about now; the short flicker is Snacks' own and is left.
- 2026-12-27 (the ship of Checkpoint M, the review of the code): a fresh reviewer found nothing critical, four things high and six required, each fixed in this step, each case red first.
  High: a change that was staged and discarded stayed in the index and would have gone into the next commit; "Stage all" failed where a file had been removed by `git rm`; two tabs on one folder wrote over each other's comments and marks; and the box of a comment stayed at its line number while the code under it moved.
  Required: git's refusal was cut at one line with no way to the rest; a large file that was opened kept its old text as it changed; "Show it" pressed as the page was turned to another scope came onto that one; a file that is not UTF-8 was discarded by a patch with other bytes; a double click discarded two changes with one "Undo"; and a hunk opened down to the end of a file with no last newline could not be discarded.
- 2026-12-27 (the ship of Checkpoint M, the review for security): nothing critical, one thing high and one medium, both fixed with their cases.
  High: a commit's message could forge a row in the list of commits, and a click on that row made git write over a file of the owner's, as the row's name went to git as an option; git's words are told apart by a byte no message can hold now, and only a name of 40 or 64 hex digits goes to git.
  Medium: words with hidden marks, very long lines and the name of a branch went to the agent otherwise than they were drawn; all of them go through one rule now.
  Closed along with them: a log that asks for signatures, files named as what every object has, a large file's print that held its counts alone, a name with a quote and a space in it, and a patch cut at the 8 MiB that Herdr hands on.
- 2026-12-27 (the ship of Checkpoint M, the review of the tests): one thing critical, three high and two required, all fixed, each case red first.
  Critical: of two changes alike in one file, discarding one could take the other, and "Undo" then wrote at a third place, as git looks from the line a patch names; the patch names the line where the change stands now.
  High: what was staged stayed so after a discard, found by the code's reviewer too; a large renamed file came back from "Show it" as a new one, so a discard of its one change would have removed the file; and a hunk of a file in conflict had the button that discards.
  The reviewer's cases for what was right and not held are in the test files, with `main.test.js` as a new one: `changes-review` has 115 cases, where the build had 61, and `tabs-nvim` 346.
- 2026-12-27 (the ship of Checkpoint M, the fixes' own lines taken out one by one): of 66 mutations 48 turned a case red, of the 27 looked at again 20, and the last four each with a case that was written for it.
  What passed all the same was code that did nothing, which went, or a line older than this step.
- 2026-12-27 (the ship of Checkpoint M, logged and left, with no task made of it).
  By the security reviewer: what the section on such a tree says of a filter's `process`, a partial clone and an untracked link; a discard and its "Undo" follow a folder that has become a link since the page was read; the marking of the words that differ takes 4.3 s for 16,800 lines of dense prose; a tag can stand for the base in a repo with no `origin/HEAD`; a binary file that git does not know keeps its viewed mark as it changes; a print is no cryptographic hash; and a pipe named by `diff.orderFile`, or named `.gitignore`, holds git until its time is up.
  By the test reviewer: cases that hold nothing yet, for the rights of the kept folder, the branch's merge base and its budget, the order of the next file to view, the way to more lines under the last hunk, a file that is not on the disk in the tree, and the two titles; some of `model.js`, as the height of a comment; and four cases of `harden.test.lua` that failed under a heavy load alone.
  By the code's reviewer: a file turned into a link is listed twice, and its old half refuses a discard until the new one is gone.
  Seen in this step: "Undo" of a change whose lines have moved looks for the nearest place, as `git apply` does; a click on another line's number drops the words of the box that is open; and Snacks dims what is around Files on a wide screen and not on a narrow one.
- 2026-12-27 (the ship of Checkpoint M, checks 18 to 30 and 36 to 50): all pass, by real clicks and keys in the scratch Herdr off the screen, its two mods the bytes that are committed by `diff -r`, with no hook in them.
  26 and 49 were asked at once, 27 with Files and with Changes, and 28 by two presses of `cmd-e` and by two clicks on IDE, one Neovim each time.
  24: the file opened from Files and from hidden, `./gone.txt:3` did nothing, `./sub` opened a window of Finder and `./pic.png` one of Preview, and both were closed again.
  43: a file staged and unstaged by its button and by `s`, all of them by "Stage all", and "Commit 1 staged" made a commit of that file alone, after which the keys worked.
  44: a new file with a return in it, no last newline and mode 755, and one of two changes alike in a file, each discarded and put back with its `cksum` and its mode as before.
  45: one `claude` in the space `one`, its status line set to `true`, was named on the button, got two comments that asked for nothing to be changed, both said "Sent", and it answered with the two words asked for; it was ended after, the files of the repo had the `cksum` they had, and no feed of its terminal came into `~/.cache/herdr-context/`.
  The first look at that folder asked whether the scratch repo is trusted, which was answered with yes.
  47: a line written from outside was on the page in a shot 0.5 s after once and 1.6 s after twice, and the view did not move.
  50: a plain `git status`, `git diff` and `git diff --no-ext-diff` wrote the three canaries first; the page opened there, read again after a change and by its clock, wrote none, and the escape and the mark of direction are seen.
  A press of `s` there wrote the canary of the file monitor, as git's own `add` does: a stage is the owner's act.
  In the unit loop and in no check: the tooltip of a refusal, as a window off the screen draws no tooltip.
- 2026-12-27 (the ship of Checkpoint M, what the checks found): four things, each mended in this step, red first.
  In a pane lower than thirty lines the end of Files lay on Neovim's status line, and after Neovim went to another repo and back the tree showed the folder as it had been: `herdr.test.lua` has one case more for the second, so 89 names, and one that asks a low screen of the first.
  The number of a line that is being commented on was all but unseen under the pointer; it has the color of the text now, seen in a shot, as no case holds a color.
  The fourth is the cost of a frame, of the next entry.
  Checks 26, 36, 41, 42 and 47 were run once more after them, and the page at its top, in its middle and at its end was the same to the byte before and after the last one.
- 2026-12-27 (the ship of Checkpoint M, the cost of a frame): measured again with Low Power Mode off, on battery, the page of `one/` scrolled by 270 px a frame.
  62 frames of 1800 took more than 8 ms, the highest 22, and the code from before the review was no better, so the build's one frame of 900 was a lucky run.
  The mod's engine is slow at two things that were done anew at every frame: Herdr was asked for its settings for each row, 1.2 ms of a frame, and the pieces of each line were cut again, 3.0 ms.
  The settings are asked for once a frame now, and a line's pieces are made once for the colors it has.
  After: one frame of 1800 over 8 ms, at 14.3, and the highest of the others 8.0.
  A layout took 12 ms at the most and 9 in the median, but for the first ones after the pane was loaded, 43 and 35 ms before the change and 28 after it, which is taken for what the load leaves to be cleaned up and was not proven.
- 2026-12-27 (the ship of Checkpoint M, restart check 5 and states 22 to 24): after a restart of the scratch Herdr the page was in its pane with its viewed mark and its two comments, Changes was lit, the keys worked without a click, and a press from the terminal in `two/` showed that repo and one from `one/` the first again.
  State 22 in both shapes at half and at the whole of the window, 23 with all it names, and 24 in the light theme `paper`, at two steps of zoom in and one out, and 420 px wide, were read at full size: nothing is cut off, laid over another thing or out of line.
- 2026-12-27 (the ship of Checkpoint M, criteria 91 to 101): all are met.
  91 by the checks above; 92 by the 88 mutations of Task 102 and those of this step; 93 by Tasks 96 to 101 and their cases; 94 by `clone.test.js` and the `diff` against the shipped tab bar; 95 by the three files on the tracked config and the grep, which prints nothing; 96 by the entry on the cost, with the one frame of 1800 it names; 97 by the entry before this one.
  98: 99, 38, 115, 242, 346, 128 and 205 cases pass in the seven folders, with the one skip in `upstream` as it stands, the five mods load, `view.test.lua` has 8 names, `herdr.test.lua` 89 and `harden.test.lua` 61, the format check prints nothing, and no `*.error` file exists.
  99 by the names of `git diff --stat 74affda`; 100 by the link check in bash and in zsh; and 101 by the looks before the commit.
- 2026-12-27 (the ship of Checkpoint M, what is kept): `~/.cache/herdr-ranch-discarded/` holds what the build and the checks discarded, `20261227-104821`, `20261227-133503` and `20261227-133505`, each of these two with its `.staged`, and `20261227-151425`, all of scratch repos.
  `claude` keeps the session of check 45 as `cd01034a-bdcf-4825-8f97-7744e8d23807.jsonl` under `~/.claude/projects/`.
  The Mac slept with its lid closed for a part of the step, so each check bound to a time was run while it was awake.
- 2026-12-27 (the owner's answer to the ship of Checkpoint M): approved as it stands, in the words "approved, scope list keys as proposed", so the plan's Open question 55 is answered as proposed.
  It joins the fix after the ship that Open questions 53 and 54 have: a fix of `changes-review` alone, with no spec step, no plan step and no phase, one build, and one ship with the test step and the review in it.
- 2026-12-27 (a correction): the entry on restart check 5 and states 22 to 24 says that the page was 420 px wide in state 24, which is the state's own name for it; the notes of the check say 412, and no measured output of it is left.
- 2026-12-27 (the fix after Checkpoint M, the keys after the palette): seen first on the shipped code in a scratch Herdr, by real keys, on a page opened by the button: after the palette, the picker, a tab's menu, the help, the settings and what is new, each closed by Escape, `G` did nothing, and a comment that was being typed lost what was typed after it.
  The pane has the focus all the while and nothing on the page has the keyboard, and Herdr tells a mod's pane neither that something is over it nor that it is gone.
  So the page looks five times a second whether it is to have the keyboard and has it not, which starts no program; only then, and only where Herdr's window is the active one, it runs `herdr-app status`, one at a time, and takes the keyboard back to where it was, a box or the page, once no overlay is named there.
  A toast is named there too and takes no keys, so it is passed over.
  `herdr-app` is found by the `exec` of a mod in the owner's Herdr, as `spaces-cards` runs the same there.
  After: the keys were back after each of the six on a page opened by the button, and after the palette on one opened and one gone to by `cmd-g`; over ten palettes that took 98 to 242 ms from Escape, and a comment was typed on in.
  The runs were counted, over 2 seconds each: 10 with the palette over the page; none with the keys on the page or in a box, with the terminal focused, or with the palette over the terminal; and one at the most once the window was not the active one.
  One run takes the mod 13 to 17 ms, and the looks of six open pages cost the app 4 ms of processor time a second, with Low Power Mode on.
- 2026-12-27 (the fix after Checkpoint M, what is half written): seen first on the shipped code: half a comment and a commit message were on the page before `cmd-q`, and neither after a start of the scratch Herdr.
  The cause, measured: Herdr closes the page some 140 ms after `cmd-q`, and the page stores both then, but Herdr writes no mod's storage to the disk any more.
  What is stored while Herdr runs is on the disk within 2 ms, also 57 letters in 3 seconds.
  So both boxes are stored at each letter, with the scope, the folds and the place of that moment, and are taken out of the storage once they are said, cancelled, erased or committed.
  They are left in it as the page puts them back, as the next quit can come before the next letter; a place with no words is taken out then, as before.
  After: words in three tabs, two of one folder and one at a commit, with `cmd-q` right after the last letter, were each back in its own tab, and again after a second quit with nothing typed; then they were said, cancelled, erased and committed by real presses, and after a third quit none was back and the comment that was said was there once.
  A letter costs 0.2 ms, and with 700 KB of other things in the page's storage 1 ms in the median and 3.6 at the most.
- 2026-12-27 (the fix after Checkpoint M, the list of what can be looked at): seen first on the shipped code: with the list open, `s` staged a file and Enter folded it, both under the list.
  Now the list has the keys while it is open: up and down move in it, Enter takes the one that is lit, Escape closes it, no other key does anything, and a click still picks.
  It opens with what is looked at lit and in sight, stops at its two ends, and scrolls with the one that is lit; a box that had the keyboard gives it up as the list opens.
  After, by real keys: down twice and Enter showed the second commit, `s` before Enter left git as it was, and sixty times down ended at the last commit, in full sight; the list was worked by keys too with the branch in it, in a repo with no commit, at a commit that had left the branch, and in a pane of 400 px.
  Two faults of the lists that nobody had logged were seen on the way and are mended with it, each red first.
  Neither of the two buttons closed its own list: a press outside of a list closes it, and the click of the same press opened it again; now a second press closes the list, and a press of the other button opens the other one.
  In a repo with no commit the list ended in a dividing line with nothing under it.
- 2026-12-27 (the fix after Checkpoint M, its cases and its cost): `changes-review` has 131 cases, 16 more; on the shipped code 10 of the 28 cases of `main.test.js` fail and the four new ones of `model.test.js` find nothing to import, and each of 22 mutations of the fix turns a case red, in copies.
  On the live tree 99, 38, 131, 242, 346, 128 and 205 cases pass in the seven folders, with the one skip in `upstream` as it stands, and the five mods load; no file of `nvim/` was touched, so its three test files were not run.
  The page of `one/` was scrolled by 270 px a frame with Low Power Mode on, the old code and the new by turns, 1800 frames of each: none of the new one's took more than 8 ms, the highest 5.0, and two of the old one's did, 14.8 and 21.9.
  A frame of a small page with the list open takes 1.3 ms, as before.
  Seen on the way and left: a page of 399 files takes 10 to 12 ms a frame in the median in that mode, and some 21 with the list of files open, by the old code and the new alike.
  The fix went live after the checks, `main.js` last, and `herdr-app status` named no error right after it.
- 2026-12-28 (the owner's answer to the build of the fix after Checkpoint M): approved as it stands, and no question was open with it; the ship is next, with the test step and the review in it, one commit, not pushed.
- 2026-12-28 (the ship of the fix after Checkpoint M, the test step): on a frozen copy of the build's bytes 99, 38, 131, 242, 346, 128 and 206 cases pass in the seven folders, and the five mods load; the link check prints nothing in bash and in zsh, and the lint counts are as before.
  `upstream` skips none on a copy, as the mods that come with the app are not beside it there.
- 2026-12-28 (the ship of the fix after Checkpoint M, the review): three fresh reviewers, of the code, of the security and of the tests, each in a clone of its own, found nothing critical and one thing high.
  Six things more were required, three of them only once a look in the scratch Herdr had shown at work what a reviewer had for lower or for older than the change; all are fixed in this step, each case red first, and every lower one is logged and left.
  None found a hole in the security of the page.
- 2026-12-28 (the ship of the fix after Checkpoint M, high, two pages in one tab): Herdr tells a page not which pane is its own, and each of two took the first one's for its own, so each took the keyboard from the other, up to five times a second.
  Seen by real keys on a page opened by hand beside another: of "is this so", typed into a comment, the box had "isis ", and the other page staged the file by its `s`.
  Now a page takes the keyboard by itself only where it is the tab's one page, and a click gives it to one of two; "is this so" was in the box whole, and git was as it had been.
- 2026-12-28 (the ship of the fix after Checkpoint M, required, a comment's box out of sight): seen first by real keys as the test step ran, and then named by each of the three.
  A box that is not drawn loses the keyboard and does not have it again as it is drawn again, and the page drew only what is in the view.
  So with the box scrolled away what was typed was lost, by the code before the build too; and the build's asked Herdr 9 to 10 times in 2 seconds for as long as it was away, and `cmd-shift-p` opened no palette.
  With the file folded by "Fold all" or by "Viewed" the page's keys did nothing, and Herdr was asked as often.
  Now the box is drawn wherever it is, the next letter brings all of it into the view, under the head that is pinned there, and one that is folded away is not waited for.
  After: no run in 2 seconds in any of these, the palette opened and gave the keyboard back, and the page had its keys once the box was folded away.
- 2026-12-28 (the ship of the fix after Checkpoint M, required, a commit message as the last change goes): with "fix " typed, `git stash` took the box off the page, the page took the keys, and after `git stash pop` the `s` that was typed on staged the file; the code before the build lost the letters and did no more.
  Now the keyboard waits for the box: the message was "fix s it", and nothing was staged.
- 2026-12-28 (the ship of the fix after Checkpoint M, required, from one box to the other): Herdr tells the box that gets the keyboard of it before the one that loses it, and the page took the second word for its own, so with a line's number pressed from the commit box it held that no box was typed in.
  So "whys is", typed into the comment, was "why" there and staged a file, by the code before the build too, and the build's asked Herdr 10 times in 2 seconds.
  The page keeps now which box it is.
- 2026-12-28 (the ship of the fix after Checkpoint M, required, Enter pressed twice in the palette): with half a commit message typed, the second press, 120 to 450 ms after the first, came to the commit box once the page had given it the keyboard back, and committed; held down for up to 1.2 seconds it did not.
  An Enter within half a second of that does nothing now, and the next one commits.
- 2026-12-28 (the ship of the fix after Checkpoint M, required, a commit that ends late): with a hook of 1.6 seconds in the repo and the terminal clicked meanwhile, the page took the keyboard from the terminal as the commit ended, by the code before the build too, and an `s` typed there staged a file.
  It takes the keys now only where the commit box still has them.
- 2026-12-28 (the ship of the fix after Checkpoint M, required, promises that no case held): the reviewers broke the change 2, 6 and 23 ways that left every case green, most of them the same, as a look every 20 seconds, no second look once Herdr has answered, a commit message by itself lost at a quit, and a list with nothing lit in it; the code was right in all.
  `changes-review` has 146 cases now, 15 more than the build's, and on the build's code 9 of the 78 of `main.test.js` and `model.test.js` fail.
  Of 106 ways to break the change, the reviewers' and this step's own, one at a time in copies, 97 turn a case red.
  The other 9 are lower and left: a key of a list and the press on its button, which go on to Herdr then, the time limit of a run, the press on the page that gives it its keys, which is older than this change, and five that change nothing a person would see.
- 2026-12-28 (the ship of the fix after Checkpoint M, logged and left, with no task made of it).
  By the security reviewer: a dialog that opens in the 13 to 17 ms of one run could lose the keyboard to the page, which 46 dialogs opened from the palette at shifting moments did not; a panel docked beside the panes that has fields of its own, as the layout `main` has and `Ranch` has not, would lose it too; and the text of a line is on the disk from the first letter of a comment on it, and a closed tab's words until the next page stores its own.
  By the code's reviewer: a right press on the button of an open list closes the list, and the next press there opens nothing; and what `herdr-app status` calls an overlay is written down nowhere.
  By the tests' reviewer: a list of files that its own button closes leaves the page without its keys until the next look, a quarter of a second at the most; and a page left at a commit that git has no more goes back to it at each start until something is typed.
  Seen in this step: a box that comes back into the view from above stands right under the pinned head, so the line it is on is not in sight, and the box names it.
- 2026-12-28 (the ship of the fix after Checkpoint M, the checks): by real clicks and keys in the scratch Herdr off the screen, on the bytes that are committed.
  On the live tree 99, 38, 146, 242, 346, 128 and 205 cases pass in the seven folders, with the one skip in `upstream` as it stands, and the five mods load; no file of `nvim/` was touched, so its three test files were not run.
  The palette, the picker, a tab's menu, the help, the settings and what is new were each opened over the page and closed by Escape: `G` went to its end after each, and a comment was typed on in after the palette.
  A tab was come back to by a click, by `ctrl-tab`, by a space's key and to and fro five times, with a page in each of two tabs, and the keys were there without a click each time.
  The page of a tab was replaced by one for another repo four times, twice by the button and twice by `cmd-g`, and the new one had its keys without a click.
  Letters typed in the palette, under a menu and in the terminal came to no page, a comment was typed on in after another tab and after the palette, and git was as it had been.
  Over 2 seconds each Herdr was asked 9 times with the palette over the page, and not at all with the window not active, with the keys on the page or in a box, also one scrolled away, with the terminal focused, or with the palette over the terminal.
  In the list down twice and Enter took the commit that was lit, and `s` before it staged nothing.
  Words in three tabs, two of one folder and one at a commit, were back after two quits, the second with nothing typed; then one was cancelled, one said, one committed and one erased, and none was back after a third.
  What the reviews found was tried once more as it had been seen, and nothing of it happened.
  Last, with no hook in the bytes and judged by git and by the storage on the disk alone: the keys after the palette, words from one box to the other, `git stash` under a message, Enter twice, and a commit.
  The tabs were tried twice, as a window off the screen draws no frame between two clicks and the first try opened its page in the wrong tab; the second drew frames all the while.
  The scratch window stood beside the owner's browser once, for about half a minute, as AeroSpace saw it late; the start waits for it now, and it did not happen in the three starts after.
- 2026-12-28 (the ship of the fix after Checkpoint M, the cost of a frame): the page of `one/` was scrolled by 270 px a frame with Low Power Mode off, on battery, the build's code and this one by turns, 3600 frames of each, half of them with a comment's box open.
  The median is 2.2 ms for both, and one frame of the build's took more than 8 ms, 9.9, and two of this one, 9.6 and 10.2.
- 2026-12-28 (a correction): the entry on the keys after the palette says that no run was counted with the keys in a box.
  That held for a box in sight that was opened by the page's own keys, and not for one that was scrolled away, folded away or gone to from the commit box.

## Open questions

1. ~~**The tabs row's height in the rail.**~~
   Dropped 2026-11-25 with the tabs (decisions log).
2. ~~**Who gets the Accessibility grant.**~~
   Answered 2026-11-25: Herdr Core (decisions log).
3. ~~**Pointer check 13 under AeroSpace.**~~
   Answered 2026-11-25 at Checkpoint A's test step: Herdr is brought back with `front` before the move (decisions log).
4. ~~**What the app shows when the shown layout's file vanishes.**~~
   Answered 2026-12-02 by the scratch proof, before `layouts/cards.json` is deleted on this Mac: the app keeps the layout it loaded until its next start, then shows `main`, with no error, and another layout can be picked at once and after the restart (decisions log, Task 26).
5. ~~**The usage readout under WSL.**~~
   Answered 2026-12-02 at the amendment's approval: the Windows proof stays as the grill settled it and does not look at the readout (decisions log).
6. **The Ranch tile's preview picture.**
   Settings > Look draws the Ranch tile as a plain frame, as `layouts/Ranch.json` names no `preview` picture, where each shipped tile shows its own layout.
   A `preview` field changes the file's bytes, which criterion 26 holds to those `layouts/cards.json` had, so it stays out of Checkpoint E (decisions log, 2026-12-02, the capital).
   Whether the tile gets a picture, and which, is for an amendment after Phase F.

From the 2026-12-07 amendment.
Answered 2026-12-07 at the owner's word, each as proposed (decisions log); questions 9 and 11 are looked at again once there are shots and a day of use.

7. **The freeze of `keys.json`.**
   Herdr sends its new default shortcuts to an untouched `keys.json` only, and the two keys are an edit.
   If this Mac's file is still untouched, new shortcuts of later releases stop arriving by themselves from the edit on.
   Proposed: take that, and have the upkeep's read of a release look at its default keys.
   Seen 2026-12-08 at Task 54: the file was untouched, byte for byte the default file the program of 0.1.21 holds, so the two keys are the freeze, and the upkeep's Read step now reads a release's default keys.
8. **Windows.**
   A pull takes the panels out of `Ranch` there too, and the buttons say "nvim was not found" until Neovim and this config are inside WSL.
   Proposed: no Windows proof for this amendment, and one more point in `README.md`'s Windows note.
   From the 2026-12-22 amendment: the hardening is proven on this Mac alone.
   On Windows and in WSL the sqlite path is not set, what counts as an absolute entry of `package.path` there is not looked at, and whether the tracked `git/config` is the global config there is not shown.
   Proposed: no Windows or WSL proof for the hardening either, and the README's part on it says so.
9. **Neovim's colors.**
   LazyVim's default colors will sit beside Herdr's theme in one window.
   Proposed: the default for now, and a look at the first shots before anything is matched.
10. ~~**`tree-sitter` and `stylua`.**~~
    ~~Neither is on `PATH`, and LazyVim's docs may ask for the first.~~
    ~~Proposed: the build reads the docs, then asks before installing either through mise.~~
    Answered 2026-12-07 by the installed source: LazyVim has mason install both by itself, and the parsers are built, so this work installs nothing (assumption 18).
11. **The width of Neovim's pane.**
    The panel was 646px wide on this Mac; a split pane gets the width Herdr gives it, and `herdr-nvim`'s notes say Herdr does not keep a pane's width across a hide and a show.
    Proposed: see what assumption 22's first proof shows, and decide after a day of use.
    Seen 2026-12-07 at Task 40: a pane gets half of the pane it splits, 80 columns here, and a width dragged to 94 columns was 80 again after a hide and a show (decisions log).
12. **The two keys.**
    Proposed: `cmd-e` for Files and `cmd-g` for Changes.
13. **Links into Neovim.**
    Today a Cmd-click on a path opens the system's app for it.
    Proposed: files open in the tab's Neovim, and pictures, PDFs, archives, media and directories go where they went.

From the 2026-12-22 amendment, each for the owner's answer at the amendment's approval.
Answered 2026-12-22 at that approval, each as proposed, and the hardening's lines of question 8 with them (decisions log).

14. **The case of `herdr.test.lua` that leans on a modeline.**
    One of the 82 cases raises its error, E518, by a line taken for a modeline, and holds that `open` tells the error and leaves the file open.
    With `modeline = false`, in Phase K, that error no longer comes, so the case turns red as written.
    Proposed: the case stays and the count stays 82; in Phase K it raises its error as a plugin's comes, by an autocmd of its own, and the lines of "The views" and of `nvim/README.md` then name a plugin's error alone.
    The other ways: the case turns `modeline` on for itself and stays as written, or it goes and the count is 81.
    Answered 2026-12-22 at the amendment's approval: as proposed (decisions log, 2026-12-22, the owner's answer to the spec).
    Built 2026-12-24 at Task 76: the case keeps its name, the count is 82, and its error is raised by an autocmd of its own on `BufReadPost` (decisions log, 2026-12-24, Task 76).
15. **A save in a live check.**
    Checks 31 and 32 need a save in a live Neovim, and `drive.sh` types into dialogs alone.
    Proposed: the save is asked of the tab's Neovim through its socket, by `--remote-expr`, as the mod asks, by a line of the plan.
    The other way: the owner saves by hand at each of the two runs.
    Answered 2026-12-22 at the amendment's approval: as proposed (decisions log, 2026-12-22, the owner's answer to the spec).
    Each save of checks 31 and 32 was asked so, by the plan's save line (decisions log, 2026-12-22, Tasks 62 and 72, and 2026-12-23, the review and the ship of Checkpoint J).
16. **What closed is for each fix.**
    The grill settled that every fix fails closed and loud, and this spec writes three closed states out: `lua/harden.lua` missing, the shared rules missing, and the system's sqlite not loading.
    Proposed: those three as written, and the closed state of each other fix named at the build with its case, logged, and read by the owner at the checkpoint.
    Answered 2026-12-22 at the amendment's approval: as proposed (decisions log, 2026-12-22, the owner's answer to the spec).
    Named 2026-12-24 at Task 78, each with its case but for four: `prettier` and `local_spec`, which stand on nothing a case can take away, and `modeline` and `safe.bareRepository`, whose closed states are not built and are the plan's Open question 41 (decisions log, 2026-12-24, Task 78).

From the 2026-12-26 amendment, each for the owner's answer at the amendment's approval.

- **17.** **Neovim's own view of the changes.**
  Nothing asks for it any more, and left in it lights the Changes button while no page is shown.
  Proposed: it is taken out of the `herdr` module with its cases, and `<leader>gs` in Neovim stays as LazyVim has it.
  The other way: it stays as code nobody calls, and the lights look past it.
  Answered 2026-12-26 at the amendment's approval: as proposed (decisions log, 2026-12-26, the owner's answer to the spec).
- **18.** **A real agent at the ship.**
  That an agent takes the comments was shown with a stand-in alone, and a real one costs a turn of the owner's plan.
  Proposed: one `claude` in a scratch space at the ship, given two comments that ask for nothing to be changed, and ended after.
  The other way: the owner sends the first ones in their own work, and says what came.
  Answered 2026-12-26 at the amendment's approval: as proposed (decisions log, 2026-12-26, the owner's answer to the spec).
- **19.** **What was discarded, kept without end.**
  `~/.cache/herdr-ranch-discarded/` grows by each discard, a large new file whole, and nothing empties it.
  Proposed: it stays so, as emptying it by itself is a way to lose work, and `README.md` names the folder.
  The other way: what is older than 30 days goes as the page opens.
  Answered 2026-12-26 at the amendment's approval: as proposed (decisions log, 2026-12-26, the owner's answer to the spec).
