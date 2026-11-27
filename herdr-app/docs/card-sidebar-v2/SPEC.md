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
herdr-app/e2e/drive.sh key ctrl 3
herdr-app/e2e/drive.sh type test/v2-check
herdr-app/e2e/drive.sh away               # another app to the front
```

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
| Unit | `drive.sh` turns window points into screen points and calls `cliclick` and `osascript` as written; refuses a missing or non-numeric argument | `node --test`, `e2e/drive.test.js` with stubs on `PATH` |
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

## Open questions

1. ~~**The tabs row's height in the rail.**~~
   Dropped 2026-11-25 with the tabs (decisions log).
2. ~~**Who gets the Accessibility grant.**~~
   Answered 2026-11-25: Herdr Core (decisions log).
3. ~~**Pointer check 13 under AeroSpace.**~~
   Answered 2026-11-25 at Checkpoint A's test step: Herdr is brought back with `front` before the move (decisions log).
