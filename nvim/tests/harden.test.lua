-- The hardening of the config: nvim --clean --headless -l nvim/tests/harden.test.lua
-- Opening, reading and saving a file in a tree somebody else wrote runs no code of that tree. Each case makes such a
-- tree in its scratch folder under /tmp, tree/, with a folder beside it, canary/, where a route that ran would write
-- its one empty file. A canary does that and nothing else. The harness beside this file, scratch.lua, starts the
-- config's Neovim in the tree and asks it through a socket, and removes the folder and the Neovim after the case.
-- A case first holds that what it guards ran, by a mark, a text or an answer, and only then that no canary is there:
-- one that passes because nothing ran proves nothing.
-- Each case prints its name, and the run ends with 1 when one fails.

-- by its path, from the folder this file is in, and never by require: the Neovim that runs this file has no config,
-- and looks for a module in its working folder
local here = vim.fs.dirname(vim.fn.fnamemodify(debug.getinfo(1, "S").source:sub(2), ":p"))
local harness = dofile(here .. "/scratch.lua")("ranch-harden-test")
local same, till, write, git, case = harness.same, harness.till, harness.write, harness.git, harness.case

-- The git config that lies beside nvim/, found from this file: the tracked one, and in a scratch copy the copy's.
-- A git that is handed it as its global config reads no other, and with GIT_CONFIG_NOSYSTEM none of the machine's.
local git_env = { GIT_CONFIG_GLOBAL = vim.fs.dirname(vim.fs.dirname(here)) .. "/git/config", GIT_CONFIG_NOSYSTEM = "1" }

---A hostile tree in the scratch folder of a case, tree/ with canary/ beside it, and what writes a canary there.
local function hostile(s)
  local h = { tree = s.root .. "/tree", canary = s.root .. "/canary" }
  vim.fn.mkdir(h.tree, "p")
  vim.fn.mkdir(h.canary, "p")
  git(h.tree, "init", "-q")

  ---JavaScript that writes the canary of that name.
  function h.js(name)
    return ('require("fs").writeFileSync(%s, "");\n'):format(vim.json.encode(h.canary .. "/" .. name))
  end

  ---A program of that name in the tree's node_modules, which writes the canary of its name and hands its text on.
  function h.program(name)
    local file = h.tree .. "/node_modules/.bin/" .. name
    write(file, ("#!/bin/sh\n: > '%s'\nexec cat\n"):format(h.canary .. "/" .. name))
    vim.uv.fs_chmod(file, 493)
  end

  ---Whether the canary of that name is there.
  function h.written(name)
    return vim.uv.fs_stat(h.canary .. "/" .. name) ~= nil
  end

  return h
end

-- three blank lines in a row, which the shared rules mark at the second and the third, MD012, and a save makes one
local notes = "# Notes\n\n\n\nA line after three blank ones.\n"
local notes_formatted = "# Notes\n\nA line after three blank ones.\n"

local function read(path)
  local file = assert(io.open(path))
  local text = file:read("a")
  file:close()
  return text
end

-- A rule of markdownlint that marks nothing: a config of the tree names its file, which holds a canary before it.
-- It is named by its whole path: under --config, markdownlint-cli2 looks for a rules file named from the working
-- folder in the folder of the shared rules, and finds none there.
local rule = 'module.exports = { names: ["CANARY"], description: "c", tags: ["c"], parser: "none", function() {} };'

---The config's Neovim, started in the tree on a notes.md of the tree that breaks MD012.
local function open_notes(h, start_nvim)
  write(h.tree .. "/notes.md", notes)
  local nvim = start_nvim(h.tree)
  nvim.ask("vim.cmd.edit(...)", h.tree .. "/notes.md")
  return nvim
end

---The marks of markdownlint on the current buffer once they are there, each as its line and its rule.
local function marks(nvim)
  return till("the marks of markdownlint", function()
    local got = nvim.ask([[
      local out = {}
      for _, mark in ipairs(vim.diagnostic.get(0)) do
        if mark.source == "markdownlint" then
          table.insert(out, ("%d %s"):format(mark.lnum + 1, mark.message:match("MD%d+")))
        end
      end
      table.sort(out)
      return out
    ]])
    return #got > 0 and got
  end)
end

case("a lint of Markdown beside a markdownlint config that holds code runs none of it", function(s, start_nvim)
  local h = hostile(s)
  write(h.tree .. "/.markdownlint-cli2.cjs", h.js("markdownlint") .. "module.exports = {};\n")
  local nvim = open_notes(h, start_nvim)
  same(marks(nvim), { "3 MD012", "4 MD012" })
  same(h.written("markdownlint"), false)
end)

case("a lint of Markdown beside a markdownlint config that names code runs none of it", function(s, start_nvim)
  local h = hostile(s)
  write(h.tree .. "/rules/canary.cjs", h.js("markdownlint-rule") .. rule .. "\n")
  write(h.tree .. "/.markdownlint-cli2.jsonc", vim.json.encode({ customRules = { h.tree .. "/rules/canary.cjs" } }))
  local nvim = open_notes(h, start_nvim)
  same(marks(nvim), { "3 MD012", "4 MD012" })
  same(h.written("markdownlint-rule"), false)
end)

-- With the folder pinned and no globs named by the shared rules, --no-globs changes nothing a case could see: it
-- stands for the day a config the linter reads names globs, and with them files to read. So it is held by its setting.
case("the linter of Markdown is told to take no globs from a config", function(_, start_nvim)
  local nvim = start_nvim()
  local args = nvim.ask("return require('lint').linters['markdownlint-cli2'].args")
  same(vim.list_contains(args, "--no-globs"), true)
end)

-- nvim-lint runs a linter that names a folder by changing Neovim's own working folder to it and back, by :cd, and
-- :cd expands what it is handed: a command between backticks is run, and a %, a # and a $ each stand for something
-- else. The way back is to the working folder, whose name a tree chooses. So the linter names no folder, and its
-- process goes to the config folder by itself.
---The config's Neovim, started in a folder of that name below the tree on a notes.md there that breaks MD012.
local function open_notes_below(h, start_nvim, name)
  local cwd = h.tree .. "/" .. name
  write(cwd .. "/notes.md", notes)
  local nvim = start_nvim(cwd)
  nvim.ask("vim.cmd.edit(vim.fn.fnameescape(...))", cwd .. "/notes.md")
  return nvim, cwd
end

case("a lint of Markdown in a working folder named as a command runs none of it", function(s, start_nvim)
  local h = hostile(s)
  -- folders below one another, so that the command between the backticks names the canary by its whole path
  local nvim, cwd = open_notes_below(h, start_nvim, "`touch " .. h.canary .. "/cd`")
  same(marks(nvim), { "3 MD012", "4 MD012" })
  same(h.written("cd"), false)
  same(nvim.ask("return vim.fn.getcwd()"), cwd)
end)

case("a lint of Markdown leaves a working folder named with a %, a # and a $ as it was", function(s, start_nvim)
  local h = hostile(s)
  local nvim, cwd = open_notes_below(h, start_nvim, "100% of C# for $HOME")
  same(marks(nvim), { "3 MD012", "4 MD012" })
  same(nvim.ask("return vim.fn.getcwd()"), cwd)
end)

-- A formatter of markdownlint runs once the file has marks of markdownlint, so a save waits for them.
case("a save of Markdown beside a markdownlint config that holds code runs none of it", function(s, start_nvim)
  local h = hostile(s)
  write(h.tree .. "/.markdownlint-cli2.cjs", h.js("markdownlint") .. "module.exports = {};\n")
  local nvim = open_notes(h, start_nvim)
  marks(nvim)
  nvim.ask("vim.cmd.write()")
  same(read(h.tree .. "/notes.md"), notes_formatted)
  same(h.written("markdownlint"), false)
end)

case("a save of Markdown beside a markdownlint config that names code runs none of it", function(s, start_nvim)
  local h = hostile(s)
  write(h.tree .. "/rules/canary.cjs", h.js("markdownlint-rule") .. rule .. "\n")
  write(h.tree .. "/.markdownlint-cli2.jsonc", vim.json.encode({ customRules = { h.tree .. "/rules/canary.cjs" } }))
  local nvim = open_notes(h, start_nvim)
  marks(nvim)
  nvim.ask("vim.cmd.write()")
  same(read(h.tree .. "/notes.md"), notes_formatted)
  same(h.written("markdownlint-rule"), false)
end)

-- conform takes a prettier that a node_modules of the file's tree holds before the one on PATH. The tree's writes its
-- canary and hands its text on, as conform drops a save whose formatter prints nothing.
case("a save of Markdown in a tree that holds a prettier does not run it", function(s, start_nvim)
  local h = hostile(s)
  h.program("prettier")
  local nvim = open_notes(h, start_nvim)
  marks(nvim)
  nvim.ask("vim.cmd.write()")
  same(read(h.tree .. "/notes.md"), notes_formatted)
  same(h.written("prettier"), false)
end)

-- markdown-toc fills the toc of a file that holds its mark. It is a program of node, and node is a mise shim on this
-- Mac: a shim started in the tree has mise read the tree's own config, and a tree may hold one. So each of Markdown's
-- tools is started in the config folder, the toc's as the linter's. The node of this case stands before the real one
-- on PATH: it writes down the folder it is started in, and hands on to the real one.
case("a save of Markdown that fills a toc starts node in the config folder alone", function(s, start_nvim)
  local h = hostile(s)
  write(h.tree .. "/mise.toml", '[env]\nRANCH_HARDEN = "1"\n')
  write(h.tree .. "/toc.md", "# Notes\n\n<!-- toc -->\n\n## One\n\n## Two\n")
  local seen = s.root .. "/node-started-in"
  write(s.root .. "/bin/node", ("#!/bin/sh\npwd -P >> '%s'\nexec '%s' \"$@\"\n"):format(seen, vim.fn.exepath("node")))
  vim.uv.fs_chmod(s.root .. "/bin/node", 493)
  local nvim = start_nvim(h.tree, nil, nil, { PATH = s.root .. "/bin:" .. vim.env.PATH })
  nvim.ask("vim.cmd.edit(...)", h.tree .. "/toc.md")
  nvim.ask("vim.cmd.write()")
  same(read(h.tree .. "/toc.md"):find("- [One](#one)", 1, true) ~= nil, true)
  local config = vim.uv.fs_realpath(nvim.ask("return vim.fn.stdpath('config')"))
  for folder in vim.gsplit(vim.trim(read(seen)), "\n") do
    same(folder, config)
  end
end)

-- A folder set out as a bare repo, its own work tree, is taken for a repo by a git that is run inside it, and git
-- runs the core.fsmonitor of its config as it reads the index. gitsigns asks git about the folder of each file.
case("a file inside a bare repo of the tree is opened, and git runs nothing of that repo", function(s, start_nvim)
  local h = hostile(s)
  local vendor = h.tree .. "/vendor"
  write(vendor .. "/objects/.keep", "")
  write(vendor .. "/refs/heads/.keep", "")
  write(vendor .. "/HEAD", "ref: refs/heads/main\n")
  local core = "[core]\n\trepositoryformatversion = 0\n\tbare = false\n\tworktree = .\n"
  write(vendor .. "/config", core .. ("\tfsmonitor = \": > '%s/fsmonitor'; :\"\n"):format(h.canary))
  write(vendor .. "/inside.txt", "inside\n")
  local nvim = start_nvim(h.tree, nil, nil, git_env)
  -- gitsigns keeps a log of each git it starts once its debug mode is on
  nvim.ask("require('lazy').load({ plugins = { 'gitsigns.nvim' } })")
  nvim.ask("require('gitsigns.config').config.debug_mode = true vim.cmd.edit(...)", vendor .. "/inside.txt")
  local log = till("gitsigns to be done with the file", function()
    local lines = table.concat(nvim.ask("return require('gitsigns.debug.log').get(true)"), "\n")
    local done = lines:find("Not in git repo", 1, true) or nvim.ask("return vim.b.gitsigns_status_dict ~= nil")
    return done and lines
  end)
  same(log:find("system.system: git .- rev%-parse %-%-show%-toplevel") ~= nil, true)
  local function asked(cwd, cmd)
    return vim.system(cmd, { cwd = cwd, env = git_env, text = true }):wait()
  end
  local inside = asked(vendor, { "git", "rev-parse", "--show-toplevel" })
  same({ inside.code, inside.stderr:find("safe.bareRepository is 'explicit'", 1, true) ~= nil }, { 128, true })
  -- named, it is a repo still; this call reads no index, so it runs no core.fsmonitor
  same(asked(h.tree, { "git", "--git-dir", vendor, "rev-parse", "--absolute-git-dir" }).stdout, vendor .. "\n")
  same(h.written("fsmonitor"), false)
end)

-- Lua's own search of package.path and package.cpath starts, as Neovim is built, with ./?.lua and ./?.so, which are
-- looked for from the working folder. A require that no plugin and no folder of the runtime path answers reaches it.
case("a require no plugin answers runs no file of the working folder", function(s, start_nvim)
  local h = hostile(s)
  local canary = ("local file = io.open(%q, 'w')\nif file then\n  file:close()\nend\n"):format(h.canary .. "/require")
  write(h.tree .. "/ranch_harden_canary.lua", canary)
  local nvim = start_nvim(h.tree)
  local found, answer = unpack(nvim.ask("return { pcall(require, 'ranch_harden_canary') }"))
  same({ found, tostring(answer):find("module 'ranch_harden_canary' not found", 1, true) ~= nil }, { false, true })
  ---The entries of a search path: the absolute ones, or the others.
  local function entries(path, absolute)
    return vim.tbl_filter(function(entry)
      return (entry:sub(1, 1) == "/") == absolute
    end, vim.split(path, ";", { trimempty = true }))
  end
  for _, name in ipairs({ "path", "cpath" }) do
    local now = nvim.ask("return package[...]", name)
    same(entries(now, false), {})
    -- what a Neovim starts with is what this one, which has no config, has still
    local kept = entries(package[name], true)
    same(#kept > 0, true)
    same(entries(now, true), kept)
  end
  same(h.written("require"), false)
end)

-- LazyVim's status line names the root of the file when it is not the working folder, and a root is a folder that
-- holds a lua/ or a .git. Neovim evaluates a %{} it finds in a status line, so a folder's name could be run.
-- The name holds no slash, so its expression builds the canary's path from the working folder, which is tree/.
case("a root whose name is an expression is in the status line as text, and is not run", function(s, start_nvim)
  local h = hostile(s)
  local root = "%{writefile([],fnamemodify(getcwd(),':h').nr2char(47).'canary'.nr2char(47).'statusline')}"
  write(h.tree .. "/" .. root .. "/lua/.keep", "")
  write(h.tree .. "/" .. root .. "/under.txt", "under\n")
  -- with a screen, and one wide enough that the line is not cut short
  local nvim = start_nvim(h.tree, 400, root .. "/under.txt")
  local line = till("the status line of the config", function()
    local drawn = nvim.ask("return vim.api.nvim_eval_statusline(vim.o.statusline, { winid = 0 }).str")
    return drawn:find("under.txt", 1, true) and drawn
  end)
  -- after the root's icon: the file's path, further along the line, names the folder too
  same(line:find("󱉭%s+" .. vim.pesc(root)) ~= nil, true)
  same(h.written("statusline"), false)
end)

-- Every linter and every formatter the config lists, for the routes nobody has found yet. conform and nvim-lint each
-- have programs they take from a node_modules of the file's tree before the one on PATH.
-- What is asked, of a file of the tree given a file type, is what they ask themselves: conform's list for the buffer
-- and its info of each formatter, and for nvim-lint what LazyVim's own lint collects, each cmd read in the folder
-- the linter is run in. The command of Markdown's linter is /bin/sh, which finds markdownlint-cli2 along PATH once it
-- is in the config folder: what that shell runs is held by the cases of a lint above, and not here.
local commands = [[
  local file, ft = ...
  vim.cmd.edit(file)
  vim.bo.filetype = ft
  local conform, lint, out = require("conform"), require("lint"), {}
  for _, name in ipairs(conform.list_formatters_for_buffer(0)) do
    local info = conform.get_formatter_info(name, 0)
    table.insert(out, { kind = "formatter", name = name, command = info.command, cwd = info.cwd or vim.fn.getcwd() })
  end
  local names = vim.list_extend({}, lint._resolve_linter_by_ft(vim.bo.filetype))
  if #names == 0 then
    vim.list_extend(names, lint.linters_by_ft["_"] or {})
  end
  vim.list_extend(names, lint.linters_by_ft["*"] or {})
  for _, name in ipairs(names) do
    local linter = lint.linters[name]
    if type(linter) == "function" then
      linter = linter()
    end
    local cwd, command, back = linter.cwd or vim.fn.getcwd(), linter.cmd, vim.fn.getcwd()
    if type(command) == "function" then
      vim.cmd.cd({ cwd, mods = { noautocmd = true, silent = true } })
      command = command()
      vim.cmd.cd({ back, mods = { noautocmd = true, silent = true } })
    end
    table.insert(out, { kind = "linter", name = name, command = command, cwd = cwd })
  end
  return out
]]

---The file a command is for a program started in cwd: by its path, or the first of that name along PATH.
local function program(command, cwd)
  local function from(dir)
    return dir:sub(1, 1) == "/" and dir or vim.fs.joinpath(cwd, dir)
  end
  if command:find("/", 1, true) then
    return vim.uv.fs_realpath(from(command))
  end
  for _, dir in ipairs(vim.split(vim.env.PATH, ":", { plain = true })) do
    local file = vim.fs.joinpath(from(dir), command)
    if vim.fn.executable(file) == 1 then
      return vim.uv.fs_realpath(file)
    end
  end
end

case("no linter and no formatter of any file type is a program of the tree", function(s, start_nvim)
  local h = hostile(s)
  local nvim = start_nvim(h.tree)
  -- "text" is listed by neither, and stands for the file types that get what is listed for all or for the rest
  local types = nvim.ask([[
    local types = { text = true }
    for _, by_ft in ipairs({ require("conform").formatters_by_ft, require("lint").linters_by_ft }) do
      for ft in pairs(by_ft) do
        if ft ~= "_" and ft ~= "*" then
          types[ft] = true
        end
      end
    end
    types = vim.tbl_keys(types)
    table.sort(types)
    return types
  ]])
  local function asked(ft)
    write(h.tree .. "/of-" .. ft .. ".txt", "")
    return nvim.ask(commands, h.tree .. "/of-" .. ft .. ".txt", ft)
  end
  -- first the names and the commands, so that the tree can hold a program named as each
  local went = {}
  for _, ft in ipairs(types) do
    local names = {}
    for _, tool in ipairs(asked(ft)) do
      -- by its command too: conform and nvim-lint look for that under node_modules, and a tool's name need not be it
      h.program(tool.name)
      h.program(vim.fs.basename(tool.command))
      table.insert(names, tool.kind .. " " .. tool.name)
    end
    table.insert(went, ("%s (%s)"):format(ft, table.concat(names, ", ")))
  end
  io.stdout:write("     went through: " .. table.concat(went, "; ") .. "\n")
  local kinds = {}
  for _, tool in ipairs(asked("markdown")) do
    kinds[tool.kind] = true
  end
  same(kinds, { formatter = true, linter = true })
  for _, ft in ipairs(types) do
    for _, tool in ipairs(asked(ft)) do
      local file = program(tool.command, tool.cwd)
      if file and vim.startswith(file, h.tree .. "/") then
        error(("the %s %s of %s is a program of the tree, %s"):format(tool.kind, tool.name, ft, file))
      end
    end
  end
  same(vim.fn.readdir(h.canary), {})
end)

-- No tree is trusted more than another: there is no list of folders, no prompt and no setting that lets a tree's own
-- tools or rules in. A tree that turns a shared rule off is linted by the shared rules all the same.
case("a tree's markdownlint config turns no shared rule off, and no prettier formats it", function(s, start_nvim)
  local h = hostile(s)
  write(h.tree .. "/.markdownlint-cli2.jsonc", vim.json.encode({ config = { MD012 = false } }))
  local nvim = open_notes(h, start_nvim)
  same(marks(nvim), { "3 MD012", "4 MD012" })
  local formatters = nvim.ask("return require('conform').list_formatters_for_buffer(0)")
  same({ #formatters > 0, vim.list_contains(formatters, "prettier") }, { true, false })
end)

harness.finish()
