// The start of a tab's Neovim, done for real: the shell's text of model.js, with a Neovim that draws nothing, in a home of
// its own. That the config then makes the call it is started with is nvim/tests/herdr.test.lua's.

import { after, test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawn, spawnSync } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, rmSync, statSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { checkArgv, goExpr, nvimArgv, openExpr, viewOf } from "./model.js";

// The program itself: the nvim that is found by its name may be a stand-in of a version manager's, which reads its own
// folders in the person's home.
const NVIM = execFileSync("nvim", ["--clean", "--headless", "+lua io.write(vim.v.progpath)", "+qall"], { encoding: "utf8" });
const TOOLS = ["mkdir", "chmod", "rm", "true"].map((name) => [name, execFileSync("which", [name], { encoding: "utf8" }).trim()]);
const running = new Set();
const made = [];
after(() => {
  for (const child of running) child.kill("SIGKILL");
  for (const home of made) rmSync(home, { recursive: true, force: true });
});

/** A home with nothing in it but the programs a start runs: its nvim is the real one with no screen to draw on. */
const setup = ({ hasNvim = true } = {}) => {
  const home = mkdtempSync(join(tmpdir(), "rs-"));
  made.push(home);
  mkdirSync(join(home, "bin"));
  for (const [name, at] of TOOLS) symlinkSync(at, join(home, "bin", name));
  if (hasNvim) writeFileSync(join(home, "bin/nvim"), `#!/bin/sh\nexec '${NVIM}' --headless "$@"\n`, { mode: 0o755 });
  const env = { PATH: `${home}/bin`, HOME: home, TMPDIR: tmpdir(), XDG_CONFIG_HOME: `${home}/c`, XDG_DATA_HOME: `${home}/d`, XDG_STATE_HOME: `${home}/s`, XDG_CACHE_HOME: `${home}/k`, XDG_RUNTIME_DIR: home, LC_ALL: "C" };
  const socket = join(home, "nv/tb1.sock");
  const ask = (expr) => { const { status, stdout } = spawnSync(NVIM, ["--clean", "--server", socket, "--remote-expr", expr], { env, encoding: "utf8" }); return status === 0 ? stdout : null; };
  const run = ([command, ...args]) => { const { status, stdout, stderr } = spawnSync(command, args, { env, encoding: "utf8", timeout: 20000 }); return { status, stdout, stderr }; };
  /** Starts a Neovim for a call, and gives its process once it answers. */
  const start = async (expr) => {
    const [command, ...args] = nvimArgv(socket, expr);
    const child = spawn(command, args, { env, stdio: "ignore" });
    running.add(child);
    child.ended = new Promise((done) => child.on("exit", (code) => { running.delete(child); done(code); }));
    for (let i = 0; i < 200 && ask("getpid()") !== String(child.pid); i++) await new Promise((done) => setTimeout(done, 25));
    assert.equal(ask("getpid()"), String(child.pid), "the Neovim that answers is the program that was started");
    return child;
  };
  const kill = async (child) => { child.kill("SIGKILL"); await child.ended; };
  return { home, socket, folder: dirname(socket), ask, run, start, kill };
};

const CALL = goExpr("files", "/repo");
const REFUSED = { status: 3, stdout: "", stderr: "" };

test("Neovim takes the shell's place, listens on the socket, and holds the call letter for letter", async () => {
  const s = setup();
  for (const expr of [openExpr(`/tmp/it's | "a" % # $HOME \\ <CR> é 😀.txt`, 3, null, "/tmp/it's"), CALL]) {
    const child = await s.start(expr);
    assert.equal(s.ask("g:herdr_start"), expr);
    await s.kill(child);
  }
});

test("the folder of sockets is its owner's alone, one that was open to others too", async () => {
  const s = setup();
  mkdirSync(s.folder);
  chmodSync(s.folder, 0o755);
  await s.start(CALL);
  assert.equal(statSync(s.folder).mode & 0o777, 0o700);
});

test("what a killed Neovim leaves where the socket is to be is removed, and so is a plain file", async () => {
  const s = setup();
  await s.kill(await s.start(CALL));
  assert.ok(existsSync(s.socket), "a killed Neovim leaves its socket");
  await s.kill(await s.start(CALL));
  rmSync(s.socket);
  writeFileSync(s.socket, "");
  await s.start(CALL);
});

test("a socket a Neovim listens on stays, one that is stopped too, and nothing starts beside it", async () => {
  const s = setup();
  const child = await s.start(CALL);
  assert.deepEqual(s.run(nvimArgv(s.socket, CALL)), REFUSED);
  child.kill("SIGSTOP");
  const stopped = s.run(nvimArgv(s.socket, CALL));
  child.kill("SIGCONT");
  assert.deepEqual(stopped, REFUSED);
  assert.equal(s.ask("getpid()"), String(child.pid));
});

test("so it does where the look at the socket itself ends badly, as nothing is known of it then", async () => {
  const s = setup();
  const child = await s.start(CALL);
  writeFileSync(join(s.home, "bin/nvim"), "#!/bin/sh\nexit 1\n", { mode: 0o755 });
  assert.deepEqual(s.run(nvimArgv(s.socket, CALL)), REFUSED);
  assert.equal(s.ask("getpid()"), String(child.pid));
});

test("the check says how a start would end, and starts none", async () => {
  const s = setup();
  const { status, stdout, stderr } = s.run(checkArgv(s.socket));
  assert.deepEqual([status, stderr], [0, ""]);
  // The title of the pane until Neovim gives it one, which names no view.
  assert.equal(stdout, "\u001b]2;Neovim\u0007");
  assert.equal(viewOf("Neovim"), null);
  assert.equal(existsSync(s.socket), false);
  await s.start(CALL);
  assert.deepEqual(s.run(checkArgv(s.socket)), REFUSED);
});

test("with no nvim a start ends with 127, and makes nothing", () => {
  const s = setup({ hasNvim: false });
  assert.equal(s.run(nvimArgv(s.socket, CALL)).status, 127);
  assert.equal(existsSync(s.folder), false);
});

test("a folder that cannot be made ends a start with the words of what failed", () => {
  const s = setup();
  writeFileSync(s.folder, "");
  const { status, stderr } = s.run(checkArgv(s.socket));
  assert.equal(status, 1);
  assert.match(stderr, /^mkdir: ./);
});
