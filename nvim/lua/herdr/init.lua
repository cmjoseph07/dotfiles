-- What Herdr asks of this Neovim: a view shown, and a title that says which view is shown.
-- The views are LazyVim's own, the Snacks explorer and the git status picker, by the calls behind LazyVim's keys.
-- Herdr calls go through `nvim --server <socket> --remote-expr`. No key is held here.

local view = require("herdr.view")

local M = {}

-- The Snacks picker behind each view.
local SOURCE = { files = "explorer", changes = "git_status" }

---The open picker of a view in this tab page, if one is.
---@param name "files"|"changes"
local function picker(name)
  return Snacks.picker.get({ source = SOURCE[name] })[1]
end

---The view this Neovim shows, by what is open.
---@return "files"|"changes"|nil
local function shown()
  return view.view({ files = picker("files") ~= nil, changes = picker("changes") ~= nil })
end

---The window a file is edited in, which is not the current window while the keyboard is in a view.
---It is the one a file picked in a view opens in, by the rule of Snacks.
---@return integer
local function file_window()
  return require("snacks.picker.core.main").new():get()
end

---The file of that window, empty when it holds none.
---@return string
local function current_file()
  local buf = vim.api.nvim_win_get_buf(file_window())
  return vim.bo[buf].buftype == "" and vim.api.nvim_buf_get_name(buf) or ""
end

local TITLE = "herdr_title"

---Sets the title. Should Snacks no longer answer as it did, after an update say, the title is Neovim's own from
---then on and the owner is told once, where an error at each event would be told at each move.
local function retitle()
  local ok, err = pcall(function()
    local title = view.title(shown(), current_file(), vim.fn.getcwd())
    -- titlestring goes to the terminal as it is, so a control character of a name is put as Neovim prints one,
    -- and it is read as a statusline, where a % begins an item
    vim.o.titlestring = (vim.fn.strtrans(title):gsub("%%", "%%%%"))
  end)
  if not ok then
    -- an event that waited while the first one failed comes here too: the group is gone and the owner is told
    if not pcall(vim.api.nvim_del_augroup_by_name, TITLE) then
      return
    end
    vim.o.titlestring = ""
    vim.notify("herdr: the title is Neovim's own from here on: " .. err, vim.log.levels.ERROR)
  end
end

---Runs `fn` in Normal mode. Insert mode ends only once the call Neovim is in is done, and takes the cursor a column
---back as it ends, so from Insert mode `fn` runs as it has ended.
---@param fn fun()
local function in_normal_mode(fn)
  if vim.fn.mode():sub(1, 1) == "i" then
    vim.api.nvim_create_autocmd("InsertLeave", { once = true, callback = fn })
    vim.cmd.stopinsert()
  else
    fn()
  end
end

---Gives a call of Snacks two seconds to show what it opens: a picker is listed only once it is shown. A view that
---comes later still comes, and the title says so then.
---@param shown_or_gone fun(): boolean
local function await(shown_or_gone)
  vim.wait(2000, shown_or_gone, 10)
end

---The explorer of `dir`, the working directory, with the keyboard in its list. LazyVim's key toggles, so an open
---one is not called again. An open one follows the working directory by itself, but may be one the owner opened
---on another folder.
---@param dir string
local function files(dir)
  local explorer = picker("files")
  if not explorer then
    Snacks.explorer()
    await(function()
      return picker("files") ~= nil
    end)
  elseif explorer:cwd() ~= dir then
    explorer:set_cwd(dir)
    explorer:find()
  end
  explorer = picker("files")
  if explorer then
    in_normal_mode(function()
      explorer:focus("list")
    end)
  end
end

---The git status picker of `dir`, the working directory, opened now, so it shows no older state.
---It takes the keyboard by itself. With no change to list, Snacks says so and shows none.
---@param dir string
local function changes(dir)
  if not Snacks.git.get_root(dir) then
    vim.notify("Not a git repository", vim.log.levels.WARN)
    return
  end
  local status = Snacks.picker.git_status()
  await(function()
    return status.closed or picker("changes") ~= nil
  end)
end

local SHOW = { files = files, changes = changes }

---Moves the working directory to `dir`, by the name the system has for it, which is the one Neovim has for where
---it is: a link to a folder, or a / after it, is that folder. Nothing moves, and no DirChanged comes, when Neovim
---is there already.
---@param dir string
---@return string dir by that name
local function move(dir)
  dir = vim.uv.fs_realpath(dir) or dir
  vim.api.nvim_set_current_dir(dir)
  return dir
end

---Closes the git status picker, if it is open. Snacks closes one that loses the keyboard, so none is open in
---another tab page.
local function close_changes()
  local status = picker("changes")
  if status then
    status:close()
  end
end

---Shows a view with the keyboard in it, in `dir`.
---@param name "files"|"changes"
---@param dir string
---@return string view the view this Neovim then shows, or "" for none
function M.go(name, dir)
  local show = SHOW[name] or error("herdr: no view " .. tostring(name))
  dir = move(dir)
  -- a git status picker that is open is an older state for Changes, and is not the view asked for by Files
  close_changes()
  show(dir)
  return shown() or ""
end

---Opens a file at a line and a column, each counted from 1 and the column in bytes, as Neovim counts its own, in
---the window a file is edited in, never in a view's. With no line it opens at the top, and with no column at the
---line's start. A git status picker closes, as it does when a file is picked in it, and an explorer stays.
---What is no file there fails and opens nothing: a folder or a missing file. A path from `dir` is made whole
---before it is read, so no name is one Neovim would run, as it runs a name that begins `term://`.
---@param path string whole, or from `dir`
---@param line? integer
---@param col? integer
---@param dir string
---@return string view the view this Neovim then shows, or "" for none
function M.open(path, line, col, dir)
  dir = move(dir)
  if path:sub(1, 1) ~= "/" then
    path = vim.fs.joinpath(dir, path)
  end
  if (vim.uv.fs_stat(path) or {}).type ~= "file" then
    error("herdr: no file " .. path)
  end
  local win = file_window()
  close_changes()
  local buf = vim.fn.bufadd(path)
  vim.bo[buf].buflisted = true
  if vim.w[win].snacks_layout then
    -- a view alone is left, and Snacks gives its window to a file picked in it: the file gets one beside it
    win = vim.api.nvim_open_win(buf, false, { split = "right", win = win })
  end
  vim.api.nvim_set_current_win(win)
  vim.api.nvim_win_set_buf(win, buf)
  -- a missing line or column comes as v:null from --remote-expr, and a column counts with a line alone
  line = tonumber(line)
  local at = {
    math.min(math.max(line or 1, 1), vim.api.nvim_buf_line_count(buf)),
    math.max(line and tonumber(col) or 1, 1) - 1,
  }
  in_normal_mode(function()
    vim.api.nvim_win_set_cursor(win, at)
  end)
  return shown() or ""
end

---Turns the title on and keeps it to the view, the current file and the working directory, however they change.
function M.setup()
  vim.o.title = true
  -- whole: a title with a % in it is cut from the left at titlelen, the word of the view first, in a narrow pane
  vim.o.titlelen = 0
  vim.api.nvim_create_autocmd({ "BufEnter", "BufFilePost", "DirChanged", "WinClosed" }, {
    group = vim.api.nvim_create_augroup(TITLE, { clear = true }),
    -- once the change is done: a picker is listed after its windows open, and a window is counted until it closed
    callback = vim.schedule_wrap(retitle),
  })
  retitle()
end

return M
