-- The fixes that are a plugin's own setting, a spec for each plugin. What must hold before any plugin is loaded is
-- in lua/harden.lua.
return {
  {
    "nvim-lualine/lualine.nvim",
    opts = function(_, opts)
      -- LazyVim's status line names the root of a file that lies outside the working folder, or in a folder below
      -- it, by a component of its own, the first of section c. What that component gives is the folder's name as it
      -- is, and Neovim takes a % in a status line for its own: a %{} is evaluated, so a folder's name could run
      -- code. The component stays, in its place, with its icon and its color, and each % it gives is doubled, which
      -- Neovim draws as one.
      local root = opts.sections.lualine_c[1]
      local name = root[1]
      root[1] = function()
        return (name():gsub("%%", "%%%%"))
      end
    end,
  },
}
