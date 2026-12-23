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
