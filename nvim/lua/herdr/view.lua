-- The pure rules of the title: what it says of the view that is shown, and of the file.
-- Nothing of Neovim is read here but what a call is given.

local M = {}

---The name a title carries: the current file's, or the working directory's last part when no file is current.
---@param file string the current file's path, empty when no file is current
---@param cwd string
---@return string
function M.name(file, cwd)
  local path = file ~= "" and file or cwd
  return path:match("([^/]+)/*$") or path
end

---@param view "files"|nil
---@param file string
---@param cwd string
---@return string
function M.title(view, file, cwd)
  return (view == "files" and "Files" or "nvim") .. " · " .. M.name(file, cwd)
end

return M
