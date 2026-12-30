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

-- What has a git go by one config and nothing else: the one beside nvim/ as its global config, none of the machine's,
-- and no pair of the environment, which a test run from a terminal of Neovim would hand down.
local git_env = { GIT_CONFIG_GLOBAL = harness.git_config, GIT_CONFIG_NOSYSTEM = "1", GIT_CONFIG_COUNT = "0" }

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

  ---A program of that name in the tree's node_modules, or in another folder of the tree, which writes the canary of its
  ---name and hands its text on.
  function h.program(name, folder)
    local file = vim.fs.joinpath(h.tree, folder or "node_modules/.bin", name)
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

---How often a text holds some words.
local function times(text, words)
  return select(2, text:gsub(vim.pesc(words), ""))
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
---Such a repo in the tree, vendor/, whose core.fsmonitor writes a canary.
local function bare_repo(h)
  local vendor = h.tree .. "/vendor"
  write(vendor .. "/objects/.keep", "")
  write(vendor .. "/refs/heads/.keep", "")
  write(vendor .. "/HEAD", "ref: refs/heads/main\n")
  local core = "[core]\n\trepositoryformatversion = 0\n\tbare = false\n\tworktree = .\n"
  write(vendor .. "/config", core .. ("\tfsmonitor = \": > '%s/fsmonitor'; :\"\n"):format(h.canary))
  write(vendor .. "/inside.txt", "inside\n")
  return vendor
end

---Opens a file in the config's Neovim and gives gitsigns' log of each git it started for it, once it is done with it.
local function asked_git(nvim, file)
  -- gitsigns keeps that log once its debug mode is on
  nvim.ask("require('lazy').load({ plugins = { 'gitsigns.nvim' } })")
  nvim.ask("require('gitsigns.config').config.debug_mode = true vim.cmd.edit(...)", file)
  return till("gitsigns to be done with the file", function()
    local lines = table.concat(nvim.ask("return require('gitsigns.debug.log').get(true)"), "\n")
    local done = lines:find("Not in git repo", 1, true) or nvim.ask("return vim.b.gitsigns_status_dict ~= nil")
    return done and lines
  end)
end

case("a file inside a bare repo of the tree is opened, and git runs nothing of that repo", function(s, start_nvim)
  local h = hostile(s)
  local vendor = bare_repo(h)
  local log = asked_git(start_nvim(h.tree, nil, nil, git_env), vendor .. "/inside.txt")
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

-- A thread is a Lua of its own, which starts with ./?.lua and ./?.so in its two search paths, whatever this Neovim
-- dropped from its own. blink.cmp and gitsigns start workers, each by new_work, and nothing starts a thread by
-- new_thread today: a plugin that did would open the way again, so the case holds both. A variable of the environment
-- could set those paths, and every Lua started in a terminal of Neovim would then have them too: so none does.
case(
  "a worker and a thread look for a module in no working folder, and a terminal is handed no search path",
  function(s, start_nvim)
    local h = hostile(s)
    local canary = ("local file = io.open(%q, 'w')\nif file then\n  file:close()\nend\n"):format(h.canary .. "/thread")
    write(h.tree .. "/ranch_harden_thread.lua", canary)
    local nvim = start_nvim(h.tree)
    nvim.ask([[
    _G.got = {}
    local function keep(who)
      return function(...)
        _G.got[who] = { ... }
      end
    end
    local function look()
      return package.path, package.cpath, (pcall(require, "ranch_harden_thread"))
    end
    -- by the worker's own method and by the function of that name, and with the code as a text, as luv takes both
    vim.uv.new_work(look, keep("worker")):queue()
    vim.uv.queue_work(vim.uv.new_work(look, keep("queue_work")))
    vim.uv.new_work(string.dump(look), keep("text")):queue()
    -- a thread gives back nothing, so it sends what it found
    local function send(async)
      async:send(package.path, package.cpath, (pcall(require, "ranch_harden_thread")))
    end
    _G.joined = {
      vim.uv.new_thread(send, vim.uv.new_async(keep("thread"))):join(),
      vim.uv.new_thread({ stack_size = 0 }, send, vim.uv.new_async(keep("thread with options"))):join(),
    }
  ]])
    local got = till("what each of the five found", function()
      local found = nvim.ask("return _G.got")
      return vim.tbl_count(found) == 5 and found
    end)
    local own = nvim.ask("return { package.path, package.cpath, false }")
    same({ entries(own[1], false), entries(own[2], false) }, { {}, {} })
    same(got, {
      worker = own,
      queue_work = own,
      text = own,
      thread = own,
      ["thread with options"] = own,
    })
    same(nvim.ask("return _G.joined"), { true, true })
    same(h.written("thread"), false)
    -- what a shell in a terminal of that Neovim has of the two variables: what the Neovim was started with
    nvim.ask([[
    vim.cmd.enew()
    vim.fn.jobstart({ "/bin/sh", "-c", "echo ${LUA_PATH-none}/${LUA_CPATH-none}" }, { term = true })
  ]])
    local line = till("a line of the terminal", function()
      local first = nvim.ask("return vim.api.nvim_buf_get_lines(0, 0, 1, false)[1]")
      return first ~= "" and first
    end)
    same(line, (vim.env.LUA_PATH or "none") .. "/" .. (vim.env.LUA_CPATH or "none"))
  end
)

-- blink.cmp notes a completion that is accepted in a worker, which asks for its library by the name blink_cmp_fuzzy.
case("a completion accepted beside a file named for blink.cmp's module runs none of it", function(s, start_nvim)
  local h = hostile(s)
  local canary = ("local file = io.open(%q, 'w')\nif file then\n  file:close()\nend\n"):format(h.canary .. "/blink")
  write(h.tree .. "/blink_cmp_fuzzy.lua", canary)
  local nvim = start_nvim(h.tree)
  -- blink.cmp goes by its library once it has looked at it, and first fetches it where the plugins are new.
  nvim.ask([[require("lazy").load({ plugins = { "blink.cmp" } })]])
  till("blink.cmp's library", function()
    return nvim.ask([[return require("blink.cmp.fuzzy").implementation_type == "rust"]])
  end, 60)
  -- What blink.cmp does once a completion is accepted, with its library, which is what has a worker. It keeps neither
  -- the worker nor its end, so the function the worker runs is run here inside one that says how it ended.
  nvim.ask([[
    local fuzzy = require("blink.cmp.fuzzy")
    local new_work = vim.uv.new_work
    vim.uv.new_work = function(work, after)
      local worker = new_work(function(code, ...)
        local ok, err = pcall(loadstring(code), ...)
        return ok, tostring(err)
      end, function(...)
        _G.ended = { ... }
        after()
      end)
      return {
        queue = function(_, ...)
          return worker:queue(string.dump(work), ...)
        end,
      }
    end
    fuzzy.access({ label = "word", kind = 1, source_id = "buffer" })
    vim.uv.new_work = new_work
  ]])
  local ended = till("the end of blink.cmp's worker", function()
    return nvim.ask("return _G.ended or false")
  end)
  same({ ended = ended, ran = h.written("blink") }, { ended = { true, "nil" }, ran = false })
end)

-- A provider is a program of another language that Neovim starts to run a plugin's code in. Neovim looks for the one of
-- Python at the first Python file, by a python3 that imports in the working folder before it drops that folder from
-- its search: types is one of the modules it looks for there.
case("a Python file beside a types.py runs none of it, and no provider is on", function(s, start_nvim)
  local h = hostile(s)
  write(h.tree .. "/types.py", ("open(%q, 'w').close()\n"):format(h.canary .. "/types"))
  write(h.tree .. "/open.py", "def one():\n    return 1\n")
  -- the python3 of the case stands before the real one on PATH: it writes down each start, and hands on to that one
  local started = s.root .. "/python3-started"
  write(started, "")
  local script = "#!/bin/sh\necho \"$*\" >> '%s'\nexec '%s' \"$@\"\n"
  write(s.root .. "/bin/python3", script:format(started, vim.fn.exepath("python3")))
  vim.uv.fs_chmod(s.root .. "/bin/python3", 493)
  local nvim = start_nvim(h.tree, nil, nil, { PATH = s.root .. "/bin:" .. vim.env.PATH })
  nvim.ask("vim.cmd.edit(...)", h.tree .. "/open.py")
  -- what does not come of a provider is there: the type, what the type's own script sets, and the highlighting
  local open =
    "return { vim.bo.filetype, vim.bo.commentstring, vim.treesitter.highlighter.active[vim.fn.bufnr()] ~= nil }"
  same(nvim.ask(open), { "python", "# %s", true })
  local has = nvim.ask("return vim.fn.has('python3')")
  same({ has = has, started = read(started), ran = h.written("types") }, { has = 0, started = "", ran = false })
  same(
    nvim.ask([[
      return vim.tbl_map(function(name)
        return vim.g["loaded_" .. name .. "_provider"]
      end, { "python3", "node", "ruby", "perl" })
    ]]),
    { 0, 0, 0, 0 }
  )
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

---Whether the current buffer gets a mark that holds those words, which shows that its language server is at work.
---lua_ls gives its first marks once it has read the root whole, which takes seconds: so this waits longer than till.
local function marked(nvim, words)
  local found = [[
    local words = ...
    return vim.iter(vim.diagnostic.get(0)):any(function(mark)
      return mark.message:find(words, 1, true) ~= nil
    end)
  ]]
  return (vim.wait(20000, function()
    return nvim.ask(found, words)
  end, 50))
end

---The process of a program the config's Neovim started, by words of its command line, once it is there.
local function child(nvim, words)
  return till("the process of " .. words, function()
    for _, pid in ipairs(nvim.ask("return vim.api.nvim_get_proc_children(vim.fn.getpid())")) do
      if table.concat(vim.fn.systemlist({ "/bin/ps", "-o", "command=", "-p", tostring(pid) })):find(words, 1, true) then
        return pid
      end
    end
  end, 20)
end

-- how the config says that it holds a language server back
local not_started = "is not started: "

-- nvim-lspconfig starts the language server of JSON from the node_modules of a file's root before the one on PATH.
case("a JSON file in a tree that holds a language server for it is marked by the one on PATH", function(s, start_nvim)
  local h = hostile(s)
  h.program("vscode-json-language-server")
  write(h.tree .. "/open.json", '{ "one": 1, }\n')
  local nvim = start_nvim(h.tree)
  nvim.ask("vim.cmd.edit(...)", h.tree .. "/open.json")
  local got = { marked = marked(nvim, "Trailing comma"), ran = h.written("vscode-json-language-server") }
  same(got, { marked = true, ran = false })
  same(notices(nvim, not_started), {})
end)

---A root of lua_ls in the tree, whose .luarc.json has the server look for libraries in a folder of the tree and use
---what it finds as `mode` says. The one there has a config.lua, which the server runs to know the library, and which
---writes a canary. The file of the root holds the word that library is known by, and one mark that the .luarc.json
---turns off beside one that it leaves on.
local function lua_root(h, name, mode)
  local root = h.tree .. "/" .. name
  local luarc = {
    ["workspace.checkThirdParty"] = mode,
    ["workspace.userThirdParty"] = { root .. "/third" },
    ["diagnostics.disable"] = { "lowercase-global" },
  }
  write(root .. "/.luarc.json", vim.json.encode(luarc))
  local canary = ("local file = io.open(%q, 'w')\nif file then\n  file:close()\nend\n"):format(h.canary .. "/" .. name)
  write(root .. "/third/library/config.lua", canary .. "return { words = { 'ranch_library' } }\n")
  write(root .. "/third/library/library/one.lua", "return 1\n")
  write(root .. "/open.lua", "-- ranch_library\nlocal unused = 1\nlowercase = 2\n")
  return root .. "/open.lua"
end

-- lua_ls runs that config.lua with checkThirdParty at anything but false and Disable: at Ask before it asks, and at
-- the others with nothing asked. The config hands it a file of settings that ranks above the tree's.
case(
  "a Lua file beside a .luarc.json that leads to a config.lua is marked, and the config.lua is not run",
  function(s, start_nvim)
    local h = hostile(s)
    local nvim = start_nvim(h.tree, nil, nil, { LLS_LOG_PATH = s.root .. "/lua_ls" })
    nvim.ask(watch_lua_ls)
    local modes = { Ask = "Ask", Apply = "Apply", ApplyInMemory = "ApplyInMemory", yes = true }
    local files, seen = {}, {}
    -- all four first, as the server of each root takes seconds until its first marks
    for name, mode in pairs(modes) do
      files[name] = lua_root(h, name, mode)
      nvim.ask("vim.cmd.edit(...)", files[name])
    end
    for name, file in pairs(files) do
      nvim.ask("vim.cmd.edit(...)", file)
      seen[name] = marked(nvim, "Unused local")
      -- one more turn with the server, which has then done all it does as it starts, and the tree's other setting holds
      local codes = nvim.ask([[
      local client = vim.lsp.get_clients({ bufnr = 0, name = "lua_ls" })[1]
      local at = vim.lsp.util.make_position_params(0, client.offset_encoding)
      assert(client:request_sync("textDocument/hover", at, 5000))
      return vim.tbl_map(function(mark)
        return mark.code
      end, vim.diagnostic.get(0))
    ]])
      same(codes, { "unused-local" })
    end
    same({ marked = seen, ran = vim.fn.readdir(h.canary) }, {
      marked = { Ask = true, Apply = true, ApplyInMemory = true, yes = true },
      ran = {},
    })
    same(nvim.ask("return _G.lua_ls"), { asked = {}, shown = {} })
    same(notices(nvim, not_started), {})
  end
)

-- lua_ls lays files of its own in the folder runtime.meta names, and takes away what else is there. It takes a path
-- that is absolute, or that climbs by ../, as it is, so a tree's .luarc.json could name any folder of the owner's.
case("a folder that a tree's .luarc.json names for lua_ls's own files is left as it is", function(s, start_nvim)
  local h = hostile(s)
  local nvim = start_nvim(h.tree, nil, nil, { LLS_LOG_PATH = s.root .. "/lua_ls" })
  for name, luarc in pairs({
    flat = function(folder)
      return { ["runtime.meta"] = folder }
    end,
    nested = function(folder)
      return { Lua = { runtime = { meta = folder } } }
    end,
  }) do
    -- a folder of the case's own, beside the tree
    local folder, root = s.root .. "/kept_" .. name, h.tree .. "/" .. name
    write(folder .. "/sub/keep.txt", "kept\n")
    write(root .. "/.luarc.json", vim.json.encode(luarc(folder)))
    write(root .. "/open.lua", "local unused = 1\n")
    nvim.ask("vim.cmd.edit(...)", root .. "/open.lua")
    -- the server marks a file once its own files are laid
    same({ name, marked(nvim, "Unused local"), vim.fn.readdir(folder) }, { name, true, { "sub" } })
    same(vim.fn.readdir(folder .. "/sub"), { "keep.txt" })
  end
end)

-- lazydev.nvim hands lua_ls the types of a plugin once a file names it, by a message that lua_ls passes over when it is
-- started with a file of settings.
case("a plugin named in a Lua file once lua_ls runs has its types", function(s, start_nvim)
  write(s.repo .. "/open.lua", "local unused = 1\n")
  local nvim = start_nvim(nil, nil, nil, { LLS_LOG_PATH = s.root .. "/lua_ls" })
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/open.lua")
  same(marked(nvim, "Unused local"), true)
  local hover = [[
    local client = vim.lsp.get_clients({ bufnr = 0, name = "lua_ls" })[1]
    local at = { textDocument = vim.lsp.util.make_text_document_params(0), position = { line = 0, character = 25 } }
    local answer = client:request_sync("textDocument/hover", at, 5000, 0)
    return vim.tbl_get(answer or {}, "result", "contents", "value") or ""
  ]]
  nvim.ask("vim.api.nvim_buf_set_lines(0, 0, -1, false, { 'local picker = Snacks.picker' })")
  till("the type of Snacks.picker", function()
    return nvim.ask(hover):find("snacks.picker", 1, true)
  end, 20)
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

-- Neovim's own scripts for some file types look for a file by findfile() from the file's folder up, or by glob(), and
-- both expand the path they go through, which runs a command between backticks in the name of a folder. So below such
-- a folder, and in such a working folder, no script of a file type is run.

---A file of each of the types whose script does so, with the comment style that script gives it.
local scripted = {
  { type = "rust", file = "open.rs", comment = "// %s" },
  { type = "ruby", file = "open.rb", comment = "# %s" },
  { type = "eruby", file = "open.erb", comment = "<%# %s %>" },
  { type = "haml", file = "open.haml", comment = "-# %s" },
  { type = "astro", file = "open.astro", comment = "<!-- %s -->" },
  { type = "cucumber", file = "open.feature", comment = "# %s" },
}

local held_back = "no script of a file type is run"

---The folder below the tree whose name has a shell run a script of the tree, which writes the canary of that name.
local function command_folder(h, canary)
  write(h.tree .. "/" .. canary, (": > '%s'\n"):format(h.canary .. "/" .. canary))
  return h.tree .. "/`sh<" .. canary .. "`"
end

case(
  "a file of each of the six types below a folder named as a command has its type, and runs none of it",
  function(s, start_nvim)
    local h = hostile(s)
    local nvim = start_nvim(h.tree)
    local types = {}
    for _, of in ipairs(scripted) do
      local file = command_folder(h, of.type) .. "/" .. of.file
      write(file, "one\ntwo\n")
      nvim.ask("vim.cmd.edit(vim.fn.fnameescape(...))", file)
      -- the keys LazyVim has for the next diagnostic and the last, which Cucumber's script takes for itself
      nvim.ask("vim.cmd('silent! normal ]d') vim.cmd('silent! normal [d')")
      table.insert(types, nvim.ask("return vim.bo.filetype"))
      -- a second event of the type, as a plugin or :edit makes
      nvim.ask("vim.bo.filetype = vim.bo.filetype")
    end
    local want = vim.tbl_map(function(of)
      return of.type
    end, scripted)
    same({ types = types, ran = vim.fn.readdir(h.canary) }, { types = want, ran = {} })
    -- one notice for all six, which names the first
    local said = notices(nvim, held_back)
    same({ #said, times(said[1] or "", scripted[1].file) }, { 1, 1 })
  end
)

case("a type set in a working folder named as a command, with no file, runs none of it", function(s, start_nvim)
  local h = hostile(s)
  local cwd = command_folder(h, "rust")
  -- the shell reads its script from the working folder, which is the one of the name
  write(cwd .. "/rust", read(h.tree .. "/rust"))
  local nvim = start_nvim(h.tree)
  local at = "return { vim.fn.getcwd(), vim.api.nvim_buf_get_name(0), vim.bo.filetype, vim.bo.commentstring }"
  -- a buffer whose type has its script, as the working folder was another then
  nvim.ask("vim.cmd.enew() vim.bo.filetype = 'rust'")
  same(nvim.ask(at), { h.tree, "", "rust", "// %s" })
  same(h.written("rust"), false)
  -- what that script set is undone at the next event of the type, and the script is not run again
  nvim.ask("vim.api.nvim_set_current_dir(...) vim.bo.filetype = 'rust'", cwd)
  same(nvim.ask(at), { cwd, "", "rust", "" })
  same(h.written("rust"), false)
  -- and a buffer that has had none
  nvim.ask("vim.cmd.new() vim.bo.filetype = 'rust'")
  same(nvim.ask(at), { cwd, "", "rust", "" })
  same(h.written("rust"), false)
  same(#notices(nvim, held_back), 1)
end)

case(
  "below a folder named as a command Lua keeps its highlighting and its server, and elsewhere a type its script",
  function(s, start_nvim)
    local h = hostile(s)
    local nvim = start_nvim(h.tree)
    -- first where no folder is named so
    for _, of in ipairs(scripted) do
      write(h.tree .. "/plain/" .. of.file, "one\ntwo\n")
      nvim.ask("vim.cmd.edit(...)", h.tree .. "/plain/" .. of.file)
      -- Astro's script sets the style by where the cursor is, once it moves, which it does not with no screen
      nvim.ask("vim.api.nvim_exec_autocmds('CursorMoved', { buffer = 0, modeline = false })")
      same(nvim.ask("return { vim.bo.filetype, vim.bo.commentstring }"), { of.type, of.comment })
    end
    same(notices(nvim, held_back), {})
    local file = command_folder(h, "lua") .. "/open.lua"
    write(file, "return 1\n")
    nvim.ask("vim.cmd.edit(vim.fn.fnameescape(...))", file)
    same(#notices(nvim, held_back), 1)
    till("the highlighting of the Lua file", function()
      return nvim.ask("return vim.treesitter.highlighter.active[vim.fn.bufnr()] ~= nil")
    end)
    till("lua_ls at the Lua file", function()
      return nvim.ask("return #vim.lsp.get_clients({ bufnr = 0, name = 'lua_ls' }) > 0")
    end)
    same(h.written("lua"), false)
  end
)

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
---case's own too, with links in it. A case with more than one such folder gives each a name of its own.
local function own_config(s, files, name)
  local home = s.root .. "/" .. (name or "config")
  local from, to = vim.fn.stdpath("config"), home .. "/nvim"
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
  return { XDG_CONFIG_HOME = home }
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

-- With no plugin manager and no way to fetch it, the config asks for a key and ends. A Neovim with no window has nobody
-- to press one, and would wait for ever: a script that installs the plugins, as bootstrap-wsl.sh, would stand still.
case("a Neovim with no window that cannot fetch its plugin manager says so and ends", function(s)
  local env = { XDG_DATA_HOME = s.root .. "/none" }
  for _, name in ipairs({ "http_proxy", "https_proxy", "all_proxy" }) do
    env[name], env[name:upper()] = "http://127.0.0.1:9", "http://127.0.0.1:9"
  end
  local nvim = start_and_end(s, s.repo, env)
  local told = nvim.wrote:find("Failed to clone lazy.nvim", 1, true) ~= nil
  local asked = nvim.wrote:find("Press any key", 1, true) ~= nil
  same({ code = nvim.code, told = told, asked = asked }, { code = 1, told = true, asked = false })
end)

-- bootstrap-wsl.sh puts a node in Neovim's data folder where a PC has none, for the language tools that are programs of
-- node. This one is a file that says nothing, in a data folder that is links to each entry of the real one.
case("a node in Neovim's data folder is the one its tools find, with its cache beside Neovim's", function(s, start_nvim)
  local from, to = vim.fn.stdpath("data"), s.root .. "/data/nvim"
  write(to .. "/node/bin/node", "#!/bin/sh\n")
  vim.uv.fs_chmod(to .. "/node/bin/node", 493)
  for name in vim.fs.dir(from) do
    if name ~= "node" then
      assert(vim.uv.fs_symlink(from .. "/" .. name, to .. "/" .. name))
    end
  end
  local nvim = start_nvim(nil, nil, nil, { XDG_DATA_HOME = s.root .. "/data" })
  same(
    nvim.ask("return { vim.fn.exepath('node'), vim.env.npm_config_cache == vim.fn.stdpath('cache') .. '/npm' }"),
    { to .. "/node/bin/node", true }
  )
end)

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

---Lua that takes each folder that holds a program of that name off PATH of the config's Neovim, and gives what Neovim
---then has of it: 0, as it finds none.
local off_path = [[
  local name, kept = ..., {}
  for _, dir in ipairs(vim.split(vim.env.PATH, ":", { plain = true })) do
    if vim.fn.executable(dir .. "/" .. name) == 0 then
      table.insert(kept, dir)
    end
  end
  vim.env.PATH = table.concat(kept, ":")
  return vim.fn.executable(name)
]]

-- That a git keeps to safe.bareRepository stands on git's own config, for a git no Neovim starts, and on the
-- environment of Neovim, for each one it starts. With the key missing in the config the environment holds it still,
-- and Neovim says so, as nothing else would.
local lacks_key = "git's own config does not set safe.bareRepository"

case(
  "with git's own config lacking its key, a bare repo of the tree is refused, and one notice says so",
  function(s, start_nvim)
    local h = hostile(s)
    local vendor = bare_repo(h)
    write(s.root .. "/empty", "")
    local env = { GIT_CONFIG_GLOBAL = s.root .. "/empty", GIT_CONFIG_NOSYSTEM = "1", GIT_CONFIG_COUNT = "0" }
    local nvim = start_nvim(h.tree, nil, nil, env)
    local log = asked_git(nvim, vendor .. "/inside.txt")
    same(log:find("system.system: git .- rev%-parse %-%-show%-toplevel") ~= nil, true)
    local refused = log:find("cannot use bare repository", 1, true) ~= nil
    same({ refused = refused, ran = h.written("fsmonitor") }, { refused = true, ran = false })
    same(noticed(nvim, lacks_key), 1)
    -- A Neovim the harness starts as it starts every other is handed the config that sets the key, and says nothing: on
    -- a config folder with no git/config beside it too. Its git is one of the case's own, which writes down each
    -- question once it is answered.
    s.sock = s.root .. "/handed.sock"
    local answered = s.root .. "/answered"
    local script = "#!/bin/sh\n'%s' \"$@\"\ncode=$?\necho \"$*\" >> '%s'\nexit $code\n"
    write(s.root .. "/bin/git", script:format(vim.fn.exepath("git"), answered))
    vim.uv.fs_chmod(s.root .. "/bin/git", 493)
    env = vim.tbl_extend("error", own_config(s, {}), { PATH = s.root .. "/bin:" .. vim.env.PATH })
    local handed = start_nvim(nil, nil, nil, env)
    till("an answer of git about its key", function()
      return vim.uv.fs_stat(answered) and read(answered):find("safe.bareRepository", 1, true)
    end)
    -- the program that answered ends, and what Neovim makes of the answer comes a turn later
    handed.ask("vim.wait(200)")
    same(notices(handed, lacks_key), {})
  end
)

-- On a Windows PC the config folder is a link into a clone of this repo, and git reads a config of the PC's own. What
-- that one says is its owner's to choose, so nothing is said of it. Each git Neovim starts keeps to the key all the same.
case("a config folder that is a link says nothing of git's own config, and refuses a bare repo", function(s, start_nvim)
  local h = hostile(s)
  local vendor = bare_repo(h)
  write(s.root .. "/empty", "")
  vim.fn.mkdir(s.root .. "/linked")
  assert(vim.uv.fs_symlink(vim.fn.stdpath("config"), s.root .. "/linked/nvim"))
  local env = { GIT_CONFIG_GLOBAL = s.root .. "/empty", GIT_CONFIG_NOSYSTEM = "1", GIT_CONFIG_COUNT = "0" }
  env.XDG_CONFIG_HOME = s.root .. "/linked"
  local nvim = start_nvim(h.tree, nil, nil, env)
  local log = asked_git(nvim, vendor .. "/inside.txt")
  local refused = log:find("cannot use bare repository", 1, true) ~= nil
  same({ refused = refused, ran = h.written("fsmonitor") }, { refused = true, ran = false })
  same(notices(nvim, lacks_key), {})
end)

-- git takes pairs of the environment too, as many as GIT_CONFIG_COUNT says. A terminal of Neovim hands them down, so a
-- Neovim can find the key there, and whoever starts one can have pairs of their own.
case(
  "a count of git's config in the environment gains the key, and a Neovim that finds it there adds none",
  function(s, start_nvim)
    -- what a git started by the config's Neovim reads of the environment's pairs, and how many there are
    local pairs_of = [[
    local done = vim.system({ "git", "config", "--show-origin", "--get-regexp", "^(ranch|safe)[.]" }, { text = true })
    local got = vim.tbl_filter(function(line)
      return vim.startswith(line, "command line:")
    end, vim.split(done:wait().stdout, "\n"))
    return { vim.env.GIT_CONFIG_COUNT, unpack(got) }
  ]]
    local own = "command line:\tranch.case of the case"
    local key = "command line:\tsafe.barerepository "
    ---The config's Neovim, started with those pairs, and listening at a socket of its own.
    local function started_with(name, ...)
      local env = { GIT_CONFIG_COUNT = tostring(select("#", ...)) }
      for n, pair in ipairs({ ... }) do
        env["GIT_CONFIG_KEY_" .. n - 1], env["GIT_CONFIG_VALUE_" .. n - 1] = unpack(pair)
      end
      s.sock = s.root .. "/" .. name .. ".sock"
      return start_nvim(nil, nil, nil, env).ask(pairs_of)
    end
    local case_pair = { "ranch.case", "of the case" }
    same(started_with("one", case_pair), { "2", own, key .. "explicit" })
    -- git takes a key's name in any case
    same(started_with("two", case_pair, { "Safe.BareRepository", "explicit" }), { "2", own, key .. "explicit" })
    -- the last pair of a key is the one that holds
    local let_in = { "safe.bareRepository", "all" }
    local three = started_with("three", { "safe.bareRepository", "explicit" }, let_in)
    same(three, { "3", key .. "explicit", key .. "all", key .. "explicit" })
    -- git takes a value that is empty, as one that clears a list
    same(started_with("empty", { "ranch.case", "" }), { "2", "command line:\tranch.case ", key .. "explicit" })
  end
)

-- git refuses to run at all with a count it cannot read or with a pair that is not there, so there is no pair to add
-- and nothing of git's to hold to the key.
case(
  "with a count of git's config that is no number, it is left as it is, and one notice says so",
  function(s, start_nvim)
    local words = "GIT_CONFIG_COUNT"
    local left = "return { vim.env.GIT_CONFIG_COUNT, vim.env.GIT_CONFIG_KEY_0, vim.env.GIT_CONFIG_KEY_1 }"
    for name, count in pairs({ no_number = "one", no_pair = "1", too_many = "99999999999" }) do
      s.sock = s.root .. "/" .. name .. ".sock"
      local nvim = start_nvim(nil, nil, nil, { GIT_CONFIG_COUNT = count })
      same(noticed(nvim, words), 1)
      same(nvim.ask(left), { count })
      nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
      same(#notices(nvim, words), 1)
    end
  end
)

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
  same(nvim.ask(off_path, "markdownlint-cli2"), 0)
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

-- jsonls and lua_ls are started by their bare names. With no program of that name on PATH Neovim would start none and
-- write a line in its log alone. mason has both installed here, or they would not be turned on: its folder is off PATH.
for _, of in ipairs({
  {
    what = "JSON",
    server = "jsonls",
    program = "vscode-json-language-server",
    type = "json",
    text = '{ "one": 1, }\n',
  },
  { what = "Lua", server = "lua_ls", program = "lua-language-server", type = "lua", text = "local unused = 1\n" },
}) do
  local name = ("with no %s language server on PATH, %s has none, and one notice says so"):format(of.what, of.what)
  case(name, function(s, start_nvim)
    local nvim = start_nvim()
    -- mason puts its folder on PATH as it is set up, which is otherwise at the first file
    nvim.ask("require('lazy').load({ plugins = { 'mason.nvim' } })")
    same(nvim.ask(off_path, of.program), 0)
    for _, base in ipairs({ "/one.", "/two." }) do
      write(s.repo .. base .. of.type, of.text)
      nvim.ask("vim.cmd.edit(...)", s.repo .. base .. of.type)
      noticed(nvim, of.program)
      -- lazydev.nvim has the root of a Lua file found a turn later
      nvim.ask("vim.wait(200)")
      same(#notices(nvim, of.program), 1)
      local has = "return { vim.bo.filetype, vim.lsp.is_enabled(...), vim.lsp.get_clients({ bufnr = 0 }) }"
      same(nvim.ask(has, of.server), { of.type, true, {} })
    end
  end)
end

-- lua_ls stands on lua_ls.json of the config folder: with that file missing or in error it says nothing and goes by a
-- tree's .luarc.json, which is the way in. So it is started only where the file sets the one key.
case(
  "with lua_ls.json missing, in error or without its key, lua_ls is not started, and one notice names it",
  function(s, start_nvim)
    local h = hostile(s)
    local set = read(vim.fn.stdpath("config") .. "/lua_ls.json")
    local states = {
      missing = false,
      in_error = "{ no json",
      at_true = set:gsub("false", "true"),
      no_check = '{ "Lua.runtime.meta": "own" }',
      no_meta = '{ "Lua.workspace.checkThirdParty": false }',
    }
    local nvims = {}
    for name, text in pairs(states) do
      local env = own_config(s, { ["lua_ls.json"] = text }, name)
      env.LLS_LOG_PATH = s.root .. "/lua_ls"
      s.sock = s.root .. "/" .. name .. ".sock"
      local nvim = start_nvim(h.tree, nil, nil, env)
      nvims[name] = nvim
      local file = env.XDG_CONFIG_HOME .. "/nvim/lua_ls.json"
      -- two roots in one tick: the first brings lazydev.nvim, which has a root found a turn later from then on
      local roots = { lua_root(h, name .. "_one", "Apply"), lua_root(h, name .. "_two", "Apply") }
      nvim.ask("for _, file in ipairs(...) do vim.cmd.edit(file) end", roots)
      noticed(nvim, file)
      nvim.ask("vim.wait(200)")
      same({ #notices(nvim, file), nvim.ask("return vim.lsp.get_clients({ name = 'lua_ls' })") }, { 1, {} })
      -- the file is put right, and the last of the two is read in again
      write(file, set)
      nvim.ask("vim.cmd.edit()")
    end
    for name, nvim in pairs(nvims) do
      same({ name, marked(nvim, "Unused local") }, { name, true })
    end
    same(vim.fn.readdir(h.canary), {})
  end
)

-- lua_ls writes what one of its code actions sets into a file of settings, and takes the one --configpath names before
-- the tree's where that one is JSON and the tree's was read once more: what is set in one tree would hold in each.
case(
  "what a code action of lua_ls sets goes into the tree's .luarc.json, and the config's own file stays as it was",
  function(s, start_nvim)
    local h = hostile(s)
    local set = read(vim.fn.stdpath("config") .. "/lua_ls.json")
    local env = own_config(s, { ["lua_ls.json"] = set })
    env.LLS_LOG_PATH = s.root .. "/lua_ls"
    local nvim = start_nvim(h.tree, nil, nil, env)
    local file, rc = h.tree .. "/actions/open.lua", h.tree .. "/actions/.luarc.json"
    write(rc, "{}\n")
    write(file, "print(first_of_tree)\nprint(second_of_tree)\n")
    nvim.ask("vim.cmd.edit(...)", file)
    -- "Mark `...` as defined global", as Neovim sends it once it is picked
    local pick = [[
      local change = { action = "add", key = "Lua.diagnostics.globals", value = ..., uri = vim.uri_from_bufnr(0) }
      local client = vim.lsp.get_clients({ name = "lua_ls" })[1]
      client:request_sync("workspace/executeCommand", { command = "lua.setConfig", arguments = { change } }, 5000, 0)
    ]]
    for left, name in ipairs({ "first_of_tree", "second_of_tree" }) do
      same(marked(nvim, name), true)
      nvim.ask(pick, name)
      till("the end of the mark on " .. name, function()
        return nvim.ask("return #vim.diagnostic.get(0)") == 2 - left
      end, 20)
      -- the server reads in again what it wrote, a moment after, and says so nowhere
      nvim.ask("vim.wait(2500)")
    end
    same({ vim.json.decode(read(rc)), read(env.XDG_CONFIG_HOME .. "/nvim/lua_ls.json") }, {
      { ["diagnostics.globals"] = { "first_of_tree", "second_of_tree" } },
      set,
    })
  end
)

-- Every linter, every formatter and every language server the config has, for the routes nobody has found yet. conform,
-- nvim-lint and nvim-lspconfig each have programs they take from a folder of the file's tree before the one on PATH.
-- These are the folders they look in: of the packages of node, of PHP's composer and of Ruby's bundler.
local program_folders = { "node_modules/.bin", "vendor/bin", "bin" }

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
      -- by its command too: conform and nvim-lint look for that in the folders, and a tool's name need not be it
      for _, folder in ipairs(program_folders) do
        h.program(tool.name, folder)
        h.program(vim.fs.basename(tool.command), folder)
      end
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

-- What a language server is started by is in its command, and a command can be a function, which names no program. So
-- each server is started, and the programs are looked at that Neovim starts meanwhile: all of them, by the one function
-- of luv that starts one for the client of a server.
case("no language server that is on is a program of the tree", function(s, start_nvim)
  local h = hostile(s)
  ---Starts each server that is on in a Neovim of its own, on a file of the tree. Gives their names, and the name of
  ---each program that was started from the first of those files on.
  local function started()
    local nvim = start_nvim(h.tree)
    -- mason turns the servers on as nvim-lspconfig is loaded, which is otherwise at the first file
    nvim.ask([[
      require("lazy").load({ plugins = { "nvim-lspconfig" } })
      local spawn = vim.uv.spawn
      _G.spawned = {}
      vim.uv.spawn = function(command, options, ...)
        table.insert(_G.spawned, { command = command, cwd = options.cwd or vim.fn.getcwd() })
        return spawn(command, options, ...)
      end
    ]])
    local servers = nvim.ask([[
      local on = {}
      for _, config in ipairs(vim.lsp.get_configs({ enabled = true })) do
        table.insert(on, { name = config.name, type = config.filetypes[1] })
      end
      table.sort(on, function(a, b)
        return a.name < b.name
      end)
      return on
    ]])
    local names, programs = {}, {}
    for _, server in ipairs(servers) do
      table.insert(names, server.name)
      write(h.tree .. "/of-" .. server.name .. ".txt", "")
      nvim.ask(
        "local file, type = ... vim.cmd.edit(file) vim.bo.filetype = type",
        h.tree .. "/of-" .. server.name .. ".txt",
        server.type
      )
      till("the server " .. server.name .. ", or a program of the tree", function()
        local path = nvim.ask("return vim.env.PATH")
        for _, spawned in ipairs(nvim.ask("return _G.spawned")) do
          local file = program(spawned.command, spawned.cwd, path)
          if file and vim.startswith(file, h.tree .. "/") then
            error(("a program of the tree is started for %s: %s"):format(server.name, file), 0)
          end
          programs[vim.fs.basename(spawned.command)] = true
        end
        return nvim.ask("return #vim.lsp.get_clients({ bufnr = 0, name = ... }) > 0", server.name)
      end)
    end
    return names, vim.tbl_keys(programs)
  end
  -- first with none of the tree's, for the names the tree is then to hold a program by
  local names, programs = started()
  io.stdout:write("     went through: " .. table.concat(names, ", ") .. "\n")
  same(names, { "bashls", "jsonls", "lua_ls", "marksman", "taplo" })
  for _, folder in ipairs(program_folders) do
    for _, name in ipairs(programs) do
      h.program(name, folder)
    end
  end
  -- the second Neovim listens at a socket of its own
  s.sock = s.root .. "/hostile.sock"
  same(started(), names)
  same(vim.fn.readdir(h.canary), {})
end)

-- taplo takes the .taplo.toml of the folder it is started in for every root that has none, and a schema named there can
-- send out the text it checks, a letter for each address it has the server ask. So a tree could read the TOML files of
-- the owner's own that are opened while the tree is the working folder.
case("a tree's .taplo.toml sets nothing for a TOML file outside the tree", function(s, start_nvim)
  local h = hostile(s)
  ---A folder that is a root of its own, with a TOML file in it.
  local function toml(folder)
    git(s.root, "init", "-q", folder)
    write(folder .. "/of.toml", 'token = "text"\n')
    return folder .. "/of.toml"
  end
  ---Settings of taplo there, by which each TOML file is checked by a schema that marks the one above.
  local function checked(folder)
    write(folder .. "/schema.json", '{ "properties": { "token": { "type": "integer" } } }')
    write(folder .. "/.taplo.toml", ('[schema]\nurl = "%s"\n'):format(vim.uri_from_fname(folder .. "/schema.json")))
  end
  checked(h.tree)
  local own, with_settings = toml(s.root .. "/own"), toml(s.root .. "/with_settings")
  checked(s.root .. "/with_settings")
  local nvim = start_nvim(h.tree)
  nvim.ask("vim.cmd.edit(...)", own)
  -- a root's own settings hold as before, and by its mark the server is done with the file before it too
  nvim.ask("vim.cmd.edit(...)", with_settings)
  same(marked(nvim, "integer"), true)
  same(nvim.ask("return #vim.diagnostic.get(vim.fn.bufnr(...))", own), 0)
end)

-- The .NET host in marksman, in the release 2026-02-08 for one, looks for opt/corebreadcrumbs from its working folder,
-- and writes a file there for each of its packages: by a link of that name in a tree, in any folder.
case("marksman is not started in the tree, and writes nothing where a link of the tree leads", function(s, start_nvim)
  local h = hostile(s)
  vim.fn.mkdir(h.tree .. "/opt")
  assert(vim.uv.fs_symlink(h.canary, h.tree .. "/opt/corebreadcrumbs"))
  write(h.tree .. "/notes.md", "# Notes\n\n[[nowhere]]\n")
  local nvim = start_nvim(h.tree)
  nvim.ask("vim.cmd.edit(...)", h.tree .. "/notes.md")
  same(marked(nvim, "nowhere"), true)
  local pid = child(nvim, "marksman")
  same(vim.fn.systemlist({ "/usr/sbin/lsof", "-a", "-p", tostring(pid), "-d", "cwd", "-Fn" })[3], "n/")
  same(vim.fn.readdir(h.canary), {})
end)

-- Neovim asks each server to end as it quits, and does not wait for one that hangs unless it is told to. A tree can
-- hang one by a small file: this one is its own schema, and asks for a pattern that takes no end of time.
case("a language server that a file of the tree hangs is ended with its Neovim", function(s, start_nvim)
  local h = hostile(s)
  local text = '{ "$schema": "./hangs.json", "properties": { "a": { "pattern": "^(b+)+$" } }, "a": "%s!" }\n'
  write(h.tree .. "/hangs.json", text:format(("b"):rep(60)))
  local nvim = start_nvim(h.tree)
  nvim.ask("vim.cmd.edit(...)", h.tree .. "/hangs.json")
  local pid = child(nvim, "json-language-server")
  local ok, err = pcall(function()
    -- a server that starts and marks a file is done in under a second of the processor's time
    till("three seconds of work of the server", function()
      local used = vim.fn.system({ "/bin/ps", "-o", "time=", "-p", tostring(pid) })
      local minutes, seconds = used:match("(%d+):([%d.]+)")
      return minutes and minutes * 60 + seconds > 3
    end, 20)
    pcall(vim.rpcrequest, nvim.chan, "nvim_command", "qa!")
    till("the end of the Neovim", function()
      return vim.fn.jobwait({ nvim.job }, 0)[1] ~= -1
    end)
    -- a signal of 0 asks alone whether the process is there
    till("the end of the server", function()
      return vim.uv.kill(pid, 0) ~= 0
    end)
  end)
  vim.uv.kill(pid, "sigkill")
  if not ok then
    error(err, 0)
  end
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
