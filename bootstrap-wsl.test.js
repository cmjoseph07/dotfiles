import { test } from "node:test";
import assert from "node:assert/strict";
import { spawn, spawnSync } from "node:child_process";
import { chmodSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, readlinkSync, rmSync, statSync, symlinkSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { PROGRAMS_OF_THE_SYSTEM_ALONE, seeThatNothingOfTheOwnersIsHandedOn } from "./herdr-app/resume/nobody.fixture.js";

const ROOT = fileURLToPath(new URL("./", import.meta.url));

const skip = spawnSync("python3", ["--version"]).status !== 0 && "python3 is not among the system's programs";

test("a step is handed none of the owner's variables but those that the tests need, a home of nobody, the system's programs alone and a proxy that nothing listens at, and the first herdr-core on its path does nothing", seeThatNothingOfTheOwnersIsHandedOn);

const STATUS_LINE_INPUT = { session_id: "s1", cost: { total_api_duration_ms: 5 }, rate_limits: { seven_day: { used_percentage: 21, resets_at: Math.floor(Date.now() / 1000) + 86400 } } };

const bashWithTheScript = (text, variables = {}, args = []) => {
  const names = Object.keys(variables);
  const set = names.map((name, n) => `${name}=\${${n + 1}}`).join(" ");
  const refuseAScriptThatWouldRunHere = `grep -qx main "$0" || { echo "no line of the script reads main alone any more, so the script would run here" >&2; exit 9; }`;
  const allButTheLineThatRunsIt = `eval "$(sed '/^main$/d' "$0")"`;
  return ["bash", "-c", `${refuseAScriptThatWouldRunHere}; ${allButTheLineThatRunsIt}; ${set}; shift ${names.length}; ${text}`, join(ROOT, "bootstrap-wsl.sh"), ...Object.values(variables), ...args];
};
const run = ([command, ...args], env) => spawnSync(command, args, { env: { ...process.env, ...env }, encoding: "utf8" });

async function inScratchHome(body, base = tmpdir()) {
  const home = mkdtempSync(join(base, "herdr-setup-"));
  try {
    await body(home);
  } finally {
    rmSync(home, { recursive: true, force: true });
  }
}

const withClaudeSettings = (settings, body) => inScratchHome(async (home) => {
  const folder = join(home, ".claude"), path = join(folder, "settings.json");
  const step = (names, claude, dots) => bashWithTheScript('claude_settings "$@"', { claude, dots }, names);
  const text = () => readFileSync(path, "utf8");
  const loadedByAPythonThatIsNotIsolated = join(home, "python-of-the-owner");
  const runAsClaudeDoes = (command, input = {}) => {
    const { status, stdout, stderr } = spawnSync("/bin/sh", ["-c", command], { input: JSON.stringify(input), env: { ...process.env, HOME: home, HC_TERMINAL_ID: "t9", PYTHONPATH: loadedByAPythonThatIsNotIsolated }, encoding: "utf8" });
    return { status, stdout, stderr };
  };
  mkdirSync(folder);
  mkdirSync(loadedByAPythonThatIsNotIsolated);
  writeFileSync(join(loadedByAPythonThatIsNotIsolated, "sitecustomize.py"), 'print("not isolated")\n');
  if (settings !== null) writeFileSync(path, settings, { mode: 0o600 });
  await body({
    home, folder, path, text, runAsClaudeDoes,
    drawn: (command) => runAsClaudeDoes(command ?? JSON.parse(text()).statusLine.command, STATUS_LINE_INPUT),
    has: (at = path) => run(step([], at, ROOT)).stdout.trim(),
    put: (names, dots = ROOT) => run(step(names, path, dots)).status,
    saidWhenPut: (names) => run(step(names, path, ROOT)).stderr,
    putAtOnce: (times, names) => Promise.all(Array.from({ length: times }, () => new Promise((done) => {
      const [command, ...args] = step(names, path, ROOT);
      spawn(command, args, { stdio: "ignore" }).on("close", done);
    }))),
  });
});

const cloneWithQuoteAndSpaceInItsPath = (home) => {
  const dots = join(home, "dots's own");
  for (const name of ["mods", "resume"]) mkdirSync(join(dots, "herdr-app", name), { recursive: true });
  symlinkSync(join(ROOT, "herdr-app/mods/usage"), join(dots, "herdr-app/mods/usage"));
  return dots;
};

test("Claude Code gets the status line where it has none, keeps the rest, and the settings from before stay beside them", { skip }, async () => {
  const settings = '\ufeff{"model": "opus", "env": {"TOKEN": "\\u00e9\\ud83d", "NAME": "\u00e9"}, "statusLine": null}';
  await withClaudeSettings(settings, ({ home, folder, path, text, drawn, has, put }) => {
    assert.equal(has(), "none none");
    assert.equal(put(["usage"]), 0);
    assert.equal(has(), "ours none");
    const { statusLine, ...others } = JSON.parse(text());
    assert.deepEqual(others, { model: "opus", env: { TOKEN: "\u00e9\ud83d", NAME: "\u00e9" } });
    assert.match(text(), /"NAME": "\u00e9"/);
    assert.equal(statusLine.type, "command");
    assert.deepEqual(readdirSync(folder).sort(), ["settings.json", "settings.json.before-ranch"]);
    assert.equal(readFileSync(`${path}.before-ranch`, "utf8"), settings);
    assert.deepEqual([path, `${path}.before-ranch`].map((file) => statSync(file).mode & 0o777), [0o600, 0o600]);
    const { status, stdout, stderr } = drawn();
    assert.deepEqual([status, stderr], [0, ""]);
    assert.match(stdout, /7d \u001b\[32m21%/);
    assert.deepEqual([".cache/herdr-context/t9.json", ".cache/herdr-usage/seen/s1"].map((file) => existsSync(join(home, file))), [true, true]);
    const backupAfterTheSecondStep = () => readFileSync(`${path}.before-ranch`, "utf8");
    assert.deepEqual([put(["resume"]), has(), backupAfterTheSecondStep()], [0, "ours ours", settings]);
  });
  await withClaudeSettings('{"hooks": null, "statusLine": {"command": null}}', ({ has, put }) => assert.deepEqual([has(), put(["usage", "resume"]), has()], ["none none", 0, "ours ours"]));
  await withClaudeSettings(null, ({ folder, path, has, put }) => {
    assert.deepEqual([has(), put(["usage", "resume"]), has()], ["none none", 0, "ours ours"]);
    assert.deepEqual([readdirSync(folder), statSync(path).mode & 0o777], [["settings.json"], 0o600]);
  });
});

test("a status line of the owner's stays as it was, behind this one, even where this one is gone", { skip }, async () => {
  for (const command of ["cat | wc -c", 'x=$(cat); echo "${#x} it\'s mine"; exit 3 # a comment', "# off: bash ~/mine.sh", "cat <<X\nmine\nX", "echo mine \\", "echo oops >&2; false"]) {
    await withClaudeSettings(JSON.stringify({ statusLine: { type: "command", command, padding: 2 } }), ({ home, text, drawn, has, put }) => {
      const alone = drawn(command), dots = cloneWithQuoteAndSpaceInItsPath(home);
      assert.deepEqual([has(), put(["usage"], dots)], ["yours none", 0]);
      assert.equal(JSON.parse(text()).statusLine.padding, 2);
      assert.deepEqual(drawn(), alone);
      assert.equal(readFileSync(join(home, ".cache/herdr-usage/seen/s1"), "utf8"), "5\n");
      rmSync(join(dots, "herdr-app/mods/usage"));
      assert.deepEqual(drawn(), alone);
    });
  }
});

test("Claude Code gets the hook at the start of a session and at each prompt, beside the hooks that are there", { skip }, async () => {
  const mine = (command) => ({ matcher: "startup", hooks: [{ type: "command", command }, { type: "prompt", prompt: "x" }] });
  const readOverByClaude = [mine(null), { matcher: "clear" }];
  const settings = { hooks: { SessionStart: [mine("echo 1"), ...readOverByClaude], Stop: [mine("echo 3")], UserPromptSubmit: null }, statusLine: { type: "command", command: "echo mine" } };
  await withClaudeSettings(JSON.stringify(settings), ({ home, path, text, runAsClaudeDoes, has, put }) => {
    const dots = cloneWithQuoteAndSpaceInItsPath(home), hook = join(dots, "herdr-app/resume/claude.py");
    assert.deepEqual([has(), put(["resume"], dots)], ["yours none", 0]);
    const { hooks, statusLine } = JSON.parse(text());
    assert.deepEqual([statusLine, hooks.Stop, hooks.SessionStart.slice(0, 3)], [settings.statusLine, settings.hooks.Stop, settings.hooks.SessionStart]);
    const [start, prompt] = [hooks.SessionStart.slice(3), hooks.UserPromptSubmit];
    assert.deepEqual(start, prompt);
    const [{ hooks: [{ command, ...more }], ...matcher }, ...others] = start;
    const noPromptWaitsForIt = { type: "command", async: true };
    assert.deepEqual([others, matcher, more], [[], {}, noPromptWaitsForIt]);
    writeFileSync(hook, "import os, sys\nprint(os.getppid(), sys.stdin.read())\n");
    const claudeIsTheProcessAboveIt = { status: 0, stdout: `${process.pid} {}\n`, stderr: "" };
    assert.deepEqual(runAsClaudeDoes(command), claudeIsTheProcessAboveIt);
    rmSync(hook);
    const nothingIsSaidWhereItIsGone = { status: 0, stdout: "", stderr: "" };
    assert.deepEqual(runAsClaudeDoes(command), nothingIsSaidWhereItIsGone);
    const oneOfTheTwoTakenOutByHand = { hooks: { ...hooks, SessionStart: hooks.SessionStart.slice(0, 3) } };
    writeFileSync(path, JSON.stringify(oneOfTheTwoTakenOutByHand));
    assert.equal(put(["resume"], dots), 0);
    assert.deepEqual(JSON.parse(text()).hooks, hooks);
  });
  await withClaudeSettings(JSON.stringify(settings), ({ has, put }) => assert.deepEqual([put(["resume"]), has()], [0, "yours ours"]));
});

test("the step run by several windows at once, or again, leaves the settings as the first one made them", { skip }, async () => {
  const settings = JSON.stringify({ statusLine: { type: "command", command: "echo mine" } });
  await withClaudeSettings(settings, async ({ folder, path, text, drawn, has, put, putAtOnce }) => {
    assert.deepEqual(await putAtOnce(6, ["usage", "resume"]), [0, 0, 0, 0, 0, 0]);
    assert.deepEqual(readdirSync(folder).sort(), ["settings.json", "settings.json.before-ranch"]);
    assert.equal(readFileSync(`${path}.before-ranch`, "utf8"), settings);
    const once = text(), { hooks } = JSON.parse(once);
    assert.deepEqual([hooks.SessionStart.length, hooks.UserPromptSubmit.length, drawn().stdout], [1, 1, "mine\n"]);
    assert.deepEqual([has(), put(["usage", "resume"]), text()], ["ours ours", 0, once]);
  });
});

test("settings that it cannot read stay as they are, and so do those with all hooks off, and those of Claude Code on Windows", { skip }, async () => {
  for (const settings of ['{"a": 1,}', "[]", "7", '{"statusLine": "x"}', '{"statusLine": {"command": 7}}', '{"hooks": [1]}', '{"hooks": {"SessionStart": {}, "UserPromptSubmit": 7}}', '{"hooks": {"SessionStart": ["x"]}}', "", `{"a": ${"[".repeat(1e5)}`, '{"a": 1e999}', '{"disableAllHooks": true}']) {
    await withClaudeSettings(settings, ({ folder, text, has, put }) => {
      if (!settings.includes("e999")) assert.equal(has(), settings.includes("disable") ? "off off" : "unreadable unreadable", settings);
      for (const name of ["usage", "resume"]) assert.deepEqual([put([name]), text(), readdirSync(folder)], [1, settings, ["settings.json"]]);
    });
  }
  await withClaudeSettings(null, ({ path, has, put, saidWhenPut }) => {
    for (const drive of ["c", "d"]) assert.equal(has(`/mnt/${drive}/Users/Someone/.claude/settings.json`), "windows windows");
    symlinkSync("/mnt/c/Users/Someone/.claude/settings.json", path);
    assert.deepEqual([has(), put(["usage"]), put(["resume"]), readlinkSync(path)], ["windows windows", 1, 1, "/mnt/c/Users/Someone/.claude/settings.json"]);
    const refusedBeforeAnyWrite = "Stopped. Paste the line again to go on from here.\n";
    assert.deepEqual([saidWhenPut(["usage"]), saidWhenPut(["resume"])], [refusedBeforeAnyWrite, refusedBeforeAnyWrite]);
  });
});

test("the step follows a link to the settings and leaves it one, and who can read them stays as it was", { skip }, async () => {
  await withClaudeSettings(null, ({ home, path, has, put }) => {
    writeFileSync(join(home, "shared.json"), "{}", { mode: 0o640 });
    symlinkSync("../shared.json", path);
    assert.deepEqual([put(["usage", "resume"]), has(), readlinkSync(path), statSync(path).mode & 0o777], [0, "ours ours", "../shared.json", 0o640]);
    assert.equal(readFileSync(join(home, "shared.json.before-ranch"), "utf8"), "{}");
  });
});

const SHORT_ENOUGH_FOR_A_SOCKET = "/tmp";

const withCoreConfig = (config, body) => inScratchHome((home) => {
  const folder = join(home, ".config/herdr-core"), file = join(folder, "config.toml"), state = join(home, ".local/state/herdr-core/default"), calls = join(home, "calls");
  if (config !== null) {
    mkdirSync(folder, { recursive: true });
    writeFileSync(file, config, { mode: 0o600 });
  }
  mkdirSync(join(home, ".local/bin"), { recursive: true });
  writeFileSync(join(home, ".local/bin/herdr-core"), '#!/bin/sh\necho "$*" >> "$HOME/calls"\necho no; echo no >&2; exit 1\n', { mode: 0o755 });
  const step = ({ runs_in = "Ubuntu", move = "" } = {}) => run(bashWithTheScript('move_socket_out_of_run_user; printf %s "$missing"', { runs_in, move }), { HOME: home, PATH: PROGRAMS_OF_THE_SYSTEM_ALONE });
  return body({
    home, folder, file, state,
    line: `socket = "${state}/default.sock"\n`,
    text: () => readFileSync(file, "utf8"),
    askedOfTheCoreSinceTheLastLook: () => {
      const text = existsSync(calls) ? readFileSync(calls, "utf8") : "";
      rmSync(calls, { force: true });
      return text;
    },
    put: (choice) => {
      const { status, stdout, stderr } = step(choice);
      assert.deepEqual([status, stdout, stderr], [0, "", ""]);
    },
    refused: () => {
      const { status, stdout, stderr } = step();
      assert.deepEqual([status, stdout], [0, `what Herdr needs in ${file}`]);
      assert.match(stderr, /^\S+config\.toml: .*\n$/);
    },
  });
}, SHORT_ENOUGH_FOR_A_SOCKET);

test("the core's socket goes beside its state, before what else is set, and one that the owner set stays", { skip }, async () => {
  await withCoreConfig(null, ({ line, text, put }) => { put(); assert.equal(text(), line); put(); assert.equal(text(), line); });
  await withCoreConfig(null, ({ line, text, put }) => { put({ runs_in: "", move: "yes" }); assert.equal(text(), line); });
  const mine = '# socket = "/not/this"\r\nwait_timeout = 60\r\nsockets = "x"\r\n\r\n [templates]\r\nsocket = "/nor/this"';
  await withCoreConfig(mine, ({ home, folder, file, line, text, put }) => {
    const writtenInPlace = statSync(file).ino;
    put();
    assert.deepEqual([text(), statSync(file).mode & 0o777, readdirSync(folder)], [line + mine, 0o600, ["config.toml"]]);
    assert.notEqual(statSync(file).ino, writtenInPlace);
    writeFileSync(join(home, "mine.toml"), mine);
    rmSync(file);
    symlinkSync(join(home, "mine.toml"), file);
    put();
    assert.deepEqual([readFileSync(join(home, "mine.toml"), "utf8"), readlinkSync(file)], [line + mine, join(home, "mine.toml")]);
  });
  const byteOrderMark = "\ufeff";
  await withCoreConfig(`${byteOrderMark}wait_timeout = 60\n`, ({ line, text, put }) => { put(); assert.equal(text(), `${line}wait_timeout = 60\n`); });
  for (const set of ['shell = ["bash", "-l"]\nsocket = "/mine.sock"\n', '  socket="/mine.sock"\n', '"socket" = "/mine.sock"\n', "wait_timeout = 60\n'socket'='/mine.sock'\n", `${byteOrderMark}socket = "/mine.sock"\n`]) await withCoreConfig(set, ({ text, put }) => { put(); assert.equal(text(), set); });
});

test("nothing is set where Herdr's terminals run on Windows", { skip }, async () => {
  await withCoreConfig(null, ({ file, put }) => { put({ runs_in: "" }); assert.equal(existsSync(file), false); });
});

test("settings of the core that cannot be changed stay as they are, are told of, and hold up nothing", { skip }, async () => {
  const mine = "wait_timeout = 60\n";
  await withCoreConfig(mine, ({ file, text, refused }) => { chmodSync(file, 0o444); refused(); assert.equal(text(), mine); });
  await withCoreConfig(mine, ({ folder, text, refused }) => { chmodSync(folder, 0o555); try { refused(); } finally { chmodSync(folder, 0o755); } assert.equal(text(), mine); });
  await withCoreConfig(Buffer.from([0xff, 0x0a]), ({ file, refused }) => { refused(); assert.deepEqual([...readFileSync(file)], [0xff, 0x0a]); });
  await withCoreConfig(null, ({ home, folder, file, refused }) => {
    mkdirSync(folder, { recursive: true });
    symlinkSync(join(home, "gone/config.toml"), file);
    refused();
    assert.equal(readlinkSync(file), join(home, "gone/config.toml"));
  });
});

const listen = (path) => new Promise((resolve, reject) => { const server = createServer().on("error", reject).listen(path, () => resolve(server)).unref(); });

test("a core that is running is reached at the new place too, with its terminals, and one that is there already stays", { skip }, async () => {
  await withCoreConfig(null, async ({ home, state, line, text, put, askedOfTheCoreSinceTheLastLook: asked }) => {
    const at = join(home, "run"), names = ["default.sock", "default.holder.0a1b2c3d.sock"];
    for (const folder of [at, state]) mkdirSync(folder, { recursive: true });
    const ofAnotherProgram = "other.sock";
    const open = await Promise.all([...names, ofAnotherProgram].map((name) => listen(join(at, name))));
    const leftByAnOlderCore = join(state, names[0]), placeThatIsGone = join(home, "gone/default.sock");
    writeFileSync(leftByAnOlderCore, "");
    writeFileSync(join(state, "core.lock"), placeThatIsGone);
    put();
    assert.deepEqual([text(), readdirSync(state), asked()], [line, ["core.lock", names[0]], ""]);
    const startedAfterTheLineWasWritten = join(at, "default.sock");
    writeFileSync(join(state, "core.lock"), startedAfterTheLineWasWritten);
    for (const _ of [1, 2]) {
      put();
      assert.deepEqual([text(), readdirSync(state).sort(), asked()], [line, ["core.lock", ...names].sort(), ""]);
      assert.deepEqual(names.map((name) => readlinkSync(join(state, name))), names.map((name) => join(at, name)));
    }
    for (const server of open) server.close();
    for (const name of names) rmSync(join(state, name));
    writeFileSync(join(state, "core.lock"), join(state, "default.sock"));
    const coreAtTheNewPlace = await listen(join(state, "default.sock"));
    const settingTakenOutByHand = join(home, ".config");
    rmSync(settingTakenOutByHand, { recursive: true });
    put();
    assert.deepEqual([text(), lstatSync(join(state, "default.sock")).isSocket(), asked()], [line, true, ""]);
    coreAtTheNewPlace.close();
  });
});

test("a core without a terminal yet is started anew, at the new place, which can fail, and one at a place of the owner's is not", { skip }, async () => {
  for (const [config, calls] of [[null, "server restart\n"], ['socket = "/mine.sock"\n', ""]]) {
    await withCoreConfig(config, async ({ home, state, put, askedOfTheCoreSinceTheLastLook: asked }) => {
      for (const folder of [join(home, "run"), state]) mkdirSync(folder, { recursive: true });
      const core = await listen(join(home, "run/default.sock"));
      writeFileSync(join(state, "core.lock"), join(home, "run/default.sock"));
      put();
      assert.deepEqual([asked(), readdirSync(state).length], [calls, calls ? 2 : 1]);
      core.close();
    });
  }
});

const ANSWERS_A_LETTER_EACH_THEN_ENTER_ALONE = `
import json, os, pty, sys
answers, *command = sys.argv[1:]
pid, terminal = pty.fork()
if pid == 0:
    os.execvp(command[0], command)
seen, asked = b"", 0
while True:
    try:
        more = os.read(terminal, 9999)
    except OSError:
        break
    if not more:
        break
    seen += more
    while seen.count(b"[Y/n] ") > asked:
        os.write(terminal, answers[asked:asked + 1].encode() + b"\\n")
        asked += 1
print(json.dumps([os.waitpid(pid, 0)[1], asked, seen.decode().replace("\\r", "")]))
`;

const ASKS_NODE_WHETHER_IT_IS_OLDER_THAN_22 = "-e process.exit(+(parseInt(process.versions.node) < 22))";
const STEPS_STOOD_IN_FOR = ["check_pc", "has", "nvim_is", "look_for_programs", "install_programs", "get_repo", "install_lazyvim", "put_ranch", "choose_ranch"];
const STEPS_OF_MAIN_THAT_RUN_AS_THEY_ARE = ["ask_all", "move_socket_out_of_run_user", "put_claude", "sync", "say_end"];
const PC_THAT_LACKS_THE_SETTINGS_ALONE = `
for step in ${STEPS_STOOD_IN_FOR.join(" ")}; do declare -F "$step" > /dev/null || { echo "the script has no $step any more, so nothing stands in for it"; exit 9; }; done
for step in $(declare -f main | sed '1,2d;$d;s/;$//'); do case " ${[...STEPS_STOOD_IN_FOR, ...STEPS_OF_MAIN_THAT_RUN_AS_THEY_ARE].join(" ")} " in *" $step "*) ;; *) echo "main has a step $step now, which would run as it is here"; exit 9 ;; esac; done
check_pc() { herdr=$HOME/herdr runs_in=Ubuntu distro=Ubuntu; mkdir -p "$dots" "$herdr"/{mods,themes,layouts}; touch "$herdr/keys.json.before-ranch"; }
has() { [ "$1" != claude ] || [ -n "$claude_is_here" ]; }
nvim_is() { :; }
look_for_programs() { need=(""); }
node() { [ "$*" = "${ASKS_NODE_WHETHER_IT_IS_OLDER_THAN_22}" ]; }
install_programs() { :; }
get_repo() { :; }
install_lazyvim() { :; }
put_ranch() { :; }
choose_ranch() { end="Done."; }
sync() { echo disk written; }
main`;

const coreConfig = (home) => readFileSync(join(home, ".config/herdr-core/config.toml"), "utf8");

test("what Herdr needs at the next start of Windows is there even where the download fails", { skip }, async () => {
  const PC_WITHOUT_A_NETWORK = PC_THAT_LACKS_THE_SETTINGS_ALONE.replace("get_repo() { :; }", "get_repo() { exit 1; }");
  await inScratchHome((home) => {
    const { stdout } = run(["python3", "-I", "-c", ANSWERS_A_LETTER_EACH_THEN_ENTER_ALONE, "", ...bashWithTheScript(PC_WITHOUT_A_NETWORK, { claude_is_here: "" })], { HOME: home });
    const [status, , text] = JSON.parse(stdout);
    assert.notEqual(status, 0, text);
    assert.match(coreConfig(home), /^socket = /);
  });
});

test("the whole run asks for the status line and for the hook, does what was answered, and says what comes of it", { skip }, async () => {
  const says = {
    usage: "Usage shows under the agents list of Herdr after the next answer of Claude Code.",
    resume: "Claude Code's sessions are there again after a restart.",
    absent: "Usage, under the agents list of Herdr, needs Claude Code in Ubuntu.",
    unreadable: "this is no JSON that can be read",
    off: "Claude Code runs no hook and no status line here",
    windows: "this is a file on Windows",
    failed: "Not installed: what Herdr needs in",
  };
  const theUsualPCHasNoAccountVariable = { CLAUDE_CONFIG_DIR: undefined };
  const anEmptyAccountVariableCountsAsNone = { CLAUDE_CONFIG_DIR: "" };
  const whole = (home, answers, claude_is_here = "yes", accountVariable = theUsualPCHasNoAccountVariable) => {
    const { stdout, stderr } = run(["python3", "-I", "-c", ANSWERS_A_LETTER_EACH_THEN_ENTER_ALONE, answers, ...bashWithTheScript(PC_THAT_LACKS_THE_SETTINGS_ALONE, { claude_is_here })], { HOME: home, ...accountVariable });
    assert.equal(stderr, "");
    const [status, asked, text] = JSON.parse(stdout);
    assert.deepEqual([status, text.trimEnd().split("\n").at(-1)], [0, "Done."], text);
    assert.match(text, /^disk written$/m);
    const [saidBeforeTheDiskWasWritten] = text.split("disk written");
    assert.ok(Object.values(says).every((words) => !saidBeforeTheDiskWasWritten.includes(words)), text);
    assert.match(coreConfig(home), /^socket = /, "the socket is set without a question");
    const path = join(home, ".claude/settings.json"), settings = existsSync(path) ? readFileSync(path, "utf8") : "";
    return [asked, Object.keys(says).filter((name) => text.includes(says[name])), ["statusline.py", "resume/claude.py"].map((name) => settings.split(name).length - 1)];
  };
  for (const [answers, told, put] of [["", ["usage", "resume"], [1, 4]], ["yn", ["usage"], [1, 0]], ["ny", ["resume"], [0, 4]], ["nN", [], [0, 0]]]) {
    await inScratchHome((home) => {
      assert.deepEqual(whole(home, answers), [2, told, put], answers);
      const leftForTheNextRun = ["usage", "resume"].filter((name) => !told.includes(name));
      assert.deepEqual(whole(home, "", "yes", anEmptyAccountVariableCountsAsNone), [leftForTheNextRun.length, leftForTheNextRun, [1, 4]]);
    });
  }
  await inScratchHome((home) => assert.deepEqual(whole(home, "", ""), [0, ["absent"], [0, 0]]));
  for (const [settings, told] of [["{", "unreadable"], ['{"disableAllHooks": true}', "off"], ["/mnt/c/Users/Someone/settings.json", "windows"]]) {
    await inScratchHome((home) => {
      mkdirSync(join(home, ".claude"));
      const path = join(home, ".claude/settings.json");
      if (told === "windows") symlinkSync(settings, path);
      else writeFileSync(path, settings);
      assert.deepEqual(whole(home, "", ""), [0, [told], [0, 0]]);
    });
  }
  await inScratchHome((home) => {
    mkdirSync(join(home, ".claude"), { mode: 0o555 });
    assert.deepEqual(whole(home, ""), [2, ["failed"], [0, 0]]);
    chmodSync(join(home, ".claude"), 0o755);
  });
});
