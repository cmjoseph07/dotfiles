-- before anything else, and by its path: a require would look in the working folder, were the file missing
dofile(vim.fn.stdpath("config") .. "/lua/harden.lua")
-- bootstrap lazy.nvim, LazyVim and your plugins
require("config.lazy")
