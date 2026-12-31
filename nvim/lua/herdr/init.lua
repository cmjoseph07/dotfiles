-- What Herdr asks of this Neovim: a view shown, and a title that says which view is shown.
-- The one view is Files, a Snacks picker: a tree or a list of the files, each over the whole screen. With it closed,
-- Neovim shows its files, or its dashboard, which is what Herdr calls IDE. The changes of a repo are a page of Herdr's
-- own, and a picker the owner opens by hand, of the git status say, is no view.
-- Herdr calls go through `nvim --server <socket> --remote-expr`, and one that starts a Neovim gives it its first call as
-- g:herdr_start. One key is held here, in the Files view alone: Ctrl-E, which goes from the tree to the list and back.

local view = require("herdr.view")

local M = {}

---The open picker of a source in this tab page, if one is. Until Snacks is loaded none can be, and the module looks
---before that: a start that lacks a plugin has lazy.nvim's window open first, which changes the size of a window.
---@param source string
local function picker(source)
  return _G.Snacks and Snacks.picker.get({ source = source })[1] or nil
end

---@param win integer
---@return boolean
local function is_float(win)
  return vim.api.nvim_win_get_config(win).relative ~= ""
end

---The explorer that is open in this tab page, if one is: the tree of the Files view, which is a float over the whole
---screen, or one the owner opened, which has a column beside the files.
---@param whole boolean the tree of the Files view
local function explorer(whole)
  local open = picker("explorer")
  local win = open and open.layout.root.win
  return win and vim.api.nvim_win_is_valid(win) and is_float(win) == whole and open or nil
end

---The open picker of the Files view, if it is open: its tree or its list.
local function files_picker()
  return explorer(true) or picker("files")
end

---The view this Neovim shows, by what is open.
---@return "files"|nil
local function shown()
  return files_picker() and "files" or nil
end

---The window a file is edited in, which is not the current window while the keyboard is in a view.
---It is the one a file picked in a view opens in, by the rule of Snacks, and the current one until Snacks is loaded.
---@return integer
local function file_window()
  return _G.Snacks and require("snacks.picker.core.main").new():get() or vim.api.nvim_get_current_win()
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
  local open = explorer(false)
  if not open then
    return nil
  end
  local win = open.layout.root.win
  if column.win ~= win then
    local laid = open.layout.opts.layout.width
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
  local of_a_picker = vim.iter(Snacks.picker.get()):any(function(open)
    return open:current_win() ~= nil
  end)
  if win ~= keep and is_float(win) and not of_a_picker then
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

-- The two shapes of the Files view, by the Snacks picker each is. The title says the key that goes to the other.
local SHAPE = {
  tree = { source = "explorer", title = "Tree · Ctrl-E: list · H: hidden · I: ignored", other = "list" },
  list = { source = "files", title = "List · Ctrl-E: tree · Alt-H: hidden · Alt-I: ignored", other = "tree" },
}

-- The shape the view opens in: the one it was last gone to.
local shape = "tree"

local revealed = { hidden = false, ignored = false }

---Gives the Files view the keyboard: the tree in its list of folders and files, in Normal mode, where / goes to what
---is typed, and the list where one types.
---@param open snacks.Picker
local function focus_files(open)
  if open.opts.source ~= SHAPE.tree.source then
    open:focus("input")
    return
  end
  in_normal_mode(function()
    open:focus("list")
  end)
end

---Opens the Files view in its shape, over the whole screen, with the file it stands at shown beside the names, or
---under them on a screen of fewer than 120 columns, as LazyVim lays its finder out. A file picked in it closes it.
---Snacks keeps one explorer in a tab page, so one the owner has open in a column goes as the tree comes.
---@param dir string
---@param at? { typed?: string, file?: string } what is typed in the list, and the file the tree stands at, which is
---else the current one
local function open_files(dir, at)
  at = at or {}
  local as = SHAPE[shape]
  -- Snacks lists each file twice where it is asked to list while it does, and it asks so by itself as it goes to the
  -- current file. So the folders down to the file are opened before the tree is listed.
  local file = shape == "tree" and (at.file or current_file()) or ""
  local in_tree = vim.fs.relpath(dir, file) ~= nil and vim.uv.fs_stat(file) ~= nil
  if in_tree then
    require("snacks.explorer.tree"):open(file)
  end
  local column_open = shape == "tree" and explorer(false)
  if column_open then
    column_open:close()
  end
  ---@param open snacks.Picker
  local function switch(open)
    local item = open:current()
    -- the tree stands at the file the list stood at, and the list has what was typed in the tree
    local there = { typed = open.input.filter.pattern, file = item and Snacks.picker.util.path(item) }
    local cwd = open:cwd()
    -- Insert mode ends only once a call is done, so the one of the input that goes would end that of the one that comes
    in_normal_mode(vim.schedule_wrap(function()
      open:close()
      shape = as.other
      open_files(cwd, there)
    end))
  end
  local opened = Snacks.picker.pick(as.source, {
    cwd = dir,
    title = as.title,
    pattern = shape == "list" and at.typed or nil,
    follow_file = false,
    hidden = revealed.hidden,
    ignored = revealed.ignored,
    on_close = function(open)
      revealed = { hidden = open.opts.hidden, ignored = open.opts.ignored }
    end,
    on_change = function(open)
      -- as the first one is shown, the tree goes to the file, so no other is shown before it, or to its top where it
      -- does not list the file, as with one that is hidden
      if in_tree then
        in_tree = false
        if not require("snacks.explorer.actions").reveal(open, file) then
          open.list:view(1)
        end
      end
    end,
    jump = { close = true },
    layout = {
      preset = function()
        return vim.o.columns >= 120 and "default" or "vertical"
      end,
      preview = true,
      fullscreen = true,
      -- the preset asks for thirty lines, and in a pane with fewer the file would lie over the view's lower edge
      layout = { min_height = 0 },
    },
    actions = { herdr_switch = switch },
    win = {
      input = { keys = { ["<c-e>"] = { "herdr_switch", mode = { "i", "n" } } } },
      list = { keys = { ["<c-e>"] = "herdr_switch" } },
    },
  })
  if in_tree then
    -- with a place to go to that is past the last, Snacks shows none before it has listed them all
    opened.list:set_target(math.huge)
  end
  -- a picker is listed only once it is shown, so the call of Snacks is given two seconds to show it: a view that comes
  -- later still comes, and the title says so then
  vim.wait(2000, function()
    return files_picker() ~= nil
  end, 10)
  local open = files_picker()
  if not open then
    return
  end
  focus_files(open)
end

---The Files view of `dir`, the working directory. An open one keeps its shape and what is typed in it. The tree follows
---the working directory and the files in it by itself, and asked again while it does it would list each twice. The list
---does not, so it lists the files anew, as an agent may have made some since.
---@param dir string
local function files(dir)
  local open = files_picker()
  if not open then
    open_files(dir)
    return
  end
  if open:cwd() ~= dir or open.opts.source == SHAPE.list.source then
    open:set_cwd(dir)
    open:find()
  end
  focus_files(open)
end

---Closes the Files view, if it is open. Snacks closes a picker that loses the keyboard, so none is open in another
---tab page.
local function close_files()
  local open = files_picker()
  if open then
    open:close()
  end
end

-- What each name a call gives shows: for `ide` it is what is under the Files view, which has none of its own.
local SHOW = { files = files, ide = close_files }

---Moves the working directory to `dir`, by the name the system has for it, which is the one Neovim has for where
---it is: a link to a folder, or a / after it, is that folder. Nothing moves, and no DirChanged comes, when Neovim
---is there already. An open tree goes along by itself, and lists a folder it was in before as it was then, so what it
---has of that one is let go of first.
---@param dir string
---@return string dir by that name
local function move(dir)
  dir = vim.uv.fs_realpath(dir) or dir
  if dir ~= vim.uv.cwd() then
    require("snacks.explorer.tree"):refresh(dir)
    vim.api.nvim_set_current_dir(dir)
  end
  return dir
end

---Shows the Files view with the keyboard in it, in `dir`, or for `ide` what is under it.
---@param name "files"|"ide"
---@param dir string
---@return string view the view this Neovim then shows, or "" for none
function M.go(name, dir)
  local show = SHOW[name] or error("herdr: no view " .. tostring(name))
  return heard(function()
    end_pending()
    hide_float()
    show(move(dir))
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
  local view = vim.iter(vim.api.nvim_tabpage_list_wins(0)):find(function(win)
    return vim.w[win].snacks_layout and not is_float(win)
  end)
  local current = vim.api.nvim_get_current_win()
  local empty = vim.api.nvim_create_buf(false, true)
  vim.bo[empty].bufhidden = "wipe"
  local win =
    vim.api.nvim_open_win(empty, false, { split = "right", win = view or (is_float(current) and other or current) })
  local beside = column_window()
  if beside then
    set_column(beside, column.width)
  end
  return win
end

---Opens a file at a line and a column, each counted from 1 and the column in bytes, as Neovim counts its own, in
---the window a file is edited in, never in a view's, and in one of its own where no window is one. With no line it
---opens at the top, and with no column at the line's start. A view closes, as it does when a file is picked in it, and
---an explorer stays.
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
    close_files()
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

---Makes the call Herdr started this Neovim with, `go` or `open` as one through the socket is written, once what loads
---the config is done. One that fails is told here: Herdr waits for the title of the view, and hears no answer.
local function first_call()
  local call = vim.g.herdr_start
  vim.g.herdr_start = nil
  if call then
    vim.schedule(function()
      local ok, err = pcall(vim.api.nvim_eval, call)
      if not ok then
        vim.notify(err:match("herdr: [^\n]*") or err, vim.log.levels.ERROR)
      end
    end)
  end
end

---Turns the title on and keeps it to the view, the current file and the working directory, however they change,
---and keeps the explorer's column to its width through a screen made narrow. Then makes the call this Neovim was
---started with.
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
  first_call()
end

return M
