#!/bin/bash
# Statusline: the model, the agent when one is named, and the effort. Before the
# line, the feeds for the Herdr sidebar: the context feed of this terminal and the
# limits feed of every session. The sidebar of herdr-app shows the context and the
# limits, so the line names neither.
# Receives Claude Code statusline JSON on stdin.

input=$(cat)

# --- context feed for the Herdr sidebar ---
# One file per Herdr terminal, read by the herdr-app mods. The id becomes a file
# name, so anything but a plain id writes nothing. The temp file sits inside the
# folder so the rename is atomic, and has one fixed name per terminal so a run
# killed halfway leaves nothing that the next run does not replace. Input that
# is not one JSON value, or that jq or the filter cannot take, removes the feed:
# no number beats a stale one. Runs in a subshell and prints nothing: a failure
# here stops nothing below.
(
  [[ ${HC_TERMINAL_ID:-} =~ ^[A-Za-z0-9_-]{1,64}$ ]] || exit 0
  umask 077
  dir="$HOME/.cache/herdr-context"
  feed="$dir/$HC_TERMINAL_ID.json"
  tmp="$dir/.$HC_TERMINAL_ID.tmp"
  mkdir -p "$dir" || exit 0
  if printf '%s' "$input" | jq -sce '
    select(length == 1) | .[0]
    | .context_window as $c | $c.current_usage as $u
    | {
        used_percentage: $c.used_percentage,
        tokens: (if $u then $u.input_tokens + $u.cache_creation_input_tokens + $u.cache_read_input_tokens else null end),
        window: $c.context_window_size,
        model: (.model.display_name // .model.id),
        effort: ((.effort | objects | .level) // null),
        written_at: (now * 1000 | floor)
      }' > "$tmp"
  then mv -f "$tmp" "$feed"
  else rm -f "$tmp" "$feed"
  fi
) >/dev/null 2>&1

# The context feed of a terminal that is gone is never read again, so files older
# than 8 days go. The age is in minutes, 11520 of them: find counts a begun minute
# as a whole one whatever COMMAND_MODE is, where its days are counted one way for
# each. Runs in a subshell and prints nothing.
(
  find "$HOME/.cache/herdr-context" -maxdepth 1 -type f -mmin +11520 -delete
) >/dev/null 2>&1

# --- limits feed for the Herdr sidebar ---
# The rate limits as given, with the time of the write, read by the usage readout
# of herdr-app. Every session writes it, in a Herdr terminal or not, and compares
# no reading with another's: the reader is the judge of which reading counts.
# A session writes only what it has just heard. Claude Code hands every run the
# limits of the session's last answer, an idle session's redraw among them, days
# old by then and no fresher for being written now. So each session keeps one
# number, in seen/<session id>: the time it has spent waiting on the API, as its
# last run was given it. That time rises with every answer and with nothing else,
# so a run writes the limits when it is more than the one kept. One that is less
# is kept and writes nothing: the time began again, and the limits are those of
# the session's last answer still. A session with none kept is seen for the first
# time, and writes nothing: when it last heard is not known. The id becomes a
# file name, so anything but a plain id writes and keeps nothing, as an input
# does that names no such time, that is not one JSON value, or that jq cannot
# read. What is kept of a session goes 8 days after it was written, 11520
# minutes: a session seen again after that is seen for the first time.
# Input that names no rate limits writes nothing and leaves the feed, which is
# every session's. Sessions write at the same time, so each run has a temp file
# of its own, made by mktemp inside the folder: the rename is atomic, and no two
# writers share a file. The trap takes the temp file of a run that fails or is
# stopped before its rename. A run that is killed leaves its temp file, and no
# later run has its name, so temp files older than a day, 1440 minutes, go before
# one is made.
# Runs in a subshell and prints nothing.
(
  heard=$(printf '%s' "$input" | jq -sre '
    select(length == 1) | .[0] | objects
    | "\(.session_id | strings) \(.cost | objects | .total_api_duration_ms | numbers)"') || exit 0
  plain='^([A-Za-z0-9_-]{1,64}) ([0-9.eE+-]+)$'
  [[ $heard =~ $plain ]] || exit 0
  session=${BASH_REMATCH[1]} api=${BASH_REMATCH[2]}
  umask 077
  dir="$HOME/.cache/herdr-usage"
  seen="$dir/seen/$session"
  mkdir -p "$dir/seen" || exit 0
  find "$dir/seen" -maxdepth 1 -type f -mmin +11520 -delete
  last=$(cat "$seen" 2>/dev/null)
  [ "$api" = "$last" ] && exit 0
  printf '%s\n' "$api" > "$seen" || exit 0
  [ -n "$last" ] || exit 0
  awk -v api="$api" -v last="$last" 'BEGIN { exit !(api + 0 > last + 0) }' || exit 0
  limits=$(printf '%s' "$input" | jq -sce '
    select(length == 1) | .[0]
    | select(.rate_limits | type == "object" and length > 0)
    | {rate_limits, written_at: (now * 1000 | floor)}') || exit 0
  find "$dir" -maxdepth 1 -type f -name '.limits.*' -mmin +1440 -delete
  tmp=$(mktemp "$dir/.limits.XXXXXX") || exit 0
  trap 'rm -f "$tmp"' EXIT
  printf '%s\n' "$limits" > "$tmp" && mv -f "$tmp" "$dir/limits.json" && trap - EXIT
) >/dev/null 2>&1

# --- the line: model (agent) | effort ---
# One jq pass makes the whole text. A field counts when it is a string that is not
# empty once its control characters are out, code points 0 to 31 and 127 to 159,
# so no name reaches the terminal as an escape: those from 128 start one with no
# ESC before them. The model is its display name, else its id, else "?"; the agent
# follows in brackets and the effort after a bar, each only when it counts. Input
# that is not one JSON object, or that jq cannot read, prints nothing. The color is
# the terminal's own magenta, by its name, so the line has the look's iris wherever
# the terminal has it.
line=$(printf '%s' "$input" | jq -rs '
  def shown: strings | explode | map(select(. > 31 and (. < 127 or . > 159))) | implode | select(. != "");
  select(length == 1) | .[0] | objects
  | [ first((.model | objects | .display_name, .id | shown), "?"),
      (.agent | objects | .name | shown | " (\(.))"),
      (.effort | objects | .level | shown | " | \(.)") ]
  | add' 2>/dev/null)
if [ -n "$line" ]; then printf '\033[35m%s\033[0m' "$line"; fi

# Whatever a feed or the line met, the command ends well.
exit 0
