# Implementation plan: Herdr card sidebar v2

Spec: [SPEC.md](SPEC.md), approved 2026-11-24.
Status: approved 2026-11-24, with `shellcheck` added at the owner's request.
Amended 2026-11-25, amendment approved the same day: the tabs are dropped (spec decisions log), so the first plan's Tasks 1 to 3 and 12 are gone and the rest are renumbered.
Phase A built 2026-11-25 (Tasks 1 and 2), build approved the same day.
Checkpoint A's test step run 2026-11-25, approved the same day: checks 1 to 4 and 9 to 13 pass, 14 is not run, 15 fails as an app limit (spec decisions log).
The owner's answers there add Task 10 and one line to Task 3.
Checkpoint A's review step run 2026-11-25, approved 2026-11-26: no critical finding, three required and nine optional ones fixed or answered (spec decisions log), and the owner asked for the pointer checks to be run again before the ship.
The pointer checks run again 2026-11-26 with the changed `drive.sh`, approved the same day: 1 to 4 and 9 to 13 pass, 14 is not run, 15 fails as before (spec decisions log).
Checkpoint A shipped 2026-11-26 as one commit on `main`, not pushed: the ship's three reviews (code, security, tests) found nothing critical or high, and their lower findings wait on the owner's answer.
The owner's answer came the same day: the test gaps and the slow stubs are closed in a second commit, tests only, and three changes to `drive.sh` are added to Task 10 (spec decisions log).
That commit and Task 10's additions approved 2026-11-26, and the spec now names `shellcheck` where the plan runs it (owner's answer; spec decisions log).
Phase B built 2026-11-27 (Tasks 3, 4 and 10), build approved the same day: the owner keeps the keys' look at the windows in front of Herdr's and the cards' ask of `herdr-app status`, and leaves the order of worktree spaces after a reload as it is (spec decisions log).
Checkpoint B's test step run 2026-11-27, approved the same day: checks 1 to 4 and 9 to 13 pass, 15 fails as before, states 1, 2, 3, 5 and 6 are captured and success criteria 1 to 4 shown (spec decisions log).
The owner's answers there: a card that keeps its `+` after an overlay it opened is fixed before the review, and the room a shortened branch can leave before the dirty mark is accepted.
The `+` fix built and proven by `drive.sh` 2026-11-27, approved the same day, in `mods/spaces-cards/main.js` alone: a card takes only exits from the hover event, and no card has the pointer once one opens an overlay (spec decisions log).
Checkpoint B's review step run 2026-11-27 and 2026-11-28, approved 2026-11-28: no critical finding, one required and nine optional ones, each fixed or answered, and at the owner's word everything left was closed too (spec decisions log).
The required one, a card keeping its `+` after a dialog it did not open, was seen with `drive.sh` and cured, a press now asks what is at its point, and `docs/clone-upkeep/SPEC.md` joins the checkpoint's files with one line in its Prove step.
Checks 2, 3, 10, 12 and 13, and 9 and 11 as far as their dialogs, were driven again on the final code.
Checkpoint B shipped 2026-11-28 as one commit on `main`, not pushed: the ship's three reviews (code, security, tests) found nothing critical or high, and their lower findings wait on the owner's answer.
The ship approved 2026-11-28, with the owner's answer: four of the findings are fixed before Phase C as Task 11, with its own commit, two more are closed with Task 5, and the rest are left (spec decisions log).
Task 11 built 2026-11-28, build approved the same day: the missing `+` was not seen in six hovers from card to card and the guard went in all the same, and the owner leaves the ask for an app's focused window after the look at the windows, where a window is over Herdr's (spec decisions log).
Task 11's test step run 2026-11-28, approved the same day: check 10 passes, check 11 passes as far as its dialog with no worktree made, and `type` with a return in its text sends nothing (spec decisions log).
Task 11's review step run 2026-11-28, approved the same day: no critical and no required finding, three optional ones and five nits, each fixed or answered (spec decisions log).
The owner's answers there: the card's hand-over of the pointer goes in `model.js` with tests in Task 5, the look at U+0085, U+2028 and U+2029 in an open dialog joins Checkpoint C, and `drive.sh`'s changed argument checks are taken on the tests with no send driven again.
Task 11 shipped 2026-11-28 as one commit on `main`, not pushed: the ship's three reviews (code, security, tests) found nothing critical or high and nothing required, and their lower findings wait on the owner's answer (spec decisions log).
The ship approved 2026-11-28, with the owner's answer: the two test gaps and the three comments are closed with Task 5, the function key code points and the rest of U+0080 to U+009F join Checkpoint C's one look, and the rest are left (spec decisions log).
The usage readout grilled 2026-11-29, the shared understanding confirmed the same day: a mod of its own, `usage`, with its own block in the `cards` layout.
At the owner's word the same day it is no work of its own: it joins this spec and this plan as an amendment, with its own phase and checkpoint, so the sidebar has one spec and one plan.
The spec's amendment approved 2026-11-29, with everything filled in at the spec step as it was filled in (spec decisions log).
This plan amended 2026-11-29 to match it: Phase D, the usage readout, with Tasks 12 to 21 and Checkpoint D, runs before Phase C.
The plan's amendment approved 2026-11-29, with the owner's answer to its nine points, each as proposed (spec decisions log).
This plan amended 2026-11-29 at the owner's ruling mid-build: the readout shows limits only, so Tasks 15 and 16 are dropped, built and then removed, and Tasks 17 to 21 and Checkpoint D are cut to match (spec decisions log).
The amendment approved 2026-11-29 at the build's stop, with the rules filled in at the build for a further limit kept as built (spec decisions log).
Phase D built 2026-11-29 (Tasks 12 to 14 and 17 to 21), build approved the same day, with the owner's answers: the bar's 2px at a sidebar of exactly 160px stays as it is, a capture's leftovers go, the kept copy of `statusline.sh` goes once the review has its diff, and restart check 3 has its go-ahead for the test step (spec decisions log).
So "Settle a readout capture" joins the capture lines, and Checkpoint D removes the captures' stores and the kept copy.
Checkpoint D's test step run 2026-11-29, approved the same day: the unit loop, the load check, `shellcheck` and the status line's run pass, pointer checks 16 and 17 pass in the full view and in the rail, states 8 to 13 are taken again and read at full size, success criteria 15 to 19 and 21 to 25 are shown, and restart check 3 passes (spec decisions log).
Checkpoint D's review step run 2026-11-30, approved the same day: no critical finding, four required, eight optional and seven nits, each fixed or answered, then a simplification pass (spec decisions log).
The owner's answers there: a held reading is dropped 8 days past its reset and no more than six are held, `.gitignore`'s `ghostty/` line goes in with the commit, and the prune's reach to an idle terminal, the five weeks and the second edit of `statusline.sh` stand.
Checkpoint D shipped 2026-11-30 as one commit on `main`, not pushed: the ship's three reviews (code, security, tests) found nothing critical or high and nothing required, and their lower findings wait on the owner's answer (spec decisions log).
Its open items are closed but for one: the `recent` list of `herdr-app ls` names a closed capture space, which no command drops, and that waits on the owner too.
The ship approved 2026-11-30, once the owner's answer is done: the status line prints nothing and keeps both feeds, and the findings are closed as recommended, as Task 22 with its own commit (spec decisions log).
Task 22 built 2026-11-30: the script prints nothing, its run stands without a kept copy, nine tests close the gaps of `model.js`, and `100%` is captured (spec decisions log).
At the build's stop the owner asked for the model and the effort in the line still, and approved the build once it says them; built and proven the same day, so the build is approved 2026-11-30 (spec decisions log).
The kept copy of `statusline.sh` got no word and goes at Task 22's ship, which says so first, and the `recent` list's line stays.
Task 22's test step run 2026-11-30, approved the same day: the unit loop, the load check, `shellcheck` and the status line's run pass, both real feeds are written after an answer, the readout and the line are read at full size, and `100%` is captured again (spec decisions log).
Pointer checks 16 and 17 were not run, as another app was in front, and Checkpoint D's run of 2026-11-29 stands.
Task 22's review step run 2026-11-30, approved the same day: no critical finding, one required, four optional and five nits, and each is fixed, tests first (spec decisions log).
The owner's answer there: the context feed is held to one JSON value, as the limits feed is, done the same day, and the three other points stay as built, no line for an input of two JSON values, the prune's and the sweep's edges one second later than `-mtime` had them, and the card sidebar spec's entry of 2026-11-30 as edited in place.
Task 22's ship step run 2026-11-30: the three reviews found nothing critical, high or medium and one required finding of the tests, each finding is fixed, tests first, the checkpoint's test line passes again, and the commit is made (spec decisions log).
The owner's answer at its stop, the same day: the kept copy of `statusline.sh` goes, the comments that named the status line's ramp are set right in the same commit, three points stay as built, and the readout shows no limit of one model while the feed names none.
Phase C built 2026-11-30 (Tasks 5 to 9), build approved the same day (spec decisions log).
The owner's answers there: the rail's dot is taken off the space's number before the test step (open question 3), and the drop that gives up the pointer and the ask of the menu for a move heard too soon are kept.
The rail's dot fix built and proven 2026-11-30, approved the same day, in `mods/spaces-cards/main.js` alone: the number keeps its right edge and the mark a slot of its own, and the mark of a space that speaks up is the card's Done dot (spec decisions log).
Checkpoint C's test step run 2026-12-01, approved the same day: the unit loop, the load check and `shellcheck` pass, pointer checks 1 to 13, 16 and 17 pass, 14 is not run and 15 fails as before, the six looks in an open dialog confirm and move nothing, restart checks 1 and 2 pass with 3 seen again, states 1 to 8 are read at full size, and success criteria 1 to 14 are shown (spec decisions log).
The owner's answers there: the look at the windows passes over the Window Server's on the cursor's level, `drag` lets go once more while the button is held, and `type` takes printable ASCII alone, each fixed tests first and proven the same day, and `settings.json` stays out of the commit.
Checkpoint C's review step run 2026-12-01, approved the same day: no critical finding, one required, three optional and seven nits, each fixed or answered, then a simplification pass (spec decisions log).
The owner's answers there: `drawnCards` takes no fallback for a nested row out of place, and `this.folded` keeps the shipped mod's name.
Checkpoint C's ship step run 2026-12-01: the three reviews (code, security, tests) found nothing critical or high and one required finding, the roll-up's tests, closed with two tests, and the card sidebar documents now name the two hand checks v2 does not pass (spec decisions log).
Checkpoint C shipped 2026-12-01 as one commit on `main`, not pushed: the spec is done and the plan is complete, every box checked, and the reviews' lower findings wait on the owner's answer.
The ship approved 2026-12-01, with the owner's answer: four of its findings are closed as Task 23, with its own commit, and the rest are left (spec decisions log).
Task 23 built 2026-12-01, build approved the same day, with the owner's answers: the list scrolling under a pointer that rests gives it up too, the chevron, the `+N` chip and the `+` take their click from their press and their release kept in the mod's state, and a toast alone counts as no overlay, each as recommended, tests first, before the test step (spec decisions log).
The three fixes built and proven 2026-12-01, approved the same day: the list scrolled under a resting pointer gives it up, a click on the chevron just after a reveal folds the group, where it was lost before, and a toast alone stops `type`, `key enter` and `key esc` (spec decisions log).
Task 23's test step run 2026-12-01, approved the same day: the unit loop, the load check, `shellcheck` and `herdr-app status` pass, pointer checks 5 to 7, 10 and 11 pass, and the owner was reminded that the Accessibility grant can be taken back (spec decisions log).
The owner's answer there: the review stays a step of its own.
Task 23's review step run 2026-12-01, approved the same day: no critical finding, two required and four nits; a control's press let go where no card or list hears it no longer clicks the control at a later release, driven first and fixed tests first, and `settings.json` stays out of the commit (spec decisions log).
Task 23's ship step run 2026-12-01: the three reviews (code, security, tests) found nothing critical, high or required, and the unit loop, the load check, `shellcheck` and `herdr-app status` pass on the committed files (spec decisions log).
Task 23 shipped 2026-12-01 as one commit on `main`, not pushed, `settings.json` left out: the plan is complete, every box checked, and the reviews' lower findings wait on the owner's answer.
The ship approved 2026-12-01, with the owner's answer: the two points of `drive.sh`'s status check are closed as Task 24, with its own commit, as recommended, and the rest are left (spec decisions log).
Task 24 built 2026-12-01, build approved the same day, with the owner's answer: the race left after the second ask, the pointer not put back, the shipped `worktree` dialog's look and `settings.json`'s open change are left as recommended (spec decisions log).
Task 24's test step run 2026-12-01, approved the same day: the unit loop, the load check, `shellcheck` and `herdr-app status` pass, the new tests fail seven on `drive.sh` as committed, pointer checks 10 and 11 pass, and the space menu, the Rename dialog, a dialog closed during `type` and the peek hold live (spec decisions log).
The owner's answer there: the seven folders the earlier steps' scratch `claude`s left under `~/.claude/projects/` go, removed the same day, and the nine entries of `~/.claude.json` stay.
Task 24's review step run 2026-12-01, approved the same day: no critical finding, one required and four nits; the required one, a test that holds the list check again, and two nits are fixed (spec decisions log).
The owner's answers there, each as recommended: the four lines before a send to an overlay go in one function, a name put in the filter stays untested, and a peek opened over the Rename dialog and a `type` right after that dialog opens are driven, the first fixed tests first if its terminal gets the keys (spec decisions log).
The review's fixes built and proven 2026-12-01, approved the same day: `to_overlay` holds the order of the asks and the looks, and a listed overlay beside one off the list other than a toast sends nothing, as a peek opened over the Rename dialog took its keys when driven first; a `type` right after that dialog opens put its text in its field in three runs of three (spec decisions log).
Task 24's ship step run 2026-12-01: the three reviews (code, security, tests) found nothing critical or high and one required finding, names like the list's or a toast's beside a listed overlay, closed with six rows of a test, and the unit loop, the load check, `shellcheck` and `herdr-app status` pass on the committed files (spec decisions log).
Task 24 shipped 2026-12-01 as one commit on `main`, not pushed, `settings.json` left out: the plan is complete, every box checked, and the reviews' lower findings wait on the owner's answer.
The ship approved 2026-12-01, with the owner's answer: ten of its findings, what the docs say the overlay check lets through and some tidying, are closed as Task 25, with its own commit, as recommended, and the rest are left (spec decisions log).
Task 25 built 2026-12-01, build approved the same day: nothing `drive.sh` does changed, a boolean entry joins the test of entries that are not names, and the docs say what the ship's findings asked (spec decisions log).
Task 25's ship step run 2026-12-01, its test and review folded in at the owner's word: the three reviews (code, security, tests) found nothing critical, high or required, and the unit loop, the load check, `shellcheck` and `herdr-app status` pass on the committed files (spec decisions log).
Task 25 shipped 2026-12-01 as one commit on `main`, not pushed, `settings.json` left out: the plan is complete, every box checked, and at the owner's word the reviews' lower findings are logged and left, with no Task 26.
The rename of the layout `cards` to `ranch` and the `wsl` key of `settings.json` grilled 2026-12-02, the shared understanding confirmed the same day: an amendment of the spec and of this plan, with no new docs folder, which the rename moves to `docs/ranch/` (spec decisions log).
The spec's amendment approved 2026-12-02 as written, the Windows proof as the grill settled it (spec decisions log); this plan gains its two phases at the plan step, the rename and then WSL, each with its checkpoint.
Task list target: this file (the project keeps spec, plan and tasks together under `herdr-app/docs/card-sidebar-v2/`, not in `tasks/`).

## Overview

Make every space card two lines and fold worktree spaces into their repo card.
A tracked pointer and key driver, `e2e/drive.sh`, runs the checks the first round left to hand.
A usage readout above the footer, a mod of its own, shows how full each Claude Code limit is and when it resets.
Four phases: the driver first, as it decides whether any pointer check can run, then two-line cards, then the usage readout, then worktree groups.
Each ends in a checkpoint that runs test, review and one ship commit on `main`, not pushed.

## Where Phase D sits

Proposed: before Phase C, where the owner's ask of 2026-11-28 put it, after Task 11's ship.
It is Phase D by its letter and third by its place, so Phase C and Checkpoint C keep the names the status lines and the spec's log use.

- The two phases share no file but the spec and this plan.
  Phase D works in `mods/usage/`, the one block of `layouts/cards.json` and `~/.claude/statusline.sh`; Phase C works in `mods/spaces-cards/` and `e2e/`.
  So either order builds, and the order is a choice.
- Checkpoint C is the plan's last: it sets the spec to done, checks off every success criterion and runs every restart check.
  With the readout after it, it could do none of the three, and "complete" would pass to a checkpoint about something else.
- The readout holds the open risk: the four things of spec assumption 8.
  One that does not hold changes the spec, and that is better learned before more is built on the amended spec.
- The readout is of use the day it ships, and waits on nothing of the groups.
- The cost: Phase C starts later, and the app restarts once more, as restart check 3 runs at Checkpoint D and checks 1 and 2 at Checkpoint C.

## Architecture decisions

- **Pure decisions in modules with no `herdr` or `gpui-kit` import**, as in the first round.
  `spaces-cards/model.js`: line 2 by kind, the tooltip, the group key, the cards drawn for a set of folds, the roll-up, the reveal decision, the drop place below a folded parent.
  `main.js` only reads live data and draws.
- **The reveal compares the shown space with the last one the mod saw.**
  It works for every route (`ctrl-N`, `space.next`, the agents list, a toast, a command) without listening to any of them, and a fold made while a hidden space is shown is not undone.
- **Mutation checks run on scratch copies**, never on the tracked files: a save in a mod folder reloads the live window this work runs inside.
- **Captures use the clone upkeep spec's "Stage a capture" and "Remove a capture" lines.**
  A group needs more than one space: the capture repo gets one empty commit and two `git worktree add` under `.wt/` inside the repo, excluded in `.git/info/exclude`, so "Remove a capture" takes them with the repo.
  Each extra space is made with `space.new`, its printed id kept, and closed by that id before the removal.
  The worktree the `+` check makes under `~/Development/worktrees/<capture>/` is removed with `git worktree remove` before its repo goes.
- **A pointer run sends keys only where they are meant to land.**
  `drive.sh type` runs only after `herdr-app status` shows the dialog open; `drive.sh key` only for `global` bindings (`ctrl-1` to `ctrl-9` are `space.select`).
  Since Task 23, `type`, `key enter` and `key esc` ask `herdr-app status` themselves, and since Task 24 they ask it first and again just before the send.
  They send nothing unless it lists an overlay a run drives keys into, by its name, from one list in `drive.sh`: `worktree`, `menu` and `prompt`; a toast, a window and a peek are not on it, and since Task 24's review none off the list but a toast may be listed beside one that is.
  Otherwise the keys would reach the focused terminal, which may be the one this work runs in.
  `worktree` is the mod's name, so it lets Remove worktree through too, which the space menu offers for a linked space and where `key enter` removes its checkout, and `key enter` runs an open menu's highlighted item: so a run opens a space menu only on a capture's card (Task 25).
- **The readout is two programs with one judge.**
  `~/.claude/statusline.sh` writes what it was given and compares nothing; the mod reads the feed, judges and draws.
  Every decision of the mod is pure, in `usage/model.js`, which imports nothing of `herdr` or `gpui-kit`.
  They were three until 2026-11-29: `usage/scan.js`, a Node program that summed the transcripts, went with the totals at the owner's ruling, and the mod runs no `node` (spec decisions log).
- **Nothing of the readout is built before the four things of assumption 8 are shown** (Task 12).
  They are shown with a throwaway mod in a scratch layout and two scratch sessions, so no tracked file but the spec and this plan, and nothing under `~/.claude`, changes for a proof.
- **`statusline.sh` is edited once, after a copy is kept.**
  No repo holds the script, so the copy, at `~/.cache/herdr-usage/statusline.sh.before` and private to the user, is the way back and the "before" of the scripted run.
  The edited script is checked in a scratch file and copied over the live one once, whole, as every Claude Code session runs it.
- **The readout is seen on made-up files from its first slice.**
  The `feed` prop comes in with the limit rows (Task 14), so each slice is shown in every state without the real feed or the readings held from it.
  It is the block's one prop, and a capture has a made-up feed and nothing else.
  "Stage a readout capture" and "Remove a readout capture" (below) make and remove the scratch layout; Task 20 then runs the whole set of states.
  From the build's stop on, "Settle a readout capture" runs between the two, so that no file of a capture is left under `layouts/.state/`.
- **A new mod folder gets its `mod.json` first, with `"place": "none"`.**
  Herdr docks a folder it sees for the first time by that file, and a dock would change `layouts/cards.json`.

## Dependency graph

```
T1 drive.sh and its tests ──> T2 owner: cliclick, Accessibility

                     ── Checkpoint A: driver ──

T3 two-line card content ──> T4 one height, shrink order
T10 drive.sh enter and esc, the ship's findings

                     ── Checkpoint B: two-line cards ──

T11 four findings of Checkpoint B's ship

T12 the four proofs ──> T13 status line: limits feed and prune ──> T14 judge and limit rows
T14 ──> T17 block sizing ──> T18 rail cell
T18 ──> T19 tooltip ──> T20 captures
T21 readout documents

                     ── Checkpoint D: usage readout ──

T5 chevron and fold ──> T6 roll-up
                   ├──> T7 unfold on select
                   └──> T8 a folded group drags as one
T9 card sidebar documents

                     ── Checkpoint C: worktree groups, complete ──
```

Highest risk first: T1 and T2 decide whether any pointer check can run.
In Phase D, T12 decides whether the readout can be built as the spec has it, and T13 is the one edit outside the repo.
T15, the totals scan, and T16, the model rows, sat between T14 and T17 until they were dropped 2026-11-29 (spec decisions log).

## What every checkpoint runs

1. **Test:** the unit test loop from the spec's Commands section, `herdr-app check` on the two mods, `herdr-app status` with no errors, no `*.error` file, `herdr-app shot` reviewed at full size.
   Until Task 14 makes `mods/usage`, the loop and the load check run without it; from then on the loop has five folders and the load check three mods.
   From Checkpoint A on, `shellcheck herdr-app/e2e/drive.sh` with no finding.
   Then the pointer and key checks the checkpoint lists, by `drive.sh`, with the coordinates checked against a shot before the first click.
   Afterwards the shown space, the shown layout, the sidebar width and the front app are put back, and `herdr-app ls`, `hc ls` and `git worktree list` show no capture left.
   A check that cannot be driven is reported as not run, never forced by editing code.
   Restart checks run at Checkpoint D (check 3) and at Checkpoint C (checks 1 and 2, with 3 seen again in the same restart), each after the owner's go-ahead, as each restarts the app.
2. **Review:** five-axis review of the checkpoint's diff by a fresh `agent-skills:code-reviewer`, findings fixed or answered, then a simplification pass.
3. **Ship:** one commit on `main` with the message listed at the checkpoint, no push, no co-author line.
   The commit carries its own ticks and the status line of this file.
4. **Report:** what was done and proven, then stop and ask for approval.
   Build, test, review and ship are each their own step with their own stop.

## Lines the spec leaves to this plan

All paths are relative to `~/.config`, and the blocks are bash and zsh syntax, as in the spec's Commands section.
No comment in a block holds a `'`.

```sh
# Stage a readout capture: a scratch folder in $TMPDIR and a scratch layout, a copy of cards whose usage block reads from
# that folder, shown. One line, as a shell keeps no variable for the next command: it prints "layout=<name> dir=<path>",
# which the removal takes back. The made-up feed is $dir/limits.json, and a capture has nothing else made up.
# The layout is built in the scratch folder and copied in once, whole, and nothing is copied while cards has no usage block.
# The names are printed before the switch, so a switch that fails still leaves them to remove by. Each of the three lines
# stops before anything is made, switched or removed when it is not run from the folder herdr-app is in.
[ -e herdr-app/layouts/cards.json ] || { echo "not the folder herdr-app is in: $PWD" >&2; false; } && dir=$(mktemp -d "${TMPDIR:?}/usage-capture.XXXXXX") && layout=usage-capture-${dir##*.} && jq -e --arg feed "$dir/limits.json" 'if any(.. | objects; .id? == "usage") then (.. | objects | select(.id? == "usage") | .content.props) = {feed: $feed} else error("cards has no usage block") end' herdr-app/layouts/cards.json > "$dir/layout.json" && cp "$dir/layout.json" "herdr-app/layouts/$layout.json" && printf 'layout=%q dir=%q\n' "$layout" "$dir" && herdr-app do layout.switch "{\"name\":\"$layout\"}"
# Settle a readout capture: in one shell, the line "Stage a readout capture" printed, then this, before the removal. The
# layout file of the capture is saved once more with the usage block at the height the app holds for it, and the app then
# drops its file of that layout under layouts/.state/ by itself, so the removal leaves nothing there. That file is read and
# never written or removed here. One that stays is named and the line fails. The folder and the layout are held to the
# same names as in the removal.
[ -e herdr-app/layouts/cards.json ] || { echo "not the folder herdr-app is in: $PWD" >&2; false; } && case $dir in "${TMPDIR:?}"/usage-capture.[[:alnum:]][[:alnum:]][[:alnum:]][[:alnum:]][[:alnum:]][[:alnum:]]) [ "$layout" = "usage-capture-${dir##*.}" ] || { echo "not the layout of that capture: $layout" >&2; false; } && state=herdr-app/layouts/.state/$layout.json && { [ ! -e "$state" ] || { px=$(jq -e '.nodes.usage.size.px' "$state") && jq --argjson px "$px" '(.. | objects | select(.id? == "usage") | .size.px) = $px' "$dir/layout.json" > "$dir/settled.json" && cp "$dir/settled.json" "herdr-app/layouts/$layout.json" && sleep 3; [ ! -e "$state" ] || { echo "state file still there: $state" >&2; false; }; }; } ;; *) echo "not a readout capture: $dir" >&2; false ;; esac
# Remove a readout capture: in one shell, the line "Stage a readout capture" printed, then the settle line, then this: cards shown again, then
# the scratch layout and the folder. Nothing is switched or removed unless the folder is one that line makes and the layout
# is named after it. The name of the folder ends in six letters or digits, as mktemp makes it.
[ -e herdr-app/layouts/cards.json ] || { echo "not the folder herdr-app is in: $PWD" >&2; false; } && case $dir in "${TMPDIR:?}"/usage-capture.[[:alnum:]][[:alnum:]][[:alnum:]][[:alnum:]][[:alnum:]][[:alnum:]]) [ "$layout" = "usage-capture-${dir##*.}" ] || { echo "not the layout of that capture: $layout" >&2; false; } && herdr-app do layout.switch '{"name":"cards"}' && rm -f -- "herdr-app/layouts/$layout.json" && rm -rf -- "$dir" ;; *) echo "not a readout capture: $dir" >&2; false ;; esac

# The status line command at a scratch HOME: the line it prints, the limits feed it writes, alone and with two
# writers at once, the context feed, and the files it drops. The real feeds are not touched. It stops at the first
# thing that does not hold, and says which. Each old file is set by the clock, 2 hours either side of its edge, so a
# change of the clocks in between moves none across. STATUSLINE names another copy of the script to run.
(set -u
 home=$(mktemp -d "${TMPDIR:?}/statusline.XXXXXX") || exit 1
 script=${STATUSLINE:-$HOME/.claude/statusline.sh}
 usage=$home/.cache/herdr-usage; feed=$usage/limits.json; ctx=$home/.cache/herdr-context
 now=$(date +%s)
 with=$(jq -nc --argjson now "$now" '{model: {id: "test-1", display_name: "Test"}, context_window: {used_percentage: 12}, rate_limits: {five_hour: {used_percentage: 41.5, resets_at: ($now + 9000)}, seven_day: {used_percentage: 63, resets_at: ($now + 300000)}}}')
 without=$(jq -nc '{model: {id: "test-1", display_name: "Test"}, context_window: {used_percentage: 12}}')
 named=$(jq -c '. + {agent: {name: "scout"}, effort: {level: "high"}}' <<<"$with")
 longer=$(jq -c '.rate_limits += {seven_day_opus: .rate_limits.seven_day, seven_day_sonnet: .rate_limits.seven_day}' <<<"$with")
 aged() { touch -t "$(date -r $((now - $1)) +%Y%m%d%H%M)" "$2"; }
 # run <input> <HC_TERMINAL_ID, empty as outside Herdr>: everything the command prints, on either stream
 run() { printf '%s' "$1" | HOME=$home HC_TERMINAL_ID=$2 bash "$script" 2>&1; }
 fail() { printf 'FAIL %s\n' "$1"; rm -rf -- "$home"; exit 1; }
 # shows <input> <the text of the line, empty for no line> [<HC_TERMINAL_ID>, t1 when not given]: the line is that text
 # in its one color and nothing else. The dot goes on after the command: $(...) drops the newlines a text ends in, and
 # one after the line is not the line.
 shows() { local out; out=$(run "$1" "${3-t1}" && printf .) || fail "the command did not end with 0 for: $1"; [ "$out" = "${2:+$(printf '\033[38;5;111m%s\033[0m' "$2")}." ] || fail "not the line \"$2\" for: $1"; }
 # first from outside Herdr, before either feed has a folder: the prune finds none, and says nothing of it
 shows "$without" 'Test' ''; shows "$with" 'Test'; shows "$named" 'Test (scout) | high'; shows '{"model": {"id": "test-1"}, "effort": {"level": "low"}}' 'test-1 | low'
 shows '{}' '?'; shows 'not json' ''; shows '[1]' ''
 # a field counts when it is a string that is not empty: an empty name gives way to the id, and an empty agent or effort is left out
 shows '{"model": {"display_name": "", "id": "test-1"}}' 'test-1'; shows '{"model": {"display_name": ""}, "effort": {"level": "high"}}' '? | high'
 shows '{"model": {"id": "M"}, "agent": {"name": ""}, "effort": {"level": "high"}}' 'M | high'; shows '{"model": {"id": "M"}, "agent": {"name": "scout"}, "effort": {"level": ""}}' 'M (scout)'
 shows '{"model": {"display_name": 7, "id": "test-1"}, "agent": {"name": ["scout"]}, "effort": {"level": {"a": 1}}}' 'test-1'; shows '{"model": "Test", "agent": "scout", "effort": "high"}' '?'
 # a dash, a backslash and a letter beyond ASCII are text like any other
 shows '{"model": {"id": "M"}, "agent": {"name": "-"}, "effort": {"level": "-"}}' 'M (-) | -'; shows '{"model": {"id": "a\\b"}, "agent": {"name": "café"}, "effort": {"level": "c\\td"}}' 'a\b (café) | c\td'
 # control characters, code points 0 to 31 and 127 to 159, are taken out, and a field of nothing else does not count
 shows '{"model": {"display_name": "T\u001b[31me s\tt~\u0000\u001f\u007f\u0007"}, "agent": {"name": "sc\nout"}, "effort": {"level": "hi\rgh"}}' 'T[31me st~ (scout) | high'
 shows '{"model": {"display_name": "\u001b\n", "id": "test-1"}, "agent": {"name": "\t"}, "effort": {"level": "\u007f"}}' 'test-1'
 # those of 128 to 159 start an escape with no ESC before them, and the first letter past them, a space that does not break, stays
 shows '{"model": {"display_name": "T\u0080\u00a0e\u009b31mst\u009f"}, "agent": {"name": "sc\u009dout\u009c"}, "effort": {"level": "\u0085"}}' "$(printf 'T\302\240e31mst (scout)')"
 # input that is not one JSON object has no line
 shows 'null' ''; shows "$with $with" ''
 printf '%s' "$with" | HOME=$home HC_TERMINAL_ID='' bash "$script" >&- 2>&- || fail "a closed output ended the command badly"
 echo "line: the model, the agent when one is named and the effort, each a string with its control characters out, in one color with no newline, and nothing for input that is not one JSON object; status 0 for all 20, and with the output closed"
 rm -f "$feed"; run "$with" t1 > /dev/null
 jq -e --argjson in "$with" --argjson now "$now" '(keys == ["rate_limits", "written_at"]) and .rate_limits == $in.rate_limits and (.written_at | . == floor and . >= $now * 1000 and . < ($now + 600) * 1000)' "$feed" > /dev/null 2>&1 || fail "no feed from a Herdr terminal, or not the limits alone with a write time in milliseconds"
 [ "$(stat -f %Lp "$feed")" = 600 ] && [ "$(stat -f %Lp "$usage")" = 700 ] && [ "$(ls -A "$usage")" = limits.json ] || fail "the feed or its folder is not private, or a temp file is left"
 jq -e '.used_percentage == 12 and .model == "Test" and (.written_at | type == "number")' "$ctx/t1.json" > /dev/null 2>&1 || fail "no context feed from a Herdr terminal"
 # the context feed is private and written in whole milliseconds, as the limits feed is, and holds the tokens added up and the window
 [ "$(stat -f %Lp "$ctx/t1.json")" = 600 ] && [ "$(stat -f %Lp "$ctx")" = 700 ] || fail "the context feed or its folder is not private"
 jq -e --argjson now "$now" '.written_at | . == floor and . >= $now * 1000 and . < ($now + 600) * 1000' "$ctx/t1.json" > /dev/null 2>&1 || fail "the context feed has no write time in whole milliseconds"
 run "$(jq -c '.context_window += {context_window_size: 200000, current_usage: {input_tokens: 1, cache_creation_input_tokens: 20, cache_read_input_tokens: 300}}' <<<"$with")" t1 > /dev/null
 jq -e '.tokens == 321 and .window == 200000 and .used_percentage == 12' "$ctx/t1.json" > /dev/null 2>&1 || fail "the context feed does not hold the tokens added up and the window"
 # the context feed is held to one JSON value, as the limits feed is: an input of two values, or an empty one, is input
 # that cannot be read, so the feed goes, and its temp file with it; a good input after each writes the feed again
 run "$with $with" t1 > /dev/null; [ -z "$(ls -A "$ctx" | grep t1)" ] || fail "an input of two values left a context feed, or its temp file"
 run "$with" t1 > /dev/null; jq -e '.used_percentage == 12' "$ctx/t1.json" > /dev/null 2>&1 || fail "no context feed again after an input of two values"
 run '' t1 > /dev/null; [ -z "$(ls -A "$ctx" | grep t1)" ] || fail "an empty input left a context feed, or its temp file"
 run "$with" t1 > /dev/null; jq -e '.used_percentage == 12' "$ctx/t1.json" > /dev/null 2>&1 || fail "no context feed again after an empty input"
 # an id that is no plain name writes nothing and removes nothing, in the folder or out of it: input that cannot be read removes a feed by its id
 echo kept > "$home/.cache/x.json"
 for id in '../x' 'a/b' '.' 'a b' "$(printf 'a%.0s' $(seq 65))"; do run "$with" "$id" > /dev/null; done
 [ "$(ls -A "$ctx")" = t1.json ] || fail "an id that is no plain name wrote a context feed"
 for id in '../x' 'a/b' '.' 'a b' "$(printf 'a%.0s' $(seq 65))"; do run 'not json' "$id" > /dev/null; done
 [ "$(ls -A "$ctx")" = t1.json ] && [ "$(cat "$home/.cache/x.json" 2>/dev/null)" = kept ] || fail "an id that is no plain name removed a file"
 rm -f "$home/.cache/x.json"
 rm -f "$feed"; run "$with" '' > /dev/null
 jq -e --argjson in "$with" '.rate_limits == $in.rate_limits' "$feed" > /dev/null 2>&1 || fail "no feed from outside Herdr"
 [ "$(ls -A "$ctx")" = t1.json ] || fail "a context feed from outside Herdr, or a temp file left beside one"
 cp "$feed" "$home/kept.json"
 for input in "$without" 'not json' "$with $with" '{"rate_limits":{}}' '{"rate_limits":"none"}' '{"rate_limits":[1]}' 'null' '[1]' '"none"'; do run "$input" t1 > /dev/null; done
 cmp -s "$feed" "$home/kept.json" || fail "an input with no limits, or of two values, changed the feed"
 mkdir "$home/bin" && printf '#!/bin/sh\nexit 1\n' > "$home/bin/mv" && chmod +x "$home/bin/mv" || fail "the scratch home"
 printf '%s' "$longer" | PATH=$home/bin:$PATH HOME=$home HC_TERMINAL_ID='' bash "$script" > /dev/null 2>&1 || fail "a rename that fails ended the command badly"
 cmp -s "$feed" "$home/kept.json" && [ "$(ls -A "$usage")" = limits.json ] || fail "a rename that fails changed the feed or left its temp file"
 for _ in $(seq 40); do
   run "$with" '' > /dev/null & run "$longer" '' > /dev/null & wait
   jq -es 'length == 1' "$feed" > /dev/null 2>&1 || fail "two writers at once left a feed that is no one value"
 done
 [ "$(ls -A "$usage")" = limits.json ] || fail "a temp file is left after two writers"
 mkdir -p "$ctx/sub" "$ctx/olddir" "$home/.cache/other" "$usage/sub" "$usage/.limits.dir" || fail "the scratch home"
 # Twice, as find counts days one way for each COMMAND_MODE, and the edges are to hold whichever a session has.
 for mode in unix2003 legacy; do
   for old in "$ctx/old.json" "$ctx/sub/old.json" "$ctx/olddir" "$usage/old.json" "$home/.cache/other/old.json"; do aged $((8 * 86400 + 7200)) "$old" || fail "the scratch home"; done
   for old in "$usage/.limits.old" "$usage/sub/.limits.old" "$usage/.limits.dir"; do aged $((86400 + 7200)) "$old" || fail "the scratch home"; done
   aged $((8 * 86400 - 7200)) "$ctx/new.json" && aged $((86400 - 7200)) "$usage/.limits.new" || fail "the scratch home"
   COMMAND_MODE=$mode run "$with" t1 > /dev/null
   [ ! -e "$ctx/old.json" ] && [ -e "$ctx/new.json" ] || fail "the prune of the context feed, with find as $mode"
   [ -e "$ctx/sub/old.json" ] && [ -d "$ctx/olddir" ] && [ -e "$home/.cache/other/old.json" ] || fail "the prune took more than the old files of the context feed folder, with find as $mode"
   [ ! -e "$usage/.limits.old" ] && [ -e "$usage/.limits.new" ] || fail "the sweep of the temp files a run left, with find as $mode"
   [ -e "$usage/old.json" ] && [ -e "$usage/sub/.limits.old" ] && [ -d "$usage/.limits.dir" ] || fail "the sweep took more than the old temp files of the limits feed folder, with find as $mode"
 done
 echo "feeds: the limits from both, alone, private and in milliseconds, left by nine inputs with no limits and by a rename that fails, one value after 40 rounds of two writers; the context feed from a Herdr terminal alone, private and in milliseconds, with the tokens added up and the window, gone after an input of two values and after an empty one, written again after each, and none written or removed for five ids that are no plain name"
 echo "dropped: a context feed file of 8 days and 2 hours, a temp file of a day and 2 hours; kept: each 2 hours under, and all else that is old, a folder and a file one folder down among it; the same with find as unix2003 and as legacy"
 rm -rf -- "$home")
```

Until 2026-11-30 the run compared the line the script printed with the line of a kept copy, for three inputs.
The line is the model, the agent when one is named, and the effort since (spec decisions log), so the run holds it to its text, and needs no copy.

Tried 2026-11-29 while this was planned, in bash and in zsh, with nothing made but scratch folders in `$TMPDIR`, removed since.
"Stage a readout capture" stops at "cards has no usage block" before anything is copied, as `cards` has none yet.
"Remove a readout capture", with `herdr-app` and `rm` stubbed, takes the right line and stops at six wrong ones before either is called: another layout's name, an empty name, an empty folder, a path through `..`, `$TMPDIR` itself and a name of seven characters.
The status line's run, with the script as it is today in both places, prints "line: the same for three inputs" and stops at "no feed from a Herdr terminal", which is the red it is to start from.

Amended 2026-11-30 at Checkpoint D's review (spec decisions log), and tried again in bash and in zsh.
The three capture lines stop when they are not run from the folder `herdr-app` is in, and "Stage a readout capture" prints its names before the switch: tried on a made-up tree with `herdr-app` stubbed.
The status line's run has an input of two values, two writers at once for 40 rounds, and old files 2 hours either side of 8 days: it stopped at "an input with no limits, or of two values, changed the feed" on the script as it was, and passes on the script as it is.
The first use of each against the live window is in Tasks 13 and 14.
Written again 2026-11-30 in Task 22, and tried in bash and in zsh: the line's text for seven inputs, nothing on the other stream and status 0, the limits alone with a write time in whole milliseconds, a private folder, an empty `rate_limits` and three inputs that are no object at all among the inputs that write nothing, a rename that fails, the context feed from a Herdr terminal alone, and what the prune and the sweep take and leave.
It stopped at the line on the script as it was, and passes on the script as it is; 31 breaks of a scratch copy each stop it.
Amended 2026-11-30 at Task 22's review (spec decisions log), and tried again in bash and in zsh.
The line's text is held for 19 inputs, the first from outside Herdr with no folder of either feed there yet, and to its last byte: a newline after the line, or one where there is no line, stops the run.
Among the 19: a field that is empty or no string, a dash, a backslash, a letter beyond ASCII, control characters, `null` and an input of two values.
A closed output ends with status 0.
Nine inputs write nothing: the seven there were, and a `rate_limits` that is a string and one that is a list.
The drop runs twice, with `find` as `COMMAND_MODE=unix2003` and as `legacy`, and an old folder named like a temp file and an old temp file one folder down both stay.
It stopped at the line on the script as it was, and passes on the script as it is; 56 breaks of a scratch copy each stop it, in bash and in zsh.
Amended 2026-11-30 at the owner's answer to Task 22's review (spec decisions log), and tried again in bash and in zsh.
The context feed is held to one JSON value: after a good write from a Herdr terminal, an input of two values, and an empty one, each leave no context feed of that terminal and no temp file, and a good input after each writes the feed again.
It stopped at "an input of two values left a context feed, or its temp file" on the script as it was, and passes on the script as it is; seven breaks of the context feed in a scratch copy each stop it, and twelve of the earlier breaks each stop it where they did.
Amended 2026-11-30 at Task 22's ship (spec decisions log), and tried again in bash and in zsh.
The line's text is held for 20 inputs: the twentieth has control characters of code points 128 to 159 in each field and the space that does not break after one, which stays.
The context feed is held to be private, written in whole milliseconds, and to hold the tokens added up and the window.
Five ids that are no plain name, a path through `..` and one of 65 characters among them, write no context feed and remove no file, for a good input and for one that cannot be read.
It stopped at the twentieth input on the script as it was, and passes on the script as it is; 65 of 68 breaks of a scratch copy each stop it, in bash and in zsh, and the three that pass change nothing it can see.
The stage line was cut to the feed alone on 2026-11-29, with the owner's ruling, and is tried again at Task 20.
"Settle a readout capture" joined them on 2026-11-29 at the build's stop, at the owner's answer to open question 6.
It was tried in bash and in zsh on a made-up tree: with no state file it writes nothing, with one that nothing drops it saves the layout at the held height and fails naming the file, with one dropped a second later it passes, with one that holds no height for the block it writes nothing and fails naming the file, and it stops at the removal's six wrong ones with nothing written.
Then once against the live window: the block held 98, the app dropped the capture's state file after the save, the removal left nothing, and `layouts/.state/cards.json` had the `cksum` it had before.

## Task list

### Phase A: Driver

- [x] **Task 1: The pointer and key driver, `e2e/drive.sh`** (M)
  - Description: First `brew install shellcheck` (approved by the owner 2026-11-24), so `drive.sh` is linted while it is written.
    Write `e2e/drive.sh` with the subcommands of the spec's Commands section (`probe`, `front`, `hover`, `click`, `rclick`, `drag`, `key`, `type`, `away`), tests first in `e2e/drive.test.js` with stub `cliclick` and `osascript` on `PATH` that record their arguments.
    Coordinates are points from the top left of the Herdr window; the script asks System Events for the window's position and adds it.
    It runs under macOS's `/bin/bash` 3.2, and the tests run it with that shell.
    `probe` fails, naming the Accessibility grant and the app macOS holds responsible, when System Events or the pointer refuses; it passes when both answer.
    Track it: the repo's `.gitignore` admits `herdr-app/e2e/drive.sh` and `drive.test.js` only, and the `README.md` line names `e2e/` and links this spec.
  - Acceptance:
    - Each subcommand calls the stubs as the test expects, with window points turned into screen points.
    - A missing or non-numeric coordinate, or an unknown subcommand, exits non-zero with a usage line and calls neither stub.
    - `probe` with a stub `osascript` that answers as macOS does without the grant exits non-zero with a message naming it.
    - In a scratch copy, breaking the offset sum or the argument check fails a test.
  - Verify: unit test loop; `bash -n herdr-app/e2e/drive.sh`; `shellcheck herdr-app/e2e/drive.sh` with no finding; `git status --short --untracked-files=all` lists only the two files under `e2e/`.
  - Dependencies: none.
  - Files: `e2e/drive.sh`, `e2e/drive.test.js`, `../.gitignore`, `../README.md`; `shellcheck` installed with Homebrew.
  - Built 2026-11-25 with three additions, approved with the build: a pointer subcommand stops when its point is on no display, `key` and `type` send nothing unless Herdr is in front, and `probe` names the app from macOS's own answer (spec decisions log).

- [x] **Task 2: Owner: install `cliclick` and grant Accessibility** (XS, owner)
  - Description: Answer the spec's open question 2.
    Run `brew install cliclick` (approved by the owner 2026-11-24, with the plan).
    Run `herdr-app/e2e/drive.sh probe`; it fails and names the app macOS asks about (Herdr or `herdr-core`).
    The owner grants that app Accessibility in System Settings, Privacy and Security, Accessibility.
    The owner is told first: the grant lets every program in every Herdr terminal, agents included, move the pointer and press keys anywhere on this Mac; it can be revoked after Checkpoint C.
  - Acceptance:
    - `command -v cliclick` prints a path.
    - `drive.sh probe` passes.
    - `drive.sh front`, a `hover` over the brand and `away` work against the live window, seen in shots.
    - The answer is recorded in the spec: open question 2 closed, one decisions log entry naming the app.
  - Verify: `drive.sh probe`; shots before and after `front` and `away`.
  - Dependencies: Task 1.
  - Files: `docs/card-sidebar-v2/SPEC.md`.
  - Built 2026-11-25: the grant went to Herdr Core, and `click`, `rclick`, `drag`, `key` and `type` are first run live by Checkpoint A's pointer checks.

### Checkpoint A: Driver

- [x] Test, review, ship as above.
- [x] The first round's carried pointer checks against the cards as they are: 1 to 4 and 9 to 15.
  Run 2026-11-25: 1 to 4 and 9 to 13 pass; 14 is not run, as it cannot be driven; 15 fails, an app limit sent to Herdr as feedback (spec decisions log).
- [x] Commit: `feat(herdr-app): add a pointer and key driver`.
  It also carries this spec and plan, so far untracked.

### Phase B: Two-line cards

- [x] **Task 3: The two-line card's content** (M)
  - Description: Redraw each card on two lines as the spec's Space card section says.
    Line 1: title on one line with an end ellipsis, then the `+N` chip, the hover `+` and the state slot, all as in the first round.
    Line 2: the directory, branch glyph and branch, dirty mark and ahead/behind on the left by kind of card, the context % on the right.
    The avatar letter, `avatarLetter` and its tests, and the agent program icons go; `space.colors` upkeep stays.
    The title chain is kept when it repeats line 2.
    The tooltip gets the spec's five kinds of line in order, any with nothing to say left out, each one plain line of at most 200 characters.
    Line 2 by kind and the tooltip lines go in `model.js`, tests first.
    The card's tooltip no longer draws over the space menu opened from the card (found at Checkpoint A's test step: it hid Rename and New worktree while the pointer rested on the card's area under the menu).
  - Acceptance:
    - Unit tests: line 2 for a repo card not nested (own checkout, and a worktree space whose repo's own checkout is not open), a nested card, a space outside any repo (`~` at home), a place git has not answered for; a hidden bare repo read as its project; `main` and `master` shown; a detached head read as "detached".
    - Unit tests: the tooltip's order and leave-outs, agent programs named once each, every line one line and at most 200 characters; a space outside a repo with no agent and no typed name titled by its folder on both lines.
    - Live, with captures: a repo card reads repo and branch on line 2, a nested card branch only, a space outside a repo its folder only (spec success criterion 4); no card draws an avatar letter or an agent icon.
    - Live, by `drive.sh`: after a right-click on a card with the pointer left where it is for two seconds, a shot shows every item of the space menu and no tooltip over it.
  - Verify: unit test loop; `herdr-app check herdr-app/mods/spaces-cards`; shots of a repo card, a nested card and a card outside a repo.
  - Dependencies: Checkpoint A.
  - Files: `mods/spaces-cards/main.js`, `mods/spaces-cards/model.js`, `mods/spaces-cards/model.test.js`.
  - Built 2026-11-27, approved with the build: the tooltip came up over the menu after one more move of the pointer, not at rest, and the cards have none while `herdr-app status` lists the menu (spec decisions log).

- [x] **Task 4: One height for every card, and the shrink order** (S)
  - Description: Fix the card at two lines, about 44px, whatever it holds, and set what gives way when the sidebar narrows.
    Line 1: only the title shrinks.
    Line 2: the branch shrinks first, down to its glyph and an ellipsis, keeping its middle ellipsis on the way; then the directory, down to an ellipsis; the dirty mark, ahead/behind and context % never shrink.
    Nothing on a card wraps.
  - Acceptance:
    - In shots at 268px, at 480px and at a width where a branch is down to its glyph and the directory has started to shrink, every card has the same height in physical pixels: nested cards, cards with nothing on line 2 beside the folder, cards with a long title (spec success criterion 1).
    - A long title ends in an ellipsis over a 40+ character branch with both ends shown; no chip, `+`, state slot, dirty mark, ahead/behind or context % is ever cut (spec success criterion 2).
  - Verify: `herdr-app check herdr-app/mods/spaces-cards`; the three widths by `layout.resize` on `sidebar`, a shot at each, card heights measured in the shot; a capture with a 40+ character branch, removed afterwards.
  - Dependencies: Task 3.
  - Files: `mods/spaces-cards/main.js`.
  - Built 2026-11-27, approved with the build: the order is held by flex shares, with no measuring (spec decisions log).

- [x] **Task 10: `drive.sh` presses enter and esc, and takes the ship's three findings** (S)
  - Description: Give `drive.sh key` the two named keys `enter` and `esc`, sent with no key held, tests first in `e2e/drive.test.js`.
    Checkpoint A's test step confirmed the New worktree dialog with `drive.sh type $'\r'`, as the dialog has no button and the driver had no enter (spec decisions log).
    They follow `key`'s rule: nothing is sent unless Herdr is in front, and a run sends them only to an open dialog or menu, seen in `herdr-app status` first.
    The spec's Commands section gets a line for each.
    Numbered 10 so that Tasks 3 to 9 keep their numbers.
    Three findings of Checkpoint A's ship are closed here too, tests first (spec decisions log, 2026-11-26).
    `click`, `rclick` and `drag` check that Herdr is in front once more, as the last thing before the press; the first check stays, so a run with another app in front still stops at once and names it.
    The window's position and each number of a display's frame have six digits at most, as a coordinate has five.
    One live check with a text that does no harm, a launcher's panel open over Herdr, shows whether the panel gets what `type` sends; if it does, `key` and `type` also ask which app holds the keyboard and send only when it is Herdr.
    Whichever way that goes, the risks table gets a row for it.
  - Acceptance:
    - `drive.sh key enter` and `drive.sh key esc` call the stub `osascript` as the test expects, and call nothing when another app is in front.
    - Any other name, or a name with a held key, exits non-zero with the usage line and calls neither stub.
    - In a scratch copy, breaking the name check fails a test.
    - Live: `key enter` confirms an open dialog and `key esc` closes one, seen in `herdr-app status`.
    - A stub that answers Herdr to the first front check and another app to the second stops `click`, `rclick` and `drag` with no call to `cliclick`.
    - A window position or a display frame with a number of seven digits stops a pointer subcommand with no call to `cliclick`, and stops `probe`.
    - The live check's result is in the spec's decisions log, and the risks table has its row.
    - In a scratch copy, dropping the second front check or either six digit limit fails a test.
  - Verify: unit test loop; `shellcheck herdr-app/e2e/drive.sh` with no finding.
  - Dependencies: Checkpoint A.
  - Files: `e2e/drive.sh`, `e2e/drive.test.js`, `docs/card-sidebar-v2/SPEC.md`, `docs/card-sidebar-v2/plan.md`.
  - Built 2026-11-27, approved with the build: the launcher's panel got what `type` sent, macOS does not say which app holds the keyboard, and `key` and `type` ask each app with a window in front of Herdr's for its focused window instead (spec decisions log).

### Checkpoint B: Two-line cards

- [x] Test, review, ship as above.
- [x] Pointer checks 1 to 4, 9 to 13 and 15, on the two-line cards; 15 is expected to fail until Herdr tells a mod the pointer left the window.
  Run 2026-11-27: 1 to 4 and 9 to 13 pass; 15 fails as before (spec decisions log).
- [x] End to end states 1, 2, 3, 5 and 6 captured and reviewed; in every shot all cards have the same height.
- [x] Spec success criteria 1 to 4 demonstrated.
- [x] Commit: `feat(herdr-app): make every space card two lines`.

### Checkpoint B's ship findings

- [x] **Task 11: Four findings of Checkpoint B's ship** (S)
  - Description: Close four findings of Checkpoint B's ship before Phase C, tests first (spec decisions log, 2026-11-28).
    `type` refuses a text that holds a control character, with the usage line and nothing sent; the test that passes a return through `type` turns into one that refuses it, and the spec's Commands section says so.
    `key` and `type` take the app in front from the same look that lists the windows over Herdr, so both answers are of one moment and, with no window over Herdr's, nothing is asked between that look and the send; the first front check stays, so a run with another app in front still stops at once and names it.
    The scripts inside `owner_at` and `windows` are held by tests.
    A card's handler for moves in the window gives the pointer up only while the pointer is still that card's, the guard its hover handler has.
    That one is driven first with the cards as they are: `drive.sh hover` on one card and then on the card above it, a shot, and the same the other way.
    The guard goes in whichever way that goes, as it does not lean on the order the handlers are told in, and the log says what was seen.
  - Acceptance:
    - `drive.sh type` with a return, a newline, a tab or an escape in its text exits non-zero with the usage line and calls neither stub.
    - A stub that answers Herdr to the front check and names another app in front in the look at the windows stops `key` and `type` with nothing sent.
    - In a scratch copy, each of these fails a test: the control character check dropped, the front app dropped from the look at the windows, the hit test's x and y changed places, the list no longer of the windows on screen only, a window's level and pid changed places.
    - Live, by `drive.sh`: after a `hover` from one card to the next, each way, a shot shows the `+` on the card under the pointer and on no other.
    - Live: `type` and `key enter` still fill and confirm an open dialog, seen in `herdr-app status`.
  - Verify: unit test loop; `herdr-app check herdr-app/mods/spaces-cards`; `shellcheck herdr-app/e2e/drive.sh` with no finding; shots of the two hovers.
  - Dependencies: Checkpoint B.
  - Files: `e2e/drive.sh`, `e2e/drive.test.js`, `mods/spaces-cards/main.js`, `docs/card-sidebar-v2/SPEC.md`, `docs/card-sidebar-v2/plan.md`.
- [x] Test, review, ship as above, with pointer check 10 and check 11 as far as its dialog driven again.
- [x] Commit: `fix(herdr-app): close the two-line cards' ship review findings`.
- [x] After that ship and before Phase C, at the owner's ask of 2026-11-28: grill a usage readout above Settings in the sidebar, with the 5 hour and weekly limits and the totals by model.
  It is work of its own, with its own spec, and no task of this plan: the first spec leaves rate limits and token totals out of scope, and this one leaves the agents list and the `cards` layout file as they are.
  The grill's first question is whether the input of `~/.claude/statusline.sh` carries those numbers.
  Changed 2026-11-29 at the owner's word: the readout is work of this spec and this plan after all, added by an amendment of both.

### Phase D: Usage readout

Runs before Phase C (Where Phase D sits).
Numbered 12 on, so that Tasks 5 to 9 keep their numbers.

- [x] **Task 12: The four things of assumption 8, shown** (M)
  - Description: Show each of the four things the readout stands on before anything is built on it, with no tracked file but the spec and this plan changed, and nothing under `~/.claude`.
    A throwaway mod, `usage-probe`, its `mod.json` first with `"place": "none"`, sits in a scratch layout: a copy of `cards` with one block more, of no height, between `sidebar-lists` and `sidebar-footer`.
    Git ignores both, and both go afterwards.
    First, the resize: the probe starts in its block of no height, gives the block a height with `layout.resize`, and sets it back to 0.
    A mod that is never started in a block of no height cannot size it, so that is part of this one.
    Seen: the height in a shot and in `layout()`; where the app wrote it, expected under `layouts/.state/`, with the scratch layout's file the same bytes before and after; the height still there after a save of the probe, which reloads it, and after a switch to `cards` and back; and at 0, the lists reaching the footer as in a shot of `cards` at the same window size.
    What a save of the scratch layout file does to the height is written down too, as the mod sets it again whenever `layout()` differs.
    Second, `node`: the probe runs `exec("node", ["--version"])` in the live window and shows what came back, which is to be Node 26.
    Third, `resets_at`: two scratch Claude Code sessions, each in the space of a capture and started with `--settings` naming a status line command that appends its input to a log in `$TMPDIR`, private to the user, are each sent three short messages some minutes apart, inside one 5 hour window.
    Each limit's `resets_at` is to be one number in every reading of both sessions.
    If `--settings` carries no status line command, the task stops for the owner: the other tap is a line in `statusline.sh`, which is the owner's to allow.
    One of those inputs, trimmed to the fields read, is kept for Task 14's `statusline.fixture.js`; the log goes.
    Fourth, the timer: the probe draws the time of day from `cx.timer.every(30000, ...)`, and two shots 35 s apart read differently with nothing else done.
    Each of the four gets its own dated entry in the spec's decisions log, saying what was run and what was seen, and assumption 8 gets a line pointing at them.
    One that does not hold stops the build there for the owner's answer, and no later task starts.
    What a scratch layout leaves behind once its file is removed is written down too (open question 6).
  - Acceptance:
    - The spec's decisions log has four dated entries, one for each thing, and assumption 8 points at them (spec success criterion 15).
    - `git status --short` lists the spec and this plan and nothing new; `cksum` of `~/.claude/statusline.sh` and of `layouts/cards.json` is the same before and after.
    - The probe, the scratch layout, the scratch sessions, their spaces and the log are gone: `herdr-app ls`, `hc ls`, `ls herdr-app/mods herdr-app/layouts` and `herdr-app status` show none, and `cards` is the shown layout.
    - A thing that does not hold is reported with what was seen, and nothing after this task is started.
  - Verify: a shot of each state; `cksum` of the scratch layout file before and after the resizes; `jq` over the log for the distinct `resets_at` of each limit; `herdr-app status` with no errors and no `*.error` file.
  - Dependencies: Task 11's ship.
  - Files: `docs/card-sidebar-v2/SPEC.md`, `docs/card-sidebar-v2/plan.md`; scratch only besides: `mods/usage-probe/`, one layout under `layouts/`, a log in `$TMPDIR`.
  - Built 2026-11-29, approved with the build: all four things hold, and `--settings` carries a status line command (spec decisions log).

- [x] **Task 13: The status line writes the limits feed and drops old context feed files** (S)
  - Description: Give `~/.claude/statusline.sh` its one write and its one prune, as the spec's Limits data section says.
    First the copy: `~/.cache/herdr-usage/` is made under `umask 077` and the script copied to `statusline.sh.before` there, with `cmp` showing the two the same.
    Then the status line's run (Lines the spec leaves to this plan) is seen to stop at "no feed from a Herdr terminal": red before the edit.
    The write: the `rate_limits` as given and `written_at` in epoch milliseconds, to `~/.cache/herdr-usage/limits.json`, by a temp file in the same folder and a rename, under `umask 077`, in a subshell that prints nothing, from every session whatever `HC_TERMINAL_ID` says.
    An input that names no rate limits, or that `jq` cannot read, writes nothing and leaves the feed as it is.
    The prune: files older than 8 days go from `~/.cache/herdr-context/`, in a subshell that prints nothing.
    The edited script is written to a scratch file, run there, and copied over the live one once, whole.
    Nothing else in the script changes (open question 7).
  - Acceptance:
    - The status line's run passes in bash and in zsh: the line printed is the copy's for an input with limits, one without and one `jq` cannot read; the feed holds the input's `rate_limits` and a `written_at`, with `HC_TERMINAL_ID` and without, is readable by its owner alone, and no temp file is left; the two inputs with no limits leave the feed as it was; a context feed file of 9 days is gone and one of 7 days stays.
    - `diff` of the copy and the script shows the write and the prune and no other change.
    - Live: after this session's next answer the real feed holds its `rate_limits`, the numbers its status line prints, and the open sessions' status lines read as before.
    - Live: a scratch session started with `HC_TERMINAL_ID` unset, which is what a terminal outside Herdr gives the script, moves the feed's `written_at` (spec success criterion 24, with the two lines above).
  - Verify: `bash -n ~/.claude/statusline.sh`; `shellcheck ~/.claude/statusline.sh` names no added line; the status line's run; `jq . ~/.cache/herdr-usage/limits.json`; `/usr/bin/find ~/.cache/herdr-context -maxdepth 1 -type f -mmin +11520` prints nothing.
  - Dependencies: Task 12.
  - Files: `~/.claude/statusline.sh`, `~/.cache/herdr-usage/statusline.sh.before`; neither is tracked.
  - Amended 2026-11-30 at Checkpoint D's review: the write's temp file is each run's own, made by `mktemp`, an input of two values writes nothing, and the prune is `-mtime +7`, files of 8 days and older.
    The run has two writers at once and sets its old files 2 hours either side of 8 days; `diff` of the copy and the script shows the write, the prune and the `if` of the last line (spec decisions log).
  - Amended 2026-11-30 at Task 22's review: the prune is `-mmin +11520`, 8 days in minutes, as `find` counts days one way for each `COMMAND_MODE` and minutes one way for both (spec decisions log).
  - Built 2026-11-29, approved with the build: the status line's run was red, then green in bash and in zsh; its made-up resets were moved 30 s off a whole minute, as the run failed whenever a second turned between its two scripts; and one scratch run used the real `HOME`, which left a made-up 12% in this session's context feed for under a minute and the limits feed untouched (spec decisions log).

- [x] **Task 14: The `usage` mod judges the feed and draws the limit rows** (M)
  - Description: Make `mods/usage/` and show the header and the `5h` and `Week` rows from the feed, as the spec's Usage readout section says.
    `mod.json` goes in first, with `"place": "none"`, and `layouts/cards.json` gains the spec's one block at no height, checked with `jq` in a scratch file and copied in once.
    The real sidebar shows nothing of it until Task 17.
    Track it: `.gitignore`'s rule for the tracked mods gains `!herdr-app/mods/usage/` beside the two clones.
    In `model.js`, tests first: the judge of readings (the expected shape, the later `resets_at`, then the higher percent, the first `written_at` kept); a limit's row, and its `-` once its reset has passed; the reset texts (the time left, the weekday and 24 hour time, the week's last 24 hours); the bands on the rounded percent; the key the readings are held under, by the feed's path.
    `statusline.fixture.js` is the input kept in Task 12, trimmed to the fields read, and a test reads it as the feed holds it.
    `main.js` reads the feed every 5 s, holds the readings in `localStorage` under that key, redraws every 30 s, and takes the feed's path from its block's `feed` prop, the real one by default.
    It draws the header, and for each limit the data names a row with its label, its drawn bar, its percent and its reset text, the two rows lined up.
    The slice is seen on made-up files: "Stage a readout capture" and "Remove a readout capture" are first run here against the live window, and the scratch block is given its height by hand with `layout.resize`, as the mod does not size itself yet.
  - Acceptance:
    - Unit tests: the judge for a later reset, the same reset with a higher percent, the same reading written again, a wrong shape, a `written_at` after now, and one limit bad beside a good one; a row before and after its reset; each reset text at its edges (59 s, 60 s, 59 min, 60 min, and 24 hours before the week's reset); the bands at 69, 70, 89 and 90, on the rounded percent; the kept input.
    - In a scratch copy, each of these fails a test: the judge's pick turned, the shape check dropped, a reading made younger by a second write, a passed limit read as 0%, a band's edge moved.
    - Live, on a made-up feed: both rows in the quiet band and lined up; a limit from 70 and one from 90 in their colors; a limit past its reset reading `-` with an empty bar and no reset text; the week row inside its last 24 hours reading the time left; an older reading written after a newer one changes nothing shown; a limit the feed does not name has no row; the readings are back after a save of `main.js`.
    - Live: the time left moves within 30 s with the feed untouched, in two shots (spec success criterion 23).
    - "Remove a readout capture" takes the printed line back, and afterwards `cards` is the shown layout and the scratch layout and its folder are gone.
    - `git diff herdr-app/layouts/cards.json` is the one block; `git status --short --untracked-files=all` lists the mod's own files under `mods/usage/` and nothing the app wrote there.
  - Verify: unit test loop, with `mods/usage` from here on; `herdr-app check herdr-app/mods/usage`; a shot of each state; `herdr-app status` with no errors and no `*.error` file.
  - Dependencies: Tasks 12 and 13.
  - Files: `mods/usage/mod.json`, `mods/usage/main.js`, `mods/usage/model.js`, `mods/usage/model.test.js`, `mods/usage/statusline.fixture.js`, `layouts/cards.json`, `../.gitignore`.
  - Changed 2026-11-29 at the owner's ruling (spec decisions log): the rows are one for each limit the feed names, and no longer `5h` and `Week` alone.
    The spec's rules for a further limit go in `model.js`, tests first: the plain key, the order, the six, the labels, the label column and the reset text by the time left.
  - Built 2026-11-29, approved with the build: 86 tests, written first, and each of 34 rules broken one at a time in a scratch copy failed one.

- ~~**Task 15: The totals scan** (M)~~
  Dropped 2026-11-29 at the owner's ruling: the readout shows limits only (spec decisions log).
  It was built and then removed: 55 tests green, and the hand run over the real folder is in the spec's log.
  Nothing of it was committed, and its four files are deleted.
  - ~~Description: Write the Node program that sums the week's tokens by model from the transcripts, as the spec's Totals data section says.~~
    ~~`sum.js`, tests first: assistant lines to the four sums per model, inside the window, a message id counted once, `<synthetic>` and a line that is not JSON or lacks a field passed over.~~
    ~~`scan.js`, tests first against a scratch projects folder: it is given the projects folder, the start of the window and the file of its place; it reads every `*.jsonl` at any depth, only the bytes appended since its last run and up to the last whole line; it keeps its place by temp file and rename, private to the user; and it prints the four sums per model as one line of JSON.~~
    ~~A run that fails exits with a code other than 0 and one line that says why.~~
    ~~What the place holds is settled here, tests first, with an entry in the spec's decisions log.~~
    ~~One sum per model cannot answer a window whose start moves: the last 7 days slide at every run, and the weekly window jumps at its reset.~~
    ~~Proposed: the place keeps each counted message by its id, with its time, its model and its four sums, and drops those older than 8 days, so a run with a later start reads no old byte and is still exact at the window's edge.~~
    ~~The tests' transcripts are made up, and nothing of a real transcript is committed.~~
    ~~The program is then run by hand over the real folder, its place in `$TMPDIR`: a first run, timed; a second, which reads no transcript byte; and a run with a fresh place over the same window, with the same sums.~~
  - ~~Acceptance:~~
    - ~~Unit tests, `sum.test.js`: both edges of the window; a message id repeated in one file and across two; `<synthetic>`; a line that is not JSON; a line with a field missing.~~
    - ~~Unit tests, `scan.test.js`: a first run; a run with nothing new, which reads no transcript byte; appended lines; a half-written last line, counted once it is whole; a new file; a sub-agent's file in a nested folder; a place that is lost, unreadable or of another folder; a later start of the window with nothing appended, which reads no transcript byte and prints the smaller sums; a folder that cannot be read, as a failure with its reason.~~
    - ~~In a scratch copy, each of these fails a test: an edge of the window moved, the one count per message id dropped, `<synthetic>` let in, the place passed over, the half line counted.~~
    - ~~In the tests the scratch projects folder has the same bytes after every run, and the place is readable by its owner alone.~~
    - ~~Over the real folder: the first run ends well inside `exec`'s 30 s, the second reads no transcript byte, and a fresh place gives the same sums.~~
  - ~~Verify: unit test loop; `time node herdr-app/mods/usage/scan.js` with its three arguments, by hand.~~
  - ~~Dependencies: Task 14, which makes the folder with its `mod.json` first.~~
  - ~~Files: `mods/usage/sum.js`, `mods/usage/sum.test.js`, `mods/usage/scan.js`, `mods/usage/scan.test.js`.~~

- ~~**Task 16: The model rows** (S)~~
  Dropped 2026-11-29 at the owner's ruling: the readout shows limits only (spec decisions log).
  It was built and then removed: the rows were seen live on made-up transcripts and on the real data.
  Nothing of it was committed, and the scan's place file `~/.cache/herdr-usage/scan.json` is removed with it.
  - ~~Description: The mod runs the scan and draws the week's tokens by model under the limit rows.~~
    ~~In `model.js`, tests first: the start of the window (the weekly `resets_at` less 7 days; the last 7 days with no weekly reading held, or with its reset passed); a model's number (input, output and cache writes, cache reads left out); the order, by number and then by id; the short name by rule; the compact number; the first three and `+N more`.~~
    ~~`main.js` runs `scan.js` with `node` through `exec` at its start and every 60 s after, one run at a time, with the projects folder from its block's `projects` prop, the real one by default, and the place beside the feed.~~
    ~~A run that fails hides the model rows and `+N more` and nothing else, with no toast; its reason is kept for Task 19's tooltip.~~
    ~~`herdr-app check` starts no scan: the mod asks `checking()` first.~~
  - ~~Acceptance:~~
    - ~~Unit tests: the start of the window in each of the three cases; `claude-fable-5-2` as "Fable 5.2", `opus` and an id with a date after it as they are; `940`, `812k`, `12.4M` and `1.2B`, and the edge of each; two models with the same number, ordered by id; three models with no `+N more`, and five with `+2 more`.~~
    - ~~In a scratch copy, each of these fails a test: cache reads added to a model's number, the order turned, the start of the window moved, the name rule taking any id.~~
    - ~~Live, on made-up transcripts: three models, most tokens first, and `+N more`; the numbers are those counted by hand, a repeated message id once, no `<synthetic>`, a sub-agent's file in; at 160px only a model's name has shrunk.~~
    - ~~Live: with `projects` naming no folder, the model rows are gone, the limit rows stay and no toast shows; back on the folder, the rows return within a minute.~~
    - ~~`herdr-app check herdr-app/mods/usage` writes no place and starts no `node`.~~
  - ~~Verify: unit test loop; `herdr-app check herdr-app/mods/usage`; a shot of each state; `herdr-app status` with no errors.~~
  - ~~Dependencies: Tasks 14 and 15.~~
  - ~~Files: `mods/usage/main.js`, `mods/usage/model.js`, `mods/usage/model.test.js`.~~

- [x] **Task 17: The readout sizes its own block** (S)
  - Description: The mod holds its block to the sum of its rows, and with that the readout shows in the real sidebar.
    In `model.js`, tests first: the rows for each mix of data and the block's height as their sum, the header (30), a row (20) for each limit shown and 8 of room under the last row; the header whenever a row shows, no height with nothing to show; and whether to resize, which is only when the block's size in `layout()` is not that sum.
    The mixes are both limits, one limit, a third limit named by a made-up feed, and nothing.
    `main.js` then runs `layout.resize` on its block, and never under `herdr-app check`.
    From here on the scratch layout needs no resize by hand, and `cards` shows the readout on the real data.
  - Acceptance:
    - Unit tests: the height with both limits (78), with one limit (58), with a third limit named, and 0 with nothing; no resize when the size is the sum already, and none while checking.
    - In a scratch copy, each of these fails a test: the header's height dropped, a height given to nothing, a resize when the size is right.
    - Live, on a made-up feed, a shot of each mix: the block is as tall as its rows, with no gap above the footer and no row cut; with nothing to show, the lists reach the footer as in a shot of `cards` from before the block.
    - Live: the height is right after a save of `main.js`, a save of the scratch layout file and a switch of layouts, and the app is not left writing: the file under `layouts/.state/` stops changing once the height is right.
    - `git diff herdr-app/layouts/cards.json` is still the one block after all of it (spec success criterion 21, but for its restart half).
  - Verify: unit test loop; `herdr-app check herdr-app/mods/usage`; shots, with the block's height measured in each; `herdr-app status` with no errors.
  - Dependencies: Task 14.
  - Files: `mods/usage/main.js`, `mods/usage/model.js`, `mods/usage/model.test.js`.
  - Built 2026-11-29, approved with the build: the block is 0, 58, 78 and 98 high for nothing, one, two and three limits.

- [x] **Task 18: The rail cell** (S)
  - Description: Under 160px the readout is one cell, 34 high: the fullest of the limits shown as a rounded percent in its band color, with no header, label, bar or reset text.
    A limit that reads `-` is passed over; with every limit at `-` the cell reads `-`; with no limit held there is no cell and no height.
    The pick and the rail's height go in `model.js`, tests first.
    The mod reads the sidebar's width from `layout()`, as `spaces-cards` does for its rail.
  - Acceptance:
    - Unit tests: the fullest of the limits shown; one at `-`; every one at `-`; none held; the rail's height.
    - In a scratch copy, picking an emptier limit, or counting a `-` as 0, fails a test.
    - Live, at 76px on a made-up feed: the cell in each band and reading `-`, in line with the numbers of the spaces rail, the block as tall as the cell; back at 268px the full view returns (spec success criterion 22).
  - Verify: unit test loop; `herdr-app check herdr-app/mods/usage`; shots at 76px and back at 268px.
  - Dependencies: Task 17.
  - Files: `mods/usage/main.js`, `mods/usage/model.js`, `mods/usage/model.test.js`.
  - Built 2026-11-29, approved with the build.

- [x] **Task 19: The tooltip** (S)
  - Description: One tooltip covers the whole readout, in the full view and in the rail.
    Its lines go in `model.js`, tests first: one line per limit shown, in the rows' order, and nothing else.
    A limit with a reading: its percent as given, its reset as a local date and time, and the age of its reading; a limit at `-`: that no reading has come since its reset, and when that was.
    The age reads `<1m`, `14m`, `2h 5m`, and from a day on `3d 4h`.
    A line cannot grow past 200 characters or hold a newline, by how it is made: a label comes from a key of at most 32 plain characters, and a test shows it with the longest key.
    The readout takes no click: it sets no handler for one and opens no menu.
  - Acceptance:
    - Unit tests: a line per limit in the rows' order, for each mix; a limit at `-`; the age at each of its edges; the longest key, whose line is one line of at most 200 characters.
    - In a scratch copy, changing the order, or dropping the line of a limit at `-`, fails a test.
    - Live, by `drive.sh hover` on a made-up feed: the tooltip in the full view and in the rail, with a line per limit, one at `-` among them (pointer check 16).
    - Live, by `drive.sh click` and `rclick` on the readout: `herdr-app status` lists no overlay, and the shown space is the same (pointer check 17).
  - Verify: unit test loop; `herdr-app check herdr-app/mods/usage`; shots of both tooltips; `herdr-app status` after each press.
  - Dependencies: Task 18.
  - Files: `mods/usage/main.js`, `mods/usage/model.js`, `mods/usage/model.test.js`.
  - Built 2026-11-29, approved with the build: pointer checks 16 and 17 pass by `drive.sh`, in the full view and in the rail.

- [x] **Task 20: The readout's captures** (S)
  - Description: Capture end to end states 8 to 13 on a made-up feed, each through "Stage a readout capture", with the feed written under the folder that line prints.
    The stage line, cut to the feed alone on 2026-11-29, is tried again here first.
    State 8 at 268px, 480px and 160px, with both limits in the quiet band.
    State 9 with a limit from 70 and a limit from 90.
    State 10 with a limit past its reset, and the week inside its last 24 hours.
    State 11 with one limit named, with nothing to show, and with a third limit named by the made-up feed, its label by rule.
    State 12 with the rail cell in each band, and at `-`.
    State 13 with the tooltip holding a line per limit, one at `-` among them.
    No number is forced by editing code: a state is what the made-up feed holds.
    The readout is then read once against the real data, in `cards`: its percents are those of the feed a session that has just answered wrote, which until 2026-11-30 its status line printed too.
    Afterwards each capture is removed with "Remove a readout capture".
  - Acceptance:
    - A shot of each state, read at full size: no clipped text, no misaligned row, the limit rows lined up, no color off the theme but the two band colors, and the block as tall as its rows (spec success criteria 16, 17, 18 and 22).
    - With a capture shown, the real feed and the readings `cards` holds are as they were: `cksum` of the feed before and after, and the same percents in `cards` once it is shown again.
    - The read against the real data agrees: the percents in `cards` are those of the status line.
    - No capture is left: `ls herdr-app/layouts` and `ls "$TMPDIR"` show none, and `cards` is the shown layout.
  - Verify: the shots, kept in `$TMPDIR` until the commit; `herdr-app status` with no errors; `git status --short` with nothing new.
  - Dependencies: Task 19.
  - Files: none tracked.
  - Built 2026-11-29, approved with the build: states 8 to 13 are captured and the read against the real data agrees; not shown as worded is the real feed's `cksum` before and after a capture, as this session's own status line writes the real feed while it works (spec decisions log).

- [x] **Task 21: The readout's documents** (XS)
  - Description: Make the changes the spec's "Changes to the card sidebar documents" section lists under "With the usage readout", so they land with the readout's ship.
    `docs/card-sidebar/SPEC.md` keeps `Status: done`.
    Its out of scope line "Cost, rate limit or lifetime token totals" gets one line saying the v2 spec takes in the rate limits Claude Code's status line names, and that cost, token totals and lifetime totals stay out; its decisions log gets one dated entry saying so.
    `docs/clone-upkeep/SPEC.md` keeps `Status: done` and names the `usage` block of `layouts/cards.json` as a local addition: no shipped layout has it, and it is carried across each re-clone of the layout.
    Its decisions log gets one dated entry saying so.
    `README.md`'s `herdr-app/` line names the `usage` mod beside the two clones.
    `.gitignore` gained `mods/usage/` in Task 14, and is looked at again here.
  - Acceptance:
    - The four changes are in, and nothing else in the three documents changed (`git diff --stat` and a read of the diff).
    - Git sees each of the mod's own files under `mods/usage/` and still passes over `jsconfig.json` and the type files there.
  - Verify: `git diff herdr-app/docs/card-sidebar/ herdr-app/docs/clone-upkeep/ README.md .gitignore`; `git status --short --untracked-files=all herdr-app/mods/usage`.
  - Dependencies: none; written last so its references match what shipped.
  - Files: `docs/card-sidebar/SPEC.md`, `docs/clone-upkeep/SPEC.md`, `../README.md`.
  - Built 2026-11-29, approved with the build.

### Checkpoint D: Usage readout

- [x] Test, review, ship as above.
  The review's diff takes in `~/.claude/statusline.sh` against its kept copy, as no repo holds it.
  Shipped 2026-11-30: the test step of 2026-11-29, the review step of 2026-11-30 and the ship's three reviews, with the final diff taken before the kept copy went (spec decisions log).
- [x] Pointer checks 16 and 17, run by `drive.sh`, in the full view and in the rail.
  Run 2026-11-29: both pass in both, on a made-up feed with one limit at `-` (spec decisions log).
- [x] Restart check 3, after the owner's go-ahead: the readout's held readings come back, its block is as tall as its rows, and `git diff` on `layouts/cards.json` is still the one block (the restart halves of spec success criteria 19 and 21).
  The go-ahead was given 2026-11-29 at the build's stop; the check runs in the test step.
  Run 2026-11-29, last in the test step: it passes (spec decisions log).
- [x] End to end states 8 to 13, as captured in Task 20 and taken again where a later fix touched one, inspected at full size for clipped text, misaligned rows, a block not as tall as its rows and theme-foreign colors other than the two band colors.
  Run 2026-11-29: no fix came after Task 20, and all six were taken again all the same, in three captures, with none of the four seen (spec decisions log).
- [x] Spec success criteria 15 to 25 checked off with evidence, but for 20, which was dropped with the totals.
  Criteria 9, 11 and 13 are shown as far as the readout goes, and are checked off at Checkpoint C.
  Run 2026-11-29: each is shown; of criterion 24, a live session outside Herdr was not run again, and Task 13's stands beside the scripted run (spec decisions log).
- [x] Captures, their layouts and feeds, the probe and the scratch sessions removed; `cards` is the shown layout; `herdr-app ls`, `hc ls`, `ls herdr-app/layouts herdr-app/mods` and `git status` clean of test leftovers.
  Every capture goes through "Settle a readout capture" first, so `ls herdr-app/layouts/.state` names no capture.
  The captures' stores go too: every `store-<hash>.json` under `herdr-app/data/usage/`, as `store.json` is the one `cards` reads (owner's answer to open question 6).
  Done 2026-11-30 at the ship: the scratch is out of `$TMPDIR`, `cards` is shown, `layouts/.state/` names no capture and `data/usage/` holds `store.json` alone.
  One thing is left and is the owner's to say: the `recent` list of `herdr-app ls` names a closed capture space, kept by the app in `view.json`, and no command drops it (spec decisions log).
- [x] The totals scan is gone: `ls herdr-app/mods/usage` shows no `scan.js`, `sum.js` or test of either, and `~/.cache/herdr-usage/` holds no `scan.json`.
  Seen 2026-11-29 at the test step.
- [x] The owner's answers to open questions 5, 6 and 7 are in the spec's decisions log.
  Seen 2026-11-30 at the ship: each under 2026-11-29.
- [x] The kept copy, `~/.cache/herdr-usage/statusline.sh.before`, is removed once the review has taken its diff, before the commit (owner's answer to open question 5).
  Removed 2026-11-30 at the ship, after the final diff, three hunks, and a last green run of the status line's run in bash and in zsh.
  That run reads the kept copy, so as written it stops at its first check from here on; what it compares against now waits on the owner (spec decisions log).
  Answered 2026-11-30: the line is the model, the agent when one is named, and the effort, and Task 22 writes the run again to hold it to that.
- [x] The owner's answer to the amendment of 2026-11-29, limits only, is in the spec's decisions log, with the rules filled in at the build for a further limit kept or changed.
  Seen 2026-11-30 at the ship: approved 2026-11-29 at the build's stop, the rules kept as built.
- [x] Commit: `feat(herdr-app): add a usage readout to the card sidebar`.
  It carries the amended spec and plan, `mods/usage/`, the one block of `layouts/cards.json`, `.gitignore`, `README.md` and Task 21's documents, each staged by name.
  `.gitignore` also drops `ghostty/` from its retired folders, the owner's change and none of this work; it goes in with the file at the owner's answer of 2026-11-30, and the commit's body names it (spec decisions log).
  `settings.json`'s open change is not this work's and stays out of it.
  `statusline.sh` is in no repo: its edit is live from Task 13 on, and the commit's body says so.

### Checkpoint D's ship findings

- [x] **Task 22: The status line cut to the model, the agent and the effort, and the findings of Checkpoint D's ship** (M)
  - Description: Do the owner's answer to Checkpoint D's ship (spec decisions log, 2026-11-30), tests first.
    `~/.claude/statusline.sh` prints the model, the agent when one is named and the effort, and ends with status 0: the context, the limits, their colors and countdowns and the badge go, and the context feed, its prune and the limits feed stay as they are.
    The first build printed nothing at all; the owner asked for the model and the effort at its stop, and they are back as they were.
    The limits feed's write first drops its own temp files older than a day.
    A copy from before the edit is kept at `~/.cache/herdr-usage/statusline.sh.before`, and the new script is written in a scratch file, run there, and copied over once, whole.
    The status line's run is written again to stand without a kept copy, with what the ship's review found it did not see.
    In `mods/usage`: tests for the weekday and month names, local time at both ends of a day, a judge that leaves what it was handed, the same text for a feed that changes nothing, the six counted after the stale, a key that starts with a digit and a run of underscores.
    The choice of the block's height moves to `model.js` as `blockHeight`, `parseHeld` drops a stored reading written after now, the 30 second timer asks for a redraw only while a reading is held, and a comment says the id `usage` is the one block's.
    One more capture: `100%` and the widest reset text, at 268px, at 160px and in the rail.
    Task 13's Verify line says what the script's prune does: `-mtime +7` at the build, and `-mmin +11520` since the review.
  - Acceptance:
    - The status line's run passes in bash and in zsh against the live script, and each break of a scratch copy the ship's review saw pass stops it.
    - Each break of a scratch copy of `model.js` the ship's review saw pass fails a test, in this Mac's zone and in one where the review saw one more pass.
    - Live: both real feeds are written after the copy, the readout reads them, and a shot shows the line in a session's terminal: the model and the effort, as no agent is named there, and no more.
    - The capture, read at full size, shows no cut or shifted text, and the block as tall as its rows.
    - The capture's layout, folder and store are removed, and `cards` is shown at the width it had.
  - Verify: unit test loop; `herdr-app check` on the three mods; `shellcheck` on `drive.sh` and on `~/.claude/statusline.sh`; the status line's run; the shots, kept in `$TMPDIR` until the commit.
  - Dependencies: Checkpoint D.
  - Files: `mods/usage/main.js`, `mods/usage/model.js`, `mods/usage/model.test.js`, `docs/card-sidebar-v2/SPEC.md`, `docs/card-sidebar-v2/plan.md`, `docs/card-sidebar/SPEC.md`; not tracked: `~/.claude/statusline.sh`, `~/.cache/herdr-usage/statusline.sh.before`.
    Added 2026-11-30 at the ship, with the owner's answer: `mods/agents-context/context.js`, `mods/spaces-cards/context.js` and `mods/agents-context/context.test.js`, for their comments and two test names alone.
  - Built 2026-11-30: each acceptance line holds (spec decisions log).
    Seen on the way: with another app's window in front of Herdr's the app draws no frame, so a capture taken then draws each state by three shots and keeps the last.
    Left as it is: the `recent` list's line of a closed capture space.
    Approved 2026-11-30, with the line of the model and the effort the owner asked for at the stop.
  - Reviewed 2026-11-30: one required finding, four optional and five nits, each fixed, tests first (spec decisions log).
    The script's line is made whole in one `jq` pass: a field counts only as a string that is not empty once its control characters are out, and input that is not one JSON object prints nothing.
    Its prune and its sweep count minutes, `-mmin +11520` and `-mmin +1440`, and the rest of both feeds is as it was.
    The status line's run holds the last `exit 0`, a `rate_limits` that is no object, how far the sweep reaches, the line to its last byte, each rule of the line, the prune's silence where there is no folder, and both ways `find` counts days.
    One test of `model.test.js` is fed a minute later than what is held, so it fails by itself when a tie takes the fed reading.
    The edited script was written in a scratch file, run there, and put over the live one once, whole.
  - The review approved 2026-11-30, with the owner's answer (spec decisions log): the script's context feed is held to one JSON value, as its limits feed is.
    An input of two values, or an empty one, removes the terminal's context feed, as input `jq` cannot read does, and an input of one value writes what it wrote.
    The status line's run holds both inputs, each red on the script as it was, and the three other points put to the owner stay as built.
    The edited script was written in a scratch file, run there, and put over the live one once, whole.
  - The ship's reviews 2026-11-30: nothing critical, high or medium, one required finding of the tests, and each finding fixed, tests first, but for five put to the owner (spec decisions log).
    The script takes the control characters of code points 128 to 159 out of a field too, and its comments say so and name one value the filter cannot take.
    The status line's run holds a twentieth input, the context feed's privacy, write time, tokens and window, and five ids that are no plain name.
    In `mods/usage`, the timer's choice is `moves` in `model.js`, `blockHeight` stands by itself with `fullHeight` and `railHeight` gone, `parseHeld` reads a stored reading's three numbers alone, and one test reads the minutes in a zone that is no whole hour from UTC: 116 tests.
    Seen live on a made-up feed: the time left moved by a minute with no new reading, and nothing held, two rows and the rail's cell each had the block as tall as what they draw.
    The edited script was written in a scratch file, run there, and put over the live one once, whole.
- [x] Test, review, ship as above.
  The review's diff takes in `~/.claude/statusline.sh` against its kept copy, as no repo holds it.
- [x] The kept copy, `~/.cache/herdr-usage/statusline.sh.before`, the only text of the rest of the old line, is removed before the commit unless the owner says to keep it, and the build's scratch, `$TMPDIR/d-blank/`, goes.
  Removed 2026-11-30 at the ship, with the owner's word, and `$TMPDIR/t22-test.HOZnfx/` with them.
- [x] Commit: `fix(herdr-app): close the usage readout's ship review findings`.
  Its body says `statusline.sh` is in no repo, that its line is the model, the agent when one is named, and the effort from here on, and that its edit is live.

### Phase C: Worktree groups

- [x] **Task 5: The chevron folds a repo's worktree spaces** (M)
  - Description: Give a repo card with nested worktree cards a chevron at the left of line 1, `▾ N` expanded and `▸ N` folded, N the nested cards under it in both states, dim text with no pill.
    A click on it toggles the group and neither selects nor drags the card.
    The fold is kept in the mod's `localStorage` by the space's machine (empty for this computer) and the repo's common git folder, default expanded, and kept for a repo with no open space.
    A folded group draws only its parent card; the order of spaces is untouched, and the rail ignores folds.
    The group key and the cards drawn for a set of folds go in `model.js`, tests first.
    Two findings of Checkpoint B's ship are closed here too, as the task works on `main.js`, tests first (spec decisions log, 2026-11-28).
    The cards ask `herdr-app status` whether the menu is gone at most once in a quarter of a second, however many moves they hear; whether to ask goes in `model.js`.
    A space on another machine is not held against this computer's home, so its folder reads `~` only on this computer; that pick goes in `model.js` too.
    One finding of Task 11's review is closed here as well, tests first (spec decisions log, 2026-11-28): whether a card gives the pointer up at a move in the window goes in `model.js`, only while the pointer is still its own and only once the move is outside its box.
    Two test gaps and three comments of Task 11's ship are closed here too, with no change to what `drive.sh` does (spec decisions log, 2026-11-28).
    The texts `type` refuses in the tests gain one with byte 31, and the looks that name another app in front gain one with Herdr's window first in the list.
    In `drive.test.js` the `LOCALES` lines move out from between `NO_POSITION` and its comment; in `drive.sh` a comment says the subshell of `has_control` and of `one_key` keeps `LC_ALL=C` from `osascript`, and one says the two front checks read Herdr's name from two sources that must agree.
  - Acceptance:
    - Unit tests: the group key on this computer and on another machine; the cards drawn with no fold, one fold, a fold of a repo with no open space, and in the rail (every space).
    - Unit tests: no ask of the menu while one is out or within a quarter of a second of the last, and an ask after it.
    - Unit tests: line 2 of a space on another machine, at the path of this computer's home, is its folder's name; on this computer it is `~`.
    - Unit tests: a card gives the pointer up at a move outside its box while the pointer is its own, and not at a move inside it, on each edge, nor once the pointer is another card's.
    - In a scratch copy, changing which cards a fold hides, dropping the wait between asks, giving another machine's space this computer's home, dropping the check that the pointer is still the card's, or moving an edge of the box fails a test.
    - In a scratch copy of `e2e/`, letting bytes 28 to 31 through `type`, or reading the app in front only once a window is found ahead of Herdr's, fails a test.
    - Live, by `drive.sh`: after a `hover` from one card to the next, each way, a shot shows the `+` on the card under the pointer and on no other.
    - Live, by toggling the fold from code paths the click uses: `▾ 2` folds to `▸ 2`; no other card has a chevron; `herdr-app ls` order is the same folded and expanded; the fold is back after a reload of `spaces-cards` (spec success criterion 5, except its restart half).
  - Verify: unit test loop; `herdr-app check herdr-app/mods/spaces-cards`; `shellcheck herdr-app/e2e/drive.sh` with no finding; a capture with two worktree spaces, shots expanded and folded and of the rail while folded.
  - Dependencies: Checkpoint B.
  - Files: `mods/spaces-cards/main.js`, `mods/spaces-cards/model.js`, `mods/spaces-cards/model.test.js`, `e2e/drive.test.js`, `e2e/drive.sh` (comments only).
  - Built 2026-11-30, approved with the build: the fold was toggled by real clicks on the chevron through `drive.sh`, and an ask of the menu for a move heard within the gap is made by the cards' 250 ms timer, kept at the owner's word (spec decisions log).

- [x] **Task 6: A folded parent rolls up its hidden cards** (S)
  - Description: A folded parent card shows the group's most urgent status (blocked, then done, then working, then idle), the working elapsed from the earliest `working_since` among the group's working tabs, the idle age from the latest change in the group, and the highest context % among the group's agents, with the tooltip's context line describing that reading.
    Line 2's git facts and the `+N` chip stay the parent's own, and a child going blocked does not unfold the group.
    The roll-up goes in `model.js`, tests first.
  - Acceptance:
    - Unit tests: each status order pair, elapsed and age across the group, the highest context and its tooltip line, the parent's own git facts and chip kept.
    - In a scratch copy, changing the status order, the elapsed or age pick, or the context pick fails a test.
    - Live: with a folded group whose hidden child is blocked and fuller, the parent shows "Needs you" and the child's context %, and the group stays folded (spec success criterion 6).
  - Verify: unit test loop; `herdr-app check herdr-app/mods/spaces-cards`; a scratch Claude Code agent in a capture worktree space, shots folded with it blocked and done.
  - Dependencies: Task 5.
  - Files: `mods/spaces-cards/main.js`, `mods/spaces-cards/model.js`, `mods/spaces-cards/model.test.js`.
  - Built 2026-11-30, approved with the build: every card's state slot and context reading come through the roll-up, a card that hides nothing speaking for itself; the agent was blocked by a question it put, as auto mode asked nothing for its write (spec decisions log).

- [x] **Task 7: A folded group opens when its space is shown** (S)
  - Description: When the shown space changes to a space in a folded group, by any route, that group unfolds, the fold is saved that way, and the list scrolls to the card.
    The decision compares the shown space with the last one the mod saw, so a group folded while one of its spaces is shown stays folded, its parent card lit in that space's place.
    The reveal decision goes in `model.js`, tests first.
  - Acceptance:
    - Unit tests: a change into a folded group unfolds it; a change elsewhere, no change, and a fold while shown unfold nothing; the lit card is the parent while its group is folded.
    - In a scratch copy, changing the reveal decision fails a test.
    - Live: `space.select --index N` (what `ctrl-N` runs), `space.next` and a toast's action to a folded space each unfold its group and show the card (spec success criterion 7, by command; the agents list click and the real key and toast clicks are pointer check 6).
  - Verify: unit test loop; `herdr-app check herdr-app/mods/spaces-cards`; shots before and after each route.
  - Dependencies: Task 5.
  - Files: `mods/spaces-cards/main.js`, `mods/spaces-cards/model.js`, `mods/spaces-cards/model.test.js`.
  - Built 2026-11-30, approved with the build: the decision waits until the shown space's card has its git, and the first space seen unfolds nothing; the routes run were `space.select --index`, `space.next` and `pane.focus`, the agents list's click, as a toast's action is the app's own and stays pointer check 6 (spec decisions log).

- [x] **Task 8: A folded group drags as one card** (S)
  - Description: A folded parent drags as one card, its spaces following by the existing nesting moves, and a drop just below a folded parent lands after its hidden spaces.
    The drop place goes in `model.js`, tests first, beside `plannedMoves`, which stays the shipped algorithm.
  - Acceptance:
    - Unit tests: the drop index below a folded parent is after its last hidden space; dragging a folded parent plans the moves that keep its spaces under it; no moves when the order is already right.
    - Live, by the moves the drop runs: the group moves whole and `ctrl-N` still counts every space.
  - Verify: unit test loop; `herdr-app check herdr-app/mods/spaces-cards`; `herdr-app ls` before and after.
  - Dependencies: Task 5.
  - Files: `mods/spaces-cards/main.js`, `mods/spaces-cards/model.js`, `mods/spaces-cards/model.test.js`.
  - Built 2026-11-30, approved with the build: the drops were real drags through `drive.sh`, and a drop that reorders the cards now gives up the pointer, kept at the owner's word (spec decisions log).

- [x] **Task 9: The card sidebar documents point here** (XS)
  - Description: Make the first five changes the spec's "Changes to the card sidebar documents" section lists, so they land with the last ship.
    The ones that section lists under "With the usage readout" are Task 21's, and landed with Checkpoint D.
    `docs/card-sidebar/SPEC.md` keeps `Status: done`, gets a line under its status saying its "Space card" section is superseded by this spec, its open question 5 struck through and closed by reference to this spec's check list, and one dated decisions log entry saying so.
    `docs/card-sidebar/plan.md`'s "Hand checks still open" bullet gets one line pointing here.
  - Acceptance:
    - The five changes are in, and nothing else in either file changed since Checkpoint D's ship (`git diff --stat` and a read of the diff).
  - Verify: `git diff herdr-app/docs/card-sidebar/`.
  - Dependencies: none; written last so its references match what shipped.
  - Files: `docs/card-sidebar/SPEC.md`, `docs/card-sidebar/plan.md`.
  - Built 2026-11-30, approved with the build.

### Checkpoint C: Worktree groups, complete

- [x] Test, review, ship as above.
  Shipped 2026-12-01: the test and review steps of 2026-12-01, and the ship's three reviews, whose required finding is closed with two tests of the roll-up (spec decisions log).
- [x] All pointer and key checks but 14, run by `drive.sh`; 15 is expected to fail until Herdr tells a mod the pointer left the window.
  The list is 17 long since the amendment, so 16 and 17 are run again here.
- [x] One look in an open dialog, seen in `herdr-app status` first: `drive.sh type` with U+0085, with U+2028 and with U+2029 in its text, one run each.
  If one confirms or closes the dialog, `type` refuses it, tests first, and what it made is removed (spec decisions log, 2026-11-28).
  The same look, at the owner's answer to Task 11's ship: `type` with U+0080, and with U+F702 (the left arrow) and U+F728 (forward delete) each between two letters, one run each.
  If one acts as a key and not as text, a caret moved or a letter gone as much as a dialog confirmed or closed, `type` refuses its range, U+0080 to U+009F or U+F700 to U+F8FF, tests first.
- [x] Restart checks 1 and 2, after the owner's go-ahead: no space wrongly sent last on a cold start; the folded groups come back.
  Check 3, run at Checkpoint D, is seen again in the same restart: the readout's held readings and its block's height.
- [x] All thirteen end to end states: 1 to 7 captured here and inspected at full size for clipped text, misaligned rows and theme-foreign colors other than the two context band colors.
  States 8 to 13 stand as captured at Checkpoint D, and state 8 at 268px is taken again here, with a group folded, to show Phase C left the readout as it was.
- [x] All 25 spec success criteria checked off with evidence, but for 20, which was dropped with the totals: 15 to 25 from Checkpoint D's record, the rest here.
- [x] Captures, their checkouts, spaces, agents and feed files removed; `herdr-app ls`, `hc ls`, `git worktree list` and `git status` clean of test leftovers.
- [x] Spec status set to done; this plan fully checked.
  Done 2026-12-01 at the ship.
- [x] Commit: `feat(herdr-app): fold worktree spaces into their repo card`.
  It carries Task 9's card sidebar document changes, with the two hand checks v2 does not pass named at the ship, each file staged by name.
  `settings.json`'s open change is not this work's and stays out of it (owner's answer at the test step).

### Checkpoint C's ship findings

- [x] **Task 23: Four findings of Checkpoint C's ship** (M)
  - Description: Close four findings of Checkpoint C's ship, tests first (spec decisions log, 2026-12-01).
    A reveal that unfolds a group gives the pointer up, as a drop does: the cards it brings in move the others under a pointer that rests, and the card that had the `+` keeps it until the next move.
    It is driven first with the cards as they are: `drive.sh hover` on a card below a folded group, `drive.sh key ctrl N` to one of the group's hidden spaces, and a shot.
    The reveal's scroll, older than Phase C, moves the cards the same way when the shown card is out of view; it is driven too, and the owner says at the build's stop whether it is fixed here.
    A fold by the chevron's click is undone when the reveal for a change of the shown space is decided after it, at the next drawing: the tests review saw it in the code, and it fits the one click on the chevron seen and left at Phase C's build.
    It is driven first: `herdr-app do space.select` to a space of an expanded group and, at once, `drive.sh click` on its chevron, several times, with a shot after each; another cause seen is the owner's before anything is changed for it.
    The click then settles the reveal for the shown space before it folds, so a fold by hand never comes before the decision for a change it follows; that order is decided in `model.js`, tests first.
    `type`, `key enter` and `key esc` ask `herdr-app status` themselves before the front check, and send nothing unless it lists an overlay, nor when it fails or does not say; `key` with a modifier asks nothing, as its keys are the `global` bindings.
    The tests stub `herdr-app` on `PATH`, as they stub `cliclick` and `osascript`, and the spec's Commands section and the plan's risk row say what `drive.sh` now asks.
    Five tests close the gaps the reviews found, with no change to what the code does: `dropPlace` with the hidden spaces apart in the real order and in another order than `hidden` gives them, `reveal` of a worktree space with no repo card over it, `drag` ending with `cliclick`'s status when its second release fails, `drag` failing when macOS does not say after the second release, and `key` stopped by a focused window of the Window Server on another level after its window on the cursor's level.
    At the build's stop the owner adds three fixes, each as recommended there (spec decisions log, 2026-12-01).
    The list scrolling under a pointer that rests gives it up too: the cards' 250 ms timer compares the list's offset with the one at the last move a card heard, so a scroll by the wheel counts as well; whether it does is decided in `model.js`, tests first.
    The chevron, the `+N` chip and the `+` take their click from their press and their release, kept in the mod's state as the card's own click is, so a drawing of the mod between the two loses nothing; it is driven first with the click lost after a reveal, as at the build.
    A toast alone counts as no overlay for `type`, `key enter` and `key esc`, tests first.
  - Acceptance:
    - Live, by `drive.sh`: with the pointer at rest on a card below a folded group, `key ctrl N` to a hidden space unfolds the group, a shot shows no `+` at rest, and the first move puts it on the card under the pointer.
    - The race is driven as above, and what was seen is in the spec's decisions log.
    - Unit tests: a fold by hand while a change of the shown space into that group is not yet decided leaves the group folded, its parent lit; a fold by hand of one group while the shown space's change into another folded group is not yet decided still opens that other group; a fold by hand while the shown space's row waits for its git still opens the group when the space lands in it.
    - Unit tests: `type`, `key enter` and `key esc` with a status that lists no overlay, that fails, or that is not JSON exit non-zero and call neither `cliclick` nor `osascript`; with an overlay listed they send as before; `key ctrl 3` asks no status.
    - Live: `type` and `key enter` still fill and confirm an open New worktree dialog; with no overlay and a scratch space's terminal focused, `type` refuses and `hc read` shows that terminal got nothing.
    - In a scratch copy, each of these fails a test: the status check dropped, a failed status read as an overlay, the click settling no reveal, and each of the six changes the reviews saw pass.
    - Unit tests: the card that has the pointer gives it up once the list's offset is not the one at its last move, the list scrolled either way, and not when the offset is back at it or nobody has the pointer.
    - Unit tests: `type`, `key enter` and `key esc` with a status that lists a toast alone send nothing; with a toast and a dialog they send as before.
    - Live, by `drive.sh`: after `key ctrl 1` scrolls the list under a pointer that rests, a shot shows no `+` at rest, and the first move puts it on the card under the pointer; a `hover` with no scroll after it keeps its `+`.
    - Live, by `drive.sh`: a click on a chevron just after a reveal, with no `hover` first, folds the group, where it was lost before; the chip and the `+` still open their dialogs.
    - Live: with a toast alone shown, `type` refuses and the focused scratch terminal gets nothing.
    - In a scratch copy, each of these fails a test: the toast counted, the offsets compared one way only, the offset not compared.
  - Verify: unit test loop; `herdr-app check` on the three mods; `shellcheck herdr-app/e2e/drive.sh` with no finding; the shots, kept in `$TMPDIR` until the commit.
  - Dependencies: Checkpoint C.
  - Files: `mods/spaces-cards/main.js`, `mods/spaces-cards/model.js`, `mods/spaces-cards/model.test.js`, `e2e/drive.sh`, `e2e/drive.test.js`, `docs/card-sidebar-v2/SPEC.md`, `docs/card-sidebar-v2/plan.md`.
  - Built 2026-12-01: each acceptance line holds (spec decisions log).
    The race was not seen in 21 runs; the click lost at Phase C's build fits a drawing of the mod between the press and the release at least as well, and the second of the owner's three closes that.
    A click that jumps onto the `+N` chip can still land beside it, as the `+` that comes in with the pointer moves the chip left, so a run still moves onto a small target with `hover` first.
    Approved 2026-12-01, with the owner's three fixes built tests first and proven at the stop.
- [x] Test, review, ship as above, with pointer checks 5 to 7, 10 and 11 driven again.
  Shipped 2026-12-01: the test and review steps of 2026-12-01, and the ship's three reviews, which found nothing critical, high or required (spec decisions log).
- [x] After the test step's pointer runs, the owner is reminded that the Accessibility grant to Herdr Core can be taken back (security, Checkpoint C's ship).
- [x] Commit: `fix(herdr-app): close the worktree groups' ship review findings`.
  Each file is staged by name; `settings.json`'s open change is the owner's and stays out of it (owner's answer at the review step).

### Task 23's ship findings

- [x] **Task 24: Two findings of Task 23's ship** (S)
  - Description: Close the two points of `drive.sh`'s status check that Task 23's ship found, as recommended there, tests first (spec decisions log, 2026-12-01).
    `type`, `key enter` and `key esc` send only when `herdr-app status` lists an overlay a run drives keys into, by its name, from one list in `drive.sh`.
    An overlay that takes no keys, as a toast or a window, or whose terminal has them, as a peek, is not on it, and neither is a toast mod of another name.
    A name goes on the list only once `herdr-app status` is seen listing it with its overlay open: `worktree` for New worktree and Open worktree, as seen at Task 23's build, the space menu's, and the Rename dialog's.
    The status says which overlays are open only as one JSON object whose list holds names alone: an entry that is not a name is a status that does not say.
    They ask `herdr-app status` again just before the send, after the looks at the app in front and at the windows, and keep the first ask, so a dialog that closes in between gets nothing and neither does the terminal under it.
    `key` with a modifier and the pointer subcommands still ask nothing.
    The spec's Commands section and Testing strategy row, and the plan's architecture line and risk row, say what `drive.sh` now asks.
    At the review, at the owner's answer, the four lines before a send to an overlay go in one function, `to_overlay`, and a listed overlay beside one off the list other than a toast sends nothing, as a peek opened over the Rename dialog took its keys (spec decisions log, 2026-12-01).
  - Acceptance:
    - Unit tests: `type`, `key enter` and `key esc` with a status that lists no overlay, or only ones off the list (a toast, a peek, a window's mod, a toast mod of another name), exit non-zero and call neither `cliclick` nor `osascript`; with a listed one, alone or beside a toast or another listed one, they send as before, and beside one off the list other than a toast they send nothing (amended at the review).
    - Unit tests: a list that holds an entry that is not a name, alone or beside a listed one, sends nothing, as a status that does not say.
    - Unit tests: the call just before the send is the status ask; after a first answer that lists a listed overlay, a second that lists none of the list, fails or does not say sends nothing; `key ctrl 3` and the pointer subcommands ask no status.
    - Live, by `drive.sh`, on a capture: `type` and `key enter` still fill and confirm New worktree, and `key esc` still closes the space menu and the Rename dialog.
    - Live: `herdr-app status` is read with a peek open, and with that peek and no dialog, `type` refuses and `hc read` shows the peeked terminal got nothing.
    - In a scratch copy, each of these fails a test: the list dropped, so any overlay counts again, a name off the list counted, the check that each entry is a name dropped, the second ask dropped, the second ask moved before the looks, and a failed second ask read as an overlay.
    - Live, at the review, by `drive.sh` on a capture: with a peek opened over the Rename dialog, `type` and `key esc` refuse and `hc read` shows the peeked terminal got nothing; `type` and `key enter` still fill and confirm the Rename dialog.
    - In a scratch copy, at the review, each of these fails a test: each change of the order in `to_overlay`, a listed one beside one off the list counted, a toast not let beside one, and a peek let beside one.
  - Verify: unit test loop; `herdr-app check` on the three mods; `shellcheck herdr-app/e2e/drive.sh` with no finding; the shots, kept in `$TMPDIR` until the commit.
  - Dependencies: Task 23.
  - Files: `e2e/drive.sh`, `e2e/drive.test.js`, `docs/card-sidebar-v2/SPEC.md`, `docs/card-sidebar-v2/plan.md`.
  - Built 2026-12-01: each acceptance line holds (spec decisions log).
    Both points were driven first with `drive.sh` as it was, and each sent its text to a terminal; the peek is listed as `layout`, and the space menu and the Rename dialog as `menu` and `prompt`.
    A dialog that closes after the second ask and before the key still has it go to the terminal under it, in the some 0.15 s the send takes.
    Approved 2026-12-01, with the four things put to the owner left as recommended.
    Reviewed 2026-12-01: the required finding and two nits fixed, and the owner's answers there, `to_overlay` and the stop for an overlay beside a listed one, built, the second driven first, and proven, approved the same day (spec decisions log).
- [x] Test, review, ship as above.
  Shipped 2026-12-01: the test and review steps of 2026-12-01, and the ship's three reviews, whose required finding is closed with six rows of the test of a listed overlay beside one off the list (spec decisions log).
- [x] Commit: `fix(herdr-app): close the overlay check's ship review findings`.
  Each file is staged by name; `settings.json`'s open change is the owner's and stays out of it (owner's answer at Task 24's build).

### Task 24's ship findings

- [x] **Task 25: Ten findings of Task 24's ship** (S)
  - Description: Close ten findings of Task 24's ship, as recommended there, with no change of what `drive.sh` does (spec decisions log, 2026-12-01).
    `worktree` is the mod's name, so it lets through Remove worktree too, which the space menu offers for a linked space: there `key enter` closes the space and removes its checkout, with `--force` when it has changes or submodules.
    The comment over `KEYED_OVERLAYS`, the tests' comment over `KEYED` and the spec's paragraph on `drive.sh` say so, and the spec, the plan's architecture line and its risks say a run opens a space menu only on a capture's card.
    The tests' comment says `worktree` was seen listed with New worktree open, and that the name holds Open worktree and Remove worktree as the mod's.
    The spec's paragraph on `drive.sh` and the plan's risk row say that a dialog that closes after the second ask still has the key go to the terminal under it, in the some 0.15 s the send takes, as left at Task 24's build.
    Where `drive.sh`, the tests, the spec's Commands block and the plan let no other overlay but a toast beside a listed one, they say none off the list, as two listed ones send.
    The spec's "Both" names `key` and `type`, and the Commands block's `key enter` says that an open menu takes it too and runs its highlighted item.
    The test of the second ask names its list of the asks for a focused window as no helper is named; `keystroke` and `named_key` each say that they only send and that their caller looks first; the filter is spread over lines, a branch on each; and a boolean entry joins the test of entries that are not names.
  - Acceptance:
    - Unit test: a list that holds `true`, alone or beside a listed name, sends nothing, as a status that does not say.
    - Every other test passes as it did, the filter spread over lines.
    - In a scratch copy, each of these fails a test: a boolean read as a name, the check that each entry is a name dropped, the toast's exception dropped, the keyed branch's `all` made `any`, and the list dropped.
    - `drive.test.js` binds `focusAsks` once, the helper.
    - The comments, the spec and the plan say what the description gives.
    - Live, by `drive.sh`: with no overlay open, `type` refuses, naming the list, and sends nothing; the space menu opened by `rclick` on a capture's card is listed as `["menu"]` and closed by `key esc`.
  - Verify: unit test loop; `herdr-app check` on the three mods; `shellcheck herdr-app/e2e/drive.sh` with no finding.
  - Dependencies: Task 24.
  - Files: `e2e/drive.sh`, `e2e/drive.test.js`, `docs/card-sidebar-v2/SPEC.md`, `docs/card-sidebar-v2/plan.md`.
  - Built 2026-12-01: each acceptance line holds (spec decisions log).
    A boolean read as a name passed the tests as they were and fails the new row; `drive.sh` does as it did, its filter spread over lines.
    Approved 2026-12-01.
- [x] Test, review, ship as above.
  Shipped 2026-12-01: the test and review folded into the ship at the owner's word, and the ship's three reviews, which found nothing critical, high or required (spec decisions log).
- [x] Commit: `fix(herdr-app): close the overlay check's second round of ship review findings`.
  Each file is staged by name; `settings.json`'s open change is the owner's and stays out of it, as at Tasks 23 and 24.

## Parallelization

- Tasks 6, 7 and 8 each need only Task 5 and touch the same three files, so the plan runs them in order.
- The plan runs Phase D in order: each slice is seen in the live window, which shows one scratch layout at a time.
- Each checkpoint's review runs in a fresh reviewer agent.

## Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| `drive.sh` keys land in a terminal, maybe the one this work runs in | High | `type`, `key enter` and `key esc` ask `herdr-app status` themselves, first and again just before the send, and send nothing unless it lists an overlay a run drives keys into, by its name from one list in `drive.sh`, nor while it lists beside it one off the list other than a toast, nor when it fails or does not say, an entry of its list that is not a name among that; a dialog that closes after the second ask still has the key go to the terminal under it, in the some 0.15 s the send takes, as left at Task 24's build; `key` with a modifier only for `global` bindings |
| A key `drive.sh` sends to a listed overlay does what the run did not mean: `key enter` in Remove worktree closes the space and removes its checkout, and in a menu runs its highlighted item | High | A run opens a space menu only on a capture's card (Task 25), so a space or a checkout a stray key closes or removes is the capture's |
| `drive.sh` keys or presses land in another app | High | `drive.sh` sends no key and no press unless Herdr is in front, no press at a point on no display, and no press unless the element at its point is Herdr's |
| `drive.sh` keys land in a panel that holds the keyboard over Herdr, as a launcher's, while Herdr stays the app in front | High | `key` and `type` send nothing while an app with a window in front of Herdr's has a focused window, or does not say (Task 10); a panel on the menu bar's two levels, a Window Server window on the cursor's level, or a panel of an app that reports no focused window is not seen |
| The Accessibility grant lets anything in a Herdr terminal drive the whole Mac | Med | The owner is told before granting (Task 2) and can revoke it after Checkpoint C |
| A pointer run leaves the window changed or the owner's work hidden | Med | Shown space, sidebar width and front app put back after every run, checked with `herdr-app status` and a shot |
| Flex cannot shrink the branch fully before the directory | Med | `flex_shrink` and `text_ellipsis_middle` exist in `gpui-kit.d.ts`; else line 2 measures itself with `on_size_change` and gives the branch its width (Task 4) |
| Coordinates off: window points vs shot pixels (2x) or a second display | Low | The offset sum is unit tested; every run's first click is checked against a shot |
| Captures leave spaces, worktrees or agents behind | Med | Every space closed by its printed id; `herdr-app ls`, `hc ls` and `git worktree list` as proof at every checkpoint |
| One of the four things of assumption 8 does not hold | High | Task 12 shows each before anything is built on it, with scratch things only; one that fails stops the build for the owner |
| The edit of `statusline.sh` breaks the status line of every Claude Code session | High | A copy kept first; the write and the prune in subshells that print nothing; the status line's run holds the printed line to the copy's for three inputs; the script copied in once, whole; the copy put back is the way out |
| A capture reaches the real feed or the readings held from it | High | Every capture reads through its block's `feed` prop, from a folder "Stage a readout capture" makes in `$TMPDIR`; Task 20 shows the real ones as they were |
| ~~Something of a transcript lands in the repo, a log or a shot~~ | ~~High~~ | ~~The tests' transcripts are made up; the kept input holds the fields read and nothing else; the scan prints sums alone; Task 12's log is private and goes~~ Dropped 2026-11-29 with the totals: nothing in this work reads a transcript, and the kept input still holds the fields read and nothing else |
| A mod folder seen before its `mod.json` is docked into the shown layout, or a bad save of `cards.json` leaves the sidebar on its last good version | Med | `mod.json` first, with `"place": "none"`; the block checked with `jq` in a scratch file and copied in once; `git diff` on `layouts/cards.json` and no `layout.error` after |
| The mod and the app chase each other over the block's height, or the height never settles on a size the app rounds | Med | Whether to resize is pure and tested, and only when `layout()` differs; Task 17 sees the file under `layouts/.state/` stop changing |
| ~~The scan's place cannot answer a window whose start moves, so the files are read whole at every run~~ | ~~Med~~ | ~~Task 15 settles what the place holds, tests first, with a run at a later start that reads no transcript byte; a slow or failed scan hides the model rows alone~~ Dropped 2026-11-29 with the totals scan |
| ~~`node` under the app's `exec` is not the shell's Node 26, or goes missing with a change of `mise`~~ | ~~Med~~ | ~~Task 12 shows the version from a mod; after that a missing `node` is a failed scan, named in the tooltip, and the limits stay~~ Dropped 2026-11-29 with the totals scan: the mod runs no `node` |
| The scratch sessions of Tasks 12 and 13 spend some of the limits they measure | Low | Three short messages each |
| The readout's rows take height from the two lists, which hold 90px each | Low | State 8's shots show both lists at the window's usual height; the owner says at Checkpoint D whether a shorter window needs more |

## Open questions

1. ~~The spec's open question 1 (the tabs block's rail height).~~
   Dropped 2026-11-25 with the tabs.
2. ~~The spec's open question 2 (who gets the Accessibility grant): answered by Task 2.~~
   Answered 2026-11-25: Herdr Core (spec decisions log).
3. The first round's open item: in the narrow rail the blocked and done dot overlaps the space's number.
   The spec keeps the spaces rail unchanged, and fixing it would be a clone change.
   Task 5's rail shot shows it; the owner decides at Checkpoint C whether it is fixed here.
   Answered 2026-11-30 at Phase C's build stop: it is fixed here, before Checkpoint C's test step (spec decisions log).
   Fixed and approved the same day: the dots of 3 and 11 stand clear of their numbers in a shot of the rail.
4. ~~`shellcheck` is not installed: whether to install it to lint `drive.sh` is the owner's call at Task 2.~~
   Answered 2026-11-24 at plan approval: install it; Task 1 does, and every checkpoint from A on runs it on `drive.sh`.
5. The kept copy of `statusline.sh` is planned at `~/.cache/herdr-usage/statusline.sh.before`, beside the feed.
   The spec names no place for it, and any other file under `~/.claude` is the owner's to allow.
   The owner says at Checkpoint D whether it stays or goes.
   Answered in part 2026-11-29 at the plan's approval: the place stands, and whether the copy goes is still asked at Checkpoint D.
   Answered 2026-11-29 at the build's stop: it goes once it is not needed, and it is needed until the review has taken its diff, so Checkpoint D removes it before the commit (spec decisions log).
   Removed 2026-11-30 at Checkpoint D's ship, after the final diff.
   Kept again 2026-11-30 for Task 22's edit, in the same place: it holds the only text of the rest of the line the status line printed, and Task 22's ship asks the owner before it goes.
   Removed 2026-11-30 at Task 22's ship, with the owner's word.
6. A scratch layout may leave a file of its clicks under `layouts/.state/` once its own file is removed, and the mod may leave the readings of a scratch feed in the app's own storage; Task 12 sees whether they do.
   The spec's Never line keeps `layouts/.state/` unedited, so "Remove a readout capture" leaves both.
   The owner says, with Task 12's record, whether that one file may be removed by its name.
   Answered 2026-11-29 at the build's stop: what is not used is removed (spec decisions log).
   No file under `layouts/.state/` is removed by its name: "Settle a readout capture" has the app drop it.
   The stores of the build's captures and of the probe were removed that day, and Checkpoint D removes those of later captures.
   Seen 2026-11-30 at Checkpoint D's ship: no later capture left a store, and `data/usage/` holds `store.json` alone.
7. `statusline.sh` ends with status 1 when the caveman badge is empty, seen 2026-11-29 while the status line's run was tried: its last line is a test that fails.
   The line still prints, and the run does not lean on the status.
   Putting it right is a change beyond the one write and the one prune, so it is the owner's to allow; asked again at Task 13.
   Answered 2026-11-29 at Task 13: put right in the same copy (spec decisions log).
