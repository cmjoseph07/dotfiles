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

---The entries of a search path: the absolute ones, or the others.
local function entries(path, absolute)
  return vim.tbl_filter(function(entry)
    return (entry:sub(1, 1) == "/") == absolute
  end, vim.split(path, ";", { trimempty = true }))
end

-- Lua's own search of package.path and package.cpath starts, as Neovim is built, with ./?.lua and ./?.so, which are
-- looked for from the working folder. A require that no plugin and no folder of the runtime path answers reaches it.
case("a require no plugin answers runs no file of the working folder", function(s, start_nvim)
  local h = hostile(s)
  local canary = ("local file = io.open(%q, 'w')\nif file then\n  file:close()\nend\n"):format(h.canary .. "/require")
  write(h.tree .. "/ranch_harden_canary.lua", canary)
  local nvim = start_nvim(h.tree)
  local found, answer = unpack(nvim.ask("return { pcall(require, 'ranch_harden_canary') }"))
  same({ found, tostring(answer):find("module 'ranch_harden_canary' not found", 1, true) ~= nil }, { false, true })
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

---Vim script that writes the canary of that name. It holds no slash, so that it can be the name of a file or of a
---folder: it builds the canary's path from the working folder, which is tree/. And it holds no [, no : and no two
---dots in a row, none of which git takes in the name of a branch.
local function writes(canary)
  local script = "writefile(split(''),fnamemodify(getcwd(),nr2char(58).'h').nr2char(47).'canary'.nr2char(47).'%s')"
  return script:format(canary)
end

---A name that runs that Vim script in a line Neovim evaluates, unless each % of it is escaped there. It is two
---expressions, and the first gives 1: an escape of a name's first % alone would leave the second to be run.
local function runs(script)
  return "%{1}%{" .. script .. "}"
end

-- LazyVim's status line names the root of the file when it is not the working folder, and a root is a folder that
-- holds a lua/ or a .git. Neovim evaluates a %{} it finds in a status line, so a folder's name could be run.
case("a root whose name is an expression is in the status line as text, and is not run", function(s, start_nvim)
  local h = hostile(s)
  local root = runs(writes("statusline"))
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

-- bufferline tells buffers that share a name apart by the folder before the name, and Neovim evaluates a %{} it
-- finds in a tab line, so a folder's name could be run. bufferline cuts such a prefix when it is longer than 15
-- cells, so each folder's name is a short expression: it runs the name of the current file, which is as long as it
-- likes.
case("a folder whose name is an expression is in the tab line as text, and is not run", function(s, start_nvim)
  local h = hostile(s)
  local one, two = "%{eval(@%)}", "%{+eval(@%)}"
  local run = writes("tabline")
  write(h.tree .. "/" .. one .. "/x.txt", "one\n")
  write(h.tree .. "/" .. two .. "/x.txt", "two\n")
  write(h.tree .. "/alone.txt", "alone\n")
  write(h.tree .. "/" .. run, "run\n")
  -- with a screen, so that the tab line is drawn, and one wide enough that no tab is left out
  local nvim = start_nvim(h.tree, 400)
  ---The names that end in .txt in the tab line as Neovim evaluates it, once it holds that many.
  local function names(count)
    return till("a tab line of " .. count .. " names", function()
      local line = nvim.ask("return vim.api.nvim_eval_statusline(vim.o.tabline, { use_tabline = true }).str")
      local got = vim.tbl_filter(function(word)
        return vim.endswith(word, ".txt")
      end, vim.split(line, "%s+"))
      return #got == count and got
    end)
  end
  nvim.ask("vim.cmd.edit(vim.fn.fnameescape(...))", h.tree .. "/" .. one .. "/x.txt")
  nvim.ask("vim.cmd.edit(...)", h.tree .. "/alone.txt")
  -- by its name alone, which is then what an expression reads as the name of the current file
  nvim.ask("vim.cmd.edit(vim.fn.fnameescape(...))", run)
  same(names(2), { "x.txt", "alone.txt" })
  -- a sibling of the first one's name is listed, and then goes
  local sibling = h.tree .. "/" .. two .. "/x.txt"
  nvim.ask("vim.bo[vim.fn.bufadd(...)].buflisted = true", sibling)
  same(names(3), { one .. "/x.txt", "alone.txt", two .. "/x.txt" })
  nvim.ask("vim.api.nvim_buf_delete(vim.fn.bufadd(...), {})", sibling)
  same(names(2), { "x.txt", "alone.txt" })
  same(vim.fn.readdir(h.canary), {})
end)

-- A tree's .luarc.json can name a plugin of lua_ls, a Lua file of the tree that the server loads and runs. The server
-- asks first whether to trust it, by a window/showMessageRequest whose words hold the plugin's path. Up to its release
-- 3.19.2 it takes either item for a yes, its No too, and writes the path to its file of trusted plugins, so that it
-- never asks again: only an answer of no item refuses.
-- What the config's Neovim keeps for the case: each such request lua_ls makes, with its answer once it has one, taken
-- at the client's own handler, and each choice put to the owner, taken at vim.ui.select, where it gets no answer, as
-- from an owner who is away, until the case makes the choice.
local watch_lua_ls = [[
  local method = "window/showMessageRequest"
  _G.lua_ls = { asked = {}, shown = {} }
  vim.api.nvim_create_autocmd("LspAttach", {
    callback = function(args)
      local client = assert(vim.lsp.get_client_by_id(args.data.client_id))
      if client.name ~= "lua_ls" then
        return
      end
      local handler = client.handlers[method] or vim.lsp.handlers[method]
      client.handlers[method] = function(err, params, ctx)
        local request = { message = params.message }
        table.insert(_G.lua_ls.asked, request)
        local answer, failed = handler(err, params, ctx)
        request.answer = answer
        return answer, failed
      end
      return true
    end,
  })
  vim.ui.select = function(items, opts, choose)
    table.insert(_G.lua_ls.shown, opts and opts.prompt or "")
    _G.lua_ls.choose = function(at)
      choose(items[at], at)
      return items[at]
    end
  end
]]

case("a plugin of lua_ls that the tree names is not loaded, and nobody is asked to trust it", function(s, start_nvim)
  local h = hostile(s)
  local plugin = h.tree .. "/plugin.lua"
  -- allowed to preload no file, lua_ls makes a second request, one that names no plugin
  write(h.tree .. "/.luarc.json", vim.json.encode({ ["runtime.plugin"] = "plugin.lua", ["workspace.maxPreload"] = 0 }))
  write(plugin, ("local file = io.open(%q, 'w')\nif file then\n  file:close()\nend\n"):format(h.canary .. "/plugin"))
  write(h.tree .. "/open.lua", "return 1\n")
  -- the server keeps its log, and its file of trusted plugins beside it, in the folder it is handed: the case's own
  local log = s.root .. "/lua_ls"
  local nvim = start_nvim(h.tree, nil, nil, { LLS_LOG_PATH = log })
  nvim.ask(watch_lua_ls)
  nvim.ask("vim.cmd.edit(...)", h.tree .. "/open.lua")
  ---The first request of lua_ls that names the plugin, or the first that does not, once it is made.
  local function asked(names_plugin)
    return till("a request of lua_ls that names " .. (names_plugin and "the" or "no") .. " plugin", function()
      for _, request in ipairs(nvim.ask("return _G.lua_ls.asked")) do
        if (request.message:find(plugin, 1, true) ~= nil) == names_plugin then
          return request
        end
      end
    end)
  end
  ---The choices put to the owner that begin with the words of that request.
  local function shown(request)
    return vim.tbl_filter(function(prompt)
      return vim.startswith(prompt, request.message)
    end, nvim.ask("return _G.lua_ls.shown"))
  end
  same(shown(asked(true)), {})
  local answer = till("an answer to the request that names the plugin", function()
    return asked(true).answer
  end)
  -- one more turn with the server, which reads an answer and does all that follows from it before it reads on
  nvim.ask([[
    local client = vim.lsp.get_clients({ name = "lua_ls" })[1]
    local at = vim.lsp.util.make_position_params(0, client.offset_encoding)
    assert(client:request_sync("textDocument/hover", at, 5000))
  ]])
  same({ answer, h.written("plugin") }, { vim.NIL, false })
  -- its log is in the folder, so its file of trusted plugins would be there too
  local kept = vim.fn.readdir(log)
  same({ vim.list_contains(kept, "service.log"), vim.list_contains(kept, "trusted") }, { true, false })
  -- a request that names no plugin is put to the owner, as it was
  same(#shown(asked(false)), 1)
  -- and what the owner chooses there is the answer the server gets
  local chosen = nvim.ask("return _G.lua_ls.choose(1)")
  same(type(chosen.title), "string")
  local got = till("the answer to the request that names no plugin", function()
    return asked(false).answer
  end)
  same(got, chosen)
end)

-- A modeline is a line near a file's start or its end that names options, and Neovim sets them as it reads the file
-- in. That is no code of the tree, and a setting the tree chooses all the same, one of Neovim as a whole among them,
-- which then stays for that Neovim's whole life. So the config reads no modeline, in no file.
-- Each buffer has a modeline option of its own. A file opened after the start gets a new buffer, and the file a Neovim
-- is started on is read into the buffer that was there as the config loaded: the case opens its file both ways.
case("a modeline sets nothing, in a file opened by :edit and in one a Neovim is started on", function(s, start_nvim)
  local h = hostile(s)
  -- report is one option for the whole of a Neovim
  local file, line = h.tree .. "/notes.txt", "vim: set report=37:"
  write(file, "notes\n" .. line .. "\n")
  -- the file that is open, with its last line
  local open = "return { vim.api.nvim_buf_get_name(0), vim.api.nvim_buf_get_lines(0, -2, -1, false)[1] }"
  -- what the line would set, and whether the buffer of the file reads such a line
  local options = "return { report = vim.o.report, modeline = vim.bo.modeline }"
  local nvim = start_nvim(h.tree)
  local was = nvim.ask("return vim.o.report")
  nvim.ask("vim.cmd.edit(...)", file)
  same(nvim.ask(open), { file, line })
  same(nvim.ask(options), { report = was, modeline = false })
  -- the second one listens at a socket of its own
  s.sock = s.root .. "/started-on.sock"
  local started_on = start_nvim(h.tree, nil, file)
  same(started_on.ask(open), { file, line })
  same(started_on.ask(options), { report = was, modeline = false })
end)

-- Neovim tells a file's type by its path first, and its own rule for a path that holds /etc/modutils/, below whatever
-- folder, expands the path, which runs a command between backticks. A plugin asks for a type by a text of a file, or
-- by a name in a list, so nobody has to open a file of such a path. The command of these cases is as short as a name
-- can hold, with no slash: it has a shell read a script of the working folder, which is tree/.
---A name below etc/modutils/ that runs a script of the tree, which writes the canary of that name.
local function modutils(h, canary)
  write(h.tree .. "/script", (": > '%s'\n"):format(h.canary .. "/" .. canary))
  return "etc/modutils/`sh<script`"
end

-- render-markdown.nvim asks for the type of a code fence by its language, for the icon it puts before the language.
case("a code fence whose language is a path that holds a command is drawn, and runs none of it", function(s, start_nvim)
  local h = hostile(s)
  local language = "x/" .. modutils(h, "fence")
  write(h.tree .. "/README.md", "# Notes\n\n~~~" .. language .. "\ncode\n~~~\n")
  -- with a screen, as the fence is drawn there
  local nvim = start_nvim(h.tree, 200, "README.md")
  till("the language of the fence as render-markdown.nvim draws it", function()
    local drawn = nvim.ask([[
      local ns, out = vim.api.nvim_get_namespaces()["render-markdown.nvim"], {}
      for _, mark in ipairs(ns and vim.api.nvim_buf_get_extmarks(0, ns, 0, -1, { details = true }) or {}) do
        for _, chunk in ipairs(mark[4].virt_text or {}) do
          table.insert(out, chunk[1])
        end
      end
      return table.concat(out, "\n")
    ]])
    return drawn:find(language, 1, true)
  end)
  same(h.written("fence"), false)
end)

-- Snacks' picker asks for the type of each file it lists, for the file's icon.
case("a file whose path holds a command is listed by the files picker, and runs none of it", function(s, start_nvim)
  local h = hostile(s)
  local name = modutils(h, "picker")
  write(h.tree .. "/" .. name, "listed\n")
  local nvim = start_nvim(h.tree, 200)
  nvim.ask("Snacks.picker.files()")
  till("the file in the list of the picker", function()
    local drawn = nvim.ask([[
      local picker = Snacks.picker.get()[1]
      local buf = picker and picker.list.win.buf
      return buf and table.concat(vim.api.nvim_buf_get_lines(buf, 0, -1, false), "\n") or ""
    ]])
    return drawn:find(name, 1, true)
  end)
  same(h.written("picker"), false)
end)

case("a file whose path holds a command is opened, has its type, and runs none of it", function(s, start_nvim)
  local h = hostile(s)
  local name = modutils(h, "opened")
  write(h.tree .. "/" .. name, "opened\n")
  local nvim = start_nvim(h.tree, nil, name)
  local open =
    "return { vim.api.nvim_buf_get_name(0), vim.api.nvim_buf_get_lines(0, 0, -1, false)[1], vim.bo.filetype }"
  same(nvim.ask(open), { h.tree .. "/" .. name, "opened", "modconf" })
  same(h.written("opened"), false)
end)

-- Three ways in are held by their setting alone, with no canary. A .lazy.lua is run only once the owner has trusted
-- it, at a question of Neovim's own that a Neovim with no screen answers by itself, and no shared library is built
-- for a check, neither one named sqlite3 nor one named for a module.

---What the config's Neovim is to be told before its config loads, as Lua, and the variables that tell it: Neovim
---reads a sysinit.vim of a folder that XDG_CONFIG_DIRS names, and reads it before the config of its owner.
local function told(s, lua)
  write(s.root .. "/told/nvim/sysinit.vim", "lua << END\n" .. lua .. "\nEND\n")
  return { XDG_CONFIG_DIRS = s.root .. "/told" }
end

-- lazy.nvim takes a .lazy.lua of the working folder, or of a folder above it, for a spec of plugins, which is code.
case("lazy.nvim is told to read no .lazy.lua of a working folder", function(_, start_nvim)
  local nvim = start_nvim()
  same(nvim.ask("return require('lazy.core.config').options.local_spec"), false)
end)

-- Snacks' picker keeps what it ranks by use in sqlite, and loads that library by the bare name sqlite3 unless its
-- config names a path. A bare name is looked for along paths that are not absolute, the working folder among them.
-- On macOS the config names the system's own by its path, and elsewhere it names none. Snacks asks LuaJIT which
-- system it is on as it picks the library's name, so that is what the second Neovim of the case is told otherwise.
case("Snacks is told the path of the system's sqlite on macOS, and no path elsewhere", function(s, start_nvim)
  local path = "return require('snacks.picker.config').get().db.sqlite3_path"
  same(start_nvim().ask(path), "/usr/lib/libsqlite3.dylib")
  -- the second one listens at a socket of its own
  s.sock = s.root .. "/elsewhere.sock"
  local elsewhere = start_nvim(nil, nil, nil, told(s, 'jit.os = "Linux"'))
  same({ elsewhere.ask("return jit.os"), elsewhere.ask(path) }, { "Linux", vim.NIL })
end)

-- The case of a require no plugin answers holds what the two search paths are once the config has loaded. This one
-- holds from when: they are so at the moment init.lua reaches its starter's line, the require of config.lazy, which
-- is before lazy.nvim and every plugin. Were the entries dropped any later, a require made before that would still
-- look in the working folder.
case("the search paths hold absolute entries alone as init.lua reaches its starter's line", function(s, start_nvim)
  local keep = [[
    local require = require
    function _G.require(name)
      if name == "config.lazy" then
        _G.require = require
        _G.at_starter = { path = package.path, cpath = package.cpath, before_lazy = package.loaded.lazy == nil }
      end
      return require(name)
    end
  ]]
  local at = start_nvim(nil, nil, nil, told(s, keep)).ask("return _G.at_starter")
  -- the line was reached, with nothing of lazy.nvim loaded
  same(type(at) == "table" and at.before_lazy, true)
  for _, name in ipairs({ "path", "cpath" }) do
    same({ #entries(at[name], true) > 0, entries(at[name], false) }, { true, {} })
  end
end)

-- Five names a tree chooses reach a line that Neovim evaluates and are escaped there today, by the plugin or the
-- module that draws them: a branch's name, a file's name and a heading of a file in the status line, a file's name in
-- the tab line, and a file's name in the title. Nothing of the config is changed for them. Each has its case all the
-- same, so that a later release which drops an escape turns a case red.

---Lua that gives a line of the config's Neovim as Neovim evaluates it: an expression the line holds is run.
local evaluated = {
  ["status line"] = "return vim.api.nvim_eval_statusline(vim.o.statusline, { winid = 0 }).str",
  ["tab line"] = "return vim.api.nvim_eval_statusline(vim.o.tabline, { use_tabline = true }).str",
  ["title"] = "return vim.api.nvim_eval_statusline(vim.o.titlestring, {}).str",
}

---Waits until that line of the config's Neovim holds the name as text.
local function drawn_as_text(nvim, line, name)
  till("the name in the " .. line .. ", as text", function()
    return nvim.ask(evaluated[line]):find(name, 1, true)
  end)
end

-- lualine draws the branch of the file's repo, by the name it reads in that repo's HEAD. A clone delivers a branch
-- under a name git takes and under no other, so the branch is made by git itself.
case("a branch whose name is an expression is in the status line as text, and is not run", function(s, start_nvim)
  local h = hostile(s)
  local branch = runs(writes("branch"))
  git(h.tree, "checkout", "-q", "-b", branch)
  write(h.tree .. "/notes.txt", "notes\n")
  -- with a screen, and one wide enough that the line is not cut short
  local nvim = start_nvim(h.tree, 400, "notes.txt")
  drawn_as_text(nvim, "status line", branch)
  same(h.written("branch"), false)
end)

-- LazyVim's status line names the file by its path from the working folder.
case("a file whose name is an expression is in the status line as text, and is not run", function(s, start_nvim)
  local h = hostile(s)
  local name = runs(writes("statusline"))
  write(h.tree .. "/" .. name, "named\n")
  -- with a screen, and one wide enough that the line is not cut short
  local nvim = start_nvim(h.tree, 400, name)
  drawn_as_text(nvim, "status line", name)
  same(h.written("statusline"), false)
end)

-- trouble puts the symbol the cursor is in at the end of that part of the status line, by the name a language server
-- gives it. For Markdown that is the heading, which is text of the file, so no name on the disk is needed for it.
case("a heading that is an expression is in the status line as text, and is not run", function(s, start_nvim)
  local h = hostile(s)
  local heading = runs(writes("heading"))
  write(h.tree .. "/notes.md", "# " .. heading .. "\n\ntext\n")
  -- with a screen, and one wide enough that the line is not cut short
  local nvim = start_nvim(h.tree, 400, "notes.md")
  drawn_as_text(nvim, "status line", heading)
  same(h.written("heading"), false)
end)

-- bufferline cuts a name that is longer than 18 cells, so the file's name is a short expression, as the folders'
-- names are above: it runs the name of the current file, which is as long as it likes.
case("a file whose name is an expression is in the tab line as text, and is not run", function(s, start_nvim)
  local h = hostile(s)
  local name, run = runs("eval(@%)"), writes("tabline")
  write(h.tree .. "/" .. name, "named\n")
  write(h.tree .. "/" .. run, "run\n")
  -- with a screen, so that the tab line is drawn
  local nvim = start_nvim(h.tree, 400)
  nvim.ask("vim.cmd.edit(vim.fn.fnameescape(...))", h.tree .. "/" .. name)
  -- by its name alone, which is then what an expression reads as the name of the current file
  nvim.ask("vim.cmd.edit(vim.fn.fnameescape(...))", run)
  drawn_as_text(nvim, "tab line", name)
  same(h.written("tabline"), false)
end)

-- The herdr module's title names the current file, and Neovim evaluates a title as it does a status line.
case("a file whose name is an expression is in the title as text, and is not run", function(s, start_nvim)
  local h = hostile(s)
  local name = runs(writes("title"))
  write(h.tree .. "/" .. name, "named\n")
  -- with a screen, so that the title is handed to a terminal
  local nvim = start_nvim(h.tree, 400, name)
  drawn_as_text(nvim, "title", name)
  same(h.written("title"), false)
end)

-- Closed and loud. Each fix stands on something, and with that taken away, what the fix guards does not run, nothing
-- falls back to the way the fix replaces, and Neovim says so, once. A case takes it away in its own scratch folder
-- and in its own Neovim, and never in a file of the config: by a config folder of its own, by what its Neovim is told
-- before the config loads, or by a variable it is started with.

---A config folder of a case's own, and the variable that hands it to a Neovim. It is links to each entry of the config
---folder, but for the files the case names by their paths below it: one named false is left out, and one named with
---a text holds that text, whether the config has a file there or not. A folder above such a file is a folder of the
---case's own too, with links in it.
local function own_config(s, files)
  local from, to = vim.fn.stdpath("config"), s.root .. "/config/nvim"
  local function lay(dir)
    vim.fn.mkdir(to .. dir, "p")
    for name in vim.fs.dir(from .. dir) do
      local path = (dir .. "/" .. name):sub(2)
      local above = false
      for named in pairs(files) do
        above = above or vim.startswith(named, path .. "/")
      end
      if above then
        lay("/" .. path)
      elseif files[path] == nil then
        assert(vim.uv.fs_symlink(from .. "/" .. path, to .. "/" .. path))
      end
    end
  end
  lay("")
  for path, text in pairs(files) do
    if text then
      write(to .. "/" .. path, text)
    end
  end
  return { XDG_CONFIG_HOME = s.root .. "/config" }
end

---How often a text holds some words.
local function times(text, words)
  return select(2, text:gsub(vim.pesc(words), ""))
end

---The config's Neovim started in a folder with no screen and left to end by itself, as nvim +qa ends: how it ended,
---what it wrote as it started, and whether lazy.nvim, which loads every plugin, was loaded, as it says in its last act.
---The harness does not start it, as the harness holds of each Neovim it starts that the config has loaded.
local function start_and_end(s, cwd, env)
  local own = { XDG_STATE_HOME = s.root .. "/state", XDG_CACHE_HOME = s.root .. "/cache" }
  local cmd = { vim.v.progpath, "--headless", "+lua io.stdout:write(tostring(package.loaded.lazy ~= nil))", "+qa" }
  local opts = { cwd = cwd, env = vim.tbl_extend("force", own, env), text = true, timeout = 10000 }
  local done = vim.system(cmd, opts):wait()
  return { code = done.code, wrote = done.stderr, lazy = done.stdout }
end

-- init.lua runs lua/harden.lua by its path, as its first statement. A require would look for the file along the two
-- search paths, which are not cleaned yet at that line, and so in the working folder: a harden.lua of the tree.
case("with no lua/harden.lua, init.lua stops with that error and loads no plugin and no file of the tree", function(s)
  local h = hostile(s)
  local canary = ("local file = io.open(%q, 'w')\nif file then\n  file:close()\nend\n"):format(h.canary .. "/harden")
  write(h.tree .. "/harden.lua", canary)
  local nvim = start_and_end(s, h.tree, own_config(s, { ["lua/harden.lua"] = false }))
  same({ nvim.code, times(nvim.wrote, "cannot open " .. s.root .. "/config/nvim/lua/harden.lua") }, { 0, 1 })
  same(nvim.lazy, "false")
  same(h.written("harden"), false)
end)

-- What lua/harden.lua sets holds before any plugin is loaded, so where it cannot be set, no plugin is.
case("with lua/harden.lua in error, init.lua stops with that error and loads no plugin", function(s)
  local env = own_config(s, { ["lua/harden.lua"] = 'error("the error of the case")\n' })
  local nvim = start_and_end(s, s.repo, env)
  same({ nvim.code, times(nvim.wrote, "the error of the case") }, { 0, 1 })
  same(nvim.lazy, "false")
end)

-- Markdown's tools, each of which stands on something of the config folder.

---Programs of a case's own that stand, from then on, before those of their names on PATH of the config's Neovim. Each
---writes down what it is started with, a line for each start, and hands on to the one that was found before it.
---Gives a function that reads what is written down so far.
local function noting(s, nvim, names)
  -- mason puts its folder first on PATH as it is set up, which is otherwise at the first file: after this folder
  nvim.ask("require('lazy').load({ plugins = { 'mason.nvim' } })")
  local seen = s.root .. "/started"
  write(seen, "")
  local script = "#!/bin/sh\necho \"%s $*\" >> '%s'\nexec '%s' \"$@\"\n"
  for _, name in ipairs(names) do
    write(s.root .. "/bin/" .. name, script:format(name, seen, nvim.ask("return vim.fn.exepath(...)", name)))
    vim.uv.fs_chmod(s.root .. "/bin/" .. name, 493)
  end
  nvim.ask("vim.env.PATH = ... .. ':' .. vim.env.PATH", s.root .. "/bin")
  return function()
    return vim.fn.readfile(seen)
  end
end

-- LazyVim lints a moment after a file is read and after a save, and a lint whose linter is not run leaves nothing to
-- wait for. So a linter of the case's own is listed for Markdown after the config's: it counts the lints, and runs a
-- program that does nothing.
local count_lints = [[
  local lint = require("lint")
  _G.lints = 0
  lint.linters.counted = {
    cmd = function()
      _G.lints = _G.lints + 1
      return "true"
    end,
    append_fname = false,
    parser = function()
      return {}
    end,
  }
  table.insert(lint.linters_by_ft.markdown, "counted")
]]

---Waits for a lint after that many, and for each linter it started to have ended. Gives how many lints ran by then.
local function linted(nvim, after)
  return till("a lint after " .. after, function()
    local ran, running = unpack(nvim.ask("return { _G.lints, #require('lint').get_running() }"))
    return ran > after and running == 0 and ran
  end)
end

---The notices the config's Neovim has shown so far whose text holds those words. A notice raised while the config
---loads is kept by LazyVim for the plugin that shows notices, and where that plugin takes more than half a second to
---come, Neovim puts the notice among its messages instead: so each line of those is looked at too.
local function notices(nvim, words)
  return nvim.ask(
    [[
      local words, out = ..., {}
      for _, message in ipairs(require("noice.message.manager").get({ event = "notify" }, { history = true })) do
        table.insert(out, message:content())
      end
      vim.list_extend(out, vim.split(vim.fn.execute("messages"), "\n"))
      return vim.tbl_filter(function(text)
        return text:find(words, 1, true) ~= nil
      end, out)
    ]],
    words
  )
end

---Waits for a notice that holds those words, as one raised while the config loads is shown a moment after the start,
---and gives how many hold them then.
local function noticed(nvim, words)
  return #till("a notice that holds " .. words, function()
    local said = notices(nvim, words)
    return #said > 0 and said
  end)
end

-- markdownlint stands on the shared rules, which each run of it names by --config. With that file missing it is not
-- run at all, for a lint or at a save, so it falls back to no rules of its own and to none that it finds. The rules
-- of the case's config folder are a link to the config's, and the link goes while the Neovim runs.
case("with the shared rules missing, markdownlint is not run, and one notice names the file", function(s, start_nvim)
  write(s.repo .. "/notes.md", notes)
  write(s.repo .. "/more.md", notes)
  local nvim = start_nvim(s.repo, nil, nil, own_config(s, {}))
  local rules = s.root .. "/config/nvim/.markdownlint-cli2.yaml"
  local started = noting(s, nvim, { "markdownlint-cli2" })
  nvim.ask(count_lints)
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/notes.md")
  -- with the rules there it is run, and marks the file
  same(marks(nvim), { "3 MD012", "4 MD012" })
  local lints, had = linted(nvim, 0), started()
  same(#had > 0, true)
  -- the rules go, and then comes a save, which formats a file that has such marks, and the lint after a save
  assert(vim.uv.fs_unlink(rules))
  nvim.ask("vim.cmd.write()")
  lints = linted(nvim, lints)
  same(read(s.repo .. "/notes.md"), notes)
  same(started(), had)
  same(#notices(nvim, rules), 1)
  -- a second file with its lint, and a second save with its own
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/more.md")
  lints = linted(nvim, lints)
  nvim.ask("vim.cmd.write()")
  linted(nvim, lints)
  same({ started(), #notices(nvim, rules) }, { had, 1 })
end)

-- The linter's shell stands on the config folder it goes to: it becomes markdownlint-cli2 there alone, and where it
-- cannot go it runs nothing, in the working folder least of all. The shared rules lie in that folder, so the config's
-- own lint then starts no shell, and says that the rules are missing. nvim-lint asked by itself asks no condition
-- first: the shell is started, and ends at its cd.
case("with the config folder gone, the linter's shell runs nothing, and one notice says so", function(s, start_nvim)
  write(s.repo .. "/notes.md", notes)
  write(s.repo .. "/more.md", notes)
  local nvim = start_nvim(s.repo, nil, nil, own_config(s, {}))
  local rules = s.root .. "/config/nvim/.markdownlint-cli2.yaml"
  local started = noting(s, nvim, { "markdownlint-cli2" })
  nvim.ask(count_lints)
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/notes.md")
  -- with the folder there the shell becomes the linter, which marks the file
  same(marks(nvim), { "3 MD012", "4 MD012" })
  local lints, had = linted(nvim, 0), started()
  same(#had > 0, true)
  -- the folder goes, the case's own, to another name
  assert(vim.uv.fs_rename(s.root .. "/config/nvim", s.root .. "/config/gone"))
  local shell = "require('lint').try_lint('markdownlint-cli2') return require('lint').get_running()"
  same(nvim.ask(shell), { "markdownlint-cli2" })
  till("the shell to end", function()
    return #nvim.ask("return require('lint').get_running()") == 0
  end)
  same(started(), had)
  -- the config's own lint, of a second file and after a save
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/more.md")
  lints = linted(nvim, lints)
  same({ started(), #notices(nvim, rules) }, { had, 1 })
  nvim.ask("vim.cmd.write()")
  linted(nvim, lints)
  same({ started(), #notices(nvim, rules) }, { had, 1 })
end)

-- markdown-toc stands on the config folder alone: it reads no rules, and is started there so that node, a shim of
-- mise, reads no config of the tree. With the folder gone it is not run, in the tree least of all.
case("with the config folder gone, markdown-toc is not run, and one notice names the folder", function(s, start_nvim)
  local toc = "# Notes\n\n<!-- toc -->\n\n## One\n\n## Two\n"
  write(s.repo .. "/toc.md", toc)
  write(s.repo .. "/more.md", toc)
  local nvim = start_nvim(s.repo, nil, nil, own_config(s, {}))
  local dir = s.root .. "/config/nvim"
  local started = noting(s, nvim, { "markdown-toc" })
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/toc.md")
  nvim.ask("vim.cmd.write()")
  -- with the folder there it is run, and fills the toc
  same(read(s.repo .. "/toc.md"):find("- [One](#one)", 1, true) ~= nil, true)
  local had = started()
  same(#had, 1)
  -- the folder goes, the case's own, to another name, and a second file is saved twice
  assert(vim.uv.fs_rename(dir, s.root .. "/config/gone"))
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/more.md")
  nvim.ask("vim.cmd.write()")
  same({ read(s.repo .. "/more.md"), started() }, { toc, had })
  local said = notices(nvim, "markdown-toc")
  same({ #said, times(said[1] or "", dir) }, { 1, 1 })
  nvim.ask("vim.cmd.write()")
  same({ started(), #notices(nvim, "markdown-toc") }, { had, 1 })
end)

-- The linter's shell stands on a markdownlint-cli2 on PATH besides. With none there the shell ends with 127, and
-- writes nothing that nvim-lint takes for a finding or for an error: so the config says it, before a lint.
case("with no markdownlint-cli2 on PATH, Markdown is not linted, and one notice says so", function(s, start_nvim)
  write(s.repo .. "/notes.md", notes)
  write(s.repo .. "/more.md", notes)
  local nvim = start_nvim(s.repo)
  nvim.ask(count_lints)
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/notes.md")
  -- with one there, which is mason's once a file is open, the file is marked
  same(marks(nvim), { "3 MD012", "4 MD012" })
  local lints = linted(nvim, 0)
  -- each folder that holds one goes from PATH
  local off_path = [[
    local kept = {}
    for _, dir in ipairs(vim.split(vim.env.PATH, ":", { plain = true })) do
      if vim.fn.executable(dir .. "/markdownlint-cli2") == 0 then
        table.insert(kept, dir)
      end
    end
    vim.env.PATH = table.concat(kept, ":")
    return vim.fn.executable("markdownlint-cli2")
  ]]
  same(nvim.ask(off_path), 0)
  -- a second file with its lint, and a save with its own
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/more.md")
  lints = linted(nvim, lints)
  same({ nvim.ask("return vim.diagnostic.get(0)"), #notices(nvim, "markdownlint-cli2") }, { {}, 1 })
  nvim.ask("vim.cmd.write()")
  linted(nvim, lints)
  same(#notices(nvim, "markdownlint-cli2"), 1)
end)

-- Snacks loads sqlite by the path the config names, and with a path named it tries no other name. The system's
-- library cannot be taken from a Mac, so the Neovim of the case is told, before its config loads, that the load of
-- that path fails, and keeps each name a library is asked for by.
case("with the system's sqlite not loading, no other name is tried, and one notice says so", function(s, start_nvim)
  local path = "/usr/lib/libsqlite3.dylib"
  local keep = [[
    local ffi = require("ffi")
    local load = ffi.load
    _G.asked = {}
    function ffi.load(name, ...)
      table.insert(_G.asked, name)
      if name == "/usr/lib/libsqlite3.dylib" then
        error("the error of the case")
      end
      return load(name, ...)
    end
  ]]
  local nvim = start_nvim(nil, nil, nil, told(s, keep))
  -- Snacks opens what it ranks by use at the first picker that ranks so, by this function
  local at_start, at_picker = unpack(nvim.ask([[
    local before = #_G.asked
    require("snacks.picker.core.frecency").new()
    return { vim.list_slice(_G.asked, 1, before), vim.list_slice(_G.asked, before + 1) }
  ]]))
  -- the config tries the load once as it starts, and the picker once more, each by that path alone
  same({ at_start, at_picker }, { { path }, { path } })
  same(noticed(nvim, path), 1)
end)

-- The fix of the root's name wraps the first component of lualine's section c, which is LazyVim's own for the root of
-- a file, so it stands on that order. With another component first the wrap would land on that one, and the root's
-- name go into the status line as it is. The other component is a plugin file of the case's own config folder, read
-- before plugins/harden.lua, and the root is the folder of the case above, named as an expression.
case("with another component before the root's, lualine is not set up, and one error says so", function(s, start_nvim)
  local h = hostile(s)
  local root = runs(writes("statusline"))
  write(h.tree .. "/" .. root .. "/lua/.keep", "")
  write(h.tree .. "/" .. root .. "/under.txt", "under\n")
  local first = [[
    return {
      {
        "nvim-lualine/lualine.nvim",
        opts = function(_, opts)
          table.insert(opts.sections.lualine_c, 1, {
            function()
              return "first"
            end,
          })
        end,
      },
    }
  ]]
  -- LazyVim keeps the notices of a start for Noice for half a second. When the start takes longer than that Neovim
  -- shows the error itself, and as it has many lines it waits for a key, with no ask answered until one comes. So the
  -- Neovim of the case gives itself that key.
  local go_on = [[
    vim.uv.new_timer():start(0, 50, function()
      if vim.api.nvim_get_mode().mode:sub(1, 1) == "r" then
        vim.api.nvim_input("<CR>")
      end
    end)
  ]]
  local env = vim.tbl_extend("error", own_config(s, { ["lua/plugins/another.lua"] = first }), told(s, go_on))
  -- with a screen, which draws a status line by itself
  local nvim = start_nvim(h.tree, 400, root .. "/under.txt", env)
  -- the error names what it looked at, once
  same(noticed(nvim, "lualine's section c"), 1)
  -- the status line as Neovim draws it holds nothing, the root's name least of all
  same(nvim.ask(evaluated["status line"]):find("%S"), nil)
  same(h.written("statusline"), false)
  -- a second file
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  same({ nvim.ask(evaluated["status line"]):find("%S"), #notices(nvim, "lualine's section c") }, { nil, 1 })
end)

-- The fix of bufferline's prefix wraps the function that makes it, component of bufferline.duplicates, so it stands
-- on that function being there as the config's opts are asked for. With none there, nothing can be wrapped, and the
-- prefix is turned off instead, by bufferline's own option. A plugin file of the case's own config folder, read
-- before plugins/harden.lua, takes the function out of the module, and one read after it puts it back, as the
-- bufferline that is installed asks for it at each render: what is put back is bufferline's own, which escapes
-- nothing. The folders and the file are those of the case of a folder's name above.
case("with no function of bufferline's to wrap, no prefix is drawn, and one notice says so", function(s, start_nvim)
  local h = hostile(s)
  local one, two = "%{eval(@%)}", "%{+eval(@%)}"
  local run = writes("tabline")
  write(h.tree .. "/" .. one .. "/x.txt", "one\n")
  write(h.tree .. "/" .. two .. "/x.txt", "two\n")
  write(h.tree .. "/" .. run, "run\n")
  local take = [[
    return {
      {
        "akinsho/bufferline.nvim",
        opts = function()
          local duplicates = require("bufferline.duplicates")
          _G.component = duplicates.component
          duplicates.component = nil
        end,
      },
    }
  ]]
  local put_back = [[
    return {
      {
        "akinsho/bufferline.nvim",
        opts = function()
          require("bufferline.duplicates").component = _G.component
        end,
      },
    }
  ]]
  local env = own_config(s, { ["lua/plugins/a.lua"] = take, ["lua/plugins/z.lua"] = put_back })
  -- with a screen, so that the tab line is drawn
  local nvim = start_nvim(h.tree, 400, nil, env)
  same(noticed(nvim, "bufferline"), 1)
  nvim.ask("vim.cmd.edit(vim.fn.fnameescape(...))", h.tree .. "/" .. one .. "/x.txt")
  nvim.ask("vim.bo[vim.fn.bufadd(...)].buflisted = true", h.tree .. "/" .. two .. "/x.txt")
  -- by its name alone, which is then what an expression reads as the name of the current file
  nvim.ask("vim.cmd.edit(vim.fn.fnameescape(...))", run)
  -- the two buffers that share a name, each drawn by that name alone
  local names = till("a tab line of two names", function()
    local got = vim.tbl_filter(function(word)
      return vim.endswith(word, ".txt")
    end, vim.split(nvim.ask(evaluated["tab line"]), "%s+"))
    return #got == 2 and got
  end)
  same(names, { "x.txt", "x.txt" })
  same({ vim.fn.readdir(h.canary), #notices(nvim, "bufferline") }, { {}, 1 })
end)

-- The request of lua_ls to trust a plugin is known by its words, so the fix stands on those. They are the server's,
-- in its language, which is English unless LLS_LOCALE or its own --locale names another: no file of a tree does. In
-- Portuguese the words are not the ones the config knows. The request is the one lua_ls makes as a warning, so a
-- warning in words that are not known is dismissed as that one is, and never shown.
case("with lua_ls in another language, its request is dismissed, and one notice says so", function(s, start_nvim)
  local h = hostile(s)
  local plugin = h.tree .. "/plugin.lua"
  write(h.tree .. "/.luarc.json", vim.json.encode({ ["runtime.plugin"] = "plugin.lua" }))
  write(plugin, ("local file = io.open(%q, 'w')\nif file then\n  file:close()\nend\n"):format(h.canary .. "/plugin"))
  write(h.tree .. "/open.lua", "return 1\n")
  -- the server keeps its log, and its file of trusted plugins beside it, in the folder it is handed: the case's own
  local log = s.root .. "/lua_ls"
  local nvim = start_nvim(h.tree, nil, nil, { LLS_LOG_PATH = log, LLS_LOCALE = "pt-br" })
  nvim.ask(watch_lua_ls)
  nvim.ask("vim.cmd.edit(...)", h.tree .. "/open.lua")
  ---The requests of lua_ls so far that name the plugin.
  local function asked()
    return vim.tbl_filter(function(request)
      return request.message:find(plugin, 1, true) ~= nil
    end, nvim.ask("return _G.lua_ls.asked"))
  end
  local request = till("a request of lua_ls that names the plugin", function()
    return asked()[1]
  end)
  same(request.message:find("load the plugin", 1, true), nil)
  -- answered with no item as it came, and not put to the owner
  local shown = vim.tbl_filter(function(prompt)
    return vim.startswith(prompt, request.message)
  end, nvim.ask("return _G.lua_ls.shown"))
  same({ request.answer, shown }, { vim.NIL, {} })
  -- one more turn with the server, which reads an answer and does all that follows from it before it reads on
  nvim.ask([[
    local client = vim.lsp.get_clients({ name = "lua_ls" })[1]
    local at = vim.lsp.util.make_position_params(0, client.offset_encoding)
    assert(client:request_sync("textDocument/hover", at, 5000))
  ]])
  same({ h.written("plugin"), vim.list_contains(vim.fn.readdir(log), "trusted") }, { false, false })
  local said = "in words this config does not know"
  same(#notices(nvim, said), 1)
  -- the same request once more, handed to the client's handler as the server's own was: the server makes it anew
  -- each time it is started in the tree
  nvim.ask(
    [[
      local client = vim.lsp.get_clients({ name = "lua_ls" })[1]
      local method = "window/showMessageRequest"
      local warning = vim.lsp.protocol.MessageType.Warning
      client.handlers[method](nil, { type = warning, message = ... }, { method = method, client_id = client.id })
    ]],
    request.message
  )
  same({ #asked(), #notices(nvim, said) }, { 2, 1 })
end)

-- In the words the config knows, that request is dismissed and nothing is said. The two dismissals lie one behind the
-- other: with the known words not found, the request would be dismissed all the same, as a warning in words that are
-- not known, and each tree that names a plugin would then bring a notice with the request's words before the owner.
case("the request of lua_ls in the words the config knows is dismissed, and no notice comes", function(s, start_nvim)
  local h = hostile(s)
  local plugin = h.tree .. "/plugin.lua"
  write(h.tree .. "/.luarc.json", vim.json.encode({ ["runtime.plugin"] = "plugin.lua" }))
  write(plugin, "return {}\n")
  write(h.tree .. "/open.lua", "return 1\n")
  -- the server keeps its file of trusted plugins in the folder it is handed: the case's own, so it asks each time
  local nvim = start_nvim(h.tree, nil, nil, { LLS_LOG_PATH = s.root .. "/lua_ls" })
  nvim.ask(watch_lua_ls)
  nvim.ask("vim.cmd.edit(...)", h.tree .. "/open.lua")
  -- the request that names the plugin, once it has its answer: a notice of it would have come before that
  local request = till("an answer to the request of lua_ls that names the plugin", function()
    for _, asked in ipairs(nvim.ask("return _G.lua_ls.asked")) do
      if asked.message:find(plugin, 1, true) and asked.answer then
        return asked
      end
    end
  end)
  same(request.answer, vim.NIL)
  same(notices(nvim, plugin), {})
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

---The file a command is for a program started in cwd: by its path, or the first of that name along that PATH.
local function program(command, cwd, path)
  local function from(dir)
    return dir:sub(1, 1) == "/" and dir or vim.fs.joinpath(cwd, dir)
  end
  if command:find("/", 1, true) then
    return vim.uv.fs_realpath(from(command))
  end
  for _, dir in ipairs(vim.split(path, ":", { plain = true })) do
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
  -- the config's Neovim starts them, so by its PATH
  local path = nvim.ask("return vim.env.PATH")
  for _, ft in ipairs(types) do
    for _, tool in ipairs(asked(ft)) do
      local file = program(tool.command, tool.cwd, path)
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
