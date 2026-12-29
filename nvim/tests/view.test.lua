-- The pure rules of the title: nvim --clean --headless -l nvim/tests/view.test.lua
-- Each case prints its name, and the run ends with 1 when one fails.

local here = vim.fs.dirname(vim.fs.normalize(vim.uv.fs_realpath(arg[0])))
vim.opt.runtimepath:prepend(vim.fs.dirname(here))

local failed = 0

local function case(name, fn)
  local ok, err = pcall(fn)
  failed = failed + (ok and 0 or 1)
  io.stdout:write((ok and "ok   " or "FAIL ") .. name .. "\n")
  if not ok then
    io.stdout:write("     " .. tostring(err):gsub("\n", "\n     ") .. "\n")
  end
end

local function same(got, want)
  if not vim.deep_equal(got, want) then
    error(("got %s, want %s"):format(vim.inspect(got), vim.inspect(want)), 2)
  end
end

local view

case("the module loads", function()
  view = require("herdr.view")
end)

if view then
  case("the name is the current file's", function()
    same(view.name("/home/me/repo/lua/init.lua", "/home/me/repo"), "init.lua")
  end)

  case("the name is the working directory's last part when no file is current", function()
    same(view.name("", "/home/me/repo"), "repo")
  end)

  case("the name of a working directory that ends in a slash is its last part", function()
    same(view.name("", "/home/me/repo/"), "repo")
  end)

  case("the name of the root, with no file current, is the root", function()
    same(view.name("", "/"), "/")
  end)

  case("a name keeps its spaces, its quotes and its letters beyond ASCII", function()
    same(view.name("/tmp/it's a café/señor's notes.md", "/tmp"), "señor's notes.md")
    same(view.name("", "/tmp/it's a café"), "it's a café")
  end)

  case("the title of the Files view", function()
    same(view.title("files", "", "/home/me/repo"), "Files · repo")
  end)

  case("the title with no view", function()
    same(view.title(nil, "/home/me/repo/lua/init.lua", "/home/me/repo"), "nvim · init.lua")
    same(view.title(nil, "", "/home/me/repo"), "nvim · repo")
  end)
end

io.stdout:write(failed == 0 and "all pass\n" or (failed .. " failed\n"))
vim.cmd.cquit({ count = failed == 0 and 0 or 1 })
