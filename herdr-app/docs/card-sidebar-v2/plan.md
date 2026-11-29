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
Task list target: this file (the project keeps spec, plan and tasks together under `herdr-app/docs/card-sidebar-v2/`, not in `tasks/`).

## Overview

Make every space card two lines and fold worktree spaces into their repo card.
A tracked pointer and key driver, `e2e/drive.sh`, runs the checks the first round left to hand.
Three phases: the driver first, as it decides whether any pointer check can run, then two-line cards, then worktree groups.
Each ends in a checkpoint that runs test, review and one ship commit on `main`, not pushed.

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
  Otherwise the keys would reach the focused terminal, which may be the one this work runs in.

## Dependency graph

```
T1 drive.sh and its tests ──> T2 owner: cliclick, Accessibility

                     ── Checkpoint A: driver ──

T3 two-line card content ──> T4 one height, shrink order
T10 drive.sh enter and esc, the ship's findings

                     ── Checkpoint B: two-line cards ──

T11 four findings of Checkpoint B's ship

T5 chevron and fold ──> T6 roll-up
                   ├──> T7 unfold on select
                   └──> T8 a folded group drags as one
T9 card sidebar documents

                     ── Checkpoint C: worktree groups, complete ──
```

Highest risk first: T1 and T2 decide whether any pointer check can run.

## What every checkpoint runs

1. **Test:** the unit test loop from the spec's Commands section, `herdr-app check` on the two mods, `herdr-app status` with no errors, no `*.error` file, `herdr-app shot` reviewed at full size.
   From Checkpoint A on, `shellcheck herdr-app/e2e/drive.sh` with no finding.
   Then the pointer and key checks the checkpoint lists, by `drive.sh`, with the coordinates checked against a shot before the first click.
   Afterwards the shown space, the sidebar width and the front app are put back, and `herdr-app ls`, `hc ls` and `git worktree list` show no capture left.
   A check that cannot be driven is reported as not run, never forced by editing code.
   Restart checks run only at Checkpoint C, after the owner's go-ahead, as each restarts the app.
2. **Review:** five-axis review of the checkpoint's diff by a fresh `agent-skills:code-reviewer`, findings fixed or answered, then a simplification pass.
3. **Ship:** one commit on `main` with the message listed at the checkpoint, no push, no co-author line.
   The commit carries its own ticks and the status line of this file.
4. **Report:** what was done and proven, then stop and ask for approval.
   Build, test, review and ship are each their own step with their own stop.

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
- [ ] After that ship and before Phase C, at the owner's ask of 2026-11-28: grill a usage readout above Settings in the sidebar, with the 5 hour and weekly limits and the totals by model.
  It is work of its own, with its own spec, and no task of this plan: the first spec leaves rate limits and token totals out of scope, and this one leaves the agents list and the `cards` layout file as they are.
  The grill's first question is whether the input of `~/.claude/statusline.sh` carries those numbers.

### Phase C: Worktree groups

- [ ] **Task 5: The chevron folds a repo's worktree spaces** (M)
  - Description: Give a repo card with nested worktree cards a chevron at the left of line 1, `▾ N` expanded and `▸ N` folded, N the nested cards under it in both states, dim text with no pill.
    A click on it toggles the group and neither selects nor drags the card.
    The fold is kept in the mod's `localStorage` by the space's machine (empty for this computer) and the repo's common git folder, default expanded, and kept for a repo with no open space.
    A folded group draws only its parent card; the order of spaces is untouched, and the rail ignores folds.
    The group key and the cards drawn for a set of folds go in `model.js`, tests first.
    Two findings of Checkpoint B's ship are closed here too, as the task works on `main.js`, tests first (spec decisions log, 2026-11-28).
    The cards ask `herdr-app status` whether the menu is gone at most once in a quarter of a second, however many moves they hear; whether to ask goes in `model.js`.
    A space on another machine is not held against this computer's home, so its folder reads `~` only on this computer; that pick goes in `model.js` too.
    One finding of Task 11's review is closed here as well, tests first (spec decisions log, 2026-11-28): whether a card gives the pointer up at a move in the window goes in `model.js`, only while the pointer is still its own and only once the move is outside its box.
  - Acceptance:
    - Unit tests: the group key on this computer and on another machine; the cards drawn with no fold, one fold, a fold of a repo with no open space, and in the rail (every space).
    - Unit tests: no ask of the menu while one is out or within a quarter of a second of the last, and an ask after it.
    - Unit tests: line 2 of a space on another machine, at the path of this computer's home, is its folder's name; on this computer it is `~`.
    - Unit tests: a card gives the pointer up at a move outside its box while the pointer is its own, and not at a move inside it, on each edge, nor once the pointer is another card's.
    - In a scratch copy, changing which cards a fold hides, dropping the wait between asks, giving another machine's space this computer's home, dropping the check that the pointer is still the card's, or moving an edge of the box fails a test.
    - Live, by `drive.sh`: after a `hover` from one card to the next, each way, a shot shows the `+` on the card under the pointer and on no other.
    - Live, by toggling the fold from code paths the click uses: `▾ 2` folds to `▸ 2`; no other card has a chevron; `herdr-app ls` order is the same folded and expanded; the fold is back after a reload of `spaces-cards` (spec success criterion 5, except its restart half).
  - Verify: unit test loop; `herdr-app check herdr-app/mods/spaces-cards`; a capture with two worktree spaces, shots expanded and folded and of the rail while folded.
  - Dependencies: Checkpoint B.
  - Files: `mods/spaces-cards/main.js`, `mods/spaces-cards/model.js`, `mods/spaces-cards/model.test.js`.

- [ ] **Task 6: A folded parent rolls up its hidden cards** (S)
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

- [ ] **Task 7: A folded group opens when its space is shown** (S)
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

- [ ] **Task 8: A folded group drags as one card** (S)
  - Description: A folded parent drags as one card, its spaces following by the existing nesting moves, and a drop just below a folded parent lands after its hidden spaces.
    The drop place goes in `model.js`, tests first, beside `plannedMoves`, which stays the shipped algorithm.
  - Acceptance:
    - Unit tests: the drop index below a folded parent is after its last hidden space; dragging a folded parent plans the moves that keep its spaces under it; no moves when the order is already right.
    - Live, by the moves the drop runs: the group moves whole and `ctrl-N` still counts every space.
  - Verify: unit test loop; `herdr-app check herdr-app/mods/spaces-cards`; `herdr-app ls` before and after.
  - Dependencies: Task 5.
  - Files: `mods/spaces-cards/main.js`, `mods/spaces-cards/model.js`, `mods/spaces-cards/model.test.js`.

- [ ] **Task 9: The card sidebar documents point here** (XS)
  - Description: Make the changes the spec's "Changes to the card sidebar documents" section lists, so they land with the last ship.
    `docs/card-sidebar/SPEC.md` keeps `Status: done`, gets a line under its status saying its "Space card" section is superseded by this spec, its open question 5 struck through and closed by reference to this spec's check list, and one dated decisions log entry saying so.
    `docs/card-sidebar/plan.md`'s "Hand checks still open" bullet gets one line pointing here.
  - Acceptance:
    - The five changes are in, and nothing else in either file changed (`git diff --stat` and a read of the diff).
  - Verify: `git diff herdr-app/docs/card-sidebar/`.
  - Dependencies: none; written last so its references match what shipped.
  - Files: `docs/card-sidebar/SPEC.md`, `docs/card-sidebar/plan.md`.

### Checkpoint C: Worktree groups, complete

- [ ] Test, review, ship as above.
- [ ] All pointer and key checks but 14, run by `drive.sh`; 15 is expected to fail until Herdr tells a mod the pointer left the window.
- [ ] One look in an open dialog, seen in `herdr-app status` first: `drive.sh type` with U+0085, with U+2028 and with U+2029 in its text, one run each.
  If one confirms or closes the dialog, `type` refuses it, tests first, and what it made is removed (spec decisions log, 2026-11-28).
- [ ] Both restart checks, after the owner's go-ahead: no space wrongly sent last on a cold start; the folded groups come back.
- [ ] All seven end to end states captured and inspected at full size for clipped text, misaligned rows and theme-foreign colors other than the two context band colors.
- [ ] All 14 spec success criteria checked off with evidence.
- [ ] Captures, their checkouts, spaces, agents and feed files removed; `herdr-app ls`, `hc ls`, `git worktree list` and `git status` clean of test leftovers.
- [ ] Spec status set to done; this plan fully checked.
- [ ] Commit: `feat(herdr-app): fold worktree spaces into their repo card`.
  It carries Task 9's card sidebar document changes.

## Parallelization

- Tasks 6, 7 and 8 each need only Task 5 and touch the same three files, so the plan runs them in order.
- Each checkpoint's review runs in a fresh reviewer agent.

## Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| `drive.sh` keys land in a terminal, maybe the one this work runs in | High | `type` only after `herdr-app status` shows the dialog; `key` only for `global` bindings |
| `drive.sh` keys or presses land in another app | High | `drive.sh` sends no key and no press unless Herdr is in front, no press at a point on no display, and no press unless the element at its point is Herdr's |
| `drive.sh` keys land in a panel that holds the keyboard over Herdr, as a launcher's, while Herdr stays the app in front | High | `key` and `type` send nothing while an app with a window in front of Herdr's has a focused window, or does not say (Task 10); a panel on the menu bar's two levels, or of an app that reports no focused window, is not seen |
| The Accessibility grant lets anything in a Herdr terminal drive the whole Mac | Med | The owner is told before granting (Task 2) and can revoke it after Checkpoint C |
| A pointer run leaves the window changed or the owner's work hidden | Med | Shown space, sidebar width and front app put back after every run, checked with `herdr-app status` and a shot |
| Flex cannot shrink the branch fully before the directory | Med | `flex_shrink` and `text_ellipsis_middle` exist in `gpui-kit.d.ts`; else line 2 measures itself with `on_size_change` and gives the branch its width (Task 4) |
| Coordinates off: window points vs shot pixels (2x) or a second display | Low | The offset sum is unit tested; every run's first click is checked against a shot |
| Captures leave spaces, worktrees or agents behind | Med | Every space closed by its printed id; `herdr-app ls`, `hc ls` and `git worktree list` as proof at every checkpoint |

## Open questions

1. ~~The spec's open question 1 (the tabs block's rail height).~~
   Dropped 2026-11-25 with the tabs.
2. ~~The spec's open question 2 (who gets the Accessibility grant): answered by Task 2.~~
   Answered 2026-11-25: Herdr Core (spec decisions log).
3. The first round's open item: in the narrow rail the blocked and done dot overlaps the space's number.
   The spec keeps the spaces rail unchanged, and fixing it would be a clone change.
   Task 5's rail shot shows it; the owner decides at Checkpoint C whether it is fixed here.
4. ~~`shellcheck` is not installed: whether to install it to lint `drive.sh` is the owner's call at Task 2.~~
   Answered 2026-11-24 at plan approval: install it; Task 1 does, and every checkpoint from A on runs it on `drive.sh`.
