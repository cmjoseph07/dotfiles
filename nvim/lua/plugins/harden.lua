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
      -- So the fix stands on that order: with another component first the wrap would land on that one, and the
      -- root's name go out as it is. What is wrapped is looked at first, by where its function is defined, which is
      -- where the function of a root component that LazyVim makes now is defined. Where it is defined elsewhere,
      -- this stops with an error: lualine is then not set up, and draws no status line.
      local function defined(component)
        local fn = type(component) == "table" and component[1]
        local info = type(fn) == "function" and debug.getinfo(fn, "S")
        return info and info.source .. ":" .. info.linedefined
      end
      local made = defined(LazyVim.lualine.root_dir())
      if not made or defined(root) ~= made then
        local what = "the first component of lualine's section c is not LazyVim's for the root of a file"
        error(what .. ": its name would go into the status line as it is, so lualine is not set up")
      end
      local name = root[1]
      root[1] = function()
        return (name():gsub("%%", "%%%%"))
      end
    end,
  },
  {
    "akinsho/bufferline.nvim",
    opts = function(_, opts)
      -- bufferline tells buffers that share a name apart by the folders before the name, a prefix of its own. A name
      -- it escapes, and that prefix it hands to the tab line as it is: Neovim takes a % there for its own, and a %{}
      -- is evaluated, so a folder's name could run code. The prefix stays, in its place, in its color and cut as
      -- bufferline cuts it, and each % it gives is doubled, which Neovim draws as one. No option of bufferline
      -- reaches the prefix, so the function that makes it is wrapped. The one bufferline made is kept beside it, so
      -- the wrap is the same however often lazy.nvim asks for these opts.
      local duplicates = require("bufferline.duplicates")
      duplicates.unescaped = duplicates.unescaped or duplicates.component
      -- So the fix stands on that function. Where the module holds none, nothing can be wrapped, and the prefix is
      -- turned off instead, by bufferline's own option: buffers that share a name are then drawn by the name alone.
      if type(duplicates.unescaped) ~= "function" then
        opts.options.show_duplicate_prefix = false
        local why = "bufferline's prefix for buffers that share a name is off: the function that makes it is not there"
        why = why .. " to be wrapped, so no % of it could be escaped"
        vim.notify_once(why, vim.log.levels.WARN, { title = "bufferline" })
        return
      end
      duplicates.component = function(context)
        local prefix = duplicates.unescaped(context)
        if prefix then
          prefix.text = prefix.text:gsub("%%", "%%%%")
        end
        return prefix
      end
    end,
  },
  {
    "neovim/nvim-lspconfig",
    opts = {
      servers = {
        lua_ls = {
          handlers = {
            -- A tree's .luarc.json can name a plugin, a Lua file of the tree that lua_ls would load and run, and the
            -- server asks first whether to trust it. Up to its release 3.19.2 it takes either item for a yes, its No
            -- too, and only an answer of no item refuses. So that request is answered with no item, in every tree,
            -- and is never shown. It is known by its words, and every other request of the server goes on to the
            -- handler it would have had.
            ["window/showMessageRequest"] = function(err, params, ctx)
              if params.message:find("load the plugin", 1, true) then
                return vim.NIL
              end
              -- So the fix stands on those words, which are the server's, in its language: in another language, or
              -- reworded by a release, that request would be put to the owner as before. It is the one request
              -- lua_ls makes as a warning, so a warning in other words is answered with no item too, and Neovim says
              -- which, once for each.
              if params.type == vim.lsp.protocol.MessageType.Warning then
                local why = "lua_ls asks for a choice, as a warning, in words this config does not know. It may be"
                why = why .. " its request to trust a plugin of a tree, so it is dismissed with no answer:\n"
                vim.notify_once(why .. params.message, vim.log.levels.WARN, { title = "lua_ls" })
                return vim.NIL
              end
              return vim.lsp.handlers[ctx.method](err, params, ctx)
            end,
          },
        },
      },
    },
  },
  {
    "folke/snacks.nvim",
    opts = function(_, opts)
      -- Snacks' picker keeps what it ranks by use in sqlite, and loads that library by the bare name sqlite3 unless a
      -- path is named here. A bare name is looked for along paths that are not absolute, the working folder among
      -- them, so a tree could hold the library that gets loaded. On macOS the system's own is named by its path: the
      -- loader has it there, though no file is there on disk. Elsewhere no path is named, and Snacks does as shipped.
      -- It asks LuaJIT which system this is as it picks the name, and so does this.
      if jit.os ~= "OSX" then
        return
      end
      local path = "/usr/lib/libsqlite3.dylib"
      opts.picker = vim.tbl_deep_extend("force", opts.picker or {}, { db = { sqlite3_path = path } })
      -- With a path named, Snacks tries no other name. Where the library does not load there, the picker keeps what
      -- it ranks in a file of its own instead, and says nothing: so the load is tried here, once as the config
      -- loads, and Neovim says it.
      if not pcall(require("ffi").load, path) then
        local why = "Snacks' picker ranks by use without sqlite: the system's does not load at " .. path
        vim.notify_once(why .. ", and no other name is tried", vim.log.levels.WARN, { title = "Snacks" })
      end
    end,
  },
}
