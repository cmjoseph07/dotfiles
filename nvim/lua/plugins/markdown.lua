-- markdownlint-cli2 reads the config files of its working folder, and runs the code they hold or name. Neovim's
-- working folder is the tree a file was opened in, which somebody else may have written, so the linter and the
-- formatter run in the config folder instead, which holds the shared rules and no other markdownlint config, with the
-- text over stdin and never the file's own path: they then read no file of the tree. node is a mise shim here, and
-- mise looks for its config from the working folder up too, so markdown-toc, a program of node as well, runs in the
-- config folder like them. It reads no config, and is handed the file by its whole path.
local dir = vim.fn.stdpath("config")
---conform asks a function for the working folder of a formatter
local function in_dir()
  return dir
end
-- one shared config, passed explicitly, covers Markdown opened from anywhere
local config = dir .. "/.markdownlint-cli2.yaml"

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
          cwd = in_dir,
          stdin = true,
          args = { "--config", config, "--format" },
        },
        ["markdown-toc"] = { cwd = in_dir },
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
