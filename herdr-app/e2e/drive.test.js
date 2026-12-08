import { after, test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, linkSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { createContext, runInContext } from "node:vm";

const DRIVE = fileURLToPath(new URL("./drive.sh", import.meta.url));

// What the real tools say, copied from this Mac (macOS 26, cliclick 5.1) before the grant.
const REFUSED_EVENTS = "40:48: execution error: System Events got an error: osascript is not allowed assistive access. (-1719)";
const REFUSED_POINTER = [
  "WARNING: Accessibility privileges not enabled. Many actions may fail.",
  "         Enable the checkbox for the containing app in:",
  "         System Preferences → Security & Privacy → Accessibility",
].join("\n");
const NO_HERDR = "40:48: execution error: System Events got an error: Can’t get process \"Herdr\". (-1728)";
// Copied with the grant, from a process that has no window, its name changed to Herdr's. It
// ends in the refusal's number.
const NO_WINDOW = "40:48: execution error: System Events got an error: Can’t get window 1 of process \"Herdr\". Invalid index. (-1719)";

// A display as AppKit frames it: left, bottom, width, height, the bottom counted up from the
// bottom of the main display. On the main one that is 0 0, so a second display is what shows
// the bottom turned into a top.
const MAIN = "0 0 1728 1117";

// The look at the windows: the app in front on its first line, then the windows on screen,
// front first, each as its level, its owner's process and its owner's name: copied from this
// Mac with Herdr in front. The menu bar and its status items are on levels 24 and 25, and
// the windows of the apps AeroSpace has parked come after Herdr's.
// Over Herdr's, as seen here: the panel of a launcher, Raycast, which takes the keyboard and
// leaves Herdr in front, and a note of Raycast's that takes nothing.
const BAR = ["25 713 Control Center", "25 713 Control Center", "24 152 Window Server"];
const BEHIND = ["0 4410 Messages", "0 47788 Zen", "-2147483602 152 Window Server", "-2147483624 690 Dock"];
const HERDR = "0 93492 Herdr";
const look = (front, ...windows) => ({ tool: "osascript", when: "CGWindowListCopyWindowInfo", out: [front, ...windows].join("\n") });
const over = (...windows) => look("Herdr", ...BAR, ...windows, HERDR, ...BEHIND);
const PANEL = "8 31059 Raycast";
const NOTE = "3 31059 Raycast";
// What System Events says of an app's focused window: the window, or that it has none.
const focus = (pid, out = `window 1 of application process ${pid}`) => ({ tool: "osascript", when: `AXFocusedWindow" of (first application process whose unix id is ${pid})`, out });
const FOCUS_OF = (pid) => EVENTS(`get value of attribute "AXFocusedWindow" of (first application process whose unix id is ${pid})`);

// What the accessibility hit test says of a screen point: the name of the app whose element
// is there. `at` narrows the answer to one point, as "-- 220 160".
const HIT_TEST = "AXUIElementCopyElementAtPosition";
const hit = (out, at = HIT_TEST) => ({ tool: "osascript", when: at, out });

// Whether macOS counts the left button down, as osascript prints it, `after` as in the stub.
const BUTTON = "CGEventSourceButtonState";
const button = (out, after = 0) => ({ tool: "osascript", when: BUTTON, out, after });

// What herdr-app status says, copied from this Mac with the New worktree dialog open, but for
// `overlays`: the mods shown over the window, none when the list is empty.
const STATUS = (overlays) => ({
  tool: "herdr-app",
  when: "status",
  out: JSON.stringify({ zoom: 1.0, font_size: 14.0, ui_font_size: 13.0, space: "sp39e0", tab: "tbbd7f", focused_pane: "p0eead", layout: "Ranch", agent: "t4", floats: {}, overlays, errors: [] }, null, 2),
});
// The overlays a run drives keys into, by the names herdr-app status gave them on this Mac with
// each open: worktree with New worktree, menu with the space menu, and prompt with the Rename
// dialog. A name is a mod's, so worktree holds Open worktree and Remove worktree too: the space
// menu offers Remove worktree for a linked space, and there key enter closes the space and
// removes its checkout, with --force when it has changes or submodules.
const KEYED = ["worktree", "menu", "prompt"];
// Overlays off that list: a toast, which takes no keys; a peek, listed as "layout" on this Mac,
// whose terminal has them; a window of Herdr 98's, which takes none as it opens; and a toast mod
// a layout names in place of the shipped one.
const UNKEYED = ["toast", "layout", "win98", "my-toast"];

// The window at 100, 50 on the one display of a 14 inch MacBook Pro, Herdr in front with no
// window of another app over it and its own element at every point, both tools let through,
// a dialog open over the window, and a terminal macOS holds Herdr Core, process 501,
// responsible for.
const ANSWERS = [
  STATUS(["worktree"]),
  { tool: "osascript", when: "position of window 1", out: "100, 50" },
  { tool: "osascript", when: "NSScreen", out: MAIN },
  { tool: "osascript", when: "whose frontmost is true", out: "Herdr" },
  over(),
  { tool: "osascript", when: "AXFocusedWindow", out: "missing value" },
  hit("Herdr"),
  button("false"),
  { tool: "cliclick", when: "p", out: "640,400" },
  { tool: "osascript", when: "responsibility_get_pid_responsible_for_pid", out: "501" },
  { tool: "ps", when: "-o comm= -p 501", out: "/Users/me/.local/share/herdr-core/active/Herdr Core.app/Contents/MacOS/herdr-core" },
];
const instead = (...answers) => [...answers, ...ANSWERS];

// Each tool is a bash stub: a run calls two or three, and node takes 40 ms to start. A stub
// writes its argument count, its name and its arguments to the run's log, a NUL after each as
// no argument can hold one, then gives the first answer whose `when` is among its arguments.
// The answers reach it as STUB_<n>_<field> in its environment. An answer with `after` is
// given only once that many earlier calls of the run asked the same, so a tool can answer one
// way and then another: each answer has a tally of the calls that asked it. An answer with
// `reads` is given once the stub has read its standard input to the end, as a tool that takes
// what it is fed does. PATH holds the stubs and jq only, so no test can reach the real
// cliclick, herdr-app or osascript, even one that leaves a stub out.
const STUB = `#!/bin/bash
name=\${0##*/} hit=
printf '%s\\0' "$#" "$name" "$@" >>"$STUB_DIR/calls"
for ((n = 0; n < STUB_ANSWERS; n++)); do
  tool=STUB_\${n}_tool when=STUB_\${n}_when after=STUB_\${n}_after earlier=
  [ "\${!tool}" = "$name" ] && [[ "$*" == *"\${!when}"* ]] || continue
  [ -f "$STUB_DIR/$n" ] && read -r earlier <"$STUB_DIR/$n"
  printf . >>"$STUB_DIR/$n"
  [ -z "$hit" ] && [ "\${!after:-0}" -le \${#earlier} ] && hit=STUB_$n
done
out=\${hit}_out err=\${hit}_err status=\${hit}_exit reads=\${hit}_reads
[ -n "\${!reads}" ] && read -r -d '' _
[ -n "\${!out}" ] && printf '%s\\n' "\${!out}"
[ -n "\${!err}" ] && printf '%s\\n' "\${!err}" >&2
exit "\${!status:-0}"
`;

// The stub is written once for the file and each tool is a link to it, a folder for each set
// of tools: macOS takes from a tenth of a second to a second over the first run of a program
// it has not seen before, and a link is one it has. Beside them is the jq macOS ships, which
// drive.sh reads herdr-app status with: what is tested is how that answer is read.
const ROOT = mkdtempSync(join(tmpdir(), "drive-"));
after(() => rmSync(ROOT, { recursive: true, force: true }));
writeFileSync(join(ROOT, "stub"), STUB, { mode: 0o755 });
const TOOLS = ["cliclick", "herdr-app", "osascript", "ps"];
const JQ = "/usr/bin/jq";
const stubs = (tools) => {
  const dir = join(ROOT, tools.join("+"));
  if (!existsSync(dir)) {
    mkdirSync(dir);
    for (const name of tools) linkSync(join(ROOT, "stub"), join(dir, name));
    symlinkSync(JQ, join(dir, "jq"));
  }
  return dir;
};

// drive.sh run against the stubs, by the bash macOS ships, 3.2, unless `by` says otherwise,
// and with no locale unless `locale` sets one.
// Each run has a folder of its own for its log and tallies, gone once the log is read.
const drive = (args, answers = ANSWERS, { tools = TOOLS, by = ["/bin/bash", DRIVE], locale = {} } = {}) => {
  const dir = mkdtempSync(join(ROOT, "run-"));
  const env = { ...locale, PATH: stubs(tools), STUB_DIR: dir, STUB_ANSWERS: String(answers.length) };
  for (const [n, answer] of answers.entries()) for (const [field, value] of Object.entries(answer)) env[`STUB_${n}_${field}`] = String(value);
  const run = spawnSync(by[0], [...by.slice(1), ...args], { encoding: "utf8", env });
  const fields = existsSync(join(dir, "calls")) ? readFileSync(join(dir, "calls"), "utf8").split("\0") : [];
  rmSync(dir, { recursive: true });
  const calls = [];
  for (let at = 0; at < fields.length - 1; at += 2 + Number(fields[at])) calls.push(fields.slice(at + 1, at + 2 + Number(fields[at])));
  return { status: run.status, stdout: run.stdout, stderr: run.stderr, calls, of: (tool) => calls.filter(([name]) => name === tool).map(([, ...rest]) => rest) };
};

const EVENTS = (ask) => ["-e", `tell application "System Events" to ${ask}`];
const POSITION = EVENTS('get position of window 1 of process "Herdr"');
const FRONT_APP = EVENTS("get name of first application process whose frontmost is true");
const STATUS_ASK = ["herdr-app", "status"];
// What goes to whichever window holds the keyboard, the presses of the pointer, the two
// together, which is what goes to the front app, and the pointer subcommands.
const KEYS = [["key", "ctrl", "3"], ["key", "enter"], ["key", "esc"], ["type", "test/v2-check"]];
const PRESSES = [["click", "40", "61"], ["rclick", "120", "110"], ["cmdclick", "40", "61"], ["drag", "120", "110", "120", "200"]];
const SENDS = [...KEYS, ...PRESSES];
// The keys meant for a dialog or a menu, which ask herdr-app status whether one is open before
// anything else and again just before the send, and a run's calls but those asks.
const FOR_OVERLAY = [["key", "enter"], ["key", "esc"], ["type", "test/v2-check"]];
const asksStatus = (args) => FOR_OVERLAY.some((keys) => keys[0] === args[0] && keys.length === args.length);
const looks = (run) => run.calls.filter(([tool]) => tool !== "herdr-app");
const POINTER = [["hover", "120", "110"], ...PRESSES];
// No locale, as the tests run, and the two ways a terminal sets this Mac's.
const LOCALES = [{}, { LANG: "en_US.UTF-8" }, { LC_ALL: "en_US.UTF-8" }];
// A position that is no two whole numbers, one read from its tail and one from its head included.
const NO_POSITION = ["missing value", "100.5, 50", "100, 50 x"];
// A number of seven digits where the window's position or a display's frame has one: summed
// with a coordinate, a long enough one would wrap round to a point on a display.
const LONG_POSITION = ["1000000, 50", "100, 1000000", "-1000000, 50", "100, -1000000"];
const LONG_FRAME = ["1000000 0 1728 1117", "0 1000000 1728 1117", "0 0 1000000 1117", "0 0 1728 1000000", "-1000000 0 1728 1117", `${MAIN}\n1728 -1000000 1920 1080`];
// A number with a leading zero, or a zero with a sign. System Events and AppKit print
// neither, and bash's arithmetic reads the first as octal: 0100 as 64.
const PADDED_POSITION = ["0100, 050", "08, 09", "0100, 50", "100, 050", "-0100, 50", "100, -050", "00, 50", "-0, 50", "100, -0"];
const PADDED_FRAME = ["00 0 1728 1117", "0 00 1728 1117", "0 0 01728 1117", "0 0 1728 01117", "-0 0 1728 1117", "0 -0 1728 1117", `${MAIN}\n-01920 337 1920 1080`, `${MAIN}\n1728 -037 1920 1080`];
const asksForDisplays = ([flag, language, , script]) => flag === "-l" && language === "JavaScript" && /NSScreen/.test(script);
const asksForWindows = ([flag, language, , script]) => flag === "-l" && language === "JavaScript" && /CGWindowListCopyWindowInfo/.test(script);
const asksWhatIsAt = ([flag, language, , script]) => flag === "-l" && language === "JavaScript" && new RegExp(HIT_TEST).test(script);
const asksForButton = ([flag, language, , script]) => flag === "-l" && language === "JavaScript" && new RegExp(BUTTON).test(script);
// The points the hit test was asked about, each as the arguments after its script.
const hitTests = (run) => run.of("osascript").filter(asksWhatIsAt).map((call) => call.slice(4));
const AT = (x, y) => ["--", String(x), String(y)];
const focusAsks = (run) => run.of("osascript").filter((call) => /AXFocusedWindow/.test(call.join(" ")));
const sent = (run) => run.of("osascript").filter((call) => /keystroke|key code/.test(call.join(" ")));

test("hover moves the pointer to the window point, turned into a screen point, whichever app is in front", () => {
  const run = drive(["hover", "120", "110"], instead({ tool: "osascript", when: "whose frontmost is true", out: "Mail" }));
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(run.of("osascript")[0], POSITION);
  assert.ok(asksForDisplays(run.of("osascript")[1]), "the displays were not asked for");
  assert.equal(run.of("osascript").length, 2);
  assert.deepEqual(run.of("cliclick"), [["m:220,160"]]);
});

test("click clicks at the screen point, once Herdr is seen in front", () => {
  const run = drive(["click", "40", "61"]);
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(run.of("osascript")[0], FRONT_APP);
  assert.deepEqual(run.of("cliclick"), [["c:140,111"]]);
  assert.deepEqual(run.calls.at(-1), ["cliclick", "c:140,111"]);
});

test("rclick right-clicks at the screen point, once Herdr is seen in front", () => {
  const run = drive(["rclick", "120", "110"]);
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(run.of("osascript")[0], FRONT_APP);
  assert.deepEqual(run.of("cliclick"), [["rc:220,160"]]);
});

// A click with Cmd held, as a link in a terminal takes: Cmd down, the click and Cmd up are one
// call, in that order, so no other event of the run comes between them.
test("cmdclick presses Cmd, clicks at the screen point and releases Cmd, in one call and that order, once Herdr is seen in front", () => {
  const run = drive(["cmdclick", "40", "61"]);
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(run.of("osascript")[0], FRONT_APP);
  assert.deepEqual(run.of("cliclick"), [["kd:cmd", "c:140,111", "ku:cmd"]]);
  assert.deepEqual(run.calls.at(-1), ["cliclick", "kd:cmd", "c:140,111", "ku:cmd"]);
});

// A Cmd left held turns the next keys into shortcuts, cmd-q among them: cliclick stops at the
// command that fails, so its own release may never have been sent.
test("cmdclick releases Cmd once more when its call fails, and ends with that call's status", () => {
  const run = drive(["cmdclick", "40", "61"], instead({ tool: "cliclick", when: "kd:cmd", exit: 3 }));
  assert.equal(run.status, 3, run.stderr);
  assert.deepEqual(run.of("cliclick"), [["kd:cmd", "c:140,111", "ku:cmd"], ["ku:cmd"]]);
  assert.deepEqual(run.calls.at(-1), ["cliclick", "ku:cmd"]);
  assert.equal(run.stderr, "");
});

test("cmdclick says that Cmd may still be held when the release after a failed call fails too, and ends with the first status", () => {
  const run = drive(["cmdclick", "40", "61"], instead({ tool: "cliclick", when: "kd:cmd", exit: 3 }, { tool: "cliclick", when: "ku:cmd", exit: 4 }));
  assert.equal(run.status, 3, run.stderr);
  assert.deepEqual(run.of("cliclick"), [["kd:cmd", "c:140,111", "ku:cmd"], ["ku:cmd"]]);
  assert.equal(run.stderr, "drive.sh: Cmd may still be held: the click with Cmd held failed, and so did the release after it; press and release Cmd by hand\n");
});

test("drag presses at the first point, moves to the second and lets go there, once Herdr is seen in front", () => {
  const run = drive(["drag", "120", "110", "120", "200"]);
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(run.of("osascript")[0], FRONT_APP);
  assert.deepEqual(run.of("cliclick"), [["dd:220,160", "dm:220,250", "du:220,250"]]);
});

// The window's position and the displays are asked for between the first look and the press,
// about three tenths of a second in which another app can come to the front. What is at each
// point of the press is asked after that, as the look nearest the press.
test("a press asks which app is in front once more, then what is at its points, as the last things before it", () => {
  for (const args of PRESSES) {
    const run = drive(args);
    assert.equal(run.status, 0, run.stderr);
    const asked = run.calls.slice(0, run.calls.findIndex(([tool]) => tool === "cliclick"));
    assert.deepEqual(asked[0], ["osascript", ...FRONT_APP]);
    assert.deepEqual(asked[1], ["osascript", ...POSITION]);
    assert.ok(asksForDisplays(asked[2].slice(1)), "the displays were not asked for");
    assert.deepEqual(asked[3], ["osascript", ...FRONT_APP]);
    assert.ok(asked.slice(4).every((call) => asksWhatIsAt(call.slice(1))), "something other than the hit test came after the last look at the front app");
    assert.equal(asked.length, args[0] === "drag" ? 6 : 5);
  }
});

test("a press is not made when another app has come to the front since the first look", () => {
  const since = instead({ tool: "osascript", when: "whose frontmost is true", out: "Mail", after: 1 });
  for (const args of PRESSES) {
    const run = drive(args, since);
    assert.notEqual(run.status, 0, `drive.sh ${args.join(" ")} passed with Mail in front at the press`);
    assert.match(run.stderr, /Mail is in front, not Herdr/);
    assert.match(run.stderr, /drive\.sh front/);
    assert.equal(run.of("osascript").filter((call) => call.join() === FRONT_APP.join()).length, 2);
    assert.deepEqual(run.of("cliclick"), []);
  }
});

test("a press is not made when System Events does not say which app is in front the second time", () => {
  const silent = instead({ tool: "osascript", when: "whose frontmost is true", err: REFUSED_EVENTS, exit: 1, after: 1 });
  for (const args of PRESSES) {
    const run = drive(args, silent);
    assert.notEqual(run.status, 0, `drive.sh ${args.join(" ")} passed`);
    assert.match(run.stderr, /drive\.sh probe/);
    assert.deepEqual(run.of("cliclick"), []);
  }
});

// Herdr in front is not Herdr under the pointer: a panel, a note or a picture in picture of
// another app over the point takes the press and leaves Herdr in front.
test("a press is not made when the element at its point is another app's, one whose name only holds Herdr's included", () => {
  for (const owner of ["Mail", "Herdr Core", "Not Herdr", "herdr"]) {
    for (const args of PRESSES) {
      const run = drive(args, instead(hit(owner)));
      assert.notEqual(run.status, 0, `drive.sh ${args.join(" ")} passed with ${owner} at its point`);
      assert.equal(run.stderr, `drive.sh: ${owner} is at window point ${args[1]},${args[2]}, over Herdr, so no press is sent; close or move it\n`);
      assert.deepEqual(run.of("cliclick"), []);
    }
  }
});

test("a press is not made when the hit test fails, whatever was printed, or names no app", () => {
  for (const says of [{ out: "Herdr", err: "execution error", exit: 1 }, { out: "" }, { out: " " }, { out: "\n\t " }]) {
    for (const args of PRESSES) {
      const run = drive(args, instead({ ...hit(), ...says }));
      assert.notEqual(run.status, 0, `drive.sh ${args.join(" ")} passed on ${JSON.stringify(says)}`);
      assert.ok(run.stderr.endsWith(`drive.sh: the hit test did not say which app is at window point ${args[1]},${args[2]}, so no press is sent\n`), run.stderr);
      assert.deepEqual(run.of("cliclick"), []);
    }
  }
});

test("the hit test is given the screen point as two plain numbers after --, negative ones on a display left of or above the main one", () => {
  const run = drive(["click", "40", "61"]);
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(hitTests(run), [AT(140, 111)]);
  const left = drive(
    ["rclick", "40", "61"],
    instead({ tool: "osascript", when: "position of window 1", out: "-1500, -200" }, { tool: "osascript", when: "NSScreen", out: `${MAIN}\n-1920 337 1920 1080` }),
  );
  assert.equal(left.status, 0, left.stderr);
  assert.deepEqual(hitTests(left), [AT(-1460, -139)]);
  assert.deepEqual(left.of("cliclick"), [["rc:=-1460,=-139"]]);
});

test("drag asks macOS whether the left button is up once it has let go, and sends nothing more when it is", () => {
  const run = drive(["drag", "120", "110", "120", "200"]);
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(run.calls.at(-2), ["cliclick", "dd:220,160", "dm:220,250", "du:220,250"]);
  assert.ok(asksForButton(run.calls.at(-1).slice(1)), "the button was not asked for after the release");
});

// On this Mac the release cliclick sends did not take in some one drag of seven, and the
// button stayed down for macOS and Herdr until the next press (decisions log, 2026-12-01).
test("drag lets go once more at its release point when the button is still held, and passes when that release takes", () => {
  const run = drive(["drag", "120", "110", "120", "200"], instead(button("false", 1), button("true")));
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(run.of("cliclick"), [["dd:220,160", "dm:220,250", "du:220,250"], ["du:220,250"]]);
  assert.equal(run.of("osascript").filter(asksForButton).length, 2);
  assert.ok(asksForButton(run.calls.at(-1).slice(1)), "the button was not asked for after the second release");
});

test("drag fails, naming the held button, when it is still held after the second release", () => {
  const run = drive(["drag", "120", "110", "120", "200"], instead(button("true")));
  assert.equal(run.status, 1);
  assert.match(run.stderr, /^drive\.sh: the left button is still held after the drag let go at window point 120,200; click to let it go$/m);
  assert.deepEqual(run.of("cliclick"), [["dd:220,160", "dm:220,250", "du:220,250"], ["du:220,250"]]);
});

test("drag fails, and lets go no more, when macOS does not say whether the button is up, whatever was printed", () => {
  for (const answer of [button(""), button("missing value"), button("1"), button("true false"), { ...button("false"), err: REFUSED_EVENTS, exit: 1 }]) {
    const run = drive(["drag", "120", "110", "120", "200"], instead(answer));
    assert.equal(run.status, 1, `the answer ${JSON.stringify(answer)} passed`);
    assert.match(run.stderr, /^drive\.sh: macOS did not say whether the left button is up after the drag let go at window point 120,200$/m);
    assert.deepEqual(run.of("cliclick"), [["dd:220,160", "dm:220,250", "du:220,250"]]);
  }
});

test("drag ends with cliclick's status when its second release fails, and asks nothing after it", () => {
  const run = drive(["drag", "120", "110", "120", "200"], instead(button("false", 1), button("true"), { tool: "cliclick", when: "du:220,250", exit: 3, after: 1 }));
  assert.equal(run.status, 3, run.stderr);
  assert.deepEqual(run.of("cliclick"), [["dd:220,160", "dm:220,250", "du:220,250"], ["du:220,250"]]);
  assert.deepEqual(run.calls.at(-1), ["cliclick", "du:220,250"]);
});

test("drag fails when macOS does not say whether the button is up after the second release, whatever was printed", () => {
  for (const answer of [button("", 1), button("missing value", 1), button("1", 1), { ...button("false", 1), err: REFUSED_EVENTS, exit: 1 }]) {
    const run = drive(["drag", "120", "110", "120", "200"], instead(answer, button("true")));
    assert.equal(run.status, 1, `the answer ${JSON.stringify(answer)} passed`);
    assert.match(run.stderr, /^drive\.sh: macOS did not say whether the left button is up after the drag let go at window point 120,200$/m);
    assert.deepEqual(run.of("cliclick"), [["dd:220,160", "dm:220,250", "du:220,250"], ["du:220,250"]]);
    assert.equal(run.of("osascript").filter(asksForButton).length, 2);
  }
});

test("a click and a move ask nothing after they are sent", () => {
  for (const args of [["hover", "120", "110"], ["click", "40", "61"], ["rclick", "120", "110"], ["cmdclick", "40", "61"]]) {
    const run = drive(args);
    assert.equal(run.status, 0, run.stderr);
    assert.equal(run.calls.at(-1)[0], "cliclick");
    assert.deepEqual(run.of("osascript").filter(asksForButton), []);
  }
});

test("drag asks what is at its press point and then at its release point", () => {
  const run = drive(["drag", "120", "110", "130", "200"]);
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(hitTests(run), [AT(220, 160), AT(230, 250)]);
});

test("a drag is not made when another app's element is at its press point only, or at its release point only", () => {
  const pressed = drive(["drag", "120", "110", "130", "200"], instead(hit("Mail", "-- 220 160")));
  assert.notEqual(pressed.status, 0);
  assert.match(pressed.stderr, /^drive\.sh: Mail is at window point 120,110, over Herdr, so no press is sent/m);
  assert.deepEqual(pressed.of("cliclick"), []);
  const released = drive(["drag", "120", "110", "130", "200"], instead(hit("Mail", "-- 230 250")));
  assert.notEqual(released.status, 0);
  assert.match(released.stderr, /^drive\.sh: Mail is at window point 130,200, over Herdr, so no press is sent/m);
  assert.deepEqual(hitTests(released), [AT(220, 160), AT(230, 250)]);
  assert.deepEqual(released.of("cliclick"), []);
});

test("a move makes no hit test, whatever is at its point", () => {
  const run = drive(["hover", "120", "110"], instead({ ...hit("Mail"), err: "execution error", exit: 1 }));
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(hitTests(run), []);
  assert.deepEqual(run.of("cliclick"), [["m:220,160"]]);
});

test("a move asks for no app in front, before it or after", () => {
  const run = drive(["hover", "120", "110"]);
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(run.of("osascript").filter((call) => call.join() === FRONT_APP.join()), []);
});

test("a coordinate with a leading zero is still a decimal number", () => {
  const run = drive(["click", "040", "09"]);
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(run.of("cliclick"), [["c:140,59"]]);
});

test("a window position and a display's frame of six digits are taken", () => {
  const far = instead({ tool: "osascript", when: "position of window 1", out: "100000, 50" }, { tool: "osascript", when: "NSScreen", out: `${MAIN}\n1728 0 200000 1117` });
  const run = drive(["click", "40", "61"], far);
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(run.of("cliclick"), [["c:100040,111"]]);
  const left = instead({ tool: "osascript", when: "position of window 1", out: "-100000, 50" }, { tool: "osascript", when: "NSScreen", out: `${MAIN}\n-200000 0 200000 1117` });
  assert.deepEqual(drive(["click", "40", "61"], left).of("cliclick"), [["c:=-99960,111"]]);
  const probe = drive(["probe"], far);
  assert.equal(probe.status, 0, probe.stderr);
  assert.match(probe.stdout, /window at 100000, 50/);
});

test("a window position with a number of seven digits, or one with a leading zero, stops a pointer subcommand, and probe", () => {
  for (const out of [...LONG_POSITION, ...PADDED_POSITION]) {
    const there = instead({ tool: "osascript", when: "position of window 1", out });
    for (const args of POINTER) {
      const run = drive(args, there);
      assert.notEqual(run.status, 0, `drive.sh ${args.join(" ")} passed with the window at ${out}`);
      assert.ok(run.stderr.includes(`reads "${out}", not two whole numbers of at most six digits with no leading zero`), run.stderr);
      assert.deepEqual(run.of("cliclick"), []);
    }
    const probe = drive(["probe"], there);
    assert.notEqual(probe.status, 0, `probe passed with the window at ${out}`);
    assert.ok(probe.stderr.includes(`reads "${out}", not two whole numbers of at most six digits with no leading zero`), probe.stderr);
    assert.equal(probe.stdout, "");
  }
});

test("a display's frame with a number of seven digits, or one with a leading zero, stops a pointer subcommand", () => {
  for (const out of [...LONG_FRAME, ...PADDED_FRAME]) {
    const framed = instead({ tool: "osascript", when: "NSScreen", out });
    for (const args of POINTER) {
      const run = drive(args, framed);
      assert.notEqual(run.status, 0, `drive.sh ${args.join(" ")} passed with the displays at ${out}`);
      assert.match(run.stderr, /not four whole numbers of at most six digits with no leading zero a line$/m);
      assert.deepEqual(run.of("cliclick"), []);
    }
  }
});

test("a coordinate of five digits is taken", () => {
  const run = drive(["click", "10000", "61"], instead({ tool: "osascript", when: "NSScreen", out: `${MAIN}\n1728 0 20000 1117` }));
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(run.of("cliclick"), [["c:10100,111"]]);
});

test("a window on a display left of or above the main one gives cliclick's absolute negative points", () => {
  const run = drive(
    ["click", "40", "61"],
    instead({ tool: "osascript", when: "position of window 1", out: "-1500, -200" }, { tool: "osascript", when: "NSScreen", out: `${MAIN}\n-1920 337 1920 1080` }),
  );
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(run.of("cliclick"), [["c:=-1460,=-139"]]);
});

test("a window on a display right of or below the main one is reached past the main one's width and height", () => {
  const right = drive(
    ["click", "40", "61"],
    instead({ tool: "osascript", when: "position of window 1", out: "2000, 100" }, { tool: "osascript", when: "NSScreen", out: `${MAIN}\n1728 37 1920 1080` }),
  );
  assert.equal(right.status, 0, right.stderr);
  assert.deepEqual(right.of("cliclick"), [["c:2040,161"]]);
  const below = drive(
    ["click", "40", "61"],
    instead({ tool: "osascript", when: "position of window 1", out: "100, 2119" }, { tool: "osascript", when: "NSScreen", out: `${MAIN}\n0 -1080 1728 1080` }),
  );
  assert.equal(below.status, 0, below.stderr);
  // 2180 is on the lower display only when its top is counted from the main one's height, 1117.
  assert.deepEqual(below.of("cliclick"), [["c:140,2180"]]);
});

// AeroSpace keeps the windows of a workspace that is not shown at the bottom right corner of
// the screen: this is where it had Herdr's on this Mac.
test("a point on no display, as in a window parked by a window manager, stops before the pointer moves", () => {
  const parked = instead({ tool: "osascript", when: "position of window 1", out: "1727, 1089" });
  for (const args of POINTER) {
    const run = drive(args, parked);
    assert.notEqual(run.status, 0, `drive.sh ${args.join(" ")} passed`);
    assert.match(run.stderr, /on no display/);
    assert.match(run.stderr, /drive\.sh front/);
    assert.deepEqual(run.of("cliclick"), []);
  }
});

test("a drag stops before the pointer moves when only its second point is on no display", () => {
  const run = drive(["drag", "120", "110", "120", "1100"]);
  assert.notEqual(run.status, 0);
  assert.match(run.stderr, /window point 120,1100 is at 220,1150, on no display/);
  assert.deepEqual(run.of("cliclick"), []);
});

test("the first and last points of a display are on it and the one after is not", () => {
  const first = drive(["click", "0", "0"], instead({ tool: "osascript", when: "position of window 1", out: "0, 0" }));
  assert.equal(first.status, 0, first.stderr);
  assert.deepEqual(first.of("cliclick"), [["c:0,0"]]);
  const last = drive(["click", "1627", "1066"]);
  assert.equal(last.status, 0, last.stderr);
  assert.deepEqual(last.of("cliclick"), [["c:1727,1116"]]);
  assert.notEqual(drive(["click", "1628", "1066"]).status, 0);
  assert.notEqual(drive(["click", "1627", "1067"]).status, 0);
});

test("a point left of or above the only display is on no display", () => {
  const left = drive(["click", "40", "61"], instead({ tool: "osascript", when: "position of window 1", out: "-300, 50" }));
  assert.notEqual(left.status, 0);
  assert.match(left.stderr, /is at -260,111, on no display/);
  assert.deepEqual(left.of("cliclick"), []);
  const above = drive(["click", "40", "61"], instead({ tool: "osascript", when: "position of window 1", out: "100, -200" }));
  assert.notEqual(above.status, 0);
  assert.match(above.stderr, /is at 140,-139, on no display/);
  assert.deepEqual(above.of("cliclick"), []);
});

test("a pointer subcommand stops when the displays are not told, whatever was printed", () => {
  const run = drive(["click", "40", "61"], instead({ tool: "osascript", when: "NSScreen", out: MAIN, err: "execution error", exit: 1 }));
  assert.notEqual(run.status, 0);
  assert.match(run.stderr, /AppKit did not tell the displays/);
  assert.deepEqual(run.of("cliclick"), []);
});

test("a pointer subcommand stops when the list of displays is not four whole numbers a line", () => {
  for (const out of ["", "0 0 1728.5 1117", "0 0 -1728 1117", "0 0 1728 -1117", `${MAIN}\nmissing value`, `${MAIN} 2`, `main ${MAIN}`]) {
    const run = drive(["click", "40", "61"], instead({ tool: "osascript", when: "NSScreen", out }));
    assert.notEqual(run.status, 0, `a list reading "${out}" passed`);
    assert.match(run.stderr, /^drive\.sh: AppKit's list of displays reads .*not four whole numbers of at most six digits with no leading zero a line$/ms);
    assert.deepEqual(run.of("cliclick"), []);
  }
});

test("front brings Herdr to the front and away brings Finder", () => {
  const front = drive(["front"]);
  assert.equal(front.status, 0, front.stderr);
  assert.deepEqual(front.calls, [["osascript", ...EVENTS('set frontmost of process "Herdr" to true')]]);
  const away = drive(["away"]);
  assert.equal(away.status, 0, away.stderr);
  assert.deepEqual(away.calls, [["osascript", ...EVENTS('set frontmost of process "Finder" to true')]]);
});

test("key presses the key with its modifier held, once Herdr is seen in front", () => {
  const run = drive(["key", "ctrl", "3"]);
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(run.calls[0], ["osascript", ...FRONT_APP]);
  assert.ok(asksForWindows(run.calls[1].slice(1)), "the windows were not asked for");
  assert.deepEqual(run.calls.slice(2), [
    ["osascript", "-e", "on run argv", ...EVENTS("keystroke (item 1 of argv) using control down"), "-e", "end run", "--", "3"],
  ]);
});

test("key enter presses return and key esc presses escape, with no key held, once herdr-app status lists an overlay a run drives keys into, Herdr is seen in front, and the status lists it still", () => {
  for (const [name, code] of [["enter", 36], ["esc", 53]]) {
    const run = drive(["key", name]);
    assert.equal(run.status, 0, run.stderr);
    assert.deepEqual(run.calls[0], STATUS_ASK);
    assert.deepEqual(run.calls[1], ["osascript", ...FRONT_APP]);
    assert.ok(asksForWindows(run.calls[2].slice(1)), "the windows were not asked for");
    assert.deepEqual(run.calls.slice(3), [STATUS_ASK, ["osascript", ...EVENTS(`key code ${code}`)]]);
  }
});

test("key knows the four modifiers by the names cliclick and Herdr's key files use", () => {
  for (const [name, held] of [["ctrl", "control"], ["cmd", "command"], ["alt", "option"], ["shift", "shift"]]) {
    const run = drive(["key", name, "k"]);
    assert.equal(run.status, 0, run.stderr);
    assert.deepEqual(sent(run)[0].slice(2, 4), EVENTS(`keystroke (item 1 of argv) using ${held} down`));
  }
});

test("type sends the text as one argument, once herdr-app status lists an overlay a run drives keys into, Herdr is seen in front, and the status lists it still", () => {
  const run = drive(["type", "test/v2-check"]);
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(run.calls[0], STATUS_ASK);
  assert.deepEqual(run.calls[1], ["osascript", ...FRONT_APP]);
  assert.ok(asksForWindows(run.calls[2].slice(1)), "the windows were not asked for");
  assert.deepEqual(run.calls.slice(3), [
    STATUS_ASK,
    ["osascript", "-e", "on run argv", ...EVENTS("keystroke (item 1 of argv)"), "-e", "end run", "--", "test/v2-check"],
  ]);
});

test("type passes spaces, quotes, a leading dash and every printable character of ASCII through untouched", () => {
  const printable = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join("");
  for (const text of [`-e "it's" $(id) \\ two  spaces`, printable]) {
    const run = drive(["type", text]);
    assert.equal(run.status, 0, run.stderr);
    assert.equal(sent(run)[0].at(-1), text);
  }
});

// A keystroke presses a control character as its key: a return inside a text confirms the
// dialog, and what follows it goes to whatever has the keys next. key enter and key esc
// press the two a run has a use for.
test("type refuses a text that holds a control character, each of bytes 1 to 31 and 127, a return, a newline, a tab and an escape among them, with the usage line and no tool called", () => {
  const controls = [...Array.from({ length: 31 }, (_, i) => String.fromCharCode(i + 1)), "\x7f"];
  for (const text of ["\r", "test/v2-check\r", "\n", "\x1b", "\x01", "a\x7f", ...controls.map((c) => `a${c}b`)]) {
    const run = drive(["type", text]);
    assert.equal(run.status, 2, `drive.sh type ${JSON.stringify(text)} did not exit as a usage error`);
    assert.match(run.stderr, /^usage: drive\.sh /m, `drive.sh type ${JSON.stringify(text)} gave no usage line`);
    assert.deepEqual(run.calls, [], `drive.sh type ${JSON.stringify(text)} called a tool`);
  }
});

// A keystroke of a character outside ASCII reached Herdr as the key of the letter a, whatever
// the character: the typed text was not the text given (decisions log, 2026-12-01).
test("type refuses a text that holds a character outside ASCII, with the usage line and no tool called", () => {
  for (const text of ["naïve", "é", "a→b", "日本語", "😀", "a\u0080b", "a\u0085b", "a\u00a0b", "a\u200bb", "a\u2028b", "a\u2029b", "a\uf702b", "a\uf728b"]) {
    const run = drive(["type", text]);
    assert.equal(run.status, 2, `drive.sh type ${JSON.stringify(text)} did not exit as a usage error`);
    assert.match(run.stderr, /^usage: drive\.sh .*type TEXT \(printable ASCII\)/m, `drive.sh type ${JSON.stringify(text)} gave no usage line`);
    assert.deepEqual(run.calls, [], `drive.sh type ${JSON.stringify(text)} called a tool`);
  }
});

test("key refuses a KEY that is a control character, with the usage line and no tool called", () => {
  for (const key of ["\r", "\n", "\t", "\x1b", "\x01", "\x7f"]) {
    const run = drive(["key", "ctrl", key]);
    assert.equal(run.status, 2, `drive.sh key ctrl ${JSON.stringify(key)} did not exit as a usage error`);
    assert.match(run.stderr, /^usage: drive\.sh /m, `drive.sh key ctrl ${JSON.stringify(key)} gave no usage line`);
    assert.deepEqual(run.calls, [], `drive.sh key ctrl ${JSON.stringify(key)} called a tool`);
  }
});

// A locale decides what bash counts as a control character and as one character. The tests
// run with none and a terminal with one, so drive.sh reads a text by its bytes: a run
// refuses what the tests see refused, whatever locale it is given.
test("key and type read a text the same with no locale and with this Mac's", () => {
  for (const locale of LOCALES) {
    const said = `with the locale ${JSON.stringify(locale)}`;
    for (const text of ["a b", "~!", "test/v2-check"]) {
      const run = drive(["type", text], ANSWERS, { locale });
      assert.equal(run.status, 0, `drive.sh type ${JSON.stringify(text)} ${said}: ${run.stderr}`);
      assert.equal(sent(run)[0].at(-1), text);
    }
    for (const args of [["type", "a\rb"], ["type", "a\x7f"], ["type", "a\u0085b"], ["type", "a\u200bb"], ["type", "a\u2028b"], ["type", "naïve ✓"], ["type", "日本語 😀"], ["key", "ctrl", "\r"], ["key", "ctrl", "é"], ["key", "ctrl", "😀"]]) {
      const run = drive(args, ANSWERS, { locale });
      assert.equal(run.status, 2, `drive.sh ${JSON.stringify(args)} ${said} did not exit as a usage error`);
      assert.deepEqual(run.calls, [], `drive.sh ${JSON.stringify(args)} ${said} called a tool`);
    }
    for (const key of ["3", " ", "~"]) {
      const run = drive(["key", "ctrl", key], ANSWERS, { locale });
      assert.equal(run.status, 0, `drive.sh key ctrl ${JSON.stringify(key)} ${said}: ${run.stderr}`);
      assert.equal(sent(run)[0].at(-1), key);
    }
  }
});

// A dialog a run saw open can close before its keys are sent, as one does on its return, and its
// keys then go to the focused terminal, which may be the one the run is in. So the keys meant for
// a dialog or a menu ask herdr-app status themselves, before anything else, and send nothing
// unless it lists an overlay a run drives keys into, by its name, and none off the list but a
// toast (decisions log, 2026-12-01).
test("type, key enter and key esc ask herdr-app status before anything else, and send as before when it lists an overlay a run drives keys into, alone or beside another of the list or a toast", () => {
  for (const overlays of [...KEYED.map((name) => [name]), ["menu", "prompt"], ["toast", "worktree"], ["menu", "toast"], ["toast", "prompt", "toast"]]) {
    for (const args of FOR_OVERLAY) {
      const run = drive(args, instead(STATUS(overlays)));
      assert.equal(run.status, 0, `drive.sh ${args.join(" ")} with ${JSON.stringify(overlays)}: ${run.stderr}`);
      assert.deepEqual(run.calls[0], STATUS_ASK);
      assert.deepEqual(run.calls[1], ["osascript", ...FRONT_APP]);
      assert.equal(sent(run).length, 1);
      assert.deepEqual(run.calls.at(-1), ["osascript", ...sent(run)[0]]);
    }
  }
});

// A toast takes no keys, nor does a window as it opens, and a peek gives them to its own terminal:
// with one of them alone, the keys would go to a terminal (decisions log, 2026-12-01, Task 23
// build and Task 24 build). Seen on this Mac: with a peek alone, listed as "layout", type put its
// text at the peeked terminal's prompt.
const NONE_KEYED = "drive.sh: herdr-app status lists no overlay a run drives keys into (worktree menu prompt), so no key is sent; open the dialog or menu first\n";

test("type, key enter and key esc send nothing when herdr-app status lists no overlay, or only ones off the list: neither osascript nor cliclick is called", () => {
  for (const overlays of [[], ...UNKEYED.map((name) => [name]), ["toast", "toast"], UNKEYED]) {
    for (const args of FOR_OVERLAY) {
      const run = drive(args, instead(STATUS(overlays)));
      assert.equal(run.status, 1, `drive.sh ${args.join(" ")} passed with ${JSON.stringify(overlays)}`);
      assert.equal(run.stderr, NONE_KEYED);
      assert.deepEqual(run.calls, [STATUS_ASK]);
    }
  }
});

// An overlay off the list beside a listed one may hold the keys, and the status does not say
// which one has them. Seen on this Mac: with a peek opened over the Rename dialog, listed as
// ["prompt", "layout"], type put its text at the peeked terminal's prompt (decisions log,
// 2026-12-01, Task 24 review). A toast takes no keys, so of those off the list it alone may be
// beside a listed one, as another listed one may. Beside a listed one, as alone, a name counts
// only as the list or "toast" writes it: a clone's name, as mod.clone's "-copy", one in another
// case and an empty one are off the list (decisions log, 2026-12-01, Task 24 ship).
const BESIDE = "drive.sh: herdr-app status lists an overlay off the list (worktree menu prompt) other than a toast, which may hold the keys, so no key is sent; close it first\n";

test("type, key enter and key esc send nothing when herdr-app status lists a listed overlay beside one off the list other than a toast: neither osascript nor cliclick is called", () => {
  for (const overlays of [["prompt", "layout"], ["layout", "prompt"], ["worktree", "win98"], ["menu", "my-toast"], ["toast", "worktree", "layout"], ["worktree", "prompt", "frame-palette"],
    ["menu", "menu-copy"], ["prompt", "prompts"], ["worktree", "Worktree"], ["menu", "toast-copy"], ["prompt", "Toast"], ["worktree", ""]]) {
    for (const args of FOR_OVERLAY) {
      const run = drive(args, instead(STATUS(overlays)));
      assert.equal(run.status, 1, `drive.sh ${args.join(" ")} passed with ${JSON.stringify(overlays)}`);
      assert.equal(run.stderr, BESIDE);
      assert.deepEqual(run.calls, [STATUS_ASK]);
    }
  }
});

test("a name counts only as the list writes it: one like it is another overlay's", () => {
  for (const name of ["Worktree", "worktree ", "prompts", "menu-copy", "work"]) {
    const run = drive(["type", "x"], instead(STATUS([name])));
    assert.equal(run.status, 1, `type passed with ${JSON.stringify(name)} listed`);
    assert.equal(run.stderr, NONE_KEYED);
    assert.deepEqual(run.calls, [STATUS_ASK]);
  }
});

// The status names the overlays open only as a list of names: an entry of another kind is an
// overlay it does not name, which may hold the keys (decisions log, 2026-12-01, Task 24).
test("type, key enter and key esc send nothing when an entry of the list of overlays is not a name, alone or beside a listed one: a status that does not say", () => {
  for (const entry of [1, null, true, { mod: "worktree" }, ["worktree"]]) {
    for (const overlays of [[entry], [entry, "worktree"], ["menu", entry]]) {
      for (const args of FOR_OVERLAY) {
        const run = drive(args, instead(STATUS(overlays)));
        assert.equal(run.status, 1, `drive.sh ${args.join(" ")} passed with ${JSON.stringify(overlays)}`);
        assert.equal(run.stderr, "drive.sh: herdr-app status did not say which overlays are open, so no key is sent\n");
        assert.deepEqual(run.calls, [STATUS_ASK]);
      }
    }
  }
});

// The first ask comes some 0.3 to 0.5 s before the send, the looks at the app in front and at
// the windows between them, and a dialog can close in that time. Seen on this Mac: the Rename
// dialog closed 0.18 s into a type, and its text went to the terminal under it (decisions log,
// 2026-12-01, Task 24 build). So each asks again, as the last thing before the send.
test("type, key enter and key esc ask herdr-app status again just before the send, after the looks at the app in front and at the windows", () => {
  for (const [answers, focusCalls] of [[ANSWERS, []], [instead(over(NOTE)), [["osascript", ...FOCUS_OF(31059)]]]]) {
    for (const args of FOR_OVERLAY) {
      const run = drive(args, answers);
      assert.equal(run.status, 0, run.stderr);
      assert.deepEqual(run.calls[0], STATUS_ASK);
      assert.deepEqual(run.calls[1], ["osascript", ...FRONT_APP]);
      assert.ok(asksForWindows(run.calls[2].slice(1)), "the windows were not asked for");
      assert.equal(sent(run).length, 1);
      assert.deepEqual(run.calls.slice(3), [...focusCalls, STATUS_ASK, ["osascript", ...sent(run)[0]]]);
    }
  }
});

test("type, key enter and key esc send nothing when the second answer lists no overlay a run drives keys into, one beside it off the list, fails or does not say, after a first that lists one", () => {
  const failed = "drive.sh: herdr-app status failed, so no key is sent\n";
  const unsaid = "drive.sh: herdr-app status did not say which overlays are open, so no key is sent\n";
  const seconds = [
    [STATUS([]), NONE_KEYED],
    [STATUS(["toast", "layout"]), NONE_KEYED],
    [STATUS(["prompt", "layout"]), BESIDE],
    [{ tool: "herdr-app", when: "status", err: "herdr-app: no Herdr window answers", exit: 1 }, failed],
    [{ tool: "herdr-app", when: "status", out: STATUS(["worktree"]).out, exit: 1 }, failed],
    [{ tool: "herdr-app", when: "status", out: "" }, unsaid],
    [STATUS([null, "worktree"]), unsaid],
  ];
  for (const [second, said] of seconds) {
    for (const args of FOR_OVERLAY) {
      const run = drive(args, instead({ ...second, after: 1 }));
      assert.equal(run.status, 1, `drive.sh ${args.join(" ")} passed on a second answer of ${JSON.stringify(second)}`);
      assert.ok(run.stderr.endsWith(said), run.stderr);
      assert.deepEqual(run.of("herdr-app"), [["status"], ["status"]]);
      assert.deepEqual(run.calls.at(-1), STATUS_ASK);
      assert.deepEqual(sent(run), []);
      assert.deepEqual(run.of("cliclick"), []);
    }
  }
});

test("type, key enter and key esc send nothing when herdr-app status fails, whatever it printed", () => {
  for (const fails of [{ err: "herdr-app: no Herdr window answers", exit: 1 }, { out: STATUS(["worktree"]).out, exit: 1 }, { out: STATUS(["worktree"]).out, exit: 2 }]) {
    for (const args of FOR_OVERLAY) {
      const run = drive(args, instead({ tool: "herdr-app", when: "status", ...fails }));
      assert.equal(run.status, 1, `drive.sh ${args.join(" ")} passed on ${JSON.stringify(fails)}`);
      assert.ok(run.stderr.endsWith("drive.sh: herdr-app status failed, so no key is sent\n"), run.stderr);
      assert.deepEqual(run.calls, [STATUS_ASK]);
    }
  }
});

test("type, key enter and key esc send nothing when herdr-app status does not say which overlays are open: one JSON object with a list of them", () => {
  const unsaid = ["", "overlays: worktree", "{}", '{"overlays": "worktree"}', '{"overlays": null}', '{"overlays": {"worktree": true}}', '{"overlays": {"dialog": "worktree"}}', '["worktree"]', "null", '{"overlays": ["worktree"]', '{"overlays": ["worktree"]}\n{"overlays": []}', '{"overlays": []}\n{"overlays": ["worktree"]}'];
  for (const out of unsaid) {
    for (const args of FOR_OVERLAY) {
      const run = drive(args, instead({ tool: "herdr-app", when: "status", out }));
      assert.equal(run.status, 1, `drive.sh ${args.join(" ")} passed on ${JSON.stringify(out)}`);
      assert.equal(run.stderr, "drive.sh: herdr-app status did not say which overlays are open, so no key is sent\n");
      assert.deepEqual(run.calls, [STATUS_ASK]);
    }
  }
});

// key with a modifier presses a global binding, as ctrl-1 to ctrl-9 are, which goes to the app
// whatever has the keyboard.
test("key with a modifier asks herdr-app no status, whatever it would say", () => {
  for (const status of [STATUS([]), { tool: "herdr-app", when: "status", exit: 1 }]) {
    const run = drive(["key", "ctrl", "3"], instead(status));
    assert.equal(run.status, 0, run.stderr);
    assert.deepEqual(run.of("herdr-app"), []);
    assert.equal(sent(run).length, 1);
  }
});

test("a move, a press, front, away and probe ask herdr-app no status", () => {
  for (const args of [...POINTER, ["front"], ["away"], ["probe"]]) {
    const run = drive(args, instead(STATUS([])));
    assert.equal(run.status, 0, `drive.sh ${args.join(" ")}: ${run.stderr}`);
    assert.deepEqual(run.of("herdr-app"), []);
  }
});

test("nothing is sent while another app is in front, one whose name starts with Herdr's included", () => {
  for (const app of ["Mail", "Herdr Core"]) {
    const other = instead({ tool: "osascript", when: "whose frontmost is true", out: app });
    for (const args of SENDS) {
      const run = drive(args, other);
      assert.notEqual(run.status, 0, `drive.sh ${args.join(" ")} passed with ${app} in front`);
      assert.match(run.stderr, new RegExp(`${app} is in front, not Herdr`));
      assert.match(run.stderr, /drive\.sh front/);
      assert.deepEqual(run.calls, [...(asksStatus(args) ? [STATUS_ASK] : []), ["osascript", ...FRONT_APP]]);
    }
  }
});

// The first look at the app in front is a moment before the look at the windows, in which
// another app can come to the front. So the look at the windows names the app in front too,
// and that answer is the one the key goes by, whatever is in front of Herdr's window: the
// menu bar, a panel, or nothing at all.
test("no key is sent when the look at the windows names another app in front, though the first look saw Herdr", () => {
  for (const app of ["Mail", "Herdr Core", "Herdr ", " Herdr"]) {
    for (const windows of [[...BAR, HERDR, ...BEHIND], [...BAR, PANEL, HERDR, ...BEHIND], [HERDR, ...BEHIND]]) {
      for (const args of KEYS) {
        const run = drive(args, instead(look(app, ...windows)));
        assert.notEqual(run.status, 0, `drive.sh ${args.join(" ")} passed with ${app} in front at the look at the windows`);
        assert.equal(run.stderr, `drive.sh: ${app} is in front, not Herdr, so nothing is sent; run drive.sh front\n`);
        assert.deepEqual(looks(run)[0], ["osascript", ...FRONT_APP]);
        assert.ok(asksForWindows(looks(run)[1].slice(1)), "the windows were not asked for");
        assert.equal(looks(run).length, 2);
      }
    }
  }
});

test("no key is sent when the look at the windows names no app in front", () => {
  for (const args of KEYS) {
    const run = drive(args, instead(look("", ...BAR, HERDR, ...BEHIND)));
    assert.notEqual(run.status, 0, `drive.sh ${args.join(" ")} passed`);
    assert.equal(run.stderr, "drive.sh: the look at the windows did not say which app is in front, so no key is sent\n");
    assert.equal(looks(run).length, 2);
  }
});

// Herdr in front is not Herdr at the keyboard: a launcher's panel takes the keys and leaves
// the app under it in front. Seen on this Mac: the panel got what type sent.
test("no key is sent while an app with a window in front of Herdr's has the keyboard's focus, as a launcher with its panel open", () => {
  const open = instead(over(PANEL), focus(31059));
  for (const args of KEYS) {
    const run = drive(args, open);
    assert.notEqual(run.status, 0, `drive.sh ${args.join(" ")} passed with a panel open`);
    assert.match(run.stderr, /^drive\.sh: Raycast has a window in front of Herdr's and the keyboard's focus/m);
    assert.deepEqual(sent(run), []);
    assert.deepEqual(run.calls.at(-1), ["osascript", ...FOCUS_OF(31059)]);
    assert.equal(looks(run).length, 3);
  }
});

// Seen on this Mac too: a note that an update is ready, kept over every window for minutes.
test("a window in front of Herdr's stops no key when its app has no focused window, as a note shown over every app", () => {
  for (const args of KEYS) {
    const run = drive(args, instead(over(NOTE)));
    assert.equal(run.status, 0, run.stderr);
    assert.deepEqual(focusAsks(run), [FOCUS_OF(31059)]);
    assert.equal(sent(run).length, 1);
    assert.deepEqual(run.calls.at(-1), ["osascript", ...sent(run)[0]]);
  }
});

test("each app with a window in front of Herdr's is asked, and one with the focus is enough", () => {
  const run = drive(["type", "x"], instead(over(NOTE, "3 777 Clock", PANEL, "101 888 Menu"), focus(777, "missing value"), focus(888)));
  assert.notEqual(run.status, 0);
  assert.match(run.stderr, /^drive\.sh: Menu has a window in front of Herdr's and the keyboard's focus/m);
  assert.deepEqual(sent(run), []);
  const both = drive(["type", "x"], instead(over(NOTE, PANEL), focus(31059)));
  assert.notEqual(both.status, 0);
  assert.deepEqual(sent(both), []);
});

// Each ask takes a tenth of a second, in which the windows looked at can change.
test("an app with several windows in front of Herdr's is asked once, at the first of them that is off the menu bar", () => {
  const quiet = drive(["type", "x"], instead(over(NOTE, NOTE, PANEL)));
  assert.equal(quiet.status, 0, quiet.stderr);
  assert.deepEqual(focusAsks(quiet), [FOCUS_OF(31059)]);
  assert.equal(sent(quiet).length, 1);
  const open = drive(["type", "x"], instead(over(NOTE, PANEL, NOTE), focus(31059)));
  assert.notEqual(open.status, 0);
  assert.match(open.stderr, /^drive\.sh: Raycast has a window in front of Herdr's and the keyboard's focus/m);
  assert.deepEqual(focusAsks(open), [FOCUS_OF(31059)]);
  assert.deepEqual(sent(open), []);
  // 77 is another process than 777, and each is asked where its first window is.
  const mixed = drive(["type", "x"], instead(over(NOTE, "3 777 Clock", PANEL, "8 777 Clock", "3 77 Menu", NOTE)));
  assert.equal(mixed.status, 0, mixed.stderr);
  assert.deepEqual(focusAsks(mixed), [FOCUS_OF(31059), FOCUS_OF(777), FOCUS_OF(77)]);
  assert.equal(sent(mixed).length, 1);
  const barred = drive(["type", "x"], instead(over("25 777 Some App", "3 777 Some App"), focus(777)));
  assert.notEqual(barred.status, 0);
  assert.deepEqual(focusAsks(barred), [FOCUS_OF(777)]);
  assert.deepEqual(sent(barred), []);
});

test("no key is sent when what an app in front of Herdr's says only holds the words for no focused window", () => {
  for (const out of ['window "missing value" of application process "Some App"', "missing values", "missing value\nwindow 1 of application process 777"]) {
    const run = drive(["type", "x"], instead(over("8 777 Some App"), focus(777, out)));
    assert.notEqual(run.status, 0, `passed on "${out}"`);
    assert.match(run.stderr, /^drive\.sh: Some App has a window in front of Herdr's and the keyboard's focus/m);
    assert.deepEqual(sent(run), []);
  }
});

test("an app in front of Herdr's is asked whatever the level of its window, but for the menu bar's two", () => {
  for (const level of ["1", "3", "8", "23", "26", "101", "1000", "2147483630", "-1", "0", "240", "250"]) {
    const run = drive(["type", "x"], instead(over(`${level} 777 Some App`), focus(777)));
    assert.notEqual(run.status, 0, `a window on level ${level} was passed over`);
    assert.ok(run.stderr.includes("Some App has a window in front of Herdr's and the keyboard's focus"), run.stderr);
    assert.deepEqual(sent(run), []);
  }
  for (const level of ["24", "25"]) {
    const run = drive(["type", "x"], instead(over(`${level} 777 Some App`), focus(777)));
    assert.equal(run.status, 0, run.stderr);
    assert.deepEqual(focusAsks(run), []);
    assert.equal(sent(run).length, 1);
  }
});

// The Window Server's windows on the cursor's level, in front of every app's: the pointer,
// `Cursor`, while it rests, and the menu bar's `StatusIndicator`. They take no keys, and the
// Window Server does not say whether one has the focus (decisions log, 2026-12-01).
const CURSOR = "2147483630 152 Window Server";

test("a window of the Window Server's on the cursor's level, as the pointer, is passed over as the menu bar is", () => {
  for (const args of KEYS) {
    const run = drive(args, instead(over(CURSOR), focus(152, "")));
    assert.equal(run.status, 0, run.stderr);
    assert.deepEqual(focusAsks(run), []);
    assert.equal(sent(run).length, 1);
  }
});

test("a window on the cursor's level of another app, and the Window Server's on another level, are still asked", () => {
  for (const window of ["2147483630 777 Some App", "2147483630 777 Window Server 2", "2147483631 152 Window Server", "1000 152 Window Server", "0 152 Window Server"]) {
    const run = drive(["type", "x"], instead(over(window), focus(777), focus(152)));
    assert.notEqual(run.status, 0, `the window "${window}" was passed over`);
    assert.match(run.stderr, /has a window in front of Herdr's and the keyboard's focus/);
    assert.deepEqual(sent(run), []);
  }
});

test("a window of the Window Server's on another level is still asked once its window on the cursor's level was passed over", () => {
  const run = drive(["key", "ctrl", "3"], instead(over(CURSOR, "8 152 Window Server"), focus(152)));
  assert.notEqual(run.status, 0);
  assert.match(run.stderr, /^drive\.sh: Window Server has a window in front of Herdr's and the keyboard's focus/m);
  assert.deepEqual(focusAsks(run), [FOCUS_OF(152)]);
  assert.deepEqual(sent(run), []);
});

test("a window in front of Herdr's is another app's when its owner only starts or ends with Herdr's name", () => {
  for (const owner of ["Herdr Core", "Not Herdr", "herdr"]) {
    const run = drive(["key", "enter"], instead(over(`8 777 ${owner}`), focus(777)));
    assert.notEqual(run.status, 0, `a window of ${owner} was taken for Herdr's`);
    assert.ok(run.stderr.includes(`${owner} has a window in front of Herdr's`), run.stderr);
    assert.deepEqual(sent(run), []);
  }
});

test("no key is sent when an app in front of Herdr's does not say whether it has the focus", () => {
  for (const says of [{ out: "", err: REFUSED_EVENTS, exit: 1 }, { out: "window 1 of application process 777", exit: 1 }, { out: "" }]) {
    const run = drive(["type", "x"], instead(over("8 777 Some App"), { ...focus(777), ...says }));
    assert.notEqual(run.status, 0, `passed on ${JSON.stringify(says)}`);
    assert.match(run.stderr, /^drive\.sh: Some App has a window in front of Herdr's and did not say/m);
    assert.deepEqual(sent(run), []);
  }
});

test("an app that does not say whether it has the focus is not heard: stderr holds drive.sh's own line only", () => {
  const run = drive(["type", "x"], instead(over("8 777 Some App"), { ...focus(777), out: "", err: REFUSED_EVENTS, exit: 1 }));
  assert.notEqual(run.status, 0);
  assert.equal(run.stderr, "drive.sh: Some App has a window in front of Herdr's and did not say whether it has the keyboard's focus, so no key is sent\n");
});

// The windows are read a line at a time from the list, and an ask that read from the list too
// would take every window after its own: the panel here, and Herdr's.
test("an app asked for its focus is not fed the rest of the windows: the app after it is asked too", () => {
  const run = drive(["type", "x"], instead(over("3 777 Clock", "8 888 Menu"), { ...focus(777, "missing value"), reads: 1 }, focus(888)));
  assert.notEqual(run.status, 0);
  assert.match(run.stderr, /^drive\.sh: Menu has a window in front of Herdr's and the keyboard's focus/m);
  assert.deepEqual(focusAsks(run), [FOCUS_OF(777), FOCUS_OF(888)]);
  assert.deepEqual(sent(run), []);
});

test("an app behind Herdr's window is not asked, and Herdr's own window in front of another's stops no key", () => {
  const run = drive(["type", "x"], instead(look("Herdr", ...BAR, "3 93492 Herdr", HERDR, PANEL, ...BEHIND), focus(31059)));
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(focusAsks(run), []);
  assert.equal(sent(run).length, 1);
});

test("no key is sent when Herdr has no window on screen, or the windows are not told as a level, a process and an owner a line", () => {
  const lists = ["Herdr", "0", "0 93492", "x 93492 Herdr", "0.5 93492 Herdr", "0 x Herdr", "0 -1 Herdr", "missing value", " 24 152 Window Server\n0 93492 Herdr", `${BAR[0]}\nRaycast\n${HERDR}`, `8 31059\n${HERDR}`, `\n${HERDR}`];
  for (const out of lists) {
    const run = drive(["type", "x"], instead(look("Herdr", out), focus(31059)));
    assert.notEqual(run.status, 0, `a list reading "${out}" passed`);
    assert.ok(run.stderr.endsWith(`drive.sh: the list of windows on screen reads "${out}", not a level, a process and an owner a line\n`), run.stderr);
    assert.deepEqual(sent(run), []);
  }
  for (const windows of [[...BAR, ...BEHIND], []]) {
    const none = drive(["type", "x"], instead(look("Herdr", ...windows)));
    assert.notEqual(none.status, 0);
    assert.match(none.stderr, /Herdr has no window on screen/);
    assert.match(none.stderr, /drive\.sh front/);
    assert.deepEqual(sent(none), []);
  }
});

test("no key is sent when the windows on screen are not told, whatever was printed", () => {
  for (const args of KEYS) {
    const run = drive(args, instead({ ...over(), err: "execution error", exit: 1 }));
    assert.notEqual(run.status, 0, `drive.sh ${args.join(" ")} passed`);
    assert.match(run.stderr, /did not tell the windows on screen/);
    assert.deepEqual(sent(run), []);
  }
});

test("a move and a press ask for no windows: what is at a press's point is the hit test's to say", () => {
  for (const args of POINTER) {
    const run = drive(args, instead(over(PANEL), focus(31059)));
    assert.equal(run.status, 0, run.stderr);
    assert.deepEqual([...run.of("osascript").filter(asksForWindows), ...focusAsks(run)], []);
  }
});

// The scripts drive.sh hands to osascript are run by no stub, so each is run here against a
// Mac made up for it: the app in front, the windows the window server knows, front first,
// each on screen or not, and the process whose element is at a screen point. A name is there
// only once its framework is imported, and the hit test takes a point only as two numbers,
// as on a Mac. osascript prints a script's last value, or what its `run` gives the arguments
// when it has one.
const SYSTEM_WIDE = { element: "system wide" };
// The errors of the accessibility API for a caller without the grant and for an element that is gone.
const API_DISABLED = -25211;
const INVALID_ELEMENT = -25202;
const shown = (level, pid, owner, onScreen = true) => ({ kCGWindowLayer: level, kCGWindowOwnerPID: pid, kCGWindowOwnerName: owner, kCGWindowIsOnscreen: onScreen });
const mac = ({ front = "Herdr", windows = [], elements = {}, names = {}, pidError = 0, held = false } = {}) => {
  const named = (js) => ({ localizedName: { js } });
  const frameworks = {
    AppKit: {
      NSWorkspace: { sharedWorkspace: { frontmostApplication: named(front) } },
      NSRunningApplication: { runningApplicationWithProcessIdentifier: (pid) => named(names[pid]) },
    },
    CoreGraphics: {
      kCGWindowListOptionAll: 0,
      kCGWindowListOptionOnScreenOnly: 1,
      CGWindowListCopyWindowInfo: (option) => windows.filter((w) => w.kCGWindowIsOnscreen || !(option & 1)),
      // The button as the session counts it, which a press of cliclick's and a hand's both
      // move. The hardware's own count, the other buttons and any other state say up.
      kCGEventSourceStateCombinedSessionState: 0,
      kCGEventSourceStateHIDSystemState: 1,
      kCGMouseButtonLeft: 0,
      kCGMouseButtonRight: 1,
      CGEventSourceButtonState: (state, button) => state === 0 && button === 0 && held,
    },
    ApplicationServices: {
      AXUIElementCreateSystemWide: () => SYSTEM_WIDE,
      AXUIElementCopyElementAtPosition: (application, x, y, element) => {
        assert.equal(application, SYSTEM_WIDE);
        assert.deepEqual([typeof x, typeof y], ["number", "number"]);
        if (!(`${x},${y}` in elements)) return API_DISABLED;
        element[0] = { pid: elements[`${x},${y}`] };
        return 0;
      },
      AXUIElementGetPid: (element, pid) => {
        pid[0] = element.pid;
        return pidError;
      },
    },
  };
  const $ = {};
  return { $, Ref: () => [], ObjC: { import: (name) => void Object.assign($, frameworks[name]), deepUnwrap: (value) => value, castRefToObject: (value) => value } };
};
const scripted = (script, argv, on) => {
  const context = createContext(on);
  const last = runInContext(script, context);
  return typeof context.run === "function" ? context.run(argv) : last;
};
const lookScript = () => drive(["key", "enter"]).of("osascript").find(asksForWindows)[3];

test("the script of the look at the windows gives the app in front, then each window on screen, front first, as its level, its owner's process and its owner's name", () => {
  const windows = [shown(25, 713, "Control Center"), shown(0, 4410, "Messages", false), shown(8, 31059, "Raycast"), shown(0, 93492, "Herdr"), shown(0, 47788, "Zen", false), shown(-2147483624, 690, "Dock")];
  assert.equal(scripted(lookScript(), [], mac({ front: "Herdr", windows })), ["Herdr", "25 713 Control Center", "8 31059 Raycast", "0 93492 Herdr", "-2147483624 690 Dock"].join("\n"));
  assert.equal(scripted(lookScript(), [], mac({ front: "Mail", windows: [shown(0, 93492, "Herdr")] })), "Mail\n0 93492 Herdr");
});

// The two halves together: what the script gives of a made-up Mac is what the stub answers.
test("key and type read what the script of the look gives: a window off screen in front of Herdr's is no window there, and the app in front is the one the script names", () => {
  const script = lookScript();
  const windows = [shown(25, 713, "Control Center"), shown(8, 31059, "Raycast", false), shown(0, 93492, "Herdr"), shown(0, 47788, "Zen")];
  const seen = (front) => instead({ tool: "osascript", when: "CGWindowListCopyWindowInfo", out: scripted(script, [], mac({ front, windows })) }, focus(31059));
  for (const args of KEYS) {
    const run = drive(args, seen("Herdr"));
    assert.equal(run.status, 0, run.stderr);
    assert.deepEqual(focusAsks(run), []);
    assert.equal(sent(run).length, 1);
    const other = drive(args, seen("Mail"));
    assert.notEqual(other.status, 0, `drive.sh ${args.join(" ")} passed with Mail in front`);
    assert.match(other.stderr, /Mail is in front, not Herdr/);
    assert.deepEqual(sent(other), []);
  }
});

test("the script of the hit test names the app whose element is at the point drive.sh gives it, x first", () => {
  const [, , , script, , ...point] = drive(["click", "40", "61"]).of("osascript").find(asksWhatIsAt);
  const on = () => mac({ elements: { "140,111": 93492, "111,140": 4410, "-1460,-139": 93492 }, names: { 93492: "Herdr", 4410: "Mail" } });
  assert.deepEqual(point, ["140", "111"]);
  assert.equal(scripted(script, point, on()), "Herdr");
  assert.equal(scripted(script, ["111", "140"], on()), "Mail");
  assert.equal(scripted(script, ["-1460", "-139"], on()), "Herdr");
});

test("the script of the hit test fails, with the error's number, when the hit test or the ask for the element's process does", () => {
  const [, , , script] = drive(["click", "40", "61"]).of("osascript").find(asksWhatIsAt);
  assert.throws(() => scripted(script, ["140", "111"], mac()), /the accessibility hit test gave error -25211/);
  assert.throws(() => scripted(script, ["140", "111"], mac({ elements: { "140,111": 93492 }, names: { 93492: "Herdr" }, pidError: INVALID_ELEMENT })), /the accessibility hit test gave error -25202/);
});

const buttonScript = () => drive(["drag", "120", "110", "120", "200"]).of("osascript").find(asksForButton)[3];

test("the script of the button's state gives whether the session counts the left button down", () => {
  assert.equal(scripted(buttonScript(), [], mac({ held: true })), true);
  assert.equal(scripted(buttonScript(), [], mac({ held: false })), false);
});

test("nothing is sent when System Events does not say which app is in front", () => {
  const silent = instead({ tool: "osascript", when: "whose frontmost is true", err: REFUSED_EVENTS, exit: 1 });
  for (const args of SENDS) {
    const run = drive(args, silent);
    assert.notEqual(run.status, 0, `drive.sh ${args.join(" ")} passed`);
    assert.match(run.stderr, /drive\.sh probe/);
    assert.deepEqual(run.calls, [...(asksStatus(args) ? [STATUS_ASK] : []), ["osascript", ...FRONT_APP]]);
  }
});

test("a missing, extra, non-numeric or overlong argument, or an unknown subcommand, gets the usage line and calls no tool", () => {
  const refused = [
    [],
    ["swipe", "1", "2"],
    ["hover"],
    ["hover", "120"],
    ["hover", "120", "110", "7"],
    ["click", "40", "x"],
    ["click", "4.5", "61"],
    ["click", "-40", "61"],
    ["click", "", "61"],
    ["click", "123456", "61"],
    ["click", "18446744073709551656", "61"],
    ["rclick", "120"],
    ["cmdclick"],
    ["cmdclick", "40"],
    ["cmdclick", "40", "x"],
    ["cmdclick", "40", "61", "7"],
    ["drag", "120", "110", "120"],
    ["drag", "x", "110", "120", "200"],
    ["drag", "120", "y", "120", "200"],
    ["drag", "120", "110", "z", "200"],
    ["drag", "120", "110", "120", "2oo"],
    ["drag", "120", "110", "120", "200", "7"],
    ["key"],
    ["key", "ctrl"],
    ["key", "tab"],
    ["key", "return"],
    ["key", "escape"],
    ["key", "ENTER"],
    ["key", ""],
    ["key", "36"],
    ["key", "enter", "esc"],
    ["key", "ctrl", "enter"],
    ["key", "cmd", "esc"],
    ["key", "enter", "ctrl"],
    ["key", "hyper", "3"],
    ["key", "ctrl", "33"],
    ["key", "ctrl", ""],
    ["key", "ctrl", "é"],
    ["key", "ctrl", "3", "4"],
    ["type"],
    ["type", ""],
    ["type", "a", "b"],
    ["probe", "now"],
    ["front", "1"],
    ["away", "1"],
  ];
  for (const args of refused) {
    const run = drive(args);
    assert.equal(run.status, 2, `drive.sh ${args.join(" ")} did not exit as a usage error`);
    assert.match(run.stderr, /^usage: drive\.sh /m, `drive.sh ${args.join(" ")} gave no usage line`);
    assert.deepEqual(run.calls, [], `drive.sh ${args.join(" ")} called a tool`);
  }
});

test("probe passes when System Events and the pointer both answer", () => {
  const run = drive(["probe"]);
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(run.calls, [["osascript", ...POSITION], ["cliclick", "p"]]);
  assert.match(run.stdout, /window at 100, 50/);
});

test("probe fails, naming the Accessibility grant and the app macOS holds responsible, when System Events refuses", () => {
  const run = drive(["probe"], instead({ tool: "osascript", when: "position of window 1", err: REFUSED_EVENTS, exit: 1 }));
  assert.notEqual(run.status, 0);
  assert.match(run.stderr, /System Events refused/);
  assert.match(run.stderr, /Accessibility/);
  assert.match(run.stderr, /\/Users\/me\/\.local\/share\/herdr-core\/active\/Herdr Core\.app$/m);
  assert.doesNotMatch(run.stderr, /Contents\/MacOS/);
});

test("probe fails the same way when only the pointer refuses, on whichever stream cliclick says so", () => {
  for (const says of [{ out: "640,400", err: REFUSED_POINTER }, { out: `${REFUSED_POINTER}\n640,400` }]) {
    const run = drive(["probe"], instead({ tool: "cliclick", when: "p", ...says }));
    assert.notEqual(run.status, 0);
    assert.match(run.stderr, /cliclick refused/);
    assert.doesNotMatch(run.stderr, /System Events refused/);
    assert.match(run.stderr, /Accessibility/);
    assert.match(run.stderr, /Herdr Core\.app$/m);
  }
});

test("probe names both refusals when System Events and the pointer both refuse", () => {
  const run = drive(
    ["probe"],
    instead({ tool: "osascript", when: "position of window 1", err: REFUSED_EVENTS, exit: 1 }, { tool: "cliclick", when: "p", out: "640,400", err: REFUSED_POINTER }),
  );
  assert.notEqual(run.status, 0);
  assert.match(run.stderr, /System Events refused/);
  assert.match(run.stderr, /cliclick refused/);
  assert.match(run.stderr, /Herdr Core\.app$/m);
});

test("probe names the outer bundle of an app nested in another", () => {
  const run = drive(
    ["probe"],
    instead(
      { tool: "osascript", when: "position of window 1", err: REFUSED_EVENTS, exit: 1 },
      { tool: "ps", when: "-p 501", out: "/Applications/Outer.app/Contents/Helpers/Inner.app/Contents/MacOS/inner" },
    ),
  );
  assert.notEqual(run.status, 0);
  assert.match(run.stderr, /^ {2}\/Applications\/Outer\.app$/m);
});

test("probe names a terminal's program by its path when it is no app bundle", () => {
  const run = drive(
    ["probe"],
    instead({ tool: "osascript", when: "position of window 1", err: REFUSED_EVENTS, exit: 1 }, { tool: "ps", when: "-p 501", out: "/usr/sbin/sshd" }),
  );
  assert.notEqual(run.status, 0);
  assert.match(run.stderr, /^ {2}\/usr\/sbin\/sshd$/m);
});

test("probe still names the grant when macOS does not say which app is responsible", () => {
  const run = drive(
    ["probe"],
    instead(
      { tool: "osascript", when: "position of window 1", err: REFUSED_EVENTS, exit: 1 },
      { tool: "osascript", when: "responsibility_get_pid_responsible_for_pid", err: "execution error", exit: 1 },
    ),
  );
  assert.notEqual(run.status, 0);
  assert.match(run.stderr, /Accessibility/);
  assert.match(run.stderr, /^ {2}unknown$/m);
  assert.deepEqual(run.of("ps"), []);
});

test("probe does not blame the grant when Herdr is not running, or runs with no window", () => {
  for (const [err, said] of [[NO_HERDR, /Can’t get process "Herdr"/], [NO_WINDOW, /Can’t get window 1 of process "Herdr"/]]) {
    const run = drive(["probe"], instead({ tool: "osascript", when: "position of window 1", err, exit: 1 }));
    assert.notEqual(run.status, 0);
    assert.match(run.stderr, said);
    assert.doesNotMatch(run.stderr, /Accessibility/);
    assert.deepEqual(run.of("cliclick"), []);
  }
});

test("probe fails when the window's position is not two whole numbers", () => {
  for (const out of NO_POSITION) {
    const run = drive(["probe"], instead({ tool: "osascript", when: "position of window 1", out }));
    assert.notEqual(run.status, 0, `a position reading "${out}" passed`);
    assert.ok(run.stderr.includes(`reads "${out}", not two whole numbers`), run.stderr);
    assert.equal(run.stdout, "");
  }
});

test("probe fails, naming cliclick, when it is not installed", () => {
  const run = drive(["probe"], ANSWERS, { tools: ["osascript", "ps"] });
  assert.notEqual(run.status, 0);
  assert.match(run.stderr, /cliclick failed: .*not found/);
  assert.doesNotMatch(run.stderr, /Accessibility/);
});

test("a pointer subcommand stops, pointing at probe, when the window's position is refused", () => {
  const run = drive(["click", "40", "61"], instead({ tool: "osascript", when: "position of window 1", err: REFUSED_EVENTS, exit: 1 }));
  assert.notEqual(run.status, 0);
  assert.match(run.stderr, /drive\.sh probe/);
  assert.deepEqual(run.of("cliclick"), []);
});

test("a pointer subcommand stops when the window's position is not two whole numbers", () => {
  for (const out of NO_POSITION) {
    const run = drive(["click", "40", "61"], instead({ tool: "osascript", when: "position of window 1", out }));
    assert.notEqual(run.status, 0, `a position reading "${out}" passed`);
    assert.ok(run.stderr.includes(`reads "${out}", not two whole numbers`), run.stderr);
    assert.deepEqual(run.of("cliclick"), []);
  }
});

test("drive.sh runs as a command, with no bash on PATH to find", () => {
  const run = drive(["front"], ANSWERS, { by: [DRIVE] });
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(run.calls, [["osascript", ...EVENTS('set frontmost of process "Herdr" to true')]]);
});

test("a tool's failure is the script's failure", () => {
  for (const [args, when] of [[["hover", "120", "110"], "m:"], [["click", "40", "61"], "c:"], [["rclick", "120", "110"], "rc:"], [["drag", "120", "110", "120", "200"], "dd:"]]) {
    const run = drive(args, instead({ tool: "cliclick", when, exit: 3 }));
    assert.equal(run.status, 3, `drive.sh ${args.join(" ")} did not fail as cliclick did`);
  }
  for (const args of [["key", "ctrl", "3"], ["type", "x"]]) {
    const run = drive(args, instead({ tool: "osascript", when: "keystroke", err: REFUSED_EVENTS, exit: 1 }));
    assert.equal(run.status, 1, `drive.sh ${args.join(" ")} passed`);
  }
  for (const args of [["key", "enter"], ["key", "esc"]]) {
    const run = drive(args, instead({ tool: "osascript", when: "key code", err: REFUSED_EVENTS, exit: 1 }));
    assert.equal(run.status, 1, `drive.sh ${args.join(" ")} passed`);
  }
  for (const [subcommand, app] of [["front", "Herdr"], ["away", "Finder"]]) {
    const run = drive([subcommand], instead({ tool: "osascript", when: `set frontmost of process "${app}"`, err: REFUSED_EVENTS, exit: 1 }));
    assert.equal(run.status, 1, `drive.sh ${subcommand} passed`);
  }
});
