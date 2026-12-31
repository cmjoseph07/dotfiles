// The two status lines that write the sidebar's feeds, for the tests that hold both to the same rules: statusline.py, and
// that of the owner's Mac, which this repo does not hold, so a machine without it says so.
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const THE_MACS = join(homedir(), ".claude/statusline.sh");
const isMissing = (program) => spawnSync(program, ["--version"]).status !== 0 && `${program} is not installed`;

const writer = (name, [command, ...args], skip) => ({ name, skip, run: (input, env, more = []) => spawnSync(command, [...args, ...more], { input, env: { ...process.env, CLAUDE_CONFIG_DIR: "", ...env } }) });

export const OURS = writer("statusline.py", ["python3", "-I", fileURLToPath(new URL("./statusline.py", import.meta.url))], isMissing("python3"));
export default [OURS, writer("statusline.sh", ["bash", THE_MACS], !existsSync(THE_MACS) ? "~/.claude/statusline.sh is not on this machine" : isMissing("jq"))];
