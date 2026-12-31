import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const allThatTheTestsNeed = /^(TMPDIR|LANG|LC_.*|NODE_TEST_CONTEXT)$/;
const A_PROXY_THAT_NOTHING_LISTENS_AT = "http://127.0.0.1:9";
export const PROGRAMS_OF_THE_SYSTEM_ALONE = "/usr/bin:/bin";
const homeOfNobody = mkdtempSync(join(tmpdir(), "herdr-nobody-"));
assert.deepEqual(readdirSync(homeOfNobody), [], "the home of nobody is made here and holds nothing yet");
process.once("exit", () => rmSync(homeOfNobody, { recursive: true, force: true }));
writeFileSync(join(homeOfNobody, "herdr-core"), "#!/bin/sh\nexit 1\n", { mode: 0o755 });

function keepAwayFromWhatIsTheOwners(env) {
  for (const name of Object.keys(env)) if (!allThatTheTestsNeed.test(name)) delete env[name];
  env.HOME = homeOfNobody;
  env.PATH = `${homeOfNobody}:${PROGRAMS_OF_THE_SYSTEM_ALONE}`;
  for (const name of ["http_proxy", "https_proxy", "all_proxy"]) env[name] = A_PROXY_THAT_NOTHING_LISTENS_AT;
}

export function seeThatNothingOfTheOwnersIsHandedOn() {
  const whatTheTestsNeed = { TMPDIR: "/owners/tmp", LANG: "en_US.UTF-8", LC_ALL: "C", NODE_TEST_CONTEXT: "child-v8" };
  const ofTheOwner = { HOME: "/owners", PATH: "/owners/bin:/usr/bin:/bin", https_proxy: "http://proxy.of.the.owner:3128", XDG_STATE_HOME: "/owners/state", HC_TERMINAL_ID: "t1", OSC7577_TOKEN: "a-token", CLAUDE_CONFIG_DIR: "/owners/.claude-2", NODE_OPTIONS: "--require /owners/x.js", OWNERS_TMPDIR: "/owners/tmp", LANGUAGE: "en", A_NAME_OF_LATER: "x" };
  const ofNobody = { HOME: homeOfNobody, PATH: `${homeOfNobody}:/usr/bin:/bin`, http_proxy: "http://127.0.0.1:9", https_proxy: "http://127.0.0.1:9", all_proxy: "http://127.0.0.1:9" };
  const handedOn = { ...whatTheTestsNeed, ...ofTheOwner };
  keepAwayFromWhatIsTheOwners(handedOn);
  assert.deepEqual(handedOn, { ...whatTheTestsNeed, ...ofNobody });
  const ofThisProcessBeyondWhatTheTestsNeed = Object.fromEntries(Object.entries(process.env).filter(([name]) => !allThatTheTestsNeed.test(name)));
  assert.deepEqual(ofThisProcessBeyondWhatTheTestsNeed, ofNobody);
  const { status, stdout } = spawnSync("/bin/sh", ["-c", "herdr-core server restart"], { env: handedOn, encoding: "utf8" });
  assert.deepEqual([status, stdout], [1, ""]);
}

keepAwayFromWhatIsTheOwners(process.env);
seeThatNothingOfTheOwnersIsHandedOn();
