import { after, test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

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

// The window at 100, 50 on the one display of a 14 inch MacBook Pro, Herdr in front, both
// tools let through, and a terminal macOS holds Herdr Core, process 501, responsible for.
const ANSWERS = [
  { tool: "osascript", when: "position of window 1", out: "100, 50" },
  { tool: "osascript", when: "NSScreen", out: MAIN },
  { tool: "osascript", when: "whose frontmost is true", out: "Herdr" },
  { tool: "cliclick", when: "p", out: "640,400" },
  { tool: "osascript", when: "responsibility_get_pid_responsible_for_pid", out: "501" },
  { tool: "ps", when: "-o comm= -p 501", out: "/Users/me/.local/share/herdr-core/active/Herdr Core.app/Contents/MacOS/herdr-core" },
];
const instead = (...answers) => [...answers, ...ANSWERS];

// Each stub writes its name and arguments to the log as one JSON line, then gives the first
// answer whose `when` is among its arguments. PATH holds the stubs only, so no test can reach
// the real cliclick or osascript, even one that leaves a stub out.
const STUB = (name) => `#!${process.execPath}
const args = process.argv.slice(2);
require("node:fs").appendFileSync(process.env.STUB_LOG, JSON.stringify([${JSON.stringify(name)}, ...args]) + "\\n");
const hit = JSON.parse(process.env.STUB_ANSWERS).find((a) => a.tool === ${JSON.stringify(name)} && args.join(" ").includes(a.when));
if (hit?.out) console.log(hit.out);
if (hit?.err) console.error(hit.err);
process.exit(hit?.exit ?? 0);
`;

// The stubs are written once for the file, a folder for each set of tools: macOS takes a
// tenth of a second or more over the first run of a program it has not seen before.
const ROOT = mkdtempSync(join(tmpdir(), "drive-"));
after(() => rmSync(ROOT, { recursive: true, force: true }));
const TOOLS = ["cliclick", "osascript", "ps"];
const stubs = (tools) => {
  const dir = join(ROOT, tools.join("+"));
  if (!existsSync(dir)) {
    mkdirSync(dir);
    for (const name of tools) {
      writeFileSync(join(dir, name), STUB(name));
      chmodSync(join(dir, name), 0o755);
    }
  }
  return dir;
};

// drive.sh run against the stubs, by the bash macOS ships, 3.2, unless `by` says otherwise.
let runs = 0;
const drive = (args, answers = ANSWERS, { tools = TOOLS, by = ["/bin/bash", DRIVE] } = {}) => {
  const log = join(ROOT, `calls-${runs++}.log`);
  const run = spawnSync(by[0], [...by.slice(1), ...args], {
    encoding: "utf8",
    env: { PATH: stubs(tools), STUB_LOG: log, STUB_ANSWERS: JSON.stringify(answers) },
  });
  const calls = existsSync(log) ? readFileSync(log, "utf8").trimEnd().split("\n").map((line) => JSON.parse(line)) : [];
  return { status: run.status, stdout: run.stdout, stderr: run.stderr, calls, of: (tool) => calls.filter(([name]) => name === tool).map(([, ...rest]) => rest) };
};

const EVENTS = (ask) => ["-e", `tell application "System Events" to ${ask}`];
const POSITION = EVENTS('get position of window 1 of process "Herdr"');
const FRONT_APP = EVENTS("get name of first application process whose frontmost is true");
// What goes to the front app: a key, a text, and each press of the pointer.
const SENDS = [["key", "ctrl", "3"], ["type", "test/v2-check"], ["click", "40", "61"], ["rclick", "120", "110"], ["drag", "120", "110", "120", "200"]];
// A position that is no two whole numbers, one read from its tail and one from its head included.
const NO_POSITION = ["missing value", "100.5, 50", "100, 50 x"];
const asksForDisplays = ([flag, language, , script]) => flag === "-l" && language === "JavaScript" && /NSScreen/.test(script);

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
});

test("rclick right-clicks at the screen point, once Herdr is seen in front", () => {
  const run = drive(["rclick", "120", "110"]);
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(run.of("osascript")[0], FRONT_APP);
  assert.deepEqual(run.of("cliclick"), [["rc:220,160"]]);
});

test("drag presses at the first point, moves to the second and lets go there, once Herdr is seen in front", () => {
  const run = drive(["drag", "120", "110", "120", "200"]);
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(run.of("osascript")[0], FRONT_APP);
  assert.equal(run.of("osascript").length, 3);
  assert.deepEqual(run.of("cliclick"), [["dd:220,160", "dm:220,250", "du:220,250"]]);
});

test("a coordinate with a leading zero is still a decimal number", () => {
  const run = drive(["click", "040", "09"]);
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(run.of("cliclick"), [["c:140,59"]]);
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
  for (const args of [["hover", "120", "110"], ["click", "40", "61"], ["rclick", "120", "110"], ["drag", "120", "110", "120", "200"]]) {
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
  for (const out of ["", "0 0 1728.5 1117", `${MAIN}\nmissing value`, `${MAIN} 2`, `main ${MAIN}`]) {
    const run = drive(["click", "40", "61"], instead({ tool: "osascript", when: "NSScreen", out }));
    assert.notEqual(run.status, 0, `a list reading "${out}" passed`);
    assert.match(run.stderr, /^drive\.sh: AppKit's list of displays reads .*not four whole numbers a line$/ms);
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
  assert.deepEqual(run.calls, [
    ["osascript", ...FRONT_APP],
    ["osascript", "-e", "on run argv", ...EVENTS("keystroke (item 1 of argv) using control down"), "-e", "end run", "--", "3"],
  ]);
});

test("key knows the four modifiers by the names cliclick and Herdr's key files use", () => {
  for (const [name, held] of [["ctrl", "control"], ["cmd", "command"], ["alt", "option"], ["shift", "shift"]]) {
    const run = drive(["key", name, "k"]);
    assert.equal(run.status, 0, run.stderr);
    assert.deepEqual(run.of("osascript")[1].slice(2, 4), EVENTS(`keystroke (item 1 of argv) using ${held} down`));
  }
});

test("type sends the text as one argument, once Herdr is seen in front", () => {
  const run = drive(["type", "test/v2-check"]);
  assert.equal(run.status, 0, run.stderr);
  assert.deepEqual(run.calls, [
    ["osascript", ...FRONT_APP],
    ["osascript", "-e", "on run argv", ...EVENTS("keystroke (item 1 of argv)"), "-e", "end run", "--", "test/v2-check"],
  ]);
});

test("type passes spaces, quotes, a leading dash, a return and text outside ASCII through untouched", () => {
  for (const text of [`-e "it's" $(id) \\ two  spaces`, "\r", "naïve ✓"]) {
    const run = drive(["type", text]);
    assert.equal(run.status, 0, run.stderr);
    assert.equal(run.of("osascript")[1].at(-1), text);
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
      assert.deepEqual(run.calls, [["osascript", ...FRONT_APP]]);
    }
  }
});

test("nothing is sent when System Events does not say which app is in front", () => {
  const silent = instead({ tool: "osascript", when: "whose frontmost is true", err: REFUSED_EVENTS, exit: 1 });
  for (const args of SENDS) {
    const run = drive(args, silent);
    assert.notEqual(run.status, 0, `drive.sh ${args.join(" ")} passed`);
    assert.match(run.stderr, /drive\.sh probe/);
    assert.deepEqual(run.calls, [["osascript", ...FRONT_APP]]);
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
    ["drag", "120", "110", "120"],
    ["drag", "x", "110", "120", "200"],
    ["drag", "120", "y", "120", "200"],
    ["drag", "120", "110", "z", "200"],
    ["drag", "120", "110", "120", "2oo"],
    ["drag", "120", "110", "120", "200", "7"],
    ["key", "ctrl"],
    ["key", "hyper", "3"],
    ["key", "ctrl", "33"],
    ["key", "ctrl", ""],
    // Two bytes, and no locale is set here to make them one character.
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
  for (const [subcommand, app] of [["front", "Herdr"], ["away", "Finder"]]) {
    const run = drive([subcommand], instead({ tool: "osascript", when: `set frontmost of process "${app}"`, err: REFUSED_EVENTS, exit: 1 }));
    assert.equal(run.status, 1, `drive.sh ${subcommand} passed`);
  }
});
