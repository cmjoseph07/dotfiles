-- The look on the config: nvim --clean --headless -l nvim/tests/theme.test.lua
-- What a running Neovim draws has the colors of Herdr's theme file, herdr-app/themes/rose-pine.json beside nvim/. So an
-- update of the plugin that moves a tone or a group is red here, before its line of the lock comes to a machine.
-- What is read all day is asked of the cells of the screen, as a group may be right and not be used, and the rest that
-- lua/plugins/theme.lua sets of its group. The harness beside this file, scratch.lua, starts the config's Neovim in a
-- scratch folder under /tmp, asks it through a socket, and removes the folder and the Neovim after the case.
-- Each case prints its name, and the run ends with 1 when one fails.

-- by its path, from the folder this file is in, and never by require: the Neovim that runs this file has no config,
-- and looks for a module in its working folder
local here = vim.fs.dirname(vim.fn.fnamemodify(debug.getinfo(1, "S").source:sub(2), ":p"))
local harness = dofile(here .. "/scratch.lua")("ranch-theme-test")
local same, till, write, case = harness.same, harness.till, harness.write, harness.case

-- The tones, by the names Rosé Pine has for them. A terminal's 16 colors come in the order a terminal numbers them.
local file = vim.fs.dirname(vim.fs.dirname(here)) .. "/herdr-app/themes/rose-pine.json"
local theme = vim.json.decode(vim.fn.readblob(file))
local tone = {
  base = theme.background,
  highlight_high = theme.colors.input,
  muted = theme.colors.dim,
  subtle = theme.colors.muted,
  text = theme.foreground,
  love = theme.ansi[2],
  pine = theme.ansi[3],
  gold = theme.ansi[4],
  foam = theme.ansi[5],
  rose = theme.ansi[7],
}

---A tone at so many percent on the pane's background, as a tint of a diff is made.
local function tint(name, percent)
  local function mixed(at)
    local over, under = tonumber(tone[name]:sub(at, at + 1), 16), tonumber(tone.base:sub(at, at + 1), 16)
    return math.floor(under + (over - under) * percent / 100 + 0.5)
  end
  return ("#%02x%02x%02x"):format(mixed(2), mixed(4), mixed(6))
end

local came, went = tint("foam", 10), tint("love", 12)

---Holds that a Neovim comes to draw what is wanted, a sign with its two colors by the name of its spot, and else says
---what it draws. A spot is a line of a window's file, in the first window if none is named: a text in it, or a row
---above it, or with neither the line's number.
local function draws(nvim, spots, want)
  local got
  local function read()
    got = nvim.ask(
      [==[
        vim.cmd("redraw!")
        local normal = vim.api.nvim_get_hl(0, { name = "Normal" })
        return vim.tbl_map(function(spot)
          local win = vim.fn.win_getid(spot.win or 1)
          local line = vim.api.nvim_buf_get_lines(vim.api.nvim_win_get_buf(win), spot.line - 1, spot.line, true)[1]
          local at = vim.fn.screenpos(win, spot.line, spot.text and line:find(spot.text, 1, true) or 1)
          local row, col = at.row - 1 - (spot.above or 0), at.col - 1
          local cell = vim.api.nvim__inspect_cell(1, row, col)
          while not spot.text and not spot.above and not cell[1]:find("%d") do
            col = col - 1
            cell = vim.api.nvim__inspect_cell(1, row, col)
          end
          local function hex(color) return ("#%06x"):format(color) end
          return { cell[1], hex(cell[2].foreground or normal.fg), hex(cell[2].background or normal.bg) }
        end, ...)
      ]==],
      spots
    )
    return vim.deep_equal(got, want)
  end
  local ok, err = pcall(till, "the colors", read)
  if not ok then
    same(got or err, want)
  end
end

-- C, as Neovim brings its parser along and the config starts no server for it
case("a file of code is drawn in the look's tones", function(s, start_nvim)
  write(
    s.repo .. "/code.c",
    [[

// what both have
static int sum(struct pair both) {
  return both.one + both.two;
}
const char *word = "in quotes";
]]
  )
  local nvim = start_nvim(s.repo, 120, "code.c")
  -- a terminal that says it is light has the same look
  for _, background in ipairs({ "dark", "light" }) do
    nvim.ask("vim.o.background = ...", background)
    draws(nvim, {
      number = { line = 4 },
      comment = { line = 2, text = "what" },
      keyword = { line = 4, text = "return" },
      call = { line = 3, text = "sum" },
      type = { line = 3, text = "pair" },
      text = { line = 4, text = "both" },
      quoted = { line = 6, text = "quotes" },
    }, {
      number = { "3", tone.muted, tone.base },
      comment = { "w", tone.subtle, tone.base },
      keyword = { "r", tone.pine, tone.base },
      call = { "s", tone.rose, tone.base },
      type = { "p", tone.foam, tone.base },
      text = { "b", tone.text, tone.base },
      quoted = { "q", tone.gold, tone.base },
    })
  end
end)

case("two files side by side have a diff's tints, and rows that one lacks are empty", function(s, start_nvim)
  write(s.repo .. "/before.txt", "top\nwent\nsame\nold word\nsame\n")
  write(s.repo .. "/after.txt", "top\nsame\nnew word\nsame\n")
  local nvim = start_nvim(s.repo, 120, "before.txt")
  nvim.ask("vim.cmd('vertical rightbelow diffsplit after.txt')")
  draws(nvim, {
    alone = { line = 2, text = "went" },
    lacks = { win = 2, line = 2, above = 1 },
    line = { win = 2, line = 3, text = "word" },
    word = { win = 2, line = 3, text = "new" },
  }, {
    alone = { "w", tone.text, came },
    lacks = { " ", tone.text, went },
    line = { "w", tone.text, tint("rose", 10) },
    word = { "n", tone.text, tint("rose", 20) },
  })
end)

case("Files has the pane's background in each of its windows, on the border and the title too", function(s, start_nvim)
  local nvim = start_nvim(s.repo, 120)
  nvim.ask("require('herdr').go('files', ...)", s.repo)
  -- the preview comes a moment after the rest, and each window says which groups it draws in
  local got = till("the preview", function()
    local grounds = nvim.ask([==[
      local grounds = {}
      for _, win in ipairs(Snacks.picker.get()[1].layout:get_wins()) do
        local shown = vim.bo[vim.api.nvim_win_get_buf(win.win)].filetype
        for _, part in ipairs({ "NormalFloat", "FloatBorder", "FloatTitle" }) do
          local group = vim.wo[win.win].winhighlight:match(part .. ":([^,]+)") or part
          local ground = vim.api.nvim_get_hl(0, { name = group, link = false }).bg
          grounds[shown .. " " .. part] = ground and ("#%06x"):format(ground)
        end
      end
      return grounds
    ]==])
    return grounds["snacks_picker_preview NormalFloat"] and grounds
  end)
  same(
    got,
    vim.tbl_map(function()
      return tone.base
    end, got)
  )
end)

case("what theme.lua gives a color of its own has it", function(_, start_nvim)
  local want = {
    -- a border is seen, and no word is written in its color
    WinSeparator = { fg = tone.highlight_high },
    -- a picker lies over the whole pane, and so has its background
    SnacksPicker = { bg = tone.base },
    SnacksPickerBorder = { fg = tone.highlight_high, bg = tone.base },
    SnacksTitle = { fg = tone.foam, bg = tone.base },
    -- a patch, with the unchanged lines in no tint
    ["@diff.plus"] = { fg = tone.foam, bg = came },
    ["@diff.minus"] = { fg = tone.love, bg = went },
    SnacksDiffContext = { bg = tone.base },
    SnacksDiffContextLineNr = { fg = tone.muted, bg = tone.base },
    SnacksDiffAddLineNr = { fg = tone.foam, bg = came },
    SnacksDiffDeleteLineNr = { fg = tone.love, bg = went },
  }
  for _, name in ipairs({ "Context", "ContextLineNr", "AddLineNr", "DeleteLineNr" }) do
    want["SnacksGhDiff" .. name] = want["SnacksDiff" .. name]
  end
  local got = start_nvim().ask(
    [[
      return vim.tbl_map(function(name)
        local group = vim.api.nvim_get_hl(0, { name = name, link = false })
        local function hex(color) return color and ("#%06x"):format(color) end
        return { fg = hex(group.fg), bg = hex(group.bg) }
      end, ...)
    ]],
    vim.iter(want):fold({}, function(names, name)
      names[name] = name
      return names
    end)
  )
  same(got, want)
end)

case(
  "lazygit is handed a border that is read, one color for every author, and the row one stands at",
  function(s, start_nvim)
    -- a stand-in, which says where its config would lie and else ends at once
    local program = s.root .. "/bin/lazygit"
    write(program, ('#!/bin/sh\n[ "$1" != -cd ] || echo "%s"\n'):format(s.root))
    vim.uv.fs_chmod(program, 493)
    local nvim = start_nvim(nil, nil, nil, { PATH = s.root .. "/bin:" .. vim.env.PATH })
    nvim.ask("Snacks.lazygit()")
    local handed = table.concat(vim.fn.readfile(s.root .. "/cache/nvim/lazygit-theme.yml"), "\n")
    -- what stands at a key there: a text, or the first of a list
    local function at(key)
      return handed:match("%f[^%s]" .. vim.pesc(key) .. ':%s+%-?%s*"([^"]+)"')
    end
    local stood = assert(at("selectedLineBgColor"), "no color for the row one stands at:\n" .. handed)
    same({
      border = at("inactiveBorderColor"),
      -- below the theme, as lazygit moves it there from anywhere else and writes the file anew
      author = handed:match('\n    authorColors:\n      "%*": "([^"]+)"'),
      row = at("inactiveViewSelectedLineBgColor"),
      copied = at("cherryPickedCommitBgColor"),
    }, { border = tone.muted, author = "blue", row = stood, copied = tone.highlight_high })
  end
)

for _, late in ipairs({ false, true }) do
  local how = late and "an install that fails after a second" or "an install that fails at once"
  case("a start that lacks the look's plugin says no more than that: " .. how, function(s, start_nvim)
    same(
      harness.start_without(s, start_nvim, "rose-pine", late).ask([[
        -- LazyVim clears the messages of such a start, and the last error outlives that
        local said = vim.v.errmsg == "" and {} or { vim.v.errmsg }
        for _, toast in ipairs(Snacks.notifier.get_history()) do
          table.insert(said, toast.msg)
        end
        return { schemes = vim.fn.uniq(_G.schemes), asked = _G.asked or 0, said = said }
      ]]),
      { schemes = { "habamax" }, asked = 0, said = {} }
    )
  end)
end

case("a start that lacks another plugin is drawn in the look from lazy.nvim's window on", function(s, start_nvim)
  local nvim = harness.start_without(s, start_nvim, "grug-far.nvim")
  same(nvim.ask("return vim.fn.uniq(_G.schemes)"), { "rose-pine" })
end)

harness.finish()
