-- The harness the tests of the config share. It is no test and is not run by itself: a test file loads it with
--   dofile(<the folder the test file is in> .. "/scratch.lua")(<the name of its scratch folders>)
-- and never with require, as the Neovim that runs a test has no config and looks for a module in its working folder.
-- For each case it makes a scratch folder under /tmp with a repo in it, starts the config's Neovim there with no
-- screen and a socket, or in a terminal, and asks it through that socket. It fires User VeryLazy once itself in a
-- Neovim with no screen, which never does, so lua/config/autocmds.lua is loaded.
-- That Neovim reads the plugins of whoever runs the test, and keeps its state and its cache in the scratch folder.
-- It asks no remote about those plugins: its state says that lazy.nvim has just looked for their updates, and its
-- cache that mason has just looked at its registry. A case whose Neovim starts curl or wget fails.
-- Each case prints its name, and the run ends with 1 when one fails. The Neovim and the folder go after each case.

-- The git config that lies beside nvim/, found from this file: the tracked one, and in a scratch copy the copy's.
local here = vim.fs.dirname(vim.fn.fnamemodify(debug.getinfo(1, "S").source:sub(2), ":p"))
local git_config = vim.fs.dirname(vim.fs.dirname(here)) .. "/git/config"

---@param name string what the scratch folders of this test file are called, before the six letters mktemp gives
return function(name)
  local M = { git_config = git_config }

  local failed = 0
  -- every scratch folder and every Neovim of the run, for the last check
  local roots, jobs = {}, {}
  M.jobs = jobs

  function M.same(got, want)
    if not vim.deep_equal(got, want) then
      error(("got %s, want %s"):format(vim.inspect(got), vim.inspect(want)), 2)
    end
  end

  ---Asks again every 20 ms until fn gives something, and fails after five seconds, or after as many as it is told.
  function M.till(what, fn, seconds)
    local deadline = vim.uv.hrtime() + (seconds or 5) * 1e9
    repeat
      local got = fn()
      if got then
        return got
      end
      vim.wait(20)
    until vim.uv.hrtime() > deadline
    error("never came: " .. what, 2)
  end

  local function run(cwd, cmd)
    local done = vim.system(cmd, { cwd = cwd, text = true }):wait()
    if done.code ~= 0 then
      error(table.concat(cmd, " ") .. ": " .. done.stderr, 2)
    end
    return done.stdout
  end

  function M.write(path, text)
    vim.fn.mkdir(vim.fs.dirname(path), "p")
    local file = assert(io.open(path, "w"))
    file:write(text)
    file:close()
  end

  function M.git(cwd, ...)
    return run(cwd, {
      "git",
      "-c",
      "user.name=test",
      "-c",
      "user.email=test@example.invalid",
      "-c",
      "commit.gpgsign=false",
      "-c",
      "core.hooksPath=/dev/null",
      ...,
    })
  end

  ---A scratch folder with a repo of one commit in it, and a folder beside the repo that is no repo.
  local function scratch()
    local root = vim.uv.fs_realpath(assert(vim.uv.fs_mkdtemp("/tmp/" .. name .. ".XXXXXX")))
    local s = { root = root, repo = root .. "/repo", other = root .. "/other", sock = root .. "/nvim.sock" }
    table.insert(roots, root)
    M.write(s.repo .. "/one.txt", "one\n")
    M.write(s.repo .. "/two.txt", "two\n")
    M.write(s.repo .. "/sub/deep.txt", "alpha\nbeta\ngamma delta\n")
    M.write(s.other .. "/else.txt", "else\n")
    M.git(s.repo, "init", "-q")
    M.git(s.repo, "add", ".")
    M.git(s.repo, "commit", "-q", "-m", "base")
    return s
  end

  ---What starts a Neovim of a case with one plugin missing and no network, as a machine has it that has just pulled
  ---a lock with one line more: a data folder with every other plugin, a proxy nothing answers at, and a config folder
  ---with a lock of its own, as lazy.nvim writes the lock anew at such a start, without the line of what is missing.
  ---lazy.nvim takes no link for a plugin, so each is a folder with links in it. With `late` git takes a second to
  ---fail, as over a network it does: LazyVim holds what is said for half a second, and after that it is said at once.
  ---At a question Neovim answers no ask, so this one goes past it by itself, and _G.asked counts how often.
  ---_G.schemes has the color schemes it was drawn in, one after the other.
  local function without(s, plugin, late)
    local function links(from, to, but)
      vim.fn.mkdir(to, "p")
      for name in vim.fs.dir(from) do
        if not but[name] then
          assert(vim.uv.fs_symlink(from .. "/" .. name, to .. "/" .. name))
        end
      end
    end
    local data, config = vim.fn.stdpath("data"), vim.fn.stdpath("config")
    links(data, s.root .. "/data/nvim", { lazy = true })
    for name in vim.fs.dir(data .. "/lazy") do
      if name ~= plugin then
        links(data .. "/lazy/" .. name, s.root .. "/data/nvim/lazy/" .. name, {})
      end
    end
    local written = { ["lazy-lock.json"] = true, ["lazyvim.json"] = true }
    links(config, s.root .. "/config/nvim", written)
    for name in pairs(written) do
      assert(vim.uv.fs_copyfile(config .. "/" .. name, s.root .. "/config/nvim/" .. name))
    end
    M.write(
      s.root .. "/told/nvim/sysinit.vim",
      [[
lua << LUA
vim.uv.new_timer():start(0, 20, function()
  if vim.api.nvim_get_mode().mode:sub(1, 1) == "r" then
    _G.asked = (_G.asked or 0) + 1
    vim.api.nvim_input("<CR>")
  end
end)
_G.schemes = {}
vim.api.nvim_create_autocmd("ColorScheme", {
  callback = function(event)
    table.insert(_G.schemes, event.match)
  end,
})
LUA
]]
    )
    local env = {
      XDG_DATA_HOME = s.root .. "/data",
      XDG_CONFIG_HOME = s.root .. "/config",
      XDG_CONFIG_DIRS = s.root .. "/told",
    }
    for _, name in ipairs({ "http_proxy", "https_proxy", "all_proxy" }) do
      env[name], env[name:upper()] = "http://127.0.0.1:9", "http://127.0.0.1:9"
    end
    if late then
      local git = s.root .. "/late/git"
      M.write(git, ('#!/bin/sh\ncase "$*" in *clone*) sleep 1 ;; esac\nexec "%s" "$@"\n'):format(vim.fn.exepath("git")))
      vim.uv.fs_chmod(git, 493)
      env.PATH = s.root .. "/late:" .. vim.env.PATH
    end
    return env
  end

  ---The config's Neovim, started in cwd with no screen, and how to ask it. It is listed in `started` before anything
  ---is asked of it, so one that fails as it starts is ended with its case too.
  ---With `columns` it is started in a terminal that wide instead, and what it writes to that terminal is kept.
  ---With `file` it is started on that file, as `nvim <file>` starts it.
  ---With `env` it is started with those variables besides its own.
  ---With `call` it is started with that call for the herdr module, as Herdr starts the one of a tab.
  local function start(s, cwd, started, columns, file, env, call)
    local own = {
      XDG_STATE_HOME = s.root .. "/state",
      XDG_CACHE_HOME = s.root .. "/cache",
      -- The config says so where git's own config lacks a key it sets, and a config folder of a case's own, as one of
      -- a scratch copy, has no git/config beside it. So each Neovim is handed the one beside this config.
      GIT_CONFIG_GLOBAL = git_config,
    }
    -- In a Neovim with a screen, lazy.nvim fetches every plugin from its remote when its state names no look for
    -- updates in the last hour, and a state that is new with each case names none.
    M.write(own.XDG_STATE_HOME .. "/nvim/lazy/state.json", vim.json.encode({ checker = { last_check = os.time() } }))
    -- Once a file is open, mason fetches its registry when its cache notes no look at that registry in the last day,
    -- and a cache that is new with each case notes none. This one notes the registry of whoever runs the test, by
    -- the first line of that cache's own note, as looked at just now. With no such note the case fails: mason would
    -- fetch.
    local note = vim.fn.stdpath("cache") .. "/mason-registry-update"
    local registry = (vim.F.npcall(vim.fn.readfile, note, "", 1) or {})[1]
    if not registry then
      error("mason has noted no look at its registry in " .. note .. ": are the plugins installed?", 0)
    end
    M.write(own.XDG_CACHE_HOME .. "/nvim/mason-registry-update", registry .. "\n" .. os.time())
    env = vim.tbl_extend("force", own, env or {})
    -- A test asks nothing of the network, so the two programs a plugin fetches by are stand-ins, first on PATH: each
    -- writes down how it was started and fetches nothing, and the case fails by that.
    for _, program in ipairs({ "curl", "wget" }) do
      local stand_in = ("%s/no_fetch/%s"):format(s.root, program)
      M.write(stand_in, ("#!/bin/sh\necho \"%s $*\" >>'%s/fetched'\nexit 22\n"):format(program, s.root))
      vim.uv.fs_chmod(stand_in, 493)
    end
    env.PATH = ("%s/no_fetch:%s"):format(s.root, env.PATH or vim.env.PATH)
    local cmd = { vim.v.progpath, "--headless", "--listen", s.sock }
    local opts = { cwd = cwd, env = env }
    local written = {}
    if columns then
      cmd = { vim.v.progpath, "--listen", s.sock }
      env.TERM = "xterm-256color"
      opts.pty, opts.width, opts.height = true, columns, 24
      opts.on_stdout = function(_, data)
        table.insert(written, table.concat(data, "\n"))
      end
    end
    if call then
      vim.list_extend(cmd, { "--cmd", "let g:herdr_start = " .. vim.fn.string(call) })
    end
    table.insert(cmd, file)
    local nvim = { job = vim.fn.jobstart(cmd, opts), written = written }
    table.insert(jobs, nvim.job)
    table.insert(started, nvim)
    -- the file of a socket is there a moment before anything listens on it, and a connection is refused until then
    nvim.chan = M.till("the socket", function()
      return vim.F.npcall(vim.fn.sockconnect, "pipe", s.sock, { rpc = true })
    end)

    ---Runs Lua in the config's Neovim and gives what it returns.
    function nvim.ask(code, ...)
      return vim.rpcrequest(nvim.chan, "nvim_exec_lua", code, { ... })
    end

    M.till("the start of the config", function()
      return nvim.ask("return vim.v.vim_did_enter == 1")
    end)
    M.same(nvim.ask("return vim.fn.stdpath('state')"), s.root .. "/state/nvim")
    if columns then
      -- a Neovim with a screen fires User VeryLazy itself
      M.till("the config's autocmds", function()
        return nvim.ask("return package.loaded['config.autocmds'] ~= nil")
      end)
      return nvim
    end
    nvim.ask("vim.api.nvim_exec_autocmds('User', { pattern = 'VeryLazy', modeline = false })")
    M.same(nvim.ask("return package.loaded['config.autocmds'] ~= nil"), true)
    return nvim
  end

  ---Starts a Neovim of a case on one.txt with that plugin missing, and gives it once lazy.nvim's window has said that it
  ---cannot be installed, and what LazyVim holds for half a second is said too.
  function M.start_without(s, start_nvim, plugin, late)
    local nvim = start_nvim(s.repo, 120, "one.txt", without(s, plugin, late))
    M.till("lazy.nvim's window", function()
      return nvim.ask(
        [[return vim.iter(vim.api.nvim_list_bufs()):any(function(buf) return vim.bo[buf].filetype == "lazy" end)]]
      )
    end)
    vim.wait(1200)
    return nvim
  end

  ---Runs one case in a scratch folder of its own, and removes the folder and every Neovim of the case after it.
  function M.case(case_name, fn)
    local s = scratch()
    local started = {}
    local ok, err = pcall(fn, s, function(cwd, columns, file, env, call)
      return start(s, cwd or s.repo, started, columns, file, env, call)
    end)
    for _, nvim in ipairs(started) do
      -- one that failed as it started may have no channel to be asked through
      if nvim.chan then
        pcall(vim.rpcrequest, nvim.chan, "nvim_command", "qa!")
      end
      if vim.fn.jobwait({ nvim.job }, nvim.chan and 5000 or 0)[1] == -1 then
        vim.fn.jobstop(nvim.job)
        vim.fn.jobwait({ nvim.job }, 5000)
      end
    end
    local fetched = vim.F.npcall(vim.fn.readfile, s.root .. "/fetched")
    if ok and fetched then
      ok, err = false, "a Neovim of the case fetched: " .. table.concat(fetched, "; ")
    end
    vim.fn.delete(s.root, "rf")
    failed = failed + (ok and 0 or 1)
    io.stdout:write((ok and "ok   " or "FAIL ") .. case_name .. "\n")
    if not ok then
      io.stdout:write("     " .. tostring(err):gsub("\n", "\n     ") .. "\n")
    end
  end

  ---The last check, that no Neovim and no folder of a case is left, and the end of the run: 1 when anything failed.
  ---It is no case, as a case has a scratch folder of its own while it runs.
  function M.finish()
    local running = vim.tbl_filter(function(status)
      return status == -1
    end, vim.fn.jobwait(jobs, 0))
    local folders = vim.tbl_filter(vim.uv.fs_stat, roots)
    local ok = #running == 0 and #folders == 0
    failed = failed + (ok and 0 or 1)
    io.stdout:write((ok and "ok   " or "FAIL ") .. "no Neovim and no folder of a case is left\n")
    if not ok then
      io.stdout:write(("     %d Neovim still running\n     %s\n"):format(#running, table.concat(folders, "\n     ")))
    end

    io.stdout:write(failed == 0 and "all pass\n" or (failed .. " failed\n"))
    -- by Neovim's own way out, which takes the folder of its socket with it
    vim.cmd.cquit({ count = failed == 0 and 0 or 1 })
  end

  return M
end
