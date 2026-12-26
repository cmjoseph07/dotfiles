-- markdownlint-cli2 reads the config files of its working folder, and runs the code they hold or name. Neovim's
-- working folder is the tree a file was opened in, which somebody else may have written, so the linter and the
-- formatter run in the config folder instead, which holds the shared rules and no other markdownlint config, with the
-- text over stdin and never the file's own path: they then read no file of the tree. node is a mise shim here, and
-- mise looks for its config from the working folder up too, so markdown-toc, a program of node as well, runs in the
-- config folder like them. It reads no config, and is handed the file by its whole path.
local dir = vim.fn.stdpath("config")
-- one shared config, passed explicitly, covers Markdown opened from anywhere
local config = dir .. "/.markdownlint-cli2.yaml"

-- Each of these tools stands on something of the config folder, and is asked for it before each run. Where that is
-- missing the tool is not run, there or anywhere else, and a notice says what is missing, once in a Neovim's life
-- however often it is asked.
local function not_run(why)
  vim.notify_once(why, vim.log.levels.ERROR, { title = "Markdown" })
end

---markdown-toc stands on the config folder alone. Gives it, as conform asks a function for the working folder of a
---formatter.
local function in_dir()
  if vim.fn.isdirectory(dir) == 1 then
    return dir
  end
  not_run("markdown-toc is not run: it is started in the config folder alone, and " .. dir .. " is no folder")
end

---markdownlint stands on the shared rules, for a lint and for a format alike: with none it is not run, so it falls
---back to no rules of its own and to none that it finds. Gives the config folder, as in_dir does.
local function with_rules()
  if vim.fn.filereadable(config) == 1 then
    return dir
  end
  not_run("Markdown is neither linted nor formatted by markdownlint: its shared rules are missing, " .. config)
end

---The linter stands on a markdownlint-cli2 on PATH besides: the shell that is to become it ends in silence where it
---finds none. LazyVim asks a linter this before each lint, and runs none that says no.
local function can_lint()
  if not with_rules() then
    return false
  end
  if vim.fn.executable("markdownlint-cli2") == 1 then
    return true
  end
  not_run("Markdown is not linted: no markdownlint-cli2 is on PATH")
  return false
end

return {
  {
    "mfussenegger/nvim-lint",
    opts = {
      linters = {
        ["markdownlint-cli2"] = {
          -- No cwd here: nvim-lint goes to a linter's folder and back by :cd, in Neovim itself, and :cd expands the
          -- name of the working folder it goes back to, a command between backticks among it. A shell goes to the
          -- config folder instead, and becomes the linter there; where it cannot, nothing is run.
          cmd = "/bin/sh",
          condition = can_lint,
          stdin = true,
          args = {
            "-c",
            'cd "$1" && shift && exec markdownlint-cli2 "$@"',
            "sh",
            dir,
            "--config",
            config,
            "--no-globs",
            "-",
          },
        },
      },
    },
  },
  {
    "stevearc/conform.nvim",
    opts = {
      formatters = {
        ["markdownlint-cli2"] = {
          -- conform runs no formatter that needs a folder and is given none
          cwd = with_rules,
          require_cwd = true,
          stdin = true,
          args = { "--config", config, "--format" },
        },
        ["markdown-toc"] = { cwd = in_dir, require_cwd = true },
      },
      -- LazyVim's Markdown extra puts prettier first in both lists, and conform takes a prettier that the file's
      -- tree holds under node_modules before the one on PATH. A list given here replaces the extra's whole.
      formatters_by_ft = {
        ["markdown"] = { "markdownlint-cli2", "markdown-toc" },
        ["markdown.mdx"] = { "markdownlint-cli2", "markdown-toc" },
      },
    },
  },
}
