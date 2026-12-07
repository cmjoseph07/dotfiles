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
Source: grill session of 2026-11-24, decisions Q5 to Q22, and the four answers of the spec session the same day (decisions log).
The usage readout: grill session of 2026-11-29, its shared understanding confirmed by the owner the same day (decisions log).
The rename and the `wsl` key: grill session of 2026-12-02, its shared understanding confirmed by the owner the same day (decisions log).
The capital: grill session of 2026-12-02, its shared understanding confirmed by the owner the same day (decisions log).
Builds on: [card sidebar spec](../card-sidebar/SPEC.md), status done, and the [clone upkeep spec](../clone-upkeep/SPEC.md), status done.
Supersedes the card sidebar spec's "Space card" section; that spec stays done.
Plan and task list: [plan.md](plan.md), approved 2026-11-24 and amended with this spec.
The readout's phase is Phase D of the plan, added at the plan step and approved 2026-11-29.
The rename's and the `wsl` key's phases are Phases E and F of the plan, added at the plan step and approved 2026-12-02.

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
11. As the user, on Windows, with this repo at `%USERPROFILE%\.config`, a new Herdr terminal opens in WSL's Ubuntu, under the same layout, mods and settings as on this Mac.
12. As the user, I see the layout in Settings as "Ranch", with a capital, as I see the shipped ones.

### Out of scope

- Tabs over the two lists, or any other change to how they share the sidebar: the spaces list stays above the agents list at 3 / 2 (decisions log, 2026-11-25).
- Any change to the agents list, or to the `Ranch` layout file beyond the readout's one block.
- Any new key binding or palette entry, including for the fold and for the readout.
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

## Tech stack

- Herdr mods: JavaScript on gpui-kit, API in `herdr-app/herdr.d.ts` and `herdr-app/gpui-kit.d.ts`.
- The limits feed: `bash` and `jq` in `~/.claude/statusline.sh`, as its context feed is.
- Unit tests: `node --test` (Node 26, built in, no dependencies).
- Pointer and keys: `cliclick` (Homebrew) and `osascript` (System Events), wrapped by one tracked shell script.
  It reads `herdr-app status` with the `jq` macOS ships.
- Shell lint: `shellcheck` (Homebrew), on that script.
- From the 2026-12-02 amendment: a scratch Herdr on a home (`HERDR_APP_HOME`) and a herdr-core session (`HC_SESSION`) of its own, for the one proof of a vanished layout file; and on Windows, Herdr's `wsl` setting from herdr-app v0.1.19, the first release that reads it, with WSL and its Ubuntu distro.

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

## Project structure

```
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

## Behavior

### Space card (`spaces-cards`)

One card per shown space, exactly two lines, about 44px.
Every card has the same height: nested cards, cards with nothing on line 2, cards at any width.
Nothing on a card wraps.

| Line | Left | Right |
|---|---|---|
| 1 | Chevron (see Worktree groups), title | `+N` chip, hover `+`, state slot |
| 2 | Directory, branch glyph + branch, dirty mark, ahead/behind | Context % |

Line 2 by kind of card:

| Card | Line 2 left |
|---|---|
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
|---|---|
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
|---|---|---|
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
- A feed counts only in the expected shape, as the context feed does: for each limit a percent that is a number from 0 to 100 and a `resets_at` that is a number above 0, and a `written_at` that is a number not after now.
  A limit of any other shape is no reading; the other limits still count.
- A `resets_at` more than five weeks after its `written_at` is no reading either.
  The later reset wins, so one far reset, seconds given as milliseconds for one, would be held for good and keep every true reading out.
  Five weeks is past the longest window a limit is known to have; a limit with a longer one would get no row, and the bound would be raised for it.
- A held reading is dropped once its reset passed more than 8 days ago, with a feed or with none, so a limit the source stops naming leaves by itself.
  No more than the six limits that have a row are held.
  After 8 days and more with no Claude Code session, the readout is empty until the next reading.
- A kept reading carries the `written_at` of the write that first gave it, which is the age the tooltip shows.
  The same reading written again does not make it younger: the writer may be an idle session.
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

### Unchanged

The `Ranch` layout: the brand, the spaces list above the agents list at 3 / 2, the footer.
It gains one block, `usage`, between the lists and the footer, and nothing else in the file changes.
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

## Testing strategy

| Level | What | How |
|---|---|---|
| Unit | Line 2 by kind of card; the title chain kept when it repeats line 2; tooltip lines and their order; the group key; the cards drawn for a set of folds; the roll-up (status, elapsed, age, context); the reveal decision (which group unfolds when the shown space changes, and none when it does not); the folds after a drawing and after a click on a chevron, the reveal decided first; whether the card that has the pointer gives it up as the list scrolls under it; whether a release clicks the control pressed last | `node --test`, `spaces-cards/model.test.js` |
| Unit | `drive.sh` turns window points into screen points and calls `cliclick` and `osascript` as written; refuses a missing or non-numeric argument, a text that is not printable ASCII, and a key that is no printable ASCII character; passes over the Window Server's windows on the cursor's level; lets go once more after a drag while the button is held; asks `herdr-app status` before `type`, `key enter` and `key esc` and again just before the send, and sends nothing unless each answer lists an overlay of its list by its name, nor while one off the list other than a toast is listed beside it, nor when an entry of the list of overlays is not a name | `node --test`, `e2e/drive.test.js` with stubs on `PATH` and the `jq` macOS ships |
| Unit | The scripts `drive.sh` hands to `osascript` for the hit test, for the look at the windows and for the button's state give what `drive.sh` reads | `node --test`, `e2e/drive.test.js`: each script is run in Node against a made-up Mac |
| Unit | The judge of readings: the later `resets_at`, then the higher percent, a limit of the wrong shape or written in the future ignored, a reset more than five weeks after its write ignored, the age kept when the same reading is written again, a reading dropped 8 days past its reset and no more than six held; the stored readings read back by the same rules; which keys are limits, their order and the first six; labels by rule, the label column and a long label's ellipsis; a limit's row, and its `-` once its reset has passed; reset texts by the time left (the time left, weekday and time, day and month); bands, and that they are `agents-context`'s for every percent; the rows and the block's height for each mix of data, the rail among them; tooltip lines and their order, and the longest key's line held to 200 characters; the kept status line input, read as the feed holds it | `node --test`, `usage/model.test.js` |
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

Restart checks (ask first, as each restarts the app):

1. Cold start: no space is wrongly sent last.
2. The folded groups come back after a restart.
3. The readout's held readings come back after a restart, and its block is as tall as its rows.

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

Ask first:

- Installing anything, `cliclick` included (expected at the first test checkpoint).
- Restarting the app.
- Any change to `keys.json` or `settings.json`.
- Cloning another shipped mod.
- Pushing, or removing any worktree or branch not made by the checks.
- Any change to `~/.claude/statusline.sh` beyond what the Always list names, or to any other file under `~/.claude`.
- From the 2026-12-02 amendment: any change to `settings.json` but the two the grill settled, the owner's pending edit, committed as it is, and the `wsl` key.
  Restarting the scratch Herdr is no restart of the app.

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
