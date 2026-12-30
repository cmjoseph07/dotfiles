-- What must hold before any plugin is loaded. init.lua runs this file first, by its path.
-- It names no plugin and asks for no module: until it has run, a module is still looked for in the working folder.

---The entries of a search path that are absolute, in their order.
---One that is not, as the ./?.lua and the ./?.so Lua starts with, is looked for from the working folder, which a tree
---somebody else wrote can be: a file of that tree, named for a module nothing else answers, would be run.
local function absolute(path)
  local kept = {}
  for entry in path:gmatch("[^;]+") do
    if entry:sub(1, 1) == "/" then
      kept[#kept + 1] = entry
    end
  end
  return table.concat(kept, ";")
end

package.path = absolute(package.path)
package.cpath = absolute(package.cpath)

---What a thread of luv is to run in place of the code it was given: the same, once the thread's two search paths are
---those of this Neovim. A thread is a Lua of its own, and starts with ./?.lua and ./?.so whatever was dropped above.
---luv takes the code as a text too, and what is neither a function nor a text goes on to luv, which says so.
local function from_absolute(work)
  if type(work) == "function" then
    work = string.dump(work)
  end
  if type(work) ~= "string" then
    return work
  end
  local code = "package.path, package.cpath = %q, %q\nreturn assert(loadstring(%q))(...)"
  return code:format(package.path, package.cpath, work)
end

-- The two functions that start a thread. What each gives back is luv's own.
local new_work, new_thread = vim.uv.new_work, vim.uv.new_thread
vim.uv.new_work = function(work, after)
  return new_work(from_absolute(work), after)
end
vim.uv.new_thread = function(first, ...)
  -- a table of options may come before the code
  if type(first) == "table" then
    return new_thread(first, from_absolute((...)), select(2, ...))
  end
  ---@diagnostic disable-next-line: param-type-mismatch
  return new_thread(from_absolute(first), ...)
end

-- A provider is a program that Neovim starts to run a plugin's code in another language. It looks for the one of Python
-- at the first Python file, by a python3 that imports in the working folder, so that a types.py of a tree would be
-- run. No plugin here is written for a provider, so all four are off, by Neovim's own switch for each.
for _, name in ipairs({ "python3", "node", "ruby", "perl" }) do
  vim.g["loaded_" .. name .. "_provider"] = 0
end

-- git takes a folder set out as a bare repo for a repo when it is run inside it, and runs what that repo's config
-- names, unless safe.bareRepository is explicit. git/config sets that for every git, and nothing says so where it
-- does not. So git is asked, by its files alone, with no pair of the environment and from a folder that is no repo.
-- Nothing waits for the answer, and with no git there is none to ask.
-- Where this folder is a link into a clone kept elsewhere, as on a Windows PC, that clone's git/config is not the one
-- git reads, and what the machine's own says is its owner's to choose: so nothing is asked there.
local config = vim.fn.stdpath("config") --[[@as string]]
if not vim.uv.fs_readlink(config) then
  pcall(
    vim.system,
    { "git", "config", "--get", "safe.bareRepository" },
    { cwd = "/", env = { GIT_CONFIG_COUNT = "0" }, text = true },
    function(answer)
      if vim.trim(answer.stdout or "") ~= "explicit" then
        vim.schedule(function()
          local why =
            "git's own config does not set safe.bareRepository to explicit. Each git Neovim starts keeps to it"
          why = why .. " all the same, and one started elsewhere runs what a bare repo in a tree names"
          vim.notify_once(why, vim.log.levels.WARN, { title = "git" })
        end)
      end
    end
  )
end

-- And each git Neovim starts, by itself, by a plugin or in a terminal, is handed the key by the environment, which
-- ranks above git's files: as the pair GIT_CONFIG_KEY_<n> and GIT_CONFIG_VALUE_<n> behind the pairs that are there, of
-- which GIT_CONFIG_COUNT says how many. The last pair of a key holds, so where that one is explicit already, as in a
-- Neovim started from a terminal of another, none is added.
-- They are read by environ(), as vim.env has nothing for a variable that is there and empty, and a value may be empty.
local env = vim.fn.environ()
local set = env.GIT_CONFIG_COUNT or ""
---@type number|false
local count = set:match("^%d*$") and (tonumber(set) or 0) or false
local holds, n = false, 0
while count and n < count do
  local key, value = env["GIT_CONFIG_KEY_" .. n] or "", env["GIT_CONFIG_VALUE_" .. n]
  if key == "" or not value then
    count = false
  elseif key:lower() == "safe.barerepository" then
    holds = value == "explicit"
  end
  n = n + 1
end
if not count then
  -- git runs nothing of a tree then, as it refuses to run at all
  vim.schedule(function()
    local why = "git refuses to run: GIT_CONFIG_COUNT is " .. set .. ", and is to be the number of the pairs beside it."
    vim.notify_once(why .. " Neovim leaves it as it is", vim.log.levels.WARN, { title = "git" })
  end)
elseif not holds then
  vim.env["GIT_CONFIG_KEY_" .. count] = "safe.bareRepository"
  vim.env["GIT_CONFIG_VALUE_" .. count] = "explicit"
  vim.env.GIT_CONFIG_COUNT = tostring(count + 1)
end

-- A modeline is a line near a file's start or its end that names options, which Neovim sets as it reads the file in:
-- a setting the tree chooses, one of Neovim as a whole among them. So none is read, in no file.
-- By vim.o, which sets as :set does: each buffer has the option for itself, so it is off for every buffer to come and
-- for the one that is there now, into which the file a Neovim is started on is read.
vim.o.modeline = false

-- Neovim's own rule for the type of a file below an /etc/modutils/, in whatever folder that is, expands the file's
-- path, and a command between backticks in it is run. A plugin asks for a type by a text of a tree too, as by the
-- language of a code fence, so reading a README would do. This rule is for the same paths and is asked before that
-- one, whose priority is the lowest there is, and still after a file's extension. It always answers: with no answer
-- here Neovim's own rule would be asked next.
vim.filetype.add({ pattern = { [".*/etc/modutils/.*"] = { "modconf", { priority = -1 } } } })

-- Neovim has scripts of its own for a file type, and some look for a file by findfile() from the file's folder up, or
-- by glob(): both expand the path they go through, and a command between backticks in the name of a folder is run. A
-- buffer with no file is looked up from the working folder. So where either path holds a backtick, the scripts of a
-- file type are held back, for every type. The buffer keeps its type, and with it its highlighting, its indent and its
-- language server, and loses what the script sets, the comment style among it.
-- The loader of those scripts is an autocmd too, and Neovim adds it before it reads init.lua. So it is taken off and
-- added again behind this one, by the two files Neovim adds it by, with the indent's, which keeps its place after it.
vim.cmd("runtime! ftplugof.vim indoff.vim")
local told = false
vim.api.nvim_create_autocmd("FileType", {
  group = vim.api.nvim_create_augroup("harden_filetype", {}),
  callback = function(event)
    local path = vim.api.nvim_buf_get_name(event.buf)
    if not (path .. vim.fn.getcwd()):find("`", 1, true) then
      return
    end
    -- The loader runs each type's script, and each that looks for a file ends at once where the buffer says that one
    -- was run. At a second event of the type the loader takes that mark away first, with what the last script set, by
    -- the undo that script left: so that is done here, and nothing is left for the loader to undo.
    if vim.b.undo_ftplugin then
      vim.cmd(vim.b.undo_ftplugin)
      vim.b.undo_ftplugin = nil
    end
    vim.b.did_ftplugin = 1
    -- once in a Neovim's life, and by a mark of its own: notify_once goes by the words, which name the file
    if told then
      return
    end
    told = true
    local what = path ~= "" and path or "a buffer with no file, of the type " .. event.match
    local why = "no script of a file type is run for " .. what .. ", nor for any other below a folder with a backtick"
    vim.notify(why .. " in its name: some would run what follows it as a command", vim.log.levels.WARN, {
      title = "Neovim",
    })
  end,
})
vim.cmd("runtime! ftplugin.vim indent.vim")
