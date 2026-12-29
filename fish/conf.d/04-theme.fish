# The look, Rosé Pine, by the names of the terminal's own 16 colors, so what each one is stands with the terminal:
# in herdr-app/themes/rose-pine.json for Herdr.
# Set at global scope on every startup so the theme lives in this tracked
# file instead of hiding in machine-local fish_variables state.

# --- the command line ---
set -g fish_color_normal normal
set -g fish_color_command magenta
set -g fish_color_keyword blue
set -g fish_color_quote yellow
set -g fish_color_redirection green
set -g fish_color_end brblack
set -g fish_color_error red
set -g fish_color_param cyan
set -g fish_color_option cyan
set -g fish_color_comment brblack
set -g fish_color_operator normal
set -g fish_color_escape green
set -g fish_color_autosuggestion brblack
set -g fish_color_valid_path --underline
set -g fish_color_selection --reverse
set -g fish_color_search_match --background=black
set -g fish_color_history_current --bold
set -g fish_color_cancel --reverse

# --- fish's own prompt, where pure does not draw it ---
set -g fish_color_cwd cyan
set -g fish_color_cwd_root red
set -g fish_color_user yellow
set -g fish_color_host blue
set -g fish_color_host_remote magenta
set -g fish_color_status red

# --- the list of completions ---
set -g fish_pager_color_progress cyan
set -g fish_pager_color_prefix blue --bold
set -g fish_pager_color_completion normal
set -g fish_pager_color_description brblack
set -g fish_pager_color_selected_background --background=black

# --- what a shell hands on ---
# fzf has the 16 by number, -1 is the terminal's own text or background
set -gx FZF_DEFAULT_OPTS '--color=fg:-1,bg:-1,hl:6,fg+:-1,bg+:0,hl+:6,query:-1,preview-fg:-1,border:8,separator:8,scrollbar:8,label:8,header:2,gutter:0,spinner:3,info:4,pointer:5,marker:1,prompt:8'
set -gx BAT_THEME ansi
# less, and so a man page: bold in magenta, underlined in blue, what a search found in black on yellow
set -gx LESS_TERMCAP_md \e'[1;35m'
set -gx LESS_TERMCAP_us \e'[4;34m'
set -gx LESS_TERMCAP_so \e'[30;43m'
set -gx LESS_TERMCAP_me \e'[0m'
set -gx LESS_TERMCAP_ue \e'[0m'
set -gx LESS_TERMCAP_se \e'[0m'
