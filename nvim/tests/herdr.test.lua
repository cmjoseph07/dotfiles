-- The herdr module on the config: nvim --clean --headless -l nvim/tests/herdr.test.lua
-- The Neovim that runs this file has no config. For each case it makes a scratch folder under /tmp with a repo in
-- it, starts the config's Neovim there with no screen and a socket, and asks it through that socket. It fires
-- User VeryLazy once itself, as a Neovim with no screen never does, so lua/config/autocmds.lua is loaded.
-- That Neovim reads the plugins of whoever runs this file, and keeps its state and its cache in the scratch folder.
-- Each case prints its name, and the run ends with 1 when one fails. The Neovim and the folder go after each case.

local failed = 0
-- every scratch folder and every Neovim of the run, for the last check
local roots, jobs = {}, {}

local function same(got, want)
  if not vim.deep_equal(got, want) then
    error(("got %s, want %s"):format(vim.inspect(got), vim.inspect(want)), 2)
  end
end

---Asks again every 20 ms until fn gives something, and fails after five seconds.
local function till(what, fn)
  local deadline = vim.uv.hrtime() + 5e9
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

local function write(path, text)
  vim.fn.mkdir(vim.fs.dirname(path), "p")
  local file = assert(io.open(path, "w"))
  file:write(text)
  file:close()
end

local function git(cwd, ...)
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
  local root = vim.uv.fs_realpath(assert(vim.uv.fs_mkdtemp("/tmp/ranch-herdr-test.XXXXXX")))
  local s = { root = root, repo = root .. "/repo", other = root .. "/other", sock = root .. "/nvim.sock" }
  table.insert(roots, root)
  write(s.repo .. "/one.txt", "one\n")
  write(s.repo .. "/two.txt", "two\n")
  write(s.repo .. "/sub/deep.txt", "alpha\nbeta\ngamma delta\n")
  write(s.other .. "/else.txt", "else\n")
  git(s.repo, "init", "-q")
  git(s.repo, "add", ".")
  git(s.repo, "commit", "-q", "-m", "base")
  return s
end

---The config's Neovim, started in cwd with no screen, and how to ask it. It is listed in `started` before anything
---is asked of it, so one that fails as it starts is ended with its case too.
---With `columns` it is started in a terminal that wide instead, and what it writes to that terminal is kept.
local function start(s, cwd, started, columns)
  local env = { XDG_STATE_HOME = s.root .. "/state", XDG_CACHE_HOME = s.root .. "/cache" }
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
  local nvim = { job = vim.fn.jobstart(cmd, opts) }
  table.insert(jobs, nvim.job)
  table.insert(started, nvim)
  till("the socket", function()
    return vim.uv.fs_stat(s.sock)
  end)
  nvim.chan = vim.fn.sockconnect("pipe", s.sock, { rpc = true })

  ---Runs Lua in the config's Neovim and gives what it returns.
  function nvim.ask(code, ...)
    return vim.rpcrequest(nvim.chan, "nvim_exec_lua", code, { ... })
  end

  function nvim.go(view, dir)
    return nvim.ask("return require('herdr').go(...)", view, dir)
  end

  ---The title as a terminal is given it.
  function nvim.title()
    return nvim.ask("return vim.o.title and vim.api.nvim_eval_statusline(vim.o.titlestring, {}).str")
  end

  ---The title the terminal was last given, by the sequence that sets a window's title.
  function nvim.given_title()
    local last
    for title in table.concat(written):gmatch("\27%][02];(.-)[\7\27]") do
      last = title
    end
    return last
  end

  function nvim.title_is(want)
    local got
    local ok = pcall(till, "the title", function()
      got = nvim.title()
      return got == want
    end)
    if not ok then
      error(("the title is %s, want %s"):format(vim.inspect(got), vim.inspect(want)), 2)
    end
  end

  function nvim.mode_is(want)
    till("the mode " .. want, function()
      return nvim.ask("return vim.fn.mode()") == want
    end)
  end

  ---What is open of a view, and where the keyboard is.
  function nvim.explorer()
    return nvim.ask([[
      local picker = Snacks.picker.get({ source = "explorer" })[1]
      local item = picker and picker:current()
      return {
        open = #Snacks.picker.get({ source = "explorer" }),
        cwd = picker and picker:cwd(),
        file = item and item.file,
        filetype = vim.bo.filetype,
      }
    ]])
  end

  ---What is open of the Changes view: its pickers in every tab page, the files it lists, and where the keyboard is.
  function nvim.changes()
    return nvim.ask([[
      local picker = Snacks.picker.get({ source = "git_status" })[1]
      local files = {}
      for _, item in ipairs(picker and picker:items() or {}) do
        table.insert(files, item.status .. " " .. item.file)
      end
      table.sort(files)
      return {
        open = #Snacks.picker.get({ source = "git_status", tab = false }),
        loading = picker ~= nil and picker:is_active() == true,
        files = files,
        filetype = vim.bo.filetype,
      }
    ]])
  end

  ---The Changes view once git has answered.
  function nvim.changes_listed()
    return till("the list of changes", function()
      local changes = nvim.changes()
      return not changes.loading and changes
    end)
  end

  ---Keeps what the module says to the owner, to be read with nvim.notices().
  function nvim.keep_notices()
    nvim.ask([[
      _G.notices = {}
      local notify = vim.notify
      vim.notify = function(text, ...)
        table.insert(_G.notices, text)
        return notify(text, ...)
      end
    ]])
  end

  function nvim.notices()
    return nvim.ask("return _G.notices")
  end

  function nvim.open(path, line, col, dir)
    return nvim.ask("return require('herdr').open(...)", path, line, col, dir)
  end

  ---Where the keyboard is: the file, the cursor counted from 1 as a link counts, and what kind of window it is.
  function nvim.at()
    return nvim.ask([[
      local cursor = vim.api.nvim_win_get_cursor(0)
      return {
        file = vim.api.nvim_buf_get_name(0),
        line = cursor[1],
        col = cursor[2] + 1,
        holds_a_file = vim.bo.buftype == "" and vim.api.nvim_win_get_config(0).relative == "",
      }
    ]])
  end

  till("the start of the config", function()
    return nvim.ask("return vim.v.vim_did_enter == 1")
  end)
  same(nvim.ask("return vim.fn.stdpath('state')"), s.root .. "/state/nvim")
  if columns then
    -- a Neovim with a screen fires User VeryLazy itself
    till("the config's autocmds", function()
      return nvim.ask("return package.loaded['config.autocmds'] ~= nil")
    end)
    return nvim
  end
  nvim.ask("vim.api.nvim_exec_autocmds('User', { pattern = 'VeryLazy', modeline = false })")
  same(nvim.ask("return package.loaded['config.autocmds'] ~= nil"), true)
  return nvim
end

---One staged change and one unstaged change in the scratch repo.
local function change_two(s)
  write(s.repo .. "/one.txt", "one\nmore\n")
  git(s.repo, "add", "one.txt")
  write(s.repo .. "/two.txt", "two\nmore\n")
end

---Runs one case in a scratch folder of its own, and removes the folder and every Neovim of the case after it.
local function case(name, fn)
  local s = scratch()
  local started = {}
  local ok, err = pcall(fn, s, function(cwd, columns)
    return start(s, cwd or s.repo, started, columns)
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
  vim.fn.delete(s.root, "rf")
  failed = failed + (ok and 0 or 1)
  io.stdout:write((ok and "ok   " or "FAIL ") .. name .. "\n")
  if not ok then
    io.stdout:write("     " .. tostring(err):gsub("\n", "\n     ") .. "\n")
  end
end

case("the config starts the module, which turns the title on and holds no key", function(s, start_nvim)
  local nvim = start_nvim()
  same(nvim.ask("return package.loaded['herdr'] ~= nil"), true)
  same(nvim.ask("return vim.o.title"), true)
  nvim.title_is("nvim · repo")
  local keys = nvim.ask([[
    local held = {}
    for _, mode in ipairs({ "n", "x", "s", "o", "i", "c", "t" }) do
      for _, map in ipairs(vim.api.nvim_get_keymap(mode)) do
        local from = map.callback and debug.getinfo(map.callback, "S").source or ""
        if ((map.desc or "") .. (map.rhs or "")):lower():find("herdr") or from:find("/lua/herdr/", 1, true) then
          table.insert(held, mode .. " " .. map.lhs)
        end
      end
    end
    return held
  ]])
  same(keys, {})
end)

case("go to Files opens the explorer at the repo's top with the keyboard in it", function(s, start_nvim)
  local nvim = start_nvim()
  same(nvim.go("files", s.repo), "files")
  same(nvim.explorer(), { open = 1, cwd = s.repo, file = s.repo, filetype = "snacks_picker_list" })
  nvim.title_is("Files · repo")
end)

case("go to Files shows the current buffer's file in the tree", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/sub/deep.txt")
  same(nvim.go("files", s.repo), "files")
  till("the file in the tree", function()
    return nvim.explorer().file == s.repo .. "/sub/deep.txt"
  end)
  same(nvim.explorer().filetype, "snacks_picker_list")
  nvim.title_is("Files · deep.txt")
end)

case("go to Files gives an open explorer the keyboard and does not close it", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  nvim.go("files", s.repo)
  nvim.ask("vim.api.nvim_set_current_win(vim.fn.bufwinid(...))", s.repo .. "/one.txt")
  same(nvim.explorer().filetype, "text")
  same(nvim.go("files", s.repo), "files")
  same(nvim.explorer(), { open = 1, cwd = s.repo, file = s.repo .. "/one.txt", filetype = "snacks_picker_list" })
end)

case("go with another folder moves the working directory there and keeps the open buffers", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/two.txt")
  nvim.go("files", s.repo)
  same(nvim.go("files", s.other), "files")
  same(nvim.ask("return vim.fn.getcwd()"), s.other)
  local explorer = nvim.explorer()
  same({ explorer.open, explorer.cwd, explorer.filetype }, { 1, s.other, "snacks_picker_list" })
  same(nvim.ask("return vim.fn.buflisted(...)", s.repo .. "/one.txt"), 1)
  same(nvim.ask("return vim.fn.buflisted(...)", s.repo .. "/two.txt"), 1)
  nvim.title_is("Files · two.txt")
end)

case("go to Files aims an explorer that is open on another folder at the working directory", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("Snacks.explorer({ cwd = ... })", s.repo .. "/sub")
  till("the explorer", function()
    return nvim.explorer().cwd == s.repo .. "/sub"
  end)
  same(nvim.go("files", s.repo), "files")
  local explorer = nvim.explorer()
  same({ explorer.open, explorer.cwd, explorer.filetype }, { 1, s.repo, "snacks_picker_list" })
end)

case("go to the folder Neovim is in leaves the working directory as it is", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask([[
    _G.moves = 0
    vim.api.nvim_create_autocmd("DirChanged", {
      callback = function()
        _G.moves = _G.moves + 1
      end,
    })
  ]])
  nvim.go("files", s.repo)
  same(nvim.ask("return { vim.fn.getcwd(), _G.moves }"), { s.repo, 0 })
end)

case("go by a link to the folder Neovim is in, or with a / after it, moves and aims nothing", function(s, start_nvim)
  assert(vim.uv.fs_symlink(s.repo, s.root .. "/link"))
  local nvim = start_nvim()
  nvim.go("files", s.repo)
  nvim.ask([[
    _G.moves, _G.aims = 0, 0
    vim.api.nvim_create_autocmd("DirChanged", {
      callback = function()
        _G.moves = _G.moves + 1
      end,
    })
    local explorer = Snacks.picker.get({ source = "explorer" })[1]
    local set_cwd = explorer.set_cwd
    explorer.set_cwd = function(...)
      _G.aims = _G.aims + 1
      return set_cwd(...)
    end
  ]])
  same(nvim.go("files", s.root .. "/link"), "files")
  same(nvim.go("files", s.repo .. "/"), "files")
  same(nvim.ask("return { vim.fn.getcwd(), _G.moves, _G.aims }"), { s.repo, 0, 0 })
  same(nvim.explorer().cwd, s.repo)
end)

case("go to Files from Insert mode in a file ends in Normal mode in the list", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  nvim.ask("vim.cmd.startinsert()")
  nvim.mode_is("i")
  same(nvim.go("files", s.repo), "files")
  nvim.mode_is("n")
  same(nvim.explorer().filetype, "snacks_picker_list")
end)

case("go to a view the module does not have fails and opens nothing", function(s, start_nvim)
  local nvim = start_nvim()
  local ok, err = pcall(nvim.go, "nope", s.repo)
  same({ ok, tostring(err):find("no view nope", 1, true) ~= nil }, { false, true })
  same(nvim.explorer().open, 0)
end)

case("the title follows an explorer opened and closed by hand", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("Snacks.explorer()")
  nvim.title_is("Files · repo")
  nvim.ask("Snacks.explorer()")
  nvim.title_is("nvim · repo")
end)

case("the title follows an explorer closed while the keyboard is in a file", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  nvim.go("files", s.repo)
  nvim.title_is("Files · one.txt")
  nvim.ask("vim.api.nvim_set_current_win(vim.fn.bufwinid(...))", s.repo .. "/one.txt")
  nvim.ask("Snacks.picker.get({ source = 'explorer' })[1]:close()")
  nvim.title_is("nvim · one.txt")
end)

-- Read at once and not waited for: the float of a message, as it opens or closes a moment later, sets the title
-- too, and would hide a change that is not heard.
case("the title follows the current file, its new name and the working directory at once", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  same(nvim.title(), "nvim · one.txt")
  nvim.ask("vim.cmd('silent file ' .. vim.fn.fnameescape(...))", s.repo .. "/three.txt")
  same(nvim.title(), "nvim · three.txt")
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/sub/deep.txt")
  same(nvim.title(), "nvim · deep.txt")
  nvim.ask("vim.cmd.enew()")
  same(nvim.title(), "nvim · repo")
  nvim.ask("vim.cmd.cd(...)", s.other)
  same(nvim.title(), "nvim · other")
end)

case("the title follows an explorer opened with the keyboard left in the file", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  nvim.ask("Snacks.explorer({ enter = false })")
  nvim.title_is("Files · one.txt")
  same(nvim.explorer().filetype, "text")
end)

case("a name with a percent sign is in the title as it is", function(s, start_nvim)
  write(s.repo .. "/100%.txt", "all\n")
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(vim.fn.fnameescape(...))", s.repo .. "/100%.txt")
  nvim.title_is("nvim · 100%.txt")
end)

case(
  "a long name with a percent sign is whole in the title a terminal 40 columns wide is given",
  function(s, start_nvim)
    local name = "the 100% of a name that is longer than its pane is wide.txt"
    write(s.repo .. "/" .. name, "all\n")
    local nvim = start_nvim(s.repo, 40)
    same(nvim.ask("return vim.o.columns"), 40)
    nvim.ask("vim.cmd.edit(vim.fn.fnameescape(...))", s.repo .. "/" .. name)
    local got
    local ok = pcall(till, "the terminal's title", function()
      got = nvim.given_title()
      return got == "nvim · " .. name
    end)
    same({ ok, got }, { true, "nvim · " .. name })
  end
)

case("the title names the working directory while the window holds a help page", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  nvim.title_is("nvim · one.txt")
  nvim.ask("vim.cmd('help help | only')")
  same(nvim.ask("return vim.bo.buftype"), "help")
  nvim.title_is("nvim · repo")
end)

case("a name with control characters is in the title as Neovim prints them", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("vim.api.nvim_set_current_buf(vim.fn.bufadd(...))", s.repo .. "/a\27]2;x\7b\nc.txt")
  nvim.title_is("nvim · a^[]2;x^Gb^@c.txt")
end)

case("the title, once Snacks no longer answers, is Neovim's own and the owner is told once", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.keep_notices()
  nvim.ask("Snacks.picker.get = function() error('moved') end")
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  nvim.ask("vim.v.errmsg = ''")
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/two.txt")
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  local notices = nvim.notices()
  same({ #notices, notices[1] and notices[1]:find("moved", 1, true) ~= nil }, { 1, true })
  same(nvim.ask("return { vim.o.titlestring, vim.v.errmsg }"), { "", "" })
end)

case(
  "two events that wait at once, once Snacks no longer answers, tell the owner once and raise nothing",
  function(s, start_nvim)
    local nvim = start_nvim()
    nvim.keep_notices()
    nvim.ask("Snacks.picker.get = function() error('moved') end")
    nvim.ask("vim.v.errmsg = ''")
    -- in one call, so the second waits while the first is seen to
    nvim.ask("for _ = 1, 2 do vim.api.nvim_exec_autocmds('DirChanged', { modeline = false }) end")
    till("the notice", function()
      return #nvim.notices() > 0
    end)
    vim.wait(100)
    same({ #nvim.notices(), nvim.ask("return vim.v.errmsg") }, { 1, "" })
  end
)

case("go to Changes lists the staged and the unstaged file with the keyboard in it", function(s, start_nvim)
  change_two(s)
  local nvim = start_nvim()
  same(nvim.go("changes", s.repo), "changes")
  same(nvim.changes_listed(), {
    open = 1,
    loading = false,
    files = { " M two.txt", "M  one.txt" },
    filetype = "snacks_picker_input",
  })
  nvim.title_is("Changes · repo")
end)

case("a second go to Changes, after a third file changed, lists three in one picker", function(s, start_nvim)
  change_two(s)
  local nvim = start_nvim()
  nvim.go("changes", s.repo)
  same(#nvim.changes_listed().files, 2)
  write(s.repo .. "/sub/deep.txt", "changed\n")
  same(nvim.go("changes", s.repo), "changes")
  same(nvim.changes_listed(), {
    open = 1,
    loading = false,
    files = { " M sub/deep.txt", " M two.txt", "M  one.txt" },
    filetype = "snacks_picker_input",
  })
end)

case("go to Changes outside a repo gives the notice, opens nothing and answers with no view", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.keep_notices()
  same(nvim.go("changes", s.other), "")
  same(nvim.notices(), { "Not a git repository" })
  same(nvim.changes().open, 0)
  same(nvim.ask("return vim.fn.getcwd()"), s.other)
  nvim.title_is("nvim · other")
end)

case("go to Changes outside a repo, with the explorer open, answers with the view that stays", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.go("files", s.repo)
  nvim.keep_notices()
  same(nvim.go("changes", s.other), "files")
  same(nvim.notices(), { "Not a git repository" })
  same(nvim.changes().open, 0)
  nvim.title_is("Files · other")
end)

case("go to Changes in a repo with no change opens nothing and answers at once with no view", function(s, start_nvim)
  local nvim = start_nvim()
  local asked = vim.uv.hrtime()
  same(nvim.go("changes", s.repo), "")
  same(vim.uv.hrtime() - asked < 1e9, true)
  same(nvim.changes().open, 0)
  nvim.title_is("nvim · repo")
end)

case("the title reads Changes while the picker is open, and the view under it once it closes", function(s, start_nvim)
  change_two(s)
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/two.txt")
  nvim.go("files", s.repo)
  same(nvim.go("changes", s.repo), "changes")
  nvim.title_is("Changes · two.txt")
  nvim.ask("Snacks.picker.get({ source = 'git_status' })[1]:close()")
  nvim.title_is("Files · two.txt")
end)

case("the title follows a git status picker opened by hand", function(s, start_nvim)
  change_two(s)
  local nvim = start_nvim()
  nvim.ask("Snacks.picker.git_status()")
  nvim.title_is("Changes · repo")
end)

case("go to Files from Changes closes the picker and answers with files", function(s, start_nvim)
  change_two(s)
  local nvim = start_nvim()
  nvim.go("changes", s.repo)
  nvim.changes_listed()
  same(nvim.go("files", s.repo), "files")
  same(nvim.changes().open, 0)
  local explorer = nvim.explorer()
  same({ explorer.open, explorer.filetype }, { 1, "snacks_picker_list" })
  nvim.title_is("Files · repo")
end)

case("open with no view open puts the file at its line and column", function(s, start_nvim)
  local nvim = start_nvim()
  local deep = s.repo .. "/sub/deep.txt"
  same(nvim.open(deep, 3, 7, s.repo), "")
  same(nvim.at(), { file = deep, line = 3, col = 7, holds_a_file = true })
  nvim.title_is("nvim · deep.txt")
end)

case("open from the explorer puts the file in a file's window, and the explorer stays", function(s, start_nvim)
  local nvim = start_nvim()
  local deep = s.repo .. "/sub/deep.txt"
  nvim.go("files", s.repo)
  same(nvim.open(deep, 3, 7, s.repo), "files")
  same(nvim.at(), { file = deep, line = 3, col = 7, holds_a_file = true })
  same(nvim.explorer().open, 1)
  nvim.title_is("Files · deep.txt")
end)

case("open from the git status picker puts the file in a file's window and closes it", function(s, start_nvim)
  change_two(s)
  local nvim = start_nvim()
  local deep = s.repo .. "/sub/deep.txt"
  nvim.go("changes", s.repo)
  nvim.changes_listed()
  nvim.mode_is("i")
  same(nvim.open(deep, 3, 7, s.repo), "")
  nvim.mode_is("n")
  same(nvim.at(), { file = deep, line = 3, col = 7, holds_a_file = true })
  same(nvim.changes().open, 0)
  nvim.title_is("nvim · deep.txt")
end)

case("open with both views open leaves the explorer under the file", function(s, start_nvim)
  change_two(s)
  local nvim = start_nvim()
  local deep = s.repo .. "/sub/deep.txt"
  nvim.go("files", s.repo)
  nvim.go("changes", s.repo)
  nvim.changes_listed()
  same(nvim.open(deep, 2, 2, s.repo), "files")
  nvim.mode_is("n")
  same(nvim.at(), { file = deep, line = 2, col = 2, holds_a_file = true })
  same({ nvim.changes().open, nvim.explorer().open }, { 0, 1 })
  nvim.title_is("Files · deep.txt")
end)

case("open from Insert mode in a file ends in Normal mode at the line and column", function(s, start_nvim)
  local nvim = start_nvim()
  local deep = s.repo .. "/sub/deep.txt"
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  nvim.ask("vim.cmd.startinsert()")
  nvim.mode_is("i")
  nvim.open(deep, 3, 7, s.repo)
  nvim.mode_is("n")
  same(nvim.at(), { file = deep, line = 3, col = 7, holds_a_file = true })
end)

case("open with the explorer alone left gives the file a window beside it", function(s, start_nvim)
  local nvim = start_nvim()
  local deep = s.repo .. "/sub/deep.txt"
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  nvim.go("files", s.repo)
  nvim.ask("vim.api.nvim_win_close(vim.fn.bufwinid(...), true)", s.repo .. "/one.txt")
  same(nvim.open(deep, 3, 7, s.repo), "files")
  same(nvim.at(), { file = deep, line = 3, col = 7, holds_a_file = true })
  same(nvim.explorer().open, 1)
end)

case("open of what is no file there fails, opens nothing and runs nothing", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  local buffers = nvim.ask("return #vim.api.nvim_list_bufs()")
  for _, path in ipairs({ "", s.repo .. "/sub", s.repo .. "/none.txt", "term://touch " .. s.root .. "/ran" }) do
    local ok, err = pcall(nvim.open, path, 1, 1, s.repo)
    same({ path, ok, tostring(err):find("herdr: no file", 1, true) ~= nil }, { path, false, true })
  end
  local after = nvim.ask("return { vim.api.nvim_buf_get_name(0), #vim.api.nvim_list_bufs() }")
  same(after, { s.repo .. "/one.txt", buffers })
  same(vim.uv.fs_stat(s.root .. "/ran"), nil)
end)

case("open of a path from its folder opens that file, and runs no name Neovim would run", function(s, start_nvim)
  local nvim = start_nvim(s.other)
  nvim.open("sub/deep.txt", 2, 1, s.repo)
  same(nvim.at(), { file = s.repo .. "/sub/deep.txt", line = 2, col = 1, holds_a_file = true })
  -- in a folder named term: the name of a file reads as term://, which Neovim runs as a command
  local named = s.repo .. "/term:/touch ran"
  write(named, "not run\n")
  nvim.open("term://touch ran", 1, 1, s.repo)
  same(nvim.at(), { file = named, line = 1, col = 1, holds_a_file = true })
  same(nvim.ask("return vim.api.nvim_buf_get_lines(0, 0, -1, false)"), { "not run" })
end)

case("open with no line puts the file at its top, and with no column at the line's start", function(s, start_nvim)
  local nvim = start_nvim()
  local deep = s.repo .. "/sub/deep.txt"
  nvim.open(deep, 3, 7, s.repo)
  nvim.open(deep, vim.NIL, vim.NIL, s.repo)
  same(nvim.at(), { file = deep, line = 1, col = 1, holds_a_file = true })
  nvim.open(deep, 3, vim.NIL, s.repo)
  same(nvim.at(), { file = deep, line = 3, col = 1, holds_a_file = true })
  nvim.open(deep, vim.NIL, 4, s.repo)
  same(nvim.at(), { file = deep, line = 1, col = 1, holds_a_file = true })
end)

case("open past a file's or a line's end stops at the end, and before the start at the start", function(s, start_nvim)
  local nvim = start_nvim()
  local deep = s.repo .. "/sub/deep.txt"
  nvim.open(deep, 3, 7, s.repo)
  nvim.open(deep, 0, 0, s.repo)
  same(nvim.at(), { file = deep, line = 1, col = 1, holds_a_file = true })
  nvim.open(deep, 3, -2, s.repo)
  same(nvim.at(), { file = deep, line = 3, col = 1, holds_a_file = true })
  nvim.open(deep, -3, 2, s.repo)
  same(nvim.at(), { file = deep, line = 1, col = 2, holds_a_file = true })
  nvim.open(deep, 99, 1, s.repo)
  same(nvim.at(), { file = deep, line = 3, col = 1, holds_a_file = true })
  nvim.open(deep, 2, 99, s.repo)
  same(nvim.at(), { file = deep, line = 2, col = 4, holds_a_file = true })
end)

case("open of a file that has unsaved changes moves in it and keeps them", function(s, start_nvim)
  local nvim = start_nvim()
  local deep = s.repo .. "/sub/deep.txt"
  nvim.open(deep, 1, 1, s.repo)
  nvim.ask("vim.api.nvim_buf_set_lines(0, 0, 1, false, { 'unsaved' })")
  nvim.open(deep, 3, 7, s.repo)
  same(nvim.at(), { file = deep, line = 3, col = 7, holds_a_file = true })
  same(nvim.ask("return { vim.bo.modified, vim.api.nvim_buf_get_lines(0, 0, 1, false)[1] }"), { true, "unsaved" })
end)

case("open keeps the buffers that are open, and lists the file among them", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  nvim.ask("vim.api.nvim_buf_set_lines(0, 0, 1, false, { 'unsaved' })")
  nvim.open(s.repo .. "/two.txt", 1, 1, s.repo)
  same(nvim.ask("return { vim.fn.buflisted(...), vim.bo.filetype }", s.repo .. "/two.txt"), { 1, "text" })
  same(nvim.ask("return vim.bo[vim.fn.bufnr(...)].modified", s.repo .. "/one.txt"), true)
end)

case("open moves the working directory to its folder as go does", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.open(s.other .. "/else.txt", 1, 1, s.other)
  same(nvim.ask("return vim.fn.getcwd()"), s.other)
  same(nvim.at().file, s.other .. "/else.txt")
end)

case("a path with a ', a space and a letter beyond ASCII arrives whole by --remote-expr", function(s, start_nvim)
  local dir = s.root .. "/it's a café"
  local path = dir .. "/señor's notes.md"
  write(path, "# one\n\ntwo words\n")
  local nvim = start_nvim()
  local function quoted(text)
    return "'" .. text:gsub("'", "''") .. "'"
  end
  local function remote(expr)
    local done = vim.system({ vim.v.progpath, "--server", s.sock, "--remote-expr", expr }, { text = true }):wait()
    return { done.code, vim.trim(done.stdout), done.stderr }
  end
  same(remote(("v:lua.require'herdr'.go('files', %s)"):format(quoted(dir))), { 0, "files", "" })
  same(nvim.ask("return vim.fn.getcwd()"), dir)
  same(remote(("v:lua.require'herdr'.open(%s, 3, 5, %s)"):format(quoted(path), quoted(dir))), { 0, "files", "" })
  same(nvim.at(), { file = path, line = 3, col = 5, holds_a_file = true })
  nvim.title_is("Files · señor's notes.md")
  local with_no_line = ("v:lua.require'herdr'.open(%s, v:null, v:null, %s)"):format(quoted(path), quoted(dir))
  same(remote(with_no_line), { 0, "files", "" })
  same(nvim.at(), { file = path, line = 1, col = 1, holds_a_file = true })
end)

case("a caller of --remote-expr tells a call that failed from an answer of no view", function(s, start_nvim)
  start_nvim()
  local function remote(expr)
    local done = vim.system({ vim.v.progpath, "--server", s.sock, "--remote-expr", expr }, { text = true }):wait()
    return done
  end
  ---What a caller sees of a call that failed: its status, its standard output, and whether its standard error
  ---holds the module's text.
  local function failure(expr, text)
    local done = remote(expr)
    return { done.code, done.stdout, done.stderr:find(text, 1, true) ~= nil }
  end
  same(failure(("v:lua.require'herdr'.go('nope', '%s')"):format(s.repo), "herdr: no view nope"), { 2, "", true })
  local none = s.repo .. "/none.txt"
  local open = ("v:lua.require'herdr'.open('%s', 1, 1, '%s')"):format(none, s.repo)
  same(failure(open, "herdr: no file " .. none), { 2, "", true })
  local no_view = remote(("v:lua.require'herdr'.go('changes', '%s')"):format(s.other))
  same({ no_view.code, no_view.stdout, no_view.stderr }, { 0, "", "" })
end)

-- Not a case, as a case has a scratch folder of its own while it runs.
do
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
end

io.stdout:write(failed == 0 and "all pass\n" or (failed .. " failed\n"))
os.exit(failed == 0 and 0 or 1)
