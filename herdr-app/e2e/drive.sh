#!/bin/bash
# Pointer and key driver for the Herdr window, over cliclick and System Events.
# Coordinates are points from the top left of the Herdr window.
# Subcommands and their use: ../docs/card-sidebar-v2/SPEC.md, "Commands".
# Runs under the bash macOS ships, 3.2.
set -u

APP=Herdr

usage() {
  echo "usage: drive.sh probe | front | away | hover X Y | click X Y | rclick X Y | drag X1 Y1 X2 Y2 | key ctrl|cmd|alt|shift KEY | type TEXT" >&2
  exit 2
}

die() {
  echo "drive.sh: $*" >&2
  exit 1
}

events() {
  osascript -e "tell application \"System Events\" to $1"
}

window_position() {
  events "get position of window 1 of process \"$APP\""
}

# Five digits at most: a longer number could wrap bash's arithmetic round to a point on a display.
whole_numbers() {
  local n
  for n in "$@"; do
    [[ $n =~ ^[0-9]{1,5}$ ]] || usage
  done
}

# One line for each display, the main one first: its frame as AppKit gives it, which is left,
# bottom, width and height in points, the bottom counted up from the bottom of the main display.
displays() {
  osascript -l JavaScript -e 'ObjC.import("AppKit");
    ObjC.unwrap($.NSScreen.screens).map((screen) => screen.frame)
      .map((f) => [f.origin.x, f.origin.y, f.size.width, f.size.height].map(Math.round).join(" ")).join("\n");'
}

# Sets WX and WY from a window's position as System Events words it, "100, 50".
place() {
  local two='^(-?[0-9]+), (-?[0-9]+)$'
  [[ $1 =~ $two ]] || die "the $APP window's position reads \"$1\", not two whole numbers"
  WX=${BASH_REMATCH[1]}
  WY=${BASH_REMATCH[2]}
}

# Sets WX and WY to the window's top left on the screen, and DISPLAYS.
origin() {
  local at line frame='^-?[0-9]+ -?[0-9]+ [0-9]+ [0-9]+$'
  at=$(window_position) || die "System Events did not give the $APP window's position; run drive.sh probe"
  place "$at"
  DISPLAYS=$(displays) || die "AppKit did not tell the displays"
  while read -r line; do
    [[ $line =~ $frame ]] || die "AppKit's list of displays reads \"$DISPLAYS\", not four whole numbers a line"
  done <<<"$DISPLAYS"
}

# Sets POINT to a window point as the screen point cliclick takes. 10# keeps 010 decimal, and
# = marks a negative number as a place left of or above the main display, not a step back.
# System Events and cliclick count down from the top of the main display, so each display's
# top is worked out from there.
# Stops when no display holds the point, as a click there does not reach the window. A hidden
# window can be parked so: AeroSpace does it at a screen corner for a workspace not shown.
point() {
  local x=$((WX + 10#$1)) y=$((WY + 10#$2)) left bottom width height top main_height
  read -r _ _ _ main_height <<<"$DISPLAYS"
  while read -r left bottom width height; do
    top=$((main_height - bottom - height))
    if [ "$x" -ge "$left" ] && [ "$x" -lt $((left + width)) ] && [ "$y" -ge "$top" ] && [ "$y" -lt $((top + height)) ]; then
      [ "$x" -lt 0 ] && x="=$x"
      [ "$y" -lt 0 ] && y="=$y"
      POINT="$x,$y"
      return
    fi
  done <<<"$DISPLAYS"
  die "window point $1,$2 is at $x,$y, on no display: is the $APP window hidden? Run drive.sh front"
}

# Keys go to whichever app is in front, and a press to whichever window is on top, so neither
# is sent unless that app is Herdr.
in_front() {
  local front
  front=$(events "get name of first application process whose frontmost is true") \
    || die "System Events did not say which app is in front; run drive.sh probe"
  [ "$front" = "$APP" ] || die "$front is in front, not $APP, so nothing is sent; run drive.sh front"
}

keystroke() {
  local text=$1 held=${2:+ using $2 down}
  in_front
  osascript -e "on run argv" -e "tell application \"System Events\" to keystroke (item 1 of argv)$held" -e "end run" -- "$text"
}

# The app macOS holds responsible for what runs in this terminal, which is the one the grant
# goes to: its bundle where it is in one, else its program.
responsible_app() {
  local pid program=""
  pid=$(osascript -l JavaScript -e 'ObjC.bindFunction("responsibility_get_pid_responsible_for_pid", ["int", ["int"]]);
    ObjC.bindFunction("getpid", ["int", []]);
    $.responsibility_get_pid_responsible_for_pid($.getpid());' 2>/dev/null) && program=$(ps -o comm= -p "$pid")
  case $program in
    *.app/*) program=${program%%.app/*}.app ;;
  esac
  echo "${program:-unknown}"
}

probe() {
  local at pointer refused=""
  if ! at=$(window_position 2>&1); then
    [[ $at == *"assistive access"* ]] || die "$at"
    refused="System Events refused: $at"$'\n'
  fi
  pointer=$(cliclick p 2>&1) || die "cliclick failed: $pointer"
  [[ $pointer == *"Accessibility privileges not enabled"* ]] && refused+="cliclick refused: Accessibility privileges not enabled"$'\n'
  if [ -n "$refused" ]; then
    printf '%s' "$refused" >&2
    echo "Grant Accessibility (System Settings, Privacy & Security, Accessibility) to the app macOS holds responsible for this terminal:" >&2
    echo "  $(responsible_app)" >&2
    exit 1
  fi
  place "$at"
  echo "ok: System Events and cliclick both answer, $APP window at $at"
}

case ${1:-} in
  probe)
    [ $# -eq 1 ] || usage
    probe
    ;;
  front)
    [ $# -eq 1 ] || usage
    events "set frontmost of process \"$APP\" to true"
    ;;
  away)
    [ $# -eq 1 ] || usage
    events "set frontmost of process \"Finder\" to true"
    ;;
  hover | click | rclick)
    [ $# -eq 3 ] || usage
    whole_numbers "$2" "$3"
    case $1 in
      hover) action=m ;;
      click) action=c ;;
      rclick) action=rc ;;
    esac
    # A move may go anywhere, off the window too; a press may not.
    [ "$1" = hover ] || in_front
    origin
    point "$2" "$3"
    cliclick "$action:$POINT"
    ;;
  drag)
    [ $# -eq 5 ] || usage
    whole_numbers "$2" "$3" "$4" "$5"
    in_front
    origin
    point "$2" "$3"
    from=$POINT
    point "$4" "$5"
    cliclick "dd:$from" "dm:$POINT" "du:$POINT"
    ;;
  key)
    [ $# -eq 3 ] && [ ${#3} -eq 1 ] || usage
    case $2 in
      ctrl) held="control" ;;
      cmd) held="command" ;;
      alt) held="option" ;;
      shift) held="shift" ;;
      *) usage ;;
    esac
    keystroke "$3" "$held"
    ;;
  type)
    [ $# -eq 2 ] && [ -n "$2" ] || usage
    keystroke "$2"
    ;;
  *)
    usage
    ;;
esac
