# Spec: Herdr card sidebar

Status: done 2026-11-24 (approved 2026-11-22).
Its "Space card" section is superseded by the [card sidebar v2 spec](../ranch/SPEC.md#space-card-spaces-cards).
Plan and task list: [plan.md](plan.md).
Source: grill session of 2026-11-22, decisions Q1 to Q21.

## Objective

The shipped Herdr sidebar shows each space as one 30px row holding only a folder name and a short git tail.
Rows are too small, carry too little detail, and cut long worktree names.
Agent context usage is not visible anywhere in the window.

Build a personal sidebar for one user on one Mac that keeps what already works and fixes those gaps:

- Keep the shipped model: spaces on top, agents at the bottom, only open spaces listed, worktree spaces nested under their repo space.
- Replace each space row with a 3-line card that shows repo, state, a real title, branch and git state.
- Give every card a title automatically, without the mod ever making a model call.
- Make checkouts that exist on disk but are not open easy to see and one click to open.
- Make starting a new worktree with an agent one click from the repo card.
- Show how full each agent's context window is.

### User stories

1. As the user, I glance at the sidebar and know what each space is working on, not just which folder it is in.
2. As the user, I can read a long branch name's start and end, and see all of it on hover.
3. As the user, I can see that a repo has other checkouts on disk and open one without hunting through a menu.
4. As the user, I can start a new worktree with an agent from the repo card.
5. As the user, I can see which agent is close to filling its context before it compacts.
6. As the user, I can switch back to the shipped layout at any time with `cmd-shift-l`, which cycles through the layouts.

### Out of scope

- Inbox workflow: settle, snooze, search, shelves, pins beyond what the shipped agents list has.
- Showing unopened checkouts as rows in the tree.
- Tabs or agents as tree levels under a space.
- Cost, rate limit or lifetime token totals.
  The [Ranch spec](../ranch/SPEC.md) takes in the rate limits Claude Code's status line names, as a usage readout above the footer; cost, token totals and lifetime totals stay out.
- Agents other than Claude Code for the context readout (none are installed).
- Remote machines for the context readout (the feed file is local).
- Any new keybinding.
- Changes to the narrow rail (sidebar under 160px), which stays as shipped.

## Assumptions

1. Herdr app 0.1.16 and herdr-core 0.1.21, macOS, Apple Silicon.
2. Shipped layouts and mods are read-only and replaced on every app start, so all work lives in clones.
3. Claude Code sets the terminal title itself, and that title is readable as `agents()[i].title`.
4. Every Herdr terminal exports `HC_TERMINAL_ID` (verified: `t4` in the session that wrote this spec).
5. The status line process started by Claude Code inherits that variable (verified 2026-11-23 in plan task 3).
6. `~/.claude/statusline.sh` is the user's own file and may be extended by one write step.
7. Node 26 is available through mise and can run the unit tests.

## Tech stack

- Herdr mods: JavaScript on gpui-kit (GPUI elements, no DOM), API in `herdr-app/herdr.d.ts` and `herdr-app/gpui-kit.d.ts`.
- Layout: `herdr-app/layouts/Ranch.json`.
- Git facts: `exec("git", ...)` from the mod, as the shipped `spaces` mod already does.
- Context feed: bash + `jq` in `~/.claude/statusline.sh`.
- Unit tests: `node --test` (Node 26, built in, no dependencies).

## Commands

All paths are relative to `~/.config`.

```sh
# Create the clones (once)
herdr-app do layout.clone '{"name":"main","as":"Ranch"}'
herdr-app do mod.clone '{"name":"spaces","as":"spaces-cards"}'
herdr-app do mod.clone '{"name":"agents","as":"agents-context"}'

# Unit tests for pure logic: one run per mod folder.
# `node --test` exits 0 when it finds no tests, so a folder with 0 tests fails here.
(for mod in spaces-cards agents-context; do
  out=$(node --test --test-reporter=tap "herdr-app/mods/$mod/") && ! grep -qx '# tests 0' <<<"$out" \
    || { echo "$out"; echo "FAIL $mod"; exit 1; }
  echo "$mod: $(grep -x '# pass [0-9]*' <<<"$out")"
done)

# Load check, after every edit
herdr-app check herdr-app/mods/spaces-cards
herdr-app check herdr-app/mods/agents-context

# Errors from files and mods (must list none)
herdr-app status
find herdr-app -name '*.error'

# See the window
herdr-app do layout.switch '{"name":"Ranch"}'
herdr-app shot "${TMPDIR:?}/herdr-cards.png"

# Context feed, without a live agent
echo '{"context_window":{"used_percentage":42}}' | HC_TERMINAL_ID=spec-test bash ~/.claude/statusline.sh
cat ~/.cache/herdr-context/spec-test.json
rm ~/.cache/herdr-context/spec-test.json
```

## Project structure

```text
herdr-app/
  docs/card-sidebar/SPEC.md        this file
  docs/card-sidebar/plan.md        plan and task list
  layouts/Ranch.json               clone of main, points at the two mods below
  mods/spaces-cards/
    main.js                        the view: init, refresh, render
    model.js                       pure logic, no herdr or gpui imports
    model.test.js                  node --test
    looks.js                       the queue the git looks go through, no herdr or gpui imports
    looks.test.js                  node --test
    context.js                     byte-for-byte copy of agents-context/context.js (plan task 6): mods cannot import across folders
    mod.json
  mods/agents-context/
    main.js                        shipped agents list plus the context readout
    context.js                     pure logic: parse feed file, pick color band
    context.test.js
    mod.json
  settings.json                    adds worktrees.directory
~/.claude/statusline.sh            one added write step (outside this repo)
~/.cache/herdr-context/<id>.json   feed files, one per terminal (not tracked)
```

Tracked in the `~/.config` repo: `herdr-app/docs/`, `herdr-app/layouts/Ranch.json`, `herdr-app/mods/spaces-cards/`, `herdr-app/mods/agents-context/`, `herdr-app/settings.json`.
Everything else under `herdr-app/` is ignored: app-written state, shipped mods and layouts, `*.d.ts`, `jsconfig.json`, sockets.

## Keeping the clones current

Herdr replaces its own layouts and mods on every update and never updates a clone, so a clone keeps the code of the version it was made from.
How the clones take a newer release is in the [clone upkeep spec](../clone-upkeep/SPEC.md#the-uptake-procedure): snapshots of the shipped files under `herdr-app/upstream/` as the merge base, a drift test that skips when Herdr has moved on, and a test that ties `tellingTitle` to the agents list's title rule.
`herdr-app/upstream/` is tracked beside the folders listed above.

## Behavior

### Layout `Ranch`

- Clone of `main` with `spaces` replaced by `spaces-cards` and `agents` by `agents-context`.
- Sidebar width is drag-resizable as in shipped, same 44 to 480px limits, default 268px.
  The sidebar's own `"resizable": false` stays: it locks the brand and footer heights, not the width.
- Spaces block and agents block share the sidebar 60 / 40, with a draggable divider.
- Brand header, footer, tab bar, panes, right panels and status bar are unchanged.
  From 2026-12-08 the layout has no right panels, and its tab bar is `tabs-nvim`, a clone of the shipped one whose Files and Changes buttons lead to a Neovim of the tab ([Ranch spec](../ranch/SPEC.md#neovim-in-place-of-files-and-changes)).

### Space card (`spaces-cards`)

One card per open space, three lines, about 62px tall with a one-line title.
A title that takes two lines makes the card taller.
A card is shorter when its title would only repeat line 1, or when it has nothing for line 3.

| Line | Left | Right |
| --- | --- | --- |
| 1 | Avatar letter (shipped colors) + repo name | State slot |
| 2 | Title, up to 2 lines, the rest cut off | |
| 3 | Branch, ahead, behind, dirty mark | Agent icons, context % |

State slot, by the space's most urgent agent status:

| Status | Shows |
| --- | --- |
| blocked | "Needs you" pill |
| working | spinner + elapsed since `working_since` (`3m`) |
| done | "Done" with a dot |
| idle, or no agent | age since last change (`just now`, `5m`, `2h`, `3d`); blank until something changes after an app start |

Title, first match wins:

1. The name the user typed (space or tab `named`).
   A tab the + menu named does not count: the menu names a new agent's tab after its program.
   That is a tab named after an agent in it, and any tab named exactly as the menu names one.
2. The terminal title of the most recently active agent in the space, when it is "telling" by the shipped rule (not a path, address, program name, or anything containing `@`).
3. The branch name made readable: prefix up to the last `/` dropped, dashes and underscores to spaces, first letter upper case (`feat/analyze-in-daemon` becomes "Analyze in daemon").
4. The folder name.

The mod never reads prompts or transcripts for a title.

Other rules:

- Branch uses middle ellipsis so both ends stay readable.
- `main` and `master` are shown, unlike shipped, because line 3 would otherwise be empty.
- Hovering a card shows a tooltip with the full title, full branch and folder.
- Every text a card or its tooltip draws is one plain line of at most 200 characters, whoever chose it (a program's title, a branch, a folder name).
  A folder path longer than that keeps its end.
- A nested worktree space is the same card, indented, with the branch glyph in place of the avatar.
- The active space has the raised background, as in the reference image.
- Click selects the space, right-click opens the shipped space menu, drag reorders within a machine, as shipped.
- Machine group headers, login guidance and loading rows behave as shipped.
- Non-repo spaces are grouped after the repo spaces of their machine, and the mod keeps the real space order equal to the visual order with `space.move`, so `ctrl-1..9` matches what is on screen.

### Worktrees

- `+N` chip on a repo card when N checkouts from `git worktree list --porcelain` are not the live folder of any open space on that machine.
- Clicking the chip opens the shipped `worktree` dialog with `action: "open"` for that repo.
- A `+` button appears on a repo card on hover and opens the shipped `worktree` dialog with `{ space, action: "new", argv }`, which creates the checkout, opens it as a space and starts `claude` in its first tab.
- `settings.json` gets `"worktrees": { "directory": "~/Development/worktrees" }`, so checkouts land in `~/Development/worktrees/<repo>/<branch>`.
  The shipped dialog turns slashes in the branch into dashes for the folder name: branch `feat/x` lands in `<repo>/feat-x`.
- No git write commands are added to the new mods; creation and removal stay in the shipped `worktree` mod.

### Context readout

Feed:

- `~/.claude/statusline.sh` writes `~/.cache/herdr-context/$HC_TERMINAL_ID.json` on every run, only when `HC_TERMINAL_ID` is set and is a plain id (1 to 64 letters, digits, `_`, `-`), because it becomes part of a file path.
- Content: `used_percentage`, plus token count, window size and model when Claude Code provides them, and a write timestamp.
  No session id: nothing reads it, and it would only add an identifier to a file other processes can read.
- The write is atomic (a temp file inside the feed folder, then rename) and never changes what the status line prints.
  The temp file has one fixed name per terminal, so a run killed halfway leaves nothing that the next run does not replace.
- Input the write step cannot read removes the terminal's feed file, so a change in Claude Code's status line input shows no readout rather than the last good number.
- The script creates the folder as `0700` and the files as `0600`.
- The mods treat the feed as untrusted: the terminal address is validated before it becomes a path, and a file counts only when it is a JSON object whose percentage is a number from 0 to 100 and whose write time lies between its terminal's start and now.
  Anything else shows no readout.

Display:

- `agents-context` shows `NN%` on each Claude Code agent row, right-aligned in a fixed-width slot so the percentages and the times next to them form straight columns.
- `spaces-cards` shows the highest percentage among the space's agents on line 3.
- Bands use the thresholds and warning colors of `~/.claude/statusline.sh` (`sev_color`): 70 to 89 orange `#ffaf00`, 90 and above red `#ff5f5f`.
  Under 70 the readout is the theme's dim where the status line is blue, so a list of readouts stays quiet until one needs attention.
  These two fixed colors are the status line's colorblind-safe ramp and are the only non-theme colors this work adds to the mods.
  From 2026-12-28 neither is fixed: the rule names the theme's `working` from 70, its `blocked` from 90 and its `dim` under 70, by the [Ranch spec](../ranch/SPEC.md#one-look-rosé-pine).
- Tooltip on the readout shows tokens used and window size when known.
  On a card the same text is the last line of the card's own tooltip.
- An agent with no feed file, or a file older than its terminal (`created_ms` in `terminals()`), shows no readout rather than a stale number.
- The readout is on agent rows that have a pane; sub-agent rows under a parent and the narrow rail stay as shipped.
- Refresh is by a gentle timer (about every 5s) only while agents exist, not by a per-frame redraw.

Everything else in `agents-context` is identical to the shipped `agents` mod.

## Code style

Follow the shipped mods: chained snake_case builders, `theme()` colors only, one `View` class per mod.
Pure decisions live in a module with no `herdr` or `gpui-kit` import, so Node can test them.

```js
// model.js - pure, testable
export function readableBranch(branch) {
  const leaf = branch.slice(branch.lastIndexOf("/") + 1).replace(/[-_]+/g, " ").trim();
  return leaf ? leaf[0].toUpperCase() + leaf.slice(1) : branch;
}

// main.js - view only
const card = (s, t) =>
  v_flex().id(`card-${s.id}`).px(10).py(7).gap(2).rounded(8)
    .when(s.active, (el) => el.bg(t.raised))
    .hover((el) => el.bg(t.hover))
    .on_click(() => run("space.select", { id: s.id }))
    .child(headline(s, t))
    .child(div().text_size(13).font_semibold().text_color(t.foreground).child(titleOf(s)))
    .child(gitLine(s, t));
```

Conventions:

- Never keep a `cx` for later use; each callback uses its own.
- Animate natively (`spin`, `frames`, `transition`), never with a redraw timer.
- Timers only for data, and only as often as the data changes.
- No comments that restate the code.
- Plain dash, never an em dash, in code, docs and commit messages.

## Testing strategy

| Level | What | How |
| --- | --- | --- |
| Unit | Title priority, readable branch, age and elapsed formatting, unopened checkout count from porcelain output, visual order with non-repo spaces last, context feed parsing and color band | `node --test`, files next to the code |
| Load | Each mod loads and renders once | `herdr-app check <mod>` after every edit |
| Feed | Status line writes the file and prints the same line as before | pipe sample JSON through the script, compare stdout before and after, read the file |
| End to end | The real window | `herdr-app shot`, inspected at full size for spacing, alignment and clipping |

End to end states that must be captured and reviewed:

1. Repo space with a nested worktree space.
2. Branch name of 40+ characters and a title that needs 2 lines.
3. Each status: blocked, working, done, idle.
4. `+N` chip visible, and the picker it opens.
5. Context readout in each color band.
6. Sidebar at 268px, at 480px, and in narrow rail.
7. A space outside any repo.

A real worktree is created through the `+` button for these captures and removed afterwards through the shipped Remove worktree action.

## Boundaries

Always:

- Run `herdr-app check` and the unit tests after every edit, and confirm no `*.error` file exists.
- Work only in the clones, `settings.json`, the docs folder, the `herdr-app` entries in the repo's `.gitignore` and `README.md`, and the one status line step.
- Prove each slice in the live window with a screenshot before calling it done.
- Fix lint, test failures and visual defects seen along the way, even when not caused by this work.

Ask first:

- Any change to `keys.json`.
- Any change to `~/.claude/statusline.sh` beyond the single write step.
- Cloning the shipped `worktree` or `menu` mods.
- Installing any third-party mod or layout.
- Pushing, or removing any worktree or branch not created by the tests.

Never:

- Edit shipped mods, shipped layouts, `AGENTS.md` or the `.d.ts` files.
- Make a model or network call from a mod.
- Read `~/.claude/sessions/*.key` or print secrets.
- Add a keybinding or a command the user has to remember.
- Commit app-written state.

## Success criteria

All 12 were checked off on 2026-11-24; the evidence for each is under Checkpoint D in [plan.md](plan.md), with the pointer and key checks still to be done by hand.

1. `herdr-app do layout.switch '{"name":"Ranch"}'` shows the new sidebar, and `cmd-shift-l` cycles back to an unchanged shipped `main`.
2. Both spaces open today show a 3-line card with a title that is not just the folder name.
3. A 40+ character branch shows its first and last parts, and the full name on hover.
4. A worktree space is drawn indented under its repo space.
5. With one checkout on disk and not open, the repo card shows `+1`, and choosing it opens that checkout as a space.
6. The `+` button creates `~/Development/worktrees/<repo>/<branch>`, opens it as a space and starts `claude` there.
7. A running Claude Code agent shows a context percentage within 2 points of its own status line, updated within 10s of a change.
8. The status line prints byte-identical output before and after the added write step.
9. `ctrl-1..9` selects the space at that visual position.
10. Unit tests pass, both mods pass `herdr-app check`, `herdr-app status` reports no errors, no `*.error` file exists.
11. All seven end to end states are captured and show no clipped text, misaligned rows or theme-foreign colors.
12. Commits on `main`, not pushed, as listed per checkpoint in [plan.md](plan.md), starting with `chore(herdr): retire the TUI config`.

## Decisions log

- 2026-11-22: First-prompt title fallback dropped.
  It needed transcript parsing through Claude Code internals to cover the few seconds before Claude Code writes its own title; the branch-based title covers that gap.
- 2026-11-22: Context color bands reuse the status line's thresholds and colors instead of 60 / 80 with yellow.
- 2026-11-22: One commit per checkpoint instead of a single feature commit, to match the build, test, review, ship loop.
  Checkpoint A carries a second commit, because the TUI cleanup is independent of the scaffold.
- 2026-11-22 (Task 2): The `cards` layout changes only the two mod names and the 60 / 40 weights.
  `resizable` on a row or column locks the boundaries between its own children, so the shipped root row already lets the sidebar edge drag and `sidebar-lists` already lets the spaces / agents boundary drag.
  Removing `"resizable": false` from `sidebar` would have made the brand and footer heights draggable.
  Evidence: the layout docs in `AGENTS.md`, the shipped mods' own comment ("dragging its edge narrows it too"), and `win98.json`, which sets the flag on the row whose children it locks.
- 2026-11-22 (Task 2): Unit test files stay next to the code in the mod folders.
  The app loads only what `main.js` imports, reported no error and did not rewrite its own files in the folder after `model.js` and `model.test.js` were saved.
  `node --test` accepts the two mod folders as arguments.
- 2026-11-22 (Task 2): The layout switch key on this Mac is `cmd-shift-l` (`keys.json`), not `ctrl-shift-l`; spec and plan corrected.
  It is bound to `layout.switch` with no name, so it cycles through every layout rather than toggling between two; `herdr-app do layout.switch '{"name":"main"}'` goes straight there.
- 2026-11-22 (Checkpoint A review): `settings.json` is tracked even though the app also writes it.
  It is the only place `worktrees.directory` can live, and `AGENTS.md` treats the file as the person's settings rather than app state.
  The zoom keys and the Settings screen save to the same file, so it can show diffs that were not made by hand; review them like any other change.
- 2026-11-23 (Checkpoint A review): `.gitignore` tracks only `*.md` under `herdr-app/docs/` and only `*.js`, `*.svg` and `mod.json` inside the two mod folders, so screenshots, scratch files and app-written files cannot be committed by accident.
  `herdr/` joined the retired block, so a TUI config recreated by a later install stays untracked.
- 2026-11-23 (Checkpoint A review): Unit tests run once per mod folder and a folder with 0 tests fails.
  `node --test` exits 0 when it finds no test file, which let `agents-context` pass with nothing tested.
- 2026-11-23 (Checkpoint A review): The feed drops the session id and is treated as untrusted input by the mods; see Context readout.
- 2026-11-23 (Task 3): The status line inherits `HC_TERMINAL_ID`, so the feed is keyed by terminal id and the session id fallback is not needed.
  A captured input showed `context_window` holding `used_percentage`, `context_window_size` and `current_usage` (`input_tokens`, `cache_creation_input_tokens`, `cache_read_input_tokens`, `output_tokens`).
  The feed's token count is the sum of the three input fields, which is what the percentage is computed from; output tokens are left out.
  The feed is `{ used_percentage, tokens, window, model, written_at }`, with `written_at` in epoch milliseconds.
- 2026-11-23 (Task 4): Mods cannot import across mod folders.
  `import ... from "../agents-context/context.js"` in `spaces-cards` fails both `herdr-app check` and the live reload with "resolves outside the application directory".
  `spaces-cards` therefore gets its own copy of `context.js` in plan task 6, kept identical by a unit test.
- 2026-11-23 (Task 4): Synthetic feeds at 75 and 95 and a stale, a malformed and an out-of-range feed were captured in the window.
  A synthetic 50 could not be held long enough: the live status line rewrites the feed within seconds, which is the feed working as intended.
  The dim band is shown by the real readings instead.
- 2026-11-23 (Checkpoint B review): The agent row drops the thin bar and shows `NN%` alone.
  At 268px the bar cost about 27px of a title budget of about 112px, and at 22px wide it resolved only about 4.5 points per pixel, which the number and its color already say.
  The percentage and the time each get a fixed-width slot, and the idle and done marks are as wide as the spinner, so both columns are straight down the list and do not move on hover.
  A space name longer than about 17 characters still takes the whole title budget at 268px in the priority view, leaving no room for the detail; the name wins on purpose.
- 2026-11-23 (Checkpoint B review): Under 70 the readout stays dim, not the status line's blue.
  In the sidebar color means an agent needs attention, blue is already the window's accent, and dim to orange is a jump in salience where blue to orange is only a change of hue.
  The earlier wording, "one number never has two colors", was wrong for this band and is gone.
- 2026-11-23 (Checkpoint B review): The feed's temp file has a fixed name per terminal instead of a `mktemp` name, and unreadable input removes the feed.
  Killing the script between `mktemp` and rename left a temp file behind in about a quarter of forced runs, and nothing swept them.
  Two overlapping runs for one terminal can now produce one malformed file, which the mod rejects and the next run repairs.
- 2026-11-23 (Checkpoint B review): A unit test runs the real `~/.claude/statusline.sh` against a temporary home and reads the result with `parseFeed`, so a renamed field on either side fails a test instead of blanking the readout.
  It is skipped where the script or `jq` is absent.
- 2026-11-23 (Checkpoint B review): The write-time upper bound (`written_at` not after now) stays.
  It costs one comparison and keeps the rule "between its terminal's start and now" whole; a backward clock step blanks the readout only until the next status line run.
- 2026-11-23 (Task 5): The dirty mark is built in the clone; the shipped `spaces` mod has none, though the plan called it shipped.
  It is one `git status --porcelain` per place inside the existing refresh, with the flags the shipped `worktree` dialog uses (`--no-optional-locks -c core.fsmonitor=false`), so the read never writes the index and cannot wake the repo's own folder watch.
  A place now runs up to three git reads at once, so the concurrency cap went from 6 to 5 places to stay under a machine core's 16 running execs.
  Edits that do not touch `.git` show up when a command or an agent's turn ends, or at the 60s fallback.
- 2026-11-23 (Task 5): The title is cut after 2 lines at a word boundary, with no ellipsis.
  This gpui-kit build has no line clamp and no way to measure text (`line_clamp` is not a function on an element), so an ellipsis on the second line cannot be placed; the tooltip carries the full title.
  The branch uses the native `text_ellipsis_middle`, so no character budget is guessed.
- 2026-11-23 (Task 5): Line 1 is the repo name; outside a repo it is Herdr's own name for the space, or the folder name once the space has a typed name, because that name is then the title (`cardHead`).
  The avatar letter follows line 1.
  A detached head is stored as no branch and shown as "detached", so title rule 3 is skipped for it.
- 2026-11-23 (Task 5): Title rule 2 reads only the most recently active agent.
  When that agent's title is not telling, the title falls through to the branch rather than to an older agent's title, which could describe work that is no longer current.
- 2026-11-23 (Task 5): A repo space on `main` with no agent gets the title "Main" by rule 3, repeating line 3.
  Left as specified; revisit if it reads badly in daily use.
- 2026-11-23 (Task 5): The app is now 0.1.17 and its shipped `spaces` mod names a hidden bare repo (`<project>/.bare`) after its project folder; the clone, taken from 0.1.16, does not.
  Not adopted here; the README step at Checkpoint D covers re-diffing the clones.
- 2026-11-23 (Task 6): The state slot's times come from Herdr, not from stamps the mod keeps.
  Working shows the time since the earliest `working_since` among the space's tabs, so the card says how long the space has been at work.
  Idle, or no agent, shows the age of the latest `changed_at` among its tabs.
  Herdr reports no `changed_at` for a tab in which nothing changed since the app started, and the card then shows no age rather than a guess; a space that never had an agent stays blank.
  The agents list keeps its own stamps across restarts, so after a restart an idle agent's row can show a time while its card shows none.
- 2026-11-23 (Task 6): Under a minute the working slot reads `<1m`, as the agents list does, and the idle slot reads `just now`.
  Counting seconds would redraw the window every second; the cards redraw every 30s for the minute count, as the agents list does.
  The two lists tick on their own timers, so the same time can read one minute apart for up to 30s.
- 2026-11-23 (Task 6): Line 3 shows each agent program once, however many agents of it the space has.
  The count of agents is the agents list's job, and one icon per agent would take the branch's room.
- 2026-11-23 (Task 6): The card's context reading is described in the card's own tooltip, as its last line, not in a tooltip on the percentage.
  A tooltip inside a tooltip's area could not be tried without a pointer, and one tooltip per card says everything the card shortens.
- 2026-11-23 (Task 6): `spaces-cards` reads the feed itself on its own 5s timer, with its own copy of `context.js`.
  The card and the agent rows can therefore differ for up to 5s after a feed changes.
- 2026-11-23 (Task 6): Blocked, working, done and idle were captured with a real Claude Code agent in the scratch repo space, and orange and red on the card with a second agent there and temporary feeds of 75 and 95.
  Both agents' tabs and feed files were removed afterwards.
- 2026-11-23 (Task 7): "After all repo spaces" holds per machine: a space outside any repo follows the repos of its own machine.
  Herdr keeps each machine's spaces together and `space.move` stays inside a machine's block, so a move across machines could never settle.
- 2026-11-23 (Task 7): A space counts as outside a repo only when git itself said "not a git repository" for its place, or when it has no folder at all.
  While git has not answered for one space of a machine (a new space, a `cd`, a machine that is away), nothing on that machine is moved last; worktree nesting still applies.
  Guessing either way would shuffle spaces as the answers arrive after a start or a reload.
- 2026-11-23 (Task 7): The rule holds against a drag too.
  A space outside a repo dropped among the repos, or a repo space dropped below them, goes back within a moment, and the drop line is still drawn there, as it already is for a worktree space dragged away from its checkout.
  Reordering among repo spaces, and among the spaces outside a repo, stays as dropped.
- 2026-11-23 (Task 7): A space is where its first terminal is, as shipped, so a `cd` out of a repo in that terminal sends its card last and shifts the `ctrl-N` numbers after it.
- 2026-11-23 (Task 7): The drawn order and the moves that make the real order match it are `visualOrder` and `plannedMoves` in `model.js`.
  When and how often the moves run (once per change, then one retry a second while the machine's layout is ready) is the shipped code, unchanged.
- 2026-11-23 (Task 7): Checked in the live window with a temporary space in `~`, moved by command to place 1 and to place 3: it was back in last place within 0.2s both times, and `space.select --index` 1 to 5 lit the card at that place.
  A repo space moved among the repos stayed, a reload with the `~` space open moved nothing, and a new scratch repo space made after it landed above it.
  The temporary spaces were closed afterwards.
- 2026-11-23 (Checkpoint C test): The avatar letter is the first letter or digit of line 1, not its first character as shipped.
  `.config` drew a dot in its avatar; it now draws a C (`avatarLetter` in `model.js`).
  A name with no letter or digit, such as `~`, keeps its first character.
- 2026-11-23 (Checkpoint C test): An agent in a tab that is not its space's selected tab stays "Done" when the space is selected.
  Herdr counts an agent as looked at only when its own tab is shown, so the card turns to an age once that tab is opened.
- 2026-11-23 (Checkpoint C review): Title rule 1 skips a tab whose name is the program name of an agent in it.
  The tab bar's + menu starts an agent with `tab.new {name: <program name>}`, which marks the tab `named`, so every space started that way was titled "Claude Code".
  The shipped agents list has the same exemption for its rows.
  A tab the user really named like a program that runs in it is skipped too; the name is still on the tab.
- 2026-11-23 (Checkpoint C review): Only a place that has not been looked at yet holds back "outside a repo goes last" on its machine; this narrows the Task 7 entry above.
  A place git was asked about and could not answer for (a folder that is gone, a bare repo, a machine that is away) stays where it is among the repos and no longer blocks the others, because such a place can stay unanswered for as long as its space is open and the rule would be off the whole time.
  The cost: when such a place later gets git's "not a repository", its space joins the end of the spaces outside a repo, which can put it after one it used to be above.
  The decision is `standing` in `model.js`, with tests.
- 2026-11-23 (Checkpoint C review): A place stays "not answered" until git's answer lands, not until the next look at it starts.
  The mark was cleared when a look began, so for the length of each 60s re-ask a place git could not read counted as outside a repo and its space could be moved last and back.
- 2026-11-23 (Checkpoint C review): The dirty mark's `git status` no longer decides whether the place has a repo.
  It is the one read that scans the worktree; when it cannot finish, the place keeps its repo, branch and nesting from the ref reads and shows no dirty mark.
- 2026-11-23 (Checkpoint C review): `visualOrder` marks a nested row with `nested: true`; the shipped `├─` and `└─` marks were kept by the clone but never drawn on a card.
- 2026-11-23 (Checkpoint C review): `plannedMoves` is the shipped algorithm and is not minimal: a space that goes from first to last among N plans N - 1 moves.
  Left as is; it happens once, when a space outside a repo is first sent last, and each later render plans none.
  A unit test pins that the index counts places across every machine, as shipped; a live check on a remote machine is still open.
- 2026-11-24 (Checkpoint C ship fixes): A look that could not ask git takes nothing back.
  A place now knows one of four things: not looked at yet, git's own "no repo", looked at and never answered, or its repo (`afterLook` in `model.js`).
  Before, a failed look at a place git had already called "no repo" made it count as unanswered, so its space left the spaces outside a repo, moved above another of them and stayed there.
  Reproduced in the live window with two scratch spaces outside a repo, and gone after the fix.
  The order reads only what git said (`standing`), so the Checkpoint C review entry about the "not answered" mark above no longer describes a rule the order depends on.
- 2026-11-24 (Checkpoint C ship fixes): What git's output means moved out of `main.js` into `checkout`, `gitInfo` and `dirtyAfter` in `model.js`, with tests.
  That covers "no repo" against any other failure, the repo's name, a detached head, a branch with no upstream, a worktree, and a status that failed or could not finish.
- 2026-11-24 (Checkpoint C ship fixes): The dirty mark is read in its own queue, two places at a time, each for at most 10s.
  It is the one read that scans a worktree, and it used to hold back the place's repo, branch and nesting, and the redraw of every place looked at with it, for up to 30s.
  A place keeps the mark it showed until a status that ran says otherwise, so the mark does not blink on every look, or come and go on a worktree whose scan sometimes takes longer than the limit.
  This replaces "shows no dirty mark" in the Checkpoint C review entry above: a status that cannot finish leaves the mark as it was, which is no mark for a worktree that never finishes in time.
  With the ref reads that is 12 git runs at most at a time, where it was 15.
  Not known: whether `exec` ends a git that ran past its limit; if it does not, a scan can outlive its slot.
- 2026-11-24 (Checkpoint C ship fixes): The queue the looks go through is its own module, `looks.js`, with tests.
  It redraws after each look that changed something, where the shipped loop redrew once after every pass whether or not anything had changed: a place no longer waits for the slowest one looked at beside it, and the 60s look that finds nothing new redraws nothing.
  A look that throws costs only its own place.
- 2026-11-24 (Checkpoint C ship fixes): A place is asked for once when it is new.
  The shipped rule asked again on every 250ms tick until the first answer was in, so any first look slower than that ran twice.
- 2026-11-24 (Checkpoint C ship fixes): The 15s read of the machine list redraws only when the list reads differently, and is skipped during `herdr-app check`, which used to warn that the mod ran `hc` for real.
- 2026-11-24 (Checkpoint C ship fixes): Every git call carries `-c safe.bareRepository=explicit`.
  A folder laid out as a bare repo can sit inside any clone, and reading its status ran the filter programs its own config names; with the setting git refuses it, checked with such a folder.
  A worktree of a bare repo still answers, and a place inside a bare repo is one git does not answer for, as before.
  What stays: a folder that carries its own `.git` (an unpacked archive) is trusted as the shell prompt and any agent started there already trust it, and its filters run when the dirty mark is read.
  No git setting closes that one.
  The alternative was to skip the dirty mark wherever the repo's own config names a filter, which costs one more git run per place and the mark in every repo that uses git-crypt or its own LFS setup; not taken.
- 2026-11-24 (Checkpoint C ship fixes): The context feeds are read one read at a time, so a slow read cannot land after a newer one.
- 2026-11-24 (Checkpoint C ship fixes): Title rule 1 also skips any tab named exactly as the + menu names one.
  The names come from `knownAgents()`, asked once a minute until it answers.
  The rule before held only while that agent was in the tab, so the card read "Claude Code" once the agent was gone and before it first reported; reproduced in the live window.
  This replaces the last sentence of the Checkpoint C review entry on rule 1: a tab the user names exactly like a known agent is never taken as typed, whatever runs in it.
  The names are learned once per load of the mod: an agent added to `programs.json` later is known after the next reload, and until the first answer a card can still read "Claude Code" for a moment.
  A name with nothing to draw (only control characters) is passed over by rule 1.
- 2026-11-24 (Checkpoint C ship fixes): A card whose title would repeat line 1 draws no title.
  That is a space outside a repo with no agent and no typed name: its folder's name was on both lines.
  The "Main" over `main` case of the Task 5 entry is a different pair of lines and stays.
- 2026-11-24 (Checkpoint C ship fixes): Texts from outside go through `plain` in `model.js` before a card or tooltip draws them.
  A title or branch with a line break could add a line to the tooltip, such as a made-up context reading.
  A joiner inside an emoji is kept.
- 2026-11-24 (Checkpoint C ship fixes): The 30s timer redraws only when a time on a card would read differently, and never in the narrow rail.
- 2026-11-24 (Checkpoint C ship fixes): A fresh `agent-skills:code-reviewer` read the fixes and approved them with no required change.
  Its optional findings were taken: the queue module and its tests, the redraws above, the mark kept on a status that cannot finish, and tests for each place `plain` is applied.
- 2026-11-24 (Checkpoint C ship fixes): `plannedMoves` skips an id the real order does not have; it used to move the last space in its place.
  Its one caller never passes one.
- 2026-11-24 (Checkpoint C ship fixes): Raised by the ship passes and left as they are.
  "Outside a repo" is read from git's English "not a git repository", as shipped: `exec` cannot set the language git answers in, the git on this computer has no translations (checked with a German locale), and no other machine is set up.
  On a machine whose git answers in another language a space outside a repo would stay among the repos.
  A program that moves its terminal in and out of a repo can send its space last and back; the order follows the folder, as specified.
  The context reading can be set by any local process, by design of the feed.
  Whether a space is wrongly sent last when the app starts before its terminal reports a folder is not known: it needs a restart of the app to see, and no fix is made on a guess.
  The title cleaning in `model.js` is a hand copy of the rule in `agents-context/main.js` with no test tying the two, unlike `context.js`.
- 2026-11-24 (Task 8): The `+N` chip is said once per repo, on the first card drawn for it, from that place's own checkout list.
  With the repo's own checkout closed, the first of its worktree cards carries the chip and counts that checkout.
  A checkout is open when a space's place is anywhere inside it: the place's `--show-toplevel` is one of the folders `git worktree list` names.
  The shipped dialog marks "open" by the live folder's path alone, the deepest checkout it is under, which says the same for a place in the checkout itself.
  The two differ for a place in another repo kept inside a checkout (a submodule, a nested clone): the dialog calls the outer checkout open, the chip counts it as not open.
- 2026-11-24 (Task 8): The checkout list is one more read per place, run after the two ref reads and not beside them.
  A place still holds two runs at most, so the cap stays at 5 places and 12 runs; the cost is one more round trip per place.
  The list is read as plain `--porcelain`, line by line, as the shipped dialog reads it: `-z` needs git 2.36, and a machine with an older git would show no chip at all.
  A folder with a line break in its name is therefore not listed under that name and counts as not open.
- 2026-11-24 (Task 8): The chip has no tooltip of its own.
  A tooltip inside the card's tooltip area could not be tried without a pointer.
- 2026-11-24 (Task 9): The `+` is on every card whose place is in a repo, a worktree's card too, not only on the card of the repo's own checkout.
  The shipped dialog takes the repo from the space's place, so both make the checkout in the same folder, and a repo whose own checkout is not open would otherwise have no `+` at all.
  A branch that exists is checked out the same from either; a new one starts from the head of the card that was clicked, as the dialog's own text says ("a new one starts from here").
- 2026-11-24 (Task 9): The `+` sits on line 1 between the repo name and the state slot, and takes room only while it shows.
  The card's height and the state slot do not move; a repo name that fills its line gives way by one button while the pointer is on the card.
  A slot kept free for it would shorten every repo name all the time.
  No card offers a `+` while one is dragged.
- 2026-11-24 (Task 9): The card under the pointer is tracked with `on_hover` and a redraw on entry and exit, as the shipped `agents` mod shows its pin.
  This build has no way to style a child from its parent's hover.
- 2026-11-24 (Task 9): Claude Code's `run` comes from the same `knownAgents()` answer the mod already asks for the + menu's names, so the click opens the dialog at once.
  Which entry it is (`worktreeAgent`: the table's key `claude`, with something to run) is in `model.js` with unit tests, so the task touched `model.js` and its tests beyond `main.js`.
  Until that answer lands, or with no such entry, no card offers a `+`: a `+` that made a worktree without an agent would not be what it says.
  Whether Claude Code is installed is not asked: that differs per machine and the answer is this computer's.
  Where it is missing the space still opens on the new checkout, and its shell says so.
- 2026-11-24 (Task 9): The `+` has a tooltip ("New worktree with Claude Code"), unlike the chip: it is an icon with no text of its own.
  A tooltip inside the card's tooltip area is what the shipped `spaces` rail does for a machine's logout mark; here it could not be tried without a pointer.
- 2026-11-24 (Checkpoint D review): A fresh `agent-skills:code-reviewer` asked for changes: 1 required, 4 optional, nits.
  All were fixed or answered in the entries below.
- 2026-11-24 (Checkpoint D review): A repo's own folder is no checkout, whatever `git worktree list` calls it.
  git lists a repo's own checkout by cutting `/.git` off the repo's folder.
  A submodule's repo, and one made with `--separate-git-dir`, are kept elsewhere, so git lists that folder itself, and no space is ever in it.
  A space in a submodule showed `+1` for good, and the dialog behind the chip offered the superproject's `.git/modules/...` folder as a checkout; reproduced in the live window with a scratch submodule, gone after the fix.
  `checkouts` drops a listed path that is the place's `--git-common-dir`; a bare repo is still left out by git's own `bare` mark as well.
  What stays: when such a repo's own checkout is closed and one of its worktrees is open, the closed checkout is not counted, because the list does not say where it is.
- 2026-11-24 (Checkpoint D review): The count is taken from the first checkout list the repo's spaces know, not from the first card's own.
  This replaces "from that place's own checkout list" in the Task 8 entry above: one place's list failing blanked the chip for the whole repo while another space of it held a good list.
  The list stays one read per place and not one per repo.
  A per-repo read would need its own cache and queue beside the per-place ones, to save one short run per further space of a repo.
- 2026-11-24 (Checkpoint D review): A checkout list that cannot finish leaves the checkouts unknown and the place as found.
  It used to throw away the repo, branch and ahead/behind already read, and the place was asked again as if git had never answered, which is what the Checkpoint C review removed for the dirty mark.
  It keeps the 30s limit of the other ref reads: it scans no worktree.
- 2026-11-24 (Checkpoint D review): `worktreeAgent` gives the agent's name through `plain` and its `run` as the table has it.
  The `+`'s tooltip draws the name, and every text a card or its tooltip draws is one plain line, whoever chose it.
- 2026-11-24 (Checkpoint D review): A card redraws on pointer entry and exit only when it has a `+` to offer.
  Every redraw of a mod redraws the whole window, and a card outside any repo, or any card before `knownAgents()` answers, draws the same under the pointer.
- 2026-11-24 (Checkpoint D review): Whether a card offers its `+` stays in `main.js`.
  It is pointer state (the card under the pointer, no drag going on), like the drag's dimming and drop line beside it, none of which Node can reach; `model.js` holds what is decided from data.
- 2026-11-24 (Checkpoint D review): A drag let go outside the list still leaves `pressed` set until the next click in the list, as in the shipped `spaces` mod.
  Until then the drop line follows the pointer, as shipped, and no card offers a `+`.
  A move event does not say whether a button is held, there is no release event for outside an element (`gpui-kit.d.ts`), and nothing here can drive a pointer, so no fix is made on a guess.
- 2026-11-24 (Checkpoint D review): The unit tests gained the cases whose absence let changed code pass.
  A space in a checkout the list does not name yet, two lists of one repo that differ, a first card whose list is unknown, a branch or a lock's reason that mentions `bare` or `prunable`, and a list that could not finish.
  One case runs a submodule's answers through `gitInfo` into `unopened`, so the form of a listed path is tied to the form of a place's top.
  The reviewer's changes that had passed (the count by subtraction, the lists merged, a mark matched anywhere in a line) now fail a test.
- 2026-11-24 (Checkpoint D review): Tasks 8 and 9 stay ticked with their pointer checks open.
  The chip's click, the `+` on hover and its click, that neither selects or drags the card, and the `+` tooltip inside the card's tooltip are listed at Checkpoint D as checked by hand; the reviewer could not drive a pointer either.
  By reading: the stopped press leaves `pressed` unset, so the card's release neither selects nor moves.
- 2026-11-24 (Checkpoint D ship fixes): Three fresh passes read the Task 8 and 9 diff: a code review, a security audit and a test coverage analysis.
  None found anything critical.
  The code review asked for changes (2 required, 3 optional, nits), the audit found 2 low and 3 informational points, and the coverage analysis found 4 medium and 4 low gaps.
  All were fixed or answered in the entries below.
- 2026-11-24 (Checkpoint D ship fixes): A card no longer offers its `+` once the window is behind another.
  `on_hover` hears of no exit when the app is switched away with the pointer on a card, so the card kept its `+` for as long as the window stayed behind; the reviewer saw it in three shots over two minutes.
  The card under the pointer is forgotten when the window stops being in front (`checkNew`), and a pointer move over a card names it again, whether or not an entry was heard.
  That move redraws when the card has a `+` to offer or another card was the one named, so a card whose exit was never heard gives its `+` up.
  The second half also covers a list that scrolled or reordered under a still pointer, and a sidebar hidden with the pointer on a card, from the pointer's next move over a card.
  Shown live with the window behind another app and the hover forced on one card: the `+` stayed with the forgetting switched off, and went with it on.
  Left as it is: until that next move, a `+` rides with its card when the list is scrolled by the wheel.
  A wheel handler on the list could forget the card at once, but whether it would take the scroll from the list could not be tried without a pointer.
  Checked by hand, still open: the pointer leaving a window that is in front straight off a card.
- 2026-11-24 (Checkpoint D ship fixes): A drag let go where neither a card nor the list hears the release is over at the pointer's next move in the window.
  This replaces the Checkpoint D review entry on `pressed` above, whose reason was wrong: a move event does say which button is held (`pressed_button` in `gpui-kit.d.ts`), and the app's manual gives this as the way to end such a drag.
  It matters since Task 9: a `pressed` left set kept every card from offering its `+` until the next press on a card.
  The mod's root watches every move in the window (`on_window_mouse_move`, the handler the manual's recipe is written for): one with no left button held ends the drag, and the dimmed card and the drop line go with it.
  It ends a drag only once a move has reported the button held since the press (`held`).
  No shipped mod reads `pressed_button`, so a build that never reports a held button leaves every drag and click as they were, and does not undo them.
  `on_window_mouse_up` is not used: whether it runs before a card's own release is not known, and one that ran first would undo every click and drop.
  A move is another event than the release, so it cannot run between a press and its own release.
  Checked by hand, still open: that a drag still reorders and a click still selects, and that a drag let go on the header or a terminal loses its drop line.
- 2026-11-24 (Checkpoint D ship fixes): The checkout list is read for no longer than 5s (`LIST_LIMIT`), and one that fails or cannot finish leaves the checkouts the place knew (`checkoutsAfter`, as `dirtyAfter` for the dirty mark).
  This replaces "It keeps the 30s limit of the other ref reads: it scans no worktree" in the review entry above.
  The list scans no worktree, but it looks for each worktree's folder, so one on a drive that does not answer held the place's repo, branch and nesting back for up to 30s.
  It grows with the number of worktrees the repo's folder names: 18ms for 12, 0.33s for 2,000 and 3.4s for 20,000, as the passes measured.
  It stays with the ref reads and not on a lane of its own: a third lane would take the runs past 12, and behind the dirty reads a `+N` would wait up to 10s per place ahead of it.
  The place's refs are still drawn with the list and not before it: drawing them first would redraw the window twice for every look that changed something, to save at most 5s where a list cannot finish.
  The checkouts a place knew are kept only for the same repo (`gitInfo`): the same folder can come to be in another one.
- 2026-11-24 (Checkpoint D ship fixes): How Claude Code is started is asked again at the `+`'s click.
  This replaces "so the click opens the dialog at once" in the Task 9 entry above.
  The answer was learned once and never again, so a change to `programs.json` was ignored by the `+` until the mod reloaded, while the + menu, which asks each time it opens, followed it at once.
  The app keeps its answer for a minute: measured from a throwaway mod, since deleted, 310ms for a new answer and none for a kept one.
  When the app cannot answer, or not within 1.5s (`ASK_LIMIT`), the agent is started as learned, as the + menu falls back to the last list it knew.
  A dialog that opened seconds after its click would open over something else.
  When the answer has no Claude Code to start, no dialog opens and the `+` goes.
  One ask runs at a time, so a second click while it runs opens no second dialog, and a space closed meanwhile opens none: the dialog would go by the home folder.
  While the table names nobody for the `+` to start it is asked again once a minute, as it is until it first answers, so a `run` set right in `programs.json` brings the `+` back.
- 2026-11-24 (Checkpoint D ship fixes): `worktreeAgent` takes a `run` only when it is a list of words whose first names a program.
  It is handed on as a command and its arguments.
  The app's types promise as much; the table can be changed by hand in `programs.json`.
  An entry with no name is called Claude Code in the `+`'s tooltip.
- 2026-11-24 (Checkpoint D ship fixes): Known and left as it is: a count the list gets wrong.
  A worktree whose folder was moved and linked back from its old path is listed under the old path while its place answers with the new one, so it counts as not open until `git worktree repair` is run.
  Counting a place by its live folder would help only if the terminal reports the old path, which is not known.
  A locked worktree on a drive that is unplugged is never marked for pruning by git, so it stays counted, and the shipped dialog offers it the same.
  A folder name with a line break in it, or a worktree entry written into the repo's folder by hand, can add to the count or take from it.
  A listed path is only compared and counted: it is never an argument, never read or written and never drawn.
- 2026-11-24 (Checkpoint D ship fixes): Answered without a change.
  The `+` is safe to click: the shipped dialog takes its repo and machine from the same place the card shows, and does nothing until a branch is typed and confirmed.
  A space whose id is `__proto__` would break the card's color lookup; it takes a terminal labelled so by hand, the code is the shipped `spaces` mod's line for line, and it is left as shipped.
  The chip and the `+` are reached by pointer only, as every control of the shipped sidebar is, and no key or palette entry opens the worktree dialogs in this build; both dialogs are still reached from the space menu and the + menu as well.
  Line ends other than a line feed are not read, by `checkout` and the shipped dialog alike: git writes line feeds on every system.
- 2026-11-24 (Checkpoint D ship fixes): The unit tests gained the cases the coverage analysis found missing by changing the code one step at a time and running them.
  A checkout inside another, a folder name too long or too oddly spaced to draw, a repo's cards with another repo's between them, and a list known to be empty before a later one: each change that had passed now fails a test.
  The last pins a rule and not a fix: a list with nothing in it is an answer, as for a submodule's repo with no worktree.
  Also a list without its last blank line, the repo's own checkout kept first, a prunable mark with no reason, and no list at all.
  Changes that still pass are ones no real `git worktree list` output tells apart.
- 2026-11-24 (Checkpoint D ship fixes): `checkouts` in `model.js` is now `checkoutsAfter`, no longer one letter from `checkout`, and `namesAsked` in `main.js` is `agentsAsked`, since it times the whole answer.
  The chip's and the `+`'s comments say why their release stops too: the card would take one that ends a drag as a drop on it.
- 2026-11-24 (Checkpoint D ship fixes): A fresh `agent-skills:code-reviewer` then read the fixes and asked for changes: 2 required, 6 optional, nits.
  Required: the first form of the drag's end read `pressed_button` in the card's own move handler, where a build that did not report it would have undone every click, and a second click on the `+` during its ask opened a second dialog.
  Both are fixed as the entries above now say, and the optional findings were taken, except the wheel handler and drawing the refs before the list, answered above.
- 2026-11-24 (Checkpoint D closing): The scratch checkouts were removed with `git worktree remove`, not through the shipped Remove worktree action the testing strategy names.
  That action is a dialog, nothing here can drive the pointer, and the whole scratch repo was deleted in the same step.
- 2026-11-24 (Checkpoint D closing): The app updated itself to 0.1.18 during this work, so assumption 1 holds for the clones and no longer for the shipped mods.
  The re-diff under Keeping the clones current, run against 0.1.18, shows the shipped layout `main` unchanged and the changes below, none of them taken into the clones.
  In `spaces`: a repo's name read from a hidden bare repo (`<project>/.bare`), a whole leading emoji kept as the avatar, and the repo and branch tail hidden when it matches the name without its emoji.
  In `agents`: a title's leading emoji kept by `clean`, a kept sub-agent showing its own status, a helper's done no longer pulling a working parent out of Working, and the narrow rail's row rounded and lit when focused.
  The `clean` change is the title rule `tellingTitle` in `model.js` copies by hand, so the cards and the shipped agents list now differ on a title that starts with an emoji.
  The spec keeps the rail "as shipped"; it is as shipped in 0.1.16.
  Taking these changes is new work with its own tests and review, left for a decision.
- 2026-11-24 (Checkpoint D ship): The README keeps one line on the clones and links here, at the owner's request to keep it high level.
  The re-diff steps first written into the README's Layout section are now under Keeping the clones current.
- 2026-11-24 (Checkpoint D ship): Fresh code review, security audit and test passes read the closing change and found nothing critical or required.
  Taken from them: the layout comparison writes no temp file, the re-diff also compares each `mod.json` and lists the shipped mod folders, and what is left open is listed under Open questions.
- 2026-11-24 (clone upkeep): Keeping the clones current is now a pointer to the [clone upkeep spec](../clone-upkeep/SPEC.md), which took Herdr 0.1.18 into the clones.
  Its tracked snapshots replace the re-diff from commit `9a7be8c`, so the commands that stood here are gone, and the note that no test ties `tellingTitle` to the agents list went with them.
  Open questions 3 and 4 are closed by it; this spec stays done.
- 2026-11-29 (card sidebar v2, usage readout): The out of scope line on cost, rate limit and lifetime token totals points at the [card sidebar v2 spec](../ranch/SPEC.md), which takes in the rate limits Claude Code's status line names.
  Cost, token totals and lifetime totals stay out of both.
- 2026-11-30 (card sidebar v2, owner's ruling): `~/.claude/statusline.sh` prints the model, the agent when one is named, and the effort, and no more, from here on and writes the context feed as it did, but for one rule: an input that is not one JSON value removes the terminal's feed ([card sidebar v2 spec](../ranch/SPEC.md), decisions log).
  What this spec says of the printed line, its `sev_color` ramp, success criterion 7's 2 points of it and criterion 8's byte-identical output, stands as checked on 2026-11-24 and describes the script as it was then; the bands keep the ramp's two colors.
- 2026-11-30 (card sidebar v2, worktree groups): The "Space card" section is superseded by the [card sidebar v2 spec](../ranch/SPEC.md#space-card-spaces-cards), whose cards are two lines and fold a repo's worktree spaces into its card, and open question 5 is closed by that spec's check list, which takes in every hand check left open here.
  This spec stays done.
- 2026-12-02 (ranch, the rename): from 2026-12-02 the layout is `ranch`, `layouts/ranch.json`, and the card sidebar v2 spec is the [ranch spec](../ranch/SPEC.md), at `docs/ranch/`.
  Each line of this spec an agent acts on from now on names `ranch`; its dated lines keep `cards` as written, and their links to the old folder point to `docs/ranch/` with their text kept.
  This spec keeps `Status: done`.
- 2026-12-03 (Ranch, the capital): from the capital of 2026-12-02 the layout is `Ranch`, `layouts/Ranch.json`, so Settings names it "Ranch", and the spec of the layout and its setup is the [Ranch spec](../ranch/SPEC.md), still at `docs/ranch/`.
  Each line of this spec an agent acts on from now on names `Ranch`; its dated lines keep `ranch` as written, as they keep `cards`.
  This spec keeps `Status: done`.
- 2026-12-08 (Ranch, Neovim in place of the panels): by the 2026-12-07 amendment of the [Ranch spec](../ranch/SPEC.md), the layout's right panels are gone and its tab bar is `tabs-nvim`, a clone of the shipped `tabs`: the Files and Changes buttons, two keys and a Cmd-click on a file's path lead to a Neovim of the tab, at the right of its panes.
  The Layout section's line that has the tab bar and the right panels unchanged gets one line under it saying so, and no dated line of this spec is changed.
  This spec keeps `Status: done`.
- 2026-12-28 (Ranch, one look): by the 2026-12-28 amendment of the [Ranch spec](../ranch/SPEC.md) the two warning colors of the context readout are the theme's own, and the function that gives them is `band`, which names a theme color, in the place of `bandColor`, which gave one.
  Its thresholds are as they were, and so are its copy in `spaces-cards` and the test that holds the two files to each other.
  The Context readout section gets one line saying so, and no dated line of this spec is changed.
  This spec keeps `Status: done`.

## Open questions

1. ~~**`HC_TERMINAL_ID` inheritance.**~~
   Settled 2026-11-23 in plan task 3: it is inherited, see the decisions log.
2. ~~**Unit test files inside mod folders.**~~
   Settled 2026-11-22 in plan task 2: they stay in the mod folders, see the decisions log.
3. ~~**Take Herdr's 0.1.18 changes into the clones.**~~
   Settled 2026-11-24 in the [clone upkeep spec](../clone-upkeep/SPEC.md#the-first-run-0116-to-0118): the four `agents` changes and the hidden bare repo name are taken, the avatar and tail changes are skipped, and `tellingTitle` keeps a leading emoji as the agents list does.
4. ~~**A test tying `tellingTitle` to the agents list's title rule.**~~
   Settled 2026-11-24 in the [clone upkeep spec](../clone-upkeep/SPEC.md#tying-test): `model.test.js` compares the three regexes `model.js` copies with the literals in `agents-context/main.js`, and `clone.test.js` ties those lines to the `agents` snapshot.
5. ~~**Hand checks.**~~
   Settled 2026-11-30 by the [card sidebar v2 spec](../ranch/SPEC.md#testing-strategy): its pointer and key checks and its restart checks take in each check listed under Checkpoint D in [plan.md](plan.md), cold start among them, and run them by `drive.sh`, with no person at the window.
   Two of them are not passed there, as its decisions log of 2026-11-25 has it: a second click on the `+` while the first is asking, its check 14, cannot be driven and is not run, and the pointer leaving the window straight off a card, its check 15, fails as an app limit.
