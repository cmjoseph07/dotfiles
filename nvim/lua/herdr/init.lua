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

---Does at an event of `group` what asks Snacks. Should Snacks no longer answer as it did, after an update say, the
---group's events are heard no more and the owner is told once what is `lost`, where an error at each event would
---be told at each move.
---@param group string
---@param lost string
---@param fn fun()
---@return boolean failed at this call, the first that did
local function ask_snacks(group, lost, fn)
  local ok, err = pcall(fn)
  -- an event that waited while the first one failed comes here too: the group is gone and the owner is told
  if ok or not pcall(vim.api.nvim_del_augroup_by_name, group) then
    return false
  end
  vim.notify(("herdr: %s from here on: %s"):format(lost, err), vim.log.levels.ERROR)
  return true
end

local TITLE = "herdr_title"

---Sets the title, which is Neovim's own once Snacks no longer answers.
local function retitle()
  local failed = ask_snacks(TITLE, "the title is Neovim's own", function()
    local title = view.title(shown(), current_file(), vim.fn.getcwd())
    -- titlestring goes to the terminal as it is, so a control character of a name is put as Neovim prints one,
    -- and it is read as a statusline, where a % begins an item
    vim.o.titlestring = (vim.fn.strtrans(title):gsub("%%", "%%%%"))
  end)
  if failed then
    vim.o.titlestring = ""
  end
end

local COLUMN = "herdr_column"

-- The explorer's column: its window, the width it is meant to have, the one it was last read to have, and how wide
-- the screen last was.
-- Neovim takes columns from a window of fixed width, as Snacks makes the explorer's, once the screen has no room
-- for it, and gives none back when the screen is wide again: they all go to a file's window. Snacks lays the
-- explorer out in whatever width its window has, so the column would stay as narrow as a narrow pane made it.
local column = {}

---The window of the explorer's column in this tab page, if an explorer is open. One seen for the first time is
---meant to be as wide as its layout says, though a narrow screen gave it fewer columns; a layout that names a
---share of the screen, and no count of columns, leaves the width its window has.
---@return integer?
local function column_window()
  local explorer = picker("files")
  local win = explorer and explorer.layout.root.win
  if not (win and vim.api.nvim_win_is_valid(win)) then
    return nil
  end
  if column.win ~= win then
    local laid = explorer.layout.opts.layout.width
    column.win = win
    column.width = type(laid) == "number" and laid >= 1 and laid or vim.api.nvim_win_get_width(win)
  end
  return win
end

---Whether a part of the screen has a column to spare: of windows side by side one has to, and of windows one above
---the other all have to, as each is as wide as the part. Neovim takes from a window of fixed width only once every
---other one is as narrow as it lets one be, 'winwidth' at most, and lays out past the screen's edge what fits no more.
---@param part table as winlayout() gives it
---@return boolean
local function spare(part)
  local kind, inner = part[1], part[2]
  if kind == "row" then
    return vim.iter(inner):any(spare)
  elseif kind == "col" then
    return vim.iter(inner):all(spare)
  end
  local width = vim.api.nvim_win_get_width(inner)
  local on_screen = vim.api.nvim_win_get_position(inner)[2] + width <= vim.o.columns
  return on_screen and width > vim.o.winwidth and not vim.wo[inner].winfixwidth
end

---Keeps the width the owner gave the explorer's column, at a change of the windows' sizes. With a column to spare a
---new width is one the owner gave it, by a drag say, and not one Neovim made for room. One below 'winminwidth' is
---never the owner's, as no hand can give it.
local function keep_column()
  local win = column_window()
  if not win then
    return
  end
  local width = vim.api.nvim_win_get_width(win)
  if width ~= column.now and width >= vim.o.winminwidth and spare(vim.fn.winlayout()) then
    column.width = width
  end
  column.now = width
end

---Gives the explorer's column a width that is none the owner gave it.
---@param win integer the explorer's
---@param width integer
local function set_column(win, width)
  -- Snacks lays the explorer out again at a change of this window's width
  vim.api.nvim_win_set_width(win, width)
  column.now = vim.api.nvim_win_get_width(win)
end

---Gives the columns the screen gained to the explorer's column first, until it is as wide as it is meant to be,
---so the files' windows have no fewer than they had. A screen that lost columns is left as Neovim made it.
local function widen_column()
  local gained = vim.o.columns - column.screen
  column.screen = vim.o.columns
  local win = column_window()
  local width = win and vim.api.nvim_win_get_width(win)
  if win and gained > 0 and width < column.width then
    set_column(win, math.min(column.width, width + gained))
    -- the column took them from the window beside it alone: all are made alike again, as LazyVim does at each change
    vim.cmd.wincmd("=")
  end
end

---Runs `fn` in Normal mode. Insert mode, or Replace mode, ends only once the call Neovim is in is done, and takes the
---cursor a column back as it ends, so from there `fn` runs as it has ended.
---@param fn fun()
local function in_normal_mode(fn)
  if vim.fn.mode():find("^[iR]") then
    vim.api.nvim_create_autocmd("InsertLeave", { once = true, callback = fn })
    vim.cmd.stopinsert()
  else
    fn()
  end
end

---Ends Visual, Select and Operator-pending mode, which would take what a call does as their own: a selection would
---stretch to the place a file is opened at, and an operator would take the next key as its motion, in that file.
---An operator waits for its key until the call is done, and it is that key that ends it.
local function end_pending()
  local mode = vim.fn.mode(1)
  if mode:find("^[vVsS\22\19]") then
    vim.cmd.normal({ "\27", bang = true })
  elseif mode:find("^no") then
    vim.api.nvim_feedkeys(vim.keycode("<Esc>"), "n", false)
  end
end

---Hides the float that has the keyboard, but for `keep`: one, as lazygit's or :Lazy's, would stay over what a call
---shows, and keep the keys typed then where the owner cannot see. Nothing of it is ended, and a terminal in it runs
---on. A picker's is left to Snacks, which closes a picker that loses the keyboard.
---@param keep? integer the window a call shows a file in
local function hide_float(keep)
  local win = vim.api.nvim_get_current_win()
  if win ~= keep and vim.api.nvim_win_get_config(win).relative ~= "" and not vim.bo.filetype:find("^snacks_picker") then
    vim.api.nvim_win_hide(win)
  end
end

---Does a call in an event of the module's own, in which every event it causes is heard. A call comes while Neovim
---does whatever it does, and that may be an event of a plugin's, in which no other is heard: which-key waits for
---the next key of Visual and Operator-pending mode in one. A file read there would have no type, and the title would
---not follow.
---@param fn fun(): string
---@return string
local function heard(fn)
  local done
  local id = vim.api.nvim_create_autocmd("User", {
    pattern = "HerdrCall",
    nested = true,
    once = true,
    callback = function()
      done = { pcall(fn) }
    end,
  })
  vim.api.nvim_exec_autocmds("User", { pattern = "HerdrCall", modeline = false })
  if not done then
    -- no event is run at all, as with 'eventignore' set to all: the call is done as it comes
    pcall(vim.api.nvim_del_autocmd, id)
    return fn()
  end
  if not done[1] then
    error(done[2], 0)
  end
  return done[2]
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
  return heard(function()
    end_pending()
    hide_float()
    dir = move(dir)
    -- a git status picker that is open is an older state for Changes, and is not the view asked for by Files
    close_changes()
    show(dir)
    return shown() or ""
  end)
end

---Shows a file in a window, which reads it in there, so the window has the options its filetype gives one. What goes
---wrong as it is read, a plugin's own error say, is told and the file stays open, as with
---`:edit`. One thing Neovim tells by itself: E325, where an ended Neovim left a swap file with unsaved work in it.
---Neovim asks what to do with one where it can ask, and in a call it cannot: the file is read in and the swap file
---kept, for `:recover`. A file that does not come into the window is a failure.
---@param win integer
---@param buf integer
local function show_file(win, buf)
  local ok, err = pcall(vim.api.nvim_win_set_buf, win, buf)
  if ok then
    return
  elseif vim.api.nvim_win_get_buf(win) ~= buf then
    error(err, 0)
  elseif not err:find("E325", 1, true) then
    vim.notify(err, vim.log.levels.ERROR)
  end
end

---Whether a window is one a file is edited in: it holds a file, or what Snacks marks as the place of one, as it
---marks its dashboard. Any other holds something of its own: a view, a help page, a terminal, or an error of many
---lines, which Noice shows in a split.
---@param win integer
---@return boolean
local function takes_a_file(win)
  local buf = vim.api.nvim_win_get_buf(win)
  return vim.bo[buf].buftype == "" or not not (vim.w[win].snacks_main or vim.b[buf].snacks_main)
end

---A window of its own for a file, where `other` is all Snacks has to give: beside a view that is open in a window
---of this tab page, as the explorer is in its column, or else beside the window that has the keyboard, or beside
---`other` where that one is a float. The explorer's column is then as wide as it is meant to be.
---@param other integer a window that holds no file
---@return integer
local function own_window(other)
  local function is_split(win)
    return vim.api.nvim_win_get_config(win).relative == ""
  end
  local view = vim.iter(vim.api.nvim_tabpage_list_wins(0)):find(function(win)
    return vim.w[win].snacks_layout and is_split(win)
  end)
  local current = vim.api.nvim_get_current_win()
  local empty = vim.api.nvim_create_buf(false, true)
  vim.bo[empty].bufhidden = "wipe"
  local win =
    vim.api.nvim_open_win(empty, false, { split = "right", win = view or (is_split(current) and current or other) })
  local explorer = column_window()
  if explorer then
    set_column(explorer, column.width)
  end
  return win
end

---Opens a file at a line and a column, each counted from 1 and the column in bytes, as Neovim counts its own, in
---the window a file is edited in, never in a view's, and in one of its own where no window is one. With no line it
---opens at the top, and with no column at the line's start. A git status picker closes, as it does when a file is
---picked in it, and an explorer stays.
---What is no file there fails and opens nothing: a folder or a missing file. A path from `dir` is made whole
---before it is read, so no name is one Neovim would run, as it runs a name that begins `term://`.
---@param path string whole, or from `dir`
---@param line? integer
---@param col? integer
---@param dir string
---@return string view the view this Neovim then shows, or "" for none
function M.open(path, line, col, dir)
  return heard(function()
    dir = move(dir)
    if path:sub(1, 1) ~= "/" then
      path = vim.fs.joinpath(dir, path)
    end
    if (vim.uv.fs_stat(path) or {}).type ~= "file" then
      error("herdr: no file " .. path)
    end
    end_pending()
    local win = file_window()
    hide_float(win)
    close_changes()
    local buf = vim.fn.bufadd(path)
    vim.bo[buf].buflisted = true
    -- where no window is left that a file is edited in, Snacks gives any that is no float: the file takes none of them
    local own = not takes_a_file(win) and own_window(win) or nil
    win = own or win
    local ok, err = pcall(function()
      vim.api.nvim_set_current_win(win)
      show_file(win, buf)
    end)
    if not ok then
      -- a file that did not come leaves no window made for it
      if own then
        pcall(vim.api.nvim_win_close, own, true)
      end
      error(err, 0)
    end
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
  end)
end

---Turns the title on and keeps it to the view, the current file and the working directory, however they change,
---and keeps the explorer's column to its width through a screen made narrow.
function M.setup()
  vim.o.title = true
  -- whole: a title with a % in it is cut from the left at titlelen, the word of the view first, in a narrow pane
  vim.o.titlelen = 0
  vim.api.nvim_create_autocmd({ "BufEnter", "BufFilePost", "DirChanged", "WinClosed" }, {
    group = vim.api.nvim_create_augroup(TITLE, { clear = true }),
    -- once the change is done: a picker is listed after its windows open, and a window is counted until it closed
    callback = vim.schedule_wrap(retitle),
  })
  -- given a file, LazyVim reads the config's autocmds as it starts, before Snacks is loaded: the first title is
  -- then the one of the file's own BufEnter
  if vim.v.vim_did_enter == 1 then
    retitle()
  end
  column.screen = vim.o.columns
  local group = vim.api.nvim_create_augroup(COLUMN, { clear = true })
  for event, fn in pairs({ WinResized = keep_column, VimResized = widen_column }) do
    vim.api.nvim_create_autocmd(event, {
      group = group,
      callback = function()
        ask_snacks(COLUMN, "the explorer's column is as wide as Neovim leaves it", fn)
      end,
    })
  end
end

return M
