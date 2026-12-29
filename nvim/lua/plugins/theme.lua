-- Rosé Pine, its main variant, in the palette Herdr's theme has (herdr-app/themes/rose-pine.json): the two tones that
-- are too dark to read on its background are lifted, pine to that of its moon variant.
return {
  {
    "rose-pine/neovim",
    name = "rose-pine",
    lazy = true, -- LazyVim loads it as it sets the colorscheme
    init = function()
      -- the rows a diff has on its other side alone: empty in their tint, as LazyVim's slashes are as bright as code
      vim.opt.fillchars:append({ diff = " " })
    end,
    opts = {
      variant = "main",
      palette = { main = { muted = "#817e99", pine = "#3e8fb0" } },
      groups = { border = "highlight_high" },
      highlight_groups = {
        -- Files lies over the whole pane, so a picker has the pane's background and not a popup's
        SnacksPicker = { bg = "base" },
        SnacksPickerBorder = { fg = "highlight_high", bg = "base" },
        SnacksTitle = { fg = "foam", bg = "base", bold = true },
        SnacksPickerTitle = { link = "SnacksTitle" }, -- of the preview, which has a group of its own
        -- a diff's tints at about half of the plugin's, so that the code on them is still read
        DiffAdd = { bg = "foam", blend = 10 },
        DiffDelete = { bg = "love", blend = 12 },
        DiffChange = { bg = "rose", blend = 10 },
        DiffText = { bg = "rose", blend = 20 },
        ["@diff.plus"] = { bg = "foam", blend = 10 },
        ["@diff.minus"] = { bg = "love", blend = 12 },
        -- Snacks draws a diff's unchanged lines as changed ones
        SnacksDiffContext = { bg = "base" },
        SnacksDiffContextLineNr = { fg = "muted", bg = "base" },
        SnacksDiffAddLineNr = { fg = "foam", bg = "foam", blend = 10 },
        SnacksDiffDeleteLineNr = { fg = "love", bg = "love", blend = 12 },
        SnacksGhDiffContext = { link = "SnacksDiffContext" },
        SnacksGhDiffContextLineNr = { link = "SnacksDiffContextLineNr" },
        SnacksGhDiffAddLineNr = { link = "SnacksDiffAddLineNr" },
        SnacksGhDiffDeleteLineNr = { link = "SnacksDiffDeleteLineNr" },
      },
    },
  },
  {
    "LazyVim/LazyVim",
    opts = {
      colorscheme = function()
        -- not installed yet, as at a first start after a pull with no network: lazy.nvim's window names it, so nothing
        -- more is said, and the scheme is the one that window has
        local there = vim.uv.fs_stat(LazyVim.get_plugin("rose-pine").dir)
        vim.cmd.colorscheme(there and "rose-pine" or "habamax")
      end,
    },
  },
  {
    "folke/snacks.nvim",
    opts = {
      -- lazygit writes a panel's title in its border's color, and a copied commit in rose on text
      lazygit = {
        -- lazygit makes a color for each author from the name; the quotes are for the file Snacks writes
        config = { gui = { theme = { authorColors = { ['"*"'] = "blue" } } } },
        theme = {
          inactiveBorderColor = { fg = "LineNr" },
          -- the row one stands at in a panel without the keyboard, which Snacks leaves to lazygit's own grey
          inactiveViewSelectedLineBgColor = { bg = "Visual" },
          cherryPickedCommitBgColor = { fg = "FloatBorder" },
        },
      },
    },
  },
}
