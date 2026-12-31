-- The herdr module on the config: nvim --clean --headless -l nvim/tests/herdr.test.lua
-- The Neovim that runs this file has no config. The harness beside this file, scratch.lua, makes each case a scratch
-- folder under /tmp with a repo in it, starts the config's Neovim there with no screen and a socket, and asks it
-- through that socket. This file holds what is the module's own: its asks, and its cases.
-- That Neovim reads the plugins of whoever runs this file, and keeps its state and its cache in the scratch folder.
-- Each case prints its name, and the run ends with 1 when one fails. The Neovim and the folder go after each case.

-- by its path, from the folder this file is in, and never by require: the Neovim that runs this file has no config,
-- and looks for a module in its working folder
local harness = dofile(vim.fs.dirname(debug.getinfo(1, "S").source:sub(2)) .. "/scratch.lua")("ranch-herdr-test")
local same, till, write, git, jobs = harness.same, harness.till, harness.write, harness.git, harness.jobs

---What this file asks of the module, of the views and of the title, given to a Neovim the harness started.
local function asks(nvim)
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
    for title in table.concat(nvim.written):gmatch("\27%][02];(.-)[\7\27]") do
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

  ---The title is that one, and no event that is still to come changes it.
  function nvim.title_stays(want)
    for _ = 1, 10 do
      same(nvim.title(), want)
      vim.wait(30)
    end
  end

  function nvim.mode_is(want)
    till("the mode " .. want, function()
      return nvim.ask("return vim.fn.mode()") == want
    end)
  end

  ---What is open of an explorer in a column, as the owner opens one, and where the keyboard is.
  function nvim.explorer()
    return nvim.ask([[
      local picker = Snacks.picker.get({ source = "explorer" })[1]
      if picker and vim.api.nvim_win_get_config(picker.layout.root.win).relative ~= "" then
        picker = nil
      end
      local item = picker and picker:current()
      return {
        open = picker and 1 or 0,
        cwd = picker and picker:cwd(),
        file = item and item.file,
        filetype = vim.bo.filetype,
      }
    ]])
  end

  ---Opens the explorer by hand, as LazyVim's key does, with the keyboard in its list.
  function nvim.open_explorer()
    nvim.ask("Snacks.explorer()")
    till("the explorer", function()
      return nvim.ask("return vim.bo.filetype") == "snacks_picker_list"
    end)
  end

  ---What is open of the Files view: its shape, its folder, the files and folders it lists, what is typed in it, the
  ---one it stands at, the one its preview shows, and where the keyboard is.
  function nvim.files()
    return nvim.ask([[
      local open = Snacks.picker.get({ source = "files" })
      local tree = Snacks.picker.get({ source = "explorer" })[1]
      if tree and vim.api.nvim_win_get_config(tree.layout.root.win).relative ~= "" then
        table.insert(open, tree)
      end
      local picker = open[1]
      local cwd = picker and picker:cwd()
      local function name(item)
        return item and (vim.fs.relpath(cwd, Snacks.picker.util.path(item)) or item.file)
      end
      return {
        open = #open,
        shape = picker and (picker == tree and "tree" or "list"),
        listing = picker and tostring(picker.finder.items),
        loading = picker ~= nil and picker:is_active() == true,
        cwd = cwd,
        files = vim.iter(picker and picker:items() or {}):map(name):totable(),
        typed = picker and picker.input.filter.pattern,
        at = picker and name(picker:current()),
        previewed = picker and name(picker.preview.item),
        filetype = vim.bo.filetype,
      }
    ]])
  end

  ---The Files view once it is in that shape and lists these, in any order, and has listed no more for a while. As it
  ---opens, Snacks lists a tree again when git has said what is changed, and a key typed in those few milliseconds, as
  ---only a case can, is lost.
  function nvim.files_are(shape, files)
    local got, listing, since
    local ok, view = pcall(till, "the files", function()
      got = nvim.files()
      table.sort(got.files)
      if got.shape ~= shape or got.loading or not vim.deep_equal(got.files, files) then
        listing = nil
        return false
      end
      if got.listing ~= listing then
        listing, since = got.listing, vim.uv.hrtime()
      end
      return vim.uv.hrtime() - since > 150e6 and got
    end)
    if not ok then
      error(("the files are %s, want a %s of %s"):format(vim.inspect(got), shape, vim.inspect(files)), 2)
    end
    return view
  end

  ---Waits until the Files view stands at that file and shows it.
  function nvim.files_at(file)
    till("the view at " .. file, function()
      local got = nvim.files()
      return got.at == file and got.previewed == file
    end)
  end

  function nvim.type(keys)
    vim.rpcrequest(nvim.chan, "nvim_input", keys)
  end

  ---The git status pickers that are open, in every tab page.
  function nvim.statuses()
    return nvim.ask("return #Snacks.picker.get({ source = 'git_status', tab = false })")
  end

  ---Opens a git status picker as the owner does, which is no view of the module's, and waits until it lists both
  ---files of change_two and one types in it.
  function nvim.open_status()
    nvim.ask("Snacks.picker.git_status()")
    till("the git status picker", function()
      return nvim.ask([[
        local picker = Snacks.picker.get({ source = "git_status" })[1]
        return picker and not picker:is_active() and #picker:items() == 2 and vim.bo.filetype == "snacks_picker_input"
      ]])
    end)
    nvim.mode_is("i")
  end

  ---Keeps what the module says to the owner, to be read with nvim.notices().
  ---Noice looks once a second at whether vim.notify is its own, and says so through it when it is not, so a case that
  ---runs that long would keep a notice of Noice's: Noice is told this one is its own.
  function nvim.keep_notices()
    nvim.ask([[
      _G.notices = {}
      local notify = vim.notify
      vim.notify = function(text, ...)
        table.insert(_G.notices, text)
        return notify(text, ...)
      end
      local ok, source = pcall(require, "noice.source.notify")
      if ok then
        source.notify = vim.notify
      end
    ]])
  end

  function nvim.notices()
    return nvim.ask("return _G.notices")
  end

  ---The buffers a file could be read into or a window could leave behind: each one with a name, and each one with no
  ---name and no type. A plugin's own has a type and no name, as a notice has that pops up while mason installs a
  ---language server.
  function nvim.buffers()
    return nvim.ask([[
      return vim.tbl_filter(function(buf)
        return vim.api.nvim_buf_get_name(buf) ~= "" or vim.bo[buf].filetype == ""
      end, vim.api.nvim_list_bufs())
    ]])
  end

  ---Makes the terminal that wide, as a window dragged or tiled does, and waits until Neovim's screen is.
  function nvim.resize(to)
    vim.fn.jobresize(nvim.job, to, 24)
    till("a screen of " .. to .. " columns", function()
      return nvim.ask("return vim.o.columns") == to
    end)
  end

  ---How wide the explorer's column is once it has settled there: the same in ten asks in a row.
  function nvim.explorer_width()
    local last, times = nil, 0
    return till("the explorer's column at one width", function()
      local width = nvim.ask([[
        local picker = Snacks.picker.get({ source = "explorer" })[1]
        return picker and vim.api.nvim_win_get_width(picker.list.win.win)
      ]])
      times = width == last and times + 1 or 1
      last = width
      return times >= 10 and width
    end)
  end

  ---How wide the window of a file is.
  function nvim.file_width(path)
    return nvim.ask("return vim.api.nvim_win_get_width(vim.fn.bufwinid(...))", path)
  end

  ---Gives the explorer's column a width, as a drag of its edge does.
  function nvim.drag_explorer(to)
    nvim.ask("vim.api.nvim_win_set_width(Snacks.picker.get({ source = 'explorer' })[1].layout.root.win, ...)", to)
  end

  function nvim.open(path, line, col, dir)
    return nvim.ask("return require('herdr').open(...)", path, line, col, dir)
  end

  ---How many windows of the tab page are no float.
  function nvim.splits()
    return nvim.ask([[
      return #vim.tbl_filter(function(win)
        return vim.api.nvim_win_get_config(win).relative == ""
      end, vim.api.nvim_tabpage_list_wins(0))
    ]])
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
  return nvim
end

---One staged change and one unstaged change in the scratch repo.
local function change_two(s)
  write(s.repo .. "/one.txt", "one\nmore\n")
  git(s.repo, "add", "one.txt")
  write(s.repo .. "/two.txt", "two\nmore\n")
end

---Runs one case as the harness does, with the asks of this file on each Neovim the case starts.
local function case(name, fn)
  harness.case(name, function(s, start_nvim)
    fn(s, function(...)
      return asks(start_nvim(...))
    end)
  end)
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

-- The scratch repo, as the tree lists it with its folder closed and open, and as the list does.
local CLOSED = { ".", "one.txt", "sub", "two.txt" }
local OPENED = { ".", "one.txt", "sub", "sub/deep.txt", "two.txt" }
local LISTED = { "one.txt", "sub/deep.txt", "two.txt" }

case("go to Files opens the tree of the repo with the keyboard in it and shows a file", function(s, start_nvim)
  local nvim = start_nvim()
  same(nvim.go("files", s.repo), "files")
  local tree = nvim.files_are("tree", CLOSED)
  same({ tree.open, tree.cwd, tree.filetype }, { 1, s.repo, "snacks_picker_list" })
  nvim.mode_is("n")
  nvim.type("G")
  nvim.files_at("two.txt")
  nvim.title_is("Files · repo")
end)

case("the tree stands at the current file, with its folder open", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/sub/deep.txt")
  same(nvim.go("files", s.repo), "files")
  nvim.files_are("tree", OPENED)
  nvim.files_at("sub/deep.txt")
  nvim.title_is("Files · deep.txt")
end)

-- Snacks lists a big folder in parts, and shows the first part before it has the rest. The first file it shows is what
-- is asked: it lists them all anew as git's marks come, and on a busy Mac the preview is at the top for a moment then.
case(
  "the tree stands at the current file, the last of a big folder, and shows no other before it",
  function(s, start_nvim)
    for i = 1, 3000 do
      write(("%s/sub/%04d.txt"):format(s.repo, i), "text\n")
    end
    local nvim = start_nvim()
    nvim.ask("vim.cmd.edit(...)", s.repo .. "/sub/3000.txt")
    nvim.ask([[
    _G.shown = {}
    local preview = require("snacks.picker.core.preview")
    local show = preview.show
    preview.show = function(self, picker)
      table.insert(_G.shown, vim.fs.basename(picker:current().file))
      return show(self, picker)
    end
  ]])
    nvim.go("files", s.repo)
    nvim.files_at("sub/3000.txt")
    same(nvim.ask("return _G.shown[1]"), "3000.txt")
  end
)

case("the tree stands at its top where it does not list the current file", function(s, start_nvim)
  write(s.repo .. "/.hidden", "text\n")
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/.hidden")
  nvim.go("files", s.repo)
  nvim.files_are("tree", CLOSED)
  nvim.files_at(".")
end)

case("in the tree Enter opens a folder, and a file alone with the tree gone", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.go("files", s.repo)
  nvim.files_are("tree", CLOSED)
  nvim.type("j<CR>")
  nvim.files_are("tree", OPENED)
  nvim.type("j")
  nvim.files_at("sub/deep.txt")
  nvim.type("<CR>")
  nvim.title_is("nvim · deep.txt")
  nvim.mode_is("n")
  same(nvim.at().file, s.repo .. "/sub/deep.txt")
  same({ nvim.files().open, nvim.splits() }, { 0, 1 })
end)

case("what is typed in the tree leaves the files it names, each in its folder", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.go("files", s.repo)
  nvim.files_are("tree", CLOSED)
  nvim.type("/deep")
  nvim.files_are("tree", { ".", "sub", "sub/deep.txt" })
end)

case("Ctrl-E goes from the tree to the list and back, to the file the list stood at", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  nvim.go("files", s.repo)
  nvim.files_are("tree", CLOSED)
  nvim.type("<C-e>")
  same(nvim.files_are("list", LISTED).filetype, "snacks_picker_input")
  nvim.mode_is("i")
  nvim.title_is("Files · one.txt")
  nvim.type("deep")
  nvim.files_are("list", { "sub/deep.txt" })
  nvim.type("<C-e>")
  same(nvim.files_are("tree", OPENED).filetype, "snacks_picker_list")
  nvim.files_at("sub/deep.txt")
  nvim.mode_is("n")
  same(nvim.files().open, 1)
  nvim.title_is("Files · one.txt")
end)

local ALL_CLOSED = { ".", ".git", ".gitignore", "made.txt", "one.txt", "sub", "two.txt" }
local ALL_LISTED = { ".gitignore", "made.txt", "one.txt", "sub/deep.txt", "two.txt" }

local function add_hidden_and_ignored(s)
  write(s.repo .. "/.gitignore", "made.txt\n")
  write(s.repo .. "/made.txt", "made\n")
end

case("H and I show hidden and ignored files in the tree, after a close and in the list too", function(s, start_nvim)
  add_hidden_and_ignored(s)
  local nvim = start_nvim()
  nvim.go("files", s.repo)
  nvim.files_are("tree", CLOSED)
  nvim.type("H")
  nvim.files_are("tree", { ".", ".gitignore", "one.txt", "sub", "two.txt" })
  nvim.type("I")
  nvim.files_are("tree", ALL_CLOSED)
  same(nvim.go("ide", s.repo), "")
  nvim.go("files", s.repo)
  nvim.files_are("tree", ALL_CLOSED)
  nvim.type("<C-e>")
  nvim.files_are("list", ALL_LISTED)
end)

case("Alt-H and Alt-I show them in the list, after a close and in the tree too", function(s, start_nvim)
  add_hidden_and_ignored(s)
  local nvim = start_nvim()
  nvim.go("files", s.repo)
  nvim.files_are("tree", CLOSED)
  nvim.type("<C-e>")
  nvim.files_are("list", LISTED)
  nvim.type("<A-h>")
  nvim.files_are("list", { ".gitignore", "one.txt", "sub/deep.txt", "two.txt" })
  nvim.type("<A-i>")
  nvim.files_are("list", ALL_LISTED)
  same(nvim.go("ide", s.repo), "")
  nvim.mode_is("n")
  nvim.go("files", s.repo)
  nvim.files_are("list", ALL_LISTED)
  nvim.type("made")
  nvim.files_are("list", { "made.txt" })
  nvim.type("<C-e>")
  nvim.files_are("tree", ALL_CLOSED)
  nvim.files_at("made.txt")
  nvim.type("H")
  nvim.files_are("tree", { ".", "made.txt", "one.txt", "sub", "two.txt" })
  nvim.type("<C-e>")
  nvim.files_are("list", { "made.txt", "one.txt", "sub/deep.txt", "two.txt" })
end)

-- Snacks shows a folder with no line numbers, and leaves them out of a file it shows in its place at once.
case("the file the tree is gone to has its lines numbered", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.go("files", s.repo)
  for _ = 1, 3 do
    nvim.type("<C-e>")
    nvim.files_are("list", LISTED)
    nvim.type("deep")
    nvim.files_at("sub/deep.txt")
    nvim.type("<C-e>")
    nvim.files_are("tree", OPENED)
    nvim.files_at("sub/deep.txt")
    local lines = nvim.ask([[
      vim.cmd.redraw()
      local win = Snacks.picker.get()[1].preview.win.win
      local at = vim.fn.win_screenpos(win)
      -- its lines come under its border
      return vim.iter({ 1, 2, 3 }):map(function(row)
        local cells = vim.iter(vim.fn.range(at[2], at[2] + 18)):map(function(col)
          return vim.fn.screenstring(at[1] + row, col)
        end)
        return (vim.trim(cells:join("")):gsub("%s+", " "))
      end):totable()
    ]])
    same(lines, { "1 alpha", "2 beta", "3 gamma delta" })
  end
end)

case("the list has what was typed in the tree", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.go("files", s.repo)
  nvim.files_are("tree", CLOSED)
  nvim.type("/two")
  nvim.files_are("tree", { ".", "two.txt" })
  nvim.type("<C-e>")
  same(nvim.files_are("list", { "two.txt" }).typed, "two")
  -- and one types on in it, at the end
  nvim.type(".tx")
  till("what is typed on", function()
    return nvim.files().typed == "two.tx"
  end)
  nvim.mode_is("i")
end)

case("a file picked in the list is open alone, and Files opens as a list the next time", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.go("files", s.repo)
  nvim.type("<C-e>")
  nvim.files_are("list", LISTED)
  nvim.type("deep")
  nvim.files_are("list", { "sub/deep.txt" })
  nvim.type("<CR>")
  nvim.title_is("nvim · deep.txt")
  nvim.mode_is("n")
  same(nvim.at().file, s.repo .. "/sub/deep.txt")
  same({ nvim.files().open, nvim.splits() }, { 0, 1 })
  same(nvim.go("files", s.repo), "files")
  same(nvim.files_are("list", LISTED).open, 1)
end)

-- On a screen as wide as half of Herdr's window, on a narrow one and on a wide one, each as low as half of its height. The
-- view leaves the last line alone, that of messages, and its lower edge is under the file and not behind it.
case("Files fills the screen in both shapes, and shows the file under the names or beside them", function(s, start_nvim)
  for _, columns in ipairs({ 80, 50, 160 }) do
    s.sock = s.root .. "/" .. columns .. ".sock"
    local nvim = start_nvim(s.repo, columns)
    nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
    for _, shape in ipairs({ "tree", "list" }) do
      same(nvim.go("files", s.repo), "files")
      nvim.files_are(shape, shape == "tree" and CLOSED or LISTED)
      local laid = nvim.ask([[
        local picker = Snacks.picker.get()[1]
        local function box(win)
          local at = vim.fn.win_screenpos(win)
          return { top = at[1], left = at[2], width = vim.fn.winwidth(win), height = vim.fn.winheight(win) }
        end
        return {
          root = box(picker.layout.root.win),
          names = box(picker.list.win.win),
          preview = box(picker.preview.win.win),
        }
      ]])
      same({ shape, laid.root.top, laid.root.left }, { shape, 1, 1 })
      same({ laid.root.width >= columns - 2, laid.root.height >= 24 - 4 }, { true, true })
      same({ shape, columns, laid.preview.top + laid.preview.height + 1 }, { shape, columns, 23 })
      local under, beside = laid.preview.top > laid.names.top, laid.preview.left > laid.names.left
      same({ shape, under, beside }, { shape, columns < 120, columns >= 120 })
      nvim.type("<C-e>")
    end
  end
end)

-- An agent makes and removes files in the pane beside it, while the view is hidden or left.
case("go to Files gives an open list the keyboard, keeps what is typed and lists a new file", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.go("files", s.repo)
  nvim.type("<C-e>")
  nvim.files_are("list", LISTED)
  nvim.type("txt")
  till("what is typed", function()
    return nvim.files().typed == "txt"
  end)
  write(s.repo .. "/three.txt", "three\n")
  same(nvim.go("files", s.repo), "files")
  local list = nvim.files_are("list", { "one.txt", "sub/deep.txt", "three.txt", "two.txt" })
  same({ list.open, list.typed, list.filetype }, { 1, "txt", "snacks_picker_input" })
  nvim.mode_is("i")
end)

case("an open tree lists a new file by itself, and go to Files gives it the keyboard", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.go("files", s.repo)
  nvim.files_are("tree", CLOSED)
  write(s.repo .. "/three.txt", "three\n")
  nvim.files_are("tree", { ".", "one.txt", "sub", "three.txt", "two.txt" })
  -- the keyboard in the preview, which is a window of the view: it is not hidden as another plugin's float is
  nvim.ask("Snacks.picker.get({ source = 'explorer' })[1]:focus('preview')")
  same(nvim.go("files", s.repo), "files")
  same(nvim.files().filetype, "snacks_picker_list")
  same(nvim.ask("return Snacks.picker.get({ source = 'explorer' })[1].preview.win:valid()"), true)
end)

case("go with another folder moves the working directory there and keeps the open buffers", function(s, start_nvim)
  for _, shape in ipairs({ "tree", "list" }) do
    s.sock = s.root .. "/" .. shape .. ".sock"
    local nvim = start_nvim()
    nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
    nvim.ask("vim.cmd.edit(...)", s.repo .. "/two.txt")
    nvim.go("files", s.repo)
    if shape == "list" then
      nvim.type("<C-e>")
    end
    nvim.files_are(shape, shape == "tree" and CLOSED or LISTED)
    same(nvim.go("files", s.other), "files")
    same(nvim.ask("return vim.fn.getcwd()"), s.other)
    local view = nvim.files_are(shape, shape == "tree" and { ".", "else.txt" } or { "else.txt" })
    same({ view.open, view.cwd }, { 1, s.other })
    same(nvim.ask("return vim.fn.buflisted(...)", s.repo .. "/one.txt"), 1)
    same(nvim.ask("return vim.fn.buflisted(...)", s.repo .. "/two.txt"), 1)
    nvim.title_is("Files · two.txt")
  end
end)

-- With no watch of the folders, as a watch that starts is told of what was done right before it.
case("an open tree gone to another folder and back lists what came and went meanwhile", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("Snacks.picker.sources.explorer.watch = false")
  nvim.go("files", s.repo)
  nvim.files_are("tree", CLOSED)
  local function there_and_back(change, files)
    nvim.go("files", s.other)
    nvim.files_are("tree", { ".", "else.txt" })
    change()
    nvim.go("files", s.repo)
    nvim.files_are("tree", files)
  end
  there_and_back(function()
    write(s.repo .. "/three.txt", "three\n")
  end, { ".", "one.txt", "sub", "three.txt", "two.txt" })
  there_and_back(function()
    vim.fs.rm(s.repo .. "/three.txt")
  end, CLOSED)
end)

-- Snacks closes an open explorer where a second is asked for, and opens none.
case("go to Files with an explorer open in a column opens the tree in its place", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.open_explorer()
  same(nvim.go("files", s.repo), "files")
  nvim.files_are("tree", CLOSED)
  same({ nvim.files().open, nvim.explorer().open, nvim.splits() }, { 1, 0, 1 })
end)

case("go to IDE from Files closes it and gives the file the keyboard", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  same(nvim.go("files", s.repo), "files")
  same(nvim.go("ide", s.repo), "")
  nvim.mode_is("n")
  same({ nvim.files().open, nvim.splits() }, { 0, 1 })
  same(nvim.at().file, s.repo .. "/one.txt")
  nvim.title_is("nvim · one.txt")
end)

case("go to IDE with no view open moves the working directory and leaves the rest as it is", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/sub/deep.txt")
  nvim.ask("vim.api.nvim_win_set_cursor(0, { 3, 6 })")
  nvim.open_explorer()
  nvim.ask("vim.api.nvim_set_current_win(vim.fn.bufwinid(...))", s.repo .. "/sub/deep.txt")
  same(nvim.go("ide", s.repo .. "/sub"), "")
  same(nvim.ask("return vim.fn.getcwd()"), s.repo .. "/sub")
  same(nvim.at(), { file = s.repo .. "/sub/deep.txt", line = 3, col = 7, holds_a_file = true })
  same(nvim.explorer().open, 1)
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

case("go by a link to the folder Neovim is in, or with a / after it, moves nothing", function(s, start_nvim)
  assert(vim.uv.fs_symlink(s.repo, s.root .. "/link"))
  local nvim = start_nvim()
  nvim.go("files", s.repo)
  nvim.ask([[
    _G.moves = 0
    vim.api.nvim_create_autocmd("DirChanged", {
      callback = function()
        _G.moves = _G.moves + 1
      end,
    })
  ]])
  same(nvim.go("files", s.root .. "/link"), "files")
  same(nvim.go("files", s.repo .. "/"), "files")
  same(nvim.ask("return { vim.fn.getcwd(), _G.moves }"), { s.repo, 0 })
  same(nvim.files().cwd, s.repo)
end)

case("go to Files from Insert mode in a file ends in Normal mode in the tree", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  nvim.ask("vim.cmd.startinsert()")
  nvim.mode_is("i")
  same(nvim.go("files", s.repo), "files")
  nvim.mode_is("n")
  same(nvim.files().filetype, "snacks_picker_list")
end)

-- which-key waits for the next key of Visual and Operator-pending mode in an event of its own, in which no other
-- event is heard, and a call may come while it waits.
case(
  "go to Files from Visual mode in a file ends in Normal mode in the tree, and the title follows",
  function(s, start_nvim)
    local nvim = start_nvim()
    nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
    vim.rpcrequest(nvim.chan, "nvim_input", "V")
    nvim.mode_is("V")
    same(nvim.go("files", s.repo), "files")
    nvim.mode_is("n")
    same(nvim.files().filetype, "snacks_picker_list")
    nvim.title_is("Files · one.txt")
  end
)

---Opens a float that takes the keyboard, as lazygit's or :Lazy's does, with a terminal in it when `term`.
---@return integer buf the float's buffer
---@return integer? job its terminal's
local function float(nvim, term)
  return unpack(nvim.ask(
    [[
      local buf = vim.api.nvim_create_buf(false, true)
      vim.api.nvim_open_win(buf, true, { relative = "editor", row = 1, col = 1, width = 40, height = 10 })
      if not ... then
        return { buf }
      end
      local job = vim.fn.jobstart({ "sh" }, { term = true })
      vim.cmd.startinsert()
      return { buf, job }
    ]],
    term
  ))
end

case("go to Files from a float that has the keyboard hides the float and shows the tree", function(s, start_nvim)
  local nvim = start_nvim()
  local buf = float(nvim)
  same(nvim.go("files", s.repo), "files")
  same(nvim.files().filetype, "snacks_picker_list")
  same(nvim.ask("return #vim.fn.win_findbuf(...)", buf), 0)
end)

-- Seen 2026-12-09 with a second window tiled beside Herdr's: the pane was 29 columns wide for a while, and the
-- explorer's column was 6 wide from then on.
case("the explorer's column is as wide after the screen was narrow as it was before", function(s, start_nvim)
  local nvim = start_nvim(s.repo, 120)
  nvim.open_explorer()
  local before = nvim.explorer_width()
  nvim.resize(29)
  nvim.explorer_width()
  nvim.resize(120)
  same(nvim.explorer_width(), before)
end)

-- With the keyboard in a file Neovim keeps that file's window 20 columns, by 'winwidth', and squeezes the column more.
case(
  "the explorer's column is as wide again after the keyboard went to a file on a narrow screen",
  function(s, start_nvim)
    local nvim = start_nvim(s.repo, 120)
    nvim.open_explorer()
    same(nvim.explorer_width(), 40)
    nvim.resize(29)
    nvim.open("one.txt", 1, 1, s.repo)
    same({ nvim.explorer_width(), nvim.file_width(s.repo .. "/one.txt") }, { 8, 20 })
    nvim.resize(120)
    same(nvim.explorer_width(), 40)
  end
)

case("the explorer's column is as wide again after a screen made narrow in two steps", function(s, start_nvim)
  local nvim = start_nvim(s.repo, 120)
  nvim.open_explorer()
  nvim.resize(29)
  nvim.resize(12)
  same(nvim.explorer_width(), 6)
  nvim.resize(120)
  same(nvim.explorer_width(), 40)
end)

case("an explorer opened on a narrow screen has its layout's width once the screen is wide", function(s, start_nvim)
  local nvim = start_nvim(s.repo, 29)
  nvim.open_explorer()
  same(nvim.explorer_width() < 40, true)
  nvim.resize(120)
  same(nvim.explorer_width(), 40)
end)

case(
  "a width the owner gave the explorer's column is the one it has again after a narrow screen",
  function(s, start_nvim)
    local nvim = start_nvim(s.repo, 120)
    nvim.open_explorer()
    nvim.drag_explorer(25)
    same(nvim.explorer_width(), 25)
    nvim.resize(29)
    nvim.open("one.txt", 1, 1, s.repo)
    same(nvim.explorer_width(), 8)
    nvim.resize(120)
    same(nvim.explorer_width(), 25)
    nvim.drag_explorer(60)
    same(nvim.explorer_width(), 60)
    nvim.resize(29)
    nvim.resize(120)
    same(nvim.explorer_width(), 60)
  end
)

case(
  "the columns a screen gains go to the explorer's column first, and a file's window keeps its own",
  function(s, start_nvim)
    local nvim = start_nvim(s.repo, 120)
    nvim.open_explorer()
    nvim.open("one.txt", 1, 1, s.repo)
    nvim.resize(29)
    same({ nvim.explorer_width(), nvim.file_width(s.repo .. "/one.txt") }, { 8, 20 })
    nvim.resize(50)
    same({ nvim.explorer_width(), nvim.file_width(s.repo .. "/one.txt") }, { 29, 20 })
    nvim.resize(70)
    same({ nvim.explorer_width(), nvim.file_width(s.repo .. "/one.txt") }, { 40, 29 })
  end
)

-- Neovim squeezes the column for a new window too, and a window that closes gives its columns to a file's window.
case(
  "the explorer's column squeezed for a split that closed again is not held to be that narrow",
  function(s, start_nvim)
    local nvim = start_nvim(s.repo, 120)
    nvim.open_explorer()
    nvim.open("one.txt", 1, 1, s.repo)
    nvim.resize(60)
    same({ nvim.explorer_width(), nvim.file_width(s.repo .. "/one.txt") }, { 39, 20 })
    nvim.ask("vim.cmd.vsplit()")
    same(nvim.explorer_width(), 33)
    nvim.ask("vim.cmd.close()")
    same({ nvim.explorer_width(), nvim.file_width(s.repo .. "/one.txt") }, { 33, 26 })
    nvim.resize(120)
    same(nvim.explorer_width(), 40)
  end
)

-- Neovim takes from the windows of fixed width in turn, so one of them can still be wide while the column is squeezed.
case("another window of fixed width beside the explorer's column is no room to spare", function(s, start_nvim)
  local nvim = start_nvim(s.repo, 120)
  nvim.open_explorer()
  nvim.open("one.txt", 1, 1, s.repo)
  nvim.ask([[
    local file = vim.api.nvim_get_current_win()
    vim.cmd("topleft vsplit two.txt")
    vim.wo.winfixwidth = true
    vim.api.nvim_win_set_width(0, 30)
    vim.api.nvim_set_current_win(file)
  ]])
  same({ nvim.explorer_width(), nvim.file_width(s.repo .. "/two.txt") }, { 40, 30 })
  nvim.resize(80)
  same(
    { nvim.explorer_width(), nvim.file_width(s.repo .. "/two.txt"), nvim.file_width(s.repo .. "/one.txt") },
    { 28, 30, 20 }
  )
  nvim.resize(120)
  same(nvim.explorer_width(), 40)
end)

-- As a window manager tiles it, in one step. With the keyboard in a file so narrow a screen leaves the column nothing.
case(
  "the explorer's column is as wide again after a screen so narrow that it had no column left",
  function(s, start_nvim)
    local nvim = start_nvim(s.repo, 120)
    nvim.open_explorer()
    nvim.open("one.txt", 1, 1, s.repo)
    for _, narrow in ipairs({ 25, 24, 23, 22, 21 }) do
      nvim.resize(narrow)
      same(nvim.explorer_width() < 20, true)
      nvim.resize(120)
      same({ narrow, nvim.explorer_width() }, { narrow, 40 })
    end
  end
)

-- A window under the others is as wide as the screen, and has no column to give to the one beside a file.
case("a window under the explorer's column and the file is no room to spare", function(s, start_nvim)
  local nvim = start_nvim(s.repo, 120)
  nvim.open_explorer()
  nvim.open("one.txt", 1, 1, s.repo)
  nvim.ask("vim.cmd('botright 5split two.txt') vim.cmd.wincmd('p')")
  for _, narrow in ipairs({ 60, 45, 29, 24 }) do
    nvim.resize(narrow)
    same(nvim.explorer_width() < 40, true)
    nvim.resize(120)
    same({ narrow, nvim.explorer_width() }, { narrow, 40 })
  end
end)

case("the columns the explorer's column is given back come from every file's window alike", function(s, start_nvim)
  local nvim = start_nvim(s.repo, 120)
  nvim.open_explorer()
  nvim.open("one.txt", 1, 1, s.repo)
  nvim.ask("vim.cmd('vsplit two.txt')")
  -- at 24 and 29 columns Neovim lays the windows out past the screen's edge
  for _, narrow in ipairs({ 24, 29, 35, 60 }) do
    nvim.resize(narrow)
    same(nvim.explorer_width() < 40, true)
    nvim.resize(120)
    same(
      { narrow, nvim.explorer_width(), nvim.file_width(s.repo .. "/one.txt"), nvim.file_width(s.repo .. "/two.txt") },
      { narrow, 40, 39, 39 }
    )
  end
end)

case(
  "a width the owner gave the explorer's column is kept while a file's window has 21 columns left",
  function(s, start_nvim)
    local nvim = start_nvim(s.repo, 80)
    nvim.open_explorer()
    nvim.open("one.txt", 1, 1, s.repo)
    nvim.drag_explorer(58)
    same({ nvim.explorer_width(), nvim.file_width(s.repo .. "/one.txt") }, { 58, 21 })
    nvim.resize(29)
    nvim.resize(80)
    same(nvim.explorer_width(), 58)
  end
)

-- The column stays as narrow as the split made it, and a window that opens under it changes its height alone.
case("a new height of the explorer's column is no new width", function(s, start_nvim)
  local nvim = start_nvim(s.repo, 120)
  nvim.open_explorer()
  nvim.open("one.txt", 1, 1, s.repo)
  nvim.resize(60)
  same(nvim.explorer_width(), 39)
  nvim.ask("vim.cmd.vsplit()")
  same(nvim.explorer_width(), 33)
  nvim.ask("vim.cmd.close()")
  same({ nvim.explorer_width(), nvim.file_width(s.repo .. "/one.txt") }, { 33, 26 })
  nvim.ask("vim.cmd('botright 5split two.txt') vim.cmd.wincmd('p')")
  same(nvim.explorer_width(), 33)
  -- five columns more are not all it lost, and the width they give it is none the owner gave
  nvim.resize(65)
  same(nvim.explorer_width(), 38)
  nvim.resize(120)
  same(nvim.explorer_width(), 40)
end)

case("a column wider than its layout says is not made narrower by a screen that gains columns", function(s, start_nvim)
  local nvim = start_nvim(s.repo, 60)
  nvim.open_explorer()
  nvim.open("one.txt", 1, 1, s.repo)
  -- with no column to spare in the file's window the width is not kept, and it stays all the same
  nvim.drag_explorer(45)
  same({ nvim.explorer_width(), nvim.file_width(s.repo .. "/one.txt") }, { 45, 14 })
  nvim.resize(120)
  same(nvim.explorer_width(), 45)
end)

case(
  "a screen that only loses columns leaves the explorer's column and a file's window to Neovim",
  function(s, start_nvim)
    local nvim = start_nvim(s.repo, 120)
    nvim.open_explorer()
    nvim.open("one.txt", 1, 1, s.repo)
    nvim.resize(70)
    same({ nvim.explorer_width(), nvim.file_width(s.repo .. "/one.txt") }, { 40, 29 })
    nvim.resize(40)
    same({ nvim.explorer_width(), nvim.file_width(s.repo .. "/one.txt") }, { 19, 20 })
  end
)

case(
  "the explorer's column, once Snacks no longer answers, is Neovim's own and the owner is told once",
  function(s, start_nvim)
    local nvim = start_nvim(s.repo, 120)
    nvim.open_explorer()
    nvim.keep_notices()
    -- the title asks Snacks too, and would be told of first
    nvim.ask("vim.api.nvim_del_augroup_by_name('herdr_title')")
    nvim.ask("Snacks.picker.get = function() error('moved') end")
    nvim.ask("vim.v.errmsg = ''")
    nvim.resize(100)
    nvim.resize(110)
    vim.wait(200)
    local notices = nvim.notices()
    same({ #notices, notices[1] and notices[1]:find("moved", 1, true) ~= nil }, { 1, true })
    same(nvim.ask("return vim.v.errmsg"), "")
  end
)

case("go to a view the module does not have fails and opens nothing", function(s, start_nvim)
  change_two(s)
  local nvim = start_nvim()
  -- the changes of a repo are a page of Herdr's, and no view of this Neovim
  for _, name in ipairs({ "nope", "changes" }) do
    local ok, err = pcall(nvim.go, name, s.repo)
    same({ ok, tostring(err):find("herdr: no view " .. name, 1, true) ~= nil }, { false, true })
    same({ nvim.explorer().open, nvim.files().open, nvim.statuses() }, { 0, 0, 0 })
  end
end)

case("the title follows a finder opened and closed by hand", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("Snacks.picker.files()")
  nvim.title_is("Files · repo")
  nvim.ask("Snacks.picker.get({ source = 'files' })[1]:close()")
  nvim.title_is("nvim · repo")
end)

case("the title is the file's while an explorer opened by hand is beside it", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  nvim.title_is("nvim · one.txt")
  nvim.open_explorer()
  same(nvim.explorer().open, 1)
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

-- LazyVim reads lua/config/autocmds.lua as it starts when Neovim is given a file, before Snacks is loaded.
case("a Neovim started on a file has its title from the start and keeps it", function(s, start_nvim)
  local nvim = start_nvim(nil, nil, s.repo .. "/one.txt")
  nvim.title_is("nvim · one.txt")
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/two.txt")
  nvim.title_is("nvim · two.txt")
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

case("the title names no view while a git status picker opened by hand is open", function(s, start_nvim)
  change_two(s)
  local nvim = start_nvim()
  nvim.open_status()
  nvim.title_stays("nvim · repo")
  same(nvim.statuses(), 1)
end)

case("go to Files over a git status picker shows the tree over the whole screen", function(s, start_nvim)
  change_two(s)
  local nvim = start_nvim()
  nvim.open_status()
  same(nvim.go("files", s.repo), "files")
  nvim.files_are("tree", CLOSED)
  local tree = nvim.files()
  same({ tree.open, tree.filetype }, { 1, "snacks_picker_list" })
  nvim.title_is("Files · repo")
  same(nvim.go("ide", s.repo), "")
  same({ nvim.files().open, nvim.statuses(), nvim.splits() }, { 0, 0, 1 })
  nvim.title_is("nvim · repo")
end)

case("open with no view open puts the file at its line and column", function(s, start_nvim)
  -- in a terminal, where the dashboard is all that is open: it holds no file, Snacks marks it as the place of one,
  -- and the file takes its window
  local nvim = start_nvim(s.repo, 120)
  local deep = s.repo .. "/sub/deep.txt"
  till("the dashboard", function()
    return nvim.ask("return vim.bo.filetype") == "snacks_dashboard"
  end)
  same(nvim.open(deep, 3, 7, s.repo), "")
  same(nvim.at(), { file = deep, line = 3, col = 7, holds_a_file = true })
  same(nvim.splits(), 1)
  nvim.title_is("nvim · deep.txt")
end)

case("open from the explorer puts the file in a file's window, and the explorer stays", function(s, start_nvim)
  local nvim = start_nvim()
  local deep = s.repo .. "/sub/deep.txt"
  nvim.open_explorer()
  same(nvim.open(deep, 3, 7, s.repo), "")
  same(nvim.at(), { file = deep, line = 3, col = 7, holds_a_file = true })
  same(nvim.explorer().open, 1)
  nvim.title_is("nvim · deep.txt")
end)

case("open from the git status picker puts the file in a file's window and closes it", function(s, start_nvim)
  change_two(s)
  local nvim = start_nvim()
  local deep = s.repo .. "/sub/deep.txt"
  nvim.open_status()
  same(nvim.open(deep, 3, 7, s.repo), "")
  nvim.mode_is("n")
  same(nvim.at(), { file = deep, line = 3, col = 7, holds_a_file = true })
  same(nvim.statuses(), 0)
  nvim.title_is("nvim · deep.txt")
end)

case("open from Files puts the file in a file's window and closes the tree or the list", function(s, start_nvim)
  local nvim = start_nvim()
  local deep = s.repo .. "/sub/deep.txt"
  for _, shape in ipairs({ "tree", "list" }) do
    nvim.go("files", s.repo)
    if shape == "list" then
      nvim.type("<C-e>")
      nvim.mode_is("i")
    end
    same(nvim.files().shape, shape)
    same(nvim.open(deep, 2, 2, s.repo), "")
    nvim.mode_is("n")
    same(nvim.at(), { file = deep, line = 2, col = 2, holds_a_file = true })
    same({ nvim.files().open, nvim.splits() }, { 0, 1 })
    nvim.title_is("nvim · deep.txt")
  end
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

case("open from Replace mode in a file ends in Normal mode at the line and column", function(s, start_nvim)
  local nvim = start_nvim()
  local deep = s.repo .. "/sub/deep.txt"
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  nvim.ask("vim.cmd.startreplace()")
  nvim.mode_is("R")
  nvim.open(deep, 3, 7, s.repo)
  nvim.mode_is("n")
  same(nvim.at(), { file = deep, line = 3, col = 7, holds_a_file = true })
end)

case(
  "open from Visual mode in a file ends in Normal mode, and the file has its type and the title",
  function(s, start_nvim)
    local nvim = start_nvim()
    local deep = s.repo .. "/sub/deep.txt"
    nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
    vim.rpcrequest(nvim.chan, "nvim_input", "V")
    nvim.mode_is("V")
    nvim.open(deep, 3, 7, s.repo)
    nvim.mode_is("n")
    same(nvim.at(), { file = deep, line = 3, col = 7, holds_a_file = true })
    same(nvim.ask("return vim.bo.filetype"), "text")
    nvim.title_is("nvim · deep.txt")
  end
)

-- A selection left on would stretch to the place opened.
case(
  "open of the file shown, from Visual mode, ends it at the line and column with nothing selected",
  function(s, start_nvim)
    local nvim = start_nvim()
    local deep = s.repo .. "/sub/deep.txt"
    nvim.ask("vim.cmd.edit(...)", deep)
    vim.rpcrequest(nvim.chan, "nvim_input", "vl")
    nvim.mode_is("v")
    nvim.open(deep, 3, 7, s.repo)
    nvim.mode_is("n")
    same(nvim.at(), { file = deep, line = 3, col = 7, holds_a_file = true })
  end
)

-- An operator left waiting would take the next key as its motion, in the file opened.
case("open while an operator waits for its motion ends it, so the next key changes nothing", function(s, start_nvim)
  local nvim = start_nvim()
  local deep = s.repo .. "/sub/deep.txt"
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  vim.rpcrequest(nvim.chan, "nvim_input", "d")
  till("Operator-pending mode", function()
    return nvim.ask("return vim.fn.mode(1)") == "no"
  end)
  nvim.open(deep, 1, 1, s.repo)
  nvim.mode_is("n")
  vim.rpcrequest(nvim.chan, "nvim_input", "j")
  till("the cursor on the next line", function()
    return nvim.at().line == 2
  end)
  same(nvim.ask("return { vim.bo.modified, vim.api.nvim_buf_get_lines(0, 0, -1, true) }"), {
    false,
    { "alpha", "beta", "gamma delta" },
  })
end)

-- Over the file it would hide it, and the keys typed would go where the owner cannot see.
case("open from a float that has the keyboard hides the float, and the terminal in it runs on", function(s, start_nvim)
  local nvim = start_nvim()
  local deep = s.repo .. "/sub/deep.txt"
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  local buf, job = float(nvim, true)
  nvim.mode_is("t")
  nvim.open(deep, 3, 7, s.repo)
  nvim.mode_is("n")
  same(nvim.at(), { file = deep, line = 3, col = 7, holds_a_file = true })
  local buf_job = "local buf, job = ... return { #vim.fn.win_findbuf(buf), vim.fn.jobwait({ job }, 0)[1] }"
  same(nvim.ask(buf_job, buf, job), { 0, -1 })
end)

-- Zen's window is the one a file is edited in.
case("open in zen mode opens the file in zen's window", function(s, start_nvim)
  local nvim = start_nvim()
  local deep = s.repo .. "/sub/deep.txt"
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  local zen = nvim.ask("Snacks.zen() return vim.api.nvim_get_current_win()")
  same(nvim.ask("return vim.api.nvim_win_get_config(...).relative ~= ''", zen), true)
  nvim.open(deep, 3, 7, s.repo)
  same(nvim.ask("return { vim.api.nvim_get_current_win(), vim.api.nvim_buf_get_name(0) }"), { zen, deep })
  -- and where it holds no file: Snacks marks zen's window itself as the place of one
  nvim.ask("vim.api.nvim_win_set_buf(0, vim.api.nvim_create_buf(false, true))")
  nvim.open("two.txt", 1, 1, s.repo)
  same({ nvim.ask("return vim.api.nvim_get_current_win()"), nvim.at().file }, { zen, s.repo .. "/two.txt" })
end)

-- Filetype rules and plugins set a window's own options as a file is read into it.
for name, text in pairs({ ["a.md"] = "# a\n\nb\n", ["a.json"] = '{ "a": 1 }\n', ["a.lua"] = "local a = 1\n" }) do
  case("open gives the window of " .. name .. " the options :edit gives it", function(s, start_nvim)
    local path = s.repo .. "/" .. name
    write(path, text)
    local function options(show)
      local nvim = start_nvim()
      show(nvim)
      local got = nvim.ask([[
        local got = {}
        for option, info in pairs(vim.api.nvim_get_all_options_info()) do
          -- lualine writes the status line by the clock
          if info.scope == "win" and option ~= "statusline" then
            got[option] = vim.wo[option]
          end
        end
        return got
      ]])
      vim.rpcnotify(nvim.chan, "nvim_command", "qa!")
      same(vim.fn.jobwait({ nvim.job }, 5000)[1] ~= -1, true)
      nvim.chan = nil
      return got
    end
    local edited = options(function(nvim)
      nvim.ask("vim.cmd.edit(...)", path)
    end)
    local opened = options(function(nvim)
      nvim.open(path, 1, 1, s.repo)
    end)
    local differ = vim.tbl_filter(function(option)
      return not vim.deep_equal(opened[option], edited[option])
    end, vim.tbl_keys(edited))
    same(differ, {})
    same(vim.tbl_count(edited) > 40, true)
  end)
end

-- As :edit does: what a plugin raises as a file is read in is no reason to show nothing. The error is raised as a
-- plugin's comes, by an autocmd of the case's own that fails once the file is read in.
case(
  "open of a file that raises an error as it is read in opens it all the same and tells the owner",
  function(s, start_nvim)
    local nvim = start_nvim()
    local path = s.repo .. "/notes.txt"
    write(path, "a list\n    of things\n")
    nvim.ask(
      [[
        vim.api.nvim_create_autocmd("BufReadPost", {
          pattern = ...,
          callback = function()
            error("the error of the case")
          end,
        })
      ]],
      path
    )
    nvim.keep_notices()
    same(nvim.open(path, 2, 5, s.repo), "")
    same(nvim.at(), { file = path, line = 2, col = 5, holds_a_file = true })
    local notices = nvim.notices()
    same({ #notices, notices[1] and notices[1]:find("the error of the case", 1, true) ~= nil }, { 1, true })
  end
)

case("open in a window that takes no other file fails with its reason and leaves that file", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(...) vim.wo.winfixbuf = true", s.repo .. "/one.txt")
  nvim.ask("vim.fn.bufload(vim.fn.bufadd(...))", s.repo .. "/two.txt")
  local ok, err = pcall(nvim.open, s.repo .. "/two.txt", 1, 1, s.repo)
  same({ ok, tostring(err):find("E1513", 1, true) ~= nil }, { false, true })
  same(nvim.at().file, s.repo .. "/one.txt")
  -- and a file that does not come leaves no window made for it: with a help page alone the file gets a window of
  -- its own, and none is entered while the command-line window is open
  nvim.ask("vim.cmd('help help | only') vim.api.nvim_feedkeys('q:', 'n', false)")
  till("the command-line window", function()
    return nvim.ask("return vim.fn.getcmdwintype()") == ":"
  end)
  local splits = nvim.splits()
  ok, err = pcall(nvim.open, s.repo .. "/two.txt", 1, 1, s.repo)
  same({ ok, tostring(err):find("E11:", 1, true) ~= nil }, { false, true })
  same(nvim.splits(), splits)
end)

case("open beside the explorer left alone gives its column the width it is meant to have", function(s, start_nvim)
  local nvim = start_nvim(s.repo, 120)
  -- For a split that holds no file. Once no window holds one, Snacks gives a file the window whose buffer was shown
  -- longest ago, by the second: this one is shown a second before the explorer, in a float nobody sees.
  local split = nvim.ask([[
    local float = { relative = "editor", row = 0, col = 0, width = 1, height = 1, hide = true }
    return vim.api.nvim_open_win(vim.api.nvim_create_buf(false, true), false, float)
  ]])
  local shown = nvim.ask("return os.time()")
  till("the next second", function()
    return nvim.ask("return os.time()") > shown
  end)
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  nvim.open_explorer()
  nvim.ask("vim.api.nvim_win_close(vim.fn.bufwinid(...), true)", s.repo .. "/one.txt")
  same(nvim.explorer_width() > 100, true)
  local buffers = #nvim.buffers()
  nvim.open("two.txt", 1, 1, s.repo)
  same({ nvim.explorer_width(), nvim.file_width(s.repo .. "/two.txt") }, { 40, 79 })
  same(#nvim.buffers(), buffers + 1)
  -- left alone by the files' windows, and not by a split that holds no file: Noice shows an error of many lines in
  -- one, under every other window
  nvim.ask("vim.api.nvim_win_set_config(..., { split = 'below', win = -1 })", split)
  nvim.ask("vim.api.nvim_win_close(vim.fn.bufwinid(...), true)", s.repo .. "/two.txt")
  same(nvim.explorer_width() > 100, true)
  nvim.open("one.txt", 1, 1, s.repo)
  same({ nvim.explorer_width(), nvim.file_width(s.repo .. "/one.txt") }, { 40, 79 })
  same(nvim.ask("return { vim.bo[vim.api.nvim_win_get_buf(...)].buftype, vim.api.nvim_win_get_width(...) }", split), {
    "nofile",
    120,
  })
end)

case("open with the explorer alone left gives the file a window beside it", function(s, start_nvim)
  local nvim = start_nvim()
  local deep = s.repo .. "/sub/deep.txt"
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  nvim.open_explorer()
  nvim.ask("vim.api.nvim_win_close(vim.fn.bufwinid(...), true)", s.repo .. "/one.txt")
  same(nvim.open(deep, 3, 7, s.repo), "")
  same(nvim.at(), { file = deep, line = 3, col = 7, holds_a_file = true })
  same(nvim.explorer().open, 1)
end)

case("open with a picker alone left that is no view gives the file a window beside it", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  nvim.ask("Snacks.picker.git_files({ layout = 'sidebar', auto_close = false })")
  till("the list", function()
    return nvim.ask("return #vim.api.nvim_tabpage_list_wins(0) > 1")
  end)
  nvim.ask("vim.api.nvim_win_close(vim.fn.bufwinid(...), true)", s.repo .. "/one.txt")
  same(nvim.open("two.txt", 1, 1, s.repo), "")
  same(nvim.at(), { file = s.repo .. "/two.txt", line = 1, col = 1, holds_a_file = true })
  same(nvim.ask("return #Snacks.picker.get({ source = 'git_files' })"), 1)
end)

-- Noice shows an error of many lines in a split under every other window. Snacks gives a file the window whose buffer
-- was shown longest ago, by the second, and that may be the split: so it is shown a second before the help page here.
case("open with a help page and an error's split alone gives the file a window beside the page", function(s, start_nvim)
  local nvim = start_nvim(s.repo, 120)
  local split = nvim.ask([[
    local float = { relative = "editor", row = 0, col = 0, width = 1, height = 1, hide = true }
    return vim.api.nvim_open_win(vim.api.nvim_create_buf(false, true), false, float)
  ]])
  local shown = nvim.ask("return os.time()")
  till("the next second", function()
    return nvim.ask("return os.time()") > shown
  end)
  -- the file's window alone is closed, as :only would close the float too
  nvim.ask("local file = vim.api.nvim_get_current_win() vim.cmd.help('help') vim.api.nvim_win_close(file, true)")
  nvim.ask("vim.api.nvim_win_set_config(..., { split = 'below', win = -1, height = 4 })", split)
  local help = nvim.ask("return vim.api.nvim_get_current_win()")
  -- a view that is a float is no window to be beside, as Neovim splits none off a float
  nvim.ask("Snacks.picker.git_files({ auto_close = false, enter = false })")
  till("the float", function()
    return nvim.ask([[
      return vim.iter(vim.api.nvim_tabpage_list_wins(0)):any(function(win)
        return vim.w[win].snacks_layout and vim.api.nvim_win_get_config(win).relative ~= ""
      end)
    ]])
  end)
  nvim.open("two.txt", 1, 1, s.repo)
  same(nvim.at(), { file = s.repo .. "/two.txt", line = 1, col = 1, holds_a_file = true })
  local rows = nvim.ask("return { vim.api.nvim_win_get_height(0), vim.api.nvim_win_get_height(...) }", help)
  same({ rows[1] == rows[2], rows[1] > 4 }, { true, true })
end)

case("open of what is no file there fails, opens nothing and runs nothing", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  local buffers = #nvim.buffers()
  for _, path in ipairs({ "", s.repo .. "/sub", s.repo .. "/none.txt", "term://touch " .. s.root .. "/ran" }) do
    local ok, err = pcall(nvim.open, path, 1, 1, s.repo)
    same({ path, ok, tostring(err):find("herdr: no file", 1, true) ~= nil }, { path, false, true })
  end
  same({ nvim.ask("return vim.api.nvim_buf_get_name(0)"), #nvim.buffers() }, { s.repo .. "/one.txt", buffers })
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

-- A Neovim that is ended with no time to tidy up leaves the swap files of its buffers, and Neovim removes one by
-- itself only where nothing unsaved is in it. It asks what to do with one where it can ask, and through a call it
-- cannot: it raises E325 with the file in its window all the same.

---Leaves the swap file of a file behind, with a line in it that was not saved, and the socket free for the next
---Neovim. Gives how many swap files the file has.
local function leave_swap(s, start_nvim, file)
  local first = start_nvim()
  first.open(file, 1, 1, s.repo)
  first.ask("vim.api.nvim_buf_set_lines(0, 0, 0, false, { 'not saved' }) vim.cmd.preserve()")
  vim.uv.kill(vim.fn.jobpid(first.job), "sigkill")
  same(vim.fn.jobwait({ first.job }, 5000)[1] ~= -1, true)
  first.chan = nil
  vim.fn.delete(s.sock)
  return function()
    return #vim.fn.glob(s.root .. "/state/nvim/swap/*" .. vim.fs.basename(file) .. ".sw?", false, true)
  end
end

case("open at a swap file left behind opens the file at its line and keeps the swap file", function(s, start_nvim)
  local deep = s.repo .. "/sub/deep.txt"
  local swaps = leave_swap(s, start_nvim, deep)
  same(swaps(), 1)
  local nvim = start_nvim()
  nvim.keep_notices()
  same(nvim.open(deep, 3, 7, s.repo), "")
  same(nvim.at(), { file = deep, line = 3, col = 7, holds_a_file = true })
  same(nvim.ask("return vim.api.nvim_buf_get_lines(0, 0, -1, false)"), { "alpha", "beta", "gamma delta" })
  same(swaps(), 2)
  -- Neovim's own words on the swap file are enough
  same(nvim.notices(), {})
  -- the file is in a buffer by now, and Neovim asks of a swap file once, as it reads a file in
  same(nvim.open(deep, 1, 1, s.repo), "")
  same(nvim.at(), { file = deep, line = 1, col = 1, holds_a_file = true })
end)

case("open at a swap file left behind gives the file a window beside an explorer left alone", function(s, start_nvim)
  local deep = s.repo .. "/sub/deep.txt"
  leave_swap(s, start_nvim, deep)
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(...)", s.repo .. "/one.txt")
  nvim.open_explorer()
  nvim.ask("vim.api.nvim_win_close(vim.fn.bufwinid(...), true)", s.repo .. "/one.txt")
  same(nvim.open(deep, 2, 1, s.repo), "")
  same(nvim.at(), { file = deep, line = 2, col = 1, holds_a_file = true })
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
  same(remote(("v:lua.require'herdr'.open(%s, 3, 5, %s)"):format(quoted(path), quoted(dir))), { 0, "", "" })
  same(nvim.at(), { file = path, line = 3, col = 5, holds_a_file = true })
  nvim.title_is("nvim · señor's notes.md")
  local with_no_line = ("v:lua.require'herdr'.open(%s, v:null, v:null, %s)"):format(quoted(path), quoted(dir))
  same(remote(with_no_line), { 0, "", "" })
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
  local no_view = remote(("v:lua.require'herdr'.go('ide', '%s')"):format(s.other))
  same({ no_view.code, no_view.stdout, no_view.stderr }, { 0, "", "" })
end)

-- A Neovim that Herdr starts has its first call from the start, as g:herdr_start, and makes it once its config is loaded.
-- That what the mod writes arrives there letter for letter is start.test.js's, in herdr-app/mods/tabs-nvim.

case("a Neovim started with a call for Files shows it in that folder, with its title", function(s, start_nvim)
  local nvim = start_nvim(s.repo, 120, nil, nil, ("v:lua.require'herdr'.go('files', '%s')"):format(s.other))
  local tree = nvim.files_are("tree", { ".", "else.txt" })
  same({ tree.open, tree.cwd, tree.filetype }, { 1, s.other, "snacks_picker_list" })
  nvim.mode_is("n")
  nvim.title_is("Files · other")
  same(nvim.ask("return vim.g.herdr_start == nil"), true)
end)

case(
  "a Neovim started with a call for a file opens it at its line and column, and nothing beside it",
  function(s, start_nvim)
    local path = s.root .. '/it\'s a café/a "b" | c.md'
    write(path, "# one\n\ntwo words\n")
    local dir = vim.fs.dirname(path)
    local call = ("v:lua.require'herdr'.open(%s, 3, 5, %s)"):format(vim.fn.string(path), vim.fn.string(dir))
    local nvim = start_nvim(s.repo, 120, nil, nil, call)
    till("the file", function()
      return nvim.at().file == path
    end)
    same(nvim.at(), { file = path, line = 3, col = 5, holds_a_file = true })
    same({ nvim.splits(), nvim.ask("return vim.fn.getcwd()") }, { 1, dir })
    nvim.title_is('nvim · a "b" | c.md')
  end
)

case("a Neovim started with a call that fails says why, once, and starts as any other", function(s, start_nvim)
  local none = s.repo .. "/none.txt"
  local call = ("v:lua.require'herdr'.open('%s', 1, 1, '%s')"):format(none, s.repo)
  local nvim = start_nvim(s.repo, 120, nil, nil, call)
  local function said()
    return nvim.ask("return vim.tbl_map(function(one) return one.msg end, Snacks.notifier.get_history())")
  end
  till("what is said", function()
    return #said() > 0
  end)
  same(said(), { "herdr: no file " .. none })
  nvim.title_is("nvim · repo")
end)

-- The words herdr-app/mods/tabs-nvim reads of a Neovim, asked of a real one as the mod asks: its model.test.js and
-- its nvim.test.js hold them written by hand.

---One question by --remote-expr, as it ended: the status, the standard output and the standard error.
local function remote(sock, expr)
  local done = vim.system({ vim.v.progpath, "--server", sock, "--remote-expr", expr }, { text = true }):wait()
  return { done.code, done.stdout, done.stderr }
end

---What a caller is told of a socket nothing listens on.
local function refusal(sock)
  return ("E247: Failed to connect to '%s': connection refused. Send expression failed.\n"):format(sock)
end

case(
  "the config's Neovim answers a ping, and shows a view in the folder it is in when it is asked to",
  function(s, start_nvim)
    local nvim = start_nvim(s.other)
    same(remote(s.sock, "1"), { 0, "1", "" })
    same(remote(s.sock, "v:lua.require'herdr'.go('files', getcwd())"), { 0, "files", "" })
    nvim.title_is("Files · other")
  end
)

case("the error that stopped a call is the last one on the first line the caller is told", function(s, start_nvim)
  local nvim = start_nvim()
  nvim.ask("vim.cmd.edit(...) vim.wo.winfixbuf = true", s.repo .. "/one.txt")
  local code, out, err = unpack(remote(s.sock, ("v:lua.require'herdr'.open('two.txt', 1, 1, '%s')"):format(s.repo)))
  local named = vim.split(err, "\n")[1]:match(".*(E%d+: .*)")
  same({ code, out, named }, { 2, "", "E1513: Cannot switch buffer. 'winfixbuf' is enabled" })
end)

case("a socket that is not there refuses a call with E247", function(s)
  local missing = s.root .. "/missing.sock"
  same(remote(missing, "1"), { 2, "", refusal(missing) })
end)

case("a Neovim with no config has no herdr module, and once it is ended its socket stays and refuses", function(s)
  local sock = s.root .. "/bare.sock"
  local opts = { cwd = s.other, env = { XDG_STATE_HOME = s.root .. "/state", XDG_CACHE_HOME = s.root .. "/cache" } }
  local job = vim.fn.jobstart({ vim.v.progpath, "--clean", "--headless", "--listen", sock }, opts)
  table.insert(jobs, job)
  local ok, err = pcall(function()
    -- the file of a socket is there a moment before anything listens on it, and a question is refused until then
    till("an answer at the socket", function()
      return remote(sock, "1")[1] == 0
    end)
    local go = remote(sock, ("v:lua.require'herdr'.go('files', '%s')"):format(s.repo))
    same({ go[1], go[2], go[3]:find("module 'herdr' not found", 1, true) ~= nil }, { 2, "", true })
    -- ended with no time to take its socket with it, as a Neovim is when its Mac goes down
    vim.uv.kill(vim.fn.jobpid(job), "sigkill")
    same(vim.fn.jobwait({ job }, 5000)[1] ~= -1, true)
    same(vim.uv.fs_stat(sock) ~= nil, true)
    same(remote(sock, "1"), { 2, "", refusal(sock) })
  end)
  pcall(vim.fn.jobstop, job)
  vim.fn.jobwait({ job }, 5000)
  if not ok then
    error(err, 0)
  end
end)

---Of a start with one plugin missing, once lazy.nvim has said that it cannot install it:
---how often Neovim asked for a key, which of the module's groups are there, and whether LazyVim's own setup came to
---its end, by a key it sets there and no plugin does.
local function lacking(s, start_nvim, plugin, late)
  return harness.start_without(s, start_nvim, plugin, late).ask([[
    local function there(group) return (pcall(vim.api.nvim_get_autocmds, { group = group })) end
    return {
      asked = _G.asked or 0,
      title = there("herdr_title"),
      column = there("herdr_column"),
      setup = vim.fn.maparg("<leader>l", "n") ~= "",
    }
  ]])
end

-- grug-far, as nothing asks for it at a start
for _, late in ipairs({ false, true }) do
  local how = late and "an install that fails after a second" or "an install that fails at once"
  case("a start with a plugin missing asks for no key and gives nothing up: " .. how, function(s, start_nvim)
    same(lacking(s, start_nvim, "grug-far.nvim", late), { asked = 0, title = true, column = true, setup = true })
  end)
end

case("a start with Snacks itself missing gives nothing up either, whatever else asks for it", function(s, start_nvim)
  local got = lacking(s, start_nvim, "snacks.nvim")
  same({ got.title, got.column }, { true, true })
end)

harness.finish()
