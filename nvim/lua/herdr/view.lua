-- The pure rules of a view: which one is shown, by what is open, and what the title says of it.
-- Nothing of Neovim is read here but what a call is given.

local M = {}

local WORD = { files = "Files", changes = "Changes" }

---The view, by what is open: the git status picker goes before the explorer.
---@param open { files: boolean, changes: boolean }
---@return "files"|"changes"|nil
function M.view(open)
  if open.changes then
    return "changes"
  end
  if open.files then
    return "files"
  end
  return nil
end

---The name a title carries: the current file's, or the working directory's last part when no file is current.
---@param file string the current file's path, empty when no file is current
---@param cwd string
---@return string
function M.name(file, cwd)
  local path = file ~= "" and file or cwd
  return path:match("([^/]+)/*$") or path
end

---@param view "files"|"changes"|nil
---@param file string
---@param cwd string
---@return string
function M.title(view, file, cwd)
  return (WORD[view] or "nvim") .. " · " .. M.name(file, cwd)
end

return M
