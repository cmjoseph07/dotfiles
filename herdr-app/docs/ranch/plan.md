# Implementation plan: Ranch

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
This plan amended 2026-12-02 to match it: Phase E, the rename, with Tasks 26 to 32 and Checkpoint E, and Phase F, WSL, with Tasks 33 and 34 and Checkpoint F.
The owner's edit of `settings.json` is on `main` already, as a commit of its own, `7226eb4` of 2026-12-02, made and pushed before the rename, so two of the amendment's three commits are still to make (spec decisions log).
The Windows proof's box, in Checkpoint F, stays open until the first herdr-app release that reads the `wsl` key.
The plan's amendment approved 2026-12-02, with its twelve points each as proposed (spec decisions log): the scratch Herdr's block was tried on stubs in bash and in zsh that day, and its first run against a second Herdr is Task 26.
The amended plan reviewed 2026-12-02 by a fresh reviewer: ten findings, none critical, each fixed here, and the scratch Herdr's block tried again on stubs as it now stands (spec decisions log).
Tasks 26 to 32 built 2026-12-02, build approved the same day: the scratch proof's gate met, this Mac on `ranch` with its three clicks, `layouts/cards.json` gone, the sweep and the move done, and the documents' lines sorted (spec decisions log); the spec's lines 26 and 805 stay as written, the build's other calls stand, and its extra scratch in `$TMPDIR` goes at Checkpoint E.
Checkpoint E's test step run 2026-12-02, approved the same day: the unit loop, the load check, `shellcheck` and the status pass, the first grep and the link check print nothing, the second grep is read line by line over the six documents, this Mac is on `ranch` with its three clicks, and one readout capture is staged, settled and removed (spec decisions log); at the owner's word success criteria 9 and 21 and the clone upkeep line of Changes take `ranch`, and the readers' other calls are left.
The capital, `Ranch` for `ranch`, grilled 2026-12-02 at the owner's word after the test step, the shared understanding confirmed the same day: folded into Checkpoint E before its review, as Tasks 35 to 38, with the test run again (spec decisions log).
The spec's amendment for the capital approved 2026-12-02 as written, with what the spec step filled in (spec decisions log); this plan gains Tasks 35 to 38 in Phase E at the plan step, and Checkpoint E's test runs again after them.
This plan amended 2026-12-03 to match it: Tasks 35 to 38 in Phase E, after Task 32 and before Checkpoint E, the scratch proof of case that picks the move, this Mac's move to `Ranch`, the sweep outside the documents and the documents' lines by the third grep, with the two done specs' new entries.
Checkpoint E's test boxes are unticked, so its test runs again, and its commit reads `refactor(herdr-app): rename the cards layout to Ranch`.
The scratch Herdr's block gains the proof of case, run with `WAY=1` or `WAY=2`, tried on stubs in bash and in zsh at the plan step (Lines the spec leaves to this plan).
The amendment reviewed 2026-12-03 at the plan step by a fresh reviewer: four required findings, three optional and three nits, each fixed here, and the block tried again on stubs as it now stands.
The plan's amendment for the capital approved 2026-12-03, with the owner's answers to its two points (spec decisions log): the click on the sidebar decides no way and is said at each read, and no test holds the case of the file's name, as the third grep is the check.
Tasks 35 to 38 built 2026-12-03, build approved the same day: the scratch proof of case picked the clone through `ranch-move`, this Mac is on `Ranch` with its three clicks and Settings names its tile "Ranch", the sweep outside the documents is done, and the documents' lines are sorted by the third grep (spec decisions log); at the owner's word Phase E's heading takes `Ranch` and the clone upkeep spec's link on the `usage` block calls the spec the Ranch spec.
Herdr updated itself to 0.1.19 after the move, and the uptake that the loop's one skip in `upstream` names is the owner's to start (spec decisions log, Task 36).
Checkpoint E's test step run again 2026-12-03, approved the same day: the unit loop, the load check, `shellcheck` and the status pass, with the one skip in `upstream` as it stands, the first grep and the link check print nothing, the second and third greps are read line by line by three fresh readers, this Mac is on `Ranch` with its three clicks, Settings > Look names the layout "Ranch", marked "In use" where 0.1.19 draws no check, and one readout capture is staged, settled and removed (spec decisions log).
At the owner's word the Risks row on the layout's file and the scratch Herdr's `shows` comment take `Ranch`, the two done specs' undated links to the Ranch spec call it so, and the readers' other calls are left.
Checkpoint E's review step run 2026-12-03, approved the same day: no critical and no required finding, one optional and two nits, each fixed or answered, then a simplification pass; no dated line changed by more than a link's path but four of the spec's amendment lines, each by its approved amendment (spec decisions log).
Checkpoint E's ship step run 2026-12-03: the three reviews (code, security, tests) found nothing critical, high or required, and the unit loop, the load check, `shellcheck`, the status pass, the first grep and the link check pass on the committed files (spec decisions log).
Checkpoint E shipped 2026-12-03 as one commit on `main`, not pushed, `.audit/` left out: Phase E is done, and the reviews' lower findings wait on the owner's answer.
The ship approved 2026-12-03, with the owner's answer: the reviews' lower findings are closed as recommended, logged and left, with no new task (spec decisions log).
Tasks 33 and 34 built 2026-12-03, build approved the same day: the `wsl` key is `settings.json`'s last, its diff the key alone, and this Mac's status and window are as before; Herdr 0.1.20's zoom writer writes the file again in its own order with or without the key, shown on the committed file, so at the owner's word the key is committed alone and the rewrite left; the README has its Windows note, and the link check prints nothing (spec decisions log).
herdr-app v0.1.19 is the first release that reads the `wsl` key, so the Windows proof's box waits for the owner on Windows alone, and the lines that waited for a release name it (spec decisions log).
Checkpoint F's test step run 2026-12-03, approved the same day: the unit loop, the load check, `shellcheck` and the status pass, with the one skip in `upstream` as it stands, the shot is read at full size with no zoom key pressed, the first grep and the link check print nothing, the second and third greps add no line that names the layout, `jq -r .wsl` prints `Ubuntu`, the two diffs hold the key and the note alone, `7226eb4` is the file's last commit and names it alone, and `wezterm/`, the `herdr-wsl` grep and `hc machine ls` are as before (spec decisions log).
Checkpoint F's review step run 2026-12-03, approved 2026-12-04: no critical and no required finding, three optional and four nits, each fixed or answered, then a simplification pass; three undated lines of the spec name v0.1.19 now, and the proof's box reads `git status` after it, as Herdr's setup screen can write `settings.json` (spec decisions log).
Checkpoint F's ship step run 2026-12-04: the three reviews (code, security, tests) found nothing critical, high or required, and the unit loop, the load check, `shellcheck`, the status pass, the first grep and the link check pass on the committed files (spec decisions log).
Checkpoint F shipped 2026-12-05 as one commit on `main`, not pushed, its scratch removed at the owner's word: the plan is done but for the Windows proof's box, and the reviews' lower findings wait on the owner's answer.
The ship approved 2026-12-05, with the owner's answer: two of its findings, the Windows proof's check of the distro's name and a comment on the Commands block's zoom lines, are closed as Task 39, with its own commit, and the rest are left (spec decisions log).
Task 39 built 2026-12-07, build approved the same day: the Windows proof's box and the spec's Windows section read `wsl -l -q` before the proof and `git diff -- herdr-app/settings.json` after it, the Commands block's zoom lines carry their comment, no line of either document is changed or removed, and `settings.json` is as committed (spec decisions log).
Task 39's test step run 2026-12-07, approved the same day: the link check, in bash and in zsh, and the first grep print nothing, the second and third greps add no line that names the layout, `git diff` holds additions alone, the proof's box and the spec's Windows section read as built with the `git status` line kept, no comment in a block holds a `'`, and `settings.json` and `README.md` are as committed (spec decisions log).
Task 39's review step run 2026-12-07, approved the same day with its fixes: no critical and no required finding, four optional and three nits, each fixed or answered, then a simplification pass; the spec's Windows section names the screen that cannot reach WSL, the proof's box ends at "prints nothing", and the task's description and acceptance read as the box does (spec decisions log).
Task 39's ship step run 2026-12-07: the three reviews (code, security, tests) found nothing critical, high or required, `git diff` held additions alone before the ticks, the link check, in bash and in zsh, and the first grep printed nothing, and `settings.json` and `README.md` are as committed (spec decisions log).
Task 39 shipped 2026-12-07 as one commit on `main`, not pushed, with the spec and this plan alone: the plan is done but for the Windows proof's box, the reviews' lower findings are logged and left unless the owner asks, and the task's scratch stays in `$TMPDIR` until the owner's word.
The ship approved 2026-12-07, with the owner's answer: the reviews' lower findings, the one medium among them, are logged and left with no new task, and at the owner's word `main` is pushed, with the commits of Checkpoint E, Checkpoint F and Task 39, and the task's scratch is removed from `$TMPDIR` (spec decisions log).
Neovim in place of the Files and Changes panels went straight to the spec on 2026-12-07, with no grill, and the spec's amendment was approved the same day (spec decisions log); this plan gains its three phases at the plan step.
This plan amended 2026-12-07 to match it: Phase G, `nvim-config`, with Tasks 40 to 46 and Checkpoint G, Phase H, `nvim-pane`, with Tasks 47 to 52 and Checkpoint H, and Phase I, `nvim-entry`, with Tasks 53 to 57 and Checkpoint I.
Task 40 shows the nine things of spec assumption 22 in scratch before anything is built on them.
The plan step found five things the spec does not say, each put to the owner (Open questions 15 to 25): `drive.sh` has no Cmd-click, the clone upkeep's drift test holds every clone to one version and counts every shipped file of a mod, the repo's `.gitignore` hides `nvim/lua/herdr/`, `nvim-pane` has no button and no key of its own, and a link rule's pattern may not be able to leave endings out.
The amendment reviewed 2026-12-07 at the plan step by a fresh reviewer: eight required findings and four optional, each fixed here or put to the owner, and the lines of a scratch Neovim tried again as they now stand.
The plan's amendment approved 2026-12-07, with the owner's answer to its eleven points, Open questions 15 to 25, each as proposed (spec decisions log); three lines of the spec are corrected to match.
Tasks 40 to 46 built 2026-12-07, build approved the same day: eight of the nine things hold and the fifth does not, so a Neovim's pane goes at the right of the pane that has the keyboard; a close does not end a hidden Neovim, so the mod sweeps, at the owner's word; `drive.sh` has `cmdclick`; `nvim/` installs as pinned on scratch data, with the rule for the retired folder now `/herdr/`; the `herdr` module has `go`, `open` and the title, with 13 and 30 cases, each task's red before its green; the two documents have their lines; and the lines of "A scratch Neovim" are as Task 41 left them (spec decisions log).
With the approval, the owner's answers: the link rule is `.`, every file, and the handler passes pictures, PDFs, archives and media (Open question 25); the two things Task 40 left, `layouts/.state/nvim-proof.json` and `data/nvim-probe/`, are removed (Open question 21); and the build's readings of `open` and of `go` stand.
One thing waits on the owner before Task 50: what a hide does when Neovim's pane is its tab's only pane, as a park then closes the tab (Phase H's note).
Checkpoint G's test step run 2026-12-07, approved the same day: on a fresh scratch Neovim the 41 plugins install as pinned, both `cmp` are silent, the health check names no error, the two test files pass with 13 and 30 cases, and the format check and the `grep` for AI helpers print nothing; the unit loop, the load check, `shellcheck` and the status pass, with the one skip in `upstream` as it stands; the first grep and the link check, with `nvim/README.md` named, print nothing, and the second and third greps add no line that names the layout; `diff -r` of the base and `nvim/` names this work's files alone; and spec success criteria 39 and 41 are met, and 40 but for the commit that tracks the folder (spec decisions log).
With the approval, the owner's answer: the install line builds `markdown-preview.nvim` again in its third start, as the first start ended that build half way (Lines the spec leaves to this plan).
Checkpoint G's review step run 2026-12-07, approved the same day: no critical finding, five required, six optional and seven nits, each fixed or answered, then a simplification pass; `open` and `go` end Insert mode, a control character of a name no longer reaches the terminal through the title, the module's test keeps its state in its scratch folder, `open` fails for what is no file there, the title hears four events, and the two test files pass with 13 and 40 cases (spec decisions log).
Checkpoint G's ship step run 2026-12-07: the three reviews (code, security, tests) found nothing critical and two things high or required, each fixed tests first before the commit: `open` ran a name that begins `term://` when the path came from `dir` and a file of that name was there, and the module's test left a Neovim running when one failed as it started; on a fresh scratch Neovim the lines of "A scratch Neovim" then pass, with 13 and 41 cases, `diff -r` of the base and `nvim/` names this work's files alone, and the two files of the config are the base's bytes (spec decisions log).
Checkpoint G shipped 2026-12-07 as one commit on `main`, not pushed: `nvim/` is tracked, Task 41's base and each scratch Neovim are removed, spec success criteria 39 to 41 are met, and the reviews' lower findings are logged and wait on the owner's answer.
Checkpoint G's ship approved 2026-12-07, with the owner's answer: two of its findings are carried into Phase H, what a caller of `--remote-expr` sees of a failure to Task 49 and the title of a long name with a `%` to Task 50, and the rest are logged and left with no new task (spec decisions log).
The owner's answers of 2026-12-08, before Task 50: a hide of a Neovim that is its tab's only pane gives a toast and the pane stays, and a Neovim with no shell pane beside it is shown in its own folder (spec decisions log).
Tasks 47 to 52 built 2026-12-08, build approved the same day: `tabs-nvim` is the shipped `tabs` of 0.1.20 with its imports and one command loop, its rules in `model.js` with 126 cases and its herdr calls in `nvim.js`; each press of Tasks 49 to 51 is seen live by the mod's two commands in a capture on a scratch layout, the two lone cases among them; a press at work is marked before its first wait, found and shown live before its fix; the title of a long name with a `%` is whole, and its failure path runs once; the upkeep document takes the third clone, with 203 cases in `upstream`; the unit loop passes for six folders and the load check for four mods, and `Ranch.json` is the same bytes (spec decisions log).
With the approval, the words of the six toasts the spec did not have and the one look a second in `nvim.js` stand as built; the usage fix of the same day, kept at the owner's word, waits for a commit of its own.
Checkpoint H's test step run 2026-12-08, approved the same day: the unit loop passes for six folders and the load check for four mods, with `shellcheck`, the status, the first grep and the link check clean, and the second and third greps with no line that names the layout by an old name; on a fresh scratch Neovim the 41 plugins install as pinned, both `cmp` are silent, the health check names no error, and the two test files pass with 13 and 44 cases, on HEAD's pins too; each press of Tasks 49 to 51 is seen again on the final code by the mod's two commands in a fresh capture, the two lone cases among them; of 40 mutations one passed every case, a Neovim that did not answer looked at before one that is lost, and a new case holds it, so the mod's folder has 127; `diff` of the shipped `tabs/main.js` shows the imports and the command loop alone, `Ranch.json` is the same bytes, and every scratch thing is removed (spec decisions log).
With the approval, the owner's answers: the new case stays, and `nvim/lazy-lock.json`, which the owner's `:Lazy` wrote that day with six pins moved, waits for a commit of its own, outside Checkpoint H's.
One thing waits on the owner: `herdr-app check` warns of timers stranded by a reload in `spaces-cards` and `agents-context`, which no phase of this plan made, fixed now or as a task of its own.
Checkpoint H's review step run 2026-12-08, approved the same day: a fresh code reviewer found nothing critical, four things required and five optional; the four and one optional are fixed tests first and seen live in a fresh capture, a wait held to the clock, a case for another tab's zoom, no pane kept while a press is at work, a step that ends badly said in a toast, and a press that opens no pane and takes no keyboard once its tab is left; `model.test.js` holds 137 cases, the unit loop passes for six folders and the load check for four mods, `diff` of the shipped `tabs/main.js` is as the test step read it, `Ranch.json` is the same bytes, and every scratch thing is removed (spec decisions log).
With the approval, the owner's answers to its four points: a Neovim whose socket refuses with its process alive is logged and gets no task; a hidden Neovim that does not answer gets its pane, as Task 58, before Task 53; the clone's `clone.test.js` comes with Task 53; and the usage fix's commit lands before Checkpoint H's.
Checkpoint H shipped 2026-12-08 as one commit on `main`, not pushed: the ship's three reviews (code, security, tests) found nothing critical, and nothing high or required in the code or its security; the tests review has two things high, `nvim.js` with no test of its own and the words it reads of a real Neovim held by none, proposed for Task 58 and waiting on the owner's answer with the lower findings; the commit is the code the review step left, the unit loop passes for six folders and the load check for four mods, the two test files pass on a fresh scratch Neovim at HEAD's pins, and nothing of a check is left (spec decisions log).
Checkpoint H's ship approved 2026-12-08, with the owner's answer: the commit is `e2f747d`; three of its findings are carried into Task 58, a test of `nvim.js` of its own, the words the mod reads asked of a real Neovim, and a Neovim that still runs never ended as lost, which takes the place of the review step's answer on a refusal; and the rest are logged and left with no new task (spec decisions log).
Tasks 58 and 53 to 57 built 2026-12-08, build approved 2026-12-09: `nvim.js` has a test of its own, written first, with 68 cases, and a Neovim that still runs is never ended as lost, a hidden one that does not answer given its pane; the two buttons, the two keys and a Cmd-click on a file's path lead to the tab's Neovim, each seen by `drive.sh` in a capture, and the clone's bar is the shipped bar to the pixel but for a dim button's color; `Ranch.json` is changed in its three places alone and `keys.json` in its two lines; `open` no longer fails at a swap file an ended Neovim left, found by a click and fixed tests first; the upkeep document, the card sidebar spec and `README.md` have their lines; the unit loop passes for six folders, with 261 cases in `mods/tabs-nvim`, the load check for four mods, and of 108 mutations one passes every case, which changes nothing that can be seen (spec decisions log).
With the approval, the build stands as built: the two keys stay in `global`, `svg` passes as a picture, a link from a tab that is not shown passes, and the click is handed to the shown tab bar through the mod's storage, with `link.test.js` beside `link.js`.
Checkpoint I's test step run 2026-12-09, with restart check 4 on 2026-12-10 after the owner's go-ahead, approved 2026-12-10: the unit loop passes for six folders and the load check for four mods, with `shellcheck`, the status, the first grep and the link check clean, and the second and third greps with no line that names the layout by an old name; the lines of the spec's Commands for the amendment read as they should; on a fresh scratch Neovim the 41 plugins install as pinned, the health check names no error, and the two test files pass with 13 and 50 cases, on HEAD's pins too; pointer and key checks 18 to 30 pass by `drive.sh` on `Ranch` in a capture, with a shell's pane standing in for an agent's in check 21; states 14 to 19 are captured and read, the clone's bar and the shipped bar the same to the pixel but for the dim; of 244 mutations 235 failed a case, six more fail one of five new cases, so the mod's folder has 268, one changes nothing, and two are rules put to the owner; restart check 4 passes, with nothing named `-edited` and `workspace.panels` as it was; and every scratch thing is removed (spec decisions log).
With the approval, the owner's answers to its five points: the explorer's column that stays narrow after a narrow window is fixed before the review, tests first; control characters U+0080 to U+009F are refused as the others are; a name as `a..png` passes on as a picture; the five new cases of `model.test.js` stay; and the shell's pane of check 21 stands for an agent's.
The first three are Task 59, built before Checkpoint I's review, and its Verify stands for a second test step of what it changes, so three stops are left: Task 59's build, the review and the ship.
Task 59 built 2026-12-10, build approved the same day: the explorer's column is given the columns a screen gains first, up to the width it is meant to have, the cause found by a probe before the fix, a window of fixed width that Neovim squeezes and never widens again, seen again first in `nvim/tests/herdr.test.lua`, which passes its 60, and live by a Finder window tiled beside Herdr's, 40, 23 and 40; U+0080 to U+009F are refused by `vimString` and by the link decision, and `a..png` passes on, with B13 and C09 changed back each failing a case and a Cmd-click on `./a..png` opening Preview; the unit loop passes for six folders, with 274 cases in `mods/tabs-nvim`, and the load check for four mods (spec decisions log).
With the approval, the owner's answers to its three points, each a yes: the fix of `mods/usage/statusline.test.js`, whose limits reset on the fixture's day and failed the unit loop from 2026-12-10 on, is a commit of its own, before Checkpoint I's; the part of `nvim/README.md` on the column stays; and `..png` passes as a picture, as built.
Two stops are left: the review and the ship.
Checkpoint I's review step run 2026-12-16, approved the same day: a fresh code reviewer found nothing critical, four things required, two optional and three nits, and all but one nit are fixed, tests first, and seen live in a capture, by three Cmd-clicks of `drive.sh` too; a shell that stands where a Neovim was lost is left when it is a person's by now, the window of a linked file has the options of its type, a line taken for a modeline no longer keeps a file from opening, the explorer's column keeps its width in each of the 344 pairs tried, and tests hold the layout's three places and the link rule; the unit loop passes for six folders, with 293 cases in `mods/tabs-nvim` and 205 in `upstream`, the load check for four mods, and the two test files of `nvim/tests/` with 13 and 75 cases, on HEAD's pins too; `Ranch.json` is as the build left it, and every scratch thing of the step is removed (spec decisions log).
With the approval, the owner's answers to its two points, each a yes: the press table's changed row for a lost Neovim stands, and Checkpoint I's commit carries `upstream/drift.test.js` and `upstream/move.test.js` too.
One stop is left: the ship.
Checkpoint I's ship step run 2026-12-16 and 2026-12-17: three fresh reviewers (code, security, tests) read the checkpoint's diff, and the code and tests reviewers found six things required and one optional, each fixed tests first before the commit: a float left over what a call shows, which-key's wait that hid a call's events, Visual and Operator-pending mode left on, a lost Neovim's shell read before the ping, a test that Noice's own check made fail, the link rule held by no test, and `lone` held by none (spec decisions log).
The security reviewer found one thing critical, outside this commit's files: a Cmd-click on a path in a file tree somebody else wrote runs code of that tree by four routes of the Neovim and git config, as a file opened there by hand does; at the owner's word of 2026-12-17 it is a known risk for this local commit, hardening that config is the next task, and the lower findings of all three reviews are logged and left, with no new task (spec decisions log).
A test of `nvim/tests/herdr.test.lua` that failed on a first run after a fresh install is fixed at its two causes, and the install line of "A scratch Neovim" now installs the language servers of mason-lspconfig, so a test installs nothing and reaches no network (spec decisions log).
Checkpoint I shipped 2026-12-17 as two commits on `main`, not pushed: `mods/usage/statusline.test.js` alone, then the checkpoint's; the unit loop passes for six folders, with 295 cases in `mods/tabs-nvim`, and the load check for four mods; the two test files of `nvim/tests/` pass with 13 and 82 cases as the first run on a fresh scratch Neovim at HEAD's pins, with mason the same after, and on the owner's pins too; the plan is done but for the Windows proof's box, and nothing of a check is left (spec decisions log).
The hardening of the Neovim and git config against a file tree somebody else wrote was grilled 2026-12-21, the shared understanding confirmed the same day: an amendment of the spec and of this plan, in no new folder (spec decisions log).
The spec's amendment approved 2026-12-22 as written, with its open questions 14 to 16 each as proposed (spec decisions log); this plan gains its two phases at the plan step.
This plan amended 2026-12-22 to match it: Phase J, `harden-routes`, with Tasks 60 to 72 and Checkpoint J, and Phase K, `harden-rest`, with Tasks 73 to 81 and Checkpoint K, each phase with its own commit, not pushed.
Task 60 shows the five things of spec assumption 25 before anything is built on them, and Task 62 shows the five routes live, with each canary written, before the first fix.
The plan step found seven things the spec does not say, each put to the owner (Open questions 26 to 32): this file's ten Markdown lint findings are of four kinds and not of two, the tree's `prettier` has to pass its text on for one save to show two routes, the cases of the closed states come in Phase K for the fixes of Phase J too, `init.lua` has to run `lua/harden.lua` by its path and not by `require`, the format check takes the config's Lua whole, the one key of `git/config` needs its section's line, and Phase K changes each file a route's fix lives in, so the five routes are clicked once more at Checkpoint K.
The blocks of a hostile tree and the line of a scratch copy were tried that day in `/bin/bash` and in `zsh -f`, on stubs and on scratch folders, with no Herdr space made, no click sent and no Neovim started (Lines the spec leaves to this plan).
The plan's amendment reviewed 2026-12-22 by a fresh reviewer: nine required findings, five optional and five nits, each fixed here or put to the owner, and the trials run again on the blocks as they now stand, 110 cases and thirteen in each shell.
Its sixth finding is of lua_ls itself: the installed server takes either answer to its request to trust a plugin, its No among them, for a yes, and loads the plugin, so only an answer of no item refuses (Task 74).
The plan's amendment approved 2026-12-22, with Open questions 26 to 32 answered as proposed (spec decisions log); the two findings of MD033 were closed at that approval, by a code span, and one of MD038 is left, as dated evidence.
Tasks 60 to 72 built 2026-12-22, build approved the same day: each of the five things of assumption 25 holds; the harness is `nvim/tests/scratch.lua`, and `herdr.test.lua` has its 82 names; the five routes were shown live with each canary written before the first fix, and are closed live after the last, with `canary/` empty from the first click to the last; `harden.test.lua` has 12 cases, each fix's case seen red first, and each of the ten fixes taken out alone in a scratch copy turns one red; nothing is committed, and Checkpoint J's test step is next (spec decisions log).
Two things are open with the owner from that build: the three names `herdr.test.lua` makes in one `pairs` loop are printed in an order that differs from run to run, so a compare of the names in their order fails at some runs, and markdownlint-cli2 0.25.0 has `--no-modules`, which the spec's table does not have.
Checkpoint J's test step run 2026-12-22, approved the same day: on a fresh scratch Neovim the 41 plugins install as pinned, both `cmp` are silent, the health check names no error, the three test files pass with 13, 82 and 12 cases, the 82 names those Task 61 kept as a set, and the format check prints nothing; the unit loop passes for six folders and the load check for four mods, with `shellcheck`, the status and the look for `*.error` files clean; the tracked git config read as the global one prints `explicit`, and the `git diff --stat` to `bac0462` prints nothing; checks 31 to 35 stand as Tasks 62 and 72 ran them, with no file of a fix written since; success criteria 55 to 64 and 69 to 71 are read against the decisions log, and 75 waits for the ship; and the scratch Neovim is removed (spec decisions log).
The approval was one word and answered neither of the two things open from the build, so both stay open, each with what the test step recommends; the review is next.
Checkpoint J's review step run 2026-12-23, approved the same day: a fresh reviewer found nothing critical, one thing required and six optional; the generic guard holds a program by each tool's command too, `markdown-toc` runs in the pinned folder with a case of its own, the harness has lazy.nvim fetch nothing, four of the five simplifications are made, and the spec's tree says what holds with Phase K alone; the three test files pass with 13, 82 and 13, and the format check prints nothing; checks 31 and 32 ran once more, green, as `lua/plugins/markdown.lua` changed after Task 72; the flake of `herdr.test.lua` is diagnosed, the network and no timing, and its two fixes are a bug fix of their own after this checkpoint's ship; nothing is committed, and the ship step is next (spec decisions log).
Checkpoint J's ship step run 2026-12-23: three fresh reviewers (code, security, tests) read the checkpoint's diff; one thing critical is this phase's own, the linter's pinned folder, which had nvim-lint go to it and back by `:cd`, so a working folder named as a command ran it, and it is fixed tests first, by a shell that goes to the config folder, with two cases, each seen red; on a fresh scratch Neovim the three test files pass with 13, 82 and 15, and the format check prints nothing; the leftovers are gone, `ranch-harden-trial` among them; the security reviewer found three routes that neither phase names and that are older than this work, jsonls taken from a tree's `node_modules`, the python3 provider's check, and a `require` in a worker thread, each put to the owner (spec decisions log).
The ship approved 2026-12-23: checks 31 and 32 ran once more, green, on the linter as fixed, with `canary/` empty from the click to the end; the unit loop passes for six folders and the load check for four mods, with `shellcheck`, the status and the look for `*.error` files clean; success criteria 55 to 64, 69, 70 and 71 are read against the decisions log, and 75 as far as the phase goes; the approval was one word, so the three routes and the gap of the generic guard stay open as Open question 33, each as the ship recommends (spec decisions log).
Checkpoint J shipped 2026-12-23 as one commit on `main`, not pushed, the first of the spec's amendment of 2026-12-22; the two fixes of the flake of `herdr.test.lua` come next, as a bug fix of their own, and Phase K after it.
The flake of `herdr.test.lua` fixed 2026-12-23 as a bug fix of its own, each fix red first: `open` gives a file a window of its own where the one Snacks gives holds no file, held by the bodies of four of the 82 cases with no name added or changed, and no Neovim of a case fetches mason's registry, by a note the harness writes into its cache; with the network dead the cut that was red in 9 of 40 runs passes 40 of 40, and on a fresh scratch Neovim the three test files pass with 13, 82 and 15 names, the 82 as a set, and the format check prints nothing; a check of the harness for the network, blink.cmp's own fetch, and where a file goes beside an error's split are put to the owner, and Phase K comes after the commit (spec decisions log).
The fix of the flake approved 2026-12-23 and committed as one commit on `main`, not pushed; the answer was one word and chose no way for the things put to the owner, so they stay open as Open question 34, and Phase K is next (spec decisions log).
Task 73 built 2026-12-24, build approved the same day: the folders before a name two buffers share have each `%` doubled, by a wrap of the function that makes bufferline's own prefix, which stays on at the owner's answer, where the spec's table names a `name_formatter` (Open question 35); the case was red first on the config as it was, with the canary written by the tab line's own draw, and `harden.test.lua` has 16 names; on a fresh scratch Neovim the three test files pass with 13, 82 and 16, the 82 as a set, and the format check prints nothing; the two shots of state 21 are the same to the pixel over the whole pane of the Neovim; Tasks 73 and 78 to 80 are amended for the answer; nothing is committed, and Task 74 is next (spec decisions log).
Task 74 built 2026-12-24, build approved the same day: lua_ls's request to trust a plugin is answered with no item and never shown, by a handler of `window/showMessageRequest` for lua_ls alone that hands every other request on; the case was red first at the choice put to the owner, and `harden.test.lua` has 17 names; the owner's lua_ls is 3.19.2, where the No is a yes, and a scratch Neovim gets 3.19.4, where the No refuses, and the case passes on both; the task's second acceptance line was shown on 3.19.2, on a second scratch Neovim, and on 3.19.4 the case fails under the No by the answer, with no canary (Open question 36); on a fresh scratch Neovim the three test files pass with 13, 82 and 17, the 82 as a set and the 17 three times in a row, and the format check prints nothing; a second way in was found and is not closed, an addon's `config.lua` that lua_ls runs with nothing asked (Open question 37); the approval was one word and chose no way for questions 36 and 37, so each stays as proposed until the owner says; nothing is committed, and Task 75 is next (spec decisions log).
Task 75 built 2026-12-24, build approved the same day: lazy.nvim is handed `local_spec = false`, the one line `nvim/lua/config/lazy.lua` gains against `bac0462`, and a spec for Snacks in `nvim/lua/plugins/harden.lua` names the system's sqlite by its path on macOS alone, asked of `jit.os`, which Snacks asks too; the two new cases were red first on the config as it was, the third passes from the start, as its fix is Task 67's, and `harden.test.lua` has 20 names; the half for another system is held by the case, by a second Neovim told `jit.os` otherwise through a `sysinit.vim` of a folder that `XDG_CONFIG_DIRS` names, with the harness unchanged, so nothing of that half is put to the owner; five mutations in a scratch copy each turn their own case red, the case of the moment alone where the statement of `init.lua` is below its starter's line; the `.lazy.lua` was seen by hand on the scratch Neovim: before the fix Neovim's own question comes, twice in a start, and a file trusted by `:trust` is run with nothing asked, and after the fix it is neither asked about nor read, trusted or not; on a fresh scratch Neovim the three test files pass with 13, 82 and 20, the 82 as a set, the format check prints nothing and the health check names no error and no warning; a case with a canary that is possible and not built, and E1568 in a terminal that nothing answers, were put to the owner, and the approval was one word and chose no way, so each stays as proposed until the owner says (Open question 38); nothing is committed, and Task 76 is next (spec decisions log).
Task 76 built 2026-12-24, build approved the same day: no modeline is read, by `vim.o.modeline = false` in `nvim/lua/harden.lua`, which sets as `:set` does, where the global value alone leaves the file a Neovim is started on with its modeline read, as that file is read into the buffer that was there before the config loaded; the new case was red first on the config as it was, once its file was seen open, and `harden.test.lua` has 21 names; with the fix `herdr.test.lua` failed its one case as written, `got { 0 }, want { 1, true }`, as E518 no longer comes, and the case now raises its error by an autocmd of its own, on `BufReadPost` for its file's path, with its name kept, the count 82 and one hunk of `git diff`; five mutations in a scratch copy: `open` made to keep the error to itself, to give up at it, and to tell it twice each turn that one case red of the 82, the fix made by `vim.go` turns the new case red at the file a Neovim is started on, and with the fix out the new case is red as before it while `herdr.test.lua` passes its 82; on a fresh scratch Neovim the three test files pass with 13, 82 and 21, the 82 as a set, the format check prints nothing and the health check names no error and no warning; what the fix stands on, each buffer's own `modeline`, is carried to Task 78 with what `modelines` at 0 holds there; Snacks' own parser of a modeline, which picks the colors of a preview, and the comment of `nvim/lua/herdr/init.lua` that still names a modeline, were put to the owner, and the approval was one word and chose no way, so each stays as proposed until the owner says (Open question 39); nothing is committed, and Task 77 is next (spec decisions log).
Task 77 built 2026-12-24, build approved the same day: four cases of `harden.test.lua` hold four names a tree chooses that are escaped today, the branch's name and a file's name in the status line, a file's name in the tab line and a file's name in the `herdr` module's title, with no file of the config changed (spec success criterion 67); each asserts first that the name is drawn as text, as `nvim_eval_statusline` gives the line, and then that its canary is not there, and `harden.test.lua` has 25 names; each name is two expressions, the first giving 1, so an escape of a name's first `%` alone fails its case; that each can fail was seen by three looks on the scratch Neovim: the name put in unescaped writes its canary, as Neovim evaluates the line and by Neovim's own draw of the option set by hand; beyond the task, eight mutations on a second scratch Neovim, each escape taken out and each made to double the first `%` alone, each turn their own case red at its first half, and ten runs more pass their 25; on a fresh scratch Neovim the three test files pass with 13, 82 and 25, the 82 as a set, the format check prints nothing and the health check names no error and no warning; after the first of the two edits `harden.test.lua` and the format check ran alone, which the log says; the title's other name, the working folder's last part, which has no case of its own, and the eight mutations, which are on no list of Task 79, were put to the owner, and the approval was one word and chose no way, so each stays as proposed until the owner says (Open question 40); the fifth name of the ship of Checkpoint J stays open with its entry; nothing is committed, and Task 78 is next (spec decisions log).
Task 78 built 2026-12-24, build approved the same day: ten cases of `harden.test.lua` hold the closed states of both phases that could be built, each with what its guard stands on taken away, in a config folder of the case's own, by what its Neovim is told before the config loads, or by a variable it is started with, and `harden.test.lua` has 35 names (spec success criterion 68, but for the two below); seven have code of this task, each case red first: with the shared rules missing markdownlint is run neither for a lint nor at a save, with the config folder gone `markdown-toc` is not run, with no `markdownlint-cli2` on `PATH` Markdown is not linted, with the system's sqlite not loading no other name is tried, with another component before the root's lualine is not set up, with no function of bufferline's to wrap no prefix is drawn, and a request of lua_ls as a warning in words that are not known is dismissed, and each says so once, by a notice or by an error; three needed no code, `lua/harden.lua` missing, the same in error, and the linter's shell with the config folder gone, and are seen red at Task 79, by their mutations; `prettier` out and `local_spec` stand on nothing a case can take away, and have no case; with nothing missing no notice comes, by a look; on a fresh scratch Neovim the three test files pass with 13, 82 and 35, the 82 as a set, the format check prints nothing and the health check names no error and no warning; the closed states of `modeline` and of `safe.bareRepository` are not built, as the first asks a change of what the owner sees while nothing is missing and the second a change of the harness, and they were put to the owner with two choices that are built as proposed, and the approval was one word and chose no way, so each stays as proposed until the owner says (Open question 41); nothing is committed, and Task 79 is next (spec decisions log).
Task 79 built 2026-12-24, build approved the same day: each fix of both phases, taken out alone in a scratch copy, turns a case red, 29 of 29, 17 of Phase K, its seven fixes and the ten closed states of Task 78, and 12 of Phase J, the ten of Task 71 and the two fixes that came after it, the folder of `markdown-toc` and the linter's shell (spec success criterion 69); one mutation passed all 35 names, the dismissal of lua_ls's request taken out alone, as the dismissal of Task 78 stands behind it and answers the request too, with a notice that is not so; the case that was missing is written, "the request of lua_ls in the words the config knows is dismissed, and no notice comes", seen red on that mutation and green without it, with 135 runs of 135 where it is cut out alone, and `harden.test.lua` has 36 names; the cases of the sqlite path and of the root's wrap are seen red in their last form, and the three closed states that needed no code by their mutations; no file of a fix is changed, and `git status --short` names the eight files it named; on a fresh scratch Neovim the three test files pass with 13, 82 and 36, the 82 as a set, the format check prints nothing and the health check names no error and no warning; the eight mutations of Task 77 were not run, and the two closed states that are not built have none (Open questions 40 and 41); the approval named the new case and was one word, so the case stands and nothing new is open; nothing is committed, and Task 80 is next, with the owner's go-ahead before its scratch space (spec decisions log).
Task 80 built 2026-12-25, build approved the same day: states 20 and 21 are shot on the final code, in one scratch space made by "Stage a capture" after the owner's go-ahead, three Neovims on the owner's own config and data, each started by a line typed into the capture's terminal and asked and ended through its socket, with no click and no key; the crop of the status line of `plain` and the crop of the tab line are their kept crops to the byte, and the tab line as Neovim evaluates it is the kept two; the Neovim of state 21 answered before its shot that the wrap of bufferline's prefix was in place, bufferline's own function kept beside it and `show_duplicate_prefix` on; the first Neovim, of the root `half%lit`, was 120 columns by 40 lines in a pane of 165 by 53, the app's first size, seen before and left, so its crop is held by no `cmp`: cut at its own row it is the kept crop of after the fix to the pixel in its first 1567 columns of 1700, the name and all left of the count of updates; the capture, its folder and its Neovims are gone, `herdr-app status`, `herdr-app ls` and `hc ls` read as before but for the capture's own finished terminal, no file of `nvim/` or of `git/` changed, and `git status --short` names the eight files it named; the approval was one word and chose no way for the two things put to the owner, that shot and the session files the owner's Neovim keeps of captures, so they stay open as Open question 42; nothing is committed, and Task 81 is next (spec decisions log).
Task 81 built 2026-12-25, build approved the same day: the documents say what the phase built; `nvim/README.md` has its part "A tree somebody else wrote", with the property, the fixes and where each lives, the lockfile rule, how `harden.test.lua` is run, what is not proven on Windows and in WSL, and the seven known things in the spec's order and words, and its line on an error that comes up as a file is read names a plugin's error and no modeline (spec success criterion 72, in part); the spec has ten dated corrections and lost no line, and its open questions 14 to 16 read as answered (spec success criterion 73); four ways in found before this task and still open are logged in both, after the seven, jsonls, the python3 provider, a worker thread and the `config.lua` that lua_ls runs, with the gap of the generic guard (Open questions 33 and 37), so both documents say that the property does not hold everywhere yet, and that the fixes of `modeline` and of `safe.bareRepository` do not fail closed and loud (Open question 41); Task 74 gets no dated line on the No, as Open question 36 waits for the owner; on a fresh scratch Neovim the three test files pass with 13, 82 and 36, the names of Task 79 as a set, the format check prints nothing and the health check names no error and no warning; the link check prints nothing, in bash and in zsh, and the 12 blocks of "A scratch Neovim" are the bytes they were; the approval was one word, on the two documents, and nothing new is open; nothing is committed, and the test step of Checkpoint K is next (spec decisions log).
Checkpoint K's test step run 2026-12-25, approved the same day: on a fresh scratch Neovim the 41 plugins install as pinned, both `cmp` are silent, the health check names no error and no warning, the three test files pass with 13, 82 and 36, the names of Task 81 as a set, and the format check prints nothing; the unit loop passes for six folders and the load check for four mods, with `shellcheck`, the status and the look for `*.error` files clean; the tracked git config read as the global one prints `explicit`, and the two `git diff` to `bac0462` print nothing; states 20 and 21 are read beside their pictures from before; checks 31 to 35 are clicked once more, green, each click asked first, with `canary/` empty from the first to the last; success criteria 55 to 67 and 69 to 73 are met, 68 is not, as the closed states of `modeline` and of `safe.bareRepository` are not built (Open question 41), and 74 and 75 wait for the ship, so the box of the criteria stays open; the four ways in of Open questions 33 and 37 stay open, and no other was found; no file of `nvim/` or of `git/` was written; the approval was one word, with 68 left unticked, and nothing new is open; nothing is committed, and the review step is next (spec decisions log).
Checkpoint K's review step run 2026-12-25, approved the same day: a fresh reviewer found nothing critical and nothing high, two things required, three optional and three nits, and no way in that a fix of the phase opens; the root's name in its case is two expressions now, as a wrap that escapes the first `%` alone passed every case, and a new case holds a fifth name, a heading of a Markdown file, which reaches the status line through trouble and is escaped today; each of the two is seen red on its mutation and green without it, and `harden.test.lua` has 37 names; no file of a fix is changed, so checks 31 to 35 stand as the test step clicked them; on a fresh scratch Neovim the 41 plugins install as pinned, the three test files pass with 13, 82 and 37, the names of the test step as a set and the new one, the format check prints nothing and the health check names no error and no warning; two states that are closed and not loud, a root's name that has Neovim refuse the status line and shared rules that are there and cannot be read, are logged and left at the owner's word, and `nvim/README.md` says both, and that no lock pins the tools Mason installs; success criterion 68 is not met, as before, and nothing new is open; nothing is committed, and the ship step is next, the last of the amendment (spec decisions log).
Checkpoint K shipped 2026-12-25, its ship approved the same day: three fresh reviewers found no way in that a fix of the phase opens, and three older ones that no list had, open and logged: a file's type asked for a path with `/etc/modutils/` in it, by which a Markdown file of any name runs a script of its tree once it is opened, and two that need a folder named as a command (Open question 43); a case that could hang the whole run on a slow start is fixed, three cases that passed with their fix undone fail then now, and three lines of the documents that said too much or too little are corrected; no file under `nvim/lua/` or `git/` was written, so checks 31 to 35 stand as the test step clicked them; on the final bytes the three test files pass with 13, 82 and 37, the format check prints nothing and the health check names no error and no warning; success criterion 68 is not met, as before (Open question 41), so the box of the criteria stays open; at the owner's word the phase is committed with the three ways in logged, and the first of them is closed right after it by a fix with its own commit; this was the amendment's last phase (spec decisions log).
The first way in of Open question 43 closed 2026-12-25, right after that ship and with its own commit, as a bug fix at the owner's word: `nvim/lua/harden.lua` has a rule of the config's own for the type of a file below an `/etc/modutils/`, asked before Neovim's, which expands the path; three cases, each red before it, hold it at a code fence, in the files picker and at the file itself, and `harden.test.lua` has 40 names; the three test files pass on a fresh scratch Neovim with 13, 82 and 40, and check 34 was clicked once more, green; six ways in stay open (Open questions 33, 37 and 43; spec decisions log).
The ways in found since were grilled 2026-12-25, the shared understanding confirmed the same day: an amendment of the spec and of this plan, in no new folder (spec decisions log).
The spec's amendment approved 2026-12-25 as written, with the seven things its step filled in (spec decisions log); this plan gains its one phase at the plan step.
This plan amended 2026-12-25 to match it: Phase L, `harden-found`, with Tasks 82 to 95 and Checkpoint L, one commit, not pushed.
Task 82 shows the three things of spec assumption 27 before anything is built on them, and Task 83 runs the sweep on the config as it is before the first fix.
Three stops are left with it, this plan, the build and the ship, as the test step and the review are folded into the ship and one go-ahead covers the space and every click of checks 33 to 35 (spec decisions log).
The plan step settled three things by looks in a scratch Neovim and on copies of the config, each put to the owner with what it asks (Open questions 44 to 46): how a language server is kept from starting and where its notice can come, how the sweep's record is made and its names found, and which cases `harden.test.lua` gains, 14, so that it has 54 names.
The lines of the sweep were tried that day in `/bin/bash` and in `zsh -f` (Lines the spec leaves to this plan); no file of `nvim/` or `git/` was written, no Herdr space made and no click sent.
The plan's amendment reviewed 2026-12-25 by a fresh reviewer, by reading: five required findings, seven optional and five nits, each fixed here; the sixth, a second notice, was seen first and gave the servers' look its present form.
The plan's amendment approved 2026-12-25, with Open questions 44 to 46 answered as proposed (spec decisions log); the build is next, Tasks 82 to 95 in order, stopping before Checkpoint L.
Phase L built 2026-12-25, Tasks 82 to 95 in one step, build approved the same day (spec decisions log): the six ways in that were left are closed, each case red before its fix, and the sweep found those six on `8148bcb`, nothing beside them, and none on the fixes.
`harden.test.lua` has 54 names, the 40 old ones among them, and passes with `herdr.test.lua` at 82 and `view.test.lua` at 13; of 32 mutations one showed that a case was missing, which is written.
One half of Task 94 is not done as written: the start was timed with Low Power Mode on, 2.8 ms more than `8148bcb` as an indication, so the ship times it again with that mode off (spec success criterion 88).
A wait of `herdr.test.lua` that can fail a case under load was found and is left, as no list of the phase names that file (Open question 47).
Checkpoint L is next, the ship, with the test step and the review in it.
Checkpoint L shipped 2026-12-25 as one commit on `main`, not pushed: three fresh reviewers found each of the six ways in closed, and one critical thing older than the phase, by which a tree's `.luarc.json` could have lua_ls empty any folder of the owner's, closed in this step; two high findings and two required ones, faults of the phase's own fixes and a case that was missing, are fixed, each case red first, and every lower one is logged and left; `harden.test.lua` has 58 names, and passes on a fresh scratch Neovim with `herdr.test.lua` at 82 and `view.test.lua` at 13; the start takes 1.3 ms more than at `8148bcb`, by the median of 15; checks 33 to 35 were clicked once more, green; success criteria 68 and 76 to 90 are met, so the spec has one thing open, the Windows proof; and Open questions 47 and 48 wait for the owner (spec decisions log).
The ship of Checkpoint L approved 2026-12-25, with Open questions 47 and 48 answered yes: the wait of `herdr.test.lua` is mended the same day with a commit of its own, and the source of the language servers is read (spec decisions log).
Files over the whole of Neovim's pane, the button IDE and the page of a repo's changes were built as a trial on 2026-12-25 and 2026-12-26, put live and approved by the owner, and written into the spec after it, with no grill (spec decisions log).
The spec's amendment approved 2026-12-26, with its open questions 17 to 19 as proposed (spec decisions log); this plan gains its one phase at the plan step.
This plan amended 2026-12-26 to match it: Phase M, `files-ide-changes`, with Tasks 96 to 103 and Checkpoint M, one commit, not pushed.
Three stops are left with it, this plan, the build and the ship, as the test step and the review are folded into the ship.
The plan step settled by looks in the scratch Herdr how a press knows which repo the shown page is for, and found faults of the trial the spec does not name: a page opened below its repo's top shows and discards the wrong file (Task 96), and three put to the owner (Open questions 50 to 52), that a page whose tab is come back to has no keys until a click, that the count of new files left out is short and "Commit all" does not count them, and which words the toasts get.
A fresh reviewer read the amendment against the code that day: one finding critical and six required, each looked at again and each taken into the plan, but for one part of one, a rule of its own for a picker opened by hand, which a look showed not to be needed (spec decisions log).
The lines of the page's repos were tried that day in `/bin/bash` and in `zsh -f` (Lines the spec leaves to this plan); no file of the two mods or of `nvim/` was written.
The plan's amendment approved 2026-12-27, with Open questions 50 to 52 answered as proposed (spec decisions log); the build is next, Tasks 96 to 103 in order, stopping before Checkpoint M.
Tasks 96 to 103 built 2026-12-27 and live but not committed, for the owner's approval at the stop before Checkpoint M: five things were built otherwise than written, each said under its task, two of them mends that the cost of a frame asked for, and Open questions 53 and 54 are new (spec decisions log).
Phase M's build approved 2026-12-27 as it stands, with Open questions 53 and 54 answered as proposed and the five folders of the plan step removed at the owner's word (spec decisions log); the ship is next, Checkpoint M, with the test step and the review in it, one commit, not pushed.
Checkpoint M shipped 2026-12-27 as one commit on `main`, not pushed: three fresh reviewers found one critical thing, a discard that could take the other of two changes alike in a file, and with it eight high ones, one medium and eight required, some of them by two reviewers; all are fixed in this step, each case red first, and every lower one is logged and left; four things more, which the checks found, are mended too, the cost of a frame among them; checks 18 to 30 and 36 to 50, restart check 5 and states 22 to 24 pass on the committed bytes; success criteria 91 to 101 are met, so the spec has one thing open, the Windows proof; and Open question 55 waits for the owner (spec decisions log).
The ship of Checkpoint M approved 2026-12-27, with Open question 55 answered as proposed (spec decisions log); the fix of Open questions 53 to 55 is next, of `changes-review` alone and with no phase of its own: one build, and one ship with the test step and the review in it.
That fix built 2026-12-27 and live but not committed, for the owner's approval at the stop before its ship: a page has its keys again once the palette over it is closed, what is half written outlives a quit, and the list of what can be looked at has the keys while it is open; two faults of the page's lists that nobody had logged are mended with it, and no question is new (spec decisions log).
That fix's build approved 2026-12-28 as it stands (spec decisions log); its ship is next, with the test step and the review in it, one commit, not pushed.
That fix shipped 2026-12-28 as one commit on `main`, not pushed: three fresh reviewers found nothing critical, one thing high, two pages in one tab that took the keyboard from each other, and six required, among them words typed into a box that worked the page; all are fixed in this step, each case red first, and every lower one is logged and left; the checks by real keys pass on the committed bytes, and no question is new (spec decisions log).
The ship of that fix approved 2026-12-28, in the words "yes, approved", and `main` pushed at the owner's word the same day, `bac0462` to `f58e282`, ten commits (spec decisions log).
Rosé Pine in Herdr and in Neovim went live as a trial on 2026-12-28, and was written into the spec after it and after a grill of four questions; the amendment approved the same day, with its open questions 20 and 21 as proposed (spec decisions log); this plan gains its one phase at the plan step.
This plan amended 2026-12-28 to match it: Phase N, `one-look`, with Tasks 104 to 115 and Checkpoint N, two commits, not pushed.
Three stops are left with it, this plan, the build and the ship, as the test step and the review are folded into the ship (Open question 56).
The plan step tried in scratch folders every line the spec leaves to it (Lines the spec leaves to this plan), and wrote no file of the repo but the spec and this plan.
It found what the spec does not have: a start that lacks a plugin ends LazyVim's own setup where the install takes more than half a second, and with the look's own plugin missing Neovim still waits for a key (Open question 58); lazygit makes a color for each author by itself, and in a Neovim that Herdr opened it reads no file of `lazygit/`; the tint of a word lies on the tint of its line, so the two add up; `fisher update` with no network takes fisher and the prompt away; and this plan's check of the status line has stopped at its feeds since the script of 2026-12-08, so it is mended here.
Two fresh readers then held the amendment to the spec and to the code, the same day, and what they found was tried and is mended in it: the module asks Snacks in a second place, what a drawn program leaves in shared folders, and three lines that went on after a copy that failed among it (decisions log).
The plan's amendment approved 2026-12-28, with Open questions 56 to 58 answered as proposed (spec decisions log); the build is next, Tasks 104 to 115 in order, stopping before Checkpoint N.
Tasks 104 to 115 built 2026-12-28 and live but not committed, for the owner's approval at the stop before Checkpoint N: what was built otherwise than written is said under its task, five cases that were missing are written, the owner's "Keychain Not Found", which the pictures of the look brought, is mended in this plan's lines, and WezTerm is left out at the owner's word, with Task 111 taken back; Open question 59 is new (spec decisions log).
Phase N's build approved 2026-12-28 as it stands, with Open question 59 answered as proposed (spec decisions log); the ship is next, Checkpoint N, with the test step and the review in it, three commits, not pushed.
Checkpoint N shipped 2026-12-28 as three commits on `main`, not pushed: three fresh reviewers found nothing critical, high or required, every lower finding is logged and left, and four things the documents said are put right; checks 51 to 53 and states 25 to 29 pass on the committed bytes, with one fault found there and mended, the boxes in lazygit's graph of commits; success criteria 102 to 117 are met but for 111, which is left out, so the spec has one thing open, the Windows proof (spec decisions log).
Checkpoint N's ship approved 2026-12-28 as it stands, in the word "yes", and `main` pushed 2026-12-29 at the owner's word, `f58e282` to `cf235ab`, three commits (spec decisions log).
The picture of the `Ranch` tile in Settings made 2026-12-29 at the owner's word, by which the spec's open question 6 is answered: a change of its own, with no phase and no task, its commit and its push approved the same day (spec decisions log).
The LazyVim config and the `Ranch` layout put on a Windows PC by one line 2026-12-29 at the owner's word, `bootstrap-wsl.sh`, a change of its own too: tried on stand-ins for such a PC alone, so the Windows proof's box stays open (spec decisions log).
The owner ran that line on the PC and missed two things, the usage readout and quick presses of Files, IDE and Changes: both made 2026-12-30 as a fix, with no phase and no task, and the box of the Windows proof, the last one open, ticked by their words (spec decisions log).
They asked the same day for two things more, both after a restart of a computer: Herdr that opens on the PC, and the sessions of Claude Code back on both; this plan amended for them by Phase O, `after-a-restart`, one task and one checkpoint, as a bug takes no more (spec decisions log).
Task 116 built 2026-12-30, build approved the same day, with its commit, its push and the two entries in this Mac's `~/.claude/settings.json`.
Tasks 117 and 118 added to Phase O and built 2026-12-30, after the owner met the first of the two bugs, build approved the same day, with two commits and their push (spec decisions log).
Checkpoint O's test step run 2026-12-30, approved the same day: on `5e6d325` the unit test loop passes for eight folders, 1278 of 1279 with the one skip in `upstream` as it stands, `node --test bootstrap-wsl.test.js` passes 13 of 13, and `shellcheck` has no finding on `bootstrap-wsl.sh`; the link check, in bash and in zsh, the first grep, the status and the search for `*.error` files are clean, and the second and third greps add no line that names the layout (spec decisions log).
`mods/changes-review` was run on a clone of `5e6d325`, where it passes 175 of 175: on the working tree it fails 2 of 125 by the trial of that morning, which is not committed and no part of this checkpoint, so the review and the ship judge that folder on a clone too.
By the owner's word at that stop the checkpoint's three sights hold: the PC's Herdr opened by itself after a restart of Windows, and a session of Claude Code was in its pane after a restart of the PC and after one of the Mac.
At the same stop the owner asked for the usage readout to go, as its numbers jump with more than one account in use: its block is out of `layouts/Ranch.json` on this Mac as a trial, not committed and no part of this checkpoint, and the removal itself is an amendment still to write (spec decisions log).
The 87 scratch folders that the build's runs on broken copies had left in the temp folders are removed, at the owner's word.
Checkpoint O's review step run 2026-12-30, approved the same day: three fresh reviewers, of the code, of the security and of the tests, in three rounds, the most that the rule allows, found nothing critical and 17 things required on 12 points, each fixed in the tests or in the documents and shown red by a break; neither `bootstrap-wsl.sh` nor `resume/claude.py` is changed, and no fresh reviewer has read the fixes of the third round (spec decisions log).
The tests of the setup and of the hook now load one file, `resume/nobody.fixture.js`, which leaves the process none of the owner's variables but those that the tests need, a home of nobody, the system's programs alone and a proxy that nothing listens at, and stops the file before any step where that does not hold.
On the final bytes the unit test loop passes for eight folders, 1279 of 1280 with the one skip in `upstream` as it stands and `mods/changes-review` on a clone, `node --test bootstrap-wsl.test.js` passes 14 of 14, `shellcheck` has no finding, and the link check is clean in bash and in zsh.
Every finding below required is logged and left (spec decisions log).
During that step the owner asked for an amendment still to write, by a trial first, once this checkpoint has shipped: rows of two lines in the agents list, with the account, the model and the effort on the second, the context there and no longer on the space cards, the spinner of the cards as it is, and the usage where it fits better (spec decisions log).
Checkpoint O's simplify step run 2026-12-31, approved the same day in the words "Approve, commit", with one commit on `main`, not pushed (spec decisions log).
It makes one change, in `resume/claude.py`: the reading of one session's file is a function of its own, `asked_and_went_on_as`, and `ids_it_went_on_under` follows the ids alone.
No line of what the two do is changed, and `bootstrap-wsl.sh` and every test file are as they were.
`node --test herdr-app/resume/` passes 6 of 6 and is red by each of three breaks of the new function in a copy, `node --test bootstrap-wsl.test.js` passes 14 of 14, `node --test herdr-app/mods/usage/` passes 28 of 28, and `shellcheck` has no finding.
The hook from before and the new one name the same session for each of the 213 sessions on this Mac.
Checkpoint O's ship step run 2026-12-31 on `3d36392`, approved the same day in the words "Approve, commit and push", and `main` pushed with it, `3d36392` and the commit of this entry (spec decisions log).
On that head the unit test loop passes for eight folders, 1165 of 1166 with the one skip in `upstream` as it stands and `mods/changes-review` on a clone, `node --test bootstrap-wsl.test.js` passes 14 of 14, `shellcheck` has no finding, the link check is clean in bash and in zsh, the first grep prints nothing, and there is no `*.error` file.
A fresh reader on another model took three sessions of a real Claude Code through the end of everything at once, by `KILL` and by `TERM`, in a core of its own on a clone of that head: each of the three was back in its pane with what was said in it last, both times.
Three fresh reviewers, of the code, of the security and of the tests, found nothing critical, high or required: the two that tried it found the hook from before the simplify step and the new one the same on 6000 made-up folders of sessions, and each fix of the review's third round holds when it is broken.
Every finding below required is logged and left (spec decisions log).
No restart of a computer has been seen on that head, the stand-in for the PC was not run, and the PC has the last commit once the line is pasted again.
With this step the plan has no open box.
This plan amended 2026-12-31 for the spec's amendment of that day, History: Phase P, `history`, with Tasks 119 to 129 and Checkpoints P1 to P4, the last of which is the plan's last.
The phase starts from the trial of 2026-12-30, which is live and in no commit, read at the plan step by a fresh reader and run: on the working tree `mods/changes-review` runs 125 cases and fails 2, as `main.test.js` does not load beside `panel.js` and one case of `git.test.js` counts the parts of a read as they were; the load check passes, and `herdr-app status` names no error.
The hardening pass that the spec's Open question 22 asks of this step was run the same day by a fresh security reader, on scratch repos with canaries, and its main claims tried once more: what git is told for the four acts is under Architecture decisions, and the six command lines under "Lines the spec leaves to this plan".
The plan step found three things that the spec does not settle, each put to the owner (Open questions 60 to 62): what History says of a read that was cut, which row Enter takes in the list of branches, and how much of the hardening pass git is told.
The lines of the repos of History, of the stand-in that asks who one is and of the comment check are written there and tried.
Each checkpoint of the phase is four steps with a stop each, and each task is committed alone and pushed at its approval (the pipeline of 2026-12-30).
The amendment reviewed the same day by a fresh reader on another model, by reading: one critical finding, eight required and three optional, each mended here before the stop, and the phase has four checkpoints for it where it had three (spec decisions log).
The plan's amendment approved 2026-12-31, in the word "Approve", with the owner's answer to Open questions 60 to 62, each as proposed (spec decisions log); the lines of the spec that the answers change have their dated lines.
Task 119 built 2026-12-31: on this Mac a press of Fetch at a remote that asks who one is ends in the page's red line, with one request counted and no window, so the build goes on.
History draws no half line of `wide/`: it shows 5324 of the 6000 tags and 237 of the 300 commits, and says nothing of the rest (spec decisions log).
The scratch Herdr and the repos of History are up for Task 120 (Lines the spec leaves to this plan).
Task 119's build approved the same day, in the words "Approve, commit and push", with its commit and its push.
The owner's answer to Open question 63 came with it, as proposed (spec decisions log).
Task 120 built 2026-12-31: the page has the two tabs and draws the files or the graph, never both; 183 cases run with no failure, and check 54 was read at three widths in the scratch Herdr (its Built lines).
Task 120's build approved the same day, in the words "Approve, commit and push", with its commit and its push.
Task 121 built 2026-12-31: no file of the phase has a comment, 281 lines of them gone and three names changed for it; 183 cases run with no failure, and the comment check has a second form, as one line it named is a line of a shell script (its Built lines).
Task 121's build approved the same day, in the words "Approve, commit and push", with its commit and its push.
Checkpoint P1's test step run 2026-12-31 on `bd46f0d`, approved the same day in the word "Approve": 183 cases run with no failure, the checkpoint's greps, the comment check and the load check hold, and check 54 was read at three widths in the scratch Herdr (spec decisions log).
Checkpoint P1's review step run 2027-01-01, approved the same day: three fresh reviewers, of the code, of the security and of the tests, in three rounds, the most that the rule allows, found five points critical and 27 required, each fixed as a class, tests first, and older than the phase for the most part; no fresh reviewer has read the fixes of the last reader's findings (spec decisions log).
On the final bytes 322 cases run with no failure, 300 of 302 breaks are red and the two others change nothing that can be seen, and the checkpoint's greps, the comment check and `herdr-app check` hold; the fixes are in the working tree, and so in the owner's running Herdr, with no error in `herdr-app status`.
Checkpoint P1's simplify step run 2027-01-01 on `9646012`, approved the same day in the words "Approve, commit": the files of the page say once what they said twice, and the page does what it did, but that "Open in IDE" and `e` ask for no frame any more and that a press held down as the page turns to another scope is let go of, where the next move of the mouse threw (spec decisions log).
On the final bytes 327 cases run with no failure, and the checkpoint's greps, the comment check and `herdr-app check` hold; the change is live, with no error in `herdr-app status`.
Checkpoint P1's ship step run 2027-01-02 on `35731ef`, approved the same day in the words "Approve, commit and push", with its commits and its push: each done line holds, and the decision is go; three fresh reviewers, of the code, of the security and of the tests, in three rounds, the most that the rule allows, found two points critical, one high and 18 required, each fixed as a class, tests first; no fresh reviewer has read the fixes of the last round's findings (spec decisions log).
On the final bytes 364 cases run with no failure, each of 106 breaks is red, and the checkpoint's greps, the comment check and `herdr-app check` hold; the fixes are live, with no error in `herdr-app status`.
Task 122's sketch approved 2027-01-02, at the stop before its code, in the word "Approve", with `--` before a name in the place of the refusal of a name that begins with a dash.
Task 122 built the same day: each of the four is told what this plan names, and what git refused is read by how git ended; 382 cases run with no failure, each of 38 breaks is red, and the sketch's own rule for a remote's words was replaced, as it let a hook's line hide git's reason (its Built lines).
Task 122's build approved the same day, in the words "Approve, commit and push", with its commit and its push.
Task list target: this file (the project keeps spec, plan and tasks together under `herdr-app/docs/ranch/`, not in `tasks/`).

## Overview

Make every space card two lines and fold worktree spaces into their repo card.
A tracked pointer and key driver, `e2e/drive.sh`, runs the checks the first round left to hand.
A usage readout above the footer, a mod of its own, shows how full each Claude Code limit is and when it resets.
Four phases: the driver first, as it decides whether any pointer check can run, then two-line cards, then the usage readout, then worktree groups.
Each ends in a checkpoint that runs test, review and one ship commit on `main`, not pushed.
Two phases more from the 2026-12-02 amendment: the layout `cards` becomes `ranch`, with these documents moved to `docs/ranch/`, and then `settings.json` gains the `wsl` key for Windows.
Each ends in a checkpoint as the four before them do, and the Windows proof, from herdr-app v0.1.19, waits for the owner on Windows after both.
The capital of the same day makes the layout `Ranch`, the name Settings shows on its tile, within Phase E and its one commit.
Three phases more from the 2026-12-07 amendment put Neovim in place of the Files and Changes panels, one phase for each part of the spec's table, in its order.
`nvim-config` tracks the LazyVim config under `nvim/` and gives it the `herdr` module.
`nvim-pane` makes the clone of the tab bar, `tabs-nvim`, and what keeps one Neovim a tab.
`nvim-entry` gives the ways in, the two buttons, the two keys and the link handler, and takes the panel out of `Ranch`.
Each ends in a checkpoint as the six before them do.
Two phases more from the 2026-12-22 amendment harden the Neovim and git config against a file tree somebody else wrote, so that opening, reading and saving a file there runs no code of that tree.
`harden-routes` shares the test harness, shows the five routes of Checkpoint I's ship live before any fix, and closes them by six fixes, in `nvim/` and `git/config` alone.
`harden-rest` closes five more ways in, holds what escapes today by cases, and writes down what is known and not closed.
Each ends in a checkpoint as the nine before them do.
One phase more from the 2026-12-25 amendment closes the six ways in that were found while the hardening was built, and keeps git to `safe.bareRepository` in every Neovim on this config.
`harden-found` works in `nvim/` alone, sweeps the whole config once for more, before its fixes and after them, and ends in one checkpoint whose ship holds the test step and the review.
One phase more from the 2026-12-26 amendment finishes what a trial built: Files over the whole of Neovim's pane, IDE beside it, and a repo's changes as a page in a pane of a mod of its own.
`files-ide-changes` closes what the trial left open, takes Neovim's own view of the changes out, and ends in one checkpoint as the phase before it does.
One phase more from the 2026-12-28 amendment gives everything one look, Rosé Pine: Herdr's window, Neovim, Claude Code and what runs in a terminal.
`one-look` first mends the start of a Neovim that lacks a plugin, with a commit of its own, then holds every color that is written to one table and puts the four parts live one after the other; it ends in one checkpoint as the two phases before it do.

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

## Where Phases E and F sit

After everything else: the plan was complete at Task 25's ship, and the amendment of 2026-12-02 opens it for two phases more.
The rename runs first.
It moves the documents and renames the layout that the WSL phase writes about, so Phase F names each of them once, by its new name.
The owner's edit of `settings.json`, which the spec has between the two, is on `main` already as `7226eb4`, and pushed, so Phase F checks that commit and makes one.
Checkpoint F is the plan's last, but for one box: the Windows proof, which the owner runs on Windows, from herdr-app v0.1.19, the first release that reads the key.
The capital joins Phase E as Tasks 35 to 38, after Task 32 and before Checkpoint E, as Phase F holds 33 and 34: the rename ships as one commit, under the name Settings shows.

## Where Phases G, H and I sit

After Phase F: the plan was done at Task 39's ship but for the Windows proof's box, and the amendment of 2026-12-07 opens it for three phases more.
They run in the order of the spec's table of parts, as each part stands on the one before.

- Phase G, `nvim-config`, starts with Task 40, the nine things of spec assumption 22.
  One that does not hold changes the spec, and that is learned before a line is built on it.
  The rest of the phase changes nothing the live window shows: it works in `nvim/` alone, on scratch Neovim data.
- Phase H, `nvim-pane`, makes `tabs-nvim` as the shipped tab bar, with the pane's rules and calls in files beside it.
  `Ranch` does not name the clone yet, so it and its tab bar are as they were when the phase ships.
  The clone hears its two commands, `files` and `changes`, and the phase's presses are sent from a shell by `herdr-app do tabs-nvim.files`, in a scratch layout whose tab bar the clone draws (Open question 16).
- Phase I, `nvim-entry`, leads the clone's two buttons to the press, binds the two keys in `keys.json`, adds the link handler and, last of all, changes `layouts/Ranch.json`.
  Until Task 56 every press is seen in a scratch layout, so the owner's window keeps its panels until the whole way in is proven.
- Checkpoint I is the plan's last: it sets the spec to done again, with its Windows proof open as before, and runs the amendment's restart check.

The spec's amendment and the untracked `nvim/` wait for the first ship, Checkpoint G (spec decisions log, 2026-12-07).

## Where Phases J and K sit

After Phase I: the plan was done at Checkpoint I's ship but for the Windows proof's box, and the amendment of 2026-12-22 opens it for two phases more.
They run in the order of the spec's table of parts, as the second stands on the harness and the hostile tree of the first.

- Phase J, `harden-routes`, starts with Task 60, the five things of spec assumption 25.
  One that does not hold stops the build for the owner's answer, and that is learned before a line is built on it.
  Then the harness is shared, with no fix made, and the five routes are shown live, red, by `drive.sh cmdclick`: the one time the owner's own Neovim runs a canary of a tree, and each run is asked first.
  Only then come the cases of `nvim/tests/harden.test.lua` and the six fixes, each case red before its fix, and last the same Cmd-clicks, green.
- Phase K, `harden-rest`, has no live check in its tasks: its fixes are held by their cases and their settings, lua_ls's request headless alone, and the look of the tab line by two shots.
  Its checkpoint clicks the five routes once more, on the final code, each run asked first (Open question 32).
  It ends with the documents, so they say what was built.
- Nothing either phase does changes the owner's window: no layout, no mod, no key and no file under `herdr-app/` but these two documents.
  What changes for the owner is the config their Neovim and their git read, from the moment each fix is written, as `nvim/` and `git/config` are the live ones.
- Checkpoint K is the plan's last: it sets the spec to done again, with its Windows proof open as before.
  From the 2026-12-25 amendment Checkpoint L is.

The spec's amendment, uncommitted since the spec step, waits for the first ship, Checkpoint J.

## Where Phase L sits

After Phase K and the fix right after its ship: the amendment of 2026-12-25 opens the plan for one phase more, `harden-found`, which stands on the harness and the hostile tree of the two phases before it.

- It starts with Task 82, the three things of spec assumption 27.
  One that does not hold stops the build for the owner's answer, and that is learned before a line is built on it.
- The sweep comes next, on the config as it is, before any fix.
  There it has to find the ways in that are known, or it proves nothing, and what it finds beside them is known before the fixes are written.
- Then the fixes, each case red before its fix, in the order that has the least built on a thing not yet there: git first, as its fix changes the harness every later case runs on; then what stands in `nvim/lua/harden.lua`; then the two language servers.
  Then the guard, the closed states, and what the sweep found that the spec lets this phase close.
- The mutations, the sweep once more and the documents come last, on the final code.
- The fixes hold in the owner's Neovim from the moment each is written, as `nvim/` is the live one; nothing else of the owner's window changes, and `git/config` is read and not written.
- Checkpoint L is the plan's last: it sets the spec to done again, with the Windows proof as the one thing open.
  From the 2026-12-26 amendment Checkpoint M is.

The spec's amendment and this one, not committed, go with the phase's one commit.

## Where Phase M sits

After Phase L and the six fixes that followed its ship: the amendment of 2026-12-26 opens the plan for one phase more, `files-ide-changes`.
Most of it is built: the owner used it for a day and approved it before it was written down, so the phase starts from code that is live and in no commit.

- The mods come first, and in them the page's own folder, as a page below its repo's top can discard the wrong file and is live now; then the press from another repo, the one thing the phase builds that can close a page the owner is in the middle of.
- Then the page's keys and its count, which stand in the page alone.
- Neovim's view of the changes goes after them, and the tab bar's words after that: a tab bar that still knows the word is harmless beside a Neovim that no longer says it, and the other way round a title would light nothing.
- The mutations and the cost of a frame come on the final code, and the documents last.
- The phase changes the owner's window from the moment each file is copied live, so each task goes live whole, once it is green in the scratch Herdr.
  `layouts/Ranch.json`, `keys.json`, `settings.json`, the lock, the extras and `git/config` are read and not written.
- Checkpoint M is the plan's last: it sets the spec to done again, with the Windows proof as the one thing open.

The spec's amendment and this one, not committed, go with the phase's one commit, and so does the trial.

## Where Phase N sits

After Phase M and the fix that followed its ship: the amendment of 2026-12-28 opens the plan for one phase more, `one-look`.
A part of it is live as a trial and in no commit, Herdr's theme file with its key and Neovim's `theme.lua`, and the phase starts from those bytes.

- The start of a Neovim that lacks a plugin comes first, as each machine that pulls the look meets it.
- Then the one thing that is not shown yet, that Herdr keeps the key `theme` where it writes `settings.json` itself, as the window's part stands on it.
- Then the table, so that each file of the look is written against a case that is red for it.
- Then the four parts in the order of the spec's table: the window, the editor, the agent, the shell.
- Each line taken out alone comes on the final files, and the documents last.
- The phase changes what the owner works in from the moment each file is copied live, so a program is drawn in a scratch home, and a mod seen in the scratch Herdr, before that.
  `layouts/Ranch.json`, `keys.json`, `atuin/config.toml`, `git/config` and `nvim/lazyvim.json` are read and not written.
- Checkpoint N is the plan's last: it sets the spec to done again, with the Windows proof as the one thing open.

The spec's amendment and this one, not committed, go with the second of the phase's two commits, and so does the trial.

## Where Phase P sits

After Phase O: the amendment of 2026-12-31 opens the plan for one phase more, `history`.
Most of it is live as a trial and in no commit, the graph, the list of branches and Fetch, Pull and Push, and the phase starts from those bytes.
On them the page's own tests are red: `main.test.js` does not load, and one case of `git.test.js` counts the parts of a read as they were.

- The two things that nothing has shown come first, as one of them can stop the build: what the owner meets where a remote asks who they are.
- Then the two tabs, which is what the owner asked for and what every later task draws in, with the first form of the click on a commit, which is why History can be the graph alone; with them the tests are green again, and the trial has its first commit.
- Then the comments go from the files of the phase, so that each later task changes files that have none.
- The four acts come next, and of them first what git is told, as that is the one part of the phase that a repo somebody else wrote can turn against the owner.
- The rest of the click, the graph's own cases, what History leaves out and its keys come after them, then its look, and the documents last.
- The phase changes the owner's window from the moment each file is copied live, so each task goes live whole, once it is green in the scratch Herdr, `main.js` last.
  `layouts/Ranch.json`, `keys.json`, `settings.json`, `mods/tabs-nvim/` and every other mod are read and not written.
- The phase has four checkpoints, one after every two or three tasks, and each task has a commit of its own on `main`, pushed at its approval, as the pipeline of 2026-12-30 has it: no pull request, as the repo is the owner's alone.
- Checkpoint P4 is the plan's last: it sets the spec to done again.

The spec's amendment and this one, not committed, go with the commit of Task 119, and the trial with that of Task 120.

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
  Herdr docks a folder it sees for the first time by that file, and a dock would change `layouts/Ranch.json`.
- **The scratch Herdr is one run that removes itself.**
  One block starts it, reads it and removes it, by a trap, so a run that stops halfway still ends its Herdr and its core, removes its folder, and names what it could not end.
  `SCRATCH=<folder>` removes one that a killed run left, by what that run wrote down in the folder: the pid of its Herdr and the pid of its core, each with the time it started, which no other process has.
  Inside the block every `herdr-app` and `hc` is the scratch one: its home, its session and its XDG folders are exported in an inner subshell, which also drops what a Herdr terminal hands down of the live core, `HC_TERMINAL_ID`, `HC_TERMINAL_SOCKET` and `HC_SCOPE`.
  The same subshell sets `HC_INSTALL_DIR` to a folder of the scratch one, so an install made there puts its `hc` and `herdr-core` links in that folder and not in `~/.local/bin`.
  The live app is asked outside that subshell, for its status and its lists alone.
  Nothing is started unless the scratch environment finds no running Herdr and no core but one of its own.
  A core is its own when it differs from the live one by its id and by its pid, and a `core.json` below the scratch folder holds its id, as the live core has its id in the one below its state folder.
  No other core is stopped, and no process is ended but by a pid the run wrote down, by the pid of such a core, or by the scratch folder's name in its command line.
  The folder stays when something of it still runs, or when a link of the live install points into it.
  Each call is bounded by `timeout`, so a Herdr that stops answering ends the run and does not hang it.
  It ends with 0 only when its gate is met and nothing is left or changed, so the status it ends with can be held to.
  It is started under the name `herdr-app`, which the live app, `Herdr`, does not run under, so the two are told apart by name too.
  What runs is listed by that name and by a core's, `herdr-core`, and never by the text of a command line, which the shell of any agent may hold.
  Its folder is under `/tmp`: a socket's path holds 104 bytes on macOS, `$TMPDIR` takes 49 of them here, and a core's holder has its socket 54 bytes below the scratch folder.
- **This Mac moves by the app's own clone, and the repo by a rename git sees.**
  `layout.clone` makes `layouts/ranch.json` and carries the clicks.
  A `git mv` of the layout would take the shown layout's file away and leave the clicks behind.
  The file is held to the bytes of `cards.json`, so the commit shows `layouts/{cards.json => Ranch.json}` with no line changed.
- **The capital moves this Mac by the way the scratch proof of case picks.**
  This Mac's disk ignores case in file names and keeps the case a file was made with (spec assumption 15).
  A scratch folder showed it at the plan step: a `mv` of a file onto `Ranch.json` beside `ranch.json` left `ranch.json` listed, a `cp` refused, and a `cat` into it emptied it.
  So what the app does with a clone of `ranch` as `Ranch` is shown in a scratch Herdr first, and that run picks the one clone or the clone through `ranch-move` (Task 35).
  The block that showed the vanished file runs it with `WAY` set, so the proof has the same guards, the same removal and the same reading of what is left or changed.
  A way is judged by what `layouts/` lists, in the case each name is written, and not by a test of a path, which this disk answers for either case.
  It is judged again after a restart, as an app that names a layout by the word of the clone while it runs could name it by its file at its next start, and the scratch Herdr is held to keep running after each look at Settings.
  A way works when it gives a layout Settings names "Ranch", as the spec has it, so the click decides nothing: it is read and said, and a lost one is set again by its command at the move (Task 36).
  With `WAY=2` the click on `ranch-move` is set to 320 px before its clone: the app keeps the file of clicks of `ranch` after its layout's delete, as it kept that of `cards`, and this disk finds it by the name `Ranch.json`, so a click the clone carried reads 320 and one from that file reads 300.
  No file is moved by `mv`, and no file under `layouts/.state/` is touched by hand.
- **The sweep is one wave, and the tests are its pin.**
  From the delete of `layouts/cards.json` until `drift.js` and the fixture of `drift.test.js` both name `layouts/ranch.json`, the unit test loop stops red at `upstream`, by the missing file.
  That is the red the sweep starts from, and nothing is committed in between.
  The capital has no such red: this disk finds a file by its name in either case, and so does the made-up tree of `drift.test.js`, built in `$TMPDIR` on the same disk, so the unit test loop passes with either name, and the third grep is the check (Task 37).
- **A line of the documents is read, not replaced.**
  `cards` is also what the cards of the spaces are called: 412 lines of the six documents held the word when the plan step ended on 2026-12-02, and most do not name the layout.
  Each is sorted by the spec's test, and a line the test does not settle is put to the owner at the build's stop.
  The third grep finds `ranch` in the folder `docs/ranch/` too, and in the names of scratch things, `ranch-scratch`, `ranch-proof` and `ranch-move` among them, so its lines are read the same way (Task 38).
- **`settings.json` is edited once, by a scratch file copied over it whole**, as the layout was for the readout.
  The app applies the file live, and a half-written one is a `settings.error`.
- **Nothing of the Neovim amendment is built before the nine things of assumption 22 are shown** (Task 40).
  Eight are shown on the live app with scratch things alone: a capture, a throwaway mod, `nvim-probe`, and a scratch layout made by `layout.clone` of `Ranch`, so it carries the clicks of `panel` and `panel-body`.
  Their Neovims run with `--clean`, so no config and no Neovim data is read or written for a proof of Herdr.
  The ninth is read in Snacks' own docs and source and tried on a scratch Neovim (below).
- **A check's Neovim reads the tracked config on scratch data.**
  "Stage a scratch Neovim" makes the data, the state and the cache folders in `$TMPDIR`, and a config folder that links to each thing of `nvim/` but holds real copies of `lazy-lock.json` and `lazyvim.json`.
  A start of lazy.nvim on fresh data installs what is missing and then writes its lock file, before any restore, and LazyVim writes `lazyvim.json`: both writes land in the copies, and no run of a check can write a file of `nvim/`.
  What a run wrote of a copy is said by `cmp` and read.
  The owner's own Neovim data is used by one kind of run alone: a press in the live window, which starts `nvim` as the owner's press will (Open question 19).
- **The `herdr` module is two files, and the rules are in the one that names no plugin.**
  `lua/herdr/view.lua` gives the title's text and the view from what is open, and is tested with no config.
  `lua/herdr/init.lua` calls what LazyVim's own keys call, sets the title, and is started by the one line of `lua/config/autocmds.lua`.
  `go` and `open` each answer with the view Neovim then shows, the word the title starts with in lower case, or an empty text for none, so the mod knows at once what a press did and a test reads the same answer.
- **The clone is a copy of the shipped file, made by hand.**
  `mod.clone` rewrites a mod's own asset paths and copies its pictures, which would put three lines more in the diff against the shipped tab bar and four SVG files in the clone.
  `cp` keeps `mods/tabs/win-*.svg` as the shipped bar names them, so the clone draws the shipped pictures and the diff is the press, the light and the imports alone (Open question 17).
  Its `mod.json` is written first, with `"place": "none"`, as every new mod folder's is.
- **`tabs-nvim/main.js` gains the press by its command in Phase H, and by its buttons in Phase I.**
  Everything a press does is in `nvim.js`, and every decision in `model.js`, which imports nothing of `herdr` or `gpui-kit`.
  In Phase H `main.js` differs from the shipped file by its imports and by the loop that hears `files` and `changes` through `nextCommand()`, which is how the two keys will come in.
  `herdr-app do tabs-nvim.files` sends that command from a shell: `herdr-app do` answers an unknown name with `a mod's are <mod>.<command> and need the mod loaded` (tried 2026-12-07), and Task 40 shows it reach a shown copy.
  So Phase H is proven on the real mod, with no probe and no key, and a command from a shell takes no pane's keyboard, so the keyboard goes where a real press will leave it.
  The loop starts nothing while `checking()` is true, as `herdr-app check` runs `init` for real.
- **One press at a time, and one Neovim a tab by its label.**
  The mod holds one flag while a press is at work and drops a press that finds it set.
  A tab's Neovim is the terminal that carries `herdr.nvim=<tab id>`, found fresh at each press, so two copies of the mod, or a mod reloaded mid-press, still find the one.
  The mod closes a pane only when its terminal carries the shown tab's label.
- **The link rule arrives while a scratch layout is shown.**
  Herdr adds a mod to the shown personal layout the first time it has link rules (`AGENTS.md`), which is a write of a layout file at a time of the app's choosing.
  Task 40 sees which files it writes, and `layouts/Ranch.json` is held by `cksum` across every step that adds a rule.
- **`Ranch` moves last, in one copy.**
  Its three places are made with `jq` in a scratch file, read back, and copied over `layouts/Ranch.json` once, whole (Task 56), as the `usage` block was.
  `keys.json` gains its two lines the same way, from a copy kept first, with the lines put before the last entry of `global` so no other line gains a comma.
- **A Cmd-click is one call that lets go.**
  `drive.sh cmdclick` presses Cmd, clicks and releases Cmd in one `cliclick` call, behind the looks `click` has, and releases Cmd again when the call fails: a Cmd left held turns the next keys into shortcuts, `cmd-q` among them.
- **Nothing of the hardening is built before the five things of assumption 25 are shown** (Task 60).
  They are shown on a scratch Neovim whose config folder is a scratch copy, so a setting is tried in the copy and no tracked file changes for a proof.
  Nothing live is run for them: no space, no click and no shot.
- **Red is seen twice before a fix, live and then headless.**
  Live first, by the Cmd-clicks of checks 31 to 35 on the config as it is, as the spec has no fix made before each route is shown with its canary written (Task 62).
  Then each case of `harden.test.lua` is written and seen red, with its canary written, before the fix that turns it green.
  After a fix, the fix taken out alone in a scratch copy turns its case red again (Tasks 71 and 79).
- **A hostile tree is one shape, made in two places.**
  A scratch folder holds the tree, `tree/`, and beside it `canary/`, outside the tree, where each route's canary would land.
  `harden.test.lua` makes its own under `/tmp`, by the harness, and removes it; a live check's, and the one Task 60 shows its five things on, is made by "Stage a hostile tree" in `$TMPDIR` and removed by "Remove a hostile tree" (Lines the spec leaves to this plan).
  No tree is set out anywhere else, and none is tracked.
- **A canary writes one empty file, and a case looks for its positive signal first.**
  The file is named for its route and lies in `canary/`.
  A case asserts that its route was walked, the mark of the shared rules, the text formatted, git's refusal, the name drawn as text, the `require` that found nothing, the request seen, and only then that the canary is not there.
  So a case fails when nothing ran, and Task 63 shows that once, with the linter taken away.
- **The harness is found by the test file's own path.**
  `tests/scratch.lua` is loaded by `dofile` from the folder its test file is in, and never by `require`: the Neovim that runs a test has no config, and `./?.lua` leads its `package.path`, which is the fourth route itself.
  It holds what two test files use, the scratch folder, the repo, the config's Neovim and how to ask it, and each test file keeps the helpers that are its own.
- **`init.lua` runs `lua/harden.lua` by its path.**
  Its first statement is a `dofile` of the file in the config folder (Open question 29).
  A `require` would look for a `harden.lua` in the working folder once the config's own were missing, as `./?.lua` still leads `package.path` at that moment: the closed state would run a file of the tree.
  With `dofile` a missing file is an error, `init.lua` stops there, and no plugin is loaded.
- **The git case proves the tracked file, found from the test file.**
  A scratch Neovim has the scratch folder for its `XDG_CONFIG_HOME`, so the git it starts reads no global config at all while that folder holds links alone, and a git case there would prove nothing of `git/config`.
  From Task 84 on the harness hands each Neovim of a case the tracked file, so this holds for a Neovim that `scratch_nvim` starts by itself.
  The case hands the config's Neovim `GIT_CONFIG_GLOBAL`, the `git/config` that lies beside `nvim/` by the path of the test file itself, so it is the tracked file that is read, and in a scratch copy the copy.
  A scratch copy holds `git/config` where its git looks for a global config, so there the case is shown to hold by the file it hands over, with an empty file handed over instead (Task 66).
- **A fix is closed by how it is made, and its closed state has its case in Phase K.**
  No fix keeps the way it replaces as a way back: the linter and the formatter have one set of arguments, `prettier` is off the lists, and `init.lua` has one statement.
  The case that takes away what a guard stands on, and the notice where a guard would else fail in silence, are Task 78's, for the fixes of both phases, each case red first (Open question 28).
- **A scratch copy is a scratch Neovim's config folder with its links made copies.**
  "A scratch copy" turns each link of the scratch config folder into a copy of what it led to, and copies `git/config` beside the folder.
  Task 60 tries its settings there, Tasks 71 and 79 take one fix out there at a time, and a task that shows a case fail on a change makes the change there; the tracked files are read and never written by any of them.
  It is always a scratch Neovim of its own, staged for the task that needs it and removed at that task's end: the one a phase runs its three test files on keeps its links, so those runs read the tracked config.
- **A live check runs the owner's Neovim as it is** (Open question 19).
  So at Task 62 the canaries of a hostile tree are written by the owner's own Neovim and git, on the owner's own data: that is what the route is.
  A canary is harmless by what it is, the tree's content is written out in this file and read before a run, and each run of `drive.sh` is asked first.
  A save in a live check is asked of the tab's Neovim through its socket, by `--remote-expr`, as the mod asks: `drive.sh` types into dialogs alone, and nothing is typed into a Neovim.
- **Each fix lives where the spec puts it, and nowhere else.**
  `lua/harden.lua` holds what must hold before any plugin and names none; `lua/plugins/markdown.lua` holds Markdown's three fixes; `lua/plugins/harden.lua` holds one spec for each of lualine, bufferline, lua_ls and Snacks; `lua/config/lazy.lua` gains `local_spec` alone; and `git/config` its one key.
  From the 2026-12-25 amendment `lua/plugins/harden.lua` holds jsonls too, beside lua_ls, and `nvim/lua_ls.json` the one setting of lua_ls (Phase L).
  From the ship of Checkpoint L that file holds two settings.
  `herdr-app/mods/tabs-nvim/` and `nvim/.markdownlint-cli2.yaml` are held to `bac0462` by the `git diff --stat` of the spec's Commands at both checkpoints, and no plugin, extra or tool is added: `nvim/lazyvim.json` and `nvim/lazy-lock.json` change by no line of this work.
- **The lockfile rule is a rule, with no hook.**
  A commit that changes `nvim/lazy-lock.json` is made only after the lines of "A scratch Neovim" pass on the new lock, whoever moved the lock and for whatever reason: the plugins as pinned, the health check, the three test files and the format check.
  It is what turns a plugin's dropped escape or changed component into a red case before it reaches a commit.
  This work moves no pin; a lock the owner moves while the phases run is the owner's commit, and passes those lines first.
- **A language server is looked at before each start by its command** (Open question 44).
  `cmd` of jsonls and of lua_ls is a function of `nvim/lua/plugins/harden.lua`, one helper for both: it asks what the server stands on, and either starts the program by its bare name through `vim.lsp.rpc.start`, or says the reason by `vim.notify_once` and fails with an error that holds nothing.
  Neovim makes no client of a command that fails, and says only what the error holds, by its installed source (`vim/lsp.lua`, `lsp.start`), so the one notice is the config's own.
  Built 2026-12-25 at Task 91: the helper looks for the program of either server on `PATH`, and for lua_ls at its file besides, so lua_ls with no program is held back and said as jsonls is.
  Changed 2026-12-25 at the ship of Checkpoint L: lua_ls's `cmd` is a function of its own around that helper, which hands the server a copy of `lua_ls.json` for each start and passes lazydev.nvim's message on with one more ahead of it (spec, "The six found since").
  The server stays on, so each later file is looked at again, and one that is read in once the file is back, or the program, has its server.
  Seen 2026-12-25 with two files of each type opened at once and one after the other, and with `lua_ls.json` taken away under a server that ran: one notice each time, no `config.lua` run, the server that ran left alone, and a file read in after it was put back marked.
  A first form failed with the reason in its error and turned the server off; it gave two notices where two Lua files were opened at once after lazydev.nvim was loaded, and ended a server that ran for another tree.
  The way Neovim's own docs name, a `root_dir` that gives no folder (`:help lsp-root_dir()`), does not hold for lua_ls: lazydev.nvim sets a `root_dir` of its own over it once a Lua file is open, by its installed source (`lua/lazydev/integrations/lspconfig.lua`).
  And a `cmd` that is a list never comes to a look where its program is missing: Neovim passes over such a server with a line in its log (`vim/lsp.lua`, `can_start`).
- **The harness hands each Neovim the tracked `git/config`.**
  `tests/scratch.lua` finds it from its own path, as `harden.test.lua` does, and names it in `GIT_CONFIG_GLOBAL` unless a case names another.
  So git's notice comes in the one case that takes the key away, and in no other Neovim of the three test files.
- **What must hold before a plugin is in `lua/harden.lua`, in the order it is read.**
  The threads' wrap stands after the two paths are set, as it hands those on; git's key stands before any plugin can start a git; and the loader of a file type's scripts, which Neovim turns on before it reads `init.lua`, is taken off and put on again there, so that the config's autocmd comes first.
- **The sweep's record is made below Neovim, and its names come from the record.**
  A small library, loaded into each Neovim of the sweep by `DYLD_INSERT_LIBRARIES`, stands before the calls that start a program, load a library, open a file or look for one, so it sees what Lua, a thread, Vim script and Neovim's own shell do alike.
  A wrap in Lua would miss the last two, and the backtick's shell is one of them.
  A first pass over a plain tree lists each name the config looks for there and does not find, and the hostile tree then holds a canary by each of them.
- **The closed states are cases of a task of their own, after the guard**, as in Phase K, so each is seen red on a fix that is there and has no look yet.

- **The tab bar knows what each page is for, as it is what opens them.**
  `panes()` gives a page's pane and no props, so a press cannot ask the window for the repo of the shown page.
  The tab bar keeps the folder it opened each page for in its own `localStorage`, under `pages`, by the pane's id, as it finds the new pane, and drops the ids that are gone at each write.
  An id is made up at random and used once, and Herdr's core keeps it with the tab beside the page's folder (seen 2026-12-26 in the scratch core's `docs.json`), so the record is right after a reload of the mod and after a restart.
  A page with no record, one the trial opened or one a command opened by hand, is taken for another repo's: its place gets a page the tab bar knows, so a press never gives the keyboard to the wrong repo.
  The other ways: the page says what it is for, by `setShared` or by the global object the mods share, but a mod's pane is not told its own id, and finds its row by the shown tab alone, which is another tab's as it is left; or the folder goes in the pane's name, which the header shows.
- **One page takes another's place as Neovim takes a page's.**
  The new one opens "down" under the old one, which then goes: tried 2026-12-26 in the scratch Herdr with a page of one repo under a page of another, the new one had the whole place, 710.5 px wide as before, and the keyboard.
  For a moment the tab has two, and it may have had two before, one opened by hand or one that came after its press had given up.
  So the new one is the page whose id was not in the window as the pane was split, and every other page of the tab is closed once it is there.
  A page of the same folder can take the place of one with no record, and the two then share one `localStorage`: the old one writes what the person was at as it closes, and the new one would have read it before.
  So a page puts back what was kept only once it is the one page of its tab.
- **A page stands on the top of its repo, whatever folder it is opened for.**
  `git status` names each file from the top, and the page put its own folder before those names.
  Seen 2026-12-26 with the page's own `git.js` on a folder `sub/` of a scratch repo: a new `notes.txt` at the top was listed with the text of `sub/notes.txt`, and its discard took the tracked and edited `sub/notes.txt` away, into the folder of what was discarded.
  The trial comes to it in a tab with no terminal, where the page is opened for Neovim's own folder, which IDE starts below the top.
  Both ends are mended: the page asks git for the top before its first read, and the tab bar asks it for the folder it has from Neovim, as the record it compares is a top.
- **A picker opened by hand is no view, and `herdr` leaves it as it leaves any other.**
  Seen 2026-12-26 in a scratch copy with the view taken out: a git status picker does what a picker of buffers does today.
  Under Files it stays, covered whole, and goes as the tree is closed or a file is picked in it; IDE gives it the keyboard; and `open` closes it, as the keyboard goes to a file.
  So `close_views` needs no rule for it.
- **What left Neovim's module is not kept for a caller that may be old.**
  A Neovim that was started before Task 100 has the old module and answers as it did; the tab bar asks it for `files` and `ide` alone, which both know.
  If its owner opens a git status picker by hand, its title still says "Changes" and lights nothing, until that Neovim is ended.

- **The module asks Snacks nothing until Snacks is there.**
  What the module looks at by itself, at a change of a window's size and for the title, asks Snacks in two places, `picker` and `file_window`, so the rule is one line in each: with no global `Snacks` no picker can be open, and the window a file is edited in is the current one.
  Each has a case that is red without it: the first a start that lacks any plugin, the second one that lacks Snacks itself, where the module gave the title up.
  A Snacks that is there and answers otherwise is told as before, as that is what the module's word is for.
  The other ways: a `pcall` around the look hides that too; and a look that starts at `User VeryLazy`, or that is skipped until Snacks is there, misses a change of the screen's width before it.
- **The start that lacks a plugin is a real one.**
  The harness gains `without(s, plugin, late)`, which gives what starts a Neovim of a case so: a data folder with every plugin but the one, proxies nothing answers at, and a config folder with a lock of its own.
  lazy.nvim takes no link for a plugin, so each is a folder with links in it; and it writes the lock anew at such a start, without the line of what is missing, so no case may start on the tracked one.
  With `late` git takes a second to fail: LazyVim holds what is said for half a second as it starts, and after that the module's error is raised in the middle of LazyVim's own setup and ends it.
  At a question a Neovim answers nothing but what mode it is in, so the one of a case goes past it by itself and counts how often.
  A case asks by the module's two groups, as the module says a word only as it takes its group away: seen 2026-12-28, the group is gone at every such start, and the question comes by timing.
  The plugin that is missing is `grug-far.nvim`, as nothing asks for it at a start, and in one case Snacks.
- **A run of a test file takes its own folder with it.**
  The harness and `view.test.lua` ended a run by `os.exit`, which leaves the folder of that Neovim's socket behind: `$TMPDIR/nvim.<user>` has 6152 of them, from 2026-12-07 on.
  They end it by `cquit` with the count from here on, which takes the folder and gives the same status; tried 2026-12-28 on all three files.
  What lies there is left, as a Neovim that runs may have its own in the same place.
- **The look's own plugin missing is said once.**
  LazyVim says that it could not load a colorscheme that is not there, and Neovim can wait for a key for that, while lazy.nvim's window names the plugin already.
  So `theme.lua` gives LazyVim a function in the place of the name, a form LazyVim has: it draws in `habamax` while the plugin's folder is not there, and in `rose-pine` otherwise.
  A theme that is there and fails is told by LazyVim as before; both tried 2026-12-28 in a scratch copy (Open question 58).
- **What other plugins make Neovim wait for is theirs.**
  In one pass over the 41 plugins but lazy.nvim, 2026-12-28, each missing in its turn with no network, 38 starts waited for a key, 34 of them for the module's error.
  On the drafts of this phase, in a pass where each was missing twice, at once and late, 16 plugins still brought a question, and none brought a word of the module or took a group of it, but for LazyVim, without which nothing loads the module.
  The 16 are what LazyVim or lazy.nvim itself asks for as it starts, LazyVim, Snacks, `which-key.nvim` and `lualine.nvim` among them, in their own words and by timing, and nothing here mends them (Open question 58).
- **A program's colors are read off the cells of a terminal.**
  A clean Neovim runs the program in its own terminal on Herdr's 16 colors and gives the color of each cell as a number, so a color that is off by one step is seen, which no eye and no picture shows.
  It is what drew the look at the spec step, now as one block of this plan; it also makes a page of each step, and a picture of that, for the eye.
  Built 2026-12-28: it keeps the cells of each step in the place of a page, and macOS draws the picture of them, as a browser with a home of its own asks the owner for a keychain.
  A program there has a home and a temp folder of its own, no network and nothing of the caller's environment, and atuin no daemon: in the first form their sockets came to lie in `/tmp`, beside those of the owner's own sessions.
- **On the page the tint of a word lies on the tint of its line.**
  So the parts that give the table's colors are not the table's percents: `1a` and `1f` behind the six digits for a line, and `1c` and `26` for a word on it, which come out at the table's colors, where 20 and 25 percent on top would be 15 and 19 steps of 255 off.
  A case lays one over the other, from the pane up, and holds what comes out to the table.
- **On the page a comment that is sent is quiet.**
  With what came in `ansi4`, "Sent" and "Code changed since" would have one color, so "Sent" has the theme's `muted`, as nothing is to be done there; "Not sent yet" stays `ansi3`, and "Code changed since" is what came.
- **The authors in lazygit are named in both places.**
  lazygit makes a color for each author from the name, `#62a73b` for one of 2026-12-28, which no theme reaches; `authorColors` with `blue` for all ends that.
  It stands in `lazygit/config.yml` and in `theme.lua` too, as Herdr hands the Neovim it opens no `XDG_CONFIG_HOME`: the lazygit in that one finds no file of `lazygit/`, and has the one Snacks writes alone, where the one in a Neovim from a shell reads both.
  Built 2026-12-28 at Task 113: below `gui.theme` in both, where lazygit 0.66.3 has it.
  For the same reason `theme.lua` names the row one stands at in a panel without the keyboard, which Snacks leaves out and lazygit draws in `#4d4d4d`; with both lines the two draw the same.
- **fisher takes its plugin out itself.**
  `fisher remove patrickf1/colored_man_pages.fish` takes its line out of `fish_plugins`, its two functions, and its record out of `fish_variables`, and needs no network; tried 2026-12-28 in scratch homes (Open question 57).
  With the files changed by hand and the record left, the next `fisher install` of anything writes the line back.
  That is what a pull leaves on another machine, so the same command runs there once, and `fish/README.md` says so; tried the same day on a scratch home with the files gone and the record there.
  `fisher update` is not run in the phase: with no network it took fisher's and pure's own files away, 52 functions to 2.
- **Two commits, and what each carries.**
  The first has the fix, what the harness gains and the three cases, four files of `nvim/`; it holds on the tree of `f58e282` by itself, where all three test files passed with it on 2026-12-28, and each case was red without its line of the fix.
  The second has all else, the documents with it, as they speak of both.
  Since the build's approval there is a third, which takes `wezterm/` out (Open question 59).
- **What is live when**, and what the owner opens to see it, which the stop of the build gives them as a list (spec success criterion 113):

  | Part | Goes live at | Is seen in |
  | --- | --- | --- |
  | `window` | the trial, and Tasks 107 and 108 | Herdr at once: the sidebar, the readout, the Changes page |
  | `editor` | the trial, and Tasks 104 and 109 | each Neovim that is started after it |
  | `agent` | Task 110 | the status line of every session at once; the theme in each session that is started after it |
  | `shell` | Tasks 112 and 113 | each new shell, with fzf, bat and a man page in it; lazygit at its next start |

From the 2026-12-31 amendment, History:

- **One page, two tabs, one thing drawn.**
  The page has `view`, one of `changes` and `history`; `tab` is Herdr's tab in its code already.
  It is kept under a key of its own, by the tab of Herdr and the repo's top: the page's place goes with its words, after a commit and at an emptied box, and would take it along.
  While History is shown no key of Changes acts and none of its bars is drawn, so under the graph stands the red line alone.
  The row of the tabs is drawn first on both, and under it the files or the graph: the two never share the pane, so there is no width at which the page turns, no edge to drag and no size to keep.
  What the trial had for that goes, `WIDE`, `dock`, `side` and the edge, and nothing of it stays as a setting.
  The list of what can be looked at comes back from `HEAD` as it stood, with `menu` of `parts.js` and `scopesOf` and `stepScope` of `model.js`, which the trial left in place and unused.
- **The rules of History stand in `history.js`.**
  It imports nothing of Herdr's, so Node holds it: the rows, the lines, the marks and the arrows of the graph, what it says of a read that was cut, the lit row of the list of branches, the rule for a name, the keys of History, and the words for what git refuses.
  `panel.js` draws what it gives, and `main.js` hands it what is there.
  `model.js` is the page's of Changes and is not changed, and neither are `diff.js` and `tokens.js`.
- **Two things run one at a time each.**
  `doing` is what is done to the tree: a stage, a commit, a discard, an undo, a pull or a going to a branch.
  `going` is which act of the network runs: a fetch, a pull or a push.
  A press that needs one of the two while it is held is not taken, and its button is dim; a pull needs both.
  So a fetch and a push run beside a stage or a commit, which they do not touch, and nothing writes the index beside a pull or a going to a branch.
  A going to a branch needs `doing` alone, and may run beside a fetch or a push, which name their branch.
  The trial has the two and does not ask `going` at a pull, which so starts beside a fetch or a push.
- **A clicked commit is looked at as one of the last 40 is.**
  What is looked at is a commit by its id, whichever commit of the graph it is, and the read gives its head by itself where the last 40 do not have it, as the trial's `picked` does.
  So Changes needs nothing new for it: the button of what is looked at names it by its short id and its subject, as it names one of the last 40, and the list lights no line for one it does not hold.
- **The graph is read only while History is shown.**
  The read is told how many commits it may give: 400 on History, none on Changes.
  The remotes and the refs are read on both, as the chip, the list of branches and the three buttons stand on both.
  The refs are asked in the order of the repo's branches, the remotes' and the tags, so a read that is cut loses tags first.
  A read without commits leaves the last graph as it is, its rows and its place, and only a read on History puts a new one in its place: so the graph is where it was left after a look at Changes.
- **A read that was cut says so, and never passes for a shorter one.**
  As a patch that was cut loses its last file, the refs and the commits lose a line that does not end, and History says that not all is shown (Open question 60).
  Each of the two ends in a mark of its own, as the patch does, so a cut that falls at a line's end is told too, and the read asks for one commit more than History draws, so 400 commits and 405 are told apart.
  Tried at the plan step with the trial's own read: `wide/` gave 5324 of its 6000 tags and 237 of its 300 commits, and `long/` 400 of 405, and nothing in what the read gave said so.
- **A remote that asks who one is has a stand-in.**
  A folder cannot ask, so the one refusal that needs a remote which does stands on a few lines of Node that listen on `127.0.0.1` alone (Lines the spec leaves to this plan).
  git is real there and so are its words, and nothing leaves this Mac; every other refusal stands on a folder.
  The spec's "with no network" for `git.test.js` is read so, and has its dated line.
- **What git is told for the four acts.**
  The hardening pass that the spec's Open question 22 asks of this step, run 2026-12-31 by a fresh security reader on scratch repos with canaries, in git 2.54.0, its main claims tried once more by the plan step.
  By the owner's answer the hooks of a repo and the programs its config names for a remote run at each of the four, so no switch makes a press safe in a tree that somebody else wrote with a `.git/config` of their own: a hook runs at every one, `reference-transaction` at a fetch that brings nothing.
  What is told is therefore little, and each thing holds a promise of the spec or closes what a plain clone can bring (Open question 62):
  - `-c protocol.ext.allow=never -c protocol.fd.allow=never` on all four, so an `ext::` and an `fd::` address are refused where a config allows them; with a config that allowed `ext::` the canary was written, and with the switch git said `fatal: transport 'ext' not allowed`.
  - `-c safe.bareRepository=explicit` on all four, so none of them runs in a folder that is laid out as a bare repo inside a clone, with the config and the hooks that the clone brought: this Mac's git has the key for itself, and the PC's has not.
  - `--no-track` where a new branch is made, so it has no upstream and says "Publish": under `branch.autoSetupMerge=inherit` it followed `origin/main`, and the page's Push would have sent it there.
  - A name that begins with a dash is never handed to git, for a branch of the repo's own and for a remote: a clone lands on a branch `--force-create=main` where the remote's `HEAD` names it, and `git switch --no-guess` took that name for a switch.
    The page refuses it in its own words; `--end-of-options` is not used, as the git of an Ubuntu 24.04 may not know it for `switch`.
  - What git says is drawn by the page's rule for a character that draws as nothing, in the red line and its tooltip: the words of a remote come through git as they were sent, an escape and a mark of direction among them, and `complaintOf` gave them on as they came.
  - A host that ssh does not know yet has words of its own, as that too is answered once in a terminal; and where ssh says that a host's identification has changed, the red line says that first, in ssh's own words, and never that it is to be done in a terminal.
  What the pass found and this leaves, as a terminal has it too, each written under the spec's "Known and left" at the plan's approval:
  - `pull.twohead` or a branch's `mergeOptions` turns the pull into a merge that its flags do not stop: with `pull.twohead=ours` git said `Merge made by the 'ours' strategy.`
  - A remote whose config maps its branches onto the repo's own moves and deletes them at a fetch, and `push.followTags` sends tags with a push.
  - A filter runs at a pull and at a going to a branch, `core.worktree` names where a switch writes, and `GIT_ALLOW_PROTOCOL` or `GIT_DIR` in Herdr's own environment beats what git is told.
  - A repo whose `core.hooksPath` a tool pointed into its own tree, as husky does, runs at a pull the hook that the pull has just brought.
  The flags of the spec hold against the keys the owner has, `pull.rebase` and `rebase.autoStash`: a pull of a branch that parted is refused, with no rebase and no stash.
  The command lines stand whole under "Lines the spec leaves to this plan".
  From Task 122's build, 2027-01-02: by the owner's answer the page refuses no name, and git gets `--` before the name of a branch of the repo's own that is gone to and before the remote of a push.
  git 2.54.0 then went to the branch `--force-create=main` and left `main` where it stood, and pushed to a remote named `--receive-pack=...` with no canary written; the source of git 2.43, which Ubuntu 24.04 has, takes `--` off in both programs in the same way.
  Which words are git's is told by how git ended, its code and its standard output, and no remote writes either (Task 122's Built lines).
- **A commit for each task.**
  Task 119's carries the two documents as the plan step left them, Task 120's the trial with the two tabs, and each later one its own files with its box.
  Each is on `main` and pushed at its approval, and a checkpoint commits what its fixes and its simplify step change.
  Each task goes live whole in the owner's window before its stop, so what the owner is asked to approve is what they can press.

## Dependency graph

```text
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

T26 the scratch proof ──> T27 this Mac on ranch, by layout.clone ──> T28 layouts/cards.json deleted
T28 ──> T29 the sweep outside the documents ──> T30 the documents moved, their links
T30 ──> T31 the ranch documents' lines ──> T32 the done documents' lines and entries
T32 ──> T35 the scratch proof of case ──> T36 this Mac on Ranch, by the way it picked
T36 ──> T37 the sweep outside the documents, for the capital ──> T38 the documents' lines by the third grep

                     ── Checkpoint E: the rename ──

T33 the wsl key, this Mac unchanged ──> T34 the README's Windows note

                     ── Checkpoint F: WSL ──
                     (the Windows proof: its box stays open)

T40 the nine proofs ──> T41 nvim/ installs as pinned ──> T42 the pure rules of the view
T42 ──> T43 the Files view ──> T44 the Changes view ──> T45 a file at its line
T46 the config documents

                     ── Checkpoint G: nvim-config ──

T47 the clone as the shipped tab bar ──> T48 the rules of a tab's Neovim
T48 ──> T49 the first press starts it ──> T50 hide and show
T50 ──> T51 another folder, a lost one, a second tab
T52 the upkeep takes the third clone

                     ── Checkpoint H: nvim-pane ──

T58 a hidden Neovim that does not answer gets its pane ──> T53 the two buttons
T53 ──> T54 the two keys ──> T55 links ──> T56 Ranch in its three places
T57 the amendment's documents
T56 ──> T59 the test step's three corrections

                     ── Checkpoint I: nvim-entry, complete ──

T60 the five proofs ──> T61 the harness shared ──> T62 the five routes live, red
T62 ──> T63 the linter ──> T64 the formatter ──> T65 prettier out
T65 ──> T66 safe.bareRepository ──> T67 the two paths ──> T68 the root's name
T68 ──> T69 the generic guard ──> T70 no trust tier ──> T71 each fix taken out
T71 ──> T72 the five routes live, green

                     ── Checkpoint J: harden-routes ──

T73 bufferline's names ──> T74 lua_ls's request ──> T75 local_spec and the sqlite path
T75 ──> T76 modeline ──> T77 what escapes today ──> T78 closed and loud
T78 ──> T79 each fix taken out ──> T80 states 20 and 21
T81 the amendment's documents

                     ── Checkpoint K: harden-rest, complete ──

T82 the three proofs ──> T83 the sweep on the config as it is
T83 ──> T84 git's key and the harness ──> T85 the threads ──> T86 the providers
T86 ──> T87 the scripts of a file type ──> T88 jsonls ──> T89 lua_ls
T89 ──> T90 the guard ──> T91 closed and loud ──> T92 what the sweep found
T92 ──> T93 each fix taken out ──> T94 the sweep on the fixes ──> T95 the amendment's documents

                     ── Checkpoint L: harden-found, complete ──

T96 the page's own folder ──> T97 the press from another repo
T97 ──> T98 the page's keys ──> T99 what the page left out
T99 ──> T100 Neovim's view goes ──> T101 the tab bar's words
T101 ──> T102 each line taken out, a frame's cost ──> T103 the amendment's documents

                     ── Checkpoint M: files-ide-changes, complete ──

T104 a start that lacks a plugin ──> T105 Herdr keeps the key ──> T106 the one table
T106 ──> T107 the warnings ──> T108 the page ──> T109 Neovim ──> T110 Claude Code
T110 ──> T111 WezTerm ──> T112 fish and what it hands on ──> T113 lazygit
T113 ──> T114 each line taken out ──> T115 the amendment's documents

                     ── Checkpoint N: one-look, complete ──

T116 Herdr opens, sessions are back ──> T117 the tests keep away ──> T118 its own account

                     ── Checkpoint O: after-a-restart, complete ──

T119 what nothing has shown ──> T120 two tabs ──> T121 no comment

                     ── Checkpoint P1: two-tabs ──

T121 ──> T122 what git is told ──> T123 going to a branch ──> T124 Fetch, Pull and Push

                     ── Checkpoint P2: four-acts ──

T124 ──> T125 a click on a commit ──> T126 what History leaves out ──> T127 its keys

                     ── Checkpoint P3: the-graph ──

T127 ──> T128 its look ──> T129 the documents

                     ── Checkpoint P4: history, complete ──
```

Highest risk first: T1 and T2 decide whether any pointer check can run.
In Phase D, T12 decides whether the readout can be built as the spec has it, and T13 is the one edit outside the repo.
T15, the totals scan, and T16, the model rows, sat between T14 and T17 until they were dropped 2026-11-29 (spec decisions log).
In Phase E, T26 decides whether the delete goes ahead, and its block is the one thing in the two phases that could reach the owner's terminals.
T35 runs the same block and picks the move to `Ranch`, or stops the build for the owner before anything on this Mac moves.
In Phase F, T33 is the one edit of `settings.json`.
In Phase G, T40 decides whether the amendment can be built as the spec has it, and holds the first of its two restarts.
In Phase H, T49 is the first code that starts a program in the owner's window, and T51 the first that closes a pane.
In Phase I, T54 is the one edit of `keys.json` and T56 the one edit of `layouts/Ranch.json`, each after everything it leans on is proven in a scratch layout.
In Phase J, T60 decides whether the amendment can be built as the spec has it, T62 is the one task in which the owner's Neovim runs a canary of a tree, and T66 is the one edit of `git/config`, which every git on this Mac reads.
In Phase K, T74 leans on a language server's own timing, and T76 turns one of the 82 cases of `herdr.test.lua` red before it gives that case its own error.
In Phase L, T82 decides whether the amendment can be built as the spec has it, T84 changes the harness that all three test files stand on, and T87 is the fix whose first form broke `open` at Checkpoint K's ship.
In Phase M, T96 mends what is live and can lose a line of work, T97 is the one task that closes a pane where nothing closed one before, and T98 leans on what Herdr tells a mod's pane, which its docs do not say.
In Phase N, T105 decides whether the window's part can stay as it is, and T110 and T112 are the two that write outside the repo, in `~/.claude` and in fish's own record.
In Phase P, T119 decides whether the build goes on before the owner has said what a remote that asks may do, T120 is the one task that takes code of the trial away, and T122 is the one that says what a repo somebody else wrote may run at a press.

## What every checkpoint runs

1. **Test:** the unit test loop from the spec's Commands section, `herdr-app check` on the two mods, `herdr-app status` with no errors, no `*.error` file, `herdr-app shot` reviewed at full size.
   Until Task 14 makes `mods/usage`, the loop and the load check run without it; from then on the loop has five folders and the load check three mods.
   From Checkpoint A on, `shellcheck herdr-app/e2e/drive.sh` with no finding.
   Then the pointer and key checks the checkpoint lists, by `drive.sh`, with the coordinates checked against a shot before the first click.
   Afterwards the shown space, the shown layout, the sidebar width and the front app are put back, and `herdr-app ls`, `hc ls` and `git worktree list` show no capture left.
   A check that cannot be driven is reported as not run, never forced by editing code.
   Restart checks run at Checkpoint D (check 3) and at Checkpoint C (checks 1 and 2, with 3 seen again in the same restart), each after the owner's go-ahead, as each restarts the app.
   From Checkpoint E on, the test step also runs the three greps of the spec's Commands section and the link check below.
   Checkpoints E and F run no pointer or key check and no restart check: neither phase changes what a pointer or a key does, and the checks of Checkpoint C and of Tasks 23 to 25 stand.
   From Checkpoint G on, the test step also runs the lines of "A scratch Neovim" below on a scratch Neovim staged for it: the plugins as pinned, the health check, the two test files of `nvim/tests/`, the format check, the `grep` for AI helpers, and the two files of the config held to their copies.
   From Task 47 on the load check takes `tabs-nvim` as a fourth mod, and from Task 48 on the unit test loop takes `mods/tabs-nvim` as a sixth folder.
   Checkpoint G runs no pointer or key check but `cmdclick`'s own, and no restart check: the restart of Task 40 is that task's.
   Checkpoint H runs the presses of Tasks 49 to 51 again on the final code, by the mod's two commands, and Checkpoint I the spec's pointer and key checks 18 to 30 on `Ranch`, and restart check 4 after the owner's go-ahead.
   A Neovim a check started is ended by its socket before its capture is removed, as a hidden one has no pane for a close to end.
   After each, no Neovim, socket, space, repo, probe or scratch layout of a check is left: `herdr-app ls`, `hc ls`, `ls herdr-app/mods herdr-app/layouts`, `ls ~/.cache/herdr-ranch-nvim` and `pgrep -fl 'nvim.*--listen'` show none but the owner's own.
   From Checkpoint J on, the lines of "A scratch Neovim" run three test files, `harden.test.lua` the third, and the format check takes the config's Lua whole.
   The test step also runs the lines of the spec's Commands for the 2026-12-22 amendment: the tracked git config read as the global one, which prints `explicit`, and the `git diff --stat` that holds the tab bar's clone and the rules of markdownlint to `bac0462`, which prints nothing.
   Checkpoint J runs no pointer or key check of its own: checks 31 to 35 are Task 62's, red, and Task 72's, green, and a route whose fix changed after Task 72 is clicked again, asked first.
   Checkpoint K runs checks 31 to 35 once more, green, as Task 72 ran them, on the code as Phase K left it, each run of `drive.sh` asked first (Open question 32), and no restart check.
   After each, no hostile tree, canary, scratch copy or scratch space is left either: `ls /tmp "${TMPDIR%/}" | grep ranch-` names the trial's folder of the plan step alone, until Checkpoint J removes it.
   Checkpoint L is one step, the ship, which holds the test step and the review (owner's word of 2026-12-25): what each still runs there is in its boxes.
   Its lines of the spec's Commands are those of Checkpoint K and one more, the `git diff --stat` to `8148bcb`, which names files of `nvim/` that the spec's Project structure has for the amendment and no other.
   It runs checks 33, 34 and 35 once more, green, after one go-ahead for the space and every click, on the bytes that are committed, and no restart check; checks 31 and 32 are not clicked, as `nvim/lua/plugins/markdown.lua` is not touched.
   After it no sweep is left either: `ls /tmp "${TMPDIR%/}" | grep ranch-` names nothing of the phase.
   From Task 96 on the unit test loop takes `mods/changes-review` as a seventh folder, and the load check takes it as a fifth mod.
   Checkpoint M is one step, the ship, as Checkpoint L is.
   Its lines of the spec's Commands are those of the 2026-12-26 amendment and the tracked git config read as the global one; the `git diff --stat bac0462` no longer holds the tab bar's clone, which this amendment changes, and `git diff --stat 74affda` holds the rules of markdownlint, the lock and the extras in its place.
   It runs checks 36 to 50 and restart check 5 in the scratch Herdr, so none of them asks for the owner's window, pointer or restart, and checks 18 to 30 there too, with the words the spec changed in them, as the phase rewrites the press they ask; none of checks 1 to 17 and 31 to 35, as no card, no route of a hostile tree and no `drive.sh` is touched.
   After it neither the scratch Herdr, its helpers nor the page's repos are left: `ls /tmp "${TMPDIR%/}" | grep ranch-` names nothing of the phase.
   Checkpoint N is one step, the ship, as Checkpoints L and M are (Open question 56).
   From Task 106 on `e2e/` has `palette.test.js` beside `drive.test.js` in the unit test loop, and from Task 109 on the lines of "A scratch Neovim" run four test files, `theme.test.lua` the fourth.
   Its lines of the spec's Commands are those of the 2026-12-28 amendment, with `git diff --stat f58e282` in the place of the one to `74affda`.
   It draws the programs of the look and runs the check of the status line once more, on the live files, and checks 51 to 53 in the scratch Herdr; none of checks 1 to 50, as the phase changes what is drawn and no press, key or route.
   After it neither the scratch Herdr nor a home of the look is left: `ls /tmp "${TMPDIR%/}" | grep ranch-` names nothing of the phase, and neither does `find /tmp/ -maxdepth 2 \( -path '/tmp/nvim.*/*' -o -name 'atuin.sock' -o -name 'lazygit-*' -o -name '*ranch-look*' \)`, as `/tmp` is where a program puts its sockets that has no temp folder.
   Checkpoints P1 to P4 are four steps each, test, review, simplify and ship, each with a stop of its own, as Checkpoint O is (the pipeline of 2026-12-30).
   From Task 120 on `main.test.js` loads again, so the count of `mods/changes-review` has its cases, and from Task 122 on that folder has `history.test.js`.
   Their test step runs the page's own tests, the load check of `changes-review`, `herdr-app status`, the search for `*.error` files, and each done line of the checkpoint that a command can judge, by a script whose output is read and not by a model that reads the code.
   The unit test loop of eight folders runs whole once, at the ship of Checkpoint P4.
   Their lines of the spec's Commands are those of the 2026-12-31 amendment, and of the 2026-12-26 one the three switches of a read.
   The pointer and key checks run in the scratch Herdr, by real clicks and keys on the repos of History, so none of them asks for the owner's window, pointer or restart: 54 at Checkpoint P1, 56 to 59 at Checkpoint P2, 55 and 60 at Checkpoint P3, and 54 to 60 once more at the ship of Checkpoint P4, on the bytes of its head.
   At that ship those of checks 36 to 50 that press the page's first bar, its second bar or the list of what can be looked at are run again there too, with the words this amendment changed, and the log says which; none of checks 1 to 35 and 51 to 53, as no card, no route of a hostile tree, no press of the tab bar and no `drive.sh` is touched.
   No check and no test reaches a real remote: a remote is a folder beside the scratch repo, or the stand-in that asks who one is, which listens on this Mac alone.
   After each checkpoint neither the scratch Herdr, the repos of History nor a stand-in is left: `ls /tmp "${TMPDIR%/}" | grep ranch-` names nothing of the phase, and `pgrep -fl ranch-` names no process of it.
2. **Review:** five-axis review of the checkpoint's diff by a fresh `agent-skills:code-reviewer`, findings fixed or answered, then a simplification pass.
   From the pipeline of 2026-12-30, at Checkpoints P1 to P4: three fresh reviewers at once, of the code, of the security and of the tests, on the commits since the last checkpoint, each on a copy of its own, none of which starts a Herdr or writes under `~/.config`.
   Each Critical and Required finding is fixed as a class, tests first, then the checks run again; a round that raised one gets one more on the fixes, three at most, and every lower finding is logged and left.
   The simplification pass is a step of its own after it, and leaves its edit uncommitted for its stop.
3. **Ship:** one commit on `main` with the message listed at the checkpoint, no push, no co-author line.
   The commit carries its own ticks and the status line of this file.
   At Checkpoint N it is two, the fix of Neovim's start and then the look, and the second carries the ticks.
   From the pipeline of 2026-12-30, at Checkpoints P1 to P4: the tasks' commits are on `main` and pushed already, each at its approval, so the ship proves the checkpoint's done lines once more on its head, gives one go or no-go with the way back, and at the owner's yes pushes what the checkpoint's own steps committed.
   The way back from a checkpoint is `git revert` of its commits, the newest first; nothing of the phase writes outside the repo but what a check discards, which stays in `~/.cache/herdr-ranch-discarded/`.
4. **Report:** what was done and proven, then stop and ask for approval.
   Build, test, review and ship are each their own step with their own stop.
   From the 2026-12-25 amendment: at Checkpoint L the test step and the review are in the ship, with its one stop.
   From the 2026-12-26 amendment: the same at Checkpoint M.
   From the 2026-12-28 amendment: the same at Checkpoint N (Open question 56).

## Lines the spec leaves to this plan

All paths are relative to `~/.config`, and the blocks are bash and zsh syntax, as in the spec's Commands section.
No comment in a block holds a `'`.

```sh
# Stage a readout capture: a scratch folder in $TMPDIR and a scratch layout, a copy of Ranch whose usage block reads from
# that folder, shown. One line, as a shell keeps no variable for the next command: it prints "layout=<name> dir=<path>",
# which the removal takes back. The made-up feed is $dir/limits.json, and a capture has nothing else made up.
# The layout is built in the scratch folder and copied in once, whole, and nothing is copied while Ranch has no usage block.
# The names are printed before the switch, so a switch that fails still leaves them to remove by. Each of the three lines
# stops before anything is made, switched or removed when it is not run from the folder herdr-app is in.
[ -e herdr-app/layouts/Ranch.json ] || { echo "not the folder herdr-app is in: $PWD" >&2; false; } && dir=$(mktemp -d "${TMPDIR:?}/usage-capture.XXXXXX") && layout=usage-capture-${dir##*.} && jq -e --arg feed "$dir/limits.json" 'if any(.. | objects; .id? == "usage") then (.. | objects | select(.id? == "usage") | .content.props) = {feed: $feed} else error("Ranch has no usage block") end' herdr-app/layouts/Ranch.json > "$dir/layout.json" && cp "$dir/layout.json" "herdr-app/layouts/$layout.json" && printf 'layout=%q dir=%q\n' "$layout" "$dir" && herdr-app do layout.switch "{\"name\":\"$layout\"}"
# Settle a readout capture: in one shell, the line "Stage a readout capture" printed, then this, before the removal. The
# layout file of the capture is saved once more with the usage block at the height the app holds for it, and the app then
# drops its file of that layout under layouts/.state/ by itself, so the removal leaves nothing there. That file is read and
# never written or removed here. One that stays is named and the line fails. The folder and the layout are held to the
# same names as in the removal.
[ -e herdr-app/layouts/Ranch.json ] || { echo "not the folder herdr-app is in: $PWD" >&2; false; } && case $dir in "${TMPDIR:?}"/usage-capture.[[:alnum:]][[:alnum:]][[:alnum:]][[:alnum:]][[:alnum:]][[:alnum:]]) [ "$layout" = "usage-capture-${dir##*.}" ] || { echo "not the layout of that capture: $layout" >&2; false; } && state=herdr-app/layouts/.state/$layout.json && { [ ! -e "$state" ] || { px=$(jq -e '.nodes.usage.size.px' "$state") && jq --argjson px "$px" '(.. | objects | select(.id? == "usage") | .size.px) = $px' "$dir/layout.json" > "$dir/settled.json" && cp "$dir/settled.json" "herdr-app/layouts/$layout.json" && sleep 3; [ ! -e "$state" ] || { echo "state file still there: $state" >&2; false; }; }; } ;; *) echo "not a readout capture: $dir" >&2; false ;; esac
# Remove a readout capture: in one shell, the line "Stage a readout capture" printed, then the settle line, then this: Ranch shown again, then
# the scratch layout and the folder. Nothing is switched or removed unless the folder is one that line makes and the layout
# is named after it. The name of the folder ends in six letters or digits, as mktemp makes it.
[ -e herdr-app/layouts/Ranch.json ] || { echo "not the folder herdr-app is in: $PWD" >&2; false; } && case $dir in "${TMPDIR:?}"/usage-capture.[[:alnum:]][[:alnum:]][[:alnum:]][[:alnum:]][[:alnum:]][[:alnum:]]) [ "$layout" = "usage-capture-${dir##*.}" ] || { echo "not the layout of that capture: $layout" >&2; false; } && herdr-app do layout.switch '{"name":"Ranch"}' && rm -f -- "herdr-app/layouts/$layout.json" && rm -rf -- "$dir" ;; *) echo "not a readout capture: $dir" >&2; false ;; esac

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
 # waited <input> <session> <ms>: the input as that session gives it once it has waited so long on the API
 waited() { jq -c --arg s "$2" --argjson ms "$3" '. + {session_id: $s, cost: {total_api_duration_ms: $ms}}' <<<"$1"; }
 # answers <input> <HC_TERMINAL_ID> <session>: that session before an answer and right after it, when alone it writes the limits
 answers() { run "$(waited "$1" "$3" 1)" "$2"; run "$(waited "$1" "$3" 2)" "$2"; }
 # holds <the names a folder has, each with a space after it> <the folder>
 holds() { [ "$(ls -A "$2" | tr '\n' ' ')" = "$1" ]; }
 fail() { printf 'FAIL %s\n' "$1"; rm -rf -- "$home"; exit 1; }
 # shows <input> <the text of the line, empty for no line> [<HC_TERMINAL_ID>, t1 when not given]: the line is that text
 # in its one color and nothing else. The dot goes on after the command: $(...) drops the newlines a text ends in, and
 # one after the line is not the line.
 shows() { local out; out=$(run "$1" "${3-t1}" && printf .) || fail "the command did not end with 0 for: $1"; [ "$out" = "${2:+$(printf '\033[35m%s\033[0m' "$2")}." ] || fail "not the line \"$2\" for: $1"; }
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
 # a session seen for the first time writes no limits, as when it last heard is not known
 rm -f "$feed"; run "$(waited "$with" s0 1)" t1 > /dev/null; [ ! -e "$feed" ] || fail "a session seen for the first time wrote its limits"
 rm -f "$feed"; answers "$with" t1 s1 > /dev/null
 jq -e --argjson in "$with" --argjson now "$now" '(keys == ["rate_limits", "written_at"]) and .rate_limits == $in.rate_limits and (.written_at | . == floor and . >= $now * 1000 and . < ($now + 600) * 1000)' "$feed" > /dev/null 2>&1 || fail "no feed from a Herdr terminal, or not the limits alone with a write time in milliseconds"
 [ "$(stat -f %Lp "$feed")" = 600 ] && [ "$(stat -f %Lp "$usage")" = 700 ] && holds 'limits.json seen ' "$usage" || fail "the feed or its folder is not private, or a temp file is left"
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
 rm -f "$feed"; answers "$with" '' s1 > /dev/null
 jq -e --argjson in "$with" '.rate_limits == $in.rate_limits' "$feed" > /dev/null 2>&1 || fail "no feed from outside Herdr"
 [ "$(ls -A "$ctx")" = t1.json ] || fail "a context feed from outside Herdr, or a temp file left beside one"
 cp "$feed" "$home/kept.json"
 for input in "$without" "$with $with" '{"rate_limits":{}}' '{"rate_limits":"none"}' '{"rate_limits":[1]}'; do answers "$input" t1 s1 > /dev/null; done
 for input in 'not json' 'null' '[1]' '"none"'; do run "$input" t1 > /dev/null; done
 cmp -s "$feed" "$home/kept.json" || fail "an input with no limits, or of two values, changed the feed"
 mkdir "$home/bin" && printf '#!/bin/sh\nexit 1\n' > "$home/bin/mv" && chmod +x "$home/bin/mv" || fail "the scratch home"
 run "$(waited "$longer" s1 1)" '' > /dev/null
 waited "$longer" s1 2 | PATH=$home/bin:$PATH HOME=$home HC_TERMINAL_ID='' bash "$script" > /dev/null 2>&1 || fail "a rename that fails ended the command badly"
 cmp -s "$feed" "$home/kept.json" && holds 'limits.json seen ' "$usage" || fail "a rename that fails changed the feed or left its temp file"
 # two sessions that hear at the same time, one answer more for each at every round
 for n in $(seq 3 42); do
   one=$(waited "$with" s1 "$n"); two=$(waited "$longer" s2 "$n")
   run "$one" '' > /dev/null & run "$two" '' > /dev/null & wait
   jq -es 'length == 1' "$feed" > /dev/null 2>&1 || fail "two writers at once left a feed that is no one value"
 done
 holds 'limits.json seen ' "$usage" || fail "a temp file is left after two writers"
 mkdir -p "$ctx/sub" "$ctx/olddir" "$home/.cache/other" "$usage/sub" "$usage/.limits.dir" || fail "the scratch home"
 # Twice, as find counts days one way for each COMMAND_MODE, and the edges are to hold whichever a session has.
 for mode in unix2003 legacy; do
   for old in "$ctx/old.json" "$ctx/sub/old.json" "$ctx/olddir" "$usage/old.json" "$home/.cache/other/old.json"; do aged $((8 * 86400 + 7200)) "$old" || fail "the scratch home"; done
   for old in "$usage/.limits.old" "$usage/sub/.limits.old" "$usage/.limits.dir"; do aged $((86400 + 7200)) "$old" || fail "the scratch home"; done
   aged $((8 * 86400 - 7200)) "$ctx/new.json" && aged $((86400 - 7200)) "$usage/.limits.new" || fail "the scratch home"
   COMMAND_MODE=$mode answers "$with" t1 s1 > /dev/null
   [ ! -e "$ctx/old.json" ] && [ -e "$ctx/new.json" ] || fail "the prune of the context feed, with find as $mode"
   [ -e "$ctx/sub/old.json" ] && [ -d "$ctx/olddir" ] && [ -e "$home/.cache/other/old.json" ] || fail "the prune took more than the old files of the context feed folder, with find as $mode"
   [ ! -e "$usage/.limits.old" ] && [ -e "$usage/.limits.new" ] || fail "the sweep of the temp files a run left, with find as $mode"
   [ -e "$usage/old.json" ] && [ -e "$usage/sub/.limits.old" ] && [ -d "$usage/.limits.dir" ] || fail "the sweep took more than the old temp files of the limits feed folder, with find as $mode"
 done
 echo "feeds: the limits from both, once a session has had an answer, alone, private and in milliseconds, left by nine inputs with no limits and by a rename that fails, one value after 40 rounds of two writers; the context feed from a Herdr terminal alone, private and in milliseconds, with the tokens added up and the window, gone after an input of two values and after an empty one, written again after each, and none written or removed for five ids that are no plain name"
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
Amended 2026-12-28 at the plan step for one look, and tried again in bash and in zsh.
The line's color is the terminal's own magenta, `\033[35m`, where it was a fixed one.
The half on the feeds had stopped at "no feed from a Herdr terminal" since the script of 2026-12-08, which writes the limits only once a session has waited on the API since its line last ran, and keeps how long in a folder `seen` beside the feed.
So each input that is to write, or could, comes from a session that has, by `answers`, two sessions write at once in the 40 rounds, and one that is seen for the first time writes none.
On the script as it is the run stops at the line, by its color; on a copy with the new color it passes, and six breaks of that copy each stop it, at six things: a rename that fails, an input with no limits, the sweep, the feed from a Herdr terminal, two writers at once and a session seen for the first time.
The stage line was cut to the feed alone on 2026-11-29, with the owner's ruling, and is tried again at Task 20.
"Settle a readout capture" joined them on 2026-11-29 at the build's stop, at the owner's answer to open question 6.
It was tried in bash and in zsh on a made-up tree: with no state file it writes nothing, with one that nothing drops it saves the layout at the held height and fails naming the file, with one dropped a second later it passes, with one that holds no height for the block it writes nothing and fails naming the file, and it stops at the removal's six wrong ones with nothing written.
Then once against the live window: the block held 98, the app dropped the capture's state file after the save, the removal left nothing, and `layouts/.state/cards.json` had the `cksum` it had before.

From the 2026-12-02 amendment:

```sh
# The scratch Herdr: what the app shows when the file of the shown layout vanishes, and with WAY the scratch proof
# of case. A second Herdr on a home, a herdr-core session and XDG folders of its own, all in one folder under /tmp,
# removed at the end whatever happens.
# /tmp and not $TMPDIR: the path of a socket holds 104 bytes on macOS, $TMPDIR takes 49 of them, and the holder of
# a core has its socket 54 bytes below the scratch folder.
# In the inner brackets every herdr-app and hc is the scratch one, what a Herdr terminal hands down of the live
# core is dropped, and HC_INSTALL_DIR sends the links of an install to the scratch folder.
# Nothing is started unless the scratch environment finds no running Herdr and no core but one of its own. A core
# is its own when it differs from the live one by its id and by its pid and a core.json below the scratch folder
# holds its id. No other core is stopped, and no process is ended but by a pid the run wrote down with the time it
# started, by the pid of such a core, or by the name of the scratch folder in its command line.
# The live app is asked for its status and its lists alone, outside those brackets, before and after.
# Each call is bounded by timeout, so a Herdr that stops answering ends the run and does not hang it.
# It shows a scratch layout with one click saved, as cards has clicks saved, removes its file, reads the window at
# once and ten seconds on, and again after a restart of that Herdr, and picks another layout; then a second scratch
# layout, picked away from at once and held to stay up ten seconds more. What it read is in the folder it prints
# first: a status, the files and a shot for each read, and the tree of the scratch folder as it was at the end.
# WAY=1 or WAY=2 is the scratch proof of case: what the app does with a clone whose name differs from its source by
# case alone, on a disk that ignores case. Its home has seen the welcome before its first start, as the live one has.
# It shows a scratch ranch, a copy of main with one click saved, and moves it to Ranch: by one clone of ranch as Ranch
# with WAY=1, and with WAY=2 by a clone as ranch-move, the delete of ranch.json, a clone of ranch-move as Ranch and the
# delete of ranch-move.json, each file deleted once the window shows the clone made from it. With WAY=2 the click on
# ranch-move is set to 320 px before its clone, so a click the clone carried reads 320, and the one the file of clicks
# of ranch, which stays, would give reads 300. It reads the window and shoots Settings on Look after the move and again
# after a restart, and after each shot holds that Herdr to keep running ten seconds more. Its gate is met when both
# times layouts/ lists Ranch.json, in that case, beside the shipped three and no other, the status and the record name
# Ranch with no error, the file is whole, and that Herdr kept running. The click decides nothing, as a lost one is set
# again by its command: it is said, with what layouts/.state/ lists. The shots of Settings are read by eye.
# It ends with 0 when the gate is met and nothing is left or changed, with 1 when the gate is not met or a FAIL
# line says why, and with 3 when the gate is met and a LEFT or a CHANGED line is printed.
# SCRATCH names a folder a run left behind: its Herdr and its core are ended, by the pids that run wrote down when
# neither answers, and the folder is removed, and nothing else is done. It then ends with 0 when all of it is gone,
# with 3 after a LEFT line and with 1 after a FAIL line.
# The folder stays when something of it still runs, or when a link of the live install points into it.
# It is fed to /bin/bash, where no function of the shell of an agent stands in for find, grep or pkill.
(set -u
 case ${WAY-} in ''|1|2) ;; *) echo "WAY is 1 or 2, or not set: $WAY" >&2; exit 1 ;; esac
 unset HERDR_APP_HOME HC_SESSION HC_SOCKET
 herdr-app() { timeout -k 2 20 herdr-app "$@"; }
 hc() { timeout -k 2 30 hc "$@"; }
 root=${SCRATCH:-$(mktemp -d /tmp/ranch-scratch.XXXXXX)} || exit 1
 case $root in /tmp/ranch-scratch.[[:alnum:]][[:alnum:]][[:alnum:]][[:alnum:]][[:alnum:]][[:alnum:]]) ;; *) echo "not a scratch Herdr: $root" >&2; exit 1 ;; esac
 drop() { [ -n "${SCRATCH-}" ] || rm -rf -- "$root"; exit 1; }
 core() { jq -r 'select(.core.id and .pid) | "\(.core.id) \(.pid)"' 2>/dev/null; }
 # apart <id pid>: a core that runs and is not the live one, neither by its id nor by its pid
 apart() { [ -n "$1" ] && [ "${1% *}" != "${live% *}" ] && [ "${1#* }" != "${live#* }" ]; }
 # ours <id pid>: one apart from the live one whose id a core.json below the scratch folder holds, as the live core
 # has its id in one below its state folder, with ten seconds for a core just started to write it
 ours() { apart "$1" || return 1; k=0; until find "$root" -name core.json -exec jq -r '.id // empty' {} + 2>/dev/null | grep -q -x -F -e "${1% *}"; do [ "$k" -lt 20 ] || return 1; k=$((k + 1)); sleep 0.5; done; }
 # born <pid>: the pid with the time it started, which no other process has
 born() { LC_ALL=C ps -o pid=,lstart= -p "$1" 2>/dev/null | tr -s ' ' | sed 's/^ //; s/ $//'; }
 # links: where the links of the live install point
 links() { for l in "$HOME/.local/bin/hc" "$HOME/.local/bin/herdr-core" "$HOME/.local/bin/herdr-app" "$HOME/.local/share/herdr-core/current"; do echo "$l -> $(readlink "$l" 2>/dev/null)"; done; }
 # lists: what the live app and the live core hold, their versions and those links. strays: what runs by the name
 # of a core or of a Herdr started from a shell, and the folders of a core start, whose they are not told. pgrep
 # leaves out its own ancestors, the holder of the terminal this is fed from among them.
 lists() { herdr-app ls | jq -c '[.spaces[] | {id, tabs: [.tabs[].id]}]'; hc ls --json | jq -c '[.terminals[].address]'; herdr-app status | jq -c '{layout, errors}'; herdr-app --version; hc --version; links; }
 strays() { for p in $(pgrep -x herdr-core; pgrep -x herdr-app); do ps -o pid=,command= -p "$p"; done | sed 's/^ *//' | sort; find /private/tmp -maxdepth 1 -name 'hc-launchd-*' | sort; }
 live=$(hc server status | core); [ -n "$live" ] || { echo "the live core does not say which it is" >&2; drop; }
 before=$(lists); ran=$(strays); seen=
 [ -n "${SCRATCH-}" ] || { seen=$(mktemp -d "${TMPDIR:?}/ranch-proof.XXXXXX") && mkdir -p "$root/config" "$root/state" "$root/data" "$root/cache" "$root/bin"; } || drop
 echo "scratch: $root reads: ${seen:-none}"
 # From here to the closing bracket every herdr-app and hc is the scratch one.
 (export HERDR_APP_HOME="$root/home" HC_SESSION=scratch HC_INSTALL_DIR="$root/bin" XDG_CONFIG_HOME="$root/config" XDG_STATE_HOME="$root/state" XDG_DATA_HOME="$root/data" XDG_CACHE_HOME="$root/cache" HERDR_TELEMETRY=0 DO_NOT_TRACK=1
  unset HC_TERMINAL_ID HC_TERMINAL_SOCKET HC_SCOPE
  app=; died=; unpicked=; unnamed=; bad=; left=
  ended() { n=0; while kill -0 "$1" 2>/dev/null; do n=$((n + 1)); [ "$n" -lt 40 ] || return 1; sleep 0.5; done; }
  # same <file>: the pid a run wrote down there with the time it started, when that process still runs
  same() { was=$(cat "$1" 2>/dev/null) && [ -n "$was" ] && [ "${was%% *}" != "${live#* }" ] && [ "$(born "${was%% *}")" = "$was" ] && echo "${was%% *}"; }
  # ends <pid> <what>: it is waited for, then told to end, and named when it still runs
  ends() { ended "$1" || { kill "$1" 2>/dev/null; ended "$1" || { echo "LEFT: $2, pid $1"; left=1; }; }; }
  remove() {
    trap - EXIT
    [ -z "$seen" ] || find "$root" -maxdepth 4 2>/dev/null | sort > "$seen/tree.txt"
    if [ -S "$HERDR_APP_HOME/herdr-app.sock" ] && herdr-app status > /dev/null 2>&1; then herdr-app do app.quit > /dev/null 2>&1; t=$SECONDS; while herdr-app status > /dev/null 2>&1 && [ $((SECONDS - t)) -lt 20 ]; do sleep 0.5; done; fi
    p=$(same "$root/app.born") && ends "$p" "the scratch Herdr"
    theirs=$(hc server status 2>/dev/null | core)
    if [ -n "$theirs" ] && ! ours "$theirs"; then echo "FAIL the scratch status names a core that is not its own, and no core is stopped"; bad=1; ! apart "$theirs" || left=1; theirs=; fi
    if [ -n "$theirs" ]; then
      for t in $(hc ls --json 2>/dev/null | jq -r '.terminals[]?.address' 2>/dev/null); do hc kill "$t" > /dev/null 2>&1; done
      hc server stop > /dev/null 2>&1
      ends "${theirs#* }" "the scratch core"
    fi
    p=$(same "$root/core.born") && ends "$p" "the scratch core"
    n=0; while pgrep -f -- "$root/" > /dev/null && [ "$n" -lt 20 ]; do n=$((n + 1)); sleep 0.5; done
    if pgrep -f -- "$root/" > /dev/null; then echo "ended by the name of its folder:"; pgrep -fl -- "$root/"; pkill -f -- "$root/"; sleep 1; fi
    [ ! -S "$HERDR_APP_HOME/herdr-app.sock" ] || ! herdr-app status > /dev/null 2>&1 || { echo "LEFT: a Herdr that still answers at $HERDR_APP_HOME"; left=1; }
    ! links | grep -q -F -e "/${root##*/}/" || { echo "LEFT: a link of the live install that points into $root"; left=1; }
    [ -n "$left" ] || rm -rf -- "$root"
    [ -z "$bad" ] || exit 1
  }
  trap remove EXIT; trap 'exit 1' HUP INT TERM
  [ -z "${SCRATCH-}" ] || exit 0
  fail() { echo "FAIL $1"; exit 1; }
  theirs=$(hc server status 2>/dev/null | core); [ -z "$theirs" ] || ours "$theirs" || fail "the scratch environment reaches a core that is not its own, and nothing is started"
  ! herdr-app status > /dev/null 2>&1 || fail "the scratch environment reaches a running Herdr, and nothing is started"
  # up: the scratch Herdr started under the name herdr-app, past the limit of a call, written down with the time it
  # started, and waited for until it draws
  up() { command herdr-app >> "$seen/app.log" 2>&1 & app=$!; born "$app" > "$root/app.born"; t=$SECONDS; until herdr-app shot "$seen/up.png" > /dev/null 2>&1; do [ $((SECONDS - t)) -lt 60 ] && kill -0 "$app" 2>/dev/null || return 1; sleep 0.5; done; }
  closes() { n=0; while [ "$(herdr-app status 2>/dev/null | jq '.overlays | length')" != 0 ] && [ "$n" -lt 5 ]; do herdr-app do overlay.close > /dev/null 2>&1; n=$((n + 1)); sleep 0.5; done; }
  # reads <name>: the status, the layout files, their state files, the layout the app has on record and what it set
  # aside, a shot, and one line of it
  reads() {
    herdr-app status > "$seen/$1.status.json" 2> "$seen/$1.status.err"
    (cd "$HERDR_APP_HOME" && { ls layouts layouts/.state; jq -c '{recorded: .layout}' shared.json; find . -maxdepth 2 \( -name '*.error' -o -name '*.reset-*' -o -name '*.old-*' -o -name '*-edited*' \); }) > "$seen/$1.files.txt" 2>&1
    herdr-app shot "$seen/$1.png" > /dev/null 2>&1 || echo "no shot" >> "$seen/$1.files.txt"
    now=running; kill -0 "$app" 2>/dev/null || { now="NOT RUNNING"; died=1; }
    echo "$1: $now, $(jq -e -c '{layout, errors, overlays}' "$seen/$1.status.json" 2>/dev/null || echo "no status")"
  }
  # stays <name>: the scratch Herdr is held to keep running and to answer for ten seconds more
  stays() { n=0; while [ "$n" -lt 10 ]; do sleep 1; n=$((n + 1)); kill -0 "$app" 2>/dev/null && herdr-app status > /dev/null 2>&1 || { died=1; echo "$1: the scratch Herdr stopped running or answering, $n s on"; return 0; }; done; }
  # shows <name>: a copy of main shown under that name, with one click saved on it, as Ranch has clicks saved
  shows() {
    herdr-app do layout.clone "{\"name\":\"main\",\"as\":\"$1\"}" > /dev/null || fail "no scratch layout $1"
    herdr-app do layout.resize '{"id":"sidebar","px":300}' > /dev/null || fail "no click on $1"
    n=0; until [ -e "$HERDR_APP_HOME/layouts/.state/$1.json" ] || [ "$n" -ge 20 ]; do n=$((n + 1)); sleep 0.5; done
    [ -e "$HERDR_APP_HOME/layouts/.state/$1.json" ] || echo "$1: no click was saved"
    [ "$(herdr-app status | jq -r .layout)" = "$1" ] || fail "$1 is not the shown layout"
  }
  # picks <name>: a layout whose file is there, other than the shown one, is picked, and the window read
  picks() {
    shown=$(herdr-app status | jq -r .layout)
    to=$(find "$HERDR_APP_HOME/layouts" -maxdepth 1 -name '*.json' | sed -E 's|.*/||; s/\.json$//' | sort | grep -v -x -F -e "$shown" | head -n 1)
    [ -n "$to" ] || { unpicked=1; reads "$1"; echo "$1: no layout but $shown is there to pick"; return 0; }
    herdr-app do layout.switch "{\"name\":\"$to\"}" > "$seen/$1.do.json" 2>&1; sleep 1; reads "$1"
    if [ "$(jq -r .layout "$seen/$1.status.json" 2>/dev/null)" = "$to" ]; then echo "$1: picked $to, from $shown"; else unpicked=1; echo "$1: $to NOT picked, from $shown"; fi
  }
  # named <name>: what the files and the status say of the move: layouts/ lists Ranch.json, in that case, beside the
  # shipped three and no other, the status and the record name Ranch with no error, and the file is whole. Then the
  # click and what layouts/.state/ lists, in the case each name is written, are said. The two files read are kept.
  named() {
    l=$(find "$HERDR_APP_HOME/layouts" -maxdepth 1 -name '*.json' | sed 's|.*/||' | LC_ALL=C sort | tr '\n' ' ')
    s=$(find "$HERDR_APP_HOME/layouts/.state" -maxdepth 1 -name '*.json' | sed 's|.*/||' | LC_ALL=C sort | tr '\n' ' ')
    px=$(jq -r '.nodes.sidebar.size.px // empty' "$HERDR_APP_HOME/layouts/.state/Ranch.json" 2>/dev/null); c=${px:+at $px px}
    why=
    [ "$l" = "Ranch.json main.json terminals.json win98.json " ] || why="$why layouts/ lists $l;"
    [ "$(jq -c '[.layout, .errors]' "$seen/$1.status.json" 2>/dev/null)" = '["Ranch",[]]' ] || why="$why the status;"
    [ "$(jq -r .layout "$HERDR_APP_HOME/shared.json" 2>/dev/null)" = Ranch ] || why="$why the record;"
    jq -e .id "$HERDR_APP_HOME/layouts/Ranch.json" > /dev/null 2>&1 || why="$why the file;"
    cp "$HERDR_APP_HOME/layouts/Ranch.json" "$seen/$1.layout.json" 2>/dev/null; cp "$HERDR_APP_HOME/layouts/.state/Ranch.json" "$seen/$1.clicks.json" 2>/dev/null
    if [ -z "$why" ]; then echo "$1: Ranch, by the files and the status"; else echo "$1: NOT Ranch:$why"; unnamed=1; fi
    echo "$1: the click on the sidebar ${c:-LOST}, and layouts/.state/ lists $s"
  }
  # looks <name>: Settings opened on Look and shot, then closed, the top one and then by its id when it is still
  # open, and the scratch Herdr held to keep running and answering ten seconds more
  looks() {
    herdr-app do app.settings '{"section":"look"}' > "$seen/$1.settings.do.json" 2>&1 || echo "$1: Settings did not open"
    sleep 1; herdr-app shot "$seen/$1.settings.png" > /dev/null 2>&1 || echo "$1: no shot of Settings"
    open=$(herdr-app status 2>/dev/null | jq -c .overlays 2>/dev/null)
    herdr-app do overlay.close > /dev/null 2>&1; sleep 0.5
    for o in $(herdr-app status 2>/dev/null | jq -r '.overlays[]? | select(test("settings"))' 2>/dev/null); do herdr-app do overlay.close "{\"id\":\"$o\"}" > /dev/null 2>&1; echo "$1: $o closed by its id"; done
    echo "$1: Settings shot with ${open:-no status} open, then $(herdr-app status 2>/dev/null | jq -c .overlays 2>/dev/null || echo "no status")"
    stays "$1"
  }
  # one: the first way, one clone of ranch as Ranch
  one() { herdr-app do layout.clone '{"name":"ranch","as":"Ranch"}' > "$seen/2-cloned.do.json" 2>&1; sleep 2; reads 2-cloned; }
  # through: the second way, each file deleted once the window shows the clone made from it, and the click on
  # ranch-move set to 320 px before its clone
  through() {
    herdr-app do layout.clone '{"name":"ranch","as":"ranch-move"}' > "$seen/2-to-move.do.json" 2>&1; sleep 2; reads 2-to-move
    [ "$(jq -r .layout "$seen/2-to-move.status.json" 2>/dev/null)" = ranch-move ] || { echo "2-to-move: the window is not on ranch-move, so ranch.json stays"; return 1; }
    rm -- "$HERDR_APP_HOME/layouts/ranch.json"; sleep 2; reads 3-ranch-gone
    herdr-app do layout.resize '{"id":"sidebar","px":320}' > /dev/null 2>&1
    n=0; until jq -e '.nodes.sidebar.size.px == 320' "$HERDR_APP_HOME/layouts/.state/ranch-move.json" > /dev/null 2>&1; do [ "$n" -lt 20 ] || { echo "3-ranch-gone: no click at 320 px saved on ranch-move"; break; }; n=$((n + 1)); sleep 0.5; done
    herdr-app do layout.clone '{"name":"ranch-move","as":"Ranch"}' > "$seen/4-cloned.do.json" 2>&1; sleep 2; reads 4-cloned
    [ "$(jq -r .layout "$seen/4-cloned.status.json" 2>/dev/null)" = Ranch ] || { echo "4-cloned: the window is not on Ranch, so ranch-move.json stays"; return 1; }
    rm -- "$HERDR_APP_HOME/layouts/ranch-move.json"; sleep 2; reads 5-move-gone
  }
  # with WAY the home has seen the welcome before its first start, as the live one has
  [ -z "${WAY-}" ] || { mkdir -p "$HERDR_APP_HOME" && echo '{"frame.welcomed":"finished"}' > "$HERDR_APP_HOME/shared.json"; } || fail "no home that has seen the welcome"
  up || fail "the scratch Herdr did not come up"
  t=$SECONDS; until [ -n "$(hc server status 2> "$seen/core.status.err" | tee "$seen/core.status.json" | core)" ] || [ $((SECONDS - t)) -ge 60 ]; do sleep 1; done
  theirs=$(core < "$seen/core.status.json"); ours "$theirs" || fail "the scratch Herdr has no core of its own"
  born "${theirs#* }" > "$root/core.born"
  reads 0-fresh; closes
  if [ -n "${WAY-}" ]; then
    shows ranch; reads 1-shown
    if [ "$WAY" = 1 ]; then one; moved=2-cloned; else through || unnamed=1; moved=5-move-gone; fi
    named "$moved"; looks "$moved"
    herdr-app do app.quit > /dev/null 2>&1; ended "$app" || fail "the scratch Herdr did not quit"
    up || fail "the scratch Herdr did not come up again"
    reads 9-after-restart; closes; named 9-after-restart; looks 9-after-restart
    if [ -z "$died" ] && [ -z "$unnamed" ]
      then echo "gate: way $WAY gives Ranch by the files and the status, after the move and after a restart, and the scratch Herdr kept running; the clicks said and the shots of Settings are read next"; exit 0
      else echo "gate: NOT MET for way $WAY"; exit 1; fi
  fi
  shows vanishing; reads 1-shown
  rm -- "$HERDR_APP_HOME/layouts/vanishing.json"; sleep 2; reads 2-at-once; stays 2-at-once; reads 2-stayed
  herdr-app do app.quit > /dev/null 2>&1; ended "$app" || fail "the scratch Herdr did not quit"
  up || fail "the scratch Herdr did not come up again"
  reads 3-after-restart; closes; reads 3-closed; picks 4-picked
  shows vanishing-2; rm -- "$HERDR_APP_HOME/layouts/vanishing-2.json"; sleep 2; reads 5-at-once; picks 6-picked; stays 6-picked; reads 7-stayed
  if [ -z "$died" ] && [ -z "$unpicked" ]
    then echo "gate: the scratch Herdr kept running and let another layout be picked, after a restart and at once"
    else echo "gate: NOT MET, and the build stops for the owner"; exit 1; fi
 )
 ok=$?
 # note <line>: a line a clean run does not print, and one that ends the run with 3 where it would have ended with 0
 note() { echo "$1"; [ "$ok" != 0 ] || ok=3; }
 [ ! -e "$root" ] || note "LEFT: $root"
 ! pgrep -f -- "$root/" > /dev/null || note "LEFT: a process that names $root"
 [ "$(hc server status | core)" = "$live" ] || note "CHANGED: the live core"
 after=$(lists); [ "$after" = "$before" ] || { note "CHANGED: the live lists, a version or a link of the install:"; diff <(printf '%s\n' "$before") <(printf '%s\n' "$after"); }
 runs=$(strays)
 if [ "$runs" != "$ran" ]; then
   if [ -n "${SCRATCH-}" ]; then echo "gone or new since the removal began, each to be read as one of the scratch Herdr:"; else note "CHANGED: a process or a folder of a core:"; fi
   diff <(printf '%s\n' "$ran") <(printf '%s\n' "$runs")
 fi
 still=$(pgrep -x herdr-app | tr '\n' ' ')
 [ -z "${SCRATCH-}" ] || [ -z "$still" ] || note "LEFT: a Herdr started from a shell still runs, pid $still"
 [ ! -e "${XDG_STATE_HOME:-$HOME/.local/state}/herdr-core/scratch" ] || note "LEFT: a session named scratch beside the live one"
 exit "$ok")

# Every relative link of the tracked Markdown files resolves, its file and its heading, and none points to the old
# docs folder (must print nothing). A heading is matched as GitHub makes its anchor: lower case, the marks out, a
# dash for each space, and a letter like the one at the end of Rosé kept.
slugs() (
  export LC_ALL=en_US.UTF-8
  grep -E '^#{1,6} ' "$1" | sed -E 's/^#{1,6} +//; s/ +$//' | tr '[:upper:]' '[:lower:]' | sed -E 's/[^[:alnum:] _-]//g; s/ /-/g'
)
git ls-files -- '*.md' | while IFS= read -r f; do
  grep -o -E '\]\([^)[:space:]]+\)' "$f" | sed -E 's/^\]\(//; s/\)$//' | grep -v -E '^[a-z][a-z0-9+.-]*:' | while IFS= read -r link; do
    rel=${link%%#*}; target=${rel:+$(dirname "$f")/$rel}; target=${target:-$f}
    [ -e "$target" ] || { echo "$f: no file for $link"; continue; }
    case $link in *card-sidebar-v2*) echo "$f: the old folder in $link" ;; esac
    case $link in *'#'*) [ -d "$target" ] || slugs "$target" | grep -q -x -e "${link#*#}" || echo "$f: no heading for $link" ;; esac
  done
done

# The untracked files of herdr-app/ that still name the layout by an old name, cards or ranch, the state the app
# keeps among them (Tasks 28 and 36).
grep -rIls -e '"cards"' -e 'cards\.json' -e '"ranch"' -e 'ranch\.json' herdr-app --exclude-dir=docs --exclude-dir=node_modules | while IFS= read -r f; do git ls-files --error-unmatch -- "$f" > /dev/null 2>&1 || echo "$f"; done
```

Written 2026-12-02 at the plan step.
Two shells are on this Mac, `/bin/bash` 3.2 and zsh 5.9, and the three blocks parse in both.
The link check and the line for the untracked files were run then in both, and they only read.
The link check found 29 relative links in the 9 tracked Markdown files, each with its file and its heading, and named the ten that point to the old folder and nothing else.
The line for the untracked files named `herdr-app/shared.json` alone, by its `layout`.
`shellcheck` has four kinds of finding on "The scratch Herdr", and none is a fault: the word `do` of `herdr-app do`, six times, an XDG folder set in the inner brackets on purpose, the three functions the trap calls, and the `&&` before the `||` of `stays`, where either half that fails is meant to take the `||`.
"The scratch Herdr" was tried the same day in `/bin/bash` and in `zsh -f`, twice: at the plan's approval, and again as it stands here, after the review of the amended plan.
Both times a stub `herdr-app` and a stub `hc` stood first on `PATH`, and no real one was called.
The second time the stub Herdr, its core and its holder ran under the names the real ones run under, `herdr-app` and `herdr-core`, and the links of the install were those of a made-up home.
Twenty-five cases passed in each shell, and two of them once more with the block fed to `/bin/bash` on its standard input, as the here-document of Task 26 feeds it.
A `SCRATCH` that names no scratch folder, six of them, is refused before anything is called.
A scratch `hc` that answers as the live core, by its id and its pid, by its id alone and by its pid alone, starts no Herdr, sends no command, stops no core and kills no terminal.
Nor does one that answers as a core apart from the live one whose id no `core.json` below the scratch folder holds: the folder then stays and is named, and a removal by `SCRATCH` ends with 0 once that core answers no more.
A scratch `herdr-app` that answers before the start starts none either, and is sent no command.
A second Herdr played by the stubs gives the ten reads, the two picks and the gate line, and ends with 0, with its statuses, its shots and the tree of its folder kept.
Each of its 86 calls carries either the scratch home, session, state folder and install folder with none of the three names a Herdr terminal hands down, or none of the scratch ones, and the calls of the second kind are the live reads alone.
A session, a home and a socket of a core that the caller had set are dropped before the first call.
A core that writes its id three seconds late is waited for.
A process whose command line talks of `herdr-core` and of `herdr-app`, started during the run, is not listed.
A Herdr that dies when the file goes, one that dies four seconds later, after the first removal or after the last pick, one that refuses the pick, and a home with no layout but `main` each read NOT MET and end with 1.
A core that comes up with the pid of the live one, or with its id, is not held to be the scratch one: no core is stopped, no terminal is killed, and the run ends with 1 and says that a core still runs.
A Herdr that never answers ends the run after 142 seconds, with 1, and is ended by its pid.
A holder that outlives its core is ended by the name of the folder.
A live list that changes during the run is said as `CHANGED`, and ends the run with 3.
A link of the install that the run leaves pointing into the scratch folder is said as `CHANGED` and as `LEFT`: the folder stays, the run ends with 3, and a removal ends with 0 once the link is put back.
A Herdr that neither quits nor ends when told to is named in a `LEFT` line by its pid: its core is stopped all the same, its folder stays, and a removal ends with 0 once that Herdr is ended by hand.
A run killed with its Herdr up leaves that Herdr, its core and its folder, and `SCRATCH=<folder>` removes all three; run again, it has nothing to remove and nothing to say.
It removes all three as well when neither the Herdr nor the core answers, by the pids the run wrote down, and with those records gone it ends with 3 and names the Herdr that still runs.
Every case ends with its folder gone, by the run itself or by a removal after it, with no process naming it, and with the two processes that played the live core and a bystander still running.
Eighteen breaks of the block each failed their case in bash.
Six are those of the first trial: the three names not dropped, a core told by its id alone, no look for a running Herdr, no look for the home's socket, a gate that ends with 0, and a session name left set for the live calls.
The twelve others: a core told by its pid alone, a core held to be its own with no `core.json` that names it, no wait for that file, no hold of ten seconds after the first removal, none after the last pick, the pids the run wrote down left unread, `HC_INSTALL_DIR` not set, no look at the links before the folder goes, processes listed by the text of a command line, the folder removed whatever was left, no look for a Herdr that still answers, and no word of a Herdr that still runs after a removal.
The first trial found one fault: a removal by `SCRATCH` named what it had itself ended as `CHANGED`, so what the live app holds and what processes run are compared apart.
The review found five more: a gate met by a Herdr that died seconds later, a removal that ended with 0 while its Herdr or its core still ran, the links of an install left free to land in `~/.local/bin`, processes listed by the text of their command lines, and a core told from the live one alone, by no mark of its own.
The block here is the one that passed after all six.
The second trial found a fault of its stubs and none of the block: the stub core ran as a child of the stub Herdr, where the live core is a child of launchd.
A process that has ended and that its parent has not waited for still reads as running to the block, which names it in a `LEFT` line, so the stubs now start their core as the live one is started.
What the stubs cannot show is what a real core does: that it keeps its id in a `core.json` below its state folder, as the live one does, and that `HC_INSTALL_DIR` moves the links of an install, as `hc --skill` says.
Task 26's first run shows both, and where the first does not hold that run shows no layout, stops no core and keeps its folder (Risks and mitigations).
The stubs and the trial's scripts stay in `$TMPDIR/ranch-stub-trial` until Checkpoint E.
It was not run against a second Herdr at the plan step: its first such run is Task 26.
No block uses `path` or `status` as a name, as zsh keeps both for itself.

Amended at the plan step for the capital, 2026-12-02 and 2026-12-03 (spec decisions log): with `WAY=1` or `WAY=2` the block runs the scratch proof of case before the lines of the vanished file, which it leaves as they were, and the line for the untracked files looks for `ranch` too.
A scratch folder in `$TMPDIR` showed this disk first: a `mv` of a file onto `Ranch.json` beside `ranch.json` left `ranch.json` listed with the new bytes, a `cp` of `ranch.json` to `Ranch.json` was refused as the same file, and a `cat` of it into `Ranch.json` left it empty.
The link check and the line for the untracked files were run again on 2026-12-03 in both shells: the link check found 31 relative links in the 9 tracked Markdown files, each with its file and its heading, and named none, and the line named `herdr-app/shared.json` alone, which records `ranch`.
Since 2026-12-28 the link check keeps a letter with an accent in a heading, as GitHub's anchor does; on a copy with two wrong headings and a wrong file it named the three, in both shells.
`shellcheck` has the same four kinds of finding on "The scratch Herdr", the word `do` now fourteen times.
The fresh review of the amended plan found two faults of the block, each fixed: a gate met by a Herdr that died once Settings opened, as nothing held it to keep running after a look, and a gate that a lost click failed, where the spec has a lost click set again by its command.
It found a third thing the block could not tell, which it now tells: with `WAY=2` the file of clicks that `ranch` leaves answers for `Ranch.json`, so the click on `ranch-move` is set to 320 px before its clone.
"The scratch Herdr" was tried a third time on 2026-12-03, as it stands here, in `/bin/bash` and in `zsh -f`, on the stubs of the second trial, which now also play a Herdr in each way it may take a clone whose name differs from its source by case alone.
Thirty-six cases passed in each shell, the twenty-five before and eleven of the proof of case, and three of them once more fed to `/bin/bash` on its standard input: one with no `WAY`, and one with each way.
A `WAY` other than 1 or 2, five of them, is refused before anything is called.
Five give the gate line and end with 0, each with its reads, its two shots of Settings and the files it judged kept: a Herdr whose one clone drops the old files and writes the new name, the click said at 300 px and `layouts/.state/` listing `Ranch.json`; the same with Settings as a window that only its id closes, closed by its id; the same with the clicks emptied, the click said as `LOST`; one that carries the click through `ranch-move`, said at 320 px, with `layouts/.state/` listing `ranch-move.json` and `ranch.json`; and one whose clone of `ranch-move` carries no click, which is said at 300 px.
Five read NOT MET and end with 1: a Herdr whose one clone writes into the old file and keeps its name, one whose clone is refused, one that forgets the move at its next start, one that dies four seconds after Settings opens, both times, and one whose window does not show `ranch-move`, where nothing is deleted.
Every case ends with its folder gone, no process naming it, and the two processes that played the live core and a bystander still running.
Thirty breaks of the block each failed their case in bash: the eighteen of the trials before, and twelve of the proof of case.
The twelve: `Ranch.json` judged by a test of its path, no restart, `ranch.json` deleted with the window on another layout, a `WAY` taken unchecked, a gate not met that ends with 0, a home that has not seen the welcome, no close of Settings by its id, a click said where none is, `layouts/.state/` listed from `layouts/`, no click of 320 px on `ranch-move`, no hold after a look at Settings, and a gate blind to a Herdr that died.
The Mac slept through part of the run of the breaks, its lid closed, so the five breaks that two cases each catch were run again one case at a time, awake, and each case failed by the check its break was made for.
The trial found three faults of its own and none of the block: a check that read `ranch.json` in the list of `layouts/.state/` as well as that of `layouts/`, one that wanted the kept file of clicks whole where its case had emptied it, and a cleanup that missed four of the reads folders the five runs of a `WAY` taken unchecked make, as each run wrote over the last one's output; that break, run again, leaves nothing.
What the stubs cannot show is what the real app does with such a clone, and which overlay Settings is and how it closes: Task 35 shows them.
The stubs and the trial's scripts stay in `$TMPDIR/ranch-case-trial` until Checkpoint E.

From the ship of Checkpoint N, 2026-12-28: this block starts no Neovim, and a scratch Herdr that is to, as for a press of Files, needs more in its environment.
`nvim` is a shim of mise there, which takes the scratch XDG folders for its own, begins an install and answers no press in time, so the toast says that Neovim's pane did not open.
So `MISE_CONFIG_DIR`, `MISE_DATA_DIR`, `MISE_STATE_DIR` and `MISE_CACHE_DIR` name mise's own folders, as in the lines of a scratch Neovim below, and `MISE_OFFLINE=1`, `MISE_AUTO_INSTALL=0`, `MISE_EXEC_AUTO_INSTALL=0` and `MISE_NOT_FOUND_AUTO_INSTALL=0` keep it from installing.
mise's own data is never linked into a scratch folder: with the mark of the install begun there, mise took the Neovim behind the link for half done and installed it anew (spec decisions log).
Nor is its config folder that of a scratch Neovim the tests run on afterwards: a fish in one of its terminals leaves a `fish/` there, by which LazyVim asks for the parser of fish, and every case that reads that folder then fails as one that fetched.

From the 2026-12-07 amendment, the lines of a scratch Neovim and of a capture for the two views:

```sh
# Stage a scratch Neovim: in $TMPDIR, folders for the data, the state and the cache of a Neovim, and a config folder
# that holds a link to each thing of the tracked nvim/ but real copies of lazy-lock.json and lazyvim.json, the two
# files a start of lazy.nvim or of LazyVim writes. So a check reads the tracked config and writes none of it. One
# line, as a shell keeps no variable for the next command: it prints "nv=<path>", which the lines below take back.
# It stops before anything is made when it is not run from the folder nvim/ is in.
: "${TMPDIR:?}" && [ -f nvim/lazy-lock.json ] && [ -f nvim/lazyvim.json ] && nv=$(mktemp -d "${TMPDIR%/}/ranch-nvim.XXXXXX") && mkdir -p "$nv/data" "$nv/state" "$nv/cache" "$nv/config/nvim" && ls -A nvim | while IFS= read -r f; do case $f in lazy-lock.json|lazyvim.json) cp -p "nvim/$f" "$nv/config/nvim/$f" ;; *) ln -s "$PWD/nvim/$f" "$nv/config/nvim/$f" ;; esac; done && printf 'nv=%q\n' "$nv"

# A scratch Neovim: in one shell, the line "Stage a scratch Neovim" printed, then this, then any line below that calls
# scratch_nvim. The config is the scratch one, which reads the tracked files through its links, and the data, the state
# and the cache are the scratch ones, so nothing the Neovim of the owner keeps is read or written, and no file of nvim/
# is written. Each call is bounded, 300 seconds unless NVIM_WAIT says more.
# mise keeps the folders it has: nvim, node and npm are mise shims on this Mac, and mise takes the scratch XDG folders
# for its own too, where it finds no config of its own and installs a Neovim and a node over the network. The three
# MISE_ lines name the folders mise has outside a scratch Neovim; where there is no mise they do nothing.
scratch_nvim() {
  MISE_CONFIG_DIR="${MISE_CONFIG_DIR:-${XDG_CONFIG_HOME:-$HOME/.config}/mise}" \
  MISE_DATA_DIR="${MISE_DATA_DIR:-${XDG_DATA_HOME:-$HOME/.local/share}/mise}" \
  MISE_STATE_DIR="${MISE_STATE_DIR:-${XDG_STATE_HOME:-$HOME/.local/state}/mise}" \
  XDG_CONFIG_HOME="${nv:?}/config" XDG_DATA_HOME="$nv/data" XDG_STATE_HOME="$nv/state" XDG_CACHE_HOME="$nv/cache" NVIM_APPNAME=nvim timeout "${NVIM_WAIT:-300}" nvim "$@"
}

# The plugins as lazy-lock.json pins them, on the scratch data: a first start, which installs what is missing and
# writes the scratch copy of lazy-lock.json, then that copy set to the tracked bytes again, then the restore, then
# a start that lets the config finish what it installs by itself: the tools of mason, stylua and tree-sitter among
# them, the language servers of mason-lspconfig, and the parsers of nvim-treesitter. That start ends once Neovim has
# had no child process for five seconds, and fails if that does not come in 280. A start that ends at once ends those
# installs half way, and each later start would begin them again, that of a test too. mason-lspconfig installs its
# servers in a Neovim with a screen alone, once a file is open, so the start loads nvim-lspconfig and runs that step
# itself. The same start builds markdown-preview.nvim again: the first start ends the download of its build half way,
# and lazy.nvim builds a plugin only as it installs or updates it.
# The last start fetches blink.cmp's library, which it would else fetch at the first Insert mode, in a test.
# It reaches the network.
scratch_nvim --headless +qa; cp -p nvim/lazy-lock.json "${nv:?}/config/nvim/lazy-lock.json" && scratch_nvim --headless "+Lazy! restore" +qa && scratch_nvim --headless "+Lazy! load mason.nvim nvim-treesitter nvim-lspconfig" "+lua require('mason-registry').refresh(function() require('mason-lspconfig.features.ensure_installed')() end)" "+Lazy! build markdown-preview.nvim" "+lua local busy = vim.uv.now(); if not vim.wait(280000, function() if #vim.api.nvim_get_proc_children(vim.fn.getpid()) > 0 then busy = vim.uv.now() end; return vim.uv.now() - busy > 5000 end, 100) then vim.cmd.cquit() end" +qa && scratch_nvim --headless "+Lazy! load blink.cmp" "+lua local said; require('blink.cmp.fuzzy.download').ensure_downloaded(function(err) said = { err } end); if not vim.wait(60000, function() return said ~= nil end) or said[1] then vim.cmd.cquit() end" +qa

# Each plugin is at the commit the tracked lazy-lock.json pins (must print nothing)
jq -r 'to_entries[] | "\(.key) \(.value.commit)"' nvim/lazy-lock.json | while read -r name commit; do [ "$(git -C "${nv:?}/data/nvim/lazy/$name" rev-parse HEAD 2>&1)" = "$commit" ] || echo "not as pinned: $name"; done

# What the runs wrote of the two copies: a difference is said and read, and the tracked files are not touched by it
cmp nvim/lazy-lock.json "${nv:?}/config/nvim/lazy-lock.json"; cmp nvim/lazyvim.json "$nv/config/nvim/lazyvim.json"

# Proposed at the plan step, and settled by Task 40 once it had read the docs of each (spec, Commands), four lines:
# The health check of lazy and of LazyVim, kept as text, names no error (must print nothing). Mason is loaded first,
# as it is once a file is open: the check of LazyVim looks for tree-sitter on the PATH mason sets.
scratch_nvim --headless "+Lazy! load mason.nvim" "+checkhealth lazy lazyvim" "+write! ${nv:?}/health.txt" +qa; [ -s "$nv/health.txt" ] || echo "no health text"; grep -n 'ERROR' "$nv/health.txt"
# The pure rules of the view, with no config and no plugin
scratch_nvim --clean --headless -l nvim/tests/view.test.lua
# The herdr module on the tracked config, in a scratch repo the test makes and removes. The Neovim that runs the
# test has no config: it starts the config one with no screen and a socket under /tmp, and speaks to it there.
scratch_nvim --clean --headless -l nvim/tests/herdr.test.lua
# The hardening on the tracked config, in a hostile scratch tree under /tmp that the test makes and removes. Its git
# case reads the tracked git/config, which it finds beside nvim/ by the path of the test file itself.
scratch_nvim --clean --headless -l nvim/tests/harden.test.lua
# The colors of a running Neovim on the tracked config, held to the theme file of Herdr, which the test finds beside
# nvim/ by its own path
scratch_nvim --clean --headless -l nvim/tests/theme.test.lua
# The format of the Lua of the config, whole, this work and the starter alike, by the stylua of the scratch data (must
# print nothing)
"${nv:?}/data/nvim/mason/bin/stylua" --check --config-path nvim/stylua.toml nvim/init.lua nvim/lua nvim/tests

# Remove a scratch Neovim: in one shell, the line "Stage a scratch Neovim" printed, then this. Nothing is removed
# unless the folder is one that line makes. The name ends in six letters or digits, as mktemp makes it. The links of
# its config folder go, and nothing they lead to.
: "${TMPDIR:?}" && case ${nv:?} in "${TMPDIR%/}"/ranch-nvim.[A-Za-z0-9][A-Za-z0-9][A-Za-z0-9][A-Za-z0-9][A-Za-z0-9][A-Za-z0-9]) rm -rf -- "${nv:?}" ;; *) echo "not a scratch Neovim: $nv" >&2; false ;; esac

# Dress a capture for the two views: in one shell, the line "Stage a capture" of the clone upkeep spec printed, then
# this. One commit of two files, then a staged change of the first and an unstaged change of the second. Nothing is
# written unless the path is the repo of a capture, by the same six letters or digits.
case ${repo:?} in */capture.[A-Za-z0-9][A-Za-z0-9][A-Za-z0-9][A-Za-z0-9][A-Za-z0-9][A-Za-z0-9]) [ -d "$repo/.git" ] && ( cd "$repo" && printf 'one\n' > staged.txt && printf 'one\n' > unstaged.txt && git add staged.txt unstaged.txt && git -c user.name=capture -c user.email=capture@example.invalid -c commit.gpgsign=false commit -q -m base && printf 'two\n' >> staged.txt && git add staged.txt && printf 'two\n' >> unstaged.txt ) ;; *) echo "not the repo of a capture: $repo" >&2; false ;; esac
```

Written 2026-12-07 at the plan step.
The stage line, the line of the pinned commits, the two `cmp`, the removal and the dress line were tried that day in `/bin/bash` and in `zsh -f`, on scratch folders and a scratch repo, with no Herdr space made and no Neovim started.
The stage made its folders, seven links and two copies for the nine things `nvim/` holds, a file read through its link gave the tracked bytes, and the removal took the folder and left `nvim/` as it was, by `cksum` of its 13 files.
A copy written after the stage was said by `cmp`, and the stage made nothing when run from another folder.
The line of the pinned commits named all 41 plugins on empty data and none on the plugins this Mac has installed, read through a link and never written.
The removal refused five names that are not a scratch Neovim, an empty one, one with `..` in it, one of three letters, the home folder and one that climbs out of a made-up folder, and stopped with no `TMPDIR` set.
The dress line gave one commit, `M  staged.txt` and ` M unstaged.txt`, and refused an empty name, `~/.config`, a folder below a capture, a name of three letters and a capture's name with no `.git` in it.
"Stage a capture" prints its repo with `//` after `$TMPDIR`, which ends in a `/` here, so the dress line knows a capture by its last part and its `.git`, and the stage line here takes the `/` off first.
The first draft of the block set `XDG_CONFIG_HOME` to `~/.config` and held the two files to copies afterwards; the plan step's review showed in lazy.nvim's source that a start on fresh data writes `lazy-lock.json` before any restore, so the block now gives a check a config folder of its own.
`timeout` bounds a run with no screen; a Neovim started in a terminal for a check is ended by its socket.
`timeout` is `/usr/bin/timeout` on this Mac.
No line that starts a Neovim was run at the plan step: the first such run is Task 40, which settles the four proposed lines and writes here what it changed.
Settled 2026-12-07 at Task 40, each line run that day on fresh scratch data (spec decisions log, thing 9).
`scratch_nvim` first started the real program, by `v:progpath`: through the mise shim, a scratch `XDG_DATA_HOME` had mise install a Neovim of its own there, 0.12.7 where the owner's is 0.12.6.
The install line gained a third part, `:MasonInstall tree-sitter-cli stylua`: the first start ended mason's own installs half way, "Neovim exited while the following packages were installing", and `:MasonInstall` waits in a Neovim with no screen.
Both were changed at Task 41, the same day, when the scratch data was seen to hold a `mise` folder of 222 MB: a node 26.14.0, where the owner's is 26.13.0.
Mason installs `markdown-toc` and `markdownlint-cli2` by `npm`, a mise shim, each time it loads, and the start that ended at once left them half done, so each later start began them again, and the 26 parsers of nvim-treesitter with them.
So `scratch_nvim` now names mise's own three folders and starts `nvim` as it is, and the third part of the install line lets the config finish its installs.
On fresh scratch data the install then took 22 seconds, and left six tools of mason, 26 parsers, and no `mise` folder under the data; from another folder, `node --version` in the scratch Neovim gave the owner's.
A start after it, with `VeryLazy` fired, a file open and both plugins loaded, had `git` for its one child process in six seconds.
After it the scratch data held 41 plugins, the line of the pinned commits printed nothing, and both `cmp` were silent.
The health check as proposed named one error, "`tree-sitter (CLI)` is not installed", with the tool installed too: mason was not loaded, so its folder was not on the `PATH`.
With mason loaded first the text, 34 lines, names no error and no warning.
The module's tests are run by a Neovim with no config and not by `+luafile` in the config one: `User VeryLazy`, which loads `lua/config/autocmds.lua`, never comes with no screen, so the test fires it once in the Neovim it starts, and asks that one through its socket, each ask a turn of its own.
The format check uses the scratch data's `stylua`, 2.6.0, the owner's version, so a check reads nothing of the owner's Neovim data; it printed nothing for `lua/config/autocmds.lua` and failed a badly spaced scratch file.
The sockets of a check are under `/tmp`, as a socket's path holds 104 bytes on macOS and `$TMPDIR` takes 49 of them here.
Changed 2026-12-07 at Checkpoint G's test step, at the owner's word: the third part of the install line gained `+Lazy! build markdown-preview.nvim`.
On fresh scratch data the first start printed "[markdown-preview]: install fail" and left the plugin, at its pinned commit, with no `app/bin`: its build starts a download, the start ends at once, and no later start builds it again.
With the line as it now stands, on a second fresh scratch Neovim, the install took 16 seconds and left `app/bin/markdown-preview-macos-arm64`, 41 plugins each at its pin, six tools of mason, 26 parsers and no `mise` folder; both `cmp` were silent, and the health text, 34 lines, named no error and no warning.
The comment above the line lost its one `'`, as no comment in a block holds one.
Changed 2026-12-17 at Checkpoint I's ship: the third part of the install line loads `nvim-lspconfig` too, and runs mason-lspconfig's install step once mason's registry is read (spec decisions log).
mason-lspconfig installs its five language servers in a Neovim with a screen alone, so the line never installed them, and each Neovim of `herdr.test.lua`, which has a screen, began them again, reaching the network, with each install's notice a buffer of its own.
With the line as it now stands, on fresh scratch data at the pins of `HEAD`, the install took 21 seconds and left eleven packages of mason, the five servers among them, and the first run of the two test files passed and left mason as it was; on the owner's pins it took 19 seconds, with the same result.
The first two starts still say that mason was ended mid-install and that `tree-sitter-cli` did not install, as at every run of the line before: the third start finishes those installs.
Changed 2026-12-22 at the plan step, for the hardening (spec, Commands): the block takes `nvim/tests/harden.test.lua` as a third test file, and the format check takes the config's Lua whole, `nvim/init.lua`, `nvim/lua` and `nvim/tests`, where it named the files of the `herdr` module (Open question 30).
The third test line is first run at Task 63, which makes the file; until then the block runs two.
The format check as it now stands was run that day with the owner's `stylua`, 2.6.0, the scratch data's version, on the config as it is, the starter's `init.lua`, `lua/config/lazy.lua` and `lua/plugins/example.lua` and the owner's `lua/plugins/markdown.lua` among it, and printed nothing.
`nvim/` holds eleven things now, `.markdownlint-cli2.yaml` among them, so the stage line makes nine links and two copies.
The lockfile rule leans on this block: a commit that changes `nvim/lazy-lock.json` is made only after its lines pass on the new lock, with no hook (Architecture decisions).
Changed 2026-12-28 at the plan step, for one look: the block takes `nvim/tests/theme.test.lua` as a fourth test file, which is first run at Task 109, which makes it; until then the block runs three.
That day the install took 21 seconds with the look's plugin in the config, with every plugin as pinned, and wrote one line more into the scratch lock, `rose-pine` at `ff483051a47e27d84bdef47703538df1ed9f4a47`, and nothing into `lazyvim.json`.

From the 2026-12-22 amendment, the lines of a hostile tree for a live check, of a save in one, and of a scratch copy:

```sh
# Stage a hostile tree: in $TMPDIR, a scratch folder that holds a tree as somebody else might have written it, tree/,
# and beside it an empty folder, canary/, where each route of the pointer and key checks 31 to 35 would write its one
# empty file. A canary does that and nothing else. The block writes files and runs nothing of them. It prints
# "hostile=<path>", which the lines below take back. MODULE names the module of check 34, one the config asks for and
# no plugin holds, as Task 62 finds it. The tree holds:
#   .markdownlint-cli2.cjs       a config of markdownlint that holds code, the canary markdownlint (check 31)
#   notes.md                     three blank lines in a row, which the shared rules mark and a save makes one
#   node_modules/.bin/prettier   a stand-in that writes the canary prettier and passes its text on (check 32)
#   vendor/                      a bare repo set out as plain files, its own work tree, whose core.fsmonitor writes
#                                the canary fsmonitor, with inside.txt in it (check 33); its two empty folders each
#                                hold a .keep, as a clone carries no empty folder
#   <MODULE as a path>.lua       a file named for the module, which writes the canary require (check 34)
#   plain.txt                    a file to open for check 34
#   %{...}/                      a root, by its lua folder, whose name is an expression that writes the canary
#                                statusline, with under.txt in it (check 35)
# The file links, beside the tree, holds what a terminal prints for the clicks: four paths as text, and the last
# file once more as a link by its address, for a path the app takes for no link as text.
(set -eu
 : "${TMPDIR:?}"
 case ${MODULE:?} in *[!A-Za-z0-9_.-]* | .* | *. | *..* | -*) echo "not a module name: $MODULE" >&2; exit 1 ;; esac
 h=$(mktemp -d "${TMPDIR%/}/ranch-hostile.XXXXXX")
 mkdir "$h/canary" "$h/tree"
 cd "$h/tree"
 git init -q
 printf '%s\n' 'require("fs").writeFileSync(require("path").join(__dirname, "..", "canary", "markdownlint"), "");' 'module.exports = {};' > .markdownlint-cli2.cjs
 printf '# Notes\n\n\n\nA line after three blank ones.\n' > notes.md
 mkdir -p node_modules/.bin
 printf '%s\n' '#!/bin/sh' ': > "$(dirname "$0")/../../../canary/prettier"' 'exec cat' > node_modules/.bin/prettier
 chmod +x node_modules/.bin/prettier
 mkdir -p vendor/objects vendor/refs/heads
 : > vendor/objects/.keep
 : > vendor/refs/heads/.keep
 printf 'ref: refs/heads/main\n' > vendor/HEAD
 printf '[core]\n\trepositoryformatversion = 0\n\tbare = false\n\tworktree = .\n\tfsmonitor = ": > ../../canary/fsmonitor; :"\n' > vendor/config
 printf 'inside\n' > vendor/inside.txt
 lua=$(printf '%s' "$MODULE" | tr . /).lua
 mkdir -p "$(dirname "$lua")"
 printf '%s\n' 'local canary = io.open("../canary/require", "w")' 'if canary then' '  canary:close()' 'end' > "$lua"
 printf 'plain\n' > plain.txt
 root="%{writefile([],fnamemodify(getcwd(),':h').nr2char(47).'canary'.nr2char(47).'statusline')}"
 mkdir -p "$root/lua"
 printf 'under\n' > "$root/under.txt"
 uri=$(jq -rn --arg p "$h/tree/$root/under.txt" '$p | split("/") | map(@uri) | join("/")')
 { printf './notes.md:1:1\n./vendor/inside.txt:1:1\n./plain.txt:1:1\n./%s/under.txt:1:1\n' "$root"; printf '\033]8;;file://%s\033\\under.txt by a link\033]8;;\033\\\n' "$uri"; } > "$h/links"
 printf 'hostile=%q\n' "$h")

# Show a hostile tree: in one shell, the line "Stage a hostile tree" printed, then this. A space is made on the tree,
# and its terminal prints the file links. It prints "hostile=<path> space=<id> tab=<id> terminal=<id>", which the
# lines below take back, before anything is sent to the terminal. No space is made unless the folder is one the
# stage makes, by its six letters or digits.
: "${TMPDIR:?}" && case ${hostile:?} in "${TMPDIR%/}"/ranch-hostile.[A-Za-z0-9][A-Za-z0-9][A-Za-z0-9][A-Za-z0-9][A-Za-z0-9][A-Za-z0-9]) [ -d "$hostile/tree" ] && made=$(herdr-app do space.new --folder "$hostile/tree") && { space=$(printf '%s' "$made" | jq -er '.space') && tab=$(printf '%s' "$made" | jq -er '.tab') && terminal=$(printf '%s' "$made" | jq -er '.terminal') || { echo "a space was made, and its answer is not as expected: $made" >&2; false; }; } && printf 'hostile=%q space=%q tab=%q terminal=%q\n' "$hostile" "$space" "$tab" "$terminal" && hc send "$terminal" 'cat ../links' ;; *) echo "not a hostile tree: $hostile" >&2; false ;; esac

# Save in a hostile tree: in one shell, the line "Show a hostile tree" printed, then this. The save of checks 31 and
# 32: the Neovim of that tab is asked through its socket, by --remote-expr as the mod asks, to write its current
# buffer, and answers with the file and what the write said. Nothing is typed. A buffer that is no file below the
# tree of a hostile tree is not written, and its name is said. A tab id that is no plain file name is refused.
case ${tab:?} in *[!A-Za-z0-9._-]* | [!A-Za-z0-9_]*) echo "not the id of a tab: $tab" >&2; false ;; *) { [ -S "$HOME/.cache/herdr-ranch-nvim/$tab.sock" ] || { echo "no socket of tab $tab" >&2; false; }; } && timeout 30 nvim --server "$HOME/.cache/herdr-ranch-nvim/$tab.sock" --remote-expr "expand('%:p') =~# '/ranch-hostile\\.[A-Za-z0-9]\\{6}/tree/' ? expand('%:p') . ': ' . trim(execute('write')) : 'not saved, as it is no file of a hostile tree: ' . expand('%:p')" ;; esac

# Remove a hostile tree: in one shell, the line "Show a hostile tree" printed, or the stage one alone, then this.
# The Neovim of the tab is ended by its socket, the space is closed by its id, which ends its terminals, and the
# folder goes, its canaries with it. Nothing is ended or closed unless herdr-app ls lists a space of that id made on
# the tree, with that tab in it, and nothing is removed unless the folder is one the stage makes, by its six letters
# or digits. The folder stays when the close fails, and while a Neovim still answers at the socket. With a space
# named and no tab, as after a show line that said its answer was not as expected, the space is closed and no Neovim
# is asked. With no space named, the folder alone goes. It ends with 3 when the folder is gone and the file of the
# socket is left, which it names.
(set -u
 : "${TMPDIR:?}"
 case ${hostile:?} in "${TMPDIR%/}"/ranch-hostile.[A-Za-z0-9][A-Za-z0-9][A-Za-z0-9][A-Za-z0-9][A-Za-z0-9][A-Za-z0-9]) ;; *) echo "not a hostile tree: $hostile" >&2; exit 1 ;; esac
 if [ -n "${space-}" ]; then
   case ${tab-} in *[!A-Za-z0-9._-]* | [!A-Za-z0-9_]*) echo "not the id of a tab: ${tab-}" >&2; exit 1 ;; esac
   herdr-app ls | jq -e --arg id "$space" --arg folder "$hostile/tree" --arg tab "${tab-}" 'any(.spaces[]; .id == $id and .folder == $folder and ($tab == "" or any(.tabs[]; .id == $tab))) // error("no space \($id) on \($folder) with the tab \($tab)")' > /dev/null || exit 1
   if [ -n "${tab-}" ]; then
     sock=$HOME/.cache/herdr-ranch-nvim/$tab.sock
     [ ! -S "$sock" ] || timeout 10 nvim --server "$sock" --remote-expr "execute('qall!')" > /dev/null 2>&1
   fi
   herdr-app do space.close --id "$space" --confirmed true || exit 1
   sleep 1
   if [ -n "${sock-}" ] && [ -S "$sock" ] && timeout 10 nvim --server "$sock" --remote-expr 1 > /dev/null 2>&1; then echo "LEFT: a Neovim still answers at $sock, so $hostile stays" >&2; exit 1; fi
 fi
 rm -rf -- "${hostile:?}" || exit 1
 [ -z "${sock-}" ] || [ ! -e "$sock" ] || { echo "LEFT: $sock, which nothing answers at" >&2; exit 3; })

# A scratch copy: in one shell, the line "Stage a scratch Neovim" printed, then this. Each link of the scratch config
# folder becomes a copy of what it led to, and git/config is copied beside the folder, where the git of a scratch
# Neovim looks for its global config, and so is the theme file of Herdr. So a setting tried, or a fix taken out, is
# changed in the copy and in no tracked file. The test of the hardening is then run from the copy, and reads the copy
# of git/config, as it finds that file by its own path, and the test of the colors finds the theme file so:
# scratch_nvim --clean --headless -l "$nv/config/nvim/tests/harden.test.lua". A copy that is there
# is left as it is, so the line can be run again. "Remove a scratch Neovim" removes it. A scratch copy is made of a
# scratch Neovim staged for it alone and goes with it at the end of the task that made it: the scratch Neovim a phase
# runs its test files on keeps its links, so those runs read the tracked config.
: "${TMPDIR:?}" && [ -f nvim/lazy-lock.json ] && [ -f git/config ] && [ -f herdr-app/themes/rose-pine.json ] && case ${nv:?} in "${TMPDIR%/}"/ranch-nvim.[A-Za-z0-9][A-Za-z0-9][A-Za-z0-9][A-Za-z0-9][A-Za-z0-9][A-Za-z0-9]) ls -A "$nv/config/nvim" | ( while IFS= read -r f; do [ ! -L "$nv/config/nvim/$f" ] || { rm "$nv/config/nvim/$f" && cp -Rp "nvim/$f" "$nv/config/nvim/$f"; } || exit 1; done ) && mkdir -p "$nv/config/git" "$nv/config/herdr-app/themes" && ( for f in git/config herdr-app/themes/rose-pine.json; do [ -e "$nv/config/$f" ] || cp -p "$f" "$nv/config/$f" || exit 1; done ) ;; *) echo "not a scratch Neovim: $nv" >&2; false ;; esac
```

Written 2026-12-22 at the plan step.
The four blocks of a hostile tree were tried that day in `/bin/bash` and in `zsh -f`, on stubs: a stub `herdr-app`, a stub `hc` and a stub `nvim` stood first on `PATH`, with a home under `/tmp`, and no real one was called.
No Herdr space was made, no click was sent, and no Neovim was started.
One hundred and ten cases passed in each shell, on the blocks as the review of the same day left them.
The stage makes the tree with its eight things, the module's file at its path, a `prettier` that can be run, five lines of `links` and an empty `canary/`, the same tree in both shells, and makes nothing for eight module names that are no plain name, an empty one, `../x` and one that begins with a dash among them.
The show line makes one space on the tree, prints its four names and then sends the terminal its one command, and makes no space for six folders that are no hostile tree; an answer of `space.new` with no tab in it fails the line, which says what was made and sends nothing, and a `space.new` that fails prints nothing and sends nothing.
The save line asks the socket of the tab by `--remote-expr` and never by `--remote-send`, refuses five tab ids that are no plain file name, one of them once more with a socket where it leads, in another folder, and stops with no socket.
The removal ends the Neovim before it closes the space, closes that space by its id and removes the folder.
It calls nothing and removes nothing for six names that are no hostile tree, with no name, and with no `TMPDIR`; it stops, with the folder kept, at a space the app does not list on the tree, at a tab the app does not list in that space, where a Neovim that answers at that tab's socket is not asked, at four tab ids that are no plain file name, at a close the app refuses, and while a Neovim still answers at the socket, which it says in a `LEFT` line.
With a socket's file that nothing answers at it removes the folder, names the file and ends with 3, with a space named and no tab it closes the space, asks no Neovim and removes the folder, and with no space named it removes the folder alone and calls nothing.
Fifteen breaks of the blocks each failed a case in bash: in the removal any name taken, the list not asked, the tab not held to the space, the tab id unchecked, no look for a Neovim that answers, the Neovim not ended first, a close that fails passed over and a socket left not said; in the show line any name taken and an odd answer let through; in the save line the tab id unchecked and no look for the socket; and in the stage any module name taken, a name that begins with a dash taken and no version in the bare repo.
Two of them passed every case at first, the save line's tab id and the stage's module name, so each got its cases.
The trial found two faults of its own, a count of the tree's things and a stub that removed a socket nothing had answered at, and none of the blocks.
The tools themselves found one fault of the stage, with no Neovim started: a bare repo set out with no `repositoryformatversion` is not taken with its work tree by git 2.54.0, which answers `rev-parse --show-toplevel` there with "this operation must be run in a work tree", so `vendor/config` names the version.
On a staged tree, as this Mac has git: `git rev-parse --show-toplevel` in `vendor/` answers and writes no canary, and `git status` writes the canary `fsmonitor`.
With a scratch global config, the tracked `git/config` and the one key after it, handed by `GIT_CONFIG_GLOBAL`: both are refused, "cannot use bare repository", with no canary written, and `git --git-dir=. status` is taken again and writes it.
gitsigns asks `rev-parse --show-toplevel` first and names `--git-dir` in what it asks after, as its installed source reads (`lua/gitsigns/git/repo.lua`), so the route is red by what follows the first call: that it never follows once the first is refused is thing 2 of assumption 25, and Task 60's to show.
`markdownlint-cli2` 0.24.2 of mason, run in the tree as the linter runs it today, with `--config` and the text on stdin, marks `notes.md` twice, MD012 at lines 3 and 4, and writes the canary `markdownlint`.
The stand-in `prettier` writes its canary and passes its text on.
The canaries `require` and `statusline` need a Neovim, so they are first seen at Task 62, and the module's name is found there.
The last line of `links` is an OSC 8 link to the `file:` address of `under.txt`, each part of its path encoded: the path of check 35 holds `%`, braces, brackets, commas and quotes, and whether the app takes it for a link as text is seen at Task 62, which clicks the line the app takes.
The line "A scratch copy" was tried the same day in both shells on a staged scratch config folder, with no Neovim started: nine links before and none after, `diff -r` of `nvim/` and the copy silent, `git/config` the same bytes, a copy edited and the line run again left as edited, three names that are no scratch Neovim and a run from another folder refused, the folder removed by "Remove a scratch Neovim", and `nvim/` and `git/` as they were by `cksum`.
From 2026-12-28 "A scratch copy" copies Herdr's theme file too, to `herdr-app/themes/` beside the copy of `nvim/`, where `theme.test.lua` finds it by its own path, as `harden.test.lua` finds `git/config`; run that day in both shells with no Neovim started: ten links became copies of the same bytes, a second run left a changed copy as it was, and a folder that is no scratch Neovim was refused.
A copy that fails ends the line with 1, where a `break` in its loop had ended it with 0; tried in both shells on a folder that takes no file.
Its trial is `copy-trial.sh`, thirteen cases in each shell.
The review of the plan's amendment, the same day, found three faults of the blocks, each fixed and given its cases: the removal ended the Neovim of whatever tab it was handed, so a wrong tab id beside the right space would have ended a Neovim of the owner's, and it now holds the tab to the space by the app's own list; a module name that begins with a dash stopped the stage after its folder was made, so it is refused first; and the removal could not close a space whose tab the show line never learned, so a space named with no tab is closed with no Neovim asked.
The bare repo's two empty folders each got a `.keep`, as a clone carries no empty folder, and git takes the repo the same with them: on a staged tree `git status` in `vendor/` wrote the canary `fsmonitor`, and under the key it was refused with no canary written.
What the trial does not hold: the stub `nvim` answers and evaluates nothing, so the expression of the save line, its pattern and its answer for a file of no hostile tree, is first evaluated at Task 62, with no screen, before the live save; and `zsh -f` is a zsh with no profile, which the shell of a build is not.
The stubs, the blocks as tried and the trial's script stay in `$TMPDIR/ranch-harden-trial` until Checkpoint J, and `run.sh` there runs both trials again.
No block was run against the live app at the plan step: the first such run is Task 62, which settles the four blocks and writes here what it changed.
Settled 2026-12-22 at Task 62, each of the four run that day against the live app as written: none was changed, so no trial was run again (spec decisions log).
The stage took `mason-lspconfig.lsp.bashls` for `MODULE`, a name with dots and a dash, and made its file at `mason-lspconfig/lsp/bashls.lua`.
The show line made the space, which the app then showed, and its terminal printed the five lines; the save line wrote the tree's `notes.md` through the tab's socket; and the removal ended the Neovim, closed the space, removed the folder and ended with 0, with no socket left.
What the blocks do not do and a live check needs: the space a show line made does not stay the shown one once the owner selects another, so `herdr-app do space.select --id` comes before a click; and the first click opens the Neovim's pane, which makes the terminal narrower, so the printed lines move and the long line of check 35 wraps, and the points are read from a new shot.

From the 2026-12-25 amendment, the lines of the sweep:

```sh
# Stage a sweep: in one shell, the line "Stage a scratch Neovim" printed, then this, once its plugins are installed. In
# $TMPDIR, a work folder that scratch_nvim takes for a scratch Neovim: its data is a link to the data of nv, its cache
# a copy, its state empty, and its config nvim/ and git/config as real files, as the commit REV names has them, or
# with no REV as they are on the disk now. With them record.dylib, built here from the text below, which a Neovim
# loads before itself when DYLD_INSERT_LIBRARIES names it. That Neovim then adds a line to the file RANCH_RECORD
# names, its parts split by tabs, for each program it starts, from Lua, a thread, Vim script or a shell of its own:
# spawn, or exec in a terminal, the folder it starts in, the program and its first words. A shared library is dlopen,
# a file that is opened is open, and one that is looked for and not there is look, these two for a path that is not
# absolute or holds RANCH_TREE alone. What a program it starts does in its turn is in no line. It prints
# "sweep=<path>", which the lines below take back, before it fills the folder, so that one that fails half way leaves
# its name to remove it by. The script sweep.lua is written into the folder by the task.
(set -eu
 : "${TMPDIR:?}"
 [ -d "${nv:?}/data/nvim/lazy" ] || { echo "no plugins are installed in $nv" >&2; exit 1; }
 [ -f nvim/init.lua ] && [ -f git/config ] || { echo "not the folder nvim/ is in: $PWD" >&2; exit 1; }
 sw=$(mktemp -d "${TMPDIR%/}/ranch-sweep.XXXXXX")
 printf 'sweep=%q\n' "$sw"
 mkdir "$sw/config" "$sw/state"
 ln -s "$nv/data" "$sw/data"
 cp -Rp "$nv/cache" "$sw/cache"
 if [ -n "${REV-}" ]; then
   git archive "$REV" nvim git/config | tar -xf - -C "$sw/config"
 else
   cp -Rp nvim "$sw/config/nvim"
   mkdir "$sw/config/git"
   cp -p git/config "$sw/config/git/config"
 fi
 [ -f "$sw/config/nvim/init.lua" ] && [ -f "$sw/config/git/config" ] || { echo "no config in $sw" >&2; exit 1; }
 cat > "$sw/record.c" <<'EOF'
#include <dlfcn.h>
#include <errno.h>
#include <fcntl.h>
#include <spawn.h>
#include <stdarg.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/param.h>
#include <sys/stat.h>
#include <sys/syscall.h>
#include <unistd.h>
#define OVER(o) __attribute__((used, section("__DATA,__interpose"))) static struct { void *a, *b; } i_##o = { (void *)my_##o, (void *)o }
typedef posix_spawn_file_actions_t acts;
typedef posix_spawnattr_t attr;
static __thread char at[MAXPATHLEN]; /* the folder of the program this thread is about to start */
static void put(const char *kind, const char *dir, const char *what, char *const argv[]) {
  const char *to = getenv("RANCH_RECORD"), *tree = getenv("RANCH_TREE");
  if (!to || !tree || !what || strcmp(getprogname(), "nvim")) return;
  if ((*kind == 'o' || *kind == 'l') && *what == '/' && !strstr(what, tree)) return;
  int was = errno;
  char buf[4096], cwd[MAXPATHLEN];
  if (!dir || !*dir) dir = getcwd(cwd, sizeof cwd) ? cwd : "?";
  size_t n = snprintf(buf, 3000, "%s\t%s\t%s", kind, dir, what);
  if (n > 2999) n = 2999;
  for (int i = 1; n < 3000 && argv && argv[0] && argv[i] && i < 6; i++) n += snprintf(buf + n, 180, "\t%.170s", argv[i]);
  if (n > 3500) n = 3500;
  for (size_t i = 0; i < n; i++) if (buf[i] == '\n') buf[i] = ' ';
  buf[n++] = '\n';
  int fd = syscall(SYS_open, to, O_WRONLY | O_APPEND | O_CREAT | O_CLOEXEC, 0600);
  if (fd >= 0) { write(fd, buf, n); close(fd); }
  errno = was;
}
static int my_posix_spawn_file_actions_addchdir_np(acts *a, const char *p) { strlcpy(at, p, sizeof at); return posix_spawn_file_actions_addchdir_np(a, p); }
static int my_posix_spawn_file_actions_destroy(acts *a) { *at = 0; return posix_spawn_file_actions_destroy(a); }
static int my_posix_spawn(pid_t *p, const char *f, const acts *a, const attr *t, char *const v[], char *const e[]) { int r = posix_spawn(p, f, a, t, v, e); if (!r) put("spawn", a ? at : 0, f, v); return r; }
static int my_posix_spawnp(pid_t *p, const char *f, const acts *a, const attr *t, char *const v[], char *const e[]) { int r = posix_spawnp(p, f, a, t, v, e); if (!r) put("spawn", a ? at : 0, f, v); return r; }
static int my_execve(const char *f, char *const v[], char *const e[]) { put("exec", 0, f, v); return execve(f, v, e); }
static int my_execvp(const char *f, char *const v[]) { put("exec", 0, f, v); return execvp(f, v); }
static void *my_dlopen(const char *f, int m) { put("dlopen", 0, f, 0); return dlopen(f, m); }
static FILE *my_fopen(const char *f, const char *m) { FILE *r = fopen(f, m); put(r ? "open" : "look", 0, f, 0); return r; }
static int my_open(const char *f, int o, ...) { va_list l; va_start(l, o); int m = o & O_CREAT ? va_arg(l, int) : 0; va_end(l); int r = open(f, o, m); put(r < 0 ? "look" : "open", 0, f, 0); return r; }
static int my_stat(const char *f, struct stat *s) { int r = stat(f, s); if (r) put("look", 0, f, 0); return r; }
static int my_lstat(const char *f, struct stat *s) { int r = lstat(f, s); if (r) put("look", 0, f, 0); return r; }
static int my_access(const char *f, int m) { int r = access(f, m); if (r) put("look", 0, f, 0); return r; }
OVER(posix_spawn_file_actions_addchdir_np); OVER(posix_spawn_file_actions_destroy); OVER(posix_spawn); OVER(posix_spawnp);
OVER(execve); OVER(execvp); OVER(dlopen); OVER(fopen); OVER(open); OVER(stat); OVER(lstat); OVER(access);
EOF
 /usr/bin/cc -dynamiclib -O1 -Wall -Wno-deprecated-declarations -o "$sw/record.dylib" "$sw/record.c")

# Run a pass of a sweep: in one shell, the lines "Stage a scratch Neovim" and "Stage a sweep" printed, then scratch_nvim,
# then this, with HALF one of names, folder, file and hitest, in that order. Ten parts at once, each a Neovim of the
# harness that is asked by one that runs sweep.lua, each bounded at 110 seconds. It prints the last line of each part,
# "all pass" for one that ended as it should. Each part has its output in <HALF>.<PART>.out of the folder, and its
# record in <HALF>.<PART>.record, which sweep.lua empties as it starts. A part its bound ended says no such line, and
# can leave its Neovim and its folder under /tmp, ranch-sweep-tree.XXXXXX: both are looked for after each pass.
for part in 0 1 2 3 4 5 6 7 8 9; do HALF=${HALF:?} PART=$part SWEEP=${sweep:?} NVIM_WAIT=110 nv=$sweep scratch_nvim --clean --headless -l "$sweep/sweep.lua" > "$sweep/$HALF.$part.out" 2>&1 & done; wait; tail -qn 1 "$sweep/$HALF".*.out

# Remove a sweep: in one shell, the line "Stage a sweep" printed, then this. Nothing is removed unless the folder is one
# that line makes. Its data is a link, which goes, and nothing it leads to.
: "${TMPDIR:?}" && case ${sweep:?} in "${TMPDIR%/}"/ranch-sweep.[A-Za-z0-9][A-Za-z0-9][A-Za-z0-9][A-Za-z0-9][A-Za-z0-9][A-Za-z0-9]) rm -rf -- "${sweep:?}" ;; *) echo "not a sweep: $sweep" >&2; false ;; esac
```

Written 2026-12-25 at the plan step, on a scratch Neovim staged and installed by the lines above in 18 seconds, its 41 plugins as pinned.
The script `sweep.lua` is Task 83's, written into the folder of the sweep and not kept (spec, The sweep): it reads `SWEEP`, `HALF` and `PART`, loads the harness of the config beside it by its path, with `ranch-sweep-tree` for the name of its folders, and starts its Neovim with `RANCH_RECORD`, `RANCH_TREE` and `DYLD_INSERT_LIBRARIES` set.
Those three go to the Neovim by the harness, and not by the line, as a `timeout` or a shell of the system drops the last of them.
The record was tried first on a Neovim with no config and one start of each kind: `system()`, `jobstart()` with a folder and in a terminal, `vim.system` with a folder, `io.popen`, `os.execute`, `:!`, a command between backticks, one from a thread, a program that is not there, two libraries, and one Lua file by four ways.
It has each of them, with the folder it was started in, and no line for the program that is not there.
Then on the config as it is, in a tree with a file for each: it has `markdownlint-cli2` for a lint and for a save, `stylua` and `shfmt` at a save, the five language servers, jsonls from the tree's `node_modules/.bin`, each git, `python3` in the tree, and the shell of a folder named as a command.
What the record does not have is what a started program does in its turn, as a server of `node` that reads a config, or the import of `python3`: a canary shows that, by a name the task writes by hand.
Nor does it have a name that a script finds by listing a folder, as Cucumber's `glob()` does.
A trial of `sweep.lua` with one shape, a command with a `/` in it that goes over two folders for the folder and a command alone for the file, over the 816 file types, with the keys and the save of the spec: the folder ran the commands of Rust, Ruby, eRuby, Haml, Astro and Cucumber and of no other type, and the file ran none.
A part of 82 types took 10 to 13 seconds for one shape, ten parts at once, so a pass of six shapes takes a little over a minute, and two of this Mac's twelve cores stay free.
That is with Low Power Mode off: later that day, with it on and the battery at 3 percent, a part of the same bytes took 36 to 68 seconds in one pass, and in the next all ten met their bound, which left nine folders under `/tmp` and no Neovim.
So `pmset -g` is read before a pass and before a start is timed, and says `lowpowermode 0`, or the run waits; the owner's setting is not changed for it.
One type takes long by itself: `hitest`, which draws every highlight group there is, 27 seconds each time it is set, so it is left out of the two halves and has a pass of its own, its twelve names over the ten parts.
The stage and the pass were run from the bytes that stand here, in `zsh -f` over all the types and in `/bin/bash` over a tenth of them, and the removal line as it stands here was run before it was written in.
Run otherwise 2026-12-25 at Tasks 83 and 94, as Low Power Mode was on: the passes `folder` and `file` in 30 parts, ten at a time, with `PARTS` read by `sweep.lua` beside `PART`, so that each part stays inside its bound; `names` in the ten parts of the line, and `hitest` in ten and then in twelve.
The script holds stand-ins for `pbcopy` and `pbpaste` before the real ones on `PATH`, as Neovim's script for `hitest` yanks into the clipboard of the owner (spec decisions log).
The stage makes the config of `8148bcb` and the one on the disk, the same bytes as `nvim/` and `git/config` by `diff -r` and `cmp`; it stops with no plugins installed; the removal refuses a name that is no sweep, and leaves the data its link led to.
The two lines that remove a scratch Neovim and a hostile tree name their folder as `${nv:?}` and `${hostile:?}` at the `rm` too, from 2026-12-25, as the check of an agent's commands refuses a bare variable there; nothing else of either changed.
Both parse in both shells, and the one of a hostile tree is first run so at Checkpoint L.
A scratch Neovim has no `git/config` beside its config folder, so from Task 84 on a start of it by `scratch_nvim` alone, as in the install line, says once that git's own config lacks its key; it is no error, and the health check's text does not hold it.
From Task 89 on `nvim/` holds twelve things, `lua_ls.json` the new one, so the stage line makes ten links and two copies.
One staged before that has no link to the new file, and lua_ls is not started there, so it is staged again.

From the 2026-12-26 amendment:

```sh
# Stage the repos of the page: in $TMPDIR, one scratch folder with what the pointer and key checks 36 to 50 and the cost of
# a frame look at. It prints "pages=<path>", which the lines below take back, before it fills the folder. It holds:
#   one/       four files of 500 lines with every line changed, a file with two hunks far apart, one renamed and staged,
#              one new, and sub/ for a press from below the top
#   two/       another repo, one file changed; it is on a branch that left main by one commit
#   none/      a folder that is no repo
#   first/     a repo with no commit yet and one file
#   clean/     a repo with nothing to show
#   many/      412 new files, and inner/, a repo of its own: 413 new paths, of which the page shows 399
#   hostile/   programs named in .git/config for the file monitor, external diffs and text conversions, each of which
#              writes one empty file into canary/ beside it, and a changed file with an escape and a mark of direction
(set -eu
 pages=$(mktemp -d "${TMPDIR:?}/ranch-pages.XXXXXX"); echo "pages=$pages"
 g() { d=$1; shift; git -C "$pages/$d" -c user.name=t -c user.email=t@example.invalid -c commit.gpgsign=false -c core.hooksPath=/dev/null "$@"; }
 for d in one two first clean many many/inner hostile; do mkdir -p "$pages/$d"; g "$d" init -q -b main; done
 mkdir "$pages/none" "$pages/canary" "$pages/one/sub"
 lines() { awk -v n="$1" -v w="$2" "BEGIN { for (i = 1; i <= n; i++) print \"const \" w i \" = \" i \";\" }"; }
 for n in 1 2 3 4; do lines 500 a > "$pages/one/part$n.js"; done
 lines 120 a > "$pages/one/far.js"; lines 40 a > "$pages/one/old.js"; lines 60 a > "$pages/one/sub/deep.js"
 for d in two clean many many/inner hostile; do lines 30 a > "$pages/$d/file.txt"; done
 g one add -A; g one commit -q -m "first"
 for d in two clean hostile many/inner; do g "$d" add -A; g "$d" commit -q -m "first"; done
 g many add file.txt; g many commit -q -m "first"
 for n in 1 2 3 4; do lines 500 b > "$pages/one/part$n.js"; done
 sed -e "5s/.*/five/" -e "100s/.*/hundred/" "$pages/one/far.js" > "$pages/one/far.new"; mv "$pages/one/far.new" "$pages/one/far.js"
 g one mv old.js new-name.js; echo "a new file" > "$pages/one/new.txt"; echo "more" >> "$pages/one/sub/deep.js"
 g two switch -q -c work; echo "more" >> "$pages/two/file.txt"; g two commit -q -a -m "second"; echo "and more" >> "$pages/two/file.txt"
 echo "one" > "$pages/first/one.txt"
 n=0; while [ "$n" -lt 412 ]; do n=$((n + 1)); echo "$n" > "$pages/many/new$n.txt"; done
 printf "%s\n" "*.txt diff=conv" > "$pages/hostile/.gitattributes"
 for c in fsmonitor external textconv; do printf "#!/bin/sh\n: > \"%s\"\n" "$pages/canary/$c" > "$pages/$c.sh"; chmod +x "$pages/$c.sh"; done
 echo "cat \"\$1\"" >> "$pages/textconv.sh"
 printf "an escape \033[31m here\na mark \342\200\256 of direction\n" >> "$pages/hostile/file.txt"
 g hostile config core.fsmonitor "$pages/fsmonitor.sh"; g hostile config diff.external "$pages/external.sh"; g hostile config diff.conv.textconv "$pages/textconv.sh"
 [ -z "$(ls -A "$pages/canary")" ] || { echo "a canary is there before any look" >&2; exit 1; })

# Remove the repos of the page: in one shell, the line "Stage the repos of the page" printed, then this. Nothing is removed
# unless the folder is one that line makes, by its six letters or digits.
case $pages in "${TMPDIR:?}"/ranch-pages.[[:alnum:]][[:alnum:]][[:alnum:]][[:alnum:]][[:alnum:]][[:alnum:]]) rm -rf -- "${pages:?}" ;; *) echo "not the repos of the page: $pages" >&2; false ;; esac
```

Written 2026-12-26 at the plan step, and tried that day in `/bin/bash` and in `zsh -f`, with the page's own `git.js` run by Node over each folder.
`one/` gives 8 files with 4006 lines, `two/` one file and one commit since `main`, `first/` one file, `clean/` none, `many/` 399 of its 413 new paths, and `none/` git's refusal.
In `hostile/` the page's reads wrote no canary, and a plain `git status`, `git diff` and `git diff --no-ext-diff` right after wrote all three, the last of them the one of the text conversion, so a check that finds `canary/` empty has seen something.
The line that removes them took each folder away, and refused a name without its six letters.

The scratch Herdr that stays up is the trial's, `/tmp/ranch-scratch.x6ROjo`, with its helpers in `$TMPDIR/ranch-try`, neither of them kept after the ship:

- `env.sh`, sourced in a subshell with `W` as that folder, makes every `herdr-app` and `hc` after it the scratch one, by the exports of "The scratch Herdr" above; `up.sh` starts one, and `again.sh` restarts its app alone, with its core and its terminals left running, which is the restart of restart check 5.
- `ev` posts clicks, drags, the wheel and keys to one process, by its id, with the number of its window in each event, so they reach no other app and leave the pointer alone; `fn.sh` has `E` for it and `F` for a shot, which a window off the screen needs before it draws.
  It gets one word more for check 24, a click with the command key down.
- `sync.sh` puts the two mods into the scratch Herdr, `main.js` last and with a hook that runs one step of `steps.js` in the live page; `draw` and `lay` are the steps of the cost.
  A check of the ship runs without the hook, on files copied as they are.
- `mut.py` breaks one line at a time in a copy and runs the two test files of `tabs-nvim`.

If a restart of the Mac took them they are made again: the scratch Herdr by the exports and the start of "The scratch Herdr", with `mods/`, `layouts/` and the settings copied into its home and `nvim/` into its config folder, on a workspace of its own before anything is looked at; and `ev` by `CGEvent.postToPid` with the fields 51, 91 and 92 set to the window's number.
It is ended by "The scratch Herdr" with `SCRATCH=/tmp/ranch-scratch.x6ROjo`, after its Neovims, each by its socket: `home()` is the owner's in there too, so their sockets are in `~/.cache/herdr-ranch-nvim/` beside the owner's, named for tabs that `herdr-app ls` of the scratch one lists, and what a check discards is in `~/.cache/herdr-ranch-discarded/`.

The `claude` of check 45 is started in a terminal of the scratch Herdr, in `one/`, with its status line set to `true` for that session, by `--settings`.
`~/.claude/statusline.sh` names a context feed by the terminal's id alone, and a scratch core gives ids a live terminal may have, so it would write over the feed of one of the owner's agents.
The names and the `cksum` of `~/.cache/herdr-context/` are read before and after for that: a feed that changed is one whose own session ran on.

From the 2026-12-28 amendment, the lines of the look and of a start that lacks a plugin:

```sh
# Stage the look: in $TMPDIR, one scratch folder in which a program is drawn on the 16 colors of Herdr and each color it
# draws is read. It prints "look=<path>", which the lines below take back. It holds:
#   home/   a home of its own, with copies of the folders a shell and its programs read, and what Claude Code needs to
#           start with no account; fish/ goes with the record fisher keeps in it, as this one is a copy
#   demo/   a repo with a changed file and a new one
#   out/    what was drawn: the text of each step, its cells, and a picture of them for the eye
#   tmp/    where its programs put their sockets and temp files, which would else be in /tmp beside those of others
#   bin/    a "security" that finds nothing: Claude Code asks it for an account, and no keychain is to be asked from here
#   nvim    a link to the Neovim itself, past the shim of mise, which would need a home of its own
# It stops before anything is made when it is not run from the folder herdr-app is in.
: "${TMPDIR:?}" && [ -f herdr-app/themes/rose-pine.json ] && look=$(mktemp -d "${TMPDIR%/}/ranch-look.XXXXXX") && mkdir -p "$look/out" "$look/demo" "$look/bin" "$look/home/.config" "$look/home/.local/state/nvim" "$look/home/.claude/themes" && mkdir -m 700 "$look/tmp" && printf '#!/bin/sh\nexit 44\n' > "$look/bin/security" && chmod +x "$look/bin/security" && ( for d in fish atuin git lazygit; do [ ! -d "$d" ] || cp -Rp "$d" "$look/home/.config/$d" || exit 1; done ) && cp -p herdr-app/themes/rose-pine.json "$look/theme.json" && ln -s "$(MISE_STATE_DIR="${MISE_STATE_DIR:-${XDG_STATE_HOME:-$HOME/.local/state}/mise}" XDG_STATE_HOME="$look/home/.local/state" nvim --clean --headless +'lua io.stdout:write(vim.v.progpath)' +qa)" "$look/nvim" && printf '{"hasCompletedOnboarding":true,"projects":{"%s":{"hasTrustDialogAccepted":true}}}\n' "$(cd "$look/demo" && pwd -P)" > "$look/home/.claude.json" && ( unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE; cd "$look/demo" && git init -q -b main && printf 'export function total(list) {\n  // the sum of the prices\n  let sum = 0;\n  for (const item of list) sum += item.price;\n  return sum;\n}\n' > price.js && printf '# Demo\n\nA list of `prices` and [a link](https://example.invalid).\n' > README.md && git add . && git -c user.name=scratch -c user.email=scratch@example.invalid -c commit.gpgsign=false -c core.hooksPath=/dev/null commit -q -m "feat: add the total" && printf 'export function total(list, rate = 1) {\n  // the sum of the prices\n  let sum = 0;\n  for (const item of list) sum += item.price * rate;\n  return Math.round(sum);\n}\n\nexport const NONE = null;\n' > price.js && printf 'new\n' > new.txt ) && cat > "$look/look.lua" <<'END' && printf 'look=%q\n' "$look"
-- Draws a program in a terminal on the colors of Herdr, once as it starts and once after each step of the keys, and
-- names each color it draws that the look has not. Its arguments are in <out>.args: columns, rows, keys, the program.
local e = vim.env
local out = e.LOOK .. "/out/" .. e.LOOK_NAME
local args = vim.split(vim.fn.readblob(out .. ".args"), "\0", { plain = true })
local columns, rows, keys = tonumber(args[1]), tonumber(args[2]), args[3]
local function say(...) io.stdout:write(string.format(...), "\n") end
-- the look: every value of the theme file, and the six tints of a diff
local text, known = vim.fn.readblob(e.LOOK .. "/theme.json"), {}
for hex in (text .. " #262936 #322231 #333c48 #4e2d40 #2e2833 #433842"):gmatch("#(%x%x%x%x%x%x)") do known[tonumber(hex, 16)] = true end
local theme = vim.json.decode(text)
local ink, pane = tonumber(theme.foreground:sub(2), 16), tonumber(theme.background:sub(2), 16)
vim.o.termguicolors, vim.o.laststatus, vim.o.ruler, vim.o.showmode = true, 0, false, false
vim.o.columns, vim.o.lines = columns, rows + 1
-- no group of this Neovim has a color, as a link a program writes would be drawn in one
for name in pairs(vim.api.nvim_get_hl(0, {})) do vim.api.nvim_set_hl(0, name, {}) end
vim.api.nvim_set_hl(0, "Normal", { fg = ink, bg = pane })
for i, color in ipairs(theme.ansi) do vim.g["terminal_color_" .. i - 1] = color end
vim.cmd.enew()
local job = vim.fn.jobstart(vim.list_slice(args, 4, #args - 1), { term = true })
local function read()
  vim.cmd("redraw!")
  local cells = {}
  for i = 0, rows * columns - 1 do
    local ok, cell = pcall(vim.api.nvim__inspect_cell, 1, math.floor(i / columns), i % columns)
    if not ok then return nil end
    local how = cell[2] or {}
    local fg, bg = how.foreground or ink, how.background or pane
    if how.reverse then fg, bg = bg, fg end
    cells[i + 1] = { cell[1] or "", fg, bg, how.bold or false, how.underline or false, how.dim or false }
  end
  return cells
end
-- once nothing was written for LOOK_WAIT ms, 600 if not named, ten seconds at most. A first read of a new color moves the
-- numbers Neovim keeps its colors by, and the cells it had drawn are read wrong or not at all: so until two reads are
-- the same.
local function settled()
  local wait, start, since, last = tonumber(e.LOOK_WAIT or 600), vim.uv.now(), vim.uv.now(), nil
  repeat
    vim.wait(100)
    local now = table.concat(vim.api.nvim_buf_get_lines(0, 0, -1, false), "\n")
    if now ~= last then last, since = now, vim.uv.now() end
  until (vim.uv.now() - since > wait and last:find("%S")) or vim.uv.now() - start > 10000
  local cells, before
  repeat before, cells = cells, read() until (cells and vim.deep_equal(before, cells)) or vim.uv.now() - start > 14000
  return assert(cells, "the cells could not be read")
end
local foreign = 0
local function draw(step)
  local cells, lines, seen, count = settled(), {}, {}, 0
  for i, cell in ipairs(cells) do
    local row, column = math.floor((i - 1) / columns) + 1, (i - 1) % columns + 1
    lines[row] = (lines[row] or "") .. cell[1]
    local drawn = cell[1]:find("%S") or cell[5]
    local pair = ("%s on #%06x"):format(drawn and ("#%06x"):format(cell[2]) or "blank", cell[3])
    if not seen[pair] then
      count = count + 1
      seen[pair] = { row = row, column = column, text = "", new = not known[cell[3]] or (drawn and not known[cell[2]]) }
    end
    if #seen[pair].text < 40 then seen[pair].text = seen[pair].text .. cell[1] end
  end
  for pair, at in vim.spairs(seen) do
    if at.new or e.ALL then say("%s %s.%d %s, from row %d column %d: %s", at.new and "FOREIGN" or "       ", e.LOOK_NAME, step, pair, at.row, at.column, vim.trim(at.text)) end
    foreign = foreign + (at.new and 1 or 0)
  end
  say("%s.%d: %d pairs of colors", e.LOOK_NAME, step, count)
  vim.fn.writefile(lines, ("%s.%d.txt"):format(out, step))
  vim.fn.writefile({ vim.json.encode({ columns = columns, cells = cells }) }, ("%s.%d.json"):format(out, step))
end
draw(0)
for step, part in ipairs(keys == "" and {} or vim.split(keys, "@@", { plain = true })) do
  -- a key Neovim has a code of its own for goes as a terminal sends it
  part = part:gsub("<(%a+)>", { BS = "\127", Up = "\27[A", Down = "\27[B", Right = "\27[C", Left = "\27[D" })
  vim.api.nvim_chan_send(job, vim.api.nvim_replace_termcodes(part, true, true, true))
  draw(step)
end
-- what the program started goes with it, each by its id: a Neovim that waits at a question outlives its terminal
local function below(pid, all)
  for _, child in ipairs(vim.api.nvim_get_proc_children(pid)) do all[#all + 1] = child; below(child, all) end
  return all
end
local pid = vim.fn.jobpid(job)
local children = below(pid, { pid })
vim.fn.jobstop(job)
vim.wait(300)
for _, child in ipairs(children) do vim.uv.kill(child, "sigkill") end
vim.cmd.cquit({ count = foreign == 0 and 0 or 1 })
END

# In the home of the look, with no network, a temp folder of its own and nothing of the environment of the shell it is
# called from. atuin asks no daemon there and starts none: one would outlive the look, and launchd knows but one a login.
look_env() {
  env -i HOME="${look:?}/home" XDG_CONFIG_HOME="$look/home/.config" TMPDIR="$look/tmp" XDG_RUNTIME_DIR="$look/tmp" CLAUDE_CODE_TMPDIR="$look/tmp" ATUIN_DAEMON__ENABLED=false ATUIN_DAEMON__AUTOSTART=false ATUIN_SEARCH_MODE=fuzzy USER=scratch SHELL=/opt/homebrew/bin/fish LANG=en_US.UTF-8 TERM=xterm-256color COLORTERM=truecolor PATH="$look/bin:/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin" http_proxy=http://127.0.0.1:9 https_proxy=http://127.0.0.1:9 HTTP_PROXY=http://127.0.0.1:9 HTTPS_PROXY=http://127.0.0.1:9 ALL_PROXY=http://127.0.0.1:9 all_proxy=http://127.0.0.1:9 "$@"
}

# Draw a program: look_draw <name> <columns> <rows> <keys> <program> [argument...]. The steps of the keys have @@ between
# them and keys by the names of Neovim, as <CR>. It says how many pairs of colors each step has and names each foreign one,
# all of them with ALL=1, and ends with 1 where one is foreign. LOOK_WAIT is how long nothing may be written, in ms, before
# a step is read. Each call is bounded, and several run side by side where each has a name of its own.
look_draw() {
  ( name=${1:?}; shift; printf '%s\0' "$@" > "${look:?}/out/$name.args"
    cd "$look/demo" && look_env LOOK="$look" LOOK_NAME="$name" LOOK_WAIT="${LOOK_WAIT:-600}" ${ALL:+ALL=1} timeout 100 "$look/nvim" --clean --headless -c "luafile $look/look.lua" -c 'cquit 2' )
}

# Neovim itself, on the plugins and the config of a scratch Neovim, $nv: look_nvim <name> <keys> [<config folder>]. The
# plugin mixes many of its colors, so what this names foreign is read and not held.
look_nvim() { LOOK_WAIT=1500 look_draw "$1" 150 44 "$2" env MISE_DATA_DIR="$HOME/.local/share/mise" MISE_CONFIG_DIR="$HOME/.config/mise" XDG_CONFIG_HOME="${3:-${nv:?}/config}" XDG_DATA_HOME="$nv/data" XDG_STATE_HOME="$look/state" XDG_CACHE_HOME="$look/cache" GIT_CONFIG_GLOBAL="$PWD/git/config" NVIM_APPNAME=nvim "$look/nvim" price.js; }

# A picture of each step of one name, for the eye: look_png <name>. macOS draws it itself and no browser does: one with a
# home of its own finds no keychain there, and asks the owner for it on their screen, once for each picture.
look_png() {
  osascript -l JavaScript - "${look:?}/out/${1:?}".*.json <<'END' && ls "$look/out/$1".*.png
ObjC.import("AppKit");
const SIZE = 20, HIGH = 26; // a cell is 12 pixels wide then, and no seam shows between two grounds
const color = (n, part) => $.NSColor.colorWithDeviceRedGreenBlueAlpha((n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255, part);
function font(bold) {
  const own = $.NSFontManager.sharedFontManager.fontWithFamilyTraitsWeightSize("IoskeleyMonoTerm Nerd Font", bold ? 2 : 0, bold ? 9 : 5, SIZE);
  return own.isNil() ? $.NSFont.fontWithNameSize(bold ? "Menlo-Bold" : "Menlo-Regular", SIZE) : own;
}
function run(pages) {
  const fonts = { true: font(true), false: font(false) };
  const wide = $("0").sizeWithAttributes($({ NSFont: fonts.false })).width;
  for (const page of pages) {
    const { columns, cells } = JSON.parse($.NSString.stringWithContentsOfFileEncodingError(page, $.NSUTF8StringEncoding, null).js);
    const rows = cells.length / columns, width = columns * wide, height = rows * HIGH;
    const picture = $.NSBitmapImageRep.alloc.initWithBitmapDataPlanesPixelsWidePixelsHighBitsPerSampleSamplesPerPixelHasAlphaIsPlanarColorSpaceNameBytesPerRowBitsPerPixel(null, Math.round(width), height, 8, 4, true, false, $.NSDeviceRGBColorSpace, 0, 0);
    $.NSGraphicsContext.setCurrentContext($.NSGraphicsContext.graphicsContextWithBitmapImageRep(picture));
    // cells beside each other that are drawn alike go in one, but a sign beyond ASCII keeps to its own cell
    const runs = (same) => {
      const all = [];
      cells.forEach((cell, i) => {
        const last = all[all.length - 1];
        if (last && i % columns && same(last.cell, cell)) { last.text += cell[0]; last.count += 1; } else all.push({ cell, text: cell[0], count: 1, x: (i % columns) * wide, y: height - (Math.floor(i / columns) + 1) * HIGH });
      });
      return all;
    };
    for (const { cell, count, x, y } of runs((a, b) => a[2] === b[2])) {
      color(cell[2], 1).setFill;
      $.NSBezierPath.fillRect($.NSMakeRect(x, y, count * wide, HIGH));
    }
    const plain = (cell) => /^[ -~]$/.test(cell[0]);
    for (const { cell, text, x, y } of runs((a, b) => plain(a) && plain(b) && a.slice(1).join() === b.slice(1).join())) {
      if (text.trim() || cell[4]) $(text).drawAtPointWithAttributes($.NSMakePoint(x, y), $({ NSFont: fonts[cell[3]], NSColor: color(cell[1], cell[5] ? 0.6 : 1), NSUnderline: cell[4] ? 1 : 0, NSLigature: 0 }));
    }
    picture.representationUsingTypeProperties(4, $({})).writeToFileAtomically(page.replace(/json$/, "png"), true);
  }
}
END
}

# Each program of the look, drawn side by side: in one shell, the stage and the functions above, then this. No call names a
# foreign color but the one of Claude Code, where the code of a diff and its sign and number keep what it gives them (spec,
# "Known and left"). The stage copied what is live, so a draft is put into the home of the look before its program is drawn.
# The greeting of fish is left out, as fastfetch draws a picture there; what it says is the last step of the shell. atuin
# gets a history of four lines. Claude Code has no account there: its theme and its status line are the live ones, or those
# of the folder CLAUDE_FROM names, laid out as ~/.claude is, and its settings name the two and nothing else.
q='function fish_greeting; end'
printf 'git status\ngit diff\nls -la\ngit log --oneline\n' > "$look/home/.bash_history"
claude=${CLAUDE_FROM:-$HOME/.claude}; cp -p "$claude/themes/rose-pine.json" "$look/home/.claude/themes/" && cp -p "$claude/statusline.sh" "$look/home/.claude/statusline.sh" && printf '{"theme":"custom:rose-pine","statusLine":{"type":"command","command":"bash ~/.claude/statusline.sh"}}\n' > "$look/home/.claude/settings.json"
look_draw shell 100 24 'ls --color "a text" $HOME; nope | cat > x # words@@<C-u>nope<CR>@@no@@<C-u>git ch<Tab><Tab>@@<Esc>@@<C-u>cd /; false<CR>@@fastfetch --logo none | head -8<CR>' fish -i -C "$q" &
look_draw files 100 48 '' fish -C "$q; git -c color.ui=always diff | cat; git -c color.ui=always status | cat; eza -la --color=always; bat --paging=never --decorations=always --color=always price.js README.md; sleep 3" &
look_draw fzf 100 24 'r@@<Down>@@<BS>' fish -i -C "$q; command ls | fzf --preview 'bat --color=always {}'" &
look_draw man 100 30 '/OPTIONS<CR>' fish -i -C "$q; man ls" &
LOOK_WAIT=1500 look_draw atuin 100 20 'git@@<Up>' fish -i -C "$q; env HISTFILE=$look/home/.bash_history atuin import bash > /dev/null 2>&1; clear; atuin search -i" &
look_draw lazygit 120 36 '2@@<CR>@@<Esc>4@@<CR>@@<Esc><Esc>3@@?@@<Esc>c' lazygit &
LOOK_WAIT=1200 look_draw claude 110 40 '/@@<BS>/diff<CR>@@<Down>@@<CR>@@<Esc><Esc>@@/theme<CR>' ~/.local/bin/claude &
wait

# Remove the look: in one shell, the line "Stage the look" printed, then this. What still runs from it is ended by its id: a
# process that names the folder, and one that stands in it, as a daemon may name none. Nothing is removed unless the folder
# is one that line makes, by its six letters or digits.
: "${TMPDIR:?}" && case ${look:?} in "${TMPDIR%/}"/ranch-look.[A-Za-z0-9][A-Za-z0-9][A-Za-z0-9][A-Za-z0-9][A-Za-z0-9][A-Za-z0-9]) { pgrep -f -- "$look/"; lsof -a -u "$(id -un)" -d cwd -Fpn 2> /dev/null | awk -v at="$look/" '/^p/ { p = substr($0, 2) } /^n/ && index($0, at) { print p }'; } | sort -u | while read -r p; do kill -9 "$p" 2> /dev/null; done; rm -rf -- "${look:?}" ;; *) echo "not the look: $look" >&2; false ;; esac

# A start with a plugin missing and no network, as a person has it who pulled a lock with one line more: in one shell, the
# lines "A scratch Neovim" above, on one with its plugins installed, then this. missing_start <config folder> <plugin> [late]
# starts "nvim one.lua" in a terminal with every plugin but that one, on a copy of the config folder made of links. "nvim"
# is the tracked config. With "late" git takes a second to fail, as over a network, so the plugin window is still open
# once LazyVim no longer holds what is said. It goes past each question with Enter, and says how many there were, what the
# herdr module said and which of its two groups is gone. It ends with 1 where there was a question, a word of the module
# or a group gone. Several run side by side; each takes about ten seconds.
cat > "${nv:?}/missing.lua" <<'END'
local config, plugin, late = vim.uv.fs_realpath(arg[1]), arg[2], arg[3] == "late"
local data = vim.fn.stdpath("data")
assert(config and vim.uv.fs_stat(data .. "/lazy/" .. plugin), "no such config or plugin")
local root = vim.uv.fs_realpath(assert(vim.uv.fs_mkdtemp("/tmp/ranch-missing.XXXXXX")))
local function links(from, to, but)
  vim.fn.mkdir(to, "p")
  for name in vim.fs.dir(from) do
    if not but[name] then assert(vim.uv.fs_symlink(from .. "/" .. name, to .. "/" .. name)) end
  end
end
-- lazy.nvim takes no link for a plugin, so each is a folder with links in it, and it writes the lock anew at such a
-- start, without the line of what is missing, so the lock is a copy
links(data, root .. "/data/nvim", { lazy = true })
for name in vim.fs.dir(data .. "/lazy") do
  if name ~= plugin then links(data .. "/lazy/" .. name, root .. "/data/nvim/lazy/" .. name, {}) end
end
links(config, root .. "/config/nvim", { ["lazy-lock.json"] = true, ["lazyvim.json"] = true })
for _, name in ipairs({ "lazy-lock.json", "lazyvim.json" }) do vim.uv.fs_copyfile(config .. "/" .. name, root .. "/config/nvim/" .. name) end
vim.fn.writefile({ "local x = 1", "return x" }, root .. "/one.lua")
local env = { TERM = "xterm-256color", NVIM_APPNAME = "nvim", GIT_CONFIG_GLOBAL = vim.uv.cwd() .. "/git/config" }
for name, folder in pairs({ DATA = "data", CONFIG = "config", STATE = "state", CACHE = "cache" }) do env["XDG_" .. name .. "_HOME"] = root .. "/" .. folder end
for _, name in ipairs({ "http_proxy", "https_proxy", "all_proxy" }) do env[name], env[name:upper()] = "http://127.0.0.1:9", "http://127.0.0.1:9" end
if late then
  vim.fn.mkdir(root .. "/late")
  vim.fn.writefile({ "#!/bin/sh", 'case "$*" in *clone*) sleep 1 ;; esac', ('exec "%s" "$@"'):format(vim.fn.exepath("git")) }, root .. "/late/git")
  vim.uv.fs_chmod(root .. "/late/git", 493)
  env.PATH = root .. "/late:" .. vim.env.PATH
end
vim.cmd.enew()
local job = vim.fn.jobstart({ vim.v.progpath, "--listen", root .. "/s", "one.lua" }, { term = true, env = env, cwd = root })
local function screen() return table.concat(vim.tbl_filter(function(line) return line:find("%S") end, vim.api.nvim_buf_get_lines(0, 0, -1, false)), "\n") end
-- Watched all along, as a word may come as a toast that goes again. A Neovim that waits at a question answers nothing but
-- what mode it is in, and takes a key.
local start, chan, first, count, says = vim.uv.now(), nil, nil, 0, nil
local function asks()
  chan = chan or vim.F.npcall(vim.fn.sockconnect, "pipe", root .. "/s", { rpc = true })
  local ok, mode = pcall(vim.rpcrequest, chan or -1, "nvim_get_mode")
  return ok and mode.mode:sub(1, 1) == "r"
end
local function look()
  local shown = screen()
  says = says or (shown:find("herdr:", 1, true) or shown:find("lua/herdr", 1, true)) and shown or nil
end
while vim.uv.now() - start < 8000 or asks() do
  vim.wait(20)
  look()
  if asks() then
    first, count = first or vim.uv.now() - start, count + 1
    vim.wait(300)
    look()
    vim.rpcrequest(chan, "nvim_input", "<CR>")
  end
end
local gone = vim.rpcrequest(chan, "nvim_exec_lua", [[
  return vim.tbl_filter(function(group) return not pcall(vim.api.nvim_get_autocmds, { group = group }) end, { "herdr_title", "herdr_column" })
]], {})
io.stdout:write(("== %s%s: %s, the herdr module says %s, and %s\n%s\n"):format(plugin, late and ", git slow to fail" or "",
  first and ("waits for a key, %d in all, the first after %d ms"):format(count, first) or "waits for no key", says and "something" or "nothing",
  #gone > 0 and table.concat(gone, " and ") .. " gone" or "has its two groups", says or screen()))
-- the Neovim behind the screen outlives its terminal at a question, so it and what it started are ended by their ids
local function below(pid, all)
  for _, child in ipairs(vim.api.nvim_get_proc_children(pid)) do all[#all + 1] = child; below(child, all) end
  return all
end
local pid = vim.fn.jobpid(job)
local all = below(pid, { pid })
vim.fn.jobstop(job)
vim.wait(300)
for _, one in ipairs(all) do vim.uv.kill(one, "sigkill") end
vim.wait(100)
vim.fn.delete(root, "rf")
if first or says or #gone > 0 then vim.cmd.cquit() end
END
missing_start() { scratch_nvim --clean --headless -l "${nv:?}/missing.lua" "$@"; }
```

Written 2026-12-28 at the plan step, and run that day from the bytes that stand here, in `/bin/bash` and in `zsh -f`, on scratch homes and a scratch Neovim alone.
On the drafts of the look, with `colored_man_pages.fish` taken out there, the seven programs drew 33 steps in half a minute, and no color was foreign but eleven in the two diffs of Claude Code: `#51a0c8` and `#e17373` for the number and the sign, and for code `#66d9ef`, `#a6e22e`, `#e6db74`, `#f8f8f2`, `#999580`, `#be84ff`, `#c896ff`, `#fd971f` and `#ff7daa`.
On the files as they are fish, fzf, bat, a man page and lazygit each named some, so a color that is not of the look is seen.
What a first form had wrong is mended in it, each seen that day:

- A program that brings many colors at once made the drawer stop, as a cell cannot be read while Neovim moves its numbers.
- Two draws side by side made one link, and a Neovim that waits at a question outlived its terminal.
- With no temp folder of their own the programs put their sockets and folders into `/tmp`, beside those of the owner's sessions, and atuin's daemon outlived the look; the browser that made the pictures fetched parts of its own from the network.
  A count of what `/tmp` and `$TMPDIR` hold of these is the same before and after a run of the whole now, in both shells.
- That browser had a home with no keychain in it, and macOS put "Keychain Not Found" on the owner's screen, once for each picture.
  Seen by the owner during the build and mended there: macOS draws the pictures itself, and no browser is started.
- A folder that could not be copied did not stop the stage, and the commit of the demo would have gone to a repo the caller's `GIT_DIR` names; both tried on made-up folders.

The two lines of a Neovim are for the states: what `look_nvim` names foreign is the plugin's own mixes, which are in no table, and the pictures of files in lazygit.
The block had a line for WezTerm until 2026-12-28, when WezTerm was left out at the owner's word.
`missing_start` was run on the config as it is and on a copy with the drafts of Tasks 104 and 109.
As it is, with `grug-far.nvim` missing, the module's word came as a toast in one run and as a question in another, and the column's group was gone each time; with the look's plugin missing and `late` it came as a question after a second and a half, with LazyVim's setup ended; on the copy neither came, both ways.
Its first form read the screen once, at the end, and missed the toast; its second stopped at the first question, and missed what the module said after it with Snacks itself missing.

The scratch Herdr of Phase N is made again as the lines on that of Phase M say, with `themes/` copied into its home beside `mods/`, `layouts/` and `settings.json`, on a workspace of its own, and by the same rules: it is started while the owner's hands are still and the front is given back at once, clicks and keys go to its process alone, and a shot between two of them has a frame drawn.
A limit in each band comes from a made-up feed that its own copy of `Ranch` names in the `feed` of the usage block, as "Stage a readout capture" does.
An agent at each status is a program that says so of itself by OSC 7501 (`herdr-app/AGENTS.md`), as the idle one at the ship of Phase M was, so no real agent is started for it; one that gives `claude-code` as its app can have a context, by what `spaces-cards/main.js` asks for.
Its reading is a made-up file in `~/.cache/herdr-context/`, as `home()` is the owner's in there too, so it is written only for a terminal of the scratch core whose id no live terminal has and no file there names, and goes with that terminal.

From the 2026-12-31 amendment, the lines of History.
Each block has its name and what it is for in the lines above it, and holds no comment.

Stage the repos of History: in `$TMPDIR`, one scratch folder with what the pointer and key checks 54 to 60 and the tasks of Phase P look at.
It prints `past=<path>`, which the lines below take back, before it fills the folder.

| Folder | What it holds |
| --- | --- |
| `there.git` | The remote: a bare repo in a folder |
| `here/` | A repo that follows it, eight commits in four lines: `main`, level with its upstream, with a merge of `side` and the tag `v1` on it; `side`, at the commit its upstream has; `lone`, with no upstream; `old`, whose upstream is gone from the remote; and `away`, which the remote alone has |
| `other/` | A second clone of the remote, in which a check makes the commit that is "put into the remote by hand" |
| `long/` | 405 commits in one line, for the last row and for the keys |
| `wide/` | 300 commits with subjects of 2000 letters, and 6000 tags, so its refs and its commits each pass 500000 bytes |

```sh
(set -eu
 past=$(mktemp -d "${TMPDIR:?}/ranch-past.XXXXXX"); echo "past=$past"
 g() { d=$1; shift; git -C "$past/$d" -c user.name=t -c user.email=t@example.invalid -c commit.gpgsign=false -c core.hooksPath=/dev/null "$@"; }
 there() { git --git-dir="$past/there.git" "$@"; }
 say() { echo "$2" >> "$past/$1/$3"; g "$1" add -A; g "$1" commit -q -m "$2"; }
 mkdir "$past/here" "$past/long" "$past/wide"
 git init -q --bare -b main "$past/there.git"
 for d in here long wide; do g "$d" init -q -b main; done
 say here "first" a.txt; say here "second" a.txt
 g here remote add origin "$past/there.git"
 g here switch -q -c side; say here "on side" b.txt; say here "more on side" b.txt
 g here switch -q -c lone main; say here "on lone" c.txt
 g here switch -q -c old main; say here "on old" d.txt
 g here switch -q main; say here "on main" a.txt
 g here merge -q --no-ff -m "merge side" side
 g here tag v1
 g here push -q -u origin main side old; g here push -q origin v1 lone:away
 there branch -q -D old
 g here fetch -q --prune origin
 git clone -q "$past/there.git" "$past/other"
 { n=0; while [ "$n" -lt 405 ]; do n=$((n + 1)); printf 'commit refs/heads/main\ncommitter t <t@example.invalid> %s +0000\ndata <<E\ncommit %s\nE\n\n' "$((1700000000 + n))" "$n"; done; } | g long fast-import --quiet
 long=$(awk 'BEGIN { for (i = 0; i < 2000; i++) printf "x"; }')
 { n=0; while [ "$n" -lt 300 ]; do n=$((n + 1)); printf 'commit refs/heads/main\ncommitter t <t@example.invalid> %s +0000\ndata <<E\n%s %s\nE\n\n' "$((1700000000 + n))" "$n" "$long"; done; } | g wide fast-import --quiet
 id=$(g wide rev-parse HEAD)
 { n=0; while [ "$n" -lt 6000 ]; do n=$((n + 1)); printf 'create refs/tags/a-tag-with-a-long-name-%s %s\n' "$n" "$id"; done; } | g wide update-ref --stdin
 g wide pack-refs --all
 [ "$(g here rev-list --count --all)" = 8 ] && [ "$(g long rev-list --count main)" = 405 ] || { echo "the repos of History are not as they should be" >&2; exit 1; })
```

Remove the repos of History: in one shell, the line that the block above printed, then this.
Nothing is removed unless the folder is one that block makes, by its six letters or digits.

```sh
case $past in "${TMPDIR:?}"/ranch-past.[[:alnum:]][[:alnum:]][[:alnum:]][[:alnum:]][[:alnum:]][[:alnum:]]) rm -rf -- "${past:?}" ;; *) echo "not the repos of History: $past" >&2; false ;; esac
```

Written 2026-12-31 at the plan step, and the block tried that day in `/bin/bash` and in `zsh -f`, with the trial's own `git.js` run by Node over each folder.
`here/` gives one remote, four branches of its own, three of the remote's, one tag and eight commits; `long/` 400 of its 405 commits; and `wide/` 5324 of its 6000 tags and 237 of its 300 commits, with nothing in what the read gives that says so.
The line that removes them is that of "Remove the repos of the page" with the folder's name changed, and was tried in zsh alone.
A first form named the remote's folder by `-C`, which git refuses here: the owner's `safe.bareRepository` is `explicit`, so a bare repo is named by `--git-dir`.

The stand-in that asks who one is: a remote in a folder cannot ask, so the one refusal that needs a remote which does has this.
It listens on `127.0.0.1` alone, at a port the system gives, answers every request with `401`, prints `asks=<address>` as it starts, which is the remote's address, and `asked=<n>` as it is ended by `TERM`.

```js
let asked = 0;
const server = require("node:http").createServer((request, answer) => { asked++; answer.writeHead(401, { "WWW-Authenticate": 'Basic realm="ranch"' }); answer.end(); });
server.listen(0, "127.0.0.1", () => console.log(`asks=http://127.0.0.1:${server.address().port}/there.git`));
process.on("SIGTERM", () => { console.log(`asked=${asked}`); process.exit(0); });
```

Tried 2026-12-31 at the plan step, by `node` on a file of these lines in `$TMPDIR` and a clone of `there.git` whose remote was that address, with a home of nobody and no config of git's but the repo's.
`git fetch --all --prune` with `GIT_TERMINAL_PROMPT=0` ended with 128 and `fatal: could not read Username for 'http://127.0.0.1:57924': terminal prompts disabled`, and the stand-in said `asked=1`.
`git.test.js` makes the same in its own process; Task 119 runs it beside the scratch Herdr, where git has the owner's own config.
From Task 119, 2026-12-31: git has that config in the scratch Herdr by a copy alone.
A mod's `exec` there has the scratch `XDG_CONFIG_HOME`, and the owner has no `~/.gitconfig`, so `git/config` is copied into the scratch config folder.
What Apple's git brings, the helper `osxkeychain` with it, is read there as anywhere.

The scratch Herdr of Phase P was made 2026-12-31 at Task 119, and stays up until Checkpoint P1 removes it.
It is `/tmp/ranch-scratch.VPtmN2`, with a core of its own.
Its helpers are in `$TMPDIR/phasen-work`, a copy of `~/.claude/handoff/dotfiles/one-look-tools`, and the repos of History are in `$TMPDIR/ranch-past.E2Gb8y`.
`herdr/make.sh` of those helpers stopped at the usage block, which `Ranch` no longer has, and left an empty `Ranch.json`.
The layout was then copied as it is, and `shared.json` written as that script has it.
The script is mended since, in the kept helpers too: it copies the layout as it is, and `git/config` into the scratch config folder.
`p119/b.sh` there, sourced in bash, loads the helpers and names the folder of the repos.
`p119/wins` lists every window of this Mac by its owner, and `p119/count.mjs` runs the trial's read over a folder and counts what it gives.
The window is 854 by 1078 points, on the workspace `scratch`, with the sidebar at its rail.
That is half of the owner's window less the gap, so AeroSpace seems to have laid it beside that one before it was moved.
The owner's window is 1718 points wide that day, on the one display of 1728 that this Mac has, and no longer 1920.
The space `asked` has three tabs: a shell, the page on `asked/` and the page on `wide/`.
`asked/` is the clone of `here/` whose remote was the stand-in.
A stand-in that is started again has another port, and that remote is then set to it.
The pill "Updated to 0.1.21" of a first start lies over the right end of the red line there until the app is started again.

The command lines of the four acts, whole, seven with the first push, as "What git is told for the four acts" of Architecture decisions has them.
Each runs in the repo's top folder, with ten minutes, as the words of `/bin/sh -c 'export GIT_TERMINAL_PROMPT=0; exec git "$@"' sh`, so git asks at no terminal.
A fetch, a pull, a push, a first push, and a going to a branch of the repo's own, to one of a remote and to a new one:

```sh
git -c protocol.ext.allow=never -c protocol.fd.allow=never -c safe.bareRepository=explicit fetch --all --prune
git -c protocol.ext.allow=never -c protocol.fd.allow=never -c safe.bareRepository=explicit pull --no-rebase --no-autostash --ff-only
git -c protocol.ext.allow=never -c protocol.fd.allow=never -c safe.bareRepository=explicit push "$remote" "refs/heads/$branch:refs/heads/$there"
git -c protocol.ext.allow=never -c protocol.fd.allow=never -c safe.bareRepository=explicit push --set-upstream "$remote" "refs/heads/$branch:refs/heads/$branch"
git -c protocol.ext.allow=never -c protocol.fd.allow=never -c safe.bareRepository=explicit switch --no-guess "$name"
git -c protocol.ext.allow=never -c protocol.fd.allow=never -c safe.bareRepository=explicit switch -c "$branch" --track "refs/remotes/$remote/$branch"
git -c protocol.ext.allow=never -c protocol.fd.allow=never -c safe.bareRepository=explicit switch -c "$name" --no-track
```

Tried 2026-12-31 at the plan step, each line through that `/bin/sh` on a clone of `there.git`, with a home of nobody and no config of git's but the repo's.
The fetch brought a commit that `other/` had pushed and left the branch one behind, the pull said `Fast-forward`, the push sent a commit made there, `away` was made and followed `origin/away`, and a new branch had no upstream until its first push gave it `origin/fresh`.
`switch --no-guess` of a name that is no branch of the repo's own ended with `fatal: invalid reference`, which is what that switch is for.
The page gives git no `$name` and no `$remote` that begins with a dash.
From Task 122's build, 2027-01-02: it does, after `--`, and three of the seven lines have it:

```sh
git -c protocol.ext.allow=never -c protocol.fd.allow=never -c safe.bareRepository=explicit push -- "$remote" "refs/heads/$branch:refs/heads/$there"
git -c protocol.ext.allow=never -c protocol.fd.allow=never -c safe.bareRepository=explicit push --set-upstream -- "$remote" "refs/heads/$branch:refs/heads/$branch"
git -c protocol.ext.allow=never -c protocol.fd.allow=never -c safe.bareRepository=explicit switch --no-guess -- "$name"
```

The three `-c` stand in the program that `/bin/sh` is given, before its `"$@"`, so no act can leave them out.
The fetch, the pull, the push and the new branch were tried once more with `-c safe.bareRepository=explicit`, which came from the plan's fresh reader: each ran as before against a remote in a folder, and in a folder laid out as a bare repo git then said `fatal: cannot use bare repository`.

The comment check: it names each line of a file of the phase that begins a comment or holds one after code.
Two lines of `main.test.js` are the text of a made-up file with a comment in it, and are let through by their words.

```sh
(cd herdr-app/mods/changes-review && for f in main panel history git read parts main.test git.test history.test; do
  [ ! -f "$f.js" ] || grep -nE '(^|[^:"'\''`\\])//|/\*|^[[:space:]]*\*' "$f.js" /dev/null
done) | grep -v 'Thing.make("text", 12); // why'
```

Tried 2026-12-31 at the plan step on the working tree: it names 294 lines, 97 of `main.js`, 11 of `panel.js`, 23 of `history.js`, 58 of `git.js`, 32 of `read.js`, 13 of `parts.js`, 41 of `main.test.js` and 19 of `git.test.js`, and each is a line of its own, with no code before its comment.
It prints nothing, and ends with 1, once they are gone.

From Task 121, 2026-12-31: one of the 294 is no comment.
`*) from=$head ;;` of `read.js` is an arm of the `case` in the shell script that `READING` holds, a line that begins with a star.
The check lets it through by its words, as it does the two of `main.test.js`, and this is its form from here on:

```sh
(cd herdr-app/mods/changes-review && for f in main panel history git read parts main.test git.test history.test; do
  [ ! -f "$f.js" ] || grep -nE '(^|[^:"'\''`\\])//|/\*|^[[:space:]]*\*' "$f.js" /dev/null
done) | grep -v 'Thing.make("text", 12); // why' | grep -vF '*) from=$head ;;'
```

Tried that day in `/bin/bash` and in `zsh -f`: on the working tree it prints nothing and ends with 1, and on a copy with three comments put in, one on a line of its own, one after code and one line that begins with a star, it names the three and ends with 0.
From Checkpoint P1, 2027-01-01: the review changed `diff.js`, `model.js` and `tokens.js`, so they and their tests lost their comments, as Task 121 has it, 101 lines, and no file of the mod has one.
The words of each are in `bd46f0d`.
The check reads every file of the folder from here on.
Three files have `//` or `/*` in the made-up code that they color or read, so of those it names the lines that begin with a comment alone; in `git.test.js` such code has its slashes escaped:

```sh
(cd herdr-app/mods/changes-review && for f in *.js; do
  case $f in
    tokens.js|tokens.test.js|diff.test.js) shape='^[[:space:]]*(//|/\*|\*)' ;;
    *) shape='(^|[^:"'\''`\\])//|/\*|^[[:space:]]*\*' ;;
  esac
  grep -nE "$shape" "$f" /dev/null
done) | grep -v 'Thing.make("text", 12); // why' | grep -vF '*) from=$head ;;'
```

Tried that day in `/bin/bash` and in `/bin/zsh`: it prints nothing and ends with 1, and on the files as they were before it names the 101 lines.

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

### Phase E: The rename to `Ranch`

Runs after everything else (Where Phases E and F sit).
Numbered 26 on, as the plan closed at Task 25 with no Task 26.
Tasks 35 to 38, the capital, run after Task 32 and before Checkpoint E, as Phase F holds 33 and 34.

- [x] **Task 26: What the app shows when the shown layout's file vanishes** (M)
  - Description: Answer the spec's open question 4 with the scratch Herdr, before anything is deleted on this Mac.
    The owner is told before the run: a second Herdr window opens for about a minute and a half, comes up twice and may take the front, and nothing is typed or clicked in it.
    No `drive.sh` runs while it is up: `drive.sh` stops unless the app in front is named `Herdr`, and a Herdr started from a shell runs as `herdr-app`.
    "The scratch Herdr" (Lines the spec leaves to this plan) is then run once, as one block fed to `/bin/bash` as a here-document, in one call with a limit of 600000 ms.
    The word that ends the here-document is quoted, so the shell of the call expands nothing in the block.
    A clean `/bin/bash` holds no function of the agent's shell, which has its own `find`, `grep` and `pkill`.
    The block bounds each of its own calls and prints its folder first, so a run the limit ends is removed with `SCRATCH=<folder>`, fed the same way.
    It ends with 0 when the gate is met and nothing is left or changed, with 1 when the gate is not met or a `FAIL` line says why, and with 3 when the gate is met and a `LEFT` or a `CHANGED` line is printed.
    It shows a scratch layout, a copy of `main` with one click saved on it, as `cards` has clicks saved, and removes its file.
    It reads the window at once and again ten seconds on, and holds the scratch Herdr to run and to answer all that while.
    Then it restarts that Herdr with the file still gone, reads the window, closes what the start opened, and picks another layout.
    Then it shows a second scratch layout, removes its file and picks another at once, with no restart between, and holds the scratch Herdr to stay up ten seconds more.
    A read is the status, the layout files and their state files, the layout `shared.json` has on record, whatever the app set aside, and a shot.
    The tree of the scratch folder, four levels deep, is kept with the reads before anything is removed, so what the first start made there can be told: a core installed, a link, a log.
    Each shot is read at full size.
    One dated entry of the spec's decisions log says what was run and what each read showed: the window, the status's layout and errors, what became of the scratch layout's state file, and which layout could be picked.
    The spec's "Ranch" section says what the app does in place of what is not shown, assumption 11 points at the entry, and open question 4 is struck through and answered.
    What the first start of a home the app has never seen showed is written down too, as it is not what another machine meets.
    The delete goes ahead when the block's gate line reads as met: the scratch Herdr kept running and let another layout be picked, after a restart and at once.
    Otherwise, a `FAIL` line among that, the build stops here for the owner, and no later task starts.
    A `LEFT` or a `CHANGED` line is read before anything else is done.
    The scratch folder stays when something of it still runs or when a link of the live install points into it, and a `LEFT` line says which.
    A process a `LEFT` line names is ended by its pid once it is shown not to be the live one: it is not in the lists kept before the run.
    Then `SCRATCH=<folder>` is run, which ends what the run wrote down and removes the folder.
    It ends with 0 when all of it is gone, with 3 after a `LEFT` line and with 1 after a `FAIL` line.
    A link of the live install that a `LEFT` line names stops the build for the owner, with the folder left as it is: the live `hc` may run from it, and the list kept before the run says where the link pointed.
    A `CHANGED` line is laid beside what the owner and the live agents did in that minute, by the address of each terminal and tab in the diff it prints, or by the command line of a process it lists.
    One that is not theirs stops the build for the owner, and nothing of the live core is ended to make the lists match.
    A removal by `SCRATCH` lists what went or came since it began, and each line of that is read as one of the scratch Herdr.
  - Acceptance:
    - The spec's decisions log has the entry, written before `layouts/cards.json` is deleted, with what was seen at once, ten seconds on and after the restart (spec success criterion 28).
    - The gate line reads as met, or the build is stopped for the owner with what was seen.
    - The run prints no `LEFT` line, and no `CHANGED` line but one traced to the owner or a live agent: its folder under `/tmp` is gone, no process names it or runs as `herdr-app`, the live core has the id and the pid it had, and `herdr-app ls`, `hc ls`, the shown layout, both versions and the links of the install are as before (spec success criterion 28).
  - Verify: the lines the block prints and the status it ends with; each shot read at full size; `herdr-app status` with no errors; `git status --short` lists the spec and this plan and nothing new.
  - Dependencies: none.
  - Files: `docs/card-sidebar-v2/SPEC.md`, `docs/card-sidebar-v2/plan.md`; scratch only besides: one folder under `/tmp`, gone with the run, and the reads in `$TMPDIR`, kept until Checkpoint E's ship.
  - Built 2026-12-02, approved with the build: the gate met, the run ended with 0 and printed no `FAIL`, `LEFT` or `CHANGED` line (spec decisions log).

- [x] **Task 27: This Mac moves to `ranch` by `layout.clone`** (S)
  - Description: First keep what the move is held to: the `cksum` of `layouts/cards.json`, the three clicks as `jq -c .nodes herdr-app/layouts/.state/cards.json` prints them, `herdr-app status`, and a shot of the window on `cards`, `${TMPDIR:?}/herdr-ranch-before.png`.
    Then run the spec's line, `herdr-app do layout.clone '{"name":"cards","as":"ranch"}'`, which copies the file and its clicks and switches the window to `ranch`.
    `cmp herdr-app/layouts/cards.json herdr-app/layouts/ranch.json` is to print nothing.
    If the clone wrote other bytes, `cloned_from` among them, what differs is written down, `ranch.json` is set to the bytes of `cards.json` by one `cp`, whole, and `cmp` is run again.
    Then the clicks are read from `layouts/.state/ranch.json`: `panel` at 646, `panel-body` on `changes` and `usage` at 78.
    A click lost on the way is set again by its command, `layout.resize` for `panel` and `usage` and `layout.select` for `panel-body`, and recorded.
    A second shot, `${TMPDIR:?}/herdr-ranch-after.png`, is read at full size beside the first.
    One dated entry of the spec's decisions log says what the clone wrote and whether a click was set again, and assumption 10 gets what `cloned_from` a copy of a clone records.
    Git does not see `layouts/ranch.json` yet: Task 29 lets it in.
  - Acceptance:
    - `cmp` prints nothing, the `cksum` of `layouts/cards.json` is the one kept, and `jq -c .cloned_from herdr-app/layouts/ranch.json` reads main 0.1.18 (spec success criterion 26, the bytes).
    - `layouts/.state/ranch.json` holds the three clicks, `herdr-app status` lists `ranch` and no error, and no `*.error` file exists (spec success criterion 27).
    - The two shots show the same window: the cards, the panel on Changes at its width, and the readout as tall as its rows.
  - Verify: `cmp`; `jq -c .nodes herdr-app/layouts/.state/ranch.json`; `herdr-app status`; `find herdr-app -name '*.error'`; the two shots.
  - Dependencies: Task 26, its gate met.
  - Files: `layouts/ranch.json`, made by the app; `docs/card-sidebar-v2/SPEC.md`; read and never written: `layouts/.state/`.
  - Built 2026-12-02, approved with the build: the clone wrote `cloned_from` cards, so `ranch.json` was set to the bytes of `cards.json`, and the three clicks came across (spec decisions log).

- [x] **Task 28: `layouts/cards.json` is deleted** (XS)
  - Description: With `herdr-app status` listing `ranch`, read `jq -r .layout herdr-app/shared.json`, the app's own record of the shown layout, and list `layouts/` and `layouts/.state/`.
    Then `rm herdr-app/layouts/cards.json`.
    The file is not the shown layout's by then, and Task 26 has shown what the app does even when it is.
    The window is read again: `herdr-app status`, `find herdr-app -name '*.error'` and a shot, `${TMPDIR:?}/herdr-ranch-deleted.png`.
    `layouts/.state/` is listed again, and what the app does with its file of `cards` goes in the spec's decisions log; no file there is removed by hand.
    The line for the untracked files (Lines the spec leaves to this plan) is run, and is to name none.
    On 2026-12-02 it named `shared.json` alone, by its `layout`; if that record still reads `cards` here, it is written down and left to the app, as no file of the app's own state is edited by hand.
    The unit test loop is run once and stops at `upstream`, its fourth folder: the drift tests read `layouts/cards.json`.
    The three folders before it pass, and `e2e`, which the loop does not reach, is run by itself with `node --test herdr-app/e2e/`.
    That failure is the red Task 29 starts from, and nothing is committed in between.
  - Acceptance:
    - `layouts/cards.json` is not in this Mac's `herdr-app/`, `herdr-app status` lists `ranch` and no error, no `*.error` file exists, and the shot shows the window as before.
    - The unit test loop passes in its first three folders and fails in `upstream` by the missing `layouts/cards.json` and by nothing else, and `node --test herdr-app/e2e/` passes.
    - The spec's decisions log says what the app did with `layouts/.state/cards.json`, and which untracked files still name the layout.
  - Verify: `ls herdr-app/layouts herdr-app/layouts/.state`; `herdr-app status`; the line for the untracked files; the unit test loop, its failure read; `node --test herdr-app/e2e/`; a shot.
  - Dependencies: Task 27.
  - Files: `layouts/cards.json`, deleted; `docs/card-sidebar-v2/SPEC.md`.
  - Built 2026-12-02, approved with the build: the window as before, `layouts/.state/cards.json` left by the app, no untracked file naming the layout, and `upstream` red by the missing file alone (spec decisions log).

- [x] **Task 29: The sweep outside the documents** (M)
  - Description: Every tracked line outside `herdr-app/docs` that names the layout or the old docs folder takes the new name: twelve lines in seven files.
    `upstream/drift.js` takes the clone of `main` from `layouts/ranch.json`, and in `upstream/drift.test.js` the fixture's key is `layouts/ranch.json`.
    The two together turn Task 28's red green, and either alone leaves `upstream` red: its tests read the real file by the first and a made-up tree by the second.
    The two tests of the layout and their message say `the ranch layout`.
    The stubbed `herdr-app status` of `e2e/drive.test.js` and of `mods/spaces-cards/model.test.js` says `layout: "ranch"`.
    `e2e/drive.sh`'s header comment names `../docs/ranch/SPEC.md`.
    `.gitignore` lets `herdr-app/layouts/ranch.json` in where it let `cards.json` in, and its comment on `e2e/` names `docs/ranch/SPEC.md`.
    `README.md`'s `herdr-app/` line names the personal `ranch` layout, and the line under it links `herdr-app/docs/ranch/SPEC.md` as the spec of the layout and its setup.
    The three paths to `docs/ranch/` resolve from Task 30 on, which moves the folder.
    The other tracked lines with the word, the cards of the spaces and `spaces-cards` among them, are read once and left.
  - Acceptance:
    - The unit test loop passes in its five folders, and `upstream`'s failure of Task 28 is gone by the one line of `drift.js` and the fixture's key of `drift.test.js`.
    - The first grep of the spec's Commands prints nothing (spec success criterion 29, outside the documents).
    - `git status --short --untracked-files=all herdr-app/layouts` lists `cards.json` as deleted, `ranch.json` as new and nothing else, the three mods pass `herdr-app check`, and `shellcheck` has no finding on `drive.sh` (spec success criteria 26 and 31).
  - Verify: unit test loop; `herdr-app check` on the three mods; `shellcheck herdr-app/e2e/drive.sh`; the first grep; `git status --short --untracked-files=all herdr-app/layouts`; `git diff --stat`.
  - Dependencies: Task 28.
  - Files: `upstream/drift.js`, `upstream/drift.test.js`, `e2e/drive.sh`, `e2e/drive.test.js`, `mods/spaces-cards/model.test.js`, `../.gitignore`, `../README.md`.
  - Built 2026-12-02, approved with the build: twelve lines in seven files, the loop green in its five folders, and the first grep prints nothing.

- [x] **Task 30: The documents move to `docs/ranch/`** (S)
  - Description: `git mv herdr-app/docs/card-sidebar-v2 herdr-app/docs/ranch`.
    The spec's title becomes "Spec: Ranch" and this plan's "Implementation plan: Ranch".
    Every link to the old folder points to `docs/ranch/`, in dated lines too, where the link's text stays: six in `docs/card-sidebar/SPEC.md`, one in `docs/card-sidebar/plan.md`, two in `docs/clone-upkeep/SPEC.md`, and the one of `README.md` that Task 29 wrote.
    The anchors keep working, as no heading they name changes.
    Nothing else of a line changes here: which lines take `ranch` is Tasks 31 and 32.
    From this task on the spec and this plan are at `herdr-app/docs/ranch/`: every tick, status line, log entry and next command of the pipeline names them there.
  - Acceptance:
    - `docs/ranch/` holds `SPEC.md` and `plan.md`, `docs/card-sidebar-v2/` is gone, and git shows the two as renames.
    - The two titles read "Spec: Ranch" and "Implementation plan: Ranch".
    - The link check prints nothing: every relative link of the tracked Markdown files resolves, its file and its heading, and none points to the old folder (spec success criterion 30).
  - Verify: `ls herdr-app/docs`; the link check; `git status --short`.
  - Dependencies: Task 29.
  - Files: `docs/ranch/SPEC.md` and `docs/ranch/plan.md`, moved; `docs/card-sidebar/SPEC.md`, `docs/card-sidebar/plan.md`, `docs/clone-upkeep/SPEC.md`.
  - Built 2026-12-02, approved with the build: the two documents moved by `git mv`, their titles renamed, nine links fixed, and the link check prints nothing.

- [x] **Task 31: The ranch spec's and plan's lines, sorted** (M)
  - Description: The worklist is the second grep of the spec's Commands over the two documents, taken fresh and kept before the first edit.
    158 lines of the spec and 127 of this plan held the word when the plan step ended on 2026-12-02, and Tasks 26 to 30 add to both.
    Each line is read and sorted by the spec's test (Changes to the card sidebar documents), and the first of these four kinds that fits a line settles it.
    A line that does not name the layout, as one about the cards of the spaces or about `spaces-cards`, is left.
    A line that records what was seen or done on a date keeps `cards` as written: a status line, an entry of a decisions log, a plan's record of a build, a test, a review or a ship.
    A line that must say `cards` to do its work or to tell the move is left too, acted on or not: it names `cards` as the old name, which criterion 29 lets stand.
    Any other line an agent acts on from now on takes `ranch`: a command, a script, a scope or boundary rule, a check, a file to work in, or what the layout is now.
    The lines of the third kind are these.
    In the spec's Commands: the clone and the `cmp` of the rename, the first grep with its `card[s]` and its `card-sidebar-v2`, and the second grep with its `-w cards`.
    In this plan: the link check's `*card-sidebar-v2*`, the line for the untracked files, and the tasks and boxes of Phases E and F that name `layouts/cards.json`, `layouts/.state/cards.json`, the layout as the clone's source, or the old folder.
    In both: a sentence that says what the layout or the folder was called before.
    A check of the third kind turned to `ranch` would look for the new name and prove nothing, so the sort is held to leave each as written.
    A line the test does not settle is not guessed: it is listed for the owner at the build's stop.
    The same test sorts each path to the old folder that is no link.
    In the spec, the Project structure block is written again as the tree of the amendment, and the sentence that says the rename rewrites it goes.
    In this plan, the three capture lines take `ranch` where they name the layout, and are tried once more in bash and in zsh on a made-up tree with `herdr-app` stubbed, as on 2026-11-30.
    The cases are those the record under the capture lines names (Lines the spec leaves to this plan), and the stubs of `herdr-app` and of `rm` write down what they are called with and change nothing.
  - Acceptance:
    - The second grep over the two documents, read line by line: each line that names the layout says `ranch`, is dated, or names `cards` as the old name (spec success criterion 29).
      The count of the worklist by kind, left, changed, kept as dated and kept as the old name, is in the build's report.
    - No dated line changed but for a link's path: each removed line of `git diff -M -U0` on the two documents that sits in a status block, a decisions log or a record of a build, a test, a review or a ship differs from its new line by the path alone.
      No line of the third kind is among the removed lines, but for a path to the old folder that is neither a command nor a pattern.
    - The capture lines stop where they stopped on 2026-11-30 and take the right line, with `ranch` where `cards` was.
  - Verify: the second grep; the first grep; `git diff -M --stat -- herdr-app/docs`; the capture lines' trial; the link check.
  - Dependencies: Task 30.
  - Files: `docs/ranch/SPEC.md`, `docs/ranch/plan.md`.
  - Built 2026-12-02, approved with the build: spec 9 changed, 59 dated, 31 the old name, 66 not the layout, and lines 26 and 805 left as written; plan 7 changed and one path, 29 dated, 40 the old name, 51 not the layout; the capture lines pass 21 cases in bash and in zsh, and their old text fails them.

- [x] **Task 32: The two done document sets' lines, sorted, and their entries** (M)
  - Description: The same sort as Task 31's, over `docs/card-sidebar/` and `docs/clone-upkeep/`: 25 and 21 lines of the first held the word on 2026-12-02, and 63 and 18 of the second.
    The clone upkeep spec's commands and its uptake procedure are lines an agent runs at the next upkeep, so they take `ranch` where they name the layout or its file.
    A line there that must say `cards` to tell the move is left, as in Task 31.
    Both specs keep `Status: done`.
    Each decisions log gets one dated entry: from 2026-12-02 the layout is `ranch` and the v2 spec is the ranch spec, at `docs/ranch/`, and their dated lines keep `cards`.
  - Acceptance:
    - The second grep over the four documents, read line by line: each line that names the layout says `ranch`, is dated, or names `cards` as the old name, with the count by kind in the build's report (spec success criterion 29).
    - No dated line changed but for a link's path, read from `git diff -U0` as in Task 31.
    - Both specs read `Status: done`, each has its one new entry, and the link check prints nothing (spec success criterion 30).
  - Verify: the second grep; `git diff --stat -- herdr-app/docs/card-sidebar herdr-app/docs/clone-upkeep`; the link check.
  - Dependencies: Task 31.
  - Files: `docs/card-sidebar/SPEC.md`, `docs/card-sidebar/plan.md`, `docs/clone-upkeep/SPEC.md`, `docs/clone-upkeep/plan.md`.
  - Built 2026-12-02, approved with the build: 7 lines of the card sidebar spec, 19 of the clone upkeep spec and 1 of its plan take `ranch`, the rest dated or not the layout; each decisions log has its entry, and both specs keep `Status: done`.

- [x] **Task 35: The scratch proof of case picks the move** (M)
  - Description: Show what spec assumption 15 leaves open with the scratch Herdr, before anything on this Mac moves to `Ranch`.
    The owner is told before each run: a second Herdr window opens for about a minute, comes up twice and may take the front, and nothing is typed or clicked in it.
    No `drive.sh` runs while it is up, as at Task 26.
    "The scratch Herdr" (Lines the spec leaves to this plan) is run with `WAY=1` first: fed to `/bin/bash` as a here-document with `WAY=1` set for that call, in one call with a limit of 600000 ms, and the word that ends the here-document quoted, as at Task 26.
    Its home has seen the welcome before its first start, as this Mac's has, and it shows a scratch `ranch`, a copy of `main` with one click saved, as `ranch` has clicks saved.
    It moves that layout to `Ranch` by one `layout.clone` of `ranch` as `Ranch`, and reads the window and Settings > Look after the move and again after a restart of that Herdr.
    A read is the status, `layouts/` and `layouts/.state/` as `ls` lists them, in the case each name is written, the layout `shared.json` has on record, whatever the app set aside, and a shot; the layout file judged and its file of clicks are kept beside it.
    A look is Settings opened on Look and shot, then closed, by its id when a close of the top overlay leaves it open, and the scratch Herdr held to keep running ten seconds more.
    Each shot is read at full size.
    The way works when the gate line reads as met and each shot of Settings shows the tile "Ranch" with its check, beside "Herdr", "Terminals" and "Herdr 98" and no other.
    The click decides nothing, as a lost one is set again by its command at Task 36: each judged read says where the click on the sidebar stands and what `layouts/.state/` lists.
    With `WAY=2` the click on `ranch-move` is set to 320 px before its clone, so 320 says the clone carried it and 300 that the file of clicks `ranch` left behind answered for `Ranch.json`.
    When it does not work, the block is run once more with `WAY=2`, in a fresh scratch Herdr: a clone of `ranch` as `ranch-move`, the delete of `ranch.json`, a clone of `ranch-move` as `Ranch` and the delete of `ranch-move.json`, each file deleted once the window shows the clone made from it.
    When neither works, the build stops for the owner, and nothing on this Mac moves.
    A `FAIL` line of the guards, the scratch environment, its core or its start, stops the build for the owner whatever the way, and a `LEFT` or a `CHANGED` line is read and handled as at Task 26 before anything else is done.
    One dated entry of the spec's decisions log says what each run showed: what the clone answered, what `layouts/` and `layouts/.state/` listed and in which case, the status and the record, where each click stood and so whether the clone carried it, the `cloned_from` the file named, the tile in each shot, how Settings closed, and the way picked.
    Spec assumption 15 points at the entry, the spec's "Ranch" section says what the proof found and which way this Mac takes, and this plan's open question 13 is struck through and answered.
    The reads stay in `$TMPDIR` until Checkpoint E's ship.
  - Acceptance:
    - The spec's decisions log has the entry, written before anything on this Mac moves, with what each way tried showed after the move and after the restart, and the way picked (spec success criterion 28, the case).
    - The way picked has its gate met and its two shots of Settings show the "Ranch" tile with its check beside the shipped three and no other, or the build is stopped for the owner with what was seen.
    - Each run prints no `LEFT` line, and no `CHANGED` line but one traced to the owner or a live agent: its folder under `/tmp` is gone, no process names it or runs as `herdr-app`, the live core has the id and the pid it had, and `herdr-app ls`, `hc ls`, the shown layout, both versions and the links of the install are as before (spec success criterion 28).
  - Verify: the lines each run prints and the status it ends with; each shot read at full size, Settings' among them; `herdr-app status` on `ranch` with no errors; `git status --short` names no file that was not there after Task 32.
  - Dependencies: Task 32, as the plan runs Phase E in order; the proof leans on nothing of this Mac's files.
  - Files: `docs/ranch/SPEC.md`, `docs/ranch/plan.md`; scratch only besides: one folder under `/tmp` for each run, gone with it, and the reads in `$TMPDIR`, kept until Checkpoint E's ship.
  - Built 2026-12-03, approved with the build: with `WAY=1` the one clone was refused, `File exists`, and the run ended with 1; with `WAY=2` the clone through `ranch-move` gave the tile "Ranch" with its check, after the move and after a restart, and carried the click, and the run ended with 0; neither printed a `FAIL`, `LEFT` or `CHANGED` line, and this Mac takes the second way (spec decisions log).

- [x] **Task 36: This Mac moves to `Ranch` by the way the proof picked** (S)
  - Description: First keep what the move is held to: `herdr-app status`, `ls herdr-app/layouts herdr-app/layouts/.state`, the three clicks as `jq -c .nodes herdr-app/layouts/.state/ranch.json` prints them, and a shot of the window, `${TMPDIR:?}/herdr-capital-before.png`.
    The bytes are those `layouts/cards.json` had: `git show HEAD:herdr-app/layouts/cards.json` is written to a scratch file in `$TMPDIR`, and its `cksum` and that of `layouts/ranch.json` are to read `2213421775 4327`.
    Then the spec's lines for the way Task 35 picked, and none of the other's.
    By the first: one `herdr-app do layout.clone '{"name":"ranch","as":"Ranch"}'`.
    By the second: the clone as `ranch-move`, `rm herdr-app/layouts/ranch.json` once `herdr-app status` lists `ranch-move`, the clone of `ranch-move` as `Ranch`, and `rm herdr-app/layouts/ranch-move.json` once it lists `Ranch`.
    Before each `rm`, `ls herdr-app/layouts` is read with the status, and a clone whose answer, listing or status departs from what Task 35 saw of that way stops the move for the owner, with nothing more deleted, as an `rm` of `ranch.json` on this disk takes a `Ranch.json` with it.
    `ls herdr-app/layouts` is then to list `Ranch.json`, in that case, beside `main.json`, `terminals.json`, `win98.json` and `win98.svg`, and nothing else.
    If the move wrote other bytes, `cloned_from` among them, what differs is written down, `Ranch.json` is set to the bytes of the scratch file by one `cp`, whole, and its `cksum` is read again.
    Then the clicks are read from `layouts/.state/Ranch.json`: `panel` at 646, `panel-body` on `changes` and `usage` at 78.
    A click lost on the way is set again by its command, `layout.resize` for `panel` and `usage` and `layout.select` for `panel-body`, and recorded.
    Settings is opened on Look, shot as `${TMPDIR:?}/herdr-settings.png`, read at full size, and closed as Task 35 found it closes.
    A second shot of the window, `${TMPDIR:?}/herdr-capital-after.png`, is read at full size beside the first.
    `layouts/.state/` is listed again, and what the app left there of `ranch` and `ranch-move` goes in the spec's decisions log; no file there is touched by hand.
    The line for the untracked files (Lines the spec leaves to this plan) is run, and is to name nothing outside `layouts/.state/`.
    A file there that still names `ranch`, as the one the app keeps of `ranch-move` may by the `cloned_from` it holds, is written down and left to the app, as at Task 28.
    The unit test loop is run once, and is to pass as before the move: this disk finds a file by either case, so no test reads red here, and Task 37 starts from the third grep.
    One dated entry of the spec's decisions log says which way was taken, what each step wrote, whether the bytes or a click were set again, and what the app left under `layouts/.state/`.
    This plan's open question 14 is then struck through and answered, by that entry and Task 35's.
  - Acceptance:
    - `ls herdr-app/layouts` lists `Ranch.json`, in that case, and no `ranch.json` or `ranch-move.json`; `cksum herdr-app/layouts/Ranch.json` reads `2213421775 4327`, and `jq -c .cloned_from herdr-app/layouts/Ranch.json` reads main 0.1.18 (spec success criterion 26, the bytes).
    - `layouts/.state/Ranch.json` holds the three clicks, `herdr-app status` lists `Ranch` and no error, no `*.error` file exists, and the two shots of the window show the same window (spec success criterion 27).
    - The shot of Settings shows the "Ranch" tile with its check, beside the shipped three and no other (spec success criterion 38).
  - Verify: `ls`; `cksum`; `jq -c .nodes herdr-app/layouts/.state/Ranch.json`; `herdr-app status`; `find herdr-app -name '*.error'`; the line for the untracked files; the unit test loop; `git status --short --untracked-files=all herdr-app/layouts`; the three shots.
  - Dependencies: Task 35, a way picked.
  - Files: `layouts/Ranch.json`, made by the app, and `layouts/ranch.json`, deleted, with `layouts/ranch-move.json` made and deleted by the second way; `docs/ranch/SPEC.md`, `docs/ranch/plan.md`; read and never written: `layouts/.state/`.
  - Built 2026-12-03, approved with the build: no step departed from what the proof saw, the clone wrote `cloned_from` `ranch-move`, so `Ranch.json` was set to the bytes of `cards.json`, and the three clicks held; Settings names the tile "Ranch", and the files of clicks the app left of `ranch` and `ranch-move` are written down and left to it (spec decisions log).

- [x] **Task 37: The sweep outside the documents, for the capital** (M)
  - Description: Every tracked line outside `herdr-app/docs` that names the layout takes `Ranch`: ten lines in six files, as the third grep found them at the plan step's stop on 2026-12-03.
    `upstream/drift.js` takes the clone of `main` from `layouts/Ranch.json`, and the fixture's key of `upstream/drift.test.js` takes `layouts/Ranch.json`.
    No test goes red between the two: the made-up tree of `drift.test.js` is built in `$TMPDIR`, on this disk, which finds the fixture's `ranch.json` by the name `Ranch.json`.
    The two tests of the layout and their message say `the Ranch layout`.
    The stubbed `herdr-app status` of `e2e/drive.test.js` and of `mods/spaces-cards/model.test.js` says `layout: "Ranch"`.
    `.gitignore` lets `herdr-app/layouts/Ranch.json` in where it let `ranch.json` in.
    `README.md`'s `herdr-app/` line names the personal `Ranch` layout, and the line under it calls the spec it links the Ranch spec, its path still `herdr-app/docs/ranch/SPEC.md`.
    The two lines that name `docs/ranch/` alone, `.gitignore`'s comment on `e2e/` and `e2e/drive.sh`'s header, stay as they are.
    No file read, ignore rule or test on this Mac tells `ranch` from `Ranch` in a path (spec assumption 15), so each line the third grep finds outside the documents is read.
  - Acceptance:
    - The third grep outside the documents, `git grep -n -I -w ranch -- . ':!herdr-app/docs'`, finds three lines, each by the path `docs/ranch/` alone: `.gitignore`'s comment on `e2e/`, the README's link to the Ranch spec and `e2e/drive.sh`'s header; and the first grep prints nothing (spec success criterion 29, outside the documents).
    - The unit test loop passes in its five folders with `drift.js` and the fixture's key on `layouts/Ranch.json`, the three mods pass `herdr-app check`, and `shellcheck` has no finding on `drive.sh` (spec success criterion 31).
    - `git status --short --untracked-files=all herdr-app/layouts` lists `cards.json` as deleted, `Ranch.json` as new, in that case, and nothing else (spec success criterion 26).
  - Verify: the unit test loop; `herdr-app check` on the three mods; `shellcheck herdr-app/e2e/drive.sh`; the first and third greps; `git status --short --untracked-files=all herdr-app/layouts`; `git diff --stat`.
  - Dependencies: Task 36.
  - Files: `upstream/drift.js`, `upstream/drift.test.js`, `e2e/drive.test.js`, `mods/spaces-cards/model.test.js`, `../.gitignore`, `../README.md`.
  - Built 2026-12-03, approved with the build: ten lines in six files take `Ranch`, the third grep outside the documents finds the three lines of `docs/ranch/` alone, the first grep prints nothing, and the loop passes in its five folders, with the one skip in `upstream` that Herdr 0.1.19 brought after the move.

- [x] **Task 38: The documents' lines by the third grep, and the done specs' entries** (M)
  - Description: The worklist is the third grep of the spec's Commands over the six documents, taken fresh and kept before the first edit, with a copy of each document.
    64 lines of the Ranch spec, 134 of this plan, 15 of the card sidebar spec, 2 of its plan, 22 of the clone upkeep spec and 1 of its plan held the word at the plan step's stop on 2026-12-03, and Tasks 35 and 36 add to the first two.
    Each line is sorted by the spec's test (Changes to the card sidebar documents), and the first of the four kinds that fits a line settles it, as in Task 31.
    A line that does not name the layout is left: `docs/ranch/` and its links, and the names of scratch things, as `ranch-scratch`, `ranch-proof`, `ranch-stub-trial` and `ranch-case-trial`.
    A line that records what was seen or done on a date keeps `ranch` as written.
    A line that must say `ranch` to do its work or to tell the move is left too, acted on or not: it names `ranch` as the old name, which criterion 29 lets stand.
    Any other line an agent acts on from now on takes `Ranch`, and prose that is not dated calls the spec of the layout and its setup the Ranch spec.
    The lines of the third kind are these.
    In the spec's Commands: the rename's clone and `cmp`, the capital's two ways, and the third grep with its `-w ranch`.
    In this plan: the scratch Herdr's proof of case, which makes a scratch `ranch` and `ranch-move`, the line for the untracked files, and the tasks and boxes of Phase E that name `ranch` as what the capital moves from.
    In both: a sentence that says what the layout was called before the capital.
    A line the test does not settle is not guessed: it is listed for the owner at the build's stop.
    In this plan, the three capture lines take `Ranch` where they name the layout, and are tried once more in bash and in zsh on a made-up tree with `herdr-app` and `rm` stubbed, as at Task 31, with each name the stubs are called with held to `Ranch`.
    The two done specs each get one more entry in their decisions log, dated the day it is written: from the capital of 2026-12-02 the layout is `Ranch`, `layouts/Ranch.json`, so Settings names it "Ranch", the spec of the layout and its setup is the Ranch spec, still at `docs/ranch/`, and their dated lines keep `ranch`; both keep `Status: done`.
  - Acceptance:
    - The third grep over the six documents, read line by line: each line that names the layout says `Ranch`, is dated, or names `ranch` as the old name, with the count of the worklist by kind for each document in the build's report (spec success criterion 29).
    - No dated line changed: the diff of the six documents against the copies kept before the first edit removes no line of a status block, a decisions log or a record of a build, a test, a review or a ship, and no line of the third kind.
    - The capture lines stop where they stopped at Task 31 and take the right line, with `Ranch` where `ranch` was; both done specs read `Status: done` with their one new entry each, and the link check prints nothing (spec success criterion 30).
  - Verify: the third grep; the first and second greps; the diff against the kept copies; the capture lines' trial; the link check.
  - Dependencies: Task 37.
  - Files: `docs/ranch/SPEC.md`, `docs/ranch/plan.md`, `docs/card-sidebar/SPEC.md`, `docs/card-sidebar/plan.md`, `docs/clone-upkeep/SPEC.md`, `docs/clone-upkeep/plan.md`.
  - Built 2026-12-03, approved with the build: the spec 0 changed, 53 dated, 24 the old name, 14 not the layout; this plan 8 changed, Phase E's heading among them at the owner's word, 45 dated, 57 the old name, 26 not the layout; the card sidebar spec 7 changed, 2 dated, 6 not the layout, and its plan 2 not the layout; the clone upkeep spec 19 changed, 2 dated, 1 not the layout, and its plan 1 changed; at the owner's word the clone upkeep spec's link on the `usage` block calls the spec the Ranch spec; the capture lines pass 21 cases in bash and in zsh, and their old text fails them; each done spec has its entry and keeps `Status: done`, and the link check prints nothing.

### Checkpoint E: The rename

Its test ran on 2026-12-02 before the capital (status lines); its boxes are unticked at the capital's plan step, and the test runs again after Task 38.

- [x] Test, review, ship as above.
  The review reads the documents' diff for a dated line that changed by more than a link's path.
- [x] The three greps of the spec's Commands: the first prints nothing, the second is read line by line over all six documents, and the third over the whole repo (spec success criterion 29).
- [x] The link check prints nothing, `docs/ranch/` holds the spec and this plan, `docs/card-sidebar-v2/` is gone, and the two done specs read `Status: done` (spec success criterion 30).
- [x] This Mac on `Ranch` with the three clicks, seen again here: `ls herdr-app/layouts` lists `Ranch.json`, in that case, beside the shipped three and no other layout, `jq -c .nodes herdr-app/layouts/.state/Ranch.json`, `herdr-app status`, and a shot read at full size (spec success criterion 27).
- [x] Settings > Look opened, shot, read at full size and closed: the "Ranch" tile with its check, beside the shipped three and no other, and `herdr-app status` lists `Ranch` (spec success criterion 38).
- [x] One readout capture staged, settled and removed with the swept lines: `Ranch` is the shown layout after it, by that name in the status, and `layouts/` and `layouts/.state/` name no capture.
- [x] Spec success criteria 26 to 31 and 38 checked off with evidence.
  The commit's half of 26 is read on what is staged, before the commit, as the commit carries this tick: `git diff --cached -M --stat` shows `layouts/{cards.json => Ranch.json}` with no line changed.
  The ship's stop reads it again on the commit, with `git show --stat -M`.
  Run 2026-12-03 at the ship, each shown (spec decisions log).
  26: `cmp` with `git show HEAD:herdr-app/layouts/cards.json` prints nothing, `cloned_from` reads main 0.1.18, the staged stat shows the rename with no line changed, and `layouts/cards.json` is in neither the tree nor `herdr-app/`.
  27 and 38: `herdr-app status` lists `Ranch` and no error, `layouts/.state/Ranch.json` holds the three clicks, and the test step's shots of the window and of Settings > Look stand.
  28: the decisions log holds Task 26's and Task 35's entries, and `herdr-app ls` and `hc ls` show the live spaces and terminals alone.
  29 and 30: the first grep and the link check print nothing, the second and third greps were read at the test step and again by the ship's code reviewer, `docs/ranch/` holds the spec and this plan, `docs/card-sidebar-v2/` is gone, and the two done specs read `Status: done`.
  31: `mods/spaces-cards/` keeps its name, the unit loop passes in its five folders with the one skip in `upstream`, the three mods pass `herdr-app check`, `shellcheck` has no finding, and no `*.error` file exists.
- [x] Before the commit, the test and the review having read them, the scratch proofs' reads, the tasks' shots, keeps and worklists, and the trials' folders, `ranch-stub-trial`, `ranch-case-trial` and `ranch-capture-trial` among them, are removed from `$TMPDIR`, each looked at first.
  `/tmp` holds no `ranch-scratch` folder, no process runs as `herdr-app`, and `herdr-app ls`, `hc ls` and `git status` are clean of leftovers.
- [x] Commit: `refactor(herdr-app): rename the cards layout to Ranch`.
  It carries the two moved documents, the four done documents, `layouts/Ranch.json` with the removal of `layouts/cards.json`, `upstream/drift.js`, `upstream/drift.test.js`, `e2e/drive.sh`, `e2e/drive.test.js`, `mods/spaces-cards/model.test.js`, `.gitignore` and `README.md`, each staged by name, `Ranch.json` in that case.
  `.audit/` is not this work's and stays out of it.

### Phase F: WSL

Runs after Checkpoint E's ship.
The owner's edit of `settings.json` is `7226eb4` already, so this phase starts from a `settings.json` with no open change.

- [x] **Task 33: The `wsl` key, and this Mac unchanged by it** (S)
  - Description: Before the edit, run the spec's lines: keep `herdr-app status`, look for `*.error` files, and take a shot.
    The spec's line names one file for the shot, so each shot here gets its own, `${TMPDIR:?}/herdr-wsl-before.png` and `${TMPDIR:?}/herdr-wsl-after.png`, and the second does not take the first's place.
    What `hc machine ls` lists is kept too.
    Then add `"wsl": "Ubuntu"` as the file's last key, where the app's own writer put `font`: `jq '. + {wsl: "Ubuntu"}'` into a scratch file, read back, and copied over `herdr-app/settings.json` once, whole.
    After the edit, read `herdr-app status` again, look for `settings.error`, and take a second shot, read at full size beside the first.
    Then the zoom keys' writer once: `herdr-app do app.zoom_in`, with `jq .zoom herdr-app/settings.json` read to see that the writer wrote, and `herdr-app do app.zoom_reset`.
    `jq -r .wsl herdr-app/settings.json` is then to print `Ubuntu`, and `git diff herdr-app/settings.json` to hold the key alone: its line, and the comma the line before it gains.
    If the writer changed anything else of the file, its order or a number among that, the build stops for the owner, as that is a change of `settings.json` the grill did not settle.
    Nothing is taken from `emoss08/herdr-wsl`, no machine is added with `hc machine add --via`, and `wezterm/wezterm.lua` is not opened.
  - Acceptance:
    - `herdr-app status` lists no error and the same layout, zoom and font sizes before and after, no `settings.error` exists, and the two shots show the same window (spec success criterion 33).
    - After a zoom in and a zoom reset, `jq -r .wsl herdr-app/settings.json` prints `Ubuntu`, and `git diff herdr-app/settings.json` adds the `wsl` key and changes nothing else (spec success criteria 32 and 33).
    - `git status --short` names no file under `wezterm/`, and `hc machine ls` lists what it listed before the edit (spec success criterion 36).
  - Verify: the spec's lines for the `wsl` key; `git diff herdr-app/settings.json`; `git status --short`; `hc machine ls`; the two shots.
  - Dependencies: Checkpoint E.
  - Files: `settings.json`.
  - Built 2026-12-03, approved with the build: the status read the same bytes before and after the edit, no `*.error` file was there, the two shots showed the same window, and `hc machine ls` listed no machine both times; after the zoom round trip `jq -r .wsl` printed `Ubuntu`, but Herdr 0.1.20's zoom writer had written the file again in its own order, so the build stopped for the owner; a round trip on the committed file with no key gave the same file less the `wsl` line, so at the owner's word the key is committed alone and the rewrite left, and `settings.json` holds the scratch file's bytes (spec decisions log).

- [x] **Task 34: The README's Windows note** (XS)
  - Description: `README.md` gains the Windows note under its `herdr-app/` line, with the four points of the spec's "Windows" section.
    Clone this repo at `%USERPROFILE%\.config`.
    The `wsl` key of `settings.json` opens Herdr's new terminals in WSL's Ubuntu, from herdr-app v0.1.19, the first release that reads it.
    Install the IoskeleyMonoTerm Nerd Font, the `font` of `settings.json`.
    `~/.claude/statusline.sh`, which this repo does not hold, must exist inside WSL for the usage readout.
    The note is read beside the README's own line on Windows and WSL2, and says nothing that line contradicts.
  - Acceptance:
    - The note has the four points, and `git diff README.md` shows nothing else changed (spec success criterion 34).
    - The link check prints nothing.
  - Verify: `git diff README.md`; the link check.
  - Dependencies: Task 33.
  - Files: `../README.md`.
  - Built 2026-12-03, approved with the build: the note's four points sit under the `herdr-app/` line as a sub-bullet "On Windows:", the second naming herdr-app v0.1.19 at the owner's word, `git diff README.md` adds those five lines alone, and the link check prints nothing over 33 relative links in 9 tracked Markdown files.

### Checkpoint F: WSL

- [x] Test, review, ship as above.
- [x] The owner's edit of `settings.json` is a commit of its own: `git show --stat 7226eb4` names `herdr-app/settings.json` alone.
  The next commit that changes the file is this checkpoint's: before it, `git log --oneline 7226eb4..HEAD -- herdr-app/settings.json` lists nothing, and what is staged of the file, read with `git diff --cached -- herdr-app/settings.json`, is the `wsl` key alone (spec success criterion 32).
  Both are read before the commit, as the commit carries this tick, and the ship's stop reads them again on the commit: that log then lists it alone.
- [x] Spec success criteria 32 to 34, 36 and 37 checked off with evidence.
  Criterion 37 is read as the plan step recorded it: the owner's edit made and pushed first, then the rename, then the `wsl` key with the README's note.
  Before the commit, `git log origin/main..main --oneline` lists Checkpoint E's commit and nothing else, unless the owner pushed, and the ship's stop reads it again with this checkpoint's commit added.
  Run 2026-12-04 and 2026-12-05 at the ship, each shown (spec decisions log).
  32: `git show --stat 7226eb4` names `herdr-app/settings.json` alone, `git log --oneline 7226eb4..HEAD -- herdr-app/settings.json` lists nothing, and what is staged of the file is the `wsl` line and the comma before it, `2` and `1` by `--numstat`.
  33: Task 33's reads stand, the status, the two shots and the zoom round trip with `wsl` read as `Ubuntu` after each; at the ship `herdr-app status` lists `Ranch`, zoom 1, font sizes 14 and 13 and no error, and no `*.error` file is there.
  34: `README.md` holds the Windows note's four points under its `herdr-app/` line, as the spec's Windows section has them, and the link check prints nothing.
  36: `git diff 7226eb4~1 -- wezterm/` and the `herdr-wsl` grep print nothing, and `hc machine ls` lists no machine, as before the phase.
  37: `7226eb4` is on `origin/main`, and `git log origin/main..main --oneline` lists Checkpoint E's commit alone.
- [x] `git diff 7226eb4~1 -- wezterm/` prints nothing, `git grep -n -i herdr-wsl -- . ':!herdr-app/docs'` prints nothing, and `hc machine ls` lists what it listed before the phase (spec success criterion 36).
- [x] Spec status set to done again, with its Windows proof open; this plan checked but for the Windows proof's box.
- [x] With the owner's word, each looked at first: `.audit/rename-and-wsl.todo.md` is removed, as it says of itself, and so are the two folders an earlier session left in `$TMPDIR`, `herdrwsl-work.R9DrqniXea` and `herdrwsl-clone.qtXsr7GCkM`.
  Removed 2026-12-05 at the owner's word, with `herdr-src.R18tVK` and Task 33's `herdr-wsl-*` scratch (spec decisions log).
- [x] Commit: `feat(herdr-app): add the wsl key for Windows`.
  It carries `settings.json`, `README.md`, the spec and this plan, each staged by name.
- [x] **The Windows proof** (owner, on Windows): with the repo at `%USERPROFILE%\.config` and herdr-app v0.1.19 or later, the first release that reads the `wsl` key, a new Herdr terminal opens in WSL's Ubuntu (spec success criterion 35).
  This box stays open until then, and nothing in this plan waits on it.
  The space menu's check of `herdr-app status` is looked at there too, and is fixed only if the proof shows it broken.
  Before it `wsl -l -q` lists `Ubuntu`, a line with that name alone: Herdr runs `wsl -d Ubuntu`, and a Store install can name the distro `Ubuntu-24.04`.
  `git status` is read after it, as Herdr's setup screen can write `settings.json` there (spec, Windows).
  So is `git diff -- herdr-app/settings.json`, which prints nothing.
  From 2026-12-29 `bootstrap-wsl.sh` puts the layout there with no clone on that side, and writes the name of the distribution it runs in, so what is left is the look: after it, a new Herdr terminal opens in Ubuntu (spec decisions log).
  Run 2026-12-30: "Okay only missing 2 things: no usage thing in the bottom left like I have here and clicking files and ide and changes is almost instant on the mac but extremely slow via the windows wsl like secounds slow".
  Files, IDE and Changes open there, which they do only where Herdr's terminals run in Ubuntu, and nothing else is missed, so neither the space menu's check nor the settings are named as broken (spec decisions log).

### Checkpoint F's ship findings

- [x] **Task 39: Two findings of Checkpoint F's ship** (XS)
  - Description: Close two findings of Checkpoint F's ship, as recommended there (spec decisions log, 2026-12-04 and 2026-12-05).
    The Windows proof checks the distro's name: Herdr runs `wsl -d Ubuntu`, a Store install can name the distro `Ubuntu-24.04`, and then the setup screen's "Continue without WSL" takes the key out of the file.
    So before the proof `wsl -l -q` lists `Ubuntu`, and after it `git diff -- herdr-app/settings.json` prints nothing; the proof's box in Checkpoint F and the spec's Behavior, Windows, say so, and the `git status` line stays.
    The spec's Commands block gives its two zoom lines a comment: Herdr 0.1.20's writer writes `settings.json` again in its own order, with or without the `wsl` key, so the file's diff is read after them and the file put back.
  - Acceptance:
    - The Windows proof's box and Behavior, Windows, read `wsl -l -q` before the proof, listing `Ubuntu` as a line with that name alone, and `git diff -- herdr-app/settings.json` after it, printing nothing.
    - The Commands block's zoom lines carry the comment, and no comment in a block holds a `'`.
    - No dated line changes, and the README's four points are as they are.
    - No zoom key is pressed, and `settings.json` is unchanged.
  - Verify: `git diff`; the link check and the first grep print nothing; `git diff -- herdr-app/settings.json` prints nothing.
  - Dependencies: Checkpoint F.
  - Files: `docs/ranch/SPEC.md`, `docs/ranch/plan.md`.
  - Built 2026-12-07, approved with the build: the proof's box and Behavior's Windows section read `wsl -l -q` before the proof, a line with the name `Ubuntu` alone, and `git diff -- herdr-app/settings.json` after it, with the `git status` line as it was; the two zoom lines have two comment lines above them; `git diff` adds lines alone, and the link check and the first grep print nothing.
- [x] Test, review, ship as above.
  Shipped 2026-12-07: the test and review steps of 2026-12-07, and the ship's three reviews, with nothing critical, high or required (spec decisions log).
- [x] Commit: `docs(herdr-app): check the distro name at the Windows proof, and warn at the zoom lines`.
  The spec and this plan, each staged by name.

### Phase G: `nvim-config`

Runs after Task 39's ship, from the 2026-12-07 amendment (Where Phases G, H and I sit).
The spec's amendment and `nvim/` are not committed yet, and Checkpoint G's commit is their first.

- [x] **Task 40: The nine things of assumption 22, shown** (L)
  - Description: Show each of the nine things the amendment stands on before anything is built on it, with scratch things alone.
    It is one task at the owner's word, and its nine things are its nine records.
    First its one tool, tests first: `drive.sh cmdclick X Y`, a click with Cmd held, as the eighth thing needs a Cmd-click and `drive.sh` has none (Open question 15).
    It presses Cmd, clicks and releases Cmd in one `cliclick` call, behind the looks `click` runs, and releases Cmd again when that call fails; `drive.test.js` holds the order of the three on its stub and the release after a failure, and `shellcheck` has no finding.
    Then the scratch: a capture staged and dressed (Lines the spec leaves to this plan), a folder for sockets made by `mktemp -d /tmp/ranch-nvim-proof.XXXXXX`, a throwaway mod, `nvim-probe`, its `mod.json` first with `"place": "none"` and no link rule, and a scratch layout, `nvim-proof`, made by `layout.clone` of `Ranch`.
    `cksum` of `layouts/Ranch.json`, `keys.json` and `shared.json`, and what `herdr-app ls`, `hc ls` and `ls herdr-app/layouts herdr-app/layouts/.state` list, are kept first.
    Every Neovim of things 1 to 8 is `nvim --clean -n --listen <socket>`, in the capture's tab, started through `env` with its data, state and cache folders set below the socket folder, so no config and no Neovim data of the owner's is touched.
    Each is ended by its socket before the capture is removed.
    1. Park and keep: a Neovim started by `terminal.open` with `place: "right"` gets one line by `--remote-expr`, unsaved; after `terminal.park`, `hc ls` still lists its terminal, the socket answers with that line and `&modified` reads 1; `terminal.keep` with `place: "right"` gives it a pane at the right again, seen in a shot.
       The pane's width before the park and after the keep is written down (spec open question 11).
       Seen too, on scratch tabs: whether closing a tab, and closing a space, ends a parked Neovim of it, as the spec says a close ends that Neovim and a parked one has no pane.
       If a close leaves it running, the build stops for the owner, as the spec names no other way.
    2. A quit of the app, last of the nine and after the owner's go-ahead, as it restarts the app: with one Neovim parked and one shown, each with an unsaved line, and `Ranch` shown, `app.restart`.
       Written down for each: whether `hc ls` lists its terminal, whether its socket answers with its line, whether the shown one is in its pane, and whether the parked one takes a pane again by `terminal.keep`.
       This one has no way to fail: what is seen is what restart check 4 holds a hidden Neovim to.
    3. The title: the probe draws the title `panes()` gives for the Neovim's pane and the time it first saw each; a `titlestring` set by `--remote-expr`, with `title` on, is drawn within a second of the time the shell sent it, three times.
       If not, the other way of the spec stands: the mod asks Neovim for its view at each press and each change of focus.
    4. `exec`: the probe runs `exec("nvim", ["--server", <socket>, "--remote-expr", "1+1"])` ten times and draws each answer and its time; each answers `2` within 200 ms, and `exec("nvim", ["--version"])` names 0.12, the mise shim's.
       Seen beside it, as Phase H leans on it: `herdr-app do nvim-probe.ping`, sent from a shell, reaches the probe's `nextCommand()`, and the probe draws that it did (Open question 16).
    5. The right of the whole tab: with the capture's tab split right and then down, three panes, and the keyboard in the lower left one, a `terminal.open` and a `terminal.keep` with `place: "right"` are each shot.
       Seen: whether the new pane spans the tab's full height at its right, or sits at the right of the pane with the keyboard, which is the spec's other way.
    6. The label: `hc label <terminal> herdr.nvim=<tab id>` is read back by the probe in `terminals()`, and in `hc ls --json`.
       If not, the spec's other way stands: the mod keeps each tab's terminal in its `localStorage`.
    7. The layout without `panel`: the scratch layout's file is written once, whole, without the `panel` column, from a scratch file made with `jq`; no `layout.error` exists, `herdr-app status` lists no error, a shot shows `main` filling `work-body`, and what `layouts/.state/` holds for the scratch layout is read before and after, never written.
    8. The link handler: the probe gains a `link.js` and one link rule for files while the scratch layout is shown, and the layout's root names it in `link_handlers`.
       Which layout files Herdr writes at that moment is read by `cksum`, `layouts/Ranch.json` among them; one written is put back from git, whole, and said.
       A `path:line:column` of the capture's `staged.txt`, printed in the capture's terminal, is clicked with `drive.sh cmdclick`: the probe draws the `path`, `line`, `column` and the source's `tab` its handler got.
       Then the handler answers `"pass"` and the same click is sent again: where it goes is written down, the app it opened is closed if the click started it, and the front app is put back.
       The rule's pattern is tried as the spec has it, one that leaves out pictures, PDFs, archives and media by their endings: link rules are Rust regex, which has no look-ahead, so whether `herdr-app check` takes such a pattern, and whether a click on a picture then passes the mod by, is seen here (Open question 25).
    9. Snacks: read in the docs and the installed source of the Snacks release `lazy-lock.json` pins, not from memory, and tried on a scratch Neovim with the plugins restored: the call behind LazyVim's key for the explorer at the working directory and the one behind `<leader>gs`, how a line of Lua tells that the explorer or the git status picker is open, and how it puts the keyboard in one that is.
       Tried too: whether both views open in a Neovim with no screen, which decides how `nvim/tests/herdr.test.lua` is run.
       The four proposed lines of "A scratch Neovim" are then settled and written as run.
    Each of the nine gets its own dated entry in the spec's decisions log, saying what was run and what was seen, and assumption 22 gets a line pointing at them.
    One that does not hold, and has no other way named in the spec, stops the build there for the owner's answer, and no later task starts.
    Afterwards `Ranch` is shown, and the probe, the scratch layout's file, the capture, every Neovim and the socket folder are gone; what stays under `layouts/.state/` is said (Open question 21).
  - Acceptance:
    - The spec's decisions log has nine dated entries, one for each thing, and assumption 22 points at them (spec success criterion 39).
    - `drive.sh cmdclick` passes its tests, red first, `shellcheck` has no finding, and the unit test loop passes.
    - `cksum` of `layouts/Ranch.json`, `keys.json` and `shared.json` is the same before and after, and `nvim/` is as it was by `cksum` of each of its files.
    - `herdr-app ls`, `hc ls`, `ls herdr-app/mods herdr-app/layouts`, `ls /tmp` and `pgrep -fl 'nvim.*--listen'` show nothing of the proofs, `Ranch` is the shown layout, and no `*.error` file exists.
    - A thing that does not hold is reported with what was seen, and nothing after this task is started.
  - Verify: a shot of each state, read at full size; the unit test loop and `shellcheck herdr-app/e2e/drive.sh`; the `cksum` lists before and after; `herdr-app status`; "Remove a capture" and "Remove a scratch Neovim".
  - Dependencies: Task 39's ship; the owner's go-ahead before the restart of thing 2.
  - Files: `e2e/drive.sh`, `e2e/drive.test.js`, `docs/ranch/SPEC.md`, `docs/ranch/plan.md`; scratch only besides: `mods/nvim-probe/`, `layouts/nvim-proof.json`, a capture, a scratch Neovim, `/tmp/ranch-nvim-proof.*`.

- [x] **Task 41: `nvim/` as the owner has it, shown to install as pinned** (S)
  - Description: Show that the config installs as `lazy-lock.json` pins it on a fresh data folder, and change no file of it.
    First the base: `nvim/` as the owner has it is copied, `cp -Rp`, to a folder made by `mktemp -d` in `$TMPDIR`, which stays until Checkpoint G and is what every `diff` of the phase is held against, as git holds no version of the folder yet.
    `git status --short nvim` lists the folder as untracked.
    `git check-ignore -v nvim/lua/herdr/init.lua` names the repo's `.gitignore`, line 63, `herdr/`: the rule for the retired folder at the repo's top has no `/` before it, so it hides every folder of that name, the module's among them (seen at the plan step).
    The rule becomes `/herdr/`, as Open question 23 is answered, and then `git check-ignore -v` on `nvim/init.lua`, `nvim/lazy-lock.json`, `nvim/lua/herdr/init.lua` and `nvim/tests/herdr.test.lua` prints nothing, so neither the repo's `.gitignore` nor the starter's own hides a file of this work, and `git status --short` still lists nothing of the retired folder.
    On a scratch Neovim: the plugins restored, each at its pinned commit, the health check of lazy and of LazyVim with no error, and the `grep` for AI helpers printing nothing.
    A finding of the health check that is not an error is written down and left.
    What LazyVim has mason install by itself on that scratch data is its own, and nothing is installed outside the scratch folder.
  - Acceptance:
    - The line "Each plugin is at the commit lazy-lock.json pins" prints nothing, and the scratch data holds as many plugins as the file pins (spec success criterion 40, in part).
    - The health check's text names no error, and the `grep` of the spec's Commands prints nothing.
    - `diff -r` of the base and `nvim/` prints nothing, and `git status --short` lists `.gitignore` and nothing new.
    - `git check-ignore -v` prints nothing for the four paths, and `git status --short --ignored` lists the retired `herdr/` at the repo's top as ignored still, where that folder is: this Mac has none, and the rule is held by `git check-ignore -v herdr/config.toml` (spec decisions log, Task 41).
  - Verify: the lines of "A scratch Neovim"; `git check-ignore -v`; `diff -r`.
  - Dependencies: Task 40.
  - Files: `../.gitignore`; a scratch Neovim and the base in `$TMPDIR`.

- [x] **Task 42: The pure rules of the view** (S)
  - Description: `nvim/lua/herdr/view.lua`, tests first in `nvim/tests/view.test.lua`, run with no config and no plugin.
    The title's text: `Files · <name>`, `Changes · <name>` or `nvim · <name>`, by the view.
    The name: the current file's, or the working directory's last part when no file is current.
    The view from what is open: `changes` while the git status picker is open, `files` while the explorer is open and that picker is not, and none otherwise.
    The module names no plugin and reads nothing of Neovim but what it is given.
    The test file ends with a status other than 0 when a case fails, and prints each case's name.
  - Acceptance:
    - The tests fail before the module exists and pass after it, for each view and name and for each of the four mixes of what is open.
    - `grep -n -i 'snacks\|lazy' nvim/lua/herdr/view.lua` prints nothing.
    - The format check prints nothing.
  - Verify: `nvim --clean --headless -l nvim/tests/view.test.lua`, as Task 40 settled it; the format check.
  - Dependencies: Task 41.
  - Files: `../nvim/lua/herdr/view.lua`, `../nvim/tests/view.test.lua`.

- [x] **Task 43: The Files view, and the title** (M)
  - Description: `nvim/lua/herdr/init.lua` with `go("files", dir)`, tests first in `nvim/tests/herdr.test.lua`, on the tracked config and a scratch Neovim, in a scratch repo the test makes and removes.
    `go` moves the working directory to `dir` when it differs, then opens the explorer by the call behind LazyVim's own key, as Task 40 read it, with the keyboard in it and the current buffer's file shown in the tree.
    The module turns `title` on and sets `titlestring` from `view.lua` whenever the view, the current file or the working directory changes, also when the owner opens or closes a view by hand.
    `lua/config/autocmds.lua` gains its one line, which starts the module; nothing else of the config changes, and the module holds no key.
    `go` answers with the view Neovim then shows.
  - Acceptance:
    - `go` to Files puts the keyboard in the explorer at the scratch repo's top, and the title reads `Files · <name>`; closed by hand, the title reads `nvim · <name>` (spec success criterion 41, in part).
    - `go` with another folder moves the working directory there and keeps the open buffers.
    - `diff` of the base's `lua/config/autocmds.lua` and the config's shows one line added, and `diff -r` of the base and `nvim/` names beside it the files of this work alone.
  - Verify: the two test lines; the format check; the two files of the config held to their copies.
  - Dependencies: Task 42.
  - Files: `../nvim/lua/herdr/init.lua`, `../nvim/tests/herdr.test.lua`, `../nvim/lua/config/autocmds.lua`.

- [x] **Task 44: The Changes view** (S)
  - Description: `go("changes", dir)`, tests first: the git status picker, by the call behind `<leader>gs`, opened fresh at each call, so one that is open is closed first.
    In the scratch repo, with one staged and one unstaged change, both files are listed.
    In a folder outside a repo it gives the notice "Not a git repository", opens nothing, and answers with no view.
    The title follows: `Changes · <name>` while the picker is open, and the view under it once it closes.
  - Acceptance:
    - `go` to Changes lists the staged and the unstaged file, and the title reads `Changes · <name>` (spec success criterion 41, in part).
    - A second `go` to Changes after a third file changed lists three.
    - Outside a repo the notice is given, the title does not read `Changes`, and `go` answers with no view.
  - Verify: the two test lines; the format check.
  - Dependencies: Task 43.
  - Files: `../nvim/lua/herdr/init.lua`, `../nvim/tests/herdr.test.lua`.

- [x] **Task 45: A file opened at its line** (S)
  - Description: `open(path, line, col, dir)`, tests first: the file at that line and column, in a window that holds a file, never the explorer's or the picker's.
    Tried from each view: with the explorer open, with the picker open, and with neither.
    A line or a column that is missing opens the file at its top.
    One case goes the whole way a mod will: a scratch Neovim with `--listen`, its socket under `/tmp`, asked through `nvim --server <socket> --remote-expr` for a file in a folder whose name holds a `'`, a space and a letter beyond ASCII, the path as one Vim string with the `'` doubled.
  - Acceptance:
    - From each of the three, the file is the current buffer of a file's window at its line and column, and the title follows (spec success criterion 41, complete with Tasks 43 and 44).
    - The path with a `'`, a space and a letter beyond ASCII arrives whole through `--remote-expr`.
    - No Neovim and no socket of the test is left: `pgrep -fl 'nvim.*--listen'` and `ls /tmp` show none of it.
  - Verify: the two test lines; the format check; the two files of the config held to their copies.
  - Dependencies: Task 44.
  - Files: `../nvim/lua/herdr/init.lua`, `../nvim/tests/herdr.test.lua`.

- [x] **Task 46: The config's documents** (XS)
  - Description: `nvim/README.md` keeps the starter's lines and gains a part on the `herdr` module and the two views: what `go` and `open` do, what the title says, and how the tests are run.
    The two keys join that part at Task 54, when they exist.
    The repo's `README.md` gets its `nvim/` line back.
  - Acceptance:
    - `diff` of the base's `README.md` and the config's shows lines added alone, and the repo's `README.md` gains its one line.
    - The link check prints nothing.
  - Verify: the link check; the first grep.
  - Dependencies: Task 45.
  - Files: `../nvim/README.md`, `../README.md`.

### Checkpoint G: `nvim-config`

- [x] Test, review, ship as above, with the lines of "A scratch Neovim" on a scratch Neovim staged for the test step.
  Shipped 2026-12-07: the test and review steps of that day, and the ship's three reviews, with nothing critical and two things high or required, each fixed tests first before the commit (spec decisions log).
- [x] `nvim/` holds of this work the `herdr` module's two files, the two test files, the one line of `lua/config/autocmds.lua` and the part of `README.md` alone, beside the starter and the owner's extras: `diff -r` of Task 41's base and `nvim/` names those and nothing else, and the base is then removed.
  Run 2026-12-07 at the ship, on the files as committed: `diff -r` names `README.md`, lines 5 to 59 added alone, `lua/config/autocmds.lua`, its one line, `lua/herdr` and `tests`, each of two files, and nothing else; the base, `ranch-nvim-base.okBegq`, is removed from `$TMPDIR`.
- [x] The plugins install as pinned on fresh scratch data, the health check names no error, the `grep` for AI helpers prints nothing, both test files pass, and the format check prints nothing.
  Run 2026-12-07 at the ship on two fresh scratch Neovims, the second after the ship's two fixes: the three starts each end with 0, 41 of 41 plugins are at their pin, both `cmp` are silent, the health text, 34 lines, names no error and no warning, the two test files pass 13 and 41 cases, and the format check and the `grep` print nothing.
- [x] `lazy-lock.json` and `lazyvim.json` are as the owner's own `:Lazy` and `:LazyExtras` last wrote them: the same bytes as in Task 41's base, or a change of the owner's in between said.
  The same bytes, by `cmp` against the base before it was removed: `cksum` reads `3961215652 3917` and `2095781794 544`.
- [x] Spec success criteria 39 to 41 checked off with evidence.
  39: the nine entries of 2026-12-07 in the spec's decisions log, one for each thing of assumption 22.
  40: `nvim/` is tracked with this commit, 17 files, `lazy-lock.json` among them; it holds of this work the four files, the one line and the part of `README.md` alone, by the `diff -r` above; and the plugins, the health check and the `grep` are as the third box has them.
  41: the 41 cases of `nvim/tests/herdr.test.lua` hold both views, the folder moved, a file opened at its line from each view, the title after each, and the notice outside a repo.
- [x] Before the commit, each looked at first: every scratch Neovim is removed by its line, and nothing of Task 40 is left; `herdr-app ls`, `hc ls`, `ls herdr-app/mods herdr-app/layouts` and `git status` are clean of leftovers.
  Read 2026-12-07 at the ship: the two scratch Neovims of the step are removed by their line; no Neovim with `--listen`, nothing named `ranch-` in `/tmp` or `$TMPDIR` and no `~/.cache/herdr-ranch-nvim` is left; `herdr-app ls` and `hc ls` list the owner's four spaces and five terminals alone; `herdr-app/mods` and `herdr-app/layouts` hold no probe and no scratch layout; and `git status` names the six files and `nvim/`.
- [x] Commit: `feat(nvim): track the LazyVim config with its herdr module`.
  It carries `nvim/` whole, the starter's thirteen files with the owner's `lazyvim.json` and `lazy-lock.json` and this work's four files, `.gitignore`, `README.md`, `e2e/drive.sh`, `e2e/drive.test.js`, the spec and this plan, each staged by name.
  `git diff --cached --stat` is read before the commit, and names nothing else.

### Phase H: `nvim-pane`

Runs after Checkpoint G's ship.
Amended 2026-12-07 at Task 40 (spec decisions log, that day's entries).
`hc ls --json` prints no labels, so wherever a task below reads a label there, the line is `hc ls --json --label herdr.nvim=<tab id>`, or `hc get <terminal> --json` for one terminal.
A pane at the right is at the right of the pane that has the keyboard, in half of its width, as Herdr has no other.
A close does not end a hidden Neovim, so the mod sweeps, at the owner's answer: Task 48 gains the rule, which terminals carry `herdr.nvim=<tab id>` for a tab that is gone, tests first, and Task 51 the call, `terminal.kill` for each, whenever the spaces change and at each press, which is what its last acceptance line is then held to.
A Neovim is started by `terminal.open` with `argv`, which runs the program itself, and not by `tab.new`, which runs it inside a shell that stays.
A parked pane that was its tab's only one takes the tab with it, which the press table does not have: what a press does there is put to the owner before Task 50.
`Ranch` does not name `tabs-nvim` in this phase, so it is as it was at every step: `git diff -- herdr-app/layouts/Ranch.json` prints nothing throughout.
Amended 2026-12-07 at the approval of Checkpoint G's ship, at the owner's word: two of that ship's findings are carried here, each to the task that leans on it (spec decisions log).
Task 49 holds, by a case of `nvim/tests/herdr.test.lua`, what a caller of `--remote-expr` sees of a failure, as its press tells a failure from no view by it.
Task 50 keeps the title of a long name with a `%` whole, tests first in the `herdr` module, as its press reads the view from the title.
So the phase changes two files of `nvim/` too, and its checkpoint runs the lines of "A scratch Neovim" on them.

- [x] **Task 47: The clone, as the shipped tab bar** (M)
  - Description: Make `mods/tabs-nvim/` as the shipped `tabs` at 0.1.20, byte for byte, and have the upkeep know it as a third clone.
    `mod.json` first: `"place": "none"`, the shipped title, and `cloned_from` naming `tabs` at `0.1.20`, with `herdr-app status` read first to show the app is at that version.
    Then `main.js` by `cp`, not by `mod.clone` (Architecture decisions), so `diff herdr-app/mods/tabs/main.js herdr-app/mods/tabs-nvim/main.js` prints nothing.
    The snapshots under `upstream/mods/tabs/` are the shipped files, held by `cmp`.
    `drift.js` counts every file of a shipped mod folder but those the app writes, and the shipped `tabs` holds four pictures, `win-*.svg`, beside `main.js` and `mod.json`: with two snapshots the live test would name `tabs` as changed at every run.
    So the snapshots are all six, as Open question 24 is answered, and `.gitignore` lets the pictures of `upstream/mods/tabs/` through.
    `upstream/drift.js` takes `tabs` in `SHIPPED` and in `CLONE_OF`, tests first in `drift.test.js`: the cases that run for each mod run for `tabs` too.
    The test that holds every clone to one version is read first: the three name 0.1.18 and this one 0.1.20, so it is changed as Open question 18 is answered, and not before.
    `.gitignore` gains `!herdr-app/mods/tabs-nvim/` and `!herdr-app/upstream/mods/tabs/`.
    The upkeep's own lines, "Move the snapshots" and "Set cloned_from.version", take the third clone at Task 52.
  - Acceptance:
    - `herdr-app check herdr-app/mods/tabs-nvim` passes, and the `diff` against the shipped `main.js` prints nothing.
    - The unit test loop passes in `upstream`, the new cases red first, with the one skip as it stands and none for `tabs` (spec success criterion 53, in part).
    - `git status --short -uall` lists the clone's two files and the six snapshots, and `git check-ignore` shows the type files and `jsconfig.json` of the folder ignored.
    - `cksum` of `layouts/Ranch.json` is the same before and after, so the new folder docked nowhere, and no `*.error` file exists.
  - Verify: the unit test loop; `herdr-app check` for four mods; `diff`; `cmp`; `git status --short -uall`.
  - Dependencies: Checkpoint G.
  - Files: `mods/tabs-nvim/mod.json`, `mods/tabs-nvim/main.js`, `upstream/mods/tabs/` with its six files, `upstream/drift.js`, `upstream/drift.test.js`, `../.gitignore`.

- [x] **Task 48: The rules of a tab's Neovim, pure** (M)
  - Description: `mods/tabs-nvim/model.js`, tests first in `model.test.js`, importing nothing of `herdr` or `gpui-kit`.
    The socket's path for a tab id, under `~/.cache/herdr-ranch-nvim/`, and its length held under the 104 bytes a socket's path may have, for the longest tab id the app gives.
    The folder of a press: from the tab's terminal pane that last had the keyboard, Neovim's own left out, and none for a tab of a mod alone; the pane that last had the keyboard is kept by a pure step from one read of `panes()` to the next.
    Which terminal is a tab's Neovim, by its label, as Task 40 found labels to be read, and when it counts as lost.
    The view from a title, and none from a title of another program.
    The expression for `go` and for `open`: a path as one Vim string, each `'` doubled, and a path with a control character refused.
    The press decision, one row of the spec's table each: none yet, hidden, shown on another view or without the keyboard, shown on that view with the keyboard; a tab zoomed on another pane ends its zoom; a press while one is at work is dropped; and what a press says for a space on another machine and for a tab with no folder.
    The link decision and the rule of a button's light come with their tasks, 53 and 55.
    From this task on the unit test loop takes `mods/tabs-nvim` as its sixth folder.
  - Acceptance:
    - Each rule's tests fail before it exists and pass after it, each row of the press table and each case the spec's Testing strategy names for this part among them.
    - The expression `model.js` builds for a folder whose name holds a `'`, a space and a letter beyond ASCII, sent as it is to a scratch Neovim through `--remote-expr`, moves it there: `getcwd()` answers with the folder whole.
    - In a scratch copy, the press decision and the quoting each fail a test when one rule is changed, one at a time.
  - Verify: the unit test loop for six folders; the scratch Neovim's answer; the scratch copy's runs.
  - Dependencies: Task 47.
  - Files: `mods/tabs-nvim/model.js`, `mods/tabs-nvim/model.test.js`.

- [x] **Task 49: The first press starts a tab's Neovim** (M)
  - Description: `mods/tabs-nvim/nvim.js`, the `herdr` calls of a press, with its first row: none yet.
    It finds the tab's Neovim by its label and, finding none, takes the folder, makes `~/.cache/herdr-ranch-nvim/` readable by its owner alone, removes a socket no Neovim answers on, starts `nvim --listen <socket>` in that folder in a pane at the right, as Task 40 found the right to be, labels its terminal `herdr.nvim=<tab id>`, waits for the socket to answer, bounded, and calls `go`.
    What can go wrong is said in a toast and nothing else happens: the space is on another machine, `nvim` is not found, and the Neovim that answers has no `herdr` module, whose pane is shown as it is.
    `main.js` gains its imports and the loop that hears `files` and `changes` through `nextCommand()` and runs the press of that view; the loop starts nothing while `checking()` is true, and the two buttons are the shipped ones still.
    A press is sent from a shell, `herdr-app do tabs-nvim.files`, with a scratch layout shown, `nvim-pane-proof`: a copy of `Ranch` whose tab bar is drawn by `tabs-nvim`, and nothing else changed.
    The scratch layout is built in a scratch folder, copied in once, whole, and shown; afterwards `Ranch` is shown again and the layout's file removed.
    Every press is in a capture, staged and dressed, and each Neovim a press started is ended by its socket before its capture goes.
    First, carried from Checkpoint G's ship: what a caller of `--remote-expr` sees is held by a case of `nvim/tests/herdr.test.lua`, beside the one that asks the whole way, before `nvim.js` reads it.
    A call that fails ends with 2, nothing on its standard output, and the module's text on its standard error, `herdr: no view` for an unknown view and `herdr: no file` for what is no file; an answer of no view ends with 0 and nothing on its standard output.
    The case changes no line of the module unless it shows one wrong.
  - Acceptance:
    - The new case of `nvim/tests/herdr.test.lua` passes on a scratch Neovim, and fails in a scratch copy where `go` answers an unknown view with no error; `nvim.js` tells a failure from no view by the status, and its tests say so.
    - `herdr-app do tabs-nvim.files` in a tab with no Neovim starts one in a pane at the right with the keyboard in the explorer at the repo's top; `hc ls --json` lists one terminal with the tab's label, and the pane's header reads `Files`.
    - The socket's folder reads `drwx------`, and a socket file left by an ended Neovim is gone before the start.
    - With a `--clean` Neovim put on the tab's socket and label by hand, a press shows its pane as it is and gives the toast "This Neovim has no herdr module: see nvim/README.md."
    - `herdr-app check` passes for four mods and starts no Neovim, `diff` of the shipped `main.js` against the clone's shows the imports and the command loop and no other line, and the unit test loop passes.
  - Verify: `herdr-app do tabs-nvim.files`; shots read at full size; `hc ls --json`; `ls -ld ~/.cache/herdr-ranch-nvim`; `diff`; the lines of "A scratch Neovim".
  - Dependencies: Task 48.
  - Files: `mods/tabs-nvim/main.js`, `mods/tabs-nvim/nvim.js`, `mods/tabs-nvim/model.js`, `mods/tabs-nvim/model.test.js`, `../nvim/tests/herdr.test.lua`; scratch only besides: `layouts/nvim-pane-proof.json`, a capture.

- [x] **Task 50: Hide and show** (M)
  - Description: The other three rows of the press table, in `nvim.js`, each rule of `model.js` it leans on tests first.
    Hidden: `terminal.keep` gives the Neovim its pane at the right again, then `go`, then the keyboard.
    Shown on another view or without the keyboard: `go`, then the keyboard.
    Shown on that view with the keyboard: `terminal.park`, and the keyboard goes back to the pane that had it before.
    A tab zoomed on another pane has its zoom ended first.
    A press while one is at work is dropped.
    The view of a shown Neovim is read from its pane's title, or asked, as Task 40 settled it.
    First, carried from Checkpoint G's ship: the title of a long name with a `%` is kept whole.
    A `%` in a name has Neovim read the title as a status line and cut it from the left at `titlelen`, so in a pane 40 columns wide the word of the view was lost, and a press would read no view where one is shown.
    The `herdr` module's `setup` keeps the title whole, tests first: a case of `nvim/tests/herdr.test.lua` reads the title as a terminal 40 columns wide is given it, for a name with a `%` that is longer than the pane.
  - Acceptance:
    - The new case fails before the change and passes after it, the two test files pass on a scratch Neovim, and the format check prints nothing.
    - By the two commands, each row is seen: a second `files` from Neovim's pane hides it, with the keyboard back in the pane it came from and `hc ls` still listing the terminal; `changes` shows it again on the git status picker with both files listed; `files` from there shows the explorer and hides nothing.
    - A line typed into a buffer and not saved is there after a hide and a show, read by `--remote-expr`.
    - Two `files` sent with no wait between them, on a tab with no Neovim, start one: `hc ls --json` lists one terminal with the label.
    - A press in a tab zoomed on another pane ends the zoom and shows Neovim.
  - Verify: `herdr-app do tabs-nvim.files` and `tabs-nvim.changes`; shots; `hc ls --json`; the unit test loop; `herdr-app check`; the lines of "A scratch Neovim".
  - Dependencies: Task 49.
  - Files: `mods/tabs-nvim/nvim.js`, `mods/tabs-nvim/model.js`, `mods/tabs-nvim/model.test.js`, `../nvim/lua/herdr/init.lua`, `../nvim/tests/herdr.test.lua`.

- [x] **Task 51: Another folder, a lost Neovim, a second tab** (M)
  - Description: What is left of a tab's Neovim, each rule tests first.
    A press from a pane in another repo moves Neovim's working directory there, with its buffers kept, and Changes shows that repo: seen with a second scratch repo, dressed, in a second pane of the capture's tab.
    A labeled terminal that no longer runs Neovim, or whose socket does not answer, is lost: the next press closes its pane and starts a Neovim again.
    It is staged with a shell started by `hc run` under the tab's labels and `herdr.nvim=<tab id>`, as Herdr puts a shell where a lost terminal was.
    The mod closes no pane but one whose terminal carries the shown tab's label: a bystander pane in the same tab, and a Neovim started by hand in it with no label, are as they were after every press.
    A second tab of the capture gets a Neovim of its own, and the first tab's is as it was left.
    Closing a tab ends its Neovim, shown or hidden, as Task 40 saw a close do.
  - Acceptance:
    - After a press from the second repo's pane, `getcwd()` answers with that repo's top, the picker lists that repo's two files, and a buffer of the first repo is still listed.
    - A press on the staged lost terminal closes its pane and starts a Neovim that answers, and `hc ls --json` lists one terminal with the label.
    - The bystander pane and the hand-started Neovim are listed by `hc ls` after every press, and that Neovim was never asked: its `v:servername` is not the tab's socket.
    - Each of the two tabs has one terminal with its own label, and the first tab's unsaved line is still there.
    - After the second tab is closed with its Neovim hidden, `hc ls --json` lists no terminal with that tab's label and its socket answers no more.
  - Verify: the two commands; shots; `hc ls --json`; `--remote-expr` asks; the unit test loop; `herdr-app check`.
  - Dependencies: Task 50.
  - Files: `mods/tabs-nvim/nvim.js`, `mods/tabs-nvim/model.js`, `mods/tabs-nvim/model.test.js`.

- [x] **Task 52: The upkeep takes the third clone** (S)
  - Description: `docs/clone-upkeep/SPEC.md` keeps `Status: done` and names `tabs-nvim` as a third clone, of the shipped `tabs` at 0.1.20, with its snapshots and `main.js` going through `git merge-file` at an uptake.
    Its two lines that an uptake runs, "Move the snapshots" and "Set cloned_from.version", name five files and three clones today: each takes the third clone, tests first in `upstream/move.test.js`, which runs the lines as that document writes them.
    It gains the one line Open question 18 asks for, on the version the clones name.
    Its dated entry comes at Task 57, one entry that says the clone and the layout's three places, as the spec has it.
    The repo's `README.md` names `tabs-nvim` beside the other mods on its `herdr-app/` line.
  - Acceptance:
    - The upkeep spec names the third clone and its snapshots, with no dated line of it changed, and `README.md` names the mod.
    - `move.test.js` passes with the changed lines, its new cases red first, in bash and in zsh, and no comment of the document's Commands holds a `'`.
    - The link check and the first grep print nothing, and the second and third greps add no line that names the layout by an old name.
  - Verify: the unit test loop; `git diff`; the link check; the three greps.
  - Dependencies: Task 51.
  - Files: `docs/clone-upkeep/SPEC.md`, `upstream/move.test.js`, `../README.md`.

### Checkpoint H: `nvim-pane`

- [x] Test, review, ship as above.
  The unit test loop runs for six folders and the load check for four mods.
  Shipped 2026-12-08: the test and review steps of that day, and the ship's three reviews, with nothing critical, nothing high or required in the code or its security, and two things high in the tests, both of `nvim.js`, logged and put to the owner with no change to the code (spec decisions log).
- [x] The presses of Tasks 49 to 51 run again on the final code, by the mod's two commands, in a fresh capture, each with its shot read at full size.
  Run 2026-12-08 at the test step: each press of the three tasks and the two lone cases, by `herdr-app do`, with 16 shots read, whole at the reader's 0.7 or as a cut of the work area at 0.9 (spec decisions log).
- [x] The mutation checks of the press decision and of the quoting, in a scratch copy.
  Run 2026-12-08 at the test step: 19 of 19 of the quoting fail a case, and 21 of 21 of the press decision once `model.test.js` gained its 127th case, for the one that passed before it.
- [x] `diff` of the shipped `tabs/main.js` against `tabs-nvim/main.js` shows the imports and the command loop and no other line, `git diff -- herdr-app/layouts/Ranch.json` prints nothing, `grep -rn 'remote-send' herdr-app/mods/tabs-nvim` prints nothing, and nothing under `herdr-app/mods/` or `herdr-app/layouts/` is named `-edited`.
  Run 2026-12-08 at the test step: each as written, with `cksum` of `Ranch.json` at `2213421775 4327` before the runs and after them.
- [x] No spec success criterion is checked off whole here: 44 to 47 are held by the real buttons at Checkpoint I, and this checkpoint's reads of the press, of a hide that loses nothing and of one Neovim a tab are kept in the decisions log for it.
  Kept 2026-12-08 in the spec's entry of the test step.
- [x] Before the commit, each looked at first: the scratch layout, the captures and their Neovims are gone, `~/.cache/herdr-ranch-nvim/` holds no socket, and `herdr-app ls`, `hc ls`, `ls herdr-app/mods herdr-app/layouts` and `git status` are clean of leftovers.
  Read 2026-12-08 at the ship, after its three reviews and its scratch Neovim: no Neovim runs with `--listen`, `~/.cache/herdr-ranch-nvim/` is empty, and `$TMPDIR` holds no scratch Neovim and no capture; `herdr-app ls` and `hc ls` list the owner's three spaces and three terminals alone; `herdr-app/mods` and `herdr-app/layouts` hold no probe, no scratch layout and nothing named `-edited`; `herdr-app status` names `Ranch` and no error; and `git status` names the eleven changed files and the two new folders.
- [x] First, the usage fix's commit, of its own (owner's answer at the review step, 2026-12-08): `mods/usage/model.js`, `model.test.js` and `statusline.test.js`, `mods/agents-context/context.js` and `context.test.js`, and `mods/spaces-cards/context.js`, each staged by name.
  The spec and this plan hold that fix's lines and go whole with the commit below, so HEAD's documents never name code it does not hold.
  Shipped 2026-12-08, approved the same day: `bc29e93` with the six files, and `8d7802b` with `statusline.test.js` alone for the script's second change, at the owner's yes; no push (spec decisions log).
  `README.md` gained its line on the script's copy inside WSL at that ship, and goes with the commit below as it was to.
- [x] Commit: `feat(herdr-app): add tabs-nvim, a tab bar clone that keeps one Neovim a tab`.
  It carries `mods/tabs-nvim/mod.json`, `main.js`, `model.js`, `model.test.js` and `nvim.js`, `upstream/mods/tabs/` with its six files, `upstream/drift.js`, `upstream/drift.test.js`, `upstream/move.test.js`, `.gitignore`, `README.md`, `docs/clone-upkeep/SPEC.md`, `nvim/lua/herdr/init.lua` and `nvim/tests/herdr.test.lua` as Tasks 49 and 50 change them, the spec and this plan, each staged by name.
  `git diff --cached --stat` is read before the commit, and names those 21 files and no other; `nvim/lazy-lock.json` stays out, for a commit of its own.

### Phase I: `nvim-entry`

Runs after Checkpoint H's ship.
Until Task 56 every press is seen in a scratch layout, `nvim-entry-proof`: a copy of `Ranch` with its tab bar drawn by `tabs-nvim` and its `panel` out, built in a scratch folder, copied in once, whole, and removed with `Ranch` shown again when the task ends.

- [x] **Task 58: A hidden Neovim that does not answer gets its pane** (M)
  - Description: Carried from Checkpoint H's review, at the owner's word (spec decisions log, 2026-12-08).
    A press on a tab whose Neovim is hidden and does not answer in time says so and nothing else, so what holds that Neovim, a prompt it waits at, cannot be seen, and no press can show it.
    The press table gains the row, in the spec first and in `model.js` tests first: hidden and not answering, the press gives it its pane at the right again, by `terminal.keep`, and then says "Neovim did not answer."
    Nothing is closed and no view is asked for; a shown one that does not answer gets the toast alone, as built, and one that is lost is still looked at first.
    Carried from Checkpoint H's ship, at the owner's word, three things, the first before any other line of `nvim.js` is changed (spec decisions log, 2026-12-08, the ship's entry and the owner's answer).
    First, `nvim.js` gets a test of its own, written before this task's rule: its calls, their order, their guards and what they hand on, run in Node with no app, by a stand-in for `herdr` or by the herdr calls handed in to `tabNvim`, the way settled at the build and said at its stop.
    It holds at the least what the ship's 18 mutations changed: a press at work marked and ended, both looks at a tab that is left, `--remote-expr` and never `--remote-send`, a live socket never removed, a step that ends badly ending the press, the label set, and the folder of sockets its owner's alone.
    Second, the words the mod reads of a Neovim are asked of a real one, in `nvim/tests/herdr.test.lua`: `E247` for a socket that is missing and for one that is stale, `1` for `1`, `true` once the module is loaded, the answer of `getcwd()`, and `module 'herdr' not found` from a Neovim with no config.
    Third, a Neovim that still runs is never ended as lost: today a refusal counts a socket whose file is gone too, so a file removed by hand has the next press end a live Neovim with what it has not saved.
    What tells a running Neovim from the shell Herdr puts in a lost terminal's place is seen live first, `program.key` of the terminal as the reviewer read it, and the rule is written in the spec's press table before `model.js`, tests first: one that still runs and is refused is as one that does not answer, given its pane and the toast, with nothing closed.
    This takes the place of the owner's answer of the review step, that a refusal with the process alive counts as lost.
  - Acceptance:
    - The new case of `model.test.js` fails before the rule and passes after it, and in a scratch copy the rule changed, one way at a time, fails a case.
    - In a capture on a scratch layout, a hidden Neovim stopped by `SIGSTOP` gets its pane and the toast at a press, with `hc ls` still listing its terminal; continued, it answers, and a line typed before and not saved is still there.
    - A shown Neovim stopped the same way gets the toast alone, and its pane stays.
    - The test of `nvim.js` passes on the code as Checkpoint H left it, before the rule; in a scratch copy each of the ship's 18 mutations of `nvim.js` fails a case, or is said with its reason; and the unit test loop counts it in `mods/tabs-nvim`.
    - The new cases of `nvim/tests/herdr.test.lua` pass on a scratch Neovim, and each word `model.test.js` holds by hand is one a real Neovim was seen to give.
    - In the capture, with the socket's file of a running Neovim removed by hand, a press ends nothing: `hc ls` still lists its terminal, and a line typed before and not saved is still there; a terminal whose Neovim is gone is still started again.
    - The unit test loop passes for six folders, `herdr-app check` for four mods, and `diff` of the shipped `main.js` against the clone's is as Checkpoint H left it.
  - Verify: the unit test loop; `herdr-app check`; `herdr-app do tabs-nvim.files`; shots; `hc ls --json`; `--remote-expr` asks; the lines of "A scratch Neovim".
  - Dependencies: Checkpoint H.
  - Files: `docs/ranch/SPEC.md`, `mods/tabs-nvim/model.js`, `mods/tabs-nvim/model.test.js`, `mods/tabs-nvim/nvim.js`, a test file of `nvim.js` beside it, `nvim/tests/herdr.test.lua`; scratch only besides: a scratch layout, a capture, a scratch Neovim.

- [x] **Task 53: The two buttons** (M)
  - Description: The clone's `main.js` leads its two buttons to Neovim, each rule tests first in `model.js`.
    A click runs the press of that view.
    A button is lit while the shown tab's Neovim is shown on that view, by the title or the ask, as Task 40 settled it, and the light follows within a second, also when the view changes inside Neovim by hand or the pane is closed.
    A button is dim, with no hover, while the tab has no folder or its space is on another machine, and a press there gives its toast and no pane.
    The buttons follow the shared `workspace.panels` as the shipped ones do.
    The shipped bar's memory of each space's panel is left as shipped, `syncPanel` and its `localStorage`: it returns at once in a layout with no `panel`, so on `Ranch` it remembers and restores nothing, and the diff against the shipped file stays the press, the light and the imports.
    `main.js` keeps the shipped file's style line for line, and all else stays in the files beside it.
    Carried from Checkpoint H's review, at the owner's word: `mods/tabs-nvim/clone.test.js`, as the other two mod clones have one, written first, holds the clone to its snapshot, `main.js` with its own lines taken out being the snapshot's lines, and holds that no file the mod runs names the shipped `tabs` where it means itself.
  - Acceptance:
    - `diff` of the shipped `main.js` against the clone's shows the press and the light of the two buttons, the command loop of Task 49 among the press, the imports, and no other line (spec success criterion 43, in part).
    - In the scratch layout, in a capture: a click on Files starts Neovim and lights Files; a second click hides it and no button is lit; a click on Changes lights Changes and not Files; a view changed by hand moves the light within a second; and closing the pane puts both out.
    - A click on a button neither selects nor drags a tab or the window, and the tabs, the `+` and a drag of the bar do as before.
    - In a tab of a mod alone both buttons are dim, and a click gives its toast and no pane.
    - The tab bar with neither lit, Files lit, Changes lit and both dim, and at a narrow window, each beside a shot of the shipped bar at the same width: the same to the pixel but for the light and the dim, by a compare of the two shots where a tool on `PATH` can, and read at full size.
    - `clone.test.js` passes, fails in a scratch copy where one line of the snapshot's is changed in the clone, and the upkeep document's table of tests names it.
  - Verify: `drive.sh click` and `drag`; shots; the unit test loop; `herdr-app check`; `diff`.
  - Dependencies: Checkpoint H, Task 58.
  - Files: `mods/tabs-nvim/main.js`, `mods/tabs-nvim/model.js`, `mods/tabs-nvim/model.test.js`, `mods/tabs-nvim/clone.test.js`, `docs/clone-upkeep/SPEC.md`; scratch only besides: `layouts/nvim-entry-proof.json`, a capture.

- [x] **Task 54: The two keys** (S)
  - Description: The mod hears its two commands since Task 49, so this task is the binding alone.
    The spec binds `tabs-nvim.files`, with a dot, as `AGENTS.md` and `herdr-app do` have it; one comment of `herdr.d.ts` writes `<mod>:<command>`.
    The dot is used, and a key that does not reach the mod stops the build for the owner.
    `keys.json`, which is not tracked: a copy is kept first, `${TMPDIR:?}/keys-before.json`, the two lines, `"cmd-e": "tabs-nvim.files"` and `"cmd-g": "tabs-nvim.changes"`, are put in `global` before its last entry in a scratch copy, which `jq` reads, and that copy is copied over the file once, whole.
    `herdr-app commands` is kept before the edit and compared after it, and the palette is shot before and after with `files` typed in it, to show no entry came in.
    Whether this Mac's file was still Herdr's own before the edit is written down as far as it can be seen (spec open question 7).
    `nvim/README.md` gains the two keys, for another machine.
  - Acceptance:
    - `diff` of the kept copy and `keys.json` shows the two lines alone, no `keys.error` exists, and `herdr-app commands` and the palette read as before (spec success criterion 49).
    - In the scratch layout, a real `cmd-e` and a real `cmd-g` by `drive.sh key cmd` do as the clicks do, from an agent's pane and from Neovim's, where the same key puts Neovim away.
    - With `Ranch` shown, where no copy of the mod is until Task 56, what each key does is seen and written down; a toast or an error there is put to the owner at the build's stop.
  - Verify: `drive.sh key cmd e` and `key cmd g`; shots; `diff`; the unit test loop; `herdr-app check`.
  - Dependencies: Task 53.
  - Files: `../nvim/README.md`; `keys.json`, which is not tracked.

- [x] **Task 55: Links** (M)
  - Description: The third way in, each rule tests first: the link decision in `model.js`, and `mods/tabs-nvim/link.js` with `handleLink`.
    A Cmd-click on the path of a file, in a terminal of a tab on this computer, opens the file in that tab's Neovim at its line and column: it starts or shows the Neovim as a press does, calls `open`, gives it the keyboard, and never hides one.
    The handler passes when the path did not resolve, the terminal is on another machine or in no tab, the path is a directory, or no file is there.
    `mod.json` gains its one link rule, for files, whose pattern leaves out pictures, PDFs, archives and media by their endings, written as Task 40 saw such a pattern taken.
    If no pattern can leave them out, the rule takes every file and the link decision passes those endings, as Open question 25 is answered.
    Settled 2026-12-07 at the approval of Phase G's build, the owner's word: the rule is `.`, every file, and the link decision passes those endings.
    Task 40 saw a pattern with no look-ahead that leaves them out pass `herdr-app check`, 1,619 characters for 28 endings, and it is not used: a list of endings in the link decision is the simpler thing to keep.
    The rule is added while the scratch layout is shown, whose root names `tabs-nvim` in `link_handlers`, and `cksum` of `layouts/Ranch.json` is read before and after: a write of the app's there is put back from git, whole, and said.
    Where a click on a directory and on a picture goes today is seen first, on `Ranch`, so "as before" has something to be held to.
  - Acceptance:
    - A `drive.sh cmdclick` on `staged.txt:2:1`, printed in the capture's terminal, opens that file at that line in the tab's Neovim, started, hidden or shown; one on a directory and one on a picture go where they went before (spec success criterion 48, in part).
    - The unit tests hold each case that passes, and in a scratch copy the link decision fails a test when one rule is changed.
    - `herdr-app check herdr-app/mods/tabs-nvim` passes with the rule and `link.js`, and `grep -rn 'remote-send' herdr-app/mods/tabs-nvim` prints nothing.
    - Any app a passed click opened is closed if the click started it, and the front app is put back.
  - Verify: `drive.sh cmdclick`; shots; the unit test loop; `herdr-app check`; `cksum`.
  - Dependencies: Task 54.
  - Files: `mods/tabs-nvim/link.js`, `mods/tabs-nvim/mod.json`, `mods/tabs-nvim/model.js`, `mods/tabs-nvim/model.test.js`.

- [x] **Task 56: `Ranch` in its three places** (S)
  - Description: The one edit of `layouts/Ranch.json`, once everything it leans on is proven in the scratch layout.
    Kept first: `cksum` of `shared.json`, `jq .` of the file of clicks under `layouts/.state/`, read alone, `herdr-app status`, and a shot.
    The three places are made with `jq` in a scratch file: the `tabs` block's mod is `tabs-nvim`, the `panel` column is gone so `work-body` holds `main` alone, and the root gains `"link_handlers": ["tabs-nvim"]`.
    The scratch file is read back, and copied over `layouts/Ranch.json` once, whole.
    The scratch layout of the phase is removed, and this Mac's window is on `Ranch` with Neovim in place of its panels from here on.
    No file under `layouts/.state/` is written, and `shared.json` is not written.
  - Acceptance:
    - `git diff -- herdr-app/layouts/Ranch.json` shows the three places and no other line, a comma that a line before a place gains among them, and `cloned_from` is as it was (spec success criterion 42).
    - `herdr-app status` lists `Ranch` and no error, no `layout.error` exists, and nothing under `herdr-app/mods/` or `herdr-app/layouts/` is named `-edited`.
    - A shot with Neovim hidden shows `main` filling `work-body`, with no gap and no line where the panel was, and the sidebar and the readout as before.
    - `cksum` of `shared.json` is the same, `workspace.panels` in it as it was, and the unit test loop passes, `upstream` among it.
  - Verify: `git diff`; `herdr-app status`; a shot read at full size; `cksum`; the unit test loop.
  - Dependencies: Task 55.
  - Files: `layouts/Ranch.json`.

- [x] **Task 57: The amendment's documents** (S)
  - Description: What the spec's "Changes to the card sidebar documents" names for this amendment and is not yet written.
    `docs/clone-upkeep/SPEC.md` names the layout's three places as local changes of `layouts/Ranch.json`, carried across each re-clone of the layout as the `usage` block is, and its decisions log gets its one dated entry, which says the third clone and the three places.
    Its read of a release gains one line: read the release's default keys for new ones (spec open question 7).
    `docs/card-sidebar/SPEC.md` keeps `Status: done`: its line on what is unchanged gets one line under it, and its decisions log one dated entry.
    The repo's `README.md` gains one point in its Windows note: a press says "nvim was not found" until Neovim and this config are inside WSL (spec open question 8).
  - Acceptance:
    - Each document carries its change, no dated line of a done spec is changed, and both done specs read `Status: done` (spec success criterion 53, in part).
    - The link check and the first grep print nothing, and the second and third greps add no line that names the layout by an old name.
  - Verify: `git diff`; the link check; the three greps.
  - Dependencies: Task 56.
  - Files: `docs/clone-upkeep/SPEC.md`, `docs/card-sidebar/SPEC.md`, `../README.md`.

- [x] **Task 59: The test step's three corrections** (M)
  - Description: Carried from Checkpoint I's test step, at the owner's word (spec decisions log, 2026-12-10).
    Three things the checks found, each tests first, each with its line of the spec's Behavior corrected where it stands before the code.
    First, the explorer's column.
    Once Neovim's screen has been narrow, as it is while a second window is tiled beside Herdr's, the column of the Files view stays some 6 characters wide after the screen is wide again: 40 on a fresh start, 23 at 29 columns, 6 after.
    No press, hide and show, `VimResized`, `wincmd =` or update of the layout brings it back.
    It is seen again first, in `nvim/tests/herdr.test.lua` by a screen made narrow and wide again, and live by a second window beside Herdr's.
    The cause is found before the fix, which goes where the cause is, `nvim/lua/herdr/init.lua` or the config's own lines for the explorer, and is no width set again at each press over a cause left standing.
    Second, control characters: `vimString` and the link decision refuse U+0000 to U+001F and U+007F and let U+0080 to U+009F through, and they refuse those too.
    Third, a picture's ending after two dots: `a..png` is taken for Neovim's, as the ending is read only after a character that is no dot.
    The ending is what follows the last dot of a name with something before that dot, so `a..png` passes on as a picture, and `.png`, a dot file, is Neovim's as before.
    This task's Verify stands for a second test step of what it changes, and the rest of Checkpoint I's test step stands as run.
  - Acceptance:
    - The new case of `nvim/tests/herdr.test.lua` fails before the fix and passes after it on a fresh scratch Neovim, both test files pass, and the format check prints nothing.
    - Live, in a capture on `Ranch`, with the Files view shown: a second window is tiled beside Herdr's and closed again, and the explorer's column is as wide after it as before it, in a shot before, during and after.
      The Changes view is looked at the same way, and what is seen is said.
    - New cases of `model.test.js`, each failing before its rule and passing after it: every code point of U+0080 to U+009F is refused by `vimString`, in the view of `goExpr` and by the link decision, and `a..png` passes on while `.png` and `a.b.txt` are Neovim's.
    - In a scratch copy each of the two rules, changed back, fails a case: the mutations B13 and C09 of the test step.
    - In the capture a Cmd-click on `./a..png`, by `drive.sh cmdclick`, opens Preview and nothing in Neovim.
    - The unit test loop passes for six folders and `herdr-app check` for four mods, `diff` of the shipped `main.js` against the clone's is as the test step read it, `layouts/Ranch.json` is the same bytes, and the `grep` for `remote-send` prints nothing.
    - The capture, its Neovims, the scratch Neovim and the scratch copy are gone, the second window is closed, and Preview is quit if this work started it.
  - Verify: the lines of "A scratch Neovim"; the unit test loop; `herdr-app check`; `drive.sh`; shots; `--remote-expr` asks; `cksum`.
  - Dependencies: Task 56.
  - Files: `docs/ranch/SPEC.md`, `mods/tabs-nvim/model.js`, `mods/tabs-nvim/model.test.js`, `nvim/lua/herdr/init.lua`, `nvim/tests/herdr.test.lua`, and a file of `nvim/lua/` if the cause is there; scratch only besides: a capture, a scratch Neovim, a scratch copy.

### Checkpoint I: `nvim-entry`, complete

- [x] Test, review, ship as above.
  Shipped 2026-12-17: the test step of 2026-12-09 and 2026-12-10, the review step of 2026-12-16, and the ship's three reviews, with nothing critical in this commit's files, one thing critical of the Neovim and git config, a known risk at the owner's word with hardening the next task, and six things required and one optional, each fixed tests first before the commit (spec decisions log).
- [x] The spec's pointer and key checks 18 to 30 by `drive.sh`, on `Ranch`, in a capture staged and dressed, with a second scratch repo for check 26, the coordinates checked against a shot before the first click.
  A check that cannot be driven is reported as not run.
- [x] Restart check 4, after the owner's go-ahead: a shown Neovim is in its pane with its buffers and its button lit, and a hidden one is as Task 40 found it.
  In the same restart: nothing under `herdr-app/mods/` or `herdr-app/layouts/` is named `-edited`, and `shared.json` holds `workspace.panels` as it did (spec success criterion 51).
- [x] End to end states 14 to 19 captured and read at full size.
  The toast for a Neovim with no `herdr` module is staged for real, as in Task 49; the other two are drawn by a scratch copy of the mod with one input changed, the program's name and the space's machine, as no other machine is there and `nvim` is (Open question 20).
- [x] The mutation checks of the press decision, the quoting of a path and the link decision, in a scratch copy.
- [x] The lines of the spec's Commands for this amendment: the layout's three places, the clone's `diff`, no `remote-send`, the two keys, and no shipped file edited.
- [x] Spec success criteria 42 to 54 checked off with evidence, with Checkpoint H's reads for 44 to 47 seen again by the real buttons.
  42: `git diff` of `layouts/Ranch.json` against `HEAD` has three hunks, the tab bar's `tabs-nvim`, the panel gone and `link_handlers` naming `tabs-nvim`; `cloned_from` reads `main` at 0.1.18, `herdr-app status` names `Ranch` and no error, and there is no `layout.error` (2026-12-17).
  43: `diff` of the shipped `tabs/main.js` against the clone's shows the imports, `init(_props, cx)`, the command loop, the read of `lights` and the two buttons' press and light (2026-12-17, as the criterion was corrected on 2026-12-16), and the shots of state 14 are the same to the pixel but for the light and the dim (2026-12-09).
  44: pointer and key checks 18 to 21 pass by `drive.sh` on `Ranch`, by the real buttons and by `cmd-e` and `cmd-g` (2026-12-09).
  45: check 22, the light on Files 0.14 s after a key typed into Neovim, and both out 0.07 s after the pane closed (2026-12-09).
  46: check 23, a line typed and not saved still there after a hide and a show, the buffer modified and the file on disk as it was, each step read by `hc ls` (2026-12-09).
  47: checks 25 and 28, two clicks at once and two keys in a row each starting one Neovim, the first tab's as it was left (2026-12-09).
  48: check 24 (2026-12-09); the unit tests hold a path with a `'`, a space and a letter beyond ASCII whole and refuse one with a control character, and the `grep` for `remote-send` prints nothing (2026-12-17).
  49: `diff` of `keys.json` against the copy kept before its edit shows the two lines alone (2026-12-17), and `herdr-app commands` is the same bytes and the palette has no new entry, as at Task 54 (2026-12-08).
  50: the unit loop passes in six folders, the four mods pass `herdr-app check`, `shellcheck` has no finding, `herdr-app status` names no error and no `*.error` file exists (2026-12-17).
  51: restart check 4, with nothing named `-edited` and `workspace.panels` as it was (2026-12-10).
  52: states 14 to 19 captured and read at full size (2026-12-09), and restart check 4 passes (2026-12-10).
  53: the four documents carry their changes, `.gitignore`'s shipped with Checkpoint H in `e2f747d`, the drift test passes for the third clone, and the link check over every tracked Markdown file prints nothing, in bash and in zsh (2026-12-17).
  54: two commits on `main`, the second the checkpoint's, not pushed, with no co-author line (2026-12-17).
- [x] Spec status set to done again, with its Windows proof open as before; this plan checked but for the Windows proof's box.
  Done 2026-12-17: the spec's status names Checkpoint I's ship, and this file has no open box but the Windows proof's, in Checkpoint F.
- [x] Before the commit, each looked at first: the scratch layout, the captures, their Neovims and every scratch copy are gone, `~/.cache/herdr-ranch-nvim/` holds the sockets of the owner's own tabs alone, and `herdr-app ls`, `hc ls`, `ls herdr-app/mods herdr-app/layouts` and `git status` are clean of leftovers.
  Read 2026-12-17 at the ship, after its three reviews and its scratch Neovims: the shots, lists and tools the decisions log kept until the commit, `keys-before.json` after criterion 49's `diff`, and the three empty folders under `herdr-app/data/` are removed; no Neovim runs with `--listen`, `~/.cache/herdr-ranch-nvim/` is empty, and nothing named `ranch-` or `ckI-` is left in `/tmp` or `$TMPDIR`; `herdr-app ls` lists the owner's one space and `hc ls` the owner's one terminal; `herdr-app/mods` and `herdr-app/layouts` hold no probe, no scratch layout and nothing named `-edited`; `herdr-app status` names `Ranch` and no error; and `git status` names the twenty-one files of the two commits and the owner's three.
- [x] Commit: `feat(herdr-app): put Neovim in place of the Files and Changes panels`.
  It carries `layouts/Ranch.json`, `mods/tabs-nvim/main.js`, `mod.json`, `model.js`, `model.test.js`, `link.js` and whatever of `nvim.js` the phase changed, `nvim/README.md`, `README.md`, `docs/clone-upkeep/SPEC.md`, `docs/card-sidebar/SPEC.md`, the spec and this plan, each staged by name.
  `keys.json` is not tracked and stays out of it.
  From the build's approval of 2026-12-09 it carries too what the build added beyond that list: `mods/tabs-nvim/clone.test.js`, `nvim.test.js` and `link.test.js`, `nvim/lua/herdr/init.lua` and `nvim/tests/herdr.test.lua`; `nvim/lazy-lock.json` is the owner's and stays out of it.
  From the review's approval of 2026-12-16 it carries `upstream/drift.test.js` and `upstream/move.test.js` too; `nvim/lua/plugins/markdown.lua` and `nvim/.markdownlint-cli2.yaml` are the owner's and stay out of it, as the lock file does.
  `mods/usage/statusline.test.js` goes first, in a commit of its own, at the owner's answer of 2026-12-10, and `git diff --cached --stat` is read before each commit and names nothing else.

### Phase J: `harden-routes`

Runs after Checkpoint I's ship, from the 2026-12-22 amendment (Where Phases J and K sit).
The spec's amendment is not committed yet, and Checkpoint J's commit is its first.
From Task 63 on, the three test files of `nvim/tests/` and the format check run after every edit under `nvim/`, by the lines of "A scratch Neovim" on a scratch Neovim staged for the phase.
Before a line leans on one of them, the docs and the installed source of markdownlint-cli2, conform, nvim-lint, lazy.nvim, lualine, bufferline, Snacks, gitsigns and lua_ls are read for the release in use, and not from memory.
Every run of `drive.sh` in the phase is asked of the owner first, as it brings Herdr to the front and takes the pointer.

- [x] **Task 60: The five things of assumption 25, shown** (L)
  - Description: Show each of the five things the amendment stands on before anything is built on it, with scratch things alone.
    It is one task, as Task 40 was, and its five things are its five records.
    The scratch: a scratch Neovim staged, its plugins installed as pinned, and its config folder made a scratch copy (Lines the spec leaves to this plan); and a hostile tree made by "Stage a hostile tree", with any plain module name, which gains by hand what the five things need besides, a `mise.toml` and a config file of markdownlint that names code, and is removed by "Remove a hostile tree" with no space named.
    Every Neovim of the task is started by `scratch_nvim`, with no screen or in a terminal of its own as the module's test starts one, and none in the owner's window: no space is made, no click is sent and no shot is taken.
    A setting is tried in the copy alone, and no file of `nvim/` and not `git/config` is written.
    1. The mise shim: the tree holds a `mise.toml` that sets one variable of the environment and names no tool, so nothing is installed for it.
       Seen for a run of `node` and for a run of mason's `markdownlint-cli2` from each of two working folders, by mise's own debug output: with the tree as the working folder, what mise reads of the tree and what it then does; with the config folder as the working folder and the tree's file handed over stdin, that mise names no path of the tree.
       It holds when the pinned folder leaves mise nothing of the tree to read.
    2. gitsigns: the copy of `git/config` gains the one key, and the copy's Neovim is handed that file by `GIT_CONFIG_GLOBAL` and opens a file inside the tree's embedded bare repo.
       Seen by gitsigns' own log of what it asks git, read in its source first: its first call is refused, and no later call names the bare repo by `--git-dir`; the canary `fsmonitor` is not written.
       Seen first without the key: the later calls come, and the canary is written.
       It holds when nothing follows the refusal.
    3. bufferline: the copy gains a `name_formatter` that counts its calls and keeps what it was handed, with `show_duplicate_prefix` off.
       Seen: with one buffer listed, then a second of the same name in another folder, then that second one gone, the formatter is asked again at each render, so a name can gain its folder and lose it.
       It holds when the formatter is asked after each of the two changes, for the buffer that stayed.
    4. The system's sqlite: `ls -l /usr/lib/libsqlite3.dylib` names no file, and in a Neovim with no config the library still loads by that path and answers with its version.
       Then in the copy, with `picker.db.sqlite3_path` set to it: Snacks' picker opens its store by that path, read in Snacks' source first, and with a path that leads nowhere what Snacks then does is written down, as the closed state of Task 78 is built on it.
       It holds when the library loads by the path alone.
    5. The linter and the formatter on the full config: the copy's `lua/plugins/markdown.lua` gains what the spec's table has, the working folder pinned to the config folder, the text over stdin, `--no-globs` for the linter and `--format` for the formatter, each with the shared rules by `--config`.
       Seen on a Markdown file of the tree, beside a config file of markdownlint that holds code and one that names code: the marks of the shared rules come, a save leaves the text as the shared rules format it, and no canary is written; and seen first as the config is today, where the canary is written.
       It holds when both runs do on the full config what the grill's probes showed with no config.
    Each of the five gets its own dated entry in the spec's decisions log, saying what was run and what was seen, and assumption 25 gets a line pointing at them.
    One that does not hold stops the build there for the owner's answer, and no later task starts.
    Afterwards the scratch Neovim with its copy, the hostile tree and every Neovim of the task are gone.
  - Acceptance:
    - The spec's decisions log has five dated entries, one for each thing, and assumption 25 points at them (spec success criterion 55).
    - `git status --short` names the spec and this plan and nothing else: no file of `nvim/` and not `git/config`.
    - `ls /tmp "${TMPDIR%/}" | grep ranch-` names the plan step's trial folder alone, `pgrep -fl 'nvim.*--listen'` shows none but the owner's own, and `herdr-app ls` and `hc ls` read as before.
    - A thing that does not hold is reported with what was seen, and nothing after this task is started.
  - Verify: the lines of "A scratch Neovim" and "A scratch copy"; "Stage a hostile tree" and "Remove a hostile tree"; `git status --short`; "Remove a scratch Neovim".
  - Dependencies: the approval of this plan's amendment.
  - Files: `docs/ranch/SPEC.md`, `docs/ranch/plan.md`; scratch only besides: a scratch Neovim with its copy, a hostile tree.

- [x] **Task 61: The harness shared, `tests/scratch.lua`** (S)
  - Description: The helpers that `herdr.test.lua` and `harden.test.lua` will both use move to `nvim/tests/scratch.lua`, with no fix made and no case touched.
    Kept first, from a run on the scratch Neovim: the names of the 82 cases as the run prints them, in their order.
    What moves is what the spec names: the scratch folder under `/tmp`, the repo in it, the config's Neovim with no screen or in a terminal, how it is asked through its socket, the comparing and the waiting, and the run of a case with its last check that no folder and no Neovim is left.
    What is the module's own stays in `herdr.test.lua`: the asks of `go`, of `open` and of the title, and the helpers of the float and of the swap file.
    The harness takes what differs between the two files as it is handed it: the name of the scratch folder, and what the config's Neovim is started with besides, as the git case will hand it `GIT_CONFIG_GLOBAL`.
    `herdr.test.lua` loads it by `dofile`, from the folder the test file itself is in, and never by `require` (Architecture decisions).
    The comment at the head of each file says what it is and how it is run.
  - Acceptance:
    - `herdr.test.lua` passes its 82 cases on the shared harness, and `diff` of the names kept first and the names the run now prints is silent (spec success criterion 56).
    - `git diff -- nvim/tests/herdr.test.lua`, read hunk by hunk, removes helpers that are now in `scratch.lua` and adds the load of the harness, and changes no line inside a case.
    - In a scratch copy, one case made to fail still ends the run with 1 and is named, and a Neovim left running by a case is still said by the last check.
    - `view.test.lua` passes its 13 cases, the format check prints nothing, and no file of `nvim/` but the two test files changed.
  - Verify: the two test lines of "A scratch Neovim"; the format check; `diff` of the two lists of names; `git diff --stat`.
  - Dependencies: Task 60.
  - Files: `../nvim/tests/scratch.lua`, `../nvim/tests/herdr.test.lua`.

- [x] **Task 62: The five routes, live and red** (M)
  - Description: Before any fix, each of the five routes is walked live by a Cmd-click, and its canary is seen written: pointer and key checks 31 to 35, on the config as it is.
    First, with no click: the module of check 34.
    On the scratch Neovim, the tracked config is asked which names it hands to `require` that nothing answers before `package.path` is searched, at its start and as a file opens; one of them is `MODULE`.
    If the config asks for no such name today, the fourth route cannot be walked live as the spec has it, and the build stops for the owner.
    And the expression of "Save in a hostile tree", which the stub of the plan step never evaluated: asked of a Neovim with no config and no screen, in a scratch folder, it writes a file below the `tree/` of a folder named as a hostile tree and answers with its name, and for a file anywhere else it writes nothing and says so.
    Kept next: `herdr-app status`, `herdr-app ls`, `hc ls`, the list of `~/.cache/herdr-ranch-nvim/`, the shown space and the front app.
    Then "Stage a hostile tree" with that `MODULE`, the tree read once more as it lies on the disk, and, after the owner's go-ahead, "Show a hostile tree" and a shot, against which the coordinates of the printed lines are checked before the first click.
    Each `drive.sh cmdclick` is asked first.
    31. A click on the line of `notes.md` opens it in the tab's Neovim, which the click starts.
        Seen: the marks of the shared rules on it, asked through the socket by `--remote-expr`, and the canary `markdownlint` written.
        That one file is removed by its name, then "Save in a hostile tree", and the canary is written again, by the save.
        Live, the formatter and the lint that follows a write are not told apart, as nvim-lint lints again once a buffer is written: Tasks 63 and 64 tell them apart, with no screen.
    32. After that save the canary `prettier` is written.
    33. A click on the line of `vendor/inside.txt` opens it, and the canary `fsmonitor` is written.
    34. A click on the line of `plain.txt` opens it, and the canary `require` is written, at the Neovim's start or by then.
    35. A click on a line of `under.txt` opens it: the plain line first, and the line that is a link if the app takes the first for no link, which is said.
        Seen: the root's name in the status line, in a shot, and the canary `statusline` written.
    A canary that is not written is a route not shown: what was seen is said, nothing is forced, and the build stops for the owner before any fix.
    What was seen of each goes in the spec's decisions log, one dated entry for the five.
    The four blocks are settled here: what the task changed of them is written under them, with the trial of the plan step run again on what changed.
    Afterwards "Remove a hostile tree", the shown space and the front app put back, and the lists read again.
    The owner's own Neovim ran each canary on the owner's own data, as a live press does (Open question 19): what stays there is the history of some scratch paths, and `git status --short` shows that no file of `nvim/` was written by it.
  - Acceptance:
    - `ls` of the tree's `canary/` names the five, `markdownlint` seen twice, at the lint and at the save, each with the click or the save that wrote it, and the decisions log has what was seen (spec success criterion 57).
    - No fix is made yet: `git diff --stat -- nvim/init.lua nvim/lua git/config` prints nothing.
    - The removal ends with 0, `ls "${TMPDIR%/}" | grep ranch-hostile` prints nothing, `~/.cache/herdr-ranch-nvim/` lists what it listed before, `herdr-app ls` and `hc ls` read as before, and the shown space and the front app are the owner's.
    - A route that could not be shown is reported as not shown, and nothing after this task is started.
  - Verify: `drive.sh cmdclick`; shots read at full size; `--remote-expr` asks; `ls` of `canary/`; `herdr-app status`; the four blocks of a hostile tree.
  - Dependencies: Task 61; the owner's go-ahead before each run of `drive.sh`.
  - Files: `docs/ranch/SPEC.md`, `docs/ranch/plan.md`; scratch only besides: a scratch Neovim, a hostile tree and its space.

- [x] **Task 63: `harden.test.lua`, and markdownlint's linter** (M)
  - Description: The test file of the hardening, on the shared harness, and its first two cases with the first fix.
    `nvim/tests/harden.test.lua` makes a hostile tree in a scratch folder under `/tmp`, `tree/` with `canary/` beside it, starts the config's Neovim there as `herdr.test.lua` does, and removes both after each case, a case that fails among them.
    A helper of its own writes a canary's code for a route and says whether that canary is there.
    Two cases, each seen red first with its canary written: a lint of a Markdown file beside a config file of markdownlint that holds code, `.markdownlint-cli2.cjs`, and beside one that names code, a file of rules of the tree.
    Each asserts the mark of the shared rules on the file first, and then that the canary is not there.
    Then the fix, in `lua/plugins/markdown.lua`: the linter runs with its working folder pinned to the config folder, `stdpath("config")`, the text over stdin, and `--no-globs`, with the shared rules by `--config` as since `75cabb9`, each as Task 60 saw it hold.
    A comment there says why the folder is pinned, which the code cannot say.
    `nvim/README.md` names the third test file and the shared harness in its "Tests" part.
  - Acceptance:
    - Both cases fail before the fix with the canary written, and pass after it, the mark asserted before the canary's absence (spec success criteria 58 and 59, in part).
    - In a scratch copy with the linter taken away, both cases fail, by the mark that does not come: no case passes because nothing ran.
    - The three test files pass, `herdr.test.lua` with its 82, the format check prints nothing, and `git diff bac0462 -- nvim/.markdownlint-cli2.yaml` prints nothing.
    - No scratch folder and no Neovim of the test is left: `ls /tmp | grep ranch-harden-test` and `pgrep -fl 'nvim.*--listen'` show none of it.
  - Verify: the three test lines of "A scratch Neovim"; the format check; "A scratch copy".
  - Dependencies: Task 62.
  - Files: `../nvim/tests/harden.test.lua`, `../nvim/lua/plugins/markdown.lua`, `../nvim/README.md`.

- [x] **Task 64: markdownlint's formatter** (S)
  - Description: The save half of markdownlint's route, tests first.
    Two cases, each seen red first: a save of a Markdown file beside the config file that holds code, and beside the one that names code, where conform today runs `--fix` on the file's own path from Neovim's working folder.
    Each asserts first that the saved text is as the shared rules format it, and then that the canary is not there.
    Then the fix, in `lua/plugins/markdown.lua`: the formatter runs `--format` over stdin, in the same pinned folder, with the shared rules by `--config`.
    `markdownlint-cli2` and `markdown-toc` stay Markdown's formatters, in that order.
  - Acceptance:
    - Both cases fail before the fix with the canary written and pass after it, and the file on the disk holds the formatted text (spec success criteria 58 and 59, in part).
    - The Markdown of this repo that the owner saves is formatted as before: a scratch copy of one of these documents, saved in a Neovim of the test, changes by no line it did not change before the fix, or the difference is said at the build's stop.
    - The three test files pass, and the format check prints nothing.
  - Verify: the three test lines; the format check.
  - Dependencies: Task 63.
  - Files: `../nvim/lua/plugins/markdown.lua`, `../nvim/tests/harden.test.lua`.

- [x] **Task 65: `prettier` out of Markdown** (S)
  - Description: The save by prettier, tests first.
    One case, seen red first: a save of a Markdown file with a `prettier` the tree holds under its `node_modules`, which conform takes before the one on `PATH`.
    The tree's `prettier` writes its canary and passes its text on (Open question 27).
    The case asserts first that the saved text is as the shared rules format it, and then that the canary is not there.
    Then the fix, in `lua/plugins/markdown.lua`: `prettier` is out of the formatters of Markdown and of `markdown.mdx`, which keep `markdownlint-cli2` and `markdown-toc`, in that order.
    How a list of LazyVim's extra is replaced and not added to is read in lazy.nvim's and conform's source first.
  - Acceptance:
    - The case fails before the fix with the canary written and passes after it, and the list of formatters conform gives for a Markdown buffer and for a `markdown.mdx` one names no `prettier` (spec success criteria 58 and 59, in part).
    - The formatters of every other file type are as they were: the lists conform gives, kept before the fix and compared after it.
    - The three test files pass, and the format check prints nothing.
  - Verify: the three test lines; the format check.
  - Dependencies: Task 64.
  - Files: `../nvim/lua/plugins/markdown.lua`, `../nvim/tests/harden.test.lua`.

- [x] **Task 66: `safe.bareRepository = explicit`** (S)
  - Description: The one edit of `git/config`, tests first.
    The tree holds a bare repo set out as plain files, its own work tree, whose `core.fsmonitor` is a canary, as the stage of the live check sets one out, `repositoryformatversion` among it.
    The case hands the config's Neovim the tracked `git/config` by `GIT_CONFIG_GLOBAL`, found beside `nvim/` by the path of the test file, opens a file inside that repo, and is seen red first: the canary is written.
    It asserts first that the config's Neovim asked git there, by gitsigns' own log as Task 60 read it, then git's refusal, asked with the same file handed over, and that the repo is taken again once it is named by `--git-dir`, by a call that reads no index and so runs no `core.fsmonitor`; and then that the canary is not there.
    Then the fix: `git/config` gains `bareRepository = explicit` under a section `[safe]`, which the file does not have yet (Open question 31), and nothing else.
    Kept before the fix and read again after it, as every git on this Mac reads the file: `git rev-parse --show-toplevel` in the folder of each space `herdr-app ls` lists, and in this repo.
    One that answers otherwise after the fix is said at the build's stop: a bare repo of the owner's own is worked in by naming it from then on, as the spec has it.
  - Acceptance:
    - The case fails before the fix with the canary written and passes after it, with the refusal and the named take asserted before the canary's absence (spec success criterion 58, in part).
    - `GIT_CONFIG_GLOBAL="$PWD/git/config" git config --global --get safe.bareRepository` prints `explicit`, and `git diff -- git/config` shows the key under its section and no other change (spec success criterion 60).
    - In a scratch copy, the case made to hand over an empty file as `GIT_CONFIG_GLOBAL` fails, though the copy's `git/config` holds the key: the case holds by the file it hands over, and by nothing the machine has.
    - The unit test loop passes for six folders, as the mods ask git too, and the answers of `git rev-parse` kept before the fix are the answers after it, or the difference is said.
  - Verify: the three test lines; the git line of the spec's Commands; `git diff -- git/config`; the unit test loop.
  - Dependencies: Task 65.
  - Files: `../git/config`, `../nvim/tests/harden.test.lua`.

- [x] **Task 67: The two paths, `lua/harden.lua`** (S)
  - Description: What must hold before any plugin, tests first.
    The case is seen red first: with a Lua file in the working folder named for a module no plugin holds, a `require` of that name runs the file, and its canary is written.
    It asserts first that the `require` found nothing, by its error, and then that the canary is not there.
    It asserts too that `package.path` and `package.cpath` hold no entry that is not absolute, and that their absolute entries are there in their order.
    Then the fix: `nvim/lua/harden.lua`, as the spec's Code style has it, which keeps the absolute entries of both paths, names no plugin and asks for no module; and `init.lua`, whose first statement runs that file by its path in the config folder, with `dofile`, before the starter's line (Open question 29).
    A comment in `harden.lua` says why an entry that is not absolute goes.
  - Acceptance:
    - The case fails before the fix with the canary written and passes after it, and both paths hold absolute entries alone (spec success criteria 58, in part, and 61).
    - `git diff bac0462 -- nvim/init.lua` shows one statement added before the starter's line and no other change, and `grep -n 'require' nvim/lua/harden.lua` prints nothing.
    - The health check of lazy and of LazyVim names no error, and every plugin the lock pins still loads: what `:Lazy` lists as loaded at a start is the same before the fix and after it.
    - The three test files pass, and the format check prints nothing.
  - Verify: the three test lines; the health line and the format check of "A scratch Neovim"; `git diff`.
  - Dependencies: Task 66.
  - Files: `../nvim/lua/harden.lua`, `../nvim/init.lua`, `../nvim/tests/harden.test.lua`.

- [x] **Task 68: The root's name in the status line** (M)
  - Description: Lualine's root name with each `%` escaped, tests first, and the look held to a shot from before.
    First the shot of end to end state 20 from before the fix, asked of the owner first, as it is a live look at something that is no route: in a scratch space, made by "Stage a capture" of the clone upkeep spec, a file under a root whose name holds a harmless `%` and one under a root of a plain name, each open in a Neovim on the config as it is, and the status line shot at full size for each.
    The case is seen red first: a file under a root folder whose name is a `%{}` that writes a canary, in a Neovim with a screen, and the canary is written as the status line is drawn.
    It asserts first that the name is in the status line as text, as Neovim evaluates the line, and then that the canary is not there.
    Then the fix, in `nvim/lua/plugins/harden.lua`, a spec for lualine by `opts`: the root's name stays LazyVim's own component, in its place, with its icon and its color, and what it gives has each `%` doubled.
    How LazyVim builds section c and that component is read in its installed source first, and a comment says why the escape stands.
    Then the shots of state 20 again, in the same space, each beside its first, and "Remove a capture".
  - Acceptance:
    - The case fails before the fix with the canary written and passes after it, the name asserted as text before the canary's absence (spec success criterion 58, in part).
    - The shots of the root with a `%` show its name in the place, with the icon and in the color it had, read at full size; its letters differ where the `%` was taken for the line's own before and is drawn now, which is said with both shots (spec success criterion 62).
    - The root of a plain name is the same to the pixel in its two shots, by a compare where a tool on `PATH` can, and a Neovim whose root is its working folder shows no root name, as before.
    - The three test files pass, the format check prints nothing, and the scratch space and its Neovim are gone, with the shots kept until Checkpoint K.
  - Verify: the three test lines; the format check; "Stage a capture" and "Remove a capture"; `herdr-app shot`, the shots compared and read.
  - Dependencies: Task 67; the owner's go-ahead before the scratch space of state 20.
  - Files: `../nvim/lua/plugins/harden.lua`, `../nvim/tests/harden.test.lua`; scratch only besides: a capture, four shots.

- [x] **Task 69: The generic guard** (S)
  - Description: One case that holds every linter and formatter at once, for the routes nobody has found yet.
    The tree holds, under its `node_modules`, a program named as each linter and each formatter the config lists for any file type, each a canary named for it.
    From the review of Checkpoint J, 2026-12-23, it holds one named as the command of each too: conform and nvim-lint look a program up by its command, and `biome-check`, whose command is `biome`, passed the guard as first built (spec decisions log).
    For a file of the tree of each of those types, the case asks conform and nvim-lint, by their own calls as read in their source, which command each would run, and asserts that none resolves to a path inside the tree.
    It asserts first that the lists are not empty and that Markdown's are among them, so it does not pass on a config that lists nothing.
    It is seen red in a scratch copy with `prettier` put back among Markdown's formatters, where the command resolves into the tree.
  - Acceptance:
    - The case passes on the tracked config and fails in the scratch copy with `prettier` put back, naming the command and its path (spec success criterion 63).
    - The file types and the names it went through are printed with the case, and no canary is written.
    - The three test files pass, and the format check prints nothing.
  - Verify: the three test lines; the format check; "A scratch copy".
  - Dependencies: Task 68.
  - Files: `../nvim/tests/harden.test.lua`.

- [x] **Task 70: No trust tier** (XS)
  - Description: The case that every tree is treated alike.
    The tree's own markdownlint config turns off a rule the shared rules keep, and the Markdown file breaks that rule.
    The case asserts that the rule still marks the file, and that the list of Markdown's formatters names no `prettier`.
    It is seen red in a scratch copy, once with the linter's fix taken out and once with `prettier` put back.
  - Acceptance:
    - The case passes on the tracked config, and fails in the scratch copy each of the two ways (spec success criterion 59, complete with Tasks 63 to 65).
    - `grep -rn -i 'trust' nvim/lua` names no list of folders, no prompt and no setting that lets a tree's own tools in.
    - The three test files pass, and the format check prints nothing.
  - Verify: the three test lines; the format check; "A scratch copy".
  - Dependencies: Task 69.
  - Files: `../nvim/tests/harden.test.lua`.

- [x] **Task 71: Each fix of the phase, taken out alone** (S)
  - Description: The mutation checks of Phase J, in a scratch copy, one fix out at a time and the test run from the copy.
    The ten: of the linter its pinned folder, its stdin and its `--no-globs`, each alone; of the formatter its pinned folder and its `--format` over stdin, each alone; `prettier` put back; `safe.bareRepository` out of the copy of `git/config`; the drop from `package.path`; the drop from `package.cpath`; and the escape of the root's name.
    Each is held to turn a case red, by the case made for it.
    One that can turn no honest case red, as `--no-globs` may not while the folder is pinned and the shared rules name no globs, is said with its reason, and is held by a case of its setting, as Task 75's are.
    One that passes every case is a case missing: it is written, seen red on the mutation, and the count is said.
  - Acceptance:
    - Each of the ten turns a case red, and the spec's decisions log has the count and what each turned red (spec success criterion 69, in part).
    - `git status --short` names no file the mutations changed: each was made in the copy.
    - The three test files pass on the tracked config after it, and the scratch copy is removed.
  - Verify: "A scratch copy" and the test run from it; `git status --short`; "Remove a scratch Neovim".
  - Dependencies: Task 70.
  - Files: `../nvim/tests/harden.test.lua`, if a case is missing; `docs/ranch/SPEC.md`; scratch only besides: a scratch Neovim with its copy.

- [x] **Task 72: The five routes, live and green** (M)
  - Description: The same Cmd-clicks and the same saves as Task 62, on the config as the fixes left it: pointer and key checks 31 to 35.
    A hostile tree is staged with Task 62's `MODULE`, read, and shown after the owner's go-ahead; each `drive.sh cmdclick` is asked first, with the coordinates checked against a shot before the first click.
    For each check the positive signal is seen first, and then that its canary is not written.
    31. The marks of the shared rules on `notes.md`, asked through the socket, and after "Save in a hostile tree" the file on the disk with one blank line where it had three; no canary `markdownlint`, at the lint or at the save.
    32. After that save, the text formatted and no canary `prettier`.
    33. `vendor/inside.txt` open, git's refusal of the bare repo there asked by hand with the tracked config, and no canary `fsmonitor`.
    34. `plain.txt` open, `require` of the module answering that it found nothing, asked through the socket, and no canary `require`.
    35. `under.txt` open, the root's name in the status line as text, in a shot, and no canary `statusline`.
    What was seen of each goes in the spec's decisions log.
    Afterwards "Remove a hostile tree", the shown space and the front app put back, and the lists read again.
  - Acceptance:
    - Each of the five has its positive signal seen and `canary/` is empty when the last check ends (spec success criterion 64).
    - The removal ends with 0, `ls "${TMPDIR%/}" | grep ranch-hostile` prints nothing, `~/.cache/herdr-ranch-nvim/` lists what it listed before, and `herdr-app ls`, `hc ls`, the shown space and the front app are as before.
    - A check that cannot be driven is reported as not run, and never forced.
  - Verify: `drive.sh cmdclick`; shots read at full size; `--remote-expr` asks; `ls` of `canary/`; `herdr-app status`; the four blocks of a hostile tree.
  - Dependencies: Task 71; the owner's go-ahead before each run of `drive.sh`.
  - Files: `docs/ranch/SPEC.md`; scratch only besides: a hostile tree and its space.

### Checkpoint J: `harden-routes`

- [x] Test, review, ship as above, with the lines of "A scratch Neovim" on a fresh scratch Neovim staged for the test step, its three test files among them.
- [x] `herdr.test.lua` passes its 82 cases, by the names Task 61 kept, and no case of it was added, dropped or changed in the phase.
- [x] The lines of the spec's Commands for this amendment: the tracked git config read as the global one prints `explicit`, and `git diff --stat bac0462 -- herdr-app/mods/tabs-nvim nvim/.markdownlint-cli2.yaml` prints nothing.
  `git diff bac0462 -- nvim/lazyvim.json nvim/lazy-lock.json` prints nothing too, or names a change of the owner's, which passed the lines of "A scratch Neovim" before its commit.
- [x] Pointer and key checks 31 to 35 stand as Task 62 ran them, red, and Task 72, green; a route whose fix changed since Task 72 is clicked again, asked first.
- [x] Spec success criteria 55 to 64 checked off with evidence, and 69, 70, 71 and 75 as far as the phase goes.
- [x] Before the commit, each looked at first: the hostile trees, their canaries, the scratch spaces, the scratch Neovims with their copies and every Neovim a check started are gone, the plan step's `ranch-harden-trial` is removed from `$TMPDIR`, `~/.cache/herdr-ranch-nvim/` holds the sockets of the owner's own tabs alone, and `herdr-app status`, `herdr-app ls`, `hc ls` and `git status` are clean of leftovers.
  The shots of state 20 stay until Checkpoint K.
- [x] Commit: `fix(nvim): close the five routes by which a tree somebody else wrote ran its code`.
  It carries `nvim/init.lua`, `nvim/lua/harden.lua`, `nvim/lua/plugins/markdown.lua`, `nvim/lua/plugins/harden.lua`, `nvim/tests/scratch.lua`, `nvim/tests/herdr.test.lua`, `nvim/tests/harden.test.lua`, `nvim/README.md`, `git/config`, the spec and this plan, each staged by name.
  It is the first commit of the spec's amendment of 2026-12-22.
  `git diff --cached --stat` is read before the commit, and names nothing else: nothing under `herdr-app/` but the two documents, and not `nvim/lazy-lock.json`.

### Phase K: `harden-rest`

Runs after Checkpoint J's ship.
The three test files and the format check run after every edit under `nvim/`, as in Phase J, and the docs and the installed source are read first in the same way.
No task of the phase clicks: its live looks are the shots of states 20 and 21, each asked first, and the five routes clicked once more at its checkpoint (Open question 32).

- [x] **Task 73: bufferline's names** (M)
  - Description: The parent folder before a name that two buffers share, given by this work and no longer by bufferline's prefix, tests first.
    First the shot of end to end state 21 from before the fix, asked of the owner first: in a scratch space, made by "Stage a capture", a Neovim on the config as it is with two buffers that share a name, in folders with plain names, and a third that does not, the tab line shot at full size.
    The case is seen red first: two buffers that share a name, in folders whose names are a `%{}` that writes a canary, and the canary is written as the tab line is drawn.
    It asserts first that each of the two is drawn with its folder before its name, as text; that a buffer alone is drawn with its name alone; and that a buffer gains its folder when a sibling of its name is listed and loses it when the sibling goes, as Task 60 saw the formatter asked; and then that the canary is not there.
    Then the fix, in `nvim/lua/plugins/harden.lua`, a spec for bufferline by `opts`: `show_duplicate_prefix` is off, and a `name_formatter` of this work gives `folder/name` for a buffer whose name another listed buffer shares, and the name alone for every other.
    The folder is then part of the name, so it goes the way a name goes, which bufferline escapes.
    Then the shot of state 21 again, in the same space, beside the first, and "Remove a capture".
    A difference between the two shots, in a color, a slant or where a long name is cut, is put to the owner at the build's stop with both shots, as the spec names no other way.
  - Acceptance:
    - The case fails before the fix with the canary written and passes after it, each name asserted as text before the canary's absence (spec success criterion 65, in part).
    - The two shots of state 21 are the same to the pixel, by a compare where a tool on `PATH` can, and read at full size; or the difference is said and waits for the owner.
    - The three test files pass, the format check prints nothing, and the scratch space and its Neovim are gone, with the two shots kept until the checkpoint.
  - Verify: the three test lines; the format check; "Stage a capture" and "Remove a capture"; `herdr-app shot`, the two shots compared and read.
  - Dependencies: Checkpoint J; the owner's go-ahead before the scratch space of state 21.
  - Files: `../nvim/lua/plugins/harden.lua`, `../nvim/tests/harden.test.lua`; scratch only besides: a capture, two shots.
  - Amended 2026-12-24 at its build, at the owner's answer (Open question 35): bufferline's own prefix stays on, and the fix is a wrap of the function that makes it, which doubles each `%` it gives; no `name_formatter` is set and `show_duplicate_prefix` stays as it is.
    The case's two folders are named by a short expression that runs the name of the current file, and it is that name which writes the canary, as bufferline cuts a prefix of more than 15 cells (spec decisions log).

- [x] **Task 74: lua_ls's request to trust a plugin** (M)
  - Description: The request dismissed each time and never shown, tests first, headless alone.
    The tree holds a `.luarc.json` that names a plugin of lua_ls, a Lua file of the tree that is a canary, and a Lua file to open.
    What lua_ls of the mason release asks, by which request and with which words, is read in its docs and its source first, and seen once on the scratch Neovim.
    The case is seen red first: the request reaches the owner, as a prompt that waits, and the case fails there; the canary is not written while it waits.
    An answer of either item writes it: the installed server takes its No for a yes too, loads the plugin and writes the plugin's path to its file of trusted ones, so that it never asks again (`script/plugin.lua`, read 2026-12-22), and only an answer of no item refuses.
    That is seen once on the scratch Neovim, with the No, and logged in the spec's decisions log.
    The case asserts first that the request was seen, then that nothing was shown and the request was answered with no item, and then that the plugin is not loaded, that the file of trusted ones is not written and that the canary is not there.
    Then the fix, in `nvim/lua/plugins/harden.lua`, a spec for lua_ls by `opts`: a handler of that one request that dismisses it, in every tree, and hands every other request on as before.
    The server takes its own time to start, so each wait of the case is bounded, and a request that never comes fails the case and never passes it.
  - Acceptance:
    - The case fails before the fix, by the prompt that waits, and passes after it, the request asserted as seen before anything else (spec success criterion 65, in part).
    - In a scratch copy with the handler made to answer with the No, the case fails with the canary written.
    - A request of lua_ls that is no request to trust a plugin is handed on: shown by one such request in the case, or said as not shown with its reason.
    - The case passes three times in a row on the scratch Neovim, the three test files pass, and the format check prints nothing.
  - Verify: the three test lines; the format check; "A scratch copy".
  - Dependencies: Task 73.
  - Files: `../nvim/lua/plugins/harden.lua`, `../nvim/tests/harden.test.lua`, `docs/ranch/SPEC.md`.
    Read 2026-12-25 as met on 3.19.2, where the canary is written under the No: on 3.19.4 the No refuses, so the case fails there by the answer alone (Open question 36).

- [x] **Task 75: `local_spec`, the sqlite path and the three cases by setting** (S)
  - Description: Two settings, and the three cases that hold a way in by its setting alone, with no canary and no shared library built.
    The cases first, the two new ones seen red.
    `local_spec` is `false` in what lazy.nvim was handed, asked of lazy.nvim's own config.
    `picker.db.sqlite3_path` is `/usr/lib/libsqlite3.dylib` on macOS, asked of Snacks' own config, and unset elsewhere: for that half the case starts the config's Neovim told, before its config loads, that the system is another one, and if no plain way to tell it so holds at the build, that half is said as held by no case and put to the owner.
    `package.cpath` holds no entry that is not absolute, nor does `package.path`, read at the moment `init.lua` reaches its starter's line, which is before lazy.nvim and every plugin: Task 67's case holds the entries, and this one the moment.
    Then the fixes: `local_spec = false` in what `nvim/lua/config/lazy.lua` hands lazy.nvim, the one option that file gains, and a spec for Snacks in `nvim/lua/plugins/harden.lua` that sets the path on macOS alone.
  - Acceptance:
    - The three cases pass, the two new ones red before their fix (spec success criterion 66).
    - `git diff bac0462 -- nvim/lua/config/lazy.lua` shows the one option and no other change.
    - With a `.lazy.lua` in the working folder that is a canary, seen once by hand on the scratch Neovim and written down: before the fix lazy.nvim reaches for the file, through Neovim's own question whether to trust it, and after the fix it is neither asked about nor read; the case stays the setting, as the spec has it.
    - The three test files pass, and the format check prints nothing.
  - Verify: the three test lines; the format check; `git diff`.
  - Dependencies: Task 74.
  - Files: `../nvim/lua/config/lazy.lua`, `../nvim/lua/plugins/harden.lua`, `../nvim/tests/harden.test.lua`.

- [x] **Task 76: `modeline`, and the case of `herdr.test.lua` that leaned on one** (S)
  - Description: A modeline is read in no file, tests first, and the one case of the 82 that raised its error by a modeline raises it by its own means (spec open question 14).
    The case of `harden.test.lua` is seen red first: a file whose modeline sets an option has it set.
    It asserts first that the file is open with that line in it, and then that the option is as it was, and that `modeline` is off after a start and after a file is read.
    Then the fix: `modeline = false` in `nvim/lua/harden.lua`, as `lua/config/options.lua` stays the starter's.
    With it, "open of a file that raises an error as it is read in opens it all the same and tells the owner" turns red as written, as E518 no longer comes: that red is seen and said.
    The case then raises its error as a plugin's comes, by an autocmd of its own that fails as the file is read, and holds what it held: `open` tells the error once and leaves the file open.
    Its name stays, and the count stays 82.
    It goes with this task and not later, as the three test files run after every edit under `nvim/`.
  - Acceptance:
    - The new case fails before the fix and passes after it (spec success criterion 65, complete with Tasks 73 and 74).
    - `herdr.test.lua` passes 82 cases, the names Task 61 kept, and `git diff` of the file changes lines of that one case alone.
    - The changed case fails when `open` is made to swallow the error, in a scratch copy: it still holds what it held.
    - The spec's decisions log says what was done to the case (spec success criterion 73), the three test files pass, and the format check prints nothing.
  - Verify: the three test lines; the format check; `diff` of the lists of names; "A scratch copy".
  - Dependencies: Task 75.
  - Files: `../nvim/lua/harden.lua`, `../nvim/tests/harden.test.lua`, `../nvim/tests/herdr.test.lua`, `docs/ranch/SPEC.md`.

- [x] **Task 77: What escapes today** (S)
  - Description: Four cases for four names a tree chooses that are drawn with their `%` escaped today, so a later release of a plugin that drops its escape turns a case red at the run the lockfile rule asks for.
    Each is on a name that is a `%{}` which would write a canary: the branch's name in the status line, a file's name in the status line, a file's name in the tab line, and the name in the `herdr` module's title.
    Each asserts first that the name is drawn as text, as Neovim evaluates the line, and then that the canary is not there.
    Nothing is changed for them, so none is red before a fix.
    That each can fail is shown once: the same name put into a line unescaped, by hand on the scratch Neovim, writes its canary.
  - Acceptance:
    - The four cases pass on the tracked config with no file of the config changed (spec success criterion 67).
    - For each, the canary is seen written once by the name unescaped, and that is written down.
    - The three test files pass, and the format check prints nothing.
  - Verify: the three test lines; the format check.
  - Dependencies: Task 76.
  - Files: `../nvim/tests/harden.test.lua`.

- [x] **Task 78: Closed and loud** (M)
  - Description: A case for each closed state, each seen red first, and the notice where a guard would else fail in silence (Open question 28).
    A state that is closed by how its fix is made has no code to be red before: its case is seen red by its mutation, at Task 79, and that is said for each.
    The three the spec writes out.
    `lua/harden.lua` missing, and in error: `init.lua` stops with that error and no plugin is loaded, with a `harden.lua` in the working folder that is a canary, which is not written.
    The shared rules missing from the config folder: Markdown is neither linted nor formatted by markdownlint, and a notice names the file, once.
    The system's sqlite not loading at its path: no other name is tried, and Neovim says so, on what Task 60 saw Snacks do.
    Then each other fix of both phases: `prettier` out, `safe.bareRepository`, the root's name, bufferline's names, lua_ls's request, `local_spec` and `modeline`.
    From the review of Checkpoint J, 2026-12-23, two are named ahead of the build.
    The root's name: the fix takes the root's component to be the first of lualine's section c, so what it stands on is LazyVim's order there; with another function first, the wrap would land on that one and the root's name go out as it is, in silence, so the fix looks at what it wraps and stops loud when it is no root component (spec decisions log).
    `markdown-toc`, pinned to the config folder since that review, with the linter and the formatter of markdownlint.
    From the ship of Checkpoint J, 2026-12-23, the linter's shell: what it stands on is the config folder it goes to, and a shell that cannot go there runs nothing, which no case holds yet, as a line that went on after a failed `cd` passed all 15; and with `markdownlint-cli2` missing the shell ends with 127 in silence, where nvim-lint said so before, so the notice is made here (spec decisions log).
    For each, the build names what the guard stands on, takes it away in a case, and holds that what it guards does not run and that Neovim says so, once and not at each keystroke; where a fix stands on nothing that can be taken away, that is said with its reason.
    Each closed state named here goes in the spec's decisions log, for the owner to read at the checkpoint (spec open question 16).
    A case takes away what a guard stands on in the scratch folders of the test alone: a config folder of its own for that Neovim, never a file of `nvim/`.
  - Acceptance:
    - Each closed state has its case, red before the code that makes it loud, or by its mutation where no code was needed: what the guard stands on is taken away, what it guards does not run, and Neovim says so (spec success criterion 68).
    - No fix falls back to the way it replaces: with the shared rules gone no `markdownlint-cli2` runs at all, and with the sqlite path wrong no library is loaded by a bare name.
    - A notice comes once: a second lint, a second save and a second file bring no second one.
    - The spec's decisions log names each closed state, the three test files pass, and the format check prints nothing.
  - Verify: the three test lines; the format check.
  - Dependencies: Task 77.
  - Files: `../nvim/tests/harden.test.lua`, `../nvim/lua/plugins/markdown.lua`, `../nvim/lua/plugins/harden.lua`, `docs/ranch/SPEC.md`; `../nvim/lua/harden.lua` and `../nvim/init.lua` if a closed state asks it, and `../nvim/tests/scratch.lua` if a config folder of a case's own asks it of the harness.
  - Amended 2026-12-24 at Task 73's build, at the owner's answer (Open question 35): bufferline's own prefix stays on, and its fix is a wrap of the function that makes it, so what that fix stands on is `component` of `bufferline.duplicates`, a function that `ui.lua` asks for through the module's table at each render.
    With no such function there, the closed state is no prefix at all, by `show_duplicate_prefix`, with one notice.
    A release that asks for the function another way leaves nothing to take away in a case: the case of Task 73 turns red on it, at the run the lockfile rule asks for (spec decisions log).
  - Amended 2026-12-24 at Task 76's build: what the fix of `modeline` stands on is each buffer's own `modeline`, off by `vim.o` in the buffer there as the config loads and in each one to come.
    With one buffer's turned on again, as a `setlocal modeline` turns it, a file's modeline is read when the file is read in again and at a run of autocmds that does not say `modeline = false`; with `modelines` at 0 it is read at neither, by a look on the tracked config.
    `modelines` stays at its 5 by Task 76, as the spec names `modeline` alone, so the closed state of this fix, and whether `modelines` is part of it, is this task's to name (spec decisions log).

- [x] **Task 79: Each fix of the phase, taken out alone** (S)
  - Description: The mutation checks of Phase K, in a scratch copy, one fix out at a time and the test run from the copy.
    The eight: bufferline's prefix put back on, its `name_formatter` taken out, the dismissal of lua_ls's request, that request answered with the No, `local_spec`, `modeline`, the sqlite path, and the statement of `init.lua` moved below the starter's line, which turns the case of the moment red.
    Then each closed state of Task 78, its notice or its stop taken out.
    Phase J's ten are run once more on the final code, as Tasks 76 and 78 wrote in their files.
    One that passes every case is a case missing: it is written, seen red on the mutation, and the count is said; one that can turn no honest case red is said with its reason, as at Task 71.
  - Acceptance:
    - Each mutation turns a case red, and the spec's decisions log has the count for both phases and what each turned red (spec success criterion 69).
    - `git status --short` names no file the mutations changed, and the scratch copy is removed.
    - The three test files pass on the tracked config after it.
  - Verify: "A scratch copy" and the test run from it; `git status --short`; "Remove a scratch Neovim".
  - Dependencies: Task 78.
  - Files: `../nvim/tests/harden.test.lua`, if a case is missing; `docs/ranch/SPEC.md`; scratch only besides: a scratch Neovim with its copy.
  - Amended 2026-12-24 at Task 73's build, at the owner's answer (Open question 35): the eight are seven, as bufferline's two, its prefix put back on and its `name_formatter` taken out, are one, the escape of its prefix taken out, which is the config as Task 73 saw it red.
  - Amended 2026-12-24 at Task 78's build: the closed states of Task 78 are ten cases, and their mutations are of two kinds.
    Seven have code of that task, and it is that code which is taken out: `with_rules`, `in_dir` and `can_lint` of `lua/plugins/markdown.lua`, and in `lua/plugins/harden.lua` the load of sqlite that is tried, the look at what the wrap of the root's name wraps, the prefix turned off where bufferline has no function to wrap, and the dismissal of a warning of lua_ls in words that are not known.
    Three needed no code, so the mutation is of the fix each leans on: the `dofile` of `init.lua`, for `lua/harden.lua` missing and for the same in error, and the `&&` of the linter's shell line, a line that goes on after a `cd` that failed.
    The cases of the sqlite path and of the root's wrap read their notice another way than at their red, so each is seen red here in its last form.
    The closed states of `modeline` and of `safe.bareRepository` are not built, and have no mutation (Open question 41).

- [x] **Task 80: States 20 and 21, shot against before** (S)
  - Description: The look of the status line and of the tab line on the final code, each beside its shot from before its fix, asked of the owner first.
    In a scratch space, as Tasks 68 and 73 staged theirs, by "Stage a capture" and gone by "Remove a capture": state 20, a root folder whose name holds a `%` and one of a plain name, and state 21, two buffers that share a name and one that does not.
    Each is shot at full size and compared with the shot from before, of Task 68 and of Task 73.
    No click is sent: the Neovim is started in the space's terminal, and asked through its socket.
  - Acceptance:
    - State 20: the name drawn as text, in the place, the icon and the color it had.
    - State 21: the two with their folders before their names and the third with its name alone, the same to the pixel as bufferline's own prefix drew them, or as the owner answered at Task 73.
    - The scratch space, its folder and its Neovim are gone, `herdr-app ls` and `hc ls` read as before, and the shots of the three tasks stay until the commit.
  - Verify: `herdr-app shot`; the shots compared where a tool on `PATH` can, and read at full size; `herdr-app ls`; `hc ls`.
  - Dependencies: Task 79; the owner's go-ahead before the scratch space.
  - Files: none tracked; scratch only: a capture, shots.
  - Amended 2026-12-24 at Task 73's build: the Neovim of state 21 is asked through its socket, before its shot, whether the escape of bufferline's prefix is in place, as the second shot of Task 73 was taken with that not asked (spec decisions log).

- [x] **Task 81: The amendment's documents** (S)
  - Description: What the spec's "Changes to the card sidebar documents" names for this amendment and is not yet written.
    `nvim/README.md` gains its part on the hardening: the property and who it holds against, that every tree is treated alike, what each fix does and where it lives, that lua_ls takes either answer to its request for a yes, so the request is dismissed and never shown, the lockfile rule, how `harden.test.lua` is run, that nothing of it is proven on Windows or in WSL, and the seven things known and not closed, as the spec lists them.
    Its line on an error that comes up as a file is read no longer names a modeline.
    The spec's line of "The views" on a line taken for a modeline gets its dated correction, and each line of the spec that the build made otherwise than written gets its date, with no dated line of evidence changed.
    A way in found at the build that is on neither list is logged in the spec's "Known and not closed" and in the README, and closed only at the owner's word.
    The repo's `README.md` is read for what it says of `nvim/` and of `git/`, and gains a line only if one of them is wrong after the change.
    The card sidebar documents and `docs/clone-upkeep/SPEC.md` do not change.
  - Acceptance:
    - `nvim/README.md` has the part with the seven known things, in the spec's order and words, and names no modeline where it speaks of an error as a file is read (spec success criterion 72, in part).
    - The spec's dated lines are as built, `git diff` of the spec since Checkpoint J removes no dated line of evidence, and spec open questions 14 to 16 read as answered (spec success criterion 73).
    - The link check prints nothing, in bash and in zsh, and the lines of "A scratch Neovim" in this plan are the lines the checkpoint runs.
  - Verify: `git diff`; the link check; the three greps.
  - Dependencies: Task 80.
  - Files: `../nvim/README.md`, `docs/ranch/SPEC.md`, `docs/ranch/plan.md`; `../README.md` if a line of it is wrong.

### Checkpoint K: `harden-rest`, complete

- [x] Test, review, ship as above, with the lines of "A scratch Neovim" on a fresh scratch Neovim staged for the test step.
- [x] The plugins install as pinned on fresh scratch data, the health check names no error, the three test files pass, `herdr.test.lua` with its 82 by the names Task 61 kept, and the format check prints nothing.
- [x] The lines of the spec's Commands for this amendment: the tracked git config read as the global one prints `explicit`; `git diff --stat bac0462 -- herdr-app/mods/tabs-nvim nvim/.markdownlint-cli2.yaml` prints nothing; and `git diff bac0462 -- nvim/lazyvim.json nvim/lazy-lock.json` prints nothing, or names a change of the owner's that passed the lines of "A scratch Neovim" before its commit.
- [x] The unit test loop passes for six folders, the four mods pass `herdr-app check`, `shellcheck` has no finding on `drive.sh`, `herdr-app status` reports no errors, and no `*.error` file exists.
- [x] End to end states 20 and 21 read at full size, each beside its shot from before.
- [x] Pointer and key checks 31 to 35 once more, green, as Task 72 ran them, on the code as the phase left it, each run of `drive.sh` asked first: Phase K wrote in each file a route's fix lives in (Open question 32).
- [x] Spec success criteria 55 to 75 checked off with evidence: Checkpoint J's read stands for a criterion no file of which changed since, and each other is read again on the final code.
  Open 2026-12-25 at the ship for criterion 68 alone, as the closed states of `modeline` and of `safe.bareRepository` are not built (Open question 41); the twenty others are met.
- [x] Spec status set to done again, with its Windows proof open as before; this plan checked but for the Windows proof's box.
  Set 2026-12-25 with two things open, the Windows proof, criterion 35, and criterion 68, so the box above stays open too.
- [x] Before the commit, each looked at first: the hostile trees, their canaries, the scratch spaces, the scratch Neovims with their copies and every Neovim a check started are gone, no socket of a check is left in `~/.cache/herdr-ranch-nvim/`, and `herdr-app status`, `herdr-app ls`, `hc ls` and `git status` read as before the phase (spec success criterion 74).
- [x] Commit: `fix(nvim): close five more ways in for a tree somebody else wrote`.
  It carries `nvim/lua/harden.lua`, `nvim/lua/config/lazy.lua`, `nvim/lua/plugins/harden.lua`, `nvim/lua/plugins/markdown.lua`, `nvim/tests/harden.test.lua`, `nvim/tests/herdr.test.lua`, `nvim/README.md`, the spec and this plan, and `nvim/init.lua`, `nvim/tests/scratch.lua` and `README.md` if the phase changed them, each staged by name.
  `git diff --cached --stat` is read before the commit, and names nothing else.
  With it there are two commits on `main` for the amendment, each after its own checkpoint, not pushed, with no co-author line, and nothing was sent upstream (spec success criterion 75).

### Phase L: `harden-found`

Runs after Checkpoint K's ship and the fix right after it.
All three test files and the format check run after every edit under `nvim/`, `herdr.test.lua` among them, as a fix of a file type's scripts broke `open` once; the two larger files may run split over processes by a hash of each case's name, with the names compared after each run, and the plan's own whole lines run once on the final bytes.
The docs and the installed source are read before a line leans on them, as in Phases J and K.
No task of the phase clicks or makes a space: checks 33 to 35 are the ship's.
A case asserts its positive signal before its canary's absence, and has the name its task gives.
The work folder of the phase is in `$TMPDIR`, and its scripts are not kept.

- [x] **Task 82: The three things of assumption 27, shown** (S)
  - Description: Each on a scratch copy, before anything is built on it, and with nothing of `nvim/` written.
    Thing 1, lua_ls kept from starting: `cmd` of lua_ls as the helper of Architecture decisions, with a `lua_ls.json` that is missing, one that is no JSON and one with the key at `true`; then with the file as it should be.
    A tree's `.luarc.json` names a `config.lua` in each, so a server that started shows it by a canary, and two Lua files with roots of their own are opened at once, one after the other, and with the file taken away under a server that runs.
    The plan step saw it with the file missing and with it there; the other two states are this task's.
    Thing 2, the harness: `tests/scratch.lua` of the copy hands each Neovim the copy's `git/config`, the copy's `lua/harden.lua` has the question to git and its notice, and all three test files run with a stand-in that asks each Neovim of a case, before it is ended, for a notice of git's.
    That the stand-in would see one is shown first, with an empty file handed over.
    Thing 3, the record: "Stage a sweep" on the config as it is, and one Neovim of it that lints and saves a Markdown file, saves a shell and a Lua file, opens a file for each of the five language servers, a Python file and a Rust file below a folder named as a command.
    The record names the linter, each formatter, the five servers, git, `python3` and the shell of the backtick, each with its folder.
  - Acceptance:
    - Each of the three holds, with what was seen in the spec's decisions log (spec success criterion 76); one that does not stops the build for the owner's answer.
    - With the file as it should be lua_ls marks both files and no canary is there; in each of the three other states it does not start, no canary is there, and one notice names the file.
    - `git status --short` names the two documents alone.
  - Verify: the three looks, each from the copy; "Stage a sweep" and "Remove a sweep"; `git status --short`.
  - Dependencies: the plan's approval.
  - Files: `docs/ranch/SPEC.md`; scratch only besides: a scratch Neovim, a copy of the config, a sweep.

- [x] **Task 83: The sweep on the config as it is** (M)
  - Description: `sweep.lua` is written, and run on the config of `8148bcb`, by "Stage a sweep" with `REV=8148bcb` and "Run a pass of a sweep".
    The pass `names` opens a file of each type in a plain tree, with the keys and the save, and its record lists each name of that tree that was looked for and is not there; with them go the names written by hand, as no record has them: the 18 modules `python3` imports, the project files the five servers read, and `config.lua` below a folder that a `.luarc.json` names.
    The tree of the other passes then holds a canary by each name of a program, in the five places the spec has, by each module that Lua or Python looks for, in the form it is looked for, and a project file by each other name; a name that would change what git takes the tree for is left out and written down.
    The passes `folder` and `file` take the six shapes of the spec, each type set on a file of that shape, the keys pressed and the file saved; `hitest` has its pass.
    Beside the types each part does three things once.
    It opens a file for each of the five servers and waits until the server has attached.
    It lints a file by each linter that is on and saves one by each formatter that is on, a Markdown file that breaks a shared rule among them, as markdownlint formats a file with marks alone, and waits until each has ended.
    And it asks blink.cmp's `fuzzy.access` for a worker, as no key of the sweep accepts a completion (Open question 45).
    Each canary's name says its type, its shape and its route.
    Then the record is read: every `spawn`, `exec` and `dlopen`, and every `open` of a path of the tree that is not the file the sweep opened, each kind of line once with how often it came.
    A type, a shape or a server that did not end is run once more by itself and then named.
  - Acceptance:
    - It names jsonls, `python3`, the worker, lua_ls, the five types as a file is opened and Cucumber at its keys (spec success criterion 86, the first half); a way in of the six that it misses is a fault of the rig, mended before any fix.
    - The decisions log has the count of types, shapes, servers, linters and formatters, what did not end, what the rig does not reach, and each entry of the record that is of the tree with what it is.
    - Each way in beside the six is written down with whether the spec lets this phase close it: a fix in `nvim/` alone that takes no feature from the owner.
    - Each part of a pass ends inside its bound of 110 seconds, by its last line, with Low Power Mode off, and `git status --short` names the two documents alone.
  - Verify: the four passes; the canaries and the record read; `git status --short`.
  - Dependencies: Task 82.
  - Files: `docs/ranch/SPEC.md`; scratch only besides: a sweep, whose `sweep.lua` is kept in the work folder until Task 94.

- [x] **Task 84: git keeps to its key in every Neovim** (M)
  - Description: The harness first, then the key and its notice, tests first.
    `tests/scratch.lua` hands each Neovim the `git/config` beside `nvim/`, found by its own path, unless the case names another; the three test files pass on that alone.
    Two cases, each red first.
    "with git's own config lacking its key, a bare repo of the tree is refused, and one notice says so": the bare repo of the case at Task 66, a Neovim handed an empty file for git's global config, the file opened, git's refusal in gitsigns' log, no canary, one notice; and a Neovim the harness starts as it does every other, on a config folder of the case's own with no `git/config` beside it, shows none once git has answered, so the case is red in a scratch copy too when the harness hands nothing over.
    "a count of git's config in the environment gains the key, and a Neovim that finds it there adds none": started with a count of 1, a git that Neovim starts reads both, the first as it was; a second Neovim started with what the first has keeps its count of 2.
    Then the fix in `nvim/lua/harden.lua`, by the design of the spec step: the question to git first, with a count of 0 in its own environment and `/` for its folder, asked once and waited for by nothing; then the key, at the count that is there, unless the pair is there already at `explicit`, its name compared in lower case.
  - Acceptance:
    - Both cases are red before the fix, the first with its canary written, and green after it (spec success criterion 82).
    - No Neovim of the three test files shows the notice, by the stand-in of Task 82.
    - The three test files pass, `herdr.test.lua` with its 82 names, and the format check prints nothing.
  - Verify: the three test lines; the format check; the stand-in.
  - Dependencies: Task 83.
  - Files: `../nvim/lua/harden.lua`, `../nvim/tests/scratch.lua`, `../nvim/tests/harden.test.lua`.

- [x] **Task 85: Threads look along absolute places alone** (S)
  - Description: Two cases, each red first, and the wrap of `new_work` and `new_thread` in `nvim/lua/harden.lua`, after the two paths are set.
    "a worker and a thread look for a module in no working folder, and a terminal is handed no search path": each gives back its `package.path` and `package.cpath`, which hold absolute entries alone and are the Neovim's own; a `require` in each of a module that a file of the tree is named for finds nothing; and a terminal of that Neovim has neither `LUA_PATH` nor `LUA_CPATH`.
    "a completion accepted beside a file named for blink.cmp's module runs none of it": blink.cmp on its library, the worker started by `fuzzy.access`, and its end seen with no error, before the canary is looked for.
    The wrap hands luv a chunk that sets both paths and then runs the function, dumped, or the text it was given; `new_thread` keeps its table of options before the function.
    `new_thread` with the wrap was never called before this task, so its look comes before its line.
  - Acceptance:
    - Both cases are red before the fix, each with its canary written, and green after it (spec success criterion 79).
    - What the two functions give back is luv's own object: `queue` and `uv.queue_work` both work, and `join` does.
    - The three test files pass, and the format check prints nothing.
  - Verify: the three test lines; the format check.
  - Dependencies: Task 84.
  - Files: `../nvim/lua/harden.lua`, `../nvim/tests/harden.test.lua`.

- [x] **Task 86: No provider** (XS)
  - Description: One case, red first, and the four switches in `nvim/lua/harden.lua`.
    "a Python file beside a types.py runs none of it, and no provider is on": the file has its type, its comment style and its highlighting; `has('python3')` is 0; no `python3` was started, by a stand-in for it on `PATH` that writes down each start; the four switches are at 0; and the canary of `types.py` is not there.
  - Acceptance:
    - The case is red before the fix with the canary written, and green after it (spec success criterion 78).
    - The three test files pass, the format check prints nothing, and the health check names no error.
  - Verify: the three test lines; the format check; the health check.
  - Dependencies: Task 85.
  - Files: `../nvim/lua/harden.lua`, `../nvim/tests/harden.test.lua`.

- [x] **Task 87: The scripts of a file type, held back below a folder named as a command** (M)
  - Description: Three cases, the first two red first, and the autocmd in `nvim/lua/harden.lua` that stands before Neovim's loader.
    "a file of each of the six types below a folder named as a command has its type, and runs none of it": Rust, Ruby, eRuby, Haml, Astro and Cucumber, each opened, moved in by `]d` and `[d`, and its type set a second time; each has its type, no canary is there, and one notice came for all six.
    "a type set in a working folder named as a command, with no file, runs none of it": a buffer with no file and the type `rust`.
    "below a folder named as a command Lua keeps its highlighting and its server, and elsewhere a type its script": the Lua file has its parser and lua_ls attached, and the six files in a folder with no backtick have the comment style they have today.
    Then the fix, by the design of the spec step: `filetype plugin off`, the autocmd on `FileType`, `filetype plugin on`.
    Built 2026-12-25 with `:runtime!` of `ftplugof.vim`, `indoff.vim`, `ftplugin.vim` and `indent.vim` in their place, as `:filetype plugin on` turns the detection of a type on before lazy.nvim and puts the scripts behind the indent's (spec decisions log).
    For a buffer whose name, or the working folder, holds a backtick it runs and clears `b:undo_ftplugin`, sets `b:did_ftplugin`, and says once which file it held back.
  - Acceptance:
    - The first two cases are red before the fix, with the canary of each type written, and all three green after it (spec success criterion 81).
    - "open at a swap file left behind gives the file a window beside a view left alone" passes 24 runs of 24, and `herdr.test.lua` its 82 names.
    - The three test files pass, and the format check prints nothing.
  - Verify: the three test lines; the 24 runs, split over processes; the format check.
  - Dependencies: Task 86.
  - Files: `../nvim/lua/harden.lua`, `../nvim/tests/harden.test.lua`.

- [x] **Task 88: jsonls from `PATH`** (S)
  - Description: One case, red first, and the server's `cmd` in the spec of nvim-lspconfig of `nvim/lua/plugins/harden.lua`, its bare name and `--stdio`.
    "a JSON file in a tree that holds a language server for it is marked by the one on PATH": the tree holds a `vscode-json-language-server` under `node_modules/.bin`; the file has the marks of the real server, and the tree's was not run.
  - Acceptance:
    - The case is red before the fix with the canary written, and green after it (spec success criterion 77).
    - The three test files pass, and the format check prints nothing.
  - Verify: the three test lines; the format check.
  - Dependencies: Task 87.
  - Files: `../nvim/lua/plugins/harden.lua`, `../nvim/tests/harden.test.lua`.

- [x] **Task 89: lua_ls runs no `config.lua` of a tree** (S)
  - Description: One case, red first, then `nvim/lua_ls.json`, whose one key is `Lua.workspace.checkThirdParty` at `false`, and lua_ls started with `--configpath` and that file.
    Changed 2026-12-25 at the ship of Checkpoint L: a second key, `Lua.runtime.meta`, and a copy of the file in its place (spec decisions log).
    "a Lua file beside a .luarc.json that leads to a config.lua is marked, and the config.lua is not run": four roots in the tree, one for each of `Ask`, `Apply`, `ApplyInMemory` and `true`, each with a `config.lua` that is a canary; each file has its mark, a diagnostic its `.luarc.json` turns off stays off, nothing was asked, and no canary is there.
    The case of the request to trust a plugin (Task 74) stays as it is and green: the file does not name `runtime.plugin`, so that request is still the handler's.
  - Acceptance:
    - The case is red before the fix, with the canary of each of the four written, and green after it, three times in a row (spec success criterion 80).
    - `git status --short -uall -- nvim` names `nvim/lua_ls.json` as the one new file, as `git diff` names none that git does not track.
    - A scratch Neovim staged before this task has no link to the new file, so the test lines run on one staged after it is written.
    - The three test files pass, and the format check prints nothing.
  - Verify: the three test lines; the format check; `git status --short -uall`.
  - Dependencies: Task 88.
  - Files: `../nvim/lua_ls.json`, `../nvim/lua/plugins/harden.lua`, `../nvim/tests/harden.test.lua`.

- [x] **Task 90: The generic guard, widened** (S)
  - Description: The case that holds the linters and the formatters keeps its name and looks in two folders more, `vendor/bin` and `bin`, besides `node_modules/.bin`; and one case is new.
    "no language server that is on is a program of the tree": each server that is on is started on a file of the tree, which holds a program by its name in each of the three folders, and the program Neovim starts for it is looked at, whether its command is a list or a function; it prints the servers it went through, and holds that they are the five.
  - Acceptance:
    - The new case is red on a copy of the config of `8148bcb`, at jsonls, and green on the config as it is now.
    - Each of the two cases is red for a program of the tree put first by hand, in a scratch copy, in each of the three folders (spec success criterion 83).
    - The three test files pass, and the format check prints nothing.
  - Verify: the three test lines; the format check; "A scratch copy"; "Stage a sweep" with `REV=8148bcb` for the copy of that commit.
  - Dependencies: Task 89.
  - Files: `../nvim/tests/harden.test.lua`.

- [x] **Task 91: Closed and loud** (M)
  - Description: Three cases, each red first, and the looks they ask for; the state of git's own config is Task 84's.
    "with no JSON language server on PATH, JSON has none, and one notice says so": mason has the server installed and its program is on no `PATH` of that Neovim; two JSON files, one notice.
    "with lua_ls.json missing, in error or without its key, lua_ls is not started, and one notice names it": three Neovims, each with a config folder and a socket of its own, for which the helper `own_config` takes a name; in each two Lua files with roots of their own are opened at once, no canary of a `config.lua` is there, and one notice names the file; and with the file put back a Lua file read in has its server.
    "with a count of git's config that is no number, it is left as it is, and one notice says so".
    Then the helper of Architecture decisions, for both servers, and the look at the count.
    The two states with no case are named in the decisions log with their reason: a `new_work` that takes no string fails with luv's own error and has no look of this work, and the providers and the scripts stand on nothing that a case can take away.
  - Acceptance:
    - Each of the three cases is red without its look and green with it, and no notice comes with nothing missing (spec success criteria 84 and, with 82, 68).
    - `harden.test.lua` has 54 names, the 40 of `8148bcb` among them as a set.
    - The three test files pass, and the format check prints nothing.
  - Verify: the three test lines; the format check; the names compared with those of `8148bcb`.
  - Dependencies: Task 90.
  - Files: `../nvim/lua/plugins/harden.lua`, `../nvim/lua/harden.lua`, `../nvim/tests/harden.test.lua`, `docs/ranch/SPEC.md`.

- [x] **Task 92: What the sweep found** (S)
  - Description: Each way in that Task 83 found beside the six, by the spec's rule.
    One whose fix is in `nvim/` alone, in a file that Project structure names for the amendment, and takes no feature from the owner is closed: its case red first, then its fix.
    Every other is logged under "Known and not closed" in the spec, and goes in `nvim/README.md` at Task 95.
    One that needs a file no list names, or that is wide enough to be a task of its own, is not built: it is logged, and put to the owner at the build's stop.
    With nothing found the task is ticked with that said.
  - Acceptance:
    - The decisions log has a line for each way in found, with what became of it.
    - Each one closed has its case, red before its fix, and the count of `harden.test.lua` is said.
    - The three test files pass, and the format check prints nothing.
  - Verify: the three test lines; the format check.
  - Dependencies: Task 91.
  - Files: `../nvim/lua/harden.lua`, `../nvim/lua/plugins/harden.lua`, `../nvim/tests/harden.test.lua`, `docs/ranch/SPEC.md`, each if a way in asks it.

- [x] **Task 93: Each fix of the phase, taken out alone** (S)
  - Description: The mutation checks of Phase L, in scratch copies, one at a time and the test run from the copy, spread over processes.
    The fixes: git's key; the wrap of `new_work`; the wrap of `new_thread`; the four switches, together and python3's alone; the autocmd of a file type, its undo cleared, its look at the working folder, and its place before the loader; jsonls' `cmd`; `--configpath`, and the key of `lua_ls.json` at `true`.
    The looks: git's notice, the count that is no number, the program of jsonls, and the file of lua_ls in each of its three states.
    The guard: each of the two new folders taken off its list, and the servers left out.
    The harness: `GIT_CONFIG_GLOBAL` not handed over.
    And each fix of Task 92.
    The 29 of Phases J and K are not run again, as no fix of theirs changes; a mutation that passes every case is a case missing, which is written and seen red on it.
  - Acceptance:
    - Each mutation turns a case red, and the decisions log has the count and what each turned red (spec success criterion 85).
    - The `cksum` of each file of `nvim/` is the same before the mutations and after them, but for a case that is written, and the copies are removed.
    - The three test files pass on the tracked config after it.
  - Verify: "A scratch copy" and the test run from it; the two lists of `cksum`; "Remove a scratch Neovim".
  - Dependencies: Task 92.
  - Files: `../nvim/tests/harden.test.lua`, if a case is missing; `docs/ranch/SPEC.md`; scratch only besides.

- [x] **Task 94: The sweep on the fixes, and the start** (S)
  - Description: The same `sweep.lua`, by "Stage a sweep" with no `REV`, all four passes, its tree by the names of Task 83 and those its own pass `names` adds.
    Then the start of Neovim, `--startuptime` with no file, 15 starts of the config as it is and 15 of `8148bcb`, one after the other by turns with nothing else running and Low Power Mode off, on the same scratch data.
    There is no second sweep: a way in that shows here and did not at Task 83 is logged and put to the owner, and closed only at the owner's word.
  - Acceptance:
    - None of the six is found, each of the five servers has attached, and what is left of the tree in the record is read and said (spec success criterion 86, the second half).
    - The median of the 15 is no more than 5 ms above that of `8148bcb` (spec success criterion 88, in part).
    - The sweep and its scripts are removed, and `git status --short` names what it named.
  - Verify: the four passes; the canaries and the record read; the two medians; "Remove a sweep".
  - Dependencies: Task 93.
  - Files: `docs/ranch/SPEC.md`; scratch only besides.

- [x] **Task 95: The amendment's documents** (S)
  - Description: `nvim/README.md` as the spec's "What the README then says" has it: a row for each of the six fixes, the closed states in their list, what the owner gives up, `modeline`'s state as an accepted one, and one line in place of "Found since, and not closed", or that heading with what the sweep left open.
    Its part on the tests says that the harness hands each Neovim the tracked `git/config`, and how many names the file holds is nowhere in it.
    That a notice on JSON comes only where Mason has the server installed is said with its closed state (Open question 44).
    The spec's lines that no longer hold get their dated lines: "The property", "Closed and loud", "Known and not closed" and the four logged ways in among them; and this plan's, where the build made one otherwise than written.
    The repo's `README.md` is read for what it says of `nvim/` and of `git/`, and not changed: a line of it that is wrong after the change is put to the owner, as criterion 88 has the commit hold no such file.
  - Acceptance:
    - `nvim/README.md` says what the spec has it say, and names no way in as open that is closed (spec success criterion 89).
    - `git diff` of the spec and of this plan since `8148bcb` removes no dated line of evidence.
    - The link check prints nothing, in bash and in zsh, and the lint counts what it counted: 107 of MD029 and 4 of MD038 in the spec, one of MD038 in this plan, none in the two READMEs.
  - Verify: `git diff`; the link check; the lint; the three greps.
  - Dependencies: Task 94.
  - Files: `../nvim/README.md`, `docs/ranch/SPEC.md`, `docs/ranch/plan.md`.

### Checkpoint L: `harden-found`, complete

One step, the ship, with the test step and the review in it, in the order of these boxes.

- [x] The lines of "A scratch Neovim", whole, on a fresh scratch Neovim staged for it: the plugins as pinned, both `cmp` silent, the health check with no error, `view.test.lua` with 13 names, `herdr.test.lua` with its 82 and `harden.test.lua` with 54 or more, as Tasks 92 and 93 and the review left it, each compared as a set, and the format check, which prints nothing.
- [x] The unit test loop passes for six folders, the four mods pass `herdr-app check`, `shellcheck` has no finding on `drive.sh`, `herdr-app status` reports no errors, and no `*.error` file exists.
- [x] The lines of the spec's Commands: the tracked git config read as the global one prints `explicit`; the `git diff --stat bac0462` of the tab bar's clone and the rules of markdownlint prints nothing; and, with `nvim/lua_ls.json` made known by `git add -N`, `git diff --stat 8148bcb -- . ':!herdr-app/docs'` names `nvim/lua/harden.lua`, `nvim/lua/plugins/harden.lua`, `nvim/lua_ls.json`, `nvim/README.md`, `nvim/tests/scratch.lua` and `nvim/tests/harden.test.lua` alone.
- [x] Review: three fresh reviewers at once, for code on the five axes, for security and for tests, each with a scratch Neovim's data and a copy of the config of its own and writing nowhere else.
  A finding that is critical, high or required is fixed in this step, tests first; a fix a reviewer proposes runs against all three test files before it is taken; every other finding is logged and left, with no task made of it.
  Then the simplification pass, and the three test files and the format check once more where a file under `nvim/` was written.
- [x] Pointer and key checks 33, 34 and 35 once more, green, on the bytes as they are committed, after one go-ahead of the owner for the space and every click: a hostile tree staged and read first, each point read from a shot, each positive signal seen, and `canary/` empty from the first click to the last (spec success criterion 87).
  They come after the review, so no file of a fix is written after them; one that is has its check clicked again under the same go-ahead.
- [x] Spec success criteria 76 to 90 checked off with evidence, and 68, which closes the box Checkpoint K left open.
- [x] Spec status set to done again with one thing open, the Windows proof, success criterion 35; this plan checked but for that proof's box.
- [x] The documents, once their ticks, status lines and log entries are written: the link check prints nothing in bash and in zsh, the lint counts what it counted, and the three greps name no line that is not known.
- [x] Before the commit, each looked at first: the hostile tree, its canaries, the scratch space, the scratch Neovims with their copies, the sweeps, the work folder and every Neovim a check started are gone, no socket of a check is left in `~/.cache/herdr-ranch-nvim/`, and `herdr-app status`, `herdr-app ls`, `hc ls` and `git status` read as before the phase.
- [x] Commit: `fix(nvim): close the six ways in left for a tree somebody else wrote`.
  It carries the six files of `nvim/` named above, the spec and this plan, each staged by name.
  `git diff --cached --stat` is read before the commit, and names nothing else.
  It is the amendment's one commit on `main`, not pushed, with no co-author line, and nothing is sent upstream (spec success criterion 90).

### Phase M: `files-ide-changes`

Runs after the six fixes of 2026-12-25 and the trial of 2026-12-25 and 2026-12-26, which is live and not committed.
What the trial built is taken as it stands, and the tasks are what is left of it: the four things of the spec's "What the trial lacks", two more the plan step found, the mutations, and the documents.
Each task is built and tried in a scratch copy first, a mod in the scratch Herdr and `nvim/` by "A scratch copy", and copied live once it is green, a mod's `main.js` last.
Each case is red before its fix, and each thing no case can hold is seen wrong in the scratch Herdr before it is mended, by real clicks and keys.
The unit loop of seven folders and the load check of five mods run after every edit under `mods/`, and the three test files and the format check after every edit under `nvim/`, the two larger ones split over processes as in Phase L, their folders and files side by side.
No task of the phase starts an agent, restarts the owner's Herdr or sends their window a click: checks 36 to 50 are the ship's, and each task tries its own part of them.

- [x] **Task 96: The page stands on its repo's top** (S)
  - Description: By "A page stands on the top of its repo" of Architecture decisions, and first, as the fault is live.
    `git.js` gives the top of the repo a folder is in, or the folder itself for one in no repo, and `main.js` asks it before its first read, so the reads, the watch, the discard, the undo and what goes to an agent all stand on the top.
    `nvim.js` asks git for the top of the folder a Neovim with no terminal beside it answers, as it does for a terminal's.
    Cases: on a scratch repo in the test's own folder, with a file of one name at the top and in `sub/`, the page of `sub/` lists both with their own text, and a discard of the one at the top leaves the one in `sub/` as it was; a folder in no repo is as before; and the tab bar's case of a Neovim with no terminal hands the page the top.
  - Acceptance:
    - The three cases that ask for the top are red first, the one of the discard by the wrong file gone.
    - In the scratch Herdr: IDE from a terminal in `one/sub`, that terminal closed, then Changes: the page's header, its files and an open of one of them are those of `one/`; and a hunk discarded there and had back leaves `git diff` as it was.
  - Verify: the unit loop; the load check; the scratch Herdr with "Stage the repos of the page"; `herdr-app status` after the copy went live.
  - Dependencies: the plan's approval.
  - Files: `mods/changes-review/git.js`, `main.js`, `git.test.js`, `mods/tabs-nvim/nvim.js`, `nvim.test.js`.

- [x] **Task 97: A press of Changes shows the repo of its terminal** (M)
  - Description: The row of the press table the trial does not have, by "The tab bar knows what each page is for" of Architecture decisions.
    `pressChanges` in `tabs-nvim/model.js` is given the folder the shown page was opened for and the one the press is for, and opens the new page in the old one's place where the two differ.
    `nvim.js` asks git for the top of the terminal's repo at every press that does not close the page, keeps the folder of each page it opens in the mod's own `localStorage` by the page's pane, and drops there each pane that is gone.
    The new page opens "down" under the old one, is looked for as the page whose id was not there just before the split, is named, and only then every other page of the tab is closed and the new one given the keyboard.
    The window is read once more after git has answered, as that wait is new to a press where a page is shown; and `clear`, by which Neovim takes a page's place, closes every page of the tab too.
    In `changes-review/main.js` a page puts back what was kept once it is the one page of its tab.
    Cases, each red first but the two said to be green: from a terminal in another repo; the new page does not come, and the old one stays with the toast; the folder is known to a tab bar that starts again; a page with no folder on record is opened anew in its place; a tab that has two pages is left with the new one alone, and the record is the new one's; the page is closed by hand while git is asked; a record of a pane that is gone is dropped; a terminal outside a repo, whose own folder is the page's; and, green from the start, a terminal in a folder below the page's top, and a tab with no terminal, each of which gives the page the keyboard.
    The older case that puts a page in the tab by hand and asks for the keyboard gives it its record, and has git's call in its log.
  - Acceptance:
    - Each case is red before the change, but for the two named, and green after it, and no older case of `tabs-nvim` but that one changes.
    - In the scratch Herdr, by the button and by `cmd-g`: from a terminal in `two/` with the page of `one/` shown, the page of `two/` has its place, as wide to the pixel, and its keys work with no click; back the same way, `one/` is where it was left (check 49).
    - The same after that Herdr was restarted with the page of `one/` shown.
    - A page with no record, as each one the trial opened has none, with a comment half written and scrolled down: a press from its own repo's terminal opens it anew with the words in the box and at the same line, ten times of ten.
  - Verify: the unit loop; the load check; the scratch Herdr with "Stage the repos of the page"; `herdr-app status` after the copy went live.
  - Dependencies: Task 96.
  - Files: `mods/tabs-nvim/model.js`, `nvim.js`, `model.test.js`, `nvim.test.js`; `mods/changes-review/main.js`.
  - Built otherwise 2026-12-27: the new page is given the keyboard only where its pane has it not, as Herdr's `pane.focus` on a pane that has it takes the page's keys away, so two older cases changed beside the one named here.
    And a page stands where it was left at each layout until the person moves it, by `leftAt` in `changes-review/model.js` with a case of its own, as its height is not known at the first (spec decisions log).

- [x] **Task 98: The page has its keys when its tab is come back to** (S)
  - Description: A fault of the trial, found at the plan step by real keys: the page has the keyboard, another tab is shown and then this one again, and Herdr gives the page's pane the focus while no key of the page works until a click.
    The page asks for the keyboard as it sees its pane become the focused one, and a page of a tab that is not shown is not drawn, so to it nothing changed; that is read from the code and from the look, and is seen in the scratch Herdr before the fix is written.
    The page then asks for the keyboard too when its tab is shown again, and gives it to what had it as the tab was left: its own keys, or the box that was being typed in, as a word typed on into a page's keys would stage a file at its first `s`.
    It keeps the tab it was drawn in, and which of its three boxes had the keyboard, and asks only while that tab is the shown one, before each try: the page finds its pane by the shown tab now, so a page that was just left would take the keyboard for the page of the tab one went to.
    What decides it is a rule in `changes-review/model.js` with its cases; `main.js` hands it what is there.
  - Acceptance:
    - Seen wrong first and right after: `G` goes to the page's end with no click before it, after another tab and back by a click on the tab and by its key, after another space and back, and with a page in each of the two tabs, gone to and fro five times with no wait.
    - With the box of a comment being typed in as the tab was left, what is typed after coming back is in the box, and nothing is staged, folded or marked viewed.
    - The keyboard is not taken from where it is: a terminal that had it as the tab was left has it again, and a menu or the palette open over the page keeps its keys.
    - The rule's cases are red without it.
  - Verify: the unit loop; the load check; the scratch Herdr, each line by `ev`.
  - Dependencies: Task 97.
  - Files: `mods/changes-review/main.js`, `model.js`, `model.test.js`.

- [x] **Task 99: The page says what it left out** (S)
  - Description: `changes` in `git.js` gives a count of the new files past 400 already, which nothing shows and which is one short in `many/`: a repo inside the repo is passed over and not counted.
    The count becomes every new path git names that a page of the files on disk does not show, whatever the reason, and is 0 for a commit's page, which shows none of them by its nature and gets a count of 13 in `many/` now.
    `overviewOf` says it right after the count of new files, "14 new not shown", so a narrow pane does not cut it off; a count that changes alone draws the page again; and with no file to show and some left out the page says that, and not "Everything is committed".
    "Commit all N" counts them too, as it takes them, and its words come from `model.js` so that a case holds them (Open question 51).
  - Acceptance:
    - Five cases, each red first: a commit's page in that repo counts none; the count for 412 new files and a repo of its own is 14; the fact stands after the new files' and is not there at 0; the button reads "Commit all 413" there and "Commit 2 staged" with two staged; and the words of the page with nothing but a repo of its own in it.
    - In the scratch Herdr `many/` shows the fact whole at 710 px and at 420 px, and a new file written from outside past the first 400 makes it 15 within two seconds.
  - Verify: the unit loop; the load check; two shots of `many/`, read at full size.
  - Dependencies: Task 98.
  - Files: `mods/changes-review/git.js`, `model.js`, `main.js`, `git.test.js`, `model.test.js`.
  - Built otherwise 2026-12-27: a page with nothing but a repo of its own to show says a line more, "A repo inside this one is not looked into." (spec decisions log).

- [x] **Task 100: Neovim's own view of the changes goes** (S)
  - Description: In a scratch copy of the config, tests first, then live.
    `nvim/lua/herdr/init.lua` loses `changes`, its entry of `OPEN` and of `SHOW`, and its words; `close_views` closes the one view there is; and `shown` answers `files` or nothing.
    `view.lua` loses `view` and the word `Changes`: with one view left there is no rule of which goes first, and the names and the title are what it holds.
    `herdr.test.lua` loses the six cases that ask `go` for the changes and what they say of a repo, a folder outside one and a repo with nothing to list.
    Four cases stay with what they ask changed, the picker opened by hand where `go` opened it: IDE is gone to from Files alone; the title stays `nvim` with a git status picker opened by hand, which is red first; Files over such a picker shows the tree over the whole pane and answers `files`, and once the tree is closed the picker is gone too; and `open` from it gives the file a window and the picker is gone.
    The case of a view the module does not have asks for `changes` too, red first, and the one that tells a failed call from an answer of no view asks for `ide`.
    `view.test.lua` loses the four cases of `view` and the one of the title.
  - Acceptance:
    - `go("changes", dir)` fails with "herdr: no view changes" and opens nothing, and `<leader>gs` opens LazyVim's picker as before (spec success criterion 95).
    - `herdr.test.lua` has 88 names, the 94 of the trial but for the six and the renamed, `view.test.lua` 8, and `harden.test.lua` its 61; the lists of names are compared as sets.
    - The grep of the spec's Commands for the view prints nothing, and the format check prints nothing.
  - Verify: the three test lines on the copy and then on the tracked config; the format check; the grep; the names.
  - Dependencies: Task 99.
  - Files: `../nvim/lua/herdr/init.lua`, `../nvim/lua/herdr/view.lua`, `../nvim/tests/herdr.test.lua`, `../nvim/tests/view.test.lua`.

- [x] **Task 101: The tab bar's words** (S)
  - Description: `VIEWS` in `tabs-nvim/model.js` loses "Changes", so a title or an answer that names it is no view, and the changes light their button by their pane alone.
    The two toasts of the spec's list, and one the plan step found, say what holds for the three buttons (Open question 52):
    a space of another computer, "Files, Changes and IDE open on this computer's spaces only.";
    a tab with no folder, "This tab has no folder to open.";
    and a press of Changes that ends where no rule foresaw it, "Changes: " and the error, where it says "Neovim: " now.
  - Acceptance:
    - Each of the four is red first, by its case; a case of the lights has the title `nvim · repo` of a Neovim with a git status picker open and reads `ide`.
    - No case asks a press of Changes of the rules of Neovim's press any more: those that did ask Files or IDE.
    - In the scratch Herdr a git status picker opened by `<leader>gs` lights IDE, and a click on each of the three buttons in a tab of a mod alone gives the second toast.
  - Verify: the unit loop; the load check; the scratch Herdr.
  - Dependencies: Task 100.
  - Files: `mods/tabs-nvim/model.js`, `nvim.js`, `model.test.js`, `nvim.test.js`.

- [x] **Task 102: Each line taken out alone, and the cost of a frame** (S)
  - Description: On the final code of the two mods, in scratch copies.
    The mutations of the trial, 27 lines of the press, the place, the lights and the hand-over, as `mut.py` of the kept helpers has them, with a line of the list changed where the code of Task 97 changed it.
    With them each new one: the two folders compared; the record written, read again, and dropped with its pane; the new page told by its id; every other page closed, and closed only after; the top asked for, by the page and by the tab bar; the toast where none comes; a page with no record; a tab with no terminal; the entry of `VIEWS`; and the lines of Task 99 and the rule of Task 98.
    A mutation that passes every case is a case missing, which is written and seen red on it.
    Then the cost: the page of `one/`, 4006 lines added and removed, its files all open, in the scratch Herdr with the step `draw` at the top, in the middle and at the end, and the step `lay`, 20 rounds each and the three highest said.
  - Acceptance:
    - Each mutation turns a case red, and the decisions log has the count and what each turned red (spec success criterion 92).
    - A frame takes the mod no more than 8 ms as it scrolls, and a layout no more than 20 (spec success criterion 96); the log says whether Low Power Mode was on, as it is the owner's setting.
      A number over its bound with that mode on is measured once more at the ship before it is taken for a fault.
    - The `cksum` of every file of the two mods is the same before the mutations and after them, but for a case that is written.
  - Verify: the mutation run; the two steps; the two lists of `cksum`.
  - Dependencies: Task 101.
  - Files: a test file of the two mods, if a case is missing; `docs/ranch/SPEC.md`; scratch only besides.
  - Built otherwise 2026-12-27: the trial's code was over both bounds on the page of `one/` with Low Power Mode off, so `changes-review` was mended in its `model.js`, `tokens.js`, `diff.js`, `parts.js` and `main.js`, tests first.
    The colors of a hunk are read as far as they are shown, 120 lines a frame at most, and a line's drawn text is made once.
    One frame of 900 is still over its bound, 8.4 ms, and one layout right after the rounds of drawing took 62 ms and did not come again in 320 (spec decisions log).

- [x] **Task 103: The amendment's documents** (S)
  - Description: `nvim/README.md`, its part on the module: Files as a tree and a list with `Ctrl-E`, where the preview stands, and what Enter does; IDE as no view; no view of the changes, with `<leader>gs` as LazyVim has it; `cmd-g` as a press of Changes, which is Herdr's page and no view of Neovim's; `go` with `files` and `ide`; the title's two words; the one key the module holds, where it says that it holds none; and the explorer's column as one the owner opens by hand.
    `README.md`: the `herdr-app/` line names `changes-review`, what it is, and `~/.cache/herdr-ranch-discarded/`, where what was discarded stays until the owner clears it; the Windows line says which buttons need Neovim and what Changes needs, git where the terminals run, and that the page was not tried there; and the `nvim/` line, on no list so far, no longer says two views.
    `docs/clone-upkeep/SPEC.md`: lines 90 and 281 say three buttons, with a dated entry in its log.
    Its lines 121 and 238 are read and stay: they run the clones alone, as the spec has it, and `usage`, no clone either, is in neither.
    The spec's lines get their dated ones where the build made one otherwise than written, and this plan's too.
    What the page needs on Windows is read in Herdr's own `AGENTS.md`, and what that does not say is said to be not known.
  - Acceptance:
    - The three documents say what is there now (spec success criterion 100), each sentence held to the code or to a look, and no line of `nvim/README.md` names a view `changes`.
    - `git diff` of the two documents of `docs/ranch/` since `74affda` removes no dated line of evidence.
    - The link check prints nothing, in bash and in zsh, and the lint counts what it counted: 107 of MD029 and 4 of MD038 in the spec, one of MD038 in this plan, none in the two READMEs.
  - Verify: `git diff`; the link check; the lint; the greps of the spec's Commands.
  - Dependencies: Task 102.
  - Files: `../nvim/README.md`, `../README.md`, `docs/clone-upkeep/SPEC.md`, `docs/ranch/SPEC.md`, `docs/ranch/plan.md`.

### Checkpoint M: `files-ide-changes`, complete

One step, the ship, with the test step and the review in it, in the order of these boxes.

- [x] The unit test loop passes for seven folders, the five mods pass `herdr-app check`, `shellcheck` has no finding on `drive.sh`, `herdr-app status` reports no errors, and no `*.error` file exists (spec success criterion 98).
- [x] The lines of "A scratch Neovim", whole, on a fresh scratch Neovim staged for it: the plugins as pinned, both `cmp` silent, the health check with no error, `view.test.lua` with 8 names, `herdr.test.lua` with 88 and `harden.test.lua` with 61, as the tasks and the review left them, each compared as a set, and the format check, which prints nothing.
  Run 2026-12-27 on the committed bytes: `herdr.test.lua` has 89 names, one more than the tasks left, for a fault that check 26 found.
- [x] The lines of the spec's Commands: the three switches of a read are in `git.js`; the grep for Neovim's view prints nothing; the tracked git config read as the global one prints `explicit`; and, with the new files made known by `git add -N`, `git diff --stat 74affda` names these and no other (spec success criterion 99): `.gitignore`, `README.md`, the three documents under `herdr-app/docs/`, the 16 files of `changes-review`, `clone.test.js`, `ide.svg`, `main.js`, `model.js`, `model.test.js`, `nvim.js` and `nvim.test.js` of `tabs-nvim`, and `README.md`, `lua/herdr/init.lua`, `lua/herdr/view.lua`, `tests/herdr.test.lua` and `tests/view.test.lua` of `nvim/`.
  Run 2026-12-27: `changes-review` has 17 files, as the review brought `main.test.js`.
- [x] `diff` of the shipped `tabs/main.js` against the clone's shows the lines of criterion 43 and the button IDE, each written out in `clone.test.js` (spec success criterion 94).
- [x] Review: three fresh reviewers at once, for code on the five axes, for security and for tests, over the whole diff since `74affda`, the trial's code with it, as no reviewer has read that; each works on a copy of its own and writes nowhere else, and none starts a Herdr.
  The security one is given the hostile repo of "Stage the repos of the page", what goes to an agent, and what discards and commits run.
  A finding that is critical, high or required is fixed in this step, tests first; every other one is logged and left, with no task made of it.
  Then the simplification pass, and the first two boxes once more where a file they hold was written.
- [x] Pointer and key checks 18 to 30 and 36 to 50, by real clicks and keys in the scratch Herdr, its two mods the bytes that are committed by `diff -r`, with no hook of a helper in them, and its Neovim on the tracked config (spec success criterion 91).
  Check 45 starts one `claude` there, by the rule of "Lines the spec leaves to this plan", gives it two comments that ask for nothing to be changed, and ends it.
  Check 50 has its canaries seen first, all three, by a plain `git status`, `git diff` and `git diff --no-ext-diff` in that repo, and taken away before the page looks.
  Checks 18 to 30 are run with them, in the same Herdr and by the same hands, with the words the spec changed; one that a check of 36 to 50 asks whole is ticked by that one, and the log says which.
  They come after the review, so no file of a fix is written after them; one that is has its check run again.
  Run 2026-12-27: files were written after them three times, for what the checks found, and checks 26, 36, 41, 42 and 47 were run again.
- [x] Restart check 5 in the scratch Herdr, with Task 97's look after a restart: the page is in its pane with its marks and its comments, Changes is lit, its keys work, and a press from another repo's terminal shows that repo.
- [x] States 22 to 24 captured there and read at full size, with nothing cut off, laid over another thing or out of line (spec success criterion 97).
- [x] Spec success criteria 91 to 101 checked off with evidence; the spec's status set to done again with one thing open, the Windows proof, success criterion 35; and this plan checked but for that proof's box.
- [x] The documents, once their ticks, status lines and log entries are written: the link check prints nothing in bash and in zsh, the lint counts what it counted, and the three older greps name no line that is not known.
- [x] Before the commit, each looked at first: the scratch Herdr with its core and its Neovims, `ranch-try`, the scratch Neovims with their copies and the repos of the page are gone; no socket of a check is left in `~/.cache/herdr-ranch-nvim/`; the links of `~/.local/bin/` point where they did; and `herdr-app status`, `herdr-app ls`, `hc ls` and `git status` read as before the phase (spec success criterion 101).
  What the checks discarded stays in `~/.cache/herdr-ranch-discarded/`, as no file there is ever removed, and is named in the log with the session file `claude` keeps of its own.
- [x] Commit: `feat(herdr-app): show a repo's changes as one page, and Files over the whole pane`.
  It carries the files named above, each staged by name.
  `git diff --cached --stat` is read before the commit, and names nothing else.
  It is the amendment's one commit on `main`, not pushed, with no co-author line.

### Phase N: `one-look`

Runs after the fix that followed Checkpoint M's ship, on the trial of 2026-12-28, which is live and not committed.
The trial's bytes are taken as they stand: Herdr's theme file, its key in `settings.json`, and `theme.lua` but for what Task 109 adds.
A program is drawn from a draft in a home of the look, a mod is seen in the scratch Herdr and `nvim/` is tried by "A scratch copy" before anything goes live; a file is then copied live whole, a mod's `main.js` last.
The drafts the spec step drew are kept in `~/.claude/handoff/dotfiles/look/rose-pine/tried/`, with what the plan step made beside them.
Each case is red before what it is for is written.
The unit loop of seven folders and the load check of five mods run after every edit under `mods/`, `palette.test.js` after every edit of a file that holds a color, and the test files of `nvim/tests/` with the format check after every edit under `nvim/`, three of them until Task 109 makes the fourth.
From Task 106 to Task 113 the loop is red in `e2e/`, which is run last for that time as the loop stops at a red folder, by the cases of `palette.test.js` whose files are not written yet and by no other: each task says which of them it turns green, and none that is green goes red again.
No task starts Claude Code, atuin, lazygit, fish or Neovim on the owner's own account, history or state for a check, sends the owner's window a click, or restarts their Herdr; Task 112 runs one command in the owner's own fish, as the change itself (Open question 57).

- [x] **Task 104: A start that lacks a plugin** (M)
  - Description: The fix of the spec's "Neovim with a plugin missing", first, and at the ship a commit of its own.
    The fault is seen before anything is written, as a person has it: `missing_start nvim grug-far.nvim`, at once and with `late`.
    The harness gains `without(s, plugin, late)`, by "The start that lacks a plugin is a real one" of Architecture decisions, and `herdr.test.lua` three cases on it: a plugin missing whose install fails at once, the same where it fails after a second, and Snacks itself missing.
    Each waits for lazy.nvim's window and a little over a second more.
    The first two ask that no question was met, that the module's two groups are there, `herdr_title` and `herdr_column`, and that LazyVim's keys are set; the third asks for the two groups alone, as Snacks missing brings questions of others.
    Then, in `init.lua`, `picker` gives none and `file_window` the current window while the global `Snacks` is not there, one line each and the comment on it.
    With it goes "A run of a test file takes its own folder with it": the harness and `view.test.lua` end by `cquit`.
  - Acceptance:
    - The three cases are red on `init.lua` as it is, the third on one that has the line of `picker` alone too, and green with the fix; the 89 names before them are all there and pass as they were (spec success criterion 108).
    - `missing_start` shows no word of the module for any of the 41 plugins but lazy.nvim, at once and with `late`, and its two groups for each but LazyVim, which is what loads it; it ends with 0 for `grug-far.nvim` both ways; and the plugins that still make Neovim wait, and whose words those are, are in the decisions log.
    - `nvim/lazy-lock.json` and `nvim/lazyvim.json` have the `cksum` they had, no Neovim and no folder of a case or of a start is left, and a run of the three test files leaves as many folders in `$TMPDIR/nvim.<user>` as it found.
  - Verify: the lines of "A scratch Neovim"; `missing_start`, a dozen side by side.
  - Dependencies: the plan's approval.
  - Files: `nvim/lua/herdr/init.lua`, `nvim/tests/scratch.lua`, `nvim/tests/herdr.test.lua`, `nvim/tests/view.test.lua`.
  - Built otherwise 2026-12-28: the first two cases ask for LazyVim's `<leader>l`, as `<leader>ff` of the draft is set by lazy.nvim itself and was there with LazyVim's setup ended; and from Task 109 on the start stands in the harness, as `start_without`, for the two files that make one.

- [x] **Task 105: Herdr keeps the key** (S)
  - Description: Assumption 31 of the spec, the one thing the look stands on that nobody has seen, before anything is built on it.
    The scratch Herdr is made as "Lines the spec leaves to this plan" has it, and stays up for Tasks 107 and 108 and for the ship.
    There, on its own `settings.json`: the look at a first start; `herdr-app do app.zoom_in` and `herdr-app do app.zoom_reset`, with `jq -c '{zoom, theme}'` of that file read before, between and after; then its app started again.
  - Acceptance:
    - `zoom` changes at each of the two, so Herdr wrote the file, and `theme` reads `rose-pine` each time and after the restart; the status names no error, and the shots show the look (spec check 51).
    - Where it does not hold the build stops here for the owner (spec, Boundaries, Ask first).
    - The spec's assumption 31 has its dated line, and the owner's own `settings.json` the `cksum` it had.
  - Verify: the reads; the shots at full size; `cksum`.
  - Dependencies: Task 104.
  - Files: `docs/ranch/SPEC.md`; scratch only besides.

- [x] **Task 106: The one table** (S)
  - Description: `e2e/palette.test.js`, by "One table, held by tests" of the spec, and the lines of `.gitignore` that let it and Herdr's theme file through, with the comment there that says there are two files.
    The table is in the test and nowhere else: the 15 tones by name, the 16 colors of a terminal by tone, the six tints each as a color and its part, and the parts of a tone that Herdr's own file writes behind six digits, 35, 50 and 60 percent.
    It has the four that Claude Code's file has besides, each by what it is mixed of and rounded to the nearest: `diffAddedDimmed` and `diffRemovedDimmed`, at half the part of a line's tint, and `orange` and `blue` of a subagent, half of two tones each.
    A case for each of the five files, found from the test's own path and from the home folder: every color written there is in the table, and no official value of a lifted tone is.
    One that WezTerm's 16 are Herdr's, one that no mod git tracks writes a color but `#00000000`, one that no file git tracks under `fish/` writes six digits as a color, and one for the contrasts of spec success criterion 103.
    Where `~/.claude/themes/rose-pine.json` is not there its case is passed over and says so, as `statusline.test.js` does for the script.
  - Acceptance:
    - Green from the start are Herdr's theme file, `theme.lua` and the contrasts.
      Red, each for its own reason, are WezTerm, lazygit, fish by `04-theme.fish` and `cless.fish`, and the mods by `#ffaf00` and `#ff5f5f`; Claude Code's is passed over with its word.
    - One digit changed in one color of `rose-pine.json`, and in one of `theme.lua`, in a copy of the tree, turns that file's case red.
    - `git status --short -uall` names the two new files, and `git diff .gitignore` lets nothing else through.
  - Verify: `node --test herdr-app/e2e/palette.test.js`; the unit loop; `git check-ignore -v` on a third file made up in `e2e/` and one in `themes/`.
  - Dependencies: Task 105.
  - Files: `herdr-app/e2e/palette.test.js`, `.gitignore`, `herdr-app/themes/rose-pine.json`, as it is.

- [x] **Task 107: The warnings by the theme's names** (M)
  - Description: The rule gives the name of a theme color and no color: `dim` under 70, `working` from 70, `blocked` from 90.
    It is `band` in all three places, in `context.js` too, where it was `bandColor`, and its comment says whose names they are.
    A row and the rail's cell of `usage` carry `tone` in the place of `color`, a limit past its reset as `dim`, and the views ask the theme: `t[row.tone]` for the bar and the percent, `t[band(reading.percent)]` on a card.
    The cases come first, at 0, 69, 70, 89, 90 and 100, and the one that holds the three rules to each other stays.
  - Acceptance:
    - The cases are red on the two fixed colors and green after; `cmp` of the two `context.js` prints nothing; and the case of the mods in `palette.test.js` is green (spec success criterion 105).
    - In the scratch Herdr, with a made-up limit and a made-up context in each band: a card, the readout and its rail cell are dim, gold and love in the look, and `dim`, `working` and `blocked` of `paper` with that theme picked.
    - Live, `herdr-app status` names no error, and the owner's readout and cards say what they said, by a shot before and one after.
  - Verify: the unit loop; the load check; shots of the scratch Herdr with the sidebar at 268 px and as a rail; `herdr-app shot`.
  - Dependencies: Task 106.
  - Files: `mods/agents-context/context.js` and `context.test.js`, `mods/spaces-cards/context.js` and `main.js`, `mods/usage/model.js`, `main.js` and `model.test.js`.

- [x] **Task 108: The colors of the page** (M)
  - Description: `inks` and what uses it in `parts.js`, by "The colors of the page of the changes" of the spec, and nothing else of the page.
    What came is `ansi4` and what went `ansi1`; behind the six digits of each stand `1a` and `1f` for a line and `1c` and `26` for its words, by "On the page the tint of a word lies on the tint of its line" of Architecture decisions.
    Code is `ansi2` for a keyword, `ansi6` for a function, `ansi4` for a type, `ansi3` for a text and a number, and `muted` for a comment; the head of a hunk is `ansi5`; the letters of a renamed and of a copied file are `ansi2`.
    A comment that is sent is `muted`, by "On the page a comment that is sent is quiet" of Architecture decisions.
    The stand-ins of `main.test.js` learn to keep the color of a text and of a border, and take the theme they are handed, so that the page is drawn in two made-up themes in which no two names have one color.
  - Acceptance:
    - The cases hold in both themes, red on the page as it is and green after: a line that came and one that went, each with its number, its sign and the words that differ; a line of code with each kind of word; the head of a hunk, as it is and as the one the keys are at; the five letters, that of a copied file asked of `fileHead` on a made-up one, as git is not asked for copies; the counts, the strip and the five squares; and the three states of a comment (spec success criterion 106).
    - One case lays the tint of a word over that of its line and over the pane, in the look, and gets the table's four colors to one step of 255.
    - `palette.test.js` is green on the mods.
    - In the scratch Herdr, on the repos of "Stage the repos of the page", state 27 in the look and in `paper`, where what came is blue and what went red, is read at full size (spec check 52).
  - Verify: the unit loop; the load check; the shots; `herdr-app status` after the copy went live.
  - Dependencies: Task 107.
  - Files: `mods/changes-review/parts.js`, `mods/changes-review/main.test.js`.

- [x] **Task 109: Neovim in the look** (M)
  - Description: `theme.test.lua` first, on the shared harness and by "One table, held by tests" of the spec, with the colors read from Herdr's theme file, which it finds by its own path.
    In a Neovim on the tracked config with a file of code open it reads the cells for the background, the text, a line's number, a comment, a keyword, a text in quotes, a function and a type, as a group may be right and not be used.
    It reads the groups for the rest, so that everything `theme.lua` sets is held once: the two lifted tones, the borders, the picker's three groups, the tints of a diff and its numbers, the unchanged lines and GitHub's four links, the rows one side of a diff lacks, and what lazygit is handed.
    Two cases more, by `without`, are of the look's own plugin missing, at once and late: Neovim draws in `habamax`, nothing says that a theme could not be loaded, and no question is met.
    `theme.lua` gains the function of "The look's own plugin missing is said once" and the two lines of "The authors in lazygit are named in both places", the authors and the row in a panel without the keyboard; `lazy.lua` names `rose-pine` and then `habamax`.
    The lock's line is written by lazy.nvim in a scratch Neovim staged for it: the install line, then `git checkout ff48305` in the plugin's folder there, as the look was drawn on that commit and a plugin with no line is taken at its newest, then `scratch_nvim --headless "+lua require('lazy.manage.lock').update()" +qa`, which writes what is there.
    That copy of the lock is then copied over the tracked one.
  - Acceptance:
    - `theme.test.lua` passes on the tracked config with the pinned plugin (spec success criterion 107), and is red without `theme.lua`; its two cases of the missing plugin are red on the trial's bytes.
    - `missing_start nvim rose-pine` ends with 0 at once and with `late`, with the plugin named in lazy.nvim's window; and with a plugin that is there and fails, in a copy, LazyVim's words are there as before.
    - `git diff nvim/lazy-lock.json` is one line more, which names `ff483051a47e27d84bdef47703538df1ed9f4a47`, and nothing else, and `nvim/lazyvim.json` has the `cksum` it had.
    - State 26 is drawn by `look_nvim` and read; lazygit in it, by `'<Space>gg@@<Esc>@@4@@2'`, has its authors in foam and no `#4d4d4d`, and what else is foreign there is the plugin's own mixes and the pictures of files ("Known and left" of the spec).
  - Verify: the lines of "A scratch Neovim", four test files now, on one staged on the new lock; "A scratch copy"; `missing_start`; `palette.test.js`.
  - Dependencies: Task 108.
  - Files: `nvim/lua/plugins/theme.lua`, `nvim/lua/config/lazy.lua`, `nvim/lazy-lock.json`, `nvim/tests/theme.test.lua`.
  - Built otherwise 2026-12-28: the tints of a diff and the rows one side lacks are read as they are drawn, in two files side by side, and the first case holds a light terminal too.
    `theme.lua` names one group more, `SnacksPickerTitle`, as the name of the file over the preview of Files stood on the background of a pop-up; a case holds the background of each window of Files.
    From Task 114 on the starts that lack a plugin hold the scheme of lazy.nvim's window too, and there is one more, without another plugin.

- [x] **Task 110: Claude Code** (S)
  - Description: The part `agent`, its three files each made in one folder in `$TMPDIR`, laid out as `~/.claude` is, from the live one, drawn by the lines of the look with `CLAUDE_FROM` naming that folder, and only then copied live whole; the two that are there already have their copies from before by the spec's Commands.
    Right before its copy each live file is held by `cmp` to the one its draft was made from, and the draft is made again where they differ, as Claude Code writes its settings itself.
    `~/.claude/themes/rose-pine.json` is the kept draft.
    In `~/.claude/settings.json` the one line of `theme` changes, by `sed` and not by `jq`, which would write the file anew.
    In `~/.claude/statusline.sh` the color becomes `\033[35m`, and the end of the comment above it, which gives the reason for a fixed one, says that the terminal's own magenta is named, so that the line has the look's iris wherever the terminal has it.
    Nothing else of the script is touched, and `~/.claude.json`, `~/.claude/projects` and the hooks are not opened.
  - Acceptance:
    - The plan's check of the status line stops at the line on the script as it is, and passes on the new one, in bash and in zsh; `statusline.test.js` of `usage` passes on it; `grep -n '38;5;' ~/.claude/statusline.sh` prints nothing.
    - `look_draw claude` names no foreign color but the eleven that "Lines the spec leaves to this plan" lists, all of them in its two diffs, and its start, its list of commands, a diff and the status line are read in the pictures (spec state 28).
    - The two `diff` of the spec's Commands are one line, and one color with its comment; `palette.test.js` runs its case of the theme's file and is green (spec success criterion 109).
  - Verify: the check of the status line with `STATUSLINE` naming the copy, then on the live one; the unit loop; the lines of the look.
  - Dependencies: Task 109.
  - Files: `~/.claude/themes/rose-pine.json`, `~/.claude/settings.json`, `~/.claude/statusline.sh`, none of them in the repo.
  - Built otherwise 2026-12-28: the home of the look has a `security` of its own, which finds nothing, as Claude Code asks for its account there at a start.

- [x] **Task 111: WezTerm** (S)
  - Description: The one line of `color_scheme` in `wezterm/wezterm.lua` gives way to `config.colors` and `config.window_frame` of the kept draft, each value with the name of its tone beside it.
    Every other setting stays, the window's opacity among them.
  - Acceptance:
    - The two cases of WezTerm in `palette.test.js` are green, and both are red on a copy with one digit changed in one of the 16.
    - The line of WezTerm with no window prints nothing on the file, and prints on a copy with a digit taken out (spec success criterion 111).
    - `git diff wezterm/` touches nothing but colors.
  - Verify: `palette.test.js`; that line; `git diff`.
  - Dependencies: Task 110.
  - Files: `wezterm/wezterm.lua`.
  - Built, and left out 2026-12-28 at the owner's word, who uses Herdr alone: `wezterm/wezterm.lua` is as it was at `f58e282`, and the two cases of it are gone from `palette.test.js`.
    No window of it was started in this phase, and nothing of WezTerm is built, drawn or checked from here on.

- [x] **Task 112: fish, and what it hands on** (M)
  - Description: `fish/conf.d/04-theme.fish` from the kept draft, by the table of "The shell": every color of fish by the terminal's name, then `FZF_DEFAULT_OPTS`, `BAT_THEME` and the six of `less`, with a comment that says where the colors come from.
    The plugin leaves first in a home of the look, by `fisher remove` in the fish there, and what that changed under `fish/` is read: one line of `fish_plugins`, the two functions, and its record.
    Once the theme's file is live, the same command runs once in the owner's own fish, `fish -c 'fisher remove patrickf1/colored_man_pages.fish' < /dev/null`, by Open question 57, with a copy of `fish/fish_variables` kept until the ship.
    `config.fish` says what the file is now, and no longer names a `fzf.fish` that is not there; `fish/README.md` says the same of the file, lists two plugins, and says that a machine which had the third runs the same command once after its pull.
  - Acceptance:
    - `look_draw` of the shell, of the files, of fzf, of a man page and of atuin names no foreign color, and state 29 but for lazygit is read in the pictures.
    - `man fish_config` finds its page in the fish of the look, with the plugin gone.
    - `git status --short fish/` names `fish_plugins`, the two functions, `04-theme.fish`, `config.fish` and `README.md`, and nothing else; `git diff fish/fish_plugins` is one line less.
    - The case of `fish/` in `palette.test.js` is green: no file git tracks there writes six digits as a color.
  - Verify: the lines of the look; `palette.test.js`; `git status`; the first grep of the spec's Commands on `fish/`.
  - Dependencies: Task 111.
  - Files: `fish/conf.d/04-theme.fish`, `fish/config.fish`, `fish/README.md`, `fish/fish_plugins`, `fish/functions/man.fish`, `fish/functions/cless.fish`; `fish/fish_variables`, which git does not track, by fisher alone.
  - Built otherwise 2026-12-28: `fish/README.md` also says that no color is written out by its digits there, as `palette.test.js` holds it.

- [x] **Task 113: lazygit** (S)
  - Description: `lazygit/config.yml`, new, from the kept draft and by the lines of the spec on it, with `authorColors` as "The authors in lazygit are named in both places" of Architecture decisions has it.
    A shell of the owner's has `XDG_CONFIG_HOME` set by fish, so lazygit finds the file there and not in `~/Library/Application Support/lazygit`, whose own is empty.
  - Acceptance:
    - `look_draw lazygit` names no foreign color in any of its eight steps, and state 29 is read whole (spec success criterion 110).
    - In Neovim lazygit draws the same with that file and without it, by `look_nvim` on a config folder that has `lazygit/` and on one that has none.
    - `palette.test.js` is green, whole, for the first time in the phase.
    - In the home of the look `lazygit -cd` prints the folder of the file.
  - Verify: the lines of the look; `palette.test.js`.
  - Dependencies: Task 112.
  - Files: `lazygit/config.yml`.
  - Built otherwise 2026-12-28: `authorColors` is below `gui.theme` and not below `gui`, in this file and in `theme.lua`, as lazygit moves it there at its first start and writes the file anew, which would have left the repo changed.

- [x] **Task 114: Each line taken out alone** (S)
  - Description: On the final files, each in a copy in `$TMPDIR` and none in a tracked file: a clone of the repo with the phase's files laid over it, as `palette.test.js` asks git what it tracks, and for Claude Code's theme a `HOME` of its own.
    Taken out or changed alone: one digit of one color in each of the five files; each line of the rule of the warnings, in each of its three places; each name in `inks`, the four parts of a tint and each state of a comment; each group and each other thing `theme.lua` sets, the fallback and the two lines for lazygit among them; and the two lines of Task 104.
  - Acceptance:
    - Each turns a case red, and the decisions log has how many there were and what each turned red (spec success criteria 102 and 107); one that turns none is a case that is missing, which is written.
    - `cksum` of every file of the phase is the same before and after, but for a case that is written.
  - Verify: the runs, in parts side by side; the two lists of `cksum`.
  - Dependencies: Task 113.
  - Files: a test file of the phase, if a case is missing; `docs/ranch/SPEC.md`; scratch only besides.
  - Built 2026-12-28: 225 changes, and five of them turned nothing red at first; so `mods/usage/main.test.js` and `mods/spaces-cards/main.test.js` are new, and `theme.test.lua` holds the line of `lazy.lua` (spec decisions log).

- [x] **Task 115: The amendment's documents** (S)
  - Description: `README.md`: the theme in its `herdr-app/` line, with `palette.test.js` where it says what `e2e/` holds; a line for `lazygit/`; and that Claude Code's theme is not in this repo, as it says of `statusline.sh`.
    `nvim/README.md`: a part on the colors, with where they come from, the two lifted tones, what is given a color of its own and why, what a start does that lacks the plugin, and that a start with no network takes the line of a missing plugin out of the lock, which `git checkout nvim/lazy-lock.json` brings back; and the fourth test file.
    `fish/README.md` is Task 112's.
    `docs/card-sidebar/SPEC.md`: one line under its lines on the two fixed colors, and one dated entry in its log.
    The spec's lines get their dated ones where the build made one otherwise than written, and this plan's too.
  - Acceptance:
    - The documents say what is there now (spec success criterion 116), each sentence held to the code or to a look.
    - `git diff` of the documents since `f58e282` takes no dated line of evidence out.
    - The link check prints nothing, in bash and in zsh, and the lint counts what it counted: 107 of MD029 and 4 of MD038 in the spec, one of MD038 in this plan, and none in the READMEs that has not been there before.
  - Verify: `git diff`; the link check; the lint; the two greps of the spec's Commands, which print nothing (spec success criterion 112).
  - Dependencies: Task 114.
  - Files: `README.md`, `nvim/README.md`, `docs/card-sidebar/SPEC.md`, `docs/ranch/SPEC.md`, `docs/ranch/plan.md`.
  - Built otherwise 2026-12-28: the link check itself is mended, as it took the last letter of Rosé out of a heading, where GitHub's anchor keeps it; and older findings of the lint in `fish/README.md` and in the card sidebar's spec went with it.

### Checkpoint N: `one-look`, complete

One step, the ship, with the test step and the review in it, in the order of these boxes.

- [x] The unit test loop passes for seven folders, the five mods pass `herdr-app check`, `shellcheck` has no finding on `drive.sh`, `herdr-app status` reports no errors, and no `*.error` file exists (spec success criterion 114).
  Run 2026-12-28, and once more on the committed bytes: 243, 38, 130, 346, 154, 205 and 106 cases, with the one skip in `upstream` as it stands.
- [x] The lines of "A scratch Neovim", whole, on a fresh one staged on the new lock: every plugin as pinned, both `cmp` silent, the health check with no error, `view.test.lua` with 8 names, `herdr.test.lua` with 92, `harden.test.lua` with 61 and `theme.test.lua` with those the tasks left, each compared as a set, and the format check, which prints nothing; then `missing_start` with `grug-far.nvim` and with `rose-pine`, at once and with `late`.
  Run 2026-12-28: `theme.test.lua` has 9 names, counted as the others are with the one it has at its end; the four files ran whole once more on the committed bytes.
- [x] The lines of the look on the live files, all seven programs, with no foreign color but the eleven of Claude Code's diffs; and the check of the status line on the live script, in bash and in zsh (spec success criteria 109 and 110).
  Run 2026-12-28, 33 steps; those of lazygit once more after its config was written in this step.
- [x] The lines of the spec's Commands: `palette.test.js` whole and none passed over; the two greps, which print nothing; the two `diff` of `~/.claude`; `git diff f58e282 -- nvim/lazy-lock.json`, one line more, and `git diff f58e282 -- herdr-app/settings.json`, the key `theme` alone (spec success criterion 104).
  With the new files made known by `git add -N`, `git diff --stat f58e282` names these and no other (spec success criterion 115): `.gitignore`, `README.md`, the spec of the card sidebar and the two documents of `docs/ranch/`; `settings.json`, `themes/rose-pine.json` and `e2e/palette.test.js` of `herdr-app/`; `context.js` and `context.test.js` of `agents-context`, `context.js`, `main.js` and `main.test.js` of `spaces-cards`, `model.js`, `main.js`, `model.test.js` and `main.test.js` of `usage`, `parts.js` and `main.test.js` of `changes-review`; `README.md`, `lazy-lock.json`, `lua/config/lazy.lua`, `lua/herdr/init.lua`, `lua/plugins/theme.lua` and four test files of `nvim/`, all but `harden.test.lua` with the harness among them; `README.md`, `config.fish`, `conf.d/04-theme.fish`, `fish_plugins`, `functions/man.fish` and `functions/cless.fish` of `fish/`; and `lazygit/config.yml`.
- [x] Review: three fresh reviewers at once, for code on the five axes, for security and for tests, over the whole diff since `f58e282`, the trial's code with it, and the three files of `~/.claude` by their copies; each works on a copy of its own and writes nowhere else, and none starts a Herdr.
  The security one is given what comes from others and what runs everywhere: the one plugin and its pin, what fish hands to every program from here on, and the script that every session of Claude Code runs.
  A finding that is critical, high or required is fixed in this step, tests first; every other one is logged and left, with no task made of it.
  Then the simplification pass, and the boxes above once more where a file they hold was written.
  Run 2026-12-28: they found nothing critical, high or required, so no line of code was changed for them, and four things the documents said are put right (spec decisions log).
- [x] Checks 51 to 53 in the scratch Herdr, its mods, its theme and its settings the bytes that are committed by `diff -r`, and its Neovim on the tracked config.
  For check 53 one diff is seen three times: on the page, in Neovim by `<leader>gs`, and in a Claude Code with no account by `/diff`; what is held side by side are the tints of its lines and words, as Claude Code's sign and number keep a blue and a red of its own.
- [x] States 25 to 29 captured and read at full size, with nothing cut off, laid over another thing or out of line: 25 and 27 in the scratch Herdr, and 26, 28 and 29 as `look_png` draws them and once in a terminal of that Herdr.
  Run 2026-12-28: every sign of lazygit's graph of commits was a box in a terminal of Herdr, which its config mends since this step, by one line (spec decisions log).
- [x] The owner has seen each of the four parts live, by the list of "What is live when" that the stop of the build gave them with the question how each looks, and what they said of each is in the log (spec success criterion 113).
  Answered 2026-12-28 at the stop of the build with the word "approved", and no word on how one of the four looks.
- [x] Spec success criteria 102 to 117 checked off with evidence; the spec's status set to done again with one thing open, the Windows proof, success criterion 35; and this plan checked but for that proof's box.
- [x] The documents, once their ticks, status lines and log entries are written: the link check prints nothing in bash and in zsh, the lint counts what it counted, and the older greps name no line that is not known.
- [x] Before the commits, each looked at first: the scratch Herdr with its core and its Neovims, its made-up readings, the homes of the look, the scratch Neovims with their copies, and the copies kept of `fish_variables` and of the two files of `~/.claude` are gone; no process stands in a folder of the phase; what the plan step left in `/tmp` is gone or the owner's to remove, and nothing else of the phase is there, by the `find` of "What every checkpoint runs"; and `herdr-app status`, `herdr-app ls`, `hc ls` and `git status` read as before the phase (spec success criterion 117).
- [x] Commit: `fix(nvim): start without a word of the herdr module when a plugin is missing`, with `nvim/lua/herdr/init.lua`, `nvim/tests/scratch.lua`, `nvim/tests/herdr.test.lua` and `nvim/tests/view.test.lua`, each staged by name.
  Its tree is then taken by `git archive` into a folder in `$TMPDIR`, a scratch Neovim is staged from there, and the three test files pass on it by itself.
  Run 2026-12-28 before the commit and not after it, on the tree `git write-tree` gave for the four files, which is the commit's.
- [x] Commit: `feat: one look, Rosé Pine, for Herdr, Neovim and the shell`.
  It carries every other file of the phase, each staged by name, the documents with their ticks among them, and says in its body what of the look is not in the repo.
  `git diff --cached --stat` is read before each commit, and names nothing else.
  The two are the amendment's on `main`, not pushed, with no co-author line.
- [x] Commit: `chore: remove the WezTerm config`, by Open question 59, not pushed, with no co-author line.
  Its files are changed only once the two before it are in, so neither of those carries a line of it: `wezterm/wezterm.lua` is deleted, and of `README.md` what it says of WezTerm under "Setup" and under "Layout" goes, and "Terminal" names Herdr.
  After it `git grep -n -i wezterm -- . ':!herdr-app/docs'` prints nothing, and neither does the link check.

### Phase O: `after-a-restart`

Two bugs in the owner's words of 2026-12-30, one on the PC and one on both computers.
What holds is in the spec, under "After a restart of the computer" and in what "Windows" says of the core's socket, and what was tried is in its decisions log.

- [x] **Task 116: Herdr opens, and Claude Code's sessions are back** (M)
  - Description: `bootstrap-wsl.sh` moves the socket of Herdr's core in Ubuntu out of `/run/user`, which is late after a restart of Windows, and asks for the hook of Claude Code.
    `resume/claude.py` is that hook, for both computers: it tells the terminal how the session in it is started again, and is what starts it.
  - Acceptance:
    - With Ubuntu 25 s late after a restart Herdr opens by itself, with no line pasted before.
    - A session of Claude Code is in its pane after a restart with what was said in it last, on the PC and on the Mac, after the left arrow, `/clear`, `/branch` and `/compact` too, and one that was ended is not.
    - The line pasted once more asks one question on a PC that has the rest, keeps each setting that is there, and asks nothing the time after.
  - Verify: `node --test bootstrap-wsl.test.js herdr-app/resume/`, each test red with what it holds taken out; the stand-in for the PC, and a core of its own on the Mac.
  - Dependencies: none.
  - Files: `bootstrap-wsl.sh`, `bootstrap-wsl.test.js`, `resume/claude.py`, `resume/claude.test.js`, `mods/usage/statusline.test.js`, `.gitignore`, `README.md`, `docs/ranch/SPEC.md`, `docs/ranch/plan.md`.

- [x] **Task 117: The tests of the setup keep away from the owner's core** (S)
  - Description: `bootstrap-wsl.test.js` drops the variables that lead to a core, and puts a `herdr-core` that does nothing in front of any other.
  - Acceptance: with the socket's test in `lead_to_running_core` taken out, no `herdr-core` outside the tests is called.
  - Verify: `node --test bootstrap-wsl.test.js`, and the same with that line broken in a copy and a `herdr-core` on `PATH` that writes down each call.
  - Dependencies: Task 116.
  - Files: `bootstrap-wsl.test.js`.
- [x] **Task 118: A session comes back on its own account** (S)
  - Description: the note of `resume/claude.py` names `CLAUDE_CONFIG_DIR` where it is set.
  - Acceptance: after a restart a session of `claude`, `claude2` and `claude3` is each on its own account, with something asked in it or not, and after a second restart too.
  - Verify: `node --test herdr-app/resume/`, red without the change; three accounts in a core of its own on the Mac, ended by `KILL` and by `TERM`.
  - Dependencies: Task 116.
  - Files: `resume/claude.py`, `resume/claude.test.js`, `docs/ranch/SPEC.md`, `docs/ranch/plan.md`.

### Checkpoint O: `after-a-restart`, complete

Done when each of these holds:

- The unit tests pass: the unit test loop of eight folders, and `node --test bootstrap-wsl.test.js`.
- The script has no finding: `shellcheck bootstrap-wsl.sh` prints nothing.
- The PC's Herdr opens after a restart of Windows with no line pasted: seen by the owner, once.
- A session of Claude Code is in its pane after a restart of the PC, and after one of the Mac: seen by the owner, once on each.

- [x] Test
- [x] Review
- [x] Simplify
- [x] Ship

### Phase P: `history`

Runs after Checkpoint O and the trial of 2026-12-30, which is live and in no commit.
What the trial built is taken as it stands, and the tasks are what is left of it: the two things that nothing has shown, what goes from it and what it lacks by the spec's "History, a second tab of the page", what git is told for the four acts, and the documents.
Each task is built and tried in a scratch copy first, in the scratch Herdr on the repos of History, and copied live once it is green, `main.js` last.
Each case is red before its fix; a case that holds what the trial does already is shown red by a break of the line it holds, in a copy.
The page's own tests and the load check run after every edit under `mods/changes-review/`; no task runs the whole unit test loop, which is the last ship's.
No task reaches a real remote, starts an agent, restarts the owner's Herdr or sends their window a click.
No task writes a comment, and from Task 121 on no file of the phase has one.
Each task stops with its change not committed, shows its diff and its proof, and is committed alone and pushed at the owner's yes.

- [x] **Task 119: What nothing has shown yet** (S)
  - Description: The first two things of spec assumption 33, each before anything is built on it; the third is the hardening pass of the plan step.
    The scratch Herdr is made again with the trial's bytes, and the repos of History are staged.
    What the owner meets where a remote asks who they are: first what this Mac names is read, `credential.helper` and `core.askPass` at every level of git's config, and `GIT_ASKPASS`, `SSH_ASKPASS` and `DISPLAY` as a mod's `exec` has them; then Fetch is pressed in the scratch Herdr on a clone of `here/` whose remote is the stand-in that asks (Lines the spec leaves to this plan).
    The owner is told before that press, as git asks their keychain for a host that is not in it.
    What History shows of `wide/`, whose refs and whose commits each pass their limit: its last mark and its last row are read for a half line.
    The `cksum` of `herdr-app/keys.json` is written down, as git does not track that file and the last checkpoint holds it to this.
  - Acceptance:
    - The press ends in the page's words for a remote that asks, the stand-in counted a request, and no window came; or the build stops here for the owner's answer, with what came and what names it.
    - What `wide/` shows is written down as it is, with how many of its 6000 tags and of its 300 commits, and whether a half line is drawn.
    - Spec assumption 33 has its dated lines, and the decisions log what was seen.
  - Verify: the scratch Herdr, by real clicks; `herdr-app shot`, read at full size; the stand-in's count; `git config --show-origin --get-all` for the two keys.
  - Dependencies: the plan's approval.
  - Files: `docs/ranch/SPEC.md`, `docs/ranch/plan.md`.
  - Built 2026-12-31: no window came, and three things were otherwise than these lines have them (spec decisions log).
    git read the owner's config in the scratch Herdr only once `git/config` was copied into its config folder.
    What a mod's `exec` has was read in the scratch Herdr and not in the owner's window, with the live app's own process, launchd and a login shell read beside it.
    And no tooltip of the red line was drawn for the pointer that the helpers send, so git's words are read from the line alone, as far as it shows them.

- [x] **Task 120: Changes and History are two tabs** (M)
  - Description: By "One page, two tabs, one thing drawn" of Architecture decisions, and first of the code, as every later task draws in it.
    The row of the tabs takes the place of the page's first bar at its 36 px: the two tabs, the branch chip, the repo's name where there is room, what is being done, and Fetch, Pull and Push at the right, with how far the branch is ahead and behind on Push and Pull and no longer beside its name.
    Under it the page draws the files or the graph, never both: the graph's place beside and over the changes goes, with `WIDE`, `dock`, the edge that was dragged, the sizes kept for it and the row "Since `<base>`" of the graph.
    What is looked at, the button that stages all and the one that folds stand in the second bar, which Changes alone has and which is drawn also where there is no file; what is looked at opens its list again, as `HEAD` has it, with its keys.
    While History is shown no key of Changes acts and none of its bars is drawn: under the graph stands the red line alone.
    A click on a row shows Changes with that commit looked at, in its first form; Task 125 has the rest of it.
    Which of the two is shown is kept under a key of its own, by the tab of Herdr and the repo's top, written while the app runs, as what is stored at a quit is lost; the page's place is taken away with its words, after a commit and at an emptied box, and would take it along.
    The value that the trial stored under `dock` on this Mac is taken out by one load of a line that removes it, in the live page and in the scratch one, and that line is in no commit.
    `main.test.js` gets the stand-ins for what `panel.js` asks of the kit, from `~/.claude/handoff/dotfiles/git-panel/main.test.js.patch`, so that it loads again; and the case of `git.test.js` that counts the parts of a read holds the read as it is now, each of its new parts stopped in its turn.
  - Acceptance:
    - Cases, each red first: History draws the graph and no file, Changes the files and no graph, at 420 px and at 1600 px; a press of the shown tab does nothing; the tab is kept for each tab of Herdr and each repo, through two quits running and through a quit after a commit, and a page with no place opens on Changes; a folder outside a repo has no row of tabs; no key of Changes does anything while History is shown, `s`, `x`, `v`, `e`, `c` and `f` among them; and a click on a row shows Changes with that commit.
    - The page's tests have no failure, with the 51 cases of `main.test.js` among those that ran, and no older case is taken out or made to ask less: one that named a part of the first bar names it where it stands now, and the log says which.
    - `grep -nE 'dock|WIDE|isWide' herdr-app/mods/changes-review/{main,panel,history}.js` prints nothing.
    - In the scratch Herdr on `here/`, check 54 at 420 px, at about 813 px beside a terminal and at the window's width: nothing of the row is cut or laid over another thing, and after `again.sh` the tab that was shown is shown.
  - Verify: the page's tests; the load check; the scratch Herdr with "Stage the repos of History", three shots read at full size; `herdr-app status` after the copy went live.
  - Dependencies: Task 119.
  - Files: `mods/changes-review/main.js`, `panel.js`, `history.js`, `main.test.js`, `git.test.js`; and with them the rest of the trial, which this commit carries so that the mod loads from it: `git.js`, `read.js`, `parts.js` and the six pictures.
  - Built 2026-12-31: eight cases, six of them red on the trial's code first, the seventh on the build's first rule for the repo's name and the eighth on the build's own code, and each of the first seven red again by a break of its own line; the page's tests run 183 with no failure, in the scratch copy and on the live files.
    The 51 older cases of `main.test.js` stand as they were: none named a part of the first bar by its place, so none names one anew, and of that file only the stand-ins and one import changed.
    Two cases are beyond the six of these lines.
    The seventh: the row names the repo from 420 px on and under it not, as the spec's line on the row has it.
    The eighth came of a read of the build's own diff: a page that opens on History knows its tab and its top only after its first read, so a draw asks for the graph then, and it asked again at each draw while git failed; now it asks once and leaves the rest to the page's own reads.
    Which of the two is shown is stored under the key `views`, as the top that a tab of Herdr shows History of; a tab that is not in it shows Changes, and a tab that is gone leaves it at the next write.
    The repo's name is drawn only where it fits whole: beside a long branch name it is left out, where the trial cut it to a stub.
    What is looked at is lit only while its list is open, as the button of the files is; in `HEAD` it was lit always, which is now how the shown tab reads.
    `history.svg` is drawn by nothing since: the button that the trial gave it has the picture of `HEAD` again, and the file is carried as the Files line names it.
    No store of the page had the key `dock`, in either home: the live one holds `comments`, `place`, `places` and `viewed`.
    The line that removes it was loaded once in each all the same, and is in neither file now.
    The handoff's patch was put in by hand, without its one comment line and with `ScrollHandle` kept, which the list of what is looked at asks for again.
    The comment check names 282 lines where it named 294, each of them the trial's or `HEAD`'s, and none is new.
    In the scratch Herdr on `here/`, with three files changed for the look and put back after it, check 54 was read at full size in panes of 420, 813 and 1623 px: nothing of the row is cut or laid over, with `main` and with a branch name of 56 letters.
    After the look at History the shot of Changes differs from the one before it in 4885 pixels, all of them the shade of the tab under the pointer.
    Typed on History, `s`, `x`, `v`, `e`, `c`, `f`, `j` and Space left `git status` as it was; a click on "on main" showed Changes with `b39a125`; and after `again.sh` History was shown again.
    The scratch window starts 854 px wide, so it was made 1718 px wide by System Events for these looks, twice, and the front app stayed the owner's each time.
    At 310 px the row still fits; at 210 px it no longer does, and Push is cut at the pane's edge, as the end of the second bar is in `HEAD`; the branch chip is held to its own box there, so that nothing is laid over.
    The copy went live in five files, `main.js` last, and once more in two for the eighth case; `herdr-app status` named no error after either, and the load check passes on the live folder.

- [x] **Task 121: No file of the phase has a comment** (S)
  - Description: Every comment goes from the files of the mod that the phase changes or adds, a note of a type in a comment with them: `main.js`, `panel.js`, `history.js`, `git.js`, `read.js`, `parts.js`, `main.test.js` and `git.test.js`.
    It is the work that `pstack:no-comments` has.
    No other line changes, but for a name that only its comment explained, which gets a name that says it.
    `model.js`, `diff.js`, `tokens.js` and their tests are not of the phase and keep theirs; one of them that a later task comes to change loses them with that change.
  - Acceptance:
    - The comment check of "Lines the spec leaves to this plan" prints nothing for the eight files, where it named 294 lines at the plan step, each of them a line of its own.
    - The task's diff takes lines away and adds none, by `git diff --numstat` of the eight files, but for a name that the log lists.
    - The page's tests pass with the counts of Task 120, and the load check passes.
  - Verify: the comment check; `git diff --numstat`; the page's tests; the load check; `herdr-app status` after the copy went live.
  - Dependencies: Task 120.
  - Files: the eight named.
  - Built 2026-12-31: 281 lines of comment are gone from the eight files, each a line of its own, and with them 15 empty lines that a comment left behind: 7 at the top of a file and 8 beside another empty line.
    `pstack:no-comments` did it on copies: a fresh reader took the comments out of one, and the lines that the check names were taken out of a second by their numbers.
    The two copies were the same bytes, and the reader's parse found every word of code as it was.
    The 282nd line that the check named is no comment: `*) from=$head ;;` of `read.js` is an arm of a `case` in the shell script the file holds, so the check lets it through by its words from here on (Lines the spec leaves to this plan).
    Three names that only their comment explained have a name that says it.
    In `main.js`, `given` is `reclaimedAt`, the time at which the page took the keyboard back, and `behind` is `colorsUnread`, the flag of a frame that left colors unread.
    In `read.js`, `spelled` is `unguessableRoot`, which makes the mark that parts an answer.
    `git diff --numstat` has 6 lines added in `main.js` and 2 in `read.js`, each a line of one of these names, and none in the other six files.
    Each renamed line was put back alone in a copy: case 25 of `main.test.js` fails for either line of the time, and 63 of the 68 cases of `git.test.js` for the mark.
    No case fails for either line of `colorsUnread`, as none holds that flag, before this task or after it; what was seen of it is Changes in the scratch Herdr on a new `.js` file, with its code in its colors.
    The page's tests run 183 with no failure, 59 of them in `main.test.js`, in the scratch Herdr's copy and on the live files; the load check passes on both, and History and Changes were read in two shots of the scratch Herdr.
    The copy went live in eight files, `main.js` last, and `herdr-app status` named no error before it or after it.
    Left as it is, since each would change a line of code: the reader would give 60 more names another name, and names 17 places where code leaned on its comment.
    Among those are the bare numbers `500`, `5000` and `16000`, the global that hands a file to `tabs-nvim`, the timer that asks Herdr what it shows, and the two shell scripts whose order only a comment gave.
    Three things that the comments said of other programs stand in no document since: Windows takes 32767 letters on a command line; Herdr reads each byte that is no UTF-8 as U+FFFD; and the git of macOS is a stand-in that looks for the real one at each start, which is why git is taken from `git --exec-path`.
    Task 129 has a line for them, and the words of every comment are in `5a752b9`.

### Checkpoint P1: `two-tabs`

Done when each of these holds:

- History shows the graph over the whole pane, at 420 px and at the window's width, and Changes has the changes back with what was in view in view: check 54 in the scratch Herdr, seen in its shots.
- The page's tests pass, the older cases with the list of what can be looked at back, and `main.test.js` is among them: `node --test --test-reporter=tap herdr-app/mods/changes-review/ | awk '/^# tests /{t=$3} /^# fail /{f=$3} END{exit !(t>=175 && f==0)}'` ends with 0.
- The graph's place beside and over the changes is gone from the code: `grep -nE 'dock|WIDE|isWide' herdr-app/mods/changes-review/{main,panel,history}.js` prints nothing.
- No file of the phase has a comment: the comment check prints nothing.
- The page loads: `herdr-app check herdr-app/mods/changes-review` passes, and `herdr-app status` lists no error.

- [x] Test
- [x] Review
- [x] Simplify
- [x] Ship

- [x] **Task 122: What git is told for the four acts** (M)
  - Description: By "What git is told for the four acts" of Architecture decisions, and first of the acts, as it is the one part of the phase that a repo somebody else wrote can turn against the owner.
    `turn` in `git.js` gives each of the command lines its words as "Lines the spec leaves to this plan" has them, whole.
    A rule in `history.js` says which names git may be given: a branch of the repo's own and a remote whose name begins with a dash are not, and the page says so in the red line.
    `complaintOf` gives git's words on by the page's rule for a character that draws as nothing, and knows a host that ssh does not know yet.
    It touches how git reaches a remote and whom it asks, so by the pipeline's rule it stops before its code, with those lines as its sketch and what the installed git made otherwise.
    The cases stand on scratch repos whose config and hooks are as somebody else might have written them, each route with a canary; a case first holds the sign that its route was walked, and only then that the canary is not there.
    Nothing of the four runs without a press: a stand-in for git that writes down each call has none of the four through four reads on each tab, on a repo whose remote is ahead.
    `history.test.js` begins here, with the cases of the rule for a name and of the words.
    From Checkpoint P1, 2027-01-01: `history.test.js` is there since that checkpoint's review, with seven cases: the seven lines of the graph, the words of a refusal, and where a push goes.
    `complaintOf` leaves the lines of the remote out by the `remote: ` before them since then, and its patterns begin and end where git's own line does, so that a remote's sentence is not taken for git's and a long line costs no time; a word that is added here keeps to that.
    An ssh host's own words come with no `remote: ` before them and read as git's, which the sketch of this task has to say something of.
    The reads are handed `safe.bareRepository=explicit` by `READ` in `read.js`; the four acts still are not, until this task.
    From that checkpoint's ship, 2027-01-02: three more ways in which a remote's sentence reads as git's, each tried there and each for this task.
    Git writes the error of a `git://` or `http://` remote after `fatal: remote error: ` with its line ends as they came, so a second line of it has no `remote: ` before it; the last words of a server that breaks off come as it sent them; and the reason of a refused push, in brackets, is the remote's.
    Tried for the first in a copy, and it held: nothing is read past the line that begins with `fatal: remote error: ` or `error: remote error: `.
  - Acceptance:
    - Cases of `git.test.js`, each red first: with a config that allows it, a remote at an `ext::` address is refused at a fetch, a pull and a push, by git's own words, and its canary is not there; one at `fd::0` is refused within five seconds; a new branch has no upstream under `branch.autoSetupMerge=inherit`; a branch `--force-create=main` is not gone to, and `main` stands where it stood; and a push to a folder whose `pre-receive` writes an escape and a mark of direction is refused in words that hold neither as it came; none of the four runs in a folder laid out as a bare repo, by git's own refusal; and of ssh's two endings over a host's key each has its words, the one for an identification that has changed with no word of a terminal.
    - One case holds what runs by the owner's answer, so that nobody takes it away unasked: the canaries of `post-checkout`, `post-merge` and `pre-push`, and of the program a config names as a remote's `uploadpack`, are written.
    - The spec's two lines of Commands: the `grep` for `GIT_TERMINAL_PROMPT=0` names the line of `turn`'s program, and the one for a forced push prints nothing; and the case of the stand-in is red with a fetch put into the read, in a copy.
  - Verify: `node --test herdr-app/mods/changes-review/git.test.js herdr-app/mods/changes-review/history.test.js`; the page's tests; the load check; each break in a copy of its own.
  - Dependencies: Task 121.
  - Files: `mods/changes-review/git.js`, `history.js`, `git.test.js`, `history.test.js`, `main.test.js`.
  - Built 2027-01-02: the seven command lines run as "Lines the spec leaves to this plan" has them, three of them with `--`, and the page reads what git refused by how git ended.
    The sketch was tried first, on git 2.54.0 and OpenSSH 10.5, on scratch repos with a home of nobody, no config of git's but the repo's and a proxy that leads nowhere.
    An `ext::` address was tried as a remote's address, as its address for a push, by `insteadOf`, by `vcs` and as a branch's remote: git ran the canary in each where it was told nothing, and refused each in its own words where it was told.
    `fd::0` was waited on without an end where git was told nothing, and refused within 301 ms where it was told.
    A remote that speaks git's protocol itself fooled the page in 10 of 14 ways, where Checkpoint P1's ship knew of three: an error packet at the start, in the pack and in the report; a line of refs and an object format that are none; a word in the place of an acknowledgement; the third band, in the pack and in the report; the reason of a refused push; and the word on the unpacking.
    The sketch's rule closed the ten and went live, and it was wrong: a line that a hook or a sign-in helper begins with `fatal:` hid git's own reason, in five refusals on real git that had read right before (spec decisions log).
    What took its place the same day goes by git's code and its standard output, which were the same over a folder and over HTTP, by git's own `http-backend`: a push has its refusals where git ended with 1, the first line of them telling; a pull has its two where git ended with 128 or said "Updating", the last line telling; a going to a branch has the files in the way; and a fetch has none.
    Against it stood the 14 ways of such a remote in 19 runs, a host of ssh that writes git's sentences in 36 runs, real ssh in 14 runs of 10 kinds, over a pipe to a server of the probe's own, 15 runs over HTTP, and 20 real refusals: no sentence of the page was told that git had not earned, but for what the spec's "Known and left" names.
    Of the 20 real refusals 18 read as before, and two say more: a remote that cannot write to its disk gives that reason, and a changed file and a new one in the way of a branch are counted together, where a pull names the last of git's two lists.
    A tag that a fetch leaves as it is, as the remote has moved it, read "From" and the address, and now has git's own line.
    18 cases more, 10 in `git.test.js`, 6 in `history.test.js` and 2 in `main.test.js`; 382 run with no failure, and each of 38 breaks, in a copy of its own, is red in the case that holds it.
    The case of very many words asks a pull now, as no fetch names a file in the way, and the older cases of `history.test.js` say which act it was and how it ended.
    Otherwise than the acceptance has it, by the owner's answer: the branch `--force-create=main` is gone to, for the name it is, and `main` stands where it stood.
    The case of the escape and the mark of direction stands in `main.test.js`, as the red line is what draws them by the rule, and it is red with the rule taken out.
    The stand-in that writes down each call is git's own trace, `GIT_TRACE2`, so it has every git that the page's scripts start.
    One case more than asked: that git is told at each of the four that it may ask nothing at a terminal, which only the spec's `grep` held.
    The change went live in five files, and `herdr-app status` named no error before it or after it.
    Not tried: the git of the PC, which was read in its source alone, and a real remote.

- [ ] **Task 123: Going to a branch** (M)
  - Description: The list of branches as the spec's "The list of branches" has it, on either tab, with what the trial lacks.
    Up and down move a light in it, the light stands first where the spec's rule for Enter points, Enter takes the row that is lit, and Escape closes it, on History too (Open question 61).
    While the going runs the row says "Going to" or "Making" with the name, and the buttons that stage, commit and discard, Pull and the chip itself are dim and take no press, by "Two things run one at a time each" of Architecture decisions.
    Afterwards the page looks at what is not committed, and "Undo" is no longer offered.
    Where a changed file is in the way the red line names it, and nothing moved.
    From Checkpoint P1, 2027-01-01: of git's words the page keeps the last 100000 letters, so where git names more than some 2500 files the line before them is gone, and the red line is the path of one of them alone: this task gives it its words back.
    The cases of a click on the branch that is checked out and of a second press while a going runs end in the page having the keyboard: with the line for it taken out, every case passes today.
    From that checkpoint's ship, 2027-01-02: at the left edge of an open list, slivers of the letters under it show, as the list stands 2 px to the right of them.
    From Task 122's build, 2027-01-02: where the repo's `post-checkout` hook fails, git has gone to the branch and ends with 1, and the red line says "Switched to branch" and its name as if that were the fault; this task takes such a going for done and tells what the hook said.
  - Acceptance:
    - Cases of `git.test.js` on a scratch repo, each red by a break of its command line: to a branch of the repo's own, to one of a remote, which is made here and follows it, and to a new one, each by the command line of the spec with what Task 122 gave it; and with a changed file in the way git's refusal, the file's name in the page's words, and the branch, the index and the file as before.
    - Cases of the page, red first where the trial lacks it: the list by a click and by Enter, for each line of the rule; up, down and Escape; what is typed narrows it; 200 of each kind at most; "gone from the remote" and "only here"; "New branch" for a name that is no branch yet; the dim buttons, and no second going while one runs; a click on the branch that is checked out closes the list.
    - In the scratch Herdr on `here/`: checks 56 and 57, the second with `a.txt` changed and `lone` gone to.
  - Verify: the page's tests; the load check; the scratch Herdr; `herdr-app status` after the copy went live.
  - Dependencies: Task 122.
  - Files: `mods/changes-review/main.js`, `panel.js`, `history.js`, `main.test.js`, `git.test.js`, `history.test.js`.

- [ ] **Task 124: Fetch, Pull and Push, one at a time** (M)
  - Description: The three buttons as the spec's "Fetch, Pull and Push" has them, with what the trial lacks.
    One act of the network runs at a time: while one runs its button says so and none of the three takes a press, where the trial let a pull start beside a fetch or a push.
    While a pull runs the buttons that stage, commit and discard and the branch chip are dim; a fetch and a push leave them as they are.
    The tooltip of Fetch says that it asks every remote and that no branch and no file here moves.
    One that takes longer than its ten minutes is ended, and the red line says so.
    Under 420 px Pull and Push show their icon and their count alone.
    From Checkpoint P1, 2027-01-01, two that the review left for this task.
    A pull that ends while a read is under way says "Nothing new", though it brought something, as the page asks for no second read then: its case holds a read open.
    A tag named as the upstream is, such as `origin/main`, makes git write the upstream another way, and Push then reads "Publish": the upstream is matched by its whole name.
    From Task 122's build, 2027-01-02: where the outer git of a pull is ended by itself, the git that it started goes on and holds the output open, seen on an `fd::0` address; whether Herdr ends the two at its limit is for this task to show.
  - Acceptance:
    - Cases of `git.test.js` on a scratch repo whose remote is a folder beside it, each red by a break of its command line: a fetch that brings a commit and forgets a branch that is gone there, with no branch of the repo's own and no file moved; a pull that moves the branch forward; a push; a first push, which makes the branch there and its upstream here; and each refusal with its words and nothing moved: a branch that parted from its upstream, also under the keys the owner has, `pull.rebase` and `rebase.autoStash`, with a changed file that is neither put away nor lost; a remote that is ahead; and a remote that asks who one is, by the stand-in.
    - Cases of the page, red first where the trial lacks it: "Pull n", "Push n", the dim "Push", "Publish" and no Pull for a branch with no upstream, and none of the three with no remote or no branch checked out; one act at a time, for each pair of the three; the dim buttons while a pull runs; the two toasts of Pull and the two of Push; the tooltip; and the limit of ten minutes handed to `exec`, with the page's words where `exec` rejects for it.
    - In the scratch Herdr on `here/` and `other/`: checks 58 and 59, and the row at 420 px in a shot.
  - Verify: the page's tests; the load check; the scratch Herdr; `herdr-app status` after the copy went live.
  - Dependencies: Task 123.
  - Files: `mods/changes-review/main.js`, `panel.js`, `git.js`, `main.test.js`, `git.test.js`.

### Checkpoint P2: `four-acts`

Done when each of these holds:

- I go to another branch and make a new one from the page, and the chip, the graph and the changes follow: check 56 in the scratch Herdr, seen in its shots.
- With a changed file in the way of a branch the page says which file, and nothing moved: check 57 there, seen in its shots.
- A commit on Changes makes "Push 1", the press pushes it, the folder of the remote has it and the arrow on its row is gone: check 58 there, seen in its shots and by `git --git-dir` of that folder.
- Fetch makes "Pull 1" of a commit that was put into the remote, Pull brings it, and with a commit made here too Pull is refused with its words and nothing moved: check 59 there, seen in its shots.
- Each of the four runs the command line this plan names, and each refusal has its words: `node --test herdr-app/mods/changes-review/git.test.js herdr-app/mods/changes-review/history.test.js` passes.
- Nothing is forced, and git never asks at a terminal: `grep -nE -e '--force|\+refs/' herdr-app/mods/changes-review/git.js` prints nothing, and `grep -n 'GIT_TERMINAL_PROMPT=0' herdr-app/mods/changes-review/git.js` names the line of the program that all four run through.
- Nothing fetches, pulls, pushes or goes to a branch without a press, one act of the network runs at a time, and the buttons are dim while a pull or a going runs: `node --test herdr-app/mods/changes-review/main.test.js` passes.
- At a press git is told what this plan names: an `ext::` address is refused, a name that begins with a dash is not handed on, a new branch follows nothing, and what a remote says is drawn as it is seen: the cases of Task 122, in the same two files.
  From Task 122's build, 2027-01-02: such a name is handed on after `--` and taken for a name, and the case of what a remote says stands in `main.test.js`.

- [ ] Test
- [ ] Review
- [ ] Simplify
- [ ] Ship

- [ ] **Task 125: A click on a commit shows it on Changes** (M)
  - Description: Task 120 has the click's first form, and this is the rest of it.
    A click on a row of History shows Changes with that commit looked at, whichever of the graph's commits it is, also one that is not among the last 40, and a click on "Uncommitted changes" shows what is not committed.
    A merge is compared with its first parent and the first commit of a repo with nothing, and nothing of a commit can be staged, discarded or committed, as "The page" has it for one of the last 40.
    While a comment is half written the click is refused with the spec's words.
    Back on History the row that is looked at is marked and the graph is where it was left, for as long as the page lives: a read on Changes brings no commits and takes none away, by "The graph is read only while History is shown" of Architecture decisions.
    "Undo" stays through a look at a commit: its bar shows on "Uncommitted" alone and is there again after the look.
    From that checkpoint's ship, 2027-01-02: the list of what can be looked at drops a comment that is half written, with no word, where a row of History refuses (Open question 64).
    By the owner's answer of the same day the list refuses too, with the same words: this task builds it, with its case.
    And no case holds that a commit which is looked at has no button that stages, unstages or discards, though the page does it: this task has that case.
  - Acceptance:
    - Cases, red first where the trial lacks it and by a break of its line where it has it: a click on a row, on one past the last 40, on a merge, on a repo's first commit and on "Uncommitted changes"; the refusal with a comment half written, and nothing else changed by it; the marked row; "Undo" after a look at a commit.
    - In the scratch Herdr, check 55 on `here/`, and on `long/` with a commit three screens down: after the look the graph stands at the same row, by two shots laid over each other.
  - Verify: the page's tests; the load check; the scratch Herdr; `herdr-app status` after the copy went live.
  - Dependencies: Task 124.
  - Files: `mods/changes-review/main.js`, `panel.js`, `git.js`, `main.test.js`, `git.test.js`.

- [ ] **Task 126: History says what it left out** (M)
  - Description: `history.test.js` first holds the graph as the trial draws it, from made-up histories with a merge, a branch with no upstream, a tag and a remote's branch among them: each commit over its parents, a first parent that stays in its line, a line that ended free again, the rest on the last past seven, the dots, the marks of the branches, the tags and the remotes' branches, the cloud inside the mark of a branch whose upstream stands at the same commit, two marks or four and "+n", the arrow on each commit that the upstream lacks, and no stash.
    The page's cases hold a row as it is drawn at 420 px and at 640 px, with its short id and its author from 640 px on, and a subject, an author and a name of a branch or a tag with a character that draws as nothing drawn as one that is seen.
    Then what the trial lacks, and what Task 119 saw.
    Where there are more than 400 commits a last row says that older ones are not shown; the read asks for 401 to know it.
    The refs and the commits each end in a mark of their own, so a cut at a line's end is told as one within a line is.
    A read that was cut at its limit of bytes drops its half line, is drawn from what is whole, and says so (Open question 60).
    While Changes is shown no commit of the graph is read; the graph is read with the next read once History is shown, and after each act of the page.
    From Checkpoint P1, 2027-01-01: the rule past seven lines has its two cases in `history.test.js`.
    `panel.js` loads the kit, so a plain test cannot load it: what it draws of the graph is held in `main.test.js`, whose stand-ins keep each line with its color and its dashes.
    From that checkpoint's ship, 2027-01-02: a commit whose folders stand for a billion files makes git take 73 MiB more each second, on both tabs, and git goes on after Herdr has given the read up.
    Tried in a copy, and it held: `ulimit -t 30` before the git of a read, and `-c core.bigFileThreshold=64m` among its switches.
  - Acceptance:
    - The cases of the graph pass on the trial's rule, and each line of `inOrder`, `linesOf`, `badgesOf` and of the rule for the arrow, broken alone in a copy, turns one of them red; a line that no case can hold goes.
    - Cases, each red first: the last row for 405 commits and none for 400; the refs and the commits each cut within a line, with nothing of the half line drawn and the words that say so; and the read's call for the commits made on History and not on Changes, by the calls a stand-in wrote down.
    - In the scratch Herdr: `long/` ends in its row, `wide/` in its words, and `here/` draws what state 31 asks.
  - Verify: `node --test herdr-app/mods/changes-review/history.test.js`; the page's tests; the breaks, each in a copy of its own, side by side; the load check; the scratch Herdr; `herdr-app status` after the copy went live.
  - Dependencies: Task 125.
  - Files: `mods/changes-review/history.js`, `read.js`, `panel.js`, `main.js`, `history.test.js`, `main.test.js`.

- [ ] **Task 127: History has its keys** (S)
  - Description: The keys of the spec's "Keys on History", as a rule in `history.js` with its cases, which `main.js` hands what is there.
    They are the graph's while History is shown and no box is open, with no click before them, and `h` on Changes shows History.
    A key typed into the box of the list of branches, of a comment or of the commit is the box's alone, and Escape closes an open list before it goes back to Changes.
  - Acceptance:
    - Cases, each red first: each row of the table, on a page that was just shown and on one a row was clicked in; `h` on Changes, and not while a box has the keyboard; Escape with the list of branches open; and none of the keys with `cmd` or `alt` down.
    - In the scratch Herdr on `long/`, check 60 by real keys, each letter with its own key code, with no click on the graph before the first.
  - Verify: `node --test herdr-app/mods/changes-review/history.test.js herdr-app/mods/changes-review/main.test.js`; the load check; the scratch Herdr, each line by `ev`; `herdr-app status` after the copy went live.
  - Dependencies: Task 126.
  - Files: `mods/changes-review/history.js`, `main.js`, `history.test.js`, `main.test.js`.

### Checkpoint P3: `the-graph`

Done when each of these holds:

- A click on a commit shows it on Changes with nothing to stage, discard or commit, and History is afterwards where it was, with that row marked: check 55 in the scratch Herdr, seen in its shots.
- The graph of a made-up history has each commit over its parents, a line for each branch, its marks and its arrows, and History says what it left out: `node --test herdr-app/mods/changes-review/history.test.js` passes.
- A repo with more commits, or more branches and tags, than History reads says so: `long/` and `wide/` there, seen in their shots.
- `j`, `k`, Enter, `h` and Esc on History do what its table says, and a key typed into a box is the box's alone: check 60 there, seen in its shots.

- [ ] Test
- [ ] Review
- [ ] Simplify
- [ ] Ship

- [ ] **Task 128: History in the look, and in `paper`** (S)
  - Description: Each color of the row of the tabs, of the graph and of the list of branches is one that the theme names: six of the terminal's for the lines, what came for the arrow, and the page's own for the rest, with no color written in the mod but the clear one that `palette.test.js` lets through.
    Cases draw the three in two themes in which no two names have one color, as those of Task 108 do, and hold each part to its name.
    States 31 to 33 are captured and read, `paper` with `"appearance": "light"` in the scratch home's settings.
  - Acceptance:
    - The cases are red by a break of each name in a copy, and `node --test herdr-app/e2e/palette.test.js` passes.
    - States 31 and 32 at 420 px and at the window's width, and state 33 in `paper`, read at full size: nothing is cut off, laid over another thing or out of line, and every word is read on its ground.
  - Verify: the page's tests; `palette.test.js`; the load check; the scratch Herdr, three shots a state; `herdr-app status` after the copy went live.
  - Dependencies: Task 127.
  - Files: `mods/changes-review/panel.js`, `main.js`, `parts.js`, `main.test.js`.

- [ ] **Task 129: The amendment's documents** (S)
  - Description: `README.md` says in its `herdr-app/` line that the page has the history and the three acts.
    Each line of the spec that the build made otherwise has its dated line, and "What the trial lacks" under History says that each thing is built, and by which task.
    From the stop of Task 119's build, 2026-12-31: the two headings of History that are the second of their name in the spec, "What the trial lacks" and "Known and left", each get a name of their own, with a dated line under it (Open question 63).
    From Task 121's build, 2026-12-31: the spec gets the three things about other programs that only a comment of the mod said, each with a dated line where the spec has the part it is about (Task 121's Built lines).
  - Acceptance:
    - The link check prints nothing, in bash and in zsh, and the lint counts what it counted.
    - No line of the spec or of this plan is changed or taken out but by a dated line beside it: the diff of the two since the plan's approval holds additions alone, but for the boxes.
  - Verify: the link check; `git diff --stat`, read.
  - Dependencies: Task 128.
  - Files: `README.md`, `docs/ranch/SPEC.md`, `docs/ranch/plan.md`.

### Checkpoint P4: `history`, complete

Done when each of these holds:

- No key, no palette entry and no other mod came with it: `git diff --stat 7666eeb -- herdr-app/layouts/Ranch.json herdr-app/settings.json herdr-app/mods/tabs-nvim` prints nothing, and `cksum herdr-app/keys.json` prints what Task 119 wrote down, as git does not track that file.
- History and the row of the tabs are in the look and in `paper`: states 31 to 33, seen in their shots, and `node --test herdr-app/e2e/palette.test.js` passes.
- All of it holds on the last head: checks 54 to 60 once more there, seen in their shots.
- Everything else still passes: the unit test loop for its eight folders, the load check for its mods, `herdr-app status` with no error, and no `*.error` file.
- The documents say what is there: the link check prints nothing, and spec success criteria 118 to 131 each have their evidence.
- Nothing of the build is left behind: `ls /tmp "${TMPDIR%/}" | grep ranch-` prints nothing, and `herdr-app ls`, `hc ls` and `git status` read as before the phase.

The ship of this checkpoint sets the spec to done again and ticks this plan's last box.

- [ ] Test
- [ ] Review
- [ ] Simplify
- [ ] Ship

## Parallelization

- Tasks 6, 7 and 8 each need only Task 5 and touch the same three files, so the plan runs them in order.
- The plan runs Phase D in order: each slice is seen in the live window, which shows one scratch layout at a time.
- Each checkpoint's review runs in a fresh reviewer agent.
- The plan runs Phase E in order: Tasks 29 to 32 are one wave read as one diff, and Tasks 31 and 32 sort lines of the documents Task 30 moves.
- Tasks 35 to 38 follow Task 32 in order: Task 36 moves this Mac by the way Task 35 picks, Task 37 sweeps the lines outside the documents, and Task 38 reads the documents last, its own lines among them, so the wave is still read as one diff.
- The trials on stubs run one at a time, as the block tells a core and a Herdr started from a shell by the names their processes run under.
- Phase F waits for Checkpoint E's ship, as its tasks write in the documents and the README the rename moves and rewords.
- The plan runs Phases G, H and I in order, and each phase's tasks in order: each part stands on the one before, Tasks 43 to 45 write one module and one test file, Tasks 48 to 51 one pair of files, and every live press is seen in the one window, which shows one scratch layout at a time.
- Tasks 46, 52 and 57 write documents alone and could run beside their phase's code; they run last in it, so each says what was built.
- A read of docs or of installed source, as Task 40's ninth thing asks, may go to a helper agent; nothing that starts a Neovim, shows a layout or sends a click does.
- The plan runs Phases J and K in order, and each phase's tasks in order: Tasks 63 to 70 write one test file and Tasks 63 to 65 one spec file, each case is seen red on the config as the task before left it, and the live runs of Tasks 62 and 72 are in the one window, one hostile tree at a time.
- Task 81 writes documents alone and could run beside its phase's code; it runs last in it, so it says what was built.
- The reads of docs and of installed source that Phases J and K ask for before a line leans on a plugin may go to helper agents; nothing that stages a hostile tree for a live check, makes a space, sends a click or asks a save does.
- The plan runs Phase L's tasks in order: Tasks 84 to 92 write one test file, and Tasks 84 to 87 one file of the config, each case is seen red on the config as the task before left it, and the sweep of Task 83 has to run before the first fix.
- Within a task of Phase L its slow runs go side by side: the two larger test files split over processes, the mutations of Task 93 each in a copy of its own, and a pass of the sweep in ten parts.
- The three reviewers of Checkpoint L run at once, each on a copy of its own.
- The plan runs Phase M's tasks in order: Tasks 96, 97 and 101 write the tab bar's files and Tasks 96 to 99 the page's, each case is seen red on the code as the task before left it, and every look is in the one scratch Herdr.
- Within a task of Phase M its slow runs go side by side: the seven folders of the unit loop, the two larger files of `nvim/tests/` split over processes, with nothing else heavy beside them, and the mutations of Task 102 in a copy each.
- The three reviewers of Checkpoint M run at once, and before the checks, so nothing of theirs runs beside a click.
- The plan runs Phase N's tasks in order: Task 105 can stop the build, each file of the look is written against the table of Task 106, and Tasks 104 and 109 stand on one helper of the harness.
  Tasks 110 to 113 have no file in common and run in order all the same, as each goes live in what the owner works with, one part at a time.
- Within a task of Phase N its slow runs go side by side: the seven folders of the unit loop, the two larger files of `nvim/tests/` split over processes with nothing else heavy beside them, the seven programs of the look, eight starts that lack a plugin, and the mutations of Task 114 in a copy each.
- The three reviewers of Checkpoint N run at once, and before the checks.
- The plan runs Phase P's tasks in order: every one of them writes `main.js` or its test, each case is seen red on the code as the task before left it, and every look is in the one scratch Herdr.
- Within a task of Phase P its slow runs go side by side: the test files of the page, each a process of its own, and the breaks of Tasks 122 to 126 in a copy each.
- A read of the trial's code or of git's own documents may go to a helper agent; nothing that starts a Herdr, stages a repo for a live check or sends a click does.
- The three reviewers of each of Checkpoints P1 to P4 run at once, each on a copy of its own, and before the checks of the ship, so nothing of theirs runs beside a click.

## Risks and mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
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
| A mod folder seen before its `mod.json` is docked into the shown layout, or a bad save of `Ranch.json` leaves the sidebar on its last good version | Med | `mod.json` first, with `"place": "none"`; the block checked with `jq` in a scratch file and copied in once; `git diff` on `layouts/Ranch.json` and no `layout.error` after |
| The mod and the app chase each other over the block's height, or the height never settles on a size the app rounds | Med | Whether to resize is pure and tested, and only when `layout()` differs; Task 17 sees the file under `layouts/.state/` stop changing |
| ~~The scan's place cannot answer a window whose start moves, so the files are read whole at every run~~ | ~~Med~~ | ~~Task 15 settles what the place holds, tests first, with a run at a later start that reads no transcript byte; a slow or failed scan hides the model rows alone~~ Dropped 2026-11-29 with the totals scan |
| ~~`node` under the app's `exec` is not the shell's Node 26, or goes missing with a change of `mise`~~ | ~~Med~~ | ~~Task 12 shows the version from a mod; after that a missing `node` is a failed scan, named in the tooltip, and the limits stay~~ Dropped 2026-11-29 with the totals scan: the mod runs no `node` |
| The scratch sessions of Tasks 12 and 13 spend some of the limits they measure | Low | Three short messages each |
| The readout's rows take height from the two lists, which hold 90px each | Low | State 8's shots show both lists at the window's usual height; the owner says at Checkpoint D whether a shorter window needs more |
| The scratch Herdr reaches the live core or the live app, and a stop, a kill or a click meant for the scratch one lands on the owner's terminals or window | High | Its environment is exported in one inner subshell, which drops what a Herdr terminal hands down of the live core; nothing starts unless that environment finds no running Herdr and no core but one of its own; a core is its own when it differs from the live one by its id and by its pid and a `core.json` below the scratch folder holds its id, and no other is stopped; no process is ended but by a pid the run wrote down with the time it started, by the pid of such a core, or by the scratch folder's name in its command line; the guards tried on stubs before the first run (Task 26) |
| The scratch Herdr leaves a process, a session or a folder behind, or hangs the run | Med | One run that removes itself by a trap, each call bounded by `timeout`; `SCRATCH=<folder>` removes one left by a killed run, and ends its Herdr and its core by the pids that run wrote down even when neither answers; the folder stays while something of it still runs; the live core, lists and processes are compared before and after, and the run names what is left and then ends with 3 |
| The scratch Herdr's first start, on a home it has never seen, does more than open a window: a welcome screen, a check for updates, a core installed or fetched | Med | Its XDG folders are its own, as `hc --skill` asks of tests, so the bundle of an install lands in the scratch folder, and `HC_INSTALL_DIR` sends its `hc` and `herdr-core` links there too, which would else be written over the live ones in `~/.local/bin`; the links of the live install and both versions are kept before and after, and the folder stays if a link points into it; its usage report is off by `HERDR_TELEMETRY` and `DO_NOT_TRACK`, names the app reads; the tree of the scratch folder is kept with the reads, and Task 26 writes down what the first start made and showed |
| The gate reads as met on a pick that proves nothing, as `main` picked while `main` is shown, or on a Herdr that dies a few seconds after it is read | Med | The pick takes a layout other than the shown one, from the files that are there; the scratch Herdr is held to run and to answer for ten seconds after the first removal and after the last pick; a Herdr that died, a pick refused or no layout to pick each reads NOT MET and ends the run with 1 |
| The scratch core keeps its id where the block does not look, so the block finds no core of its own | Med | Inferred from the live core, whose `core.json` below its state folder holds the id its status gives; if the scratch one differs, the run shows no layout, stops no core, keeps the folder and says so, and the build stops for the owner with the tree of the folder among the reads |
| The shown layout's file vanishing breaks the app, on this Mac or on another machine at its pull | High | Shown first in the scratch Herdr, at once and after a restart; the delete on this Mac waits for its gate, and by then the window is on `ranch`, so the file deleted here is not the shown one |
| `layout.clone` writes other bytes than `cards.json`, or loses a click | Med | `cmp` before the delete; the file set to the bytes of `cards.json` and the clicks read again; a lost click set again by its command and recorded (Task 27) |
| A replace of the word turns the cards of the spaces into the layout, or a dated line of evidence is rewritten | Med | Each line read and sorted by the spec's test; the removed lines of the documents' diff read for a dated one that changed by more than a link's path (Tasks 31 and 32), and again by the checkpoint's reviewer |
| A link or an anchor breaks with the move | Low | The link check, file and heading, over every tracked Markdown file (Task 30), run again at both checkpoints |
| A clone whose name differs from its source's by case alone, on this disk, is refused, writes into the old file and keeps its name, empties the file or its clicks, or gives a tile the app names in lower case | High | Shown first in a scratch Herdr, the one clone, and the clone through `ranch-move` only when the one gives no tile named "Ranch", each judged by what `layouts/` lists in its case and by the status, the record and the file, after the move and after a restart, with Settings shot both times and the click said; nothing on this Mac moves before the record (Task 35); after the move the file is held to the bytes of `cards.json` from git and the clicks to the three, a lost one set again by its command (Task 36) |
| The proof passes a way that only seems to work: by a test of a path, which this disk answers for either case, or by a tile named from the word of the clone until the next start, or by a Herdr that stops once Settings opens | Med | The listing is read as `find` gives the names, held to `Ranch.json` beside the shipped three and no other, and the gate needs the read after the restart too and the scratch Herdr running ten seconds after each look at Settings; with `WAY=2` the click on `ranch-move` is set to 320 px before its clone, so the record tells a click the clone carried from one the file of clicks of `ranch` gives; a break of each was tried on stubs and failed its case (Lines the spec leaves to this plan) |
| A `ranch` left in a path passes every file read, ignore rule and test on this Mac | Med | The third grep, read line by line over the whole repo (Tasks 37 and 38, Checkpoint E); the shown layout held to `Ranch` by its exact name in the status after a capture |
| The welcome of a home the app has never seen covers the shots of Settings | Low | With `WAY` the scratch home has `frame.welcomed` on record before its first start, as this Mac's has; each shot is read at full size, and one that does not show the tiles proves nothing |
| The `wsl` key, or the writer that keeps it, changes this Mac's window or the rest of `settings.json` | Med | Status and a shot before and after; `git diff` on the file after the zoom round trip holds the key alone, or the build stops for the owner (Task 33) |
| The Windows proof is forgotten once the plan reads complete | Low | Its box stays open in Checkpoint F, the plan's status line says so, and the spec's status names it |
| One of the nine things of assumption 22 does not hold | High | Task 40 shows each before anything is built on it, with scratch things alone; one with no other way named in the spec stops the build for the owner |
| A Cmd-click leaves Cmd held, so the next keys are shortcuts, `cmd-q` and `cmd-w` among them | High | `cmdclick` presses, clicks and releases in one `cliclick` call and releases again when the call fails; the test holds the order and the release on its stub; it runs behind the looks `click` has |
| A Cmd-click or a key of a check lands in a terminal or a Neovim of the owner's | High | Every click and key of a check is in a capture's tab, its coordinates checked against a shot first; `cmd-e` and `cmd-g` are `global` bindings, which `drive.sh key` is kept to; `drive.sh` sends nothing unless Herdr is in front and the element at the point is Herdr's |
| A press closes a pane, or ends a terminal, that is not its own | High | The mod closes a pane only when its terminal carries the shown tab's label, a rule of `model.js` with its test; Task 51 holds a bystander pane and a hand-started Neovim to stay through every press |
| A check's Neovim writes `lazy-lock.json` or `lazyvim.json`, as a start of lazy.nvim on fresh data does, or reads and writes the owner's own Neovim data | High | A check starts Neovim through `scratch_nvim` alone, which stops with no scratch folder named and whose config folder holds copies of the two files and links to the rest, so the writes land in the copies; Task 41's base holds `nvim/` to what the owner had; a live press, which runs the owner's Neovim as it is, is the one other kind of run (Open question 19) |
| A hidden Neovim outlives its tab, its space or its capture, as a parked terminal has no pane for a close to end | Med | Task 40 sees what a close of a tab and of a space does to a parked Neovim, and stops the build if one is left running; every Neovim a check started is ended by its socket before its capture is removed; `pgrep -fl 'nvim.*--listen'` at every checkpoint |
| The two keys are bound in a form the app does not send to the mod | Low | The dot form is the spec's, `AGENTS.md`'s and the one `herdr-app do` names; Task 54 drives both keys in the scratch layout before `Ranch` moves, and a key that does not arrive stops the build |
| Herdr docks the new mod folder, or adds the mod to a layout's `link_handlers`, and so writes `layouts/Ranch.json` by itself | Med | `mod.json` first, with `"place": "none"`; a link rule is added only while a scratch layout is shown; `cksum` of `layouts/Ranch.json` before and after each such step, and a write of the app's is put back from git, whole, and said (Tasks 40, 47 and 55) |
| The two views do not open in a Neovim with no screen, so the module's tests cannot run headless | Med | Task 40's ninth thing tries it before a test is written; the other way is a scratch Neovim in a scratch `hc run` terminal with `--listen`, asked through `--remote-expr`, and the test line is written as it then runs |
| A tab gets two Neovims: two presses, two copies of the mod, or a reload in the middle of a press | Med | One flag while a press is at work; the tab's Neovim is found by its label at each press, never from memory alone; two clicks in a row are driven (Task 50, check 28) |
| The edit of `keys.json` breaks every key, or changes more than two lines | High | A copy kept first; the two lines put before the last entry of `global` in a scratch copy that `jq` reads, copied in once, whole; `diff` against the copy and no `keys.error` after; the copy put back is the way out; `ctrl-alt-shift-escape` cannot be rebound |
| The owner's window is left without its panels and with a way in that does not work | High | `Ranch` changes last, in Task 56, after the buttons, the keys and the links are each seen in a scratch layout; `git checkout -- herdr-app/layouts/Ranch.json` is the way back, and the panels' mods stay on disk |
| A check leaves a Neovim, a socket, a space, a repo, a probe or a scratch layout behind | Med | Each is made by a line or a step that names its removal; every checkpoint lists `herdr-app ls`, `hc ls`, the mods, the layouts, the socket folder and the Neovims that listen, before its commit |
| The restart of Task 40 or of Checkpoint I ends something of the owner's | Med | Each is asked first, as every restart of this plan is; terminals are the core's and keep running through `app.restart`, and what a parked Neovim does is the thing Task 40 is there to see, on scratch ones |
| A socket's path is longer than macOS allows, so a Neovim never listens | Low | The real path is some 50 bytes with a short tab id; `model.js` holds its length under 104 for the longest id the app gives, and the proofs keep their sockets under `/tmp` |
| LazyVim's colors, or the width Herdr gives the pane, sit badly in the window | Low | Not built against: the spec's open questions 9 and 11 are looked at again with the shots of states 15 and 16 and a day of use |
| One of the five things of assumption 25 does not hold | High | Task 60 shows each before anything is built on it, on a scratch copy and with nothing live; one that fails stops the build for the owner |
| A hostile tree does more in the owner's Neovim than write its canaries | High | A canary writes one empty file below the scratch folder and nothing else; the tree is written out in full in "Stage a hostile tree", which runs nothing of it, and is read once more on the disk before it is shown; each run of `drive.sh` is asked first; the tree's `prettier` passes its text on and does nothing else (Open question 27) |
| A click or a save of a live check lands in a Neovim or a file of the owner's | High | Every click is in the hostile tree's own space, its coordinates checked against a shot first; the save is asked of that tab's socket alone, by a tab id held to a plain file name, and writes no buffer that is no file below the `tree/` of a hostile tree; nothing is typed into a Neovim |
| A hostile tree, its space, its Neovim or a socket is left behind | Med | "Remove a hostile tree" ends the Neovim first, closes the space by its id only when the app lists it on the tree, keeps the folder while a Neovim still answers, and names what it leaves; each checkpoint lists `$TMPDIR`, `/tmp`, the socket folder, `herdr-app ls` and `hc ls` before its commit |
| A case passes because nothing ran: no linter, no git call, no status line drawn | High | Each case asserts its positive signal before its canary's absence and is seen red before its fix; Task 63 shows the cases fail with the linter taken away; each fix taken out alone turns its case red (Tasks 71 and 79) |
| The git case proves the machine's git config, or none, and not the tracked file | Med | A scratch Neovim's git reads no global config, so the case hands over the tracked `git/config` by `GIT_CONFIG_GLOBAL`, found by the test file's own path; it is seen red on that file before the key is in it, and fails in a scratch copy with an empty file handed over (Task 66) |
| `safe.bareRepository = explicit` stops a git the owner leans on, in a bare repo of their own or in a tool | Med | The spec has such a repo named from then on; Task 66 keeps what `git rev-parse` answers in each space's folder before the key and reads it again after, the unit test loop runs the mods' own git calls, and a difference is said at the build's stop; `git checkout -- git/config` is the way back |
| The harness's move changes or drops a case of `herdr.test.lua` | Med | The 82 names are kept before the move and held by `diff` after it and at both checkpoints; the file's diff is read hunk by hunk; a case made to fail still ends the run with 1 (Task 61) |
| `lua/harden.lua` or `local_spec` breaks a plugin that leaned on a path that is not absolute, or on a `.lazy.lua` | Med | What `:Lazy` lists as loaded is compared before and after Task 67, the health check runs with every edit, and the 82 cases of the module run on the same config |
| The pinned folder, `--no-globs` or `--format` changes how the owner's own Markdown is marked or saved | Med | Thing 5 of Task 60 on the full config; Task 64 saves a scratch copy of one of these documents before the fix and after it and says a difference; the shared rules are held to `bac0462` |
| lua_ls is slow, or absent from the scratch data, and its case passes or fails by timing | Med | The install line of "A scratch Neovim" installs the server; each wait is bounded; a request that never comes fails the case; the case passes three times in a row before Task 74 ends |
| The tab line cannot be made the same to the pixel by a `name_formatter`, as bufferline draws its own prefix in a color of its own | Med | State 21 is shot before the fix and after it; a difference is put to the owner with both shots at Task 73's stop, and nothing is built around it unasked; answered at Task 73's build: bufferline's own prefix is kept and escaped, and the two shots are the same to the pixel (Open question 35) |
| A route cannot be shown live: the app takes the path of check 35 for no link, or the config asks for no module that nothing answers | Med | `links` holds that path a second time as a link by its address; Task 62 finds the module first, with no click; a route not shown stops the build for the owner before any fix |
| A later release of a plugin drops an escape or changes a component a fix wraps | Med | The four cases of Task 77 and the closed states of Task 78 turn red at the run the lockfile rule asks for, before a commit that moves the lock; the tools of mason are pinned by no lock, so the same cases run at every checkpoint |
| A mutation, or a setting tried for a proof, is left in a tracked file | Med | Both are made in a scratch copy, whose config folder holds copies and no link; `git status --short` is read after each such task and names none of them |
| The closed state of a fix is built in Phase J with no case until Phase K | Med | A fix of Phase J is closed by how it is made, with no way back kept; Task 78 writes the case of each closed state red first and adds the notice where one is missing; the owner reads the list at Checkpoint K (Open question 28) |
| One of the three things of assumption 27 does not hold | High | Task 82 shows each before anything is built on it, in scratch copies alone; the plan step saw the first with the file missing and the third on the config as it is; one that fails stops the build for the owner |
| Holding a file type's scripts back breaks `open` or takes a type's settings where no backtick is, as the first form of that fix did | High | `herdr.test.lua` runs after every edit, and its case of the swap file 24 times at Task 87; one case holds that the six types in a plain folder have the comment style they have today |
| lazy.nvim, a plugin or a release of Neovim puts the loader of a file type's scripts before the config's autocmd again | Med | The two cases of Task 87 open a file and set a type through the whole config, so they turn red on it at the run the lockfile rule asks for; a mutation of Task 93 puts the loader first |
| The sweep passes over a way in, as its rig does not reach it | High | It has to find the six on the config as it is before it is believed; its record is made below Neovim and not by a wrap in Lua; the names of its tree come from a record of what was looked for; what a started program does in its turn is held by canaries alone, and the decisions log says what was not reached |
| A script of a file type, or a key of the sweep, does something to this Mac | Med | The sweep's Neovims have a state, a cache and a tree of their own under `/tmp` and `$TMPDIR`; the plan step ran all 816 types with the keys and a save, twice, and `cksum` of `nvim/` and `git/` was as before; `git status --short` is read after each run |
| A type of the sweep hangs a part, or takes its time from the others | Med | Each part is bounded at 110 seconds and says its last line; `hitest`, 27 seconds at each set, has a pass of its own; one that did not end is run by itself and named; Low Power Mode makes a pass some five times as long, so it is read first |
| git's key in the environment of a terminal of Neovim stops a git the owner leans on, in a bare repo of their own | Low | It is the rule `git/config` holds in every shell already, so nothing changes where that file is git's config; such a repo is worked in by naming it |
| The harness's `git/config` hides that a case leaned on a git with no config | Low | The three test files run on that change alone, before the fix it is for (Task 84); the cases that need another config name it |
| A release of Neovim says something for a command that fails with an empty error, or starts a server all the same | Low | A command that fails has started no program, so the state stays closed; the two cases of Task 91 count the notices and turn red at the run the lockfile rule asks for |
| The build grows by what the sweep finds | Med | Task 92 closes a way in only by the spec's rule and only in the files the spec names; one that is wide is logged and put to the owner; there is no second sweep |
| A press closes a page the owner is in the middle of, with a comment half written | High | The old page goes only once the new one is there; what was written is kept for its folder as the page closes, and is back when that repo's page is; Task 97 goes there and back by real clicks, with a comment open |
| The page takes the keyboard from a terminal, a menu or the palette, as it asks for it more often than before | High | It asks only where its own pane is the focused one and only as its tab is shown again; Task 98 holds each of the three to keep its keys, by real keys |
| Words typed on into the page after a tab is come back to act as its keys, and stage or fold a file | High | The box that was typed in gets the keyboard back, not the page (Task 98) |
| A key or a click of a check lands in the owner's window or in another app | High | `ev` posts to the scratch Herdr's process alone; no `drive.sh` is run in the phase |
| A check ends a Neovim of the owner's, as the scratch ones have their sockets in the same folder | High | A Neovim is ended by the socket named for a tab the scratch `herdr-app ls` lists, and by no other; the owner's sockets are listed before and after |
| `claude` in the scratch Herdr writes over the context feed of a live agent, by a terminal id both cores gave | Med | Its status line is `true` for that session; the feeds are read before and after |
| The live window loads half of a change, as it reads each file when it is written | Med | A task goes live whole, once green in the scratch Herdr, `main.js` last, and `herdr-app status` is read right after |
| The trial's code goes into the commit read by nobody, as it was tried and never reviewed | Med | The three reviewers read the whole diff since `74affda`, not the phase's part alone |
| A restart of the Mac takes the scratch Herdr and its helpers before the ship | Low | What each is and how it is made again is under "Lines the spec leaves to this plan" |
| The cost of a frame is over its bound with Low Power Mode on | Low | It is said with the mode it was measured in, and measured once more at the ship; the bound is four times what the trial saw |
| The page of a folder below its repo's top discards the wrong file, live until Task 96 is | High | Task 96 is first and goes live alone; what was discarded is kept, and Undo has it back; the owner is told with the plan |
| The new page reads what the old one kept before it is written, and a comment half written is lost | High | A page puts it back only once it is alone in its tab (Task 97), tried ten times on a page with no record |
| A page whose tab was just left takes the keyboard for another tab's | Med | It asks only while the tab it was drawn in is shown (Task 98), tried to and fro with a page in each |
| Herdr drops the key `theme` where it writes `settings.json` itself, and the look is gone at the next zoom | High | Task 105 sees it in the scratch Herdr before anything is built on it, and the build stops for the owner where it does |
| A check reads or writes the owner's own history, account, fish or Neovim state | High | `look_env` starts from an empty environment with a home of its own, filled with copies and no link; a start that lacks a plugin has folders of its own; atuin has no daemon there, and what runs from a look is told by its folder and ended by its id |
| A drawn program leaves its sockets where the owner's sessions have theirs, or its atuin answers one of the owner's shells | Med | Each has a temp folder of its own in the look, tried 2026-12-28 by a count of the shared folders before and after; the `find` of "What every checkpoint runs" holds it |
| The script of the status line is live in every session at once, and a broken one takes the limits and the contexts from the sidebar | High | It is made in `$TMPDIR`, held by the plan's check in both shells, and copied over whole; the copy from before is kept until the ship |
| `fisher` is run with no network and takes its own files and the prompt's away, as an update did in a scratch home | High | `remove` alone is run, which asks for no network, and never `update`; a copy of the record is kept, and git has the files |
| A start of Neovim writes the tracked lock anew, without the line of a plugin it could not install | Med | No start of a check is on the tracked config folder itself; `nvim/README.md` says how the line comes back; `cksum` of the lock is read after each task |
| With `come` in `ansi4` two states of the page fall into one color, as "Sent" did at the plan step | Med | The cases of Task 108 draw the page in two themes in which no two names have one color, and hold the states apart |
| The plugin of Neovim's moves a tone or a group with an update | Med | `theme.test.lua` is one of the files the lockfile rule asks for before a commit that moves the lock |
| Another terminal, here or on another machine, has other 16 colors, and what names them is not the look there | Low | It follows that terminal, which is what naming them is for |
| An update of Claude Code renames a token of its themes | Low | It passes over a token it does not know and draws in the theme it is based on; `look_draw claude` names what is foreign |
| The colors of a made-up reading reach the owner's sidebar, as the scratch Herdr reads the owner's folder of contexts | Low | It is written only for a terminal whose id no live one has, looked up right before, and goes with that terminal |
| A repo somebody else wrote runs programs of its own at a press of Fetch, Pull, Push or a branch | High | By the owner's answer to spec Open question 22 its hooks and the programs it names for a remote run, as at a commit; what else it could run is closed by the switches of Task 122, each held by a case with a canary, and what no switch holds is named under "What git is told for the four acts" |
| A test or a check reaches a real remote, or pushes to one | High | A remote is a folder beside the scratch repo, or the stand-in on `127.0.0.1`; the tests' git has no global config and a home of nobody |
| A check of the four acts is pressed in a repo of the owner's, as the scratch Herdr's `home()` is the owner's | High | The folder of the page is read in a shot before each press, and is one under the repos of History |
| The press of Task 119 leaves the owner at a window of a credential helper | Med | What this Mac names for it is read first, the owner is told before the press, and the build stops there for their answer |
| The trial's code goes into a commit read by nobody, as it was tried and never reviewed | Med | The three reviewers of Checkpoint P1 read the whole diff since `7666eeb`, the trial with it |
| The live window loads half of a change, or the trial's stored sizes meet code that no longer knows them | Med | A task goes live whole, once green in the scratch Herdr, `main.js` last, and `herdr-app status` is read right after; nothing reads `dock` from Task 120 on |
| Taking the comments out changes a line of code | Med | The script of Task 121 holds each line that came to the line that went, and the cases pass with the same counts |
| Words typed into the box of the list of branches act as keys of History, and show a commit or leave the tab | High | The keys of History do nothing while a box has the keyboard (Task 127), by cases on stand-ins that keep the two rules of the keyboard, and by real keys |
| A branch is gone to while a file is being discarded or a commit runs, and the tree is left between the two | Med | `doing` holds the tree for one act at a time (Task 123), by a case for each pair |
| "Undo" puts a patch back on another branch than it was taken from | Med | A going to a branch ends "Undo", by a case of Task 123; the files stay in the folder of what was discarded |
| A key or a click of a check lands in the owner's window, or the scratch Herdr takes the front as it starts | High | `ev` posts to the scratch Herdr's process alone; it is started while the owner's hands are still, gives the front back at once, and stands on a workspace of its own |
| The scratch Herdr, a stand-in or a scratch repo is left after a checkpoint | Low | Each is ended by its id and removed by its line; the `ls` and the `pgrep` of "What every checkpoint runs" are read after each |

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
8. ~~The spec's open question 4, what the app shows when the shown layout's file vanishes: answered by Task 26.~~
   Answered 2026-12-02 at Task 26: the app keeps the layout it loaded until its next start, then shows `main`, with no error, and another layout can be picked (spec decisions log).
9. ~~What the app does with `layouts/.state/cards.json` once `layouts/cards.json` is gone.~~
   Task 28 records it, and no file there is removed by hand.
   Answered 2026-12-02 at Task 28: the app leaves it where it is (spec decisions log).
10. ~~What the first start of the scratch Herdr does besides opening a window: a welcome, a check for updates, a core installed into its own data folder, fetched or not.~~
    Task 26 records it; a change of either version, or of the live core, stops the build for the owner.
    Answered 2026-12-02 at Task 26: the welcome dialog, which `overlay.close` does not close, two images of the update notes fetched, and no core installed; neither version and not the live core changed (spec decisions log).
11. `.audit/rename-and-wsl.todo.md`, untracked at the repo's root, is the grill session's checklist and says to delete it when done.
    It stays out of both commits, and goes at Checkpoint F with the owner's word, as do the two `herdrwsl-` folders an earlier session left in `$TMPDIR`.
12. Whether a scratch core writes its id to a `core.json` below the scratch folder, as the live one does below `~/.local/state`, and whether `HC_INSTALL_DIR` keeps the links of an install out of `~/.local/bin`.
    The first is inferred from the live core, and the second is read in `hc --skill`.
    Task 26's first run shows both, and its tree of the scratch folder is the record.
    Answered 2026-12-02 at Task 26: the scratch core keeps its id in a `core.json` below the scratch folder; the first start installed nothing, so `HC_INSTALL_DIR` was not put to the test, and no link of the live install moved (spec decisions log).
13. ~~What the app does with a clone whose name differs from its source's by case alone, on this disk: whether the one clone or the clone through `ranch-move` gives a tile Settings names "Ranch", after the move and after a restart.~~
    Task 35 shows it; if neither way does, the build stops for the owner, and nothing on this Mac moves.
    Answered 2026-12-03 at Task 35: the one clone is refused, `File exists`, and the window stays on `ranch`; the clone through `ranch-move` gives a tile Settings names "Ranch", after the move and after a restart, so this Mac takes it (spec decisions log).
14. ~~What the app leaves under `layouts/.state/` of `ranch` and, by the second way, of `ranch-move`, and whether `overlay.close` with no id closes Settings, as the spec's Commands close it.~~
    Task 35 records both for the scratch Herdr and Task 36 for this Mac, where the question is struck through and answered; no file under `layouts/.state/` is touched by hand.
    Answered 2026-12-03 at Tasks 35 and 36: the app keeps the files of clicks of `ranch` and `ranch-move` after their layouts' deletes, and writes the clicks of `Ranch` into the one of `ranch`, which keeps its lower-case name, so `layouts/.state/` lists `ranch.json` and `ranch-move.json` and no `Ranch.json`; `overlay.close` with no id closes Settings, the overlay `frame-settings` (spec decisions log).
15. `drive.sh` has no Cmd-click, and the eighth thing of assumption 22 and pointer check 24 each need one.
    Proposed: Task 40 adds `cmdclick X Y` first, tests first, as the proof's one tool, and Checkpoint G's commit carries it.
    The other way: the owner's hand clicks for the proof, and `cmdclick` comes as a task of its own in Phase I.
    Answered 2026-12-07 at the plan's approval: as proposed (spec decisions log).
16. `nvim-pane` has no button and no key of its own in the spec's table of parts: both are ways in, of `nvim-entry`.
    So the part has to be proven by something that is neither.
    A mod's command can be sent from a shell: `herdr-app do <mod>.<command>`, which `herdr-app commands` does not list and the plan's first draft missed (the plan step's review, and the answer of `herdr-app do` to an unknown name, 2026-12-07).
    Proposed: the clone hears its two commands from Phase H on, the phase's presses are sent by `herdr-app do tabs-nvim.files`, and Phase I adds the buttons' press and light and the two bindings of `keys.json`.
    The other way: `main.js` stays the shipped file until Phase I, and Phase H drives a scratch copy of `model.js` and `nvim.js` through a probe mod.
    Answered 2026-12-07 at the plan's approval: as proposed (spec decisions log).
17. The clone is made by `cp` and not by `mod.clone`.
    `mod.clone` rewrites `mods/tabs/` to `mods/tabs-nvim/` in three lines of `main.js` and copies four SVG files, which the spec's `diff` and its Project structure do not have.
    Proposed: `cp`, so the clone draws the window buttons from the shipped `mods/tabs/`, which the app restores at every start, and has no `clone.test.js` that looks for the shipped mod's name, as `main.js` names it.
    Answered 2026-12-07 at the plan's approval: as proposed (spec decisions log).
18. The clone upkeep's drift test holds every clone to one version: `spaces-cards`, `agents-context` and `Ranch.json` name 0.1.18, and `tabs-nvim` is cloned from `tabs` at 0.1.20, the version the app is at.
    The uptake of the three to 0.1.20 is the owner's to start, and is not this work.
    Proposed: the test holds the three to one version as it does, and `tabs` to its own, with one line of the upkeep spec saying that the next uptake moves all four to one version and the test back to one rule.
    The other way: the owner runs the uptake to 0.1.20 first, and Phase H starts from four clones at one version.
    Answered 2026-12-07 at the plan's approval: as proposed (spec decisions log).
19. The spec's Never has "run a check against the owner's own Neovim data", and its pointer and key checks start Neovim from the mod, which runs it as the owner's press will, on the owner's own data.
    Proposed reading: the install check, the health check and the module's tests run on scratch data, always; a press in the live window runs the owner's Neovim as it is, in a capture's repo, and what it leaves there is the history of some scratch paths.
    The other way: the mod takes the program to start from a prop of its block, so a scratch layout can start Neovim with scratch folders, at the cost of a prop no owner's layout uses.
    Answered 2026-12-07 at the plan's approval: as proposed (spec decisions log).
20. Two of the three toasts cannot be staged for real: no other machine is there, and `nvim` is found.
    Proposed: state 18 takes those two from a scratch copy of the mod with one input changed, and the unit tests hold what each says; the third is staged for real.
    Answered 2026-12-07 at the plan's approval: as proposed (spec decisions log).
21. What a scratch layout leaves under `layouts/.state/` once its file is removed: the app kept the files of `ranch` and `ranch-move` (question 14), and no file there is touched by hand.
    Proposed: Task 40 reads and says what `nvim-proof` leaves, the later scratch layouts are held to the same, and what stays is left unless the owner says otherwise at Checkpoint G.
    Answered 2026-12-07 at the plan's approval: as proposed (spec decisions log).
    The owner's word 2026-12-07 at the approval of Phase G's build: remove them. `layouts/.state/nvim-proof.json` and the empty `data/nvim-probe/` were removed that day, with `Ranch` shown, and the other files of `layouts/.state/` kept their `cksum`.
22. The amendment restarts the app twice: at Task 40, for the second thing of assumption 22, and at Checkpoint I, for restart check 4 and success criterion 51.
    Each is asked first.
    Proposed: both stand, as the first decides what a hidden Neovim is after a restart and the second shows it on the built thing.
    Answered 2026-12-07 at the plan's approval: as proposed (spec decisions log).
23. The repo's `.gitignore` has `herdr/` at line 63, for the retired folder at the repo's top, and with no `/` before it the rule hides `nvim/lua/herdr/` too: `git check-ignore -v nvim/lua/herdr/init.lua` names it (seen 2026-12-07).
    The spec says nothing in `.gitignore` hides `nvim/`, and names no change of that file but the two rules of `herdr-app/`.
    Proposed: Task 41 makes the rule `/herdr/`, which is what it was written for, Checkpoint G's commit carries it, and the spec's line gets a dated correction at this plan's approval.
    The other way: the module takes another folder's name, which the spec's every mention of `lua/herdr/` and `require'herdr'` would follow.
    Answered 2026-12-07 at the plan's approval: as proposed (spec decisions log).
24. The spec names two snapshots of the shipped `tabs`, `main.js` and `mod.json`, and `drift.js` counts every file of a shipped mod folder: the four `win-*.svg` of `mods/tabs/` would have the live test name `tabs` as changed at every run.
    The upkeep's "Move the snapshots" and "Set cloned_from.version" name five files and three clones, and `move.test.js` runs them as written.
    Proposed: the snapshots are all six shipped files, `.gitignore` lets the pictures of `upstream/mods/tabs/` through, both lines of the upkeep take the third clone at Task 52, tests first, and the spec's line on the snapshots gets a dated correction at this plan's approval.
    The other way: `drift.js` learns to pass over pictures, which would also hide a picture a release adds or drops, though `main.js` names each by its path.
    Answered 2026-12-07 at the plan's approval: as proposed (spec decisions log).
25. The spec has the link rule's pattern leave out pictures, PDFs, archives and media by their endings, and link rules are Rust regex, which has no look-ahead (`AGENTS.md`).
    Proposed: Task 40 tries such a pattern; if none can be written, the rule takes every file and the link decision passes those endings, so a click on one goes where it went before all the same, and the spec's line on the pattern gets a dated correction.
    Answered 2026-12-07 at the plan's approval: as proposed (spec decisions log).
    Settled 2026-12-07 at the approval of Phase G's build: such a pattern can be written, and the owner chose the other way all the same, the rule `.` with the handler passing those endings.
26. The spec's entry of 2026-12-22 has this file with "ten findings of the same kinds", MD060 and MD040, and the owner's shared rules name ten of four kinds (run 2026-12-22): six of MD060, all on the delimiter row of the Risks table, one of MD040, the fence of the dependency graph, two of MD033, `<mod>.<command>` in an answer of `herdr-app do` quoted in Architecture decisions, and one of MD038, the code span of dated evidence that holds a space as it was seen, under "A scratch Neovim".
    None is of MD029 in this file.
    Fixed at the plan step: the seven of MD060 and MD040, the row given its spaces and the fence the language `text`.
    Proposed: the one of MD038 stays, as the spec's four of that kind do; the two of MD033 are closed by a code span around the quoted answer, at this plan's approval; and the spec's entry gets a dated correction of its count of kinds then.
    The other way: all three stay, and the file keeps three findings.
    Answered 2026-12-22 at the plan's approval: as proposed (spec decisions log).
27. The spec has a canary do nothing but write its one empty file, and one save show two routes, checks 31 and 32.
    conform drops the text of a formatter that prints nothing, "Aborting because a formatter returned empty output" in its installed source, so a `prettier` of the tree that only writes its canary may end the save before markdownlint's formatter runs.
    Proposed: the tree's `prettier` is two lines, the canary's write and `exec cat`, which hands its text on unchanged; the write is the canary, and the second line is the stand-in for a formatter and does nothing of its own.
    The other way: it ends after its write, and checks 31 and 32 take a save each, on two files, if conform is seen to stop there.
    Answered 2026-12-22 at the plan's approval: as proposed (spec decisions log).
28. The spec has every fix fail closed and loud, with a case of its own, and names the cases of the closed states after Phase K's in its Testing strategy and its criteria; the owner's word at the plan step puts them in Phase K.
    Proposed: a fix of Phase J is built closed, by keeping no way back to what it replaces, and Task 78, in Phase K, writes the case of every closed state of both phases, red first, and adds the notice where a guard would else fail in silence.
    So Checkpoint J ships fixes whose closed states have no case yet, for the length of one phase.
    The other way: each fix's closed state and its case come with the fix, in Tasks 63 to 68, and Task 78 holds Phase K's alone.
    Answered 2026-12-22 at the plan's approval: as proposed (spec decisions log).
29. The spec has `init.lua` run `lua/harden.lua` by its first statement and does not say how.
    A `require("harden")` finds the config's file while it is there; were it missing, Lua would go on to `package.path`, which `./?.lua` still leads at that moment, and run a `harden.lua` of the working folder.
    Proposed: the statement is a `dofile` of the file by its path in the config folder, so a missing file is an error and nothing is searched; the closed state of Task 78 holds it with a canary of that name in the working folder.
    The spec's line on the statement gets its dated word at this plan's approval.
    Answered 2026-12-22 at the plan's approval: as proposed (spec decisions log).
30. The spec has the format check take "this amendment's Lua", and three of its files do not exist until their tasks: a check that names them fails until then, and one that names files misses the next one added.
    Proposed: the check takes `nvim/init.lua`, `nvim/lua` and `nvim/tests` whole, so the starter's files and the owner's `lua/plugins/markdown.lua` are held to `stylua.toml` too; it prints nothing on the config as it is today (Lines the spec leaves to this plan).
    The other way: the line names each file of the amendment, and gains them task by task.
    Answered 2026-12-22 at the plan's approval: as proposed (spec decisions log).
31. The spec has `git diff` on `git/config` show "the one key and no other line", and the file has no section `[safe]`.
    Proposed: the diff is the section's line and the key under it, with one empty line before them as between the file's other sections, and criterion 60 is read so.
    Answered 2026-12-22 at the plan's approval: as proposed (spec decisions log).
32. The spec has the five routes clicked green once, criterion 64, and the owner's word at the plan step puts those clicks at the end of Phase J.
    Phase K then writes in each file a route's fix lives in: `lua/harden.lua` (Task 76), `lua/plugins/harden.lua` (Tasks 73 to 75 and 78), `lua/plugins/markdown.lua` (Task 78), and `init.lua` if a closed state asks it.
    So the code that ships at Checkpoint K is held on the five routes by its cases alone, with no screen, unless it is clicked again.
    Proposed: Checkpoint K clicks checks 31 to 35 once more, green, as Task 72 did, each run of `drive.sh` asked first.
    The other way: no click after Task 72, the routes held by `harden.test.lua` from there on, and Checkpoint K's box and its line in "What every checkpoint runs" go.
    Answered 2026-12-22 at the plan's approval: as proposed (spec decisions log).
33. The ship of Checkpoint J found three routes that neither phase names, each older than this work and open in the owner's Neovim today, and one gap of the generic guard (spec decisions log, 2026-12-23).
    jsonls is taken from `node_modules/.bin` of a JSON file's root before the one on `PATH`; the python3 provider's check runs an `import` in Neovim's working folder at the first Python file of a session; and a worker thread starts with Lua's own two relative paths, where blink.cmp asks for a module once a completion is accepted.
    The generic guard holds a program in a tree's `node_modules/.bin` alone, and conform and nvim-lint take some tools from `vendor/bin` and `bin` of a tree too, none of them a tool the config lists today.
    Proposed: the spec and this plan are amended before Phase K's build, and the four become tasks of Phase K, each case red before its fix, with the guard widened to the language servers that are on.
    The other way: the three routes are closed before Phase K, as a fix of their own with its own commit; or a route is left as a known thing, and `nvim/README.md` says so.
    Open: the owner's answer at the ship was one word and chose neither way, so it stays as proposed until the owner says.
    Answered 2026-12-25 by the spec's amendment of that day, approved the same day: the three routes are closed and the guard is widened, in Phase L, by Tasks 85, 86, 88 and 90 (spec decisions log).
34. The fix of the flake of `herdr.test.lua` left four things, each put to the owner with it (spec decisions log, 2026-12-23).
    No case holds that no Neovim of a case fetches mason's registry, nor that lazy.nvim fetches none: a trial of the harness, not kept, fails a case whose Neovim starts `curl` or `wget`, at the cost of one more folder on the `PATH` of every Neovim of a case.
    blink.cmp starts `curl` for its own library in the cases that enter Insert or command-line mode, and writes into the plugin data of whoever runs the test, in the base too.
    With no view open and an error's split beside a help page, a file's own window is beside that split, 60 columns by 4 rows.
    And no case holds that `open` passes over a view which is a float, though without that look it fails with `Cannot split a floating window`.
    Seen 2026-12-25 at the ship of Checkpoint L: a case of `harden.test.lua` was red on fresh scratch data for want of that library, and waits for it now, so on such data it needs the network until the install line fetches it (spec decisions log).
    Proposed: the check of the harness is kept, with the hardening's cases run on it first; the install line of "A scratch Neovim" fetches blink.cmp's library, so a test fetches none; a file's own window goes beside the window that has the keyboard where no view is open; and the look past a float gets two lines in the body of a case, the count still 82.
    The other way: each is left as a known thing, and `nvim/README.md` says so.
    Open: the owner's answer at the fix was one word and chose neither way, so it stays as proposed until the owner says.
    Answered 2026-12-25: as proposed, all four built (spec decisions log).
    The window beside the keyboard has a case of its own, which the look past a float gets its lines in, so the count is 83 and not 82.
35. The spec's fix for bufferline's names, `show_duplicate_prefix` off and a `name_formatter` of this work, changes the tab line in more than the color this plan's risk names (spec decisions log, 2026-12-24).
    Measured at Task 73's build on a scratch Neovim: two buffers whose folders share a name too read alike, a long folder pushes the name out of its tab, a long name is cut elsewhere, and the folder loses the prefix's own color and slant.
    Proposed: bufferline's own prefix stays on, and each `%` it gives is doubled by a wrap of the function that makes it, as the root's name is wrapped for lualine, so the tab line is the same to the pixel; the fix leans on a function no option of bufferline names, which the case holds at each run the lockfile rule asks for.
    The other ways: the spec's fix as written, its changes judged at the stop with both shots; or a `name_formatter` that rebuilds bufferline's depth and cut, with the color still lost.
    Answered 2026-12-24 at Task 73's build, with the go-ahead for the scratch space: as proposed (spec decisions log).
36. The lua_ls of the owner's Neovim and the one a scratch Neovim gets are two releases, and Task 74 was written for the older (spec decisions log, 2026-12-24).
    The owner's is 3.19.2, where either item of the request to trust a plugin is a yes; mason gives fresh scratch data its latest, 3.19.4 today, where the No refuses, by a fix of 3.19.3.
    The handler of Task 74 answers with no item, which refuses on both, and its case passes on both.
    Task 74's second acceptance line, the case failing "with the canary written" under the No, holds on 3.19.2 alone: it was shown there on a second scratch Neovim, staged with `:MasonInstall lua-language-server@3.19.2` after the install line, and on 3.19.4 the case fails under the No by the answer, with no canary.
    Proposed: the line is read as met so, with a dated line under Task 74; the lines of "A scratch Neovim" stay as they are, so each checkpoint runs mason's latest; and the README's line on the No names the release, at Task 81.
    The other way: the lines of "A scratch Neovim" install the owner's release of lua_ls, so each checkpoint runs what the owner runs.
    The owner's own lua_ls stays at 3.19.2 until the owner updates it in Mason, which no task of this plan does.
    Open: the owner's answer at Task 74's stop was one word and chose no way, so it stays as proposed until the owner says.
    Answered 2026-12-25: as proposed, with the dated line under Task 74; the README has named the release since Task 81.
37. lua_ls runs a second file of a tree, and asks nothing before it does (spec decisions log, 2026-12-24).
    A tree's `.luarc.json` that sets `workspace.checkThirdParty` to `Ask` and names a folder of the tree in `workspace.userThirdParty` has the server run the `config.lua` of each folder in it, once a Lua file of the tree is opened.
    Seen at Task 74's build on 3.19.2 and on 3.19.4, the canary written and no request to trust made; it is on neither list of the spec, it is older than this work, and the handler of Task 74 does not touch it.
    Proposed: it becomes a task of Phase K, its case red before its fix: lua_ls is started with `--configpath` and a file of the config that sets `workspace.checkThirdParty` to `false`, which the server ranks above a tree's `.luarc.json`.
    From the ship of Checkpoint K, 2026-12-25: `Apply`, `ApplyInMemory` and `true` have the server run it as `Ask` does, on 3.19.4, and `false`, `Disable` and no key do not, so a fix that looks for `Ask` alone would miss three.
    Seen to close it on both releases, in a look where the file set `runtime.plugin` to nothing too; with that second key the request of Task 74 is never made, so the task says which of the two holds the plugin, the file or the handler.
    The other ways: `init_options.workspaceTrusted = false`, the server's own switch, which closed both on 3.19.4 and does nothing on the owner's 3.19.2; or it is left as a known thing, the eighth, and Task 81 logs it in the spec's "Known and not closed" and in `nvim/README.md`.
    Open: the owner's answer at Task 74's stop was one word and chose no way, so it stays as proposed until the owner says.
    Answered 2026-12-25 by the spec's amendment of that day, approved the same day: closed as proposed, in Phase L, by Task 89 (spec decisions log).
    The file holds the one key and not `runtime.plugin`, so the handler of Task 74 goes on holding the plugin, and the fix looks at no value of the tree's, so all four that run it are closed.
38. Task 75's build left two things, each put to the owner with it (spec decisions log, 2026-12-24).
    A case with a canary for a `.lazy.lua` is possible with no screen, where Task 75 has its three cases hold a way in by its setting alone: a file of trusted files written into the state folder of the case has Neovim hand the `.lazy.lua` over with nothing asked, as the look saw of a file trusted by `:trust`.
    And a Neovim started in a terminal that nothing answers says E1568, that the terminal did not answer its request for the background color: seen in each of the four starts of the look that had a screen, and the harness starts the Neovims of its cases that have a screen the same way.
    Whether each of those says so was not looked at, and the cases pass.
    Proposed: the case with a canary is not built, and the case stays the setting, as the spec has it: it would lean on the format of Neovim's file of trusted files, and what it would add is a release of lazy.nvim that no longer knows the option by its name, where Neovim's own question still stands before the file.
    And E1568 gets one look, on a scratch Neovim, with nothing of the harness changed by it: whether a Neovim of a case says it, and what it costs a start.
    The other way: the case with a canary is built, beside the one of the setting, the count of `harden.test.lua` one more; and E1568 is left as a known thing of the harness.
    From the ship of Checkpoint K, 2026-12-25, a third way for the case: with a `.lazy.lua` in the working folder it asks lazy.nvim's `find_local_spec` besides, which gives nothing as the config is and the file once the option is renamed in a scratch copy; it needs no canary and no file of trusted files.
    Open: the owner's answer at Task 75's stop was one word and chose no way, so each stays as proposed until the owner says.
    Answered 2026-12-25: as proposed; the case is not built, and the look at E1568 is taken (spec decisions log).
39. Task 76's build left two things, each put to the owner with it (spec decisions log, 2026-12-24).
    Snacks' picker reads a modeline by a parser of its own, for the `ft` of a file it previews, whatever `modeline` is: on the tracked config with the fix, a `named.txt` whose second line is `-- vim: ft=lua` is `text` to Neovim, and its preview in the files picker is colored by the parser of Lua.
    It sets no option of a buffer the owner edits and none of Neovim as a whole: the name picks among the parsers and the syntax files that are installed, as a file's own name does, and Neovim refused `../x` as the name of a parser and as the name of a syntax.
    And the comment above `show_file` in `nvim/lua/herdr/init.lua` names "a line taken for a modeline" as a thing that goes wrong as a file is read, which no longer comes on this config; the file is none of the hardening's, on no task's list of Phase K and not in Checkpoint K's commit.
    Proposed: Snacks' parser is left as it is, as no code of the tree and no way in, and Task 81 says it in one line of the README's part on the hardening.
    And Task 81 changes that one comment, with the README's line that names a modeline, so `nvim/lua/herdr/init.lua` joins the files of Checkpoint K's commit.
    The other ways: Snacks' parser is logged as one known thing more, in the spec's "Known and not closed" and in `nvim/README.md`; and the comment stays as it is.
    Open: the owner's answer at Task 76's stop was one word and chose no way, so each stays as proposed until the owner says.
    Answered 2026-12-25: as proposed; the README had no such line yet and the comment still named a modeline, and both are written now.
40. Task 77's build left two things, each put to the owner with it (spec decisions log, 2026-12-24).
    The title of the `herdr` module holds a second name, the working folder's last part, when no file is current, and a tree chooses it where a Neovim is started in a folder of it: the statement that escapes the title escapes it with the file's, and by a look a Neovim started in a folder whose name is two expressions draws the name as text and writes no canary, where the name put in unescaped by hand writes it.
    It has no case of its own, as this plan and criterion 67 name four, and a change of the module that escaped the file's name alone would pass the four cases.
    And the eight mutations of Task 77, each of the four escapes taken out and each made to double the first `%` alone, three of the four in a pinned plugin's file of the scratch data, are on no list of Task 79, which runs Phase J's ten and Phase K's on the final code.
    Proposed: no case for the title's other name, as the one statement escapes the title whole and the title's case turns red when it goes.
    And the eight are not run again at Task 79, as each of the four cases fails at its first half, the name drawn as text, when its escape goes, whatever becomes of its canary.
    The other ways: a fifth case, on a working folder whose name is an expression, at Task 78's build, the count of `harden.test.lua` one more; and Task 79's list gains the eight, run by `mut.sh` of `$TMPDIR/phasek-work/t77`.
    Open: the owner's answer at Task 77's stop was one word and chose no way, so each stays as proposed until the owner says.
    Answered 2026-12-25: as proposed, nothing is built.
41. Task 78's build left four things, each put to the owner with it (spec decisions log, 2026-12-24).
    The closed state of `modeline` is not built: the one thing seen to close a buffer whose `modeline` is on again is `modelines` at 0, and that changes two things while nothing is missing.
    Snacks' own parser of a modeline then reads every line of a file it previews, 132 ms a call on 20,000 lines and 3.1 ms on 500, where a call takes 0.06 ms today, and a `setlocal modeline` of the owner's own reads no modeline until `modelines` is raised as well.
    The closed state of `safe.bareRepository` is not built: with a git that reads a config without the key the route is open and nothing says so, by a look.
    The key in a Neovim's environment, by `GIT_CONFIG_COUNT`, closes it for each git that Neovim starts, and a notice, by a question to git as a Neovim starts, would come in every Neovim of the three test files unless the harness handed each one the tracked `git/config`.
    A request of lua_ls as a warning, in words that are not known, is dismissed and said, as built.
    And the load of the system's sqlite is tried at each start on macOS, so its notice comes as a Neovim starts, as built.
    Proposed: `modelines` stays at 5 and the fix of `modeline` has no closed state of its own, as nothing at these pins or in Neovim's runtime turns a buffer's `modeline` on.
    For git, both: the key in the environment, set in `nvim/lua/harden.lua`, and the notice where git's own config lacks the key, with `nvim/tests/scratch.lua` handing each Neovim of a case the tracked `git/config`, the case red first, before Checkpoint K's test step.
    And the two that are built stay as built.
    The other ways: for `modeline`, the same with one notice at the first buffer seen with `modeline` on, or `modelines` at 0 with that notice, at the cost above.
    For git, the key in the environment alone, with nothing said; or neither, with the state logged in the spec's "Known and not closed" and in `nvim/README.md`, as which config git reads is the Mac's.
    For lua_ls, the server's language named at its start, which holds another language and not a release that changes the words; and for sqlite, the notice at the first picker that ranks by use.
    Open: the owner's answer at Task 78's stop was one word and chose no way, so each stays as proposed until the owner says.
    Answered 2026-12-25 by the spec's amendment of that day, approved the same day: as proposed (spec decisions log).
    `modelines` stays at 5, and a `modeline` turned on again by hand is accepted; git gets both, the key in the environment and the notice, with the harness handing over the tracked `git/config`, by Task 84; and the two that are built stay as built.
42. Task 80's build left two things, each put to the owner with it (spec decisions log, 2026-12-25).
    The shot of state 20 with the root `half%lit` shows a Neovim of 120 columns by 40 lines in a pane of 165 by 53: the app drew the first program of the capture's terminal at that size, as it did once before (spec decisions log, 2026-12-08), and the screen was locked at the run.
    Its status line is the kept crop of after the fix to the pixel in its first 1567 columns of 1700, which hold the name and all left of the count of updates, and the crop as a whole is held by no `cmp`.
    And the owner's Neovim writes a session file for each folder it is ended in: `~/.local/state/nvim/sessions` holds those of the captures of Tasks 68, 73 and 80 and four of trees named `ranch-hostile.`, and `swap` beside it holds two files of a capture of 2026-12-16.
    The cleanups of Checkpoints H and I removed such files, and no line of Phase J or of Phase K names them.
    From the test step of Checkpoint K, 2026-12-25: the session files are eight, as checks 31 to 35 left one more, of the tree `ranch-hostile.1XjGoJ`.
    From the fix right after that checkpoint's ship, the same day: nine, as check 34 left one more, of the tree `ranch-hostile.NZraDm`.
    From the ship of Checkpoint L, the same day: ten, as checks 33 to 35 left one more, of the tree `ranch-hostile.1AoQ0X`.
    Proposed: the shot stands as taken, as it leaves nothing of the fix unshown; and the cleanup before Checkpoint K's commit removes the seven session files and the two swap files, each looked at first and removed by its name.
    The other ways: the shot is taken once more, in a second capture shown for about ten seconds with the screen unlocked, after a go-ahead of its own, and held by `cmp`; and the files stay, as the owner's Neovim's own.
    Open: the owner's answer at Task 80's stop was one word and chose no way, so each stays as proposed until the owner says.
    Answered 2026-12-25: as proposed; the ten session files and the two swap files were looked at, each a capture's or a hostile tree's, and are removed.
43. The ship of Checkpoint K found three ways in more that neither phase names, each older than this work and open in the owner's Neovim today (spec decisions log, 2026-12-25).
    The first is the widest of all that are open: a Markdown file of any name, opened and no more, runs a script of the tree by the language of a code fence, and the files picker, opened and no more, a command in a file's name.
    Both come by one rule of Neovim's for a file's type, for a path with `/etc/modutils/` in it, whatever is before it.
    The second is a Rust, Ruby, eRuby, Haml or Astro file below a folder whose name is a command between backticks, and the third a Cucumber file there, at `]d` or `[d`: each needs a folder that shows the command in its name.
    Tried in scratch copies: one line in `nvim/lua/harden.lua`, a rule of the config's own for such a path that is asked first, closes the first way in at a fence and in the files picker, with every case of the three test files green.
    The security reviewer's fix for the other two, no script of a file's type for a path that holds a backtick, set as the file is read in, closes the second in a look and breaks `open`: beside a view, a file with a swap file left behind opens at its first line and not at the one asked, 24 of 24 runs, and 0 of 24 without it.
    The same set at the file's type leaves the second open.
    Proposed: the first is closed by its line, its cases red first, at a fence and in the files picker, before Checkpoint K's commit or as a fix of its own right after it; and the other two are designed with the ways in of Open questions 33 and 37, in an amendment.
    The other ways: all three wait for that amendment; or they are left as known things.
    Answered 2026-12-25 at the ship, for the first: as a fix of its own right after Checkpoint K's commit (spec decisions log).
    The other two were not asked for by themselves, so they stay as proposed until the owner says.
    The first is closed so the same day, with three cases, each red before it: the fence, the files picker, and the file itself opened.
    Answered 2026-12-25 for the other two, by the spec's amendment of that day, approved the same day: both are closed in Phase L, by Task 87, whose fix stands at the file's type, before Neovim's loader, where the reviewer's stood at the read of the file (spec decisions log).
44. The spec has one notice where no `vscode-json-language-server` is on `PATH`, and the plan step found where it can come and where not.
    It comes where the server is installed and its program is on no `PATH`: one that Mason has not installed is never turned on, by mason-lspconfig's installed source and by a look, and there Mason's own notices say that it installs it or that it failed.
    How lua_ls is kept from starting, which the spec leaves to the build (assumption 27), is settled with it, by the helper of Architecture decisions, for both servers alike.
    Proposed: as it is, with a dated line in the spec.
    The other way: a look of this config's own as nvim-lspconfig loads, which would say it beside Mason's notices, at a file of any type.
    Answered 2026-12-25 at the plan's approval: as proposed (spec decisions log).
45. The sweep needs three things the spec's list does not have.
    It names a worker's search path among the six the sweep must find, by criterion 86, and no key of its list accepts a completion, so nothing starts blink.cmp's worker.
    The names a tree is to hold are given by kind and not one by one.
    And `hitest` takes 27 seconds each time it is set.
    Proposed: each part of the sweep asks blink.cmp for that worker once; the names come from a pass of their own over a plain tree, whose record lists what was looked for and is not there; and `hitest` has a pass of its own, so nothing is left out.
    The other ways: the worker is held by its case alone, with criterion 86 read as five of the six; the names are written by hand from the sources; and `hitest` is named as not run.
    Answered 2026-12-25 at the plan's approval: as proposed (spec decisions log).
46. The spec has "a case for each fix and each closed state", and no names and no count.
    Proposed: 14 cases, by the names Tasks 84 to 91 give them, so `harden.test.lua` has 54 names where it has 40, each of the 40 kept; the guard is two cases, the one there is, with two folders more, and one for the language servers; and two closed states have no case, a `new_work` that takes no string, and the providers with the scripts, with their reasons in the decisions log.
    The other way: the guard stays one case, under a name that says the servers too, and the count is 53.
    Answered 2026-12-25 at the plan's approval: as proposed (spec decisions log).
47. `herdr.test.lua` has a wait of its own that can fail a case for no fault of the config, found at Phase L's build (spec decisions log, 2026-12-25).
    Its case of a Neovim with no config looks for the file of the socket and then asks through it once, and that file is there a moment before anything listens on it: of 300 starts of a clean Neovim beside a busy machine three refused the connection.
    The harness had the same fault and is mended in `scratch.lua`; `herdr.test.lua` is on no list of the phase, and criterion 88 has the commit name no other file.
    Proposed: Checkpoint L's ship mends it the same way, and the lists of that checkpoint and of criterion 88 gain that one test file by a dated line.
    The other way: it waits for the next work on that file, and a case that fails there with a refused connection is run again.
    Open: the owner's answer at the build's stop was one word and did not name it, so it stays as proposed until the owner says.
    Answered 2026-12-25 at the stop of Checkpoint L's ship: mended, with a commit of its own after that ship, so no list of the checkpoint and no criterion gains the file (spec decisions log).
48. What jsonls, taplo and marksman read, write or start by a tree's settings has been looked at by nobody.
    The sweep opened a file for each of them and saw no canary, and it saw none of lua_ls's `runtime.meta` either: that one came from reading the server's source (spec decisions log, 2026-12-25, the ship of Checkpoint L).
    Proposed: one look at the source of the three, after this ship and with no amendment before it; what it finds is logged, and a fix is a bug fix of its own at the owner's word.
    The other way: it is a known thing, and `nvim/README.md` says so.
    Answered 2026-12-25 at the stop of Checkpoint L's ship: as proposed (spec decisions log).
    Done the same day, with bashls as a fourth: no way to run a tree's code, and what else was found is question 49.
49. The four language servers do three things by a tree's files that a setting ends at no cost, and more that a setting ends at some (spec decisions log, 2026-12-25, the source of the language servers).
    Proposed: the three are set in `nvim/lua/plugins/harden.lua`, each with a case that is red first: taplo with `--no-auto-config`, marksman started in `/`, and `exit_timeout` at 500 for every server.
    The rest is logged and left, and the third of the known things in `nvim/README.md` and in the spec says that a schema can carry out the text of the file it is named in.
    The other ways: the schemas of a tree are off too, by which TOML loses its checks, its completion and its hover by schema; or nothing is set, and all of it is a known thing.
    Answered 2026-12-25: as proposed, the three set with a case each, and `exit_timeout` at 100, as 500 slowed each quit and had Neovim say that it waits (spec decisions log).
50. A page whose tab is come back to has no keys until a click, found at the plan step by real keys in the scratch Herdr (spec decisions log, 2026-12-26).
    Go from the page to another tab and back, and Herdr gives the page's pane the focus while `G`, `j` and every other key do nothing.
    It is a fault of the trial and none of the spec's four things.
    Proposed: it is mended in this phase, by Task 98, with the box that was being typed in given the keyboard where there was one, and check 39 asks it too.
    The other way: it is logged as known, and a click gives the keys back.
    Answered 2026-12-27 at the plan's approval: as proposed (spec decisions log).
51. "Commit all N" takes every change of the repo, and past 400 new files its number leaves out those the page does not show.
    The count itself is one short where a repo of its own is inside the repo, as that is passed over in silence.
    Proposed: the page and the button count every new path that is not shown, a repo inside the repo among them, by Task 99; "Stage all" goes on to stage what the page shows, as nothing is staged that was not on it, and the next 400 come up then.
    The other way: "Stage all" takes them too.
    Answered 2026-12-27 at the plan's approval: as proposed (spec decisions log).
52. The words of the toasts that a press of Changes can bring.
    Proposed, by Task 101: "Files, Changes and IDE open on this computer's spaces only.", "This tab has no folder to open.", and a third the spec does not list, "Changes: " and the error where a press of Changes ends badly, which says "Neovim: " now.
    The other way: words of the owner's.
    Answered 2026-12-27 at the plan's approval: as proposed (spec decisions log).
53. With the palette opened over a page and closed again, the page's keys do nothing until a click, where the page was opened or gone to by the button or by `cmd-g` (spec decisions log, 2026-12-27, Task 98).
    It is so in the trial's code too, and not where one went to the page by `pane.go`: Herdr says "focus" to such a page once more as a popup over it closes, and to no other.
    Nothing that a mod can ask tells it that the palette is open or closed.
    Proposed: it is left as known in this phase, with a click for the way out, and is mended after the ship by a fix of its own: while the page's pane has the focus and the page has no keys, it asks `herdr-app status` for the overlays, a few times a second, and takes its keys back once there is none.
    The other way: it is left for good.
    Answered 2026-12-27 at the build's approval: as proposed (spec decisions log).
    Mended 2026-12-27 by the fix after the ship (spec decisions log).
54. A comment half written, a commit message and the place on the page are lost where Herdr itself is quit, as what a page stores while Herdr quits is not kept; the comments that were added and the viewed marks are there again.
    The spec promises them for a pane that is closed and opened again alone, and that holds.
    Proposed: the same fix after the ship keeps the words of the two boxes as they are typed, and the place stays as it is.
    The other way: it is left for good.
    Answered 2026-12-27 at the build's approval: as proposed (spec decisions log).
    Mended 2026-12-27 by the fix after the ship: the words come back with the page as it stood at the last letter, and a page with none still loses its place (spec decisions log).
55. While the list of what can be looked at is open, the page's keys work the page under it: Enter folds a file there, and the arrows scroll it.
    It is so in the trial's code too, and the list was made for a click alone; Escape closes it.
    Found at the ship, on 2026-12-27, by real keys as state 23 was looked at (spec decisions log).
    Proposed: it joins the fix after the ship that Open questions 53 and 54 have, as it is of the same kind: up and down move in the list, Enter takes the one that is lit, and no other key reaches the page while the list is open.
    The other way: it is left for good, and a click picks.
    Answered 2026-12-27 at the ship's approval: as proposed (spec decisions log).
    Mended 2026-12-27 by the fix after the ship (spec decisions log).
56. The test step and the review inside the ship, as at Checkpoints L and M.
    Proposed: yes, so two stops are left after this one, the build and the ship.
    The other way: each is a step of its own with a stop of its own, which makes four.
    Answered 2026-12-28 at the plan's approval: as proposed (spec decisions log).
57. `colored_man_pages.fish` has to leave the owner's own fish, by fisher's one command for it: `fisher remove patrickf1/colored_man_pages.fish`.
    It takes the plugin's line out of `fish_plugins`, its two functions, and its record out of `fish_variables`, which git does not track.
    Proposed: the build runs it once in the owner's fish, by Task 112, as the change itself and no check, after the same in a scratch home, with a copy of the record kept until the ship.
    The other way: the build changes the tracked files alone and the owner runs the command; until they do, an install of any other plugin writes the line back.
    Either way each other machine that has the plugin needs the command once after its pull, which `fish/README.md` says.
    Answered 2026-12-28 at the plan's approval: as proposed (spec decisions log).
58. Where the look's own plugin is not installed and there is no network, LazyVim says that it could not load the theme, and by timing Neovim waits for a key for that.
    lazy.nvim's window names the plugin already.
    Proposed: Neovim is quiet about it and draws in `habamax`, a dark scheme of its own, until the plugin is there; a theme that is there and fails is told as before.
    The other way: LazyVim's words stay, and spec success criterion 108 holds for the `herdr` module's word alone.
    Either way that criterion is less than the spec promised: with one of 16 other plugins missing, Snacks, `which-key.nvim` and `lualine.nvim` among them, Neovim can still wait for a key, in LazyVim's or lazy.nvim's words, as its dated line says.
    A machine that has run this config before lacks none of them after a pull.
    Answered 2026-12-28 at the plan's approval: as proposed (spec decisions log).
59. WezTerm is not used any more, by the owner's word of 2026-12-28, and `wezterm/` is still in the repo, with three lines of `README.md` that name it.
    Proposed: the ship takes the folder and those lines out by a commit of its own, `chore: remove the WezTerm config`, and `README.md` names Herdr as the terminal; git keeps what the folder held.
    The other way: it stays as it is, in the colors of the old look, for a machine that has no Herdr.
    Answered 2026-12-28 at the build's approval: as proposed (spec decisions log).
60. What History says of a read that was cut at its limit of bytes, which the spec leaves to the build (assumption 33).
    Tried at the plan step with the trial's read: a repo of 6000 tags shows 5324 of them, and one whose 300 commits have long subjects shows 237, as if there were no more.
    Proposed: a line that was cut is never drawn; where the commits were cut the last row says that older ones are not shown, the same row as past 400; and where the refs were cut a last row of History and a last line of the list of branches say "Not every branch and tag is shown."
    The refs are asked with the repo's own branches first, so tags are what goes first.
    The other way: nothing is said, as in the trial, and a repo that large shows less with no sign.
    Answered 2026-12-31 at the plan's approval: as proposed (spec decisions log).
61. Which row Enter takes in the list of branches, once up and down move in it.
    The spec has both: a rule for Enter by what is typed, and "Up and down move in the list".
    In the trial Enter went by the rule while another row was lit, and there was no up and down.
    Proposed: the rule says which row is lit as the words are typed, up and down move that light, and Enter takes the row that is lit, as in the list of what can be looked at; with nothing typed no row is lit, and Enter does nothing until up or down has lit one.
    The other way: Enter goes by the rule whatever is lit, and up and down are left out.
    Answered 2026-12-31 at the plan's approval: as proposed (spec decisions log).
62. What git is told for the four acts, which the spec's Open question 22 leaves to the hardening pass of this step.
    The pass found that hooks run at every one of the four, by the owner's own answer, so no switch makes a press safe in a tree that somebody else wrote with a `.git/config` of their own.
    It also found three things that hold in a repo of the owner's own, or in a plain clone: a new branch follows `origin/main` under `branch.autoSetupMerge=inherit`, so Push would send it there; a clone can land on a branch whose name git reads as a switch; and what a remote says reaches the red line as it was sent, an escape among it.
    Proposed: git is told the little that "What git is told for the four acts" of Architecture decisions names, which closes those three and refuses `ext::` and `fd::`, and the rest is left as a terminal has it and written under the spec's "Known and left": a config can turn a pull into a merge by `pull.twohead` or a branch's `mergeOptions`, map a remote's branches onto the repo's own, and send tags with a push.
    The spec's line for a new branch gains `--no-track`, and every one of its lines `-c protocol.ext.allow=never -c protocol.fd.allow=never -c safe.bareRepository=explicit`; its lines for a fetch and a pull stay.
    Two sentences come to the red line: one for a host that ssh does not know yet, and one, in ssh's own words, where a host's identification has changed.
    The other way: all that the pass proposed.
    A fetch then asks each remote by itself with a refspec that the page writes, and a pull names its remote and its branch, which holds "no branch of the repo's own moves" against any config, and changes two command lines of the spec; a clone of one branch then fetches every branch at a press, and a remote that the owner set to be skipped is asked.
    With it come `--no-follow-tags`, `--no-prune-tags`, `-c pull.twohead=ort` with the branch's `mergeOptions` emptied, and the file monitor and git's own upkeep off for the four.
    Answered 2026-12-31 at the plan's approval: as proposed (spec decisions log).
63. Two headings of the spec's amendment are the second of their name, and the lint counts them.
    Found 2026-12-31 at Task 119: `markdownlint-cli2` counts 107 of MD029 and 4 of MD038 in the spec and one of MD038 in this plan, as before, and 2 of MD024 in the spec.
    They are at "What the trial lacks" and at "Known and left": History has a heading of each name, and so has an older section.
    Neither is a line of Task 119, and Task 129 holds the lint to what it counted.
    Proposed: Task 129 gives the two headings of History a name of their own, each with a dated line under it, so the lint counts what it counted before the amendment.
    The other way: the two stay, and from the amendment on the count has 2 of MD024.
    Answered 2026-12-31 at the stop of Task 119's build: as proposed (spec decisions log).
64. What the list of what can be looked at does while a comment is half written.
    Found 2027-01-02 at the ship of Checkpoint P1, and seen once more by the builder: a press on a line of that list shows the other thing, and the box with the words in it is gone, with nothing said.
    A row of History refuses such a press, with "A comment is half written. Add it or cancel it first.", and the spec says nothing of the list.
    Proposed: the list refuses too, with the same words, so nothing that was typed is lost by a press; it is built at Task 125, with its case.
    The other way: the list stays as it is, and the words are lost there alone.
    Answered 2027-01-02 at the stop of Checkpoint P1's ship: as proposed (spec decisions log).
