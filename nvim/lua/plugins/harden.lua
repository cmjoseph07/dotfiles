-- The fixes that are a plugin's own setting, a spec for each plugin. What must hold before any plugin is loaded is
-- in lua/harden.lua.

---The command of a language server as a function, which Neovim asks at each start. It looks at what the server stands
---on, the program on PATH and what `missing` looks at besides, and starts it, or starts nothing and says once why.
---Neovim makes no client of a command that fails, and would show what the error holds at each file: so it holds
---nothing. The server stays on, so a file opened once all is there again has its server.
---@param server string
---@param cmd string[]
---@param missing? fun(): string? what is not as it must be, in words
local function looked_at(server, cmd, missing)
  return function(dispatchers)
    local why = vim.fn.executable(cmd[1]) == 0 and "no " .. cmd[1] .. " is on PATH" or missing and missing()
    if why then
      vim.notify_once(server .. " is not started: " .. why, vim.log.levels.WARN, { title = server })
      error()
    end
    return vim.lsp.rpc.start(cmd, dispatchers)
  end
end

-- the settings of lua_ls that are the config's own
local lua_ls_json = vim.fn.stdpath("config") .. "/lua_ls.json"

---lua_ls's command. The server is handed the settings of lua_ls.json by --configpath, as a copy for each start in
---Neovim's own temporary folder, and as Lua: it writes what a code action sets into that file where it is JSON, and
---what was meant for one tree would then rank above every tree's.
---With --configpath it passes over workspace/didChangeConfiguration, by which lazydev.nvim hands it each library it
---finds. It asks for its settings again once a folder is added too, so with that message goes one that adds a folder
---which is not there and takes it off again.
local function lua_ls(dispatchers)
  local copy = vim.fn.tempname()
  local rpc = looked_at("lua_ls", { "lua-language-server", "--configpath=" .. copy }, function()
    local read, set = pcall(function()
      return vim.json.decode(table.concat(vim.fn.readfile(lua_ls_json), "\n"))
    end)
    if not (read and type(set) == "table" and set["Lua.workspace.checkThirdParty"] == false) then
      return lua_ls_json .. " does not set Lua.workspace.checkThirdParty to false"
    elseif type(set["Lua.runtime.meta"]) ~= "string" then
      return lua_ls_json .. " does not set Lua.runtime.meta"
    end
    vim.fn.writefile(vim.split("return " .. vim.inspect(set), "\n"), copy)
  end)(dispatchers)
  local notify, none = rpc.notify, { { uri = vim.uri_from_fname(copy .. ".none"), name = "none" } }
  rpc.notify = function(method, params)
    if method == "workspace/didChangeConfiguration" then
      notify("workspace/didChangeWorkspaceFolders", { event = { added = none, removed = none } })
    end
    return notify(method, params)
  end
  return rpc
end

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
        -- Neovim asks each server to end as it quits, and waits for none. One that hangs, as a small file of a tree can
        -- have it do, would stay behind for good and keep a core busy, so what is left after a tenth of a second is
        -- ended. With a longer time Neovim says at a quit that it waits.
        ["*"] = { exit_timeout = 100 },
        -- nvim-lspconfig starts this one from the node_modules/.bin of a JSON file's root before the one on PATH, so
        -- a tree could hold the program that is run. It is started by its bare name, whatever the root holds.
        jsonls = { cmd = looked_at("jsonls", { "vscode-json-language-server", "--stdio" }) },
        lua_ls = {
          -- A tree's .luarc.json can have lua_ls run a file of the tree, the config.lua of a folder it names in
          -- workspace.userThirdParty, unless workspace.checkThirdParty is false. And it can name in runtime.meta any
          -- folder there is, this config's among them, which the server then empties for files of its own. A file named
          -- by --configpath ranks above the tree's, key by key, so lua_ls.json sets those two keys, the second as the
          -- server has it by itself, and leaves the tree's others. Where that file is missing or in error the server
          -- says nothing and goes by the tree's, so it is read here first.
          cmd = lua_ls,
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
        -- The .NET host in marksman, in the release 2026-02-08 for one, looks for opt/corebreadcrumbs from its working
        -- folder and writes files there: by a link of that name in a tree, in any folder. So it is started in /.
        -- And .NET ends at once on a Linux without the ICU library, as Ubuntu 26.04 comes, unless it is told to do without.
        marksman = {
          cmd_cwd = "/",
          cmd_env = jit.os == "Linux" and { DOTNET_SYSTEM_GLOBALIZATION_INVARIANT = "1" } or nil,
        },
        -- taplo takes the .taplo.toml of its working folder for every root that has none, and a schema named there can
        -- send out the text it checks: a tree could read TOML files that are outside it. So it looks for none there. A
        -- root's own .taplo.toml holds as before.
        taplo = { cmd = { "taplo", "lsp", "--no-auto-config", "stdio" } },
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
