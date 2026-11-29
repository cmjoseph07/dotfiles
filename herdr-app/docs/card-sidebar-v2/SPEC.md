# Spec: Herdr card sidebar v2

Status: approved 2026-11-24; amended 2026-11-25 to drop the tabs, amendment approved the same day.
Source: grill session of 2026-11-24, decisions Q5 to Q22, and the four answers of the spec session the same day (decisions log).
Builds on: [card sidebar spec](../card-sidebar/SPEC.md), status done, and the [clone upkeep spec](../clone-upkeep/SPEC.md), status done.
Supersedes the card sidebar spec's "Space card" section; that spec stays done.
Plan and task list: [plan.md](plan.md), approved 2026-11-24 and amended with this spec.

## Objective

The `cards` sidebar works, but it is cramped.
Each space card is three lines and about 62px, more with a two-line title, so few spaces fit.
A repo with several worktree spaces takes the whole list.
The pointer and key checks of the first round were never run, because nothing could drive a pointer.

Build the second round for the same single user on the same Mac:

- Every space card is exactly two lines, about 44px, whatever it holds.
- A repo card with open worktree spaces can fold them away, and a folded card still says when one of them needs the user.
- Pointer and key checks run by script, not by hand.

### User stories

1. As the user, I see more spaces at once, each on two lines that never grow.
2. As the user, I read what a space is doing on line 1 and where it is (repo, branch, git state, context) on line 2.
3. As the user, I fold a repo's worktree spaces into its card and still see when one is blocked or close to full context.
4. As the user, when I go to a folded space by `ctrl-N`, the agents list or a toast, its group opens so I see where I am.
5. As the user, the sidebar remembers my folded groups across restarts.

### Out of scope

- Tabs over the two lists, or any other change to how they share the sidebar: the spaces list stays above the agents list at 3 / 2 (decisions log, 2026-11-25).
- Any change to the agents list or to the `cards` layout file.
- Any new key binding or palette entry, including for the fold.
- Folding in the narrow rail: the rail lists every space as it does today.
- Folding machine groups.
- Unopened checkouts as rows (the `+N` chip stays the way to them).
- Taking a newer Herdr release into the clones; that is the clone upkeep procedure.
- Pointer checks on a remote machine.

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

## Tech stack

- Herdr mods: JavaScript on gpui-kit, API in `herdr-app/herdr.d.ts` and `herdr-app/gpui-kit.d.ts`.
- Unit tests: `node --test` (Node 26, built in, no dependencies).
- Pointer and keys: `cliclick` (Homebrew) and `osascript` (System Events), wrapped by one tracked shell script.
- Shell lint: `shellcheck` (Homebrew), on that script.

## Commands

All paths are relative to `~/.config`.
The blocks are bash and zsh syntax, as in the clone upkeep spec; fish does not run them.
No comment in a block holds a `'`.

```sh
# Unit tests: one run per folder. A folder with 0 tests fails, and every skip is printed.
(for dir in mods/spaces-cards mods/agents-context upstream e2e; do
  out=$(node --test --test-reporter=tap "herdr-app/$dir/") && ! grep -qx '# tests 0' <<<"$out" \
    || { echo "$out"; echo "FAIL $dir"; exit 1; }
  echo "$dir: $(grep -x '# pass [0-9]*' <<<"$out")"
  grep '# SKIP' <<<"$out" || true
done)

# Load check, after every edit
for m in spaces-cards agents-context; do herdr-app check "herdr-app/mods/$m" || break; done

# Lint of the driver, after every edit of it (must print nothing)
shellcheck herdr-app/e2e/drive.sh

# Errors from files and mods (must list none)
herdr-app status
find herdr-app -name '*.error'

# See the window
herdr-app do layout.switch '{"name":"cards"}'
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
herdr-app/e2e/drive.sh key enter          # return, no key held: only to an open dialog, seen in herdr-app status first
herdr-app/e2e/drive.sh key esc            # escape, no key held: only to an open dialog or menu, seen there first
herdr-app/e2e/drive.sh type test/v2-check # a text with no control character: a return, a newline, a tab or an escape in it gets the usage line
herdr-app/e2e/drive.sh away               # another app to the front
```

`key` and `type` also send nothing while an app with a window in front of Herdr's has a focused window, or does not say: a launcher's panel takes the keys with Herdr still the app in front (decisions log, 2026-11-27).
A run that meets that stop looks again, and sends the key again once the window is gone.
The look that lists those windows names the app in front too, and `key` and `type` send nothing unless it names Herdr: the check at the start of a run is a moment older (decisions log, 2026-11-28).
`type` sends no text that holds a control character, a return, a newline, a tab or an escape among them: it prints the usage line and sends nothing.
A keystroke presses such a character as its key, so a return inside a text would confirm the dialog; `key enter` and `key esc` press the two a run has a use for (decisions log, 2026-11-28).
`key` with a modifier takes one printable ASCII character and gives the usage line for any other, a control character among them.
Both read the text by its bytes, whatever locale the caller has, so a run refuses what the tests see refused: a control character is a byte from 1 to 31, or 127 (decisions log, 2026-11-28, Task 11 review).
`click`, `rclick` and `drag` send no press unless the element at each of their points is Herdr's, by the accessibility hit test: a window of another app over the point takes the press with Herdr still the app in front (decisions log, 2026-11-28).

Scratch repos and spaces for captures are staged and removed with the "Stage a capture" and "Remove a capture" lines of the [clone upkeep spec](../clone-upkeep/SPEC.md#commands).

## Project structure

```
herdr-app/
  docs/card-sidebar-v2/SPEC.md     this file
  docs/card-sidebar-v2/plan.md     plan and task list
  mods/spaces-cards/
    main.js                        two-line card, chevron, fold, roll-up, reveal
    model.js                       line 2 by kind, tooltip, group keys, hidden rows, roll-up, reveal decision
    model.test.js
  mods/agents-context/             unchanged
  e2e/
    drive.sh                       pointer and key driver over cliclick and osascript
    drive.test.js                  node --test; drive.sh against stub cliclick and osascript on PATH
```

The repo's `.gitignore` adds `e2e/` with only `drive.sh` and `drive.test.js`.
`README.md`'s `herdr-app/` line names `e2e/` among what is tracked and links this spec.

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
- Folding moves nothing: the real space order is unchanged, `ctrl-N` still counts every space, and the visible cards may skip numbers.
- A folded parent drags as one card and its spaces follow it by the existing nesting moves.
  A drop just below a folded parent lands after its hidden spaces.
- The narrow rail is not folded.

### Unchanged

The `cards` layout: the brand, the spaces list above the agents list at 3 / 2, the footer.
The agents list: rows, click, right-click menu, drag reorder, machine group headers, context readout.
The narrow rail (sidebar under 160px): each space's number, which is its `ctrl-N`, with its status glyph, every space listed whatever is folded; and the agents rail.
The brand header and footer.
The context feed and `~/.claude/statusline.sh`.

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
| Unit | Line 2 by kind of card; the title chain kept when it repeats line 2; tooltip lines and their order; the group key; the cards drawn for a set of folds; the roll-up (status, elapsed, age, context); the reveal decision (which group unfolds when the shown space changes, and none when it does not) | `node --test`, `spaces-cards/model.test.js` |
| Unit | `drive.sh` turns window points into screen points and calls `cliclick` and `osascript` as written; refuses a missing or non-numeric argument, a text with a control character, and a key that is no printable ASCII character | `node --test`, `e2e/drive.test.js` with stubs on `PATH` |
| Unit | The scripts `drive.sh` hands to `osascript` for the hit test and for the look at the windows give what `drive.sh` reads | `node --test`, `e2e/drive.test.js`: each script is run in Node against a made-up Mac |
| Mutation | The roll-up, the drawn cards for a set of folds and the reveal decision fail a test when changed | in a scratch copy: change one rule at a time and run |
| Load | Each of the two mods loads and renders once | `herdr-app check` after every edit |
| Pointer and keys | The check list below | `drive.sh`, then `herdr-app ls`, `herdr-app status` and a shot |
| End to end | The real window | `herdr-app shot`, inspected at full size for spacing, alignment, clipping and theme-foreign colors |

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

Restart checks (ask first, as each restarts the app):

1. Cold start: no space is wrongly sent last.
2. The folded groups come back after a restart.

End to end states captured and reviewed:

1. Cards at 268px, at 480px, and at a width where a branch has shrunk to its glyph and the directory has started to shrink.
2. A long title with its end ellipsis over a 40+ character branch with its middle ellipsis.
3. Each status in the state slot.
4. A repo with two nested worktree spaces, expanded (`▾ 2`) and folded (`▸ 2`), folded with a blocked child rolled up as "Needs you" and a child's higher context %.
5. A space outside a repo (folder only on line 2) and a nested card (branch only).
6. Context readout bands on cards.
7. The rail: the numbered spaces rail listing every space with a group folded, and the agents rail.

In every shot all cards have the same height.
A real worktree is made through the `+` for these checks and removed afterwards; scratch repos, spaces, agents and feed files go too.

## Boundaries

Always:

- Run the unit tests and `herdr-app check` for the two mods after every edit, and confirm no `*.error` file exists.
- Work only in `herdr-app/mods/spaces-cards/`, `herdr-app/e2e/`, `herdr-app/docs/`, and the `herdr-app` entries of the repo's `.gitignore` and `README.md`.
  `mods/agents-context/` changes only if a check shows it must, and then as a clone change under the upkeep rules.
- Prove each slice in the live window with a shot, and each pointer behavior with `drive.sh`.
- Put the shown space, sidebar width and front app back after a pointer run.
- Fix lint, test failures and visual defects seen along the way, even when not caused by this work.
- Remove scratch repos, spaces, agents, checkouts and feed files after the checks.

Ask first:

- Installing anything, `cliclick` included (expected at the first test checkpoint).
- Restarting the app.
- Any change to `keys.json` or `settings.json`.
- Cloning another shipped mod.
- Pushing, or removing any worktree or branch not made by the checks.

Never:

- Edit `layouts/cards.json`, shipped mods, shipped layouts, `AGENTS.md`, the `.d.ts` files, `layouts/.state/`, or a snapshot under `upstream/`.
- Add a key binding, a palette entry, or a command the user has to remember.
- Force a pointer state by editing code to get a check through.
- Make a model or network call from a mod.
- Commit app-written state.

## Success criteria

1. Every card is two lines and the same height in every shot, at 268px, at 480px and at the shrink width.
2. The title ends in an ellipsis, the branch keeps both ends, the branch shrinks before the directory, and no chip, state slot, dirty mark, ahead/behind or context % is ever cut.
3. No card draws an avatar letter or an agent icon; the tooltip shows its five kinds of line in order.
4. Line 2 reads repo + branch on a repo card, branch only on a nested card, folder only outside a repo.
5. A repo card with open worktree spaces shows `▾ N`; clicking folds it to `▸ N`; no other card has a chevron; the fold survives a reload and a restart.
6. A folded parent shows "Needs you" and the highest context % when a hidden child is blocked and fuller, and the group stays folded.
7. `ctrl-N`, an agents list click and a toast click to a folded space each unfold its group.
8. Under 160px the spaces rail still numbers every space with a group folded, and the agents rail is as it was.
9. `layouts/cards.json` is unchanged (`git diff` on it is empty), and the sidebar shows the spaces list above the agents list as before.
10. The pointer and key checks and both restart checks pass, run by `drive.sh`, but for check 14, which cannot be driven, and check 15, an app limit (decisions log, 2026-11-25).
11. The unit test run passes for all four folders, the two mods pass `herdr-app check`, `shellcheck` has no finding on `drive.sh`, `herdr-app status` reports no errors, no `*.error` file exists.
12. All seven end to end states are captured and show no clipped text, misaligned rows or theme-foreign colors other than the two context band colors.
13. The card sidebar documents carry the changes below.
14. Commits on `main`, not pushed.

## Changes to the card sidebar documents

- `docs/card-sidebar/SPEC.md` keeps `Status: done`.
- A line under its status says its "Space card" section is superseded by this spec.
- Its open question 5 (hand checks) is struck through and closed by reference to this spec's check list.
- Its decisions log gets one dated entry saying so.
- `docs/card-sidebar/plan.md`'s "Hand checks still open" bullet gets one line pointing here.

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

## Open questions

1. ~~**The tabs row's height in the rail.**~~
   Dropped 2026-11-25 with the tabs (decisions log).
2. ~~**Who gets the Accessibility grant.**~~
   Answered 2026-11-25: Herdr Core (decisions log).
3. ~~**Pointer check 13 under AeroSpace.**~~
   Answered 2026-11-25 at Checkpoint A's test step: Herdr is brought back with `front` before the move (decisions log).
