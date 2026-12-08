#!/bin/bash
# Pointer and key driver for the Herdr window, over cliclick and System Events.
# Coordinates are points from the top left of the Herdr window.
# Subcommands and their use: ../docs/ranch/SPEC.md, "Commands".
# Runs under the bash macOS ships, 3.2.
set -u

APP=Herdr

usage() {
  echo "usage: drive.sh probe | front | away | hover X Y | click X Y | rclick X Y | cmdclick X Y | drag X1 Y1 X2 Y2 | key ctrl|cmd|alt|shift KEY (one printable ASCII character) | key enter|esc | type TEXT (printable ASCII)" >&2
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

# A keystroke presses a control character as its key: a return inside a text confirms the
# dialog, and what follows it goes to whatever has the keys next. A character outside ASCII
# reaches Herdr as the key of the letter a, whatever the character. So a text is sent only
# when it is printable ASCII, a byte from 32 to 126 each. The two checks read a text by its
# bytes, whatever locale the caller has: a locale decides what bash takes for a printable
# character and for one character, and the tests run with none. Each check is a subshell, in
# parentheses, so its LC_ALL=C ends with it, and osascript, which sends the text, runs with
# the caller's locale.
plain_text() (
  LC_ALL=C
  [[ $1 != *[![:print:]]* ]]
)

# Whether a text is one printable character of ASCII, the keys `key` holds a modifier with.
one_key() (
  LC_ALL=C
  [[ $1 == [[:print:]] ]]
)

# One line for each display, the main one first: its frame as AppKit gives it, which is left,
# bottom, width and height in points, the bottom counted up from the bottom of the main display.
displays() {
  osascript -l JavaScript -e 'ObjC.import("AppKit");
    ObjC.unwrap($.NSScreen.screens).map((screen) => screen.frame)
      .map((f) => [f.origin.x, f.origin.y, f.size.width, f.size.height].map(Math.round).join(" ")).join("\n");'
}

# A number as System Events and AppKit print one, where it can be negative and where not. Six
# digits at most, for the reason a coordinate has five: they are summed. No leading zero and
# no -0: neither is ever printed, and bash's arithmetic reads 0100 as octal, 64.
SIGNED='(0|-?[1-9][0-9]{0,5})'
UNSIGNED='(0|[1-9][0-9]{0,5})'

# Sets WX and WY from a window's position as System Events words it, "100, 50".
place() {
  local two="^$SIGNED, $SIGNED\$"
  [[ $1 =~ $two ]] || die "the $APP window's position reads \"$1\", not two whole numbers of at most six digits with no leading zero"
  WX=${BASH_REMATCH[1]}
  WY=${BASH_REMATCH[2]}
}

# Sets WX and WY to the window's top left on the screen, and DISPLAYS.
origin() {
  local at line frame="^$SIGNED $SIGNED $UNSIGNED $UNSIGNED\$"
  at=$(window_position) || die "System Events did not give the $APP window's position; run drive.sh probe"
  place "$at"
  DISPLAYS=$(displays) || die "AppKit did not tell the displays"
  while read -r line; do
    [[ $line =~ $frame ]] || die "AppKit's list of displays reads \"$DISPLAYS\", not four whole numbers of at most six digits with no leading zero a line"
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

# Stops unless the app named, the one in front, is Herdr. A key's two looks take that name from
# two sources, System Events' process for `in_front` and AppKit's running application for
# `unveiled`, and both must give it as APP: a key is sent only when the two agree.
must_be_herdr() {
  [ "$1" = "$APP" ] || die "$1 is in front, not $APP, so nothing is sent; run drive.sh front"
}

# Keys go to whichever app is in front, and a press to whichever window is on top, so neither
# is sent unless that app is Herdr. That is half of it: see `on_top_at` for a press and
# `unveiled` for keys.
in_front() {
  local front
  front=$(events "get name of first application process whose frontmost is true") \
    || die "System Events did not say which app is in front; run drive.sh probe"
  must_be_herdr "$front"
}

# The name of the app whose element is at a screen point, as the accessibility hit test finds
# it. The list of windows cannot tell: a window of Notification Center that lets presses
# through covers the whole screen in front of every app's, and the hit test passes through it.
owner_at() {
  osascript -l JavaScript -e 'ObjC.import("AppKit"); ObjC.import("ApplicationServices");
    function run(argv) {
      const element = Ref(), pid = Ref();
      const error = $.AXUIElementCopyElementAtPosition($.AXUIElementCreateSystemWide(), Number(argv[0]), Number(argv[1]), element)
        || $.AXUIElementGetPid(element[0], pid);
      if (error) throw new Error("the accessibility hit test gave error " + error);
      return $.NSRunningApplication.runningApplicationWithProcessIdentifier(pid[0]).localizedName.js;
    }' -- "$1" "$2"
}

# Herdr in front is not Herdr under the pointer: a panel, a note or a picture in picture of
# another app that covers the point takes the press and leaves Herdr in front. So no press is
# sent unless the element at its point is Herdr's, or when the hit test does not say. $1 and
# $2 are the window point, for the message, and $3 the point as `point` sets it: the hit test
# takes the same numbers as cliclick, without the = that marks a negative one.
on_top_at() {
  local at=${3//=/} owner
  owner=$(owner_at "${at%,*}" "${at#*,}") && [[ $owner =~ [^[:space:]] ]] \
    || die "the hit test did not say which app is at window point $1,$2, so no press is sent"
  [ "$owner" = "$APP" ] || die "$owner is at window point $1,$2, over $APP, so no press is sent; close or move it"
}

# The name of the app in front, then one line for each window on screen, the one on top
# first: its level, its owner's process and its owner's name. One look tells both, so the
# app in front is the one that was in front of those windows.
windows() {
  osascript -l JavaScript -e 'ObjC.import("AppKit"); ObjC.import("CoreGraphics");
    [$.NSWorkspace.sharedWorkspace.frontmostApplication.localizedName.js]
      .concat(ObjC.deepUnwrap(ObjC.castRefToObject($.CGWindowListCopyWindowInfo($.kCGWindowListOptionOnScreenOnly, 0)))
        .map((w) => [w.kCGWindowLayer, w.kCGWindowOwnerPID, w.kCGWindowOwnerName].join(" "))).join("\n");'
}

# Herdr in front is not Herdr at the keyboard: a panel that takes the keys without bringing
# its app to the front, as a launcher's does, gets what is sent. macOS does not say which app
# holds the keyboard, and names the app in front for it. A panel is on screen in front of
# the window it covers, though, and its app then has a focused window. So each app with a
# window in front of Herdr's is asked, and no key is sent when one has, or does not say. An
# app that only shows a note there has none. The menu bar and its status items are in front
# of every window: their two levels are passed over. So are the Window Server's windows on the
# cursor's level, the pointer, drawn as a window of its own while it rests, and the menu bar's
# status indicator: they take no keys, and the Window Server does not say whether one has the
# focus. An app is asked once, however many windows it has there: an ask takes a tenth of a
# second, and the look has to be near the key.
# The look at the windows names the app in front too, and that answer is the one a key goes
# by: `in_front` is asked a moment earlier, and another app can come to the front since.
unveiled() {
  local look front line level pid owner focused asked=" " shape='^(-?[0-9]+) ([0-9]+) (.+)$'
  look=$(windows) || die "the window server did not tell the windows on screen"
  {
    IFS= read -r front
    [ -n "$front" ] || die "the look at the windows did not say which app is in front, so no key is sent"
    must_be_herdr "$front"
    while IFS= read -r line; do
      [[ $line =~ $shape ]] || die "the list of windows on screen reads \"${look#*$'\n'}\", not a level, a process and an owner a line"
      level=${BASH_REMATCH[1]} pid=${BASH_REMATCH[2]} owner=${BASH_REMATCH[3]}
      [ "$owner" = "$APP" ] && return
      case $level in
        24 | 25) continue ;;
        2147483630) [ "$owner" = "Window Server" ] && continue ;;
      esac
      [[ $asked == *" $pid "* ]] && continue
      asked+="$pid "
      focused=$(events "get value of attribute \"AXFocusedWindow\" of (first application process whose unix id is $pid)" 2>/dev/null </dev/null) && [ -n "$focused" ] \
        || die "$owner has a window in front of $APP's and did not say whether it has the keyboard's focus, so no key is sent"
      [ "$focused" = "missing value" ] || die "$owner has a window in front of $APP's and the keyboard's focus, so no key is sent; close it"
    done
  } <<<"$look"
  die "$APP has no window on screen, so no key is sent; run drive.sh front"
}

# Presses the keys of a text, with the modifier $2 held when one is given. It only sends: its
# caller looks first, at the app in front and at the windows, and for type at herdr-app status
# too, through to_overlay.
keystroke() {
  local text=$1 held=${2:+ using $2 down}
  osascript -e "on run argv" -e "tell application \"System Events\" to keystroke (item 1 of argv)$held" -e "end run" -- "$text"
}

# Whether the left button is down after a drag let go at window point $1,$2, as the session
# counts it, which a press of cliclick's and a hand's both move. Stops when macOS does not say.
# A release cliclick sent did not take in some one drag of seven on this Mac, and the button
# then stayed down for macOS and Herdr until the next press.
button_held() {
  local down
  down=$(osascript -l JavaScript -e 'ObjC.import("CoreGraphics");
    $.CGEventSourceButtonState($.kCGEventSourceStateCombinedSessionState, $.kCGMouseButtonLeft);') \
    && [[ $down == true || $down == false ]] \
    || die "macOS did not say whether the left button is up after the drag let go at window point $1,$2"
  [ "$down" = true ]
}

# The overlays a run drives keys into, by the names herdr-app status lists them under, each put
# here only once seen listed with its overlay open: worktree with New worktree, menu with the
# space menu, prompt with the Rename dialog. A name is a mod's, so it lets through every overlay
# that mod draws: worktree Open worktree and Remove worktree too, menu the menu of a tab or a
# pane, prompt the Rename dialog of each. The space menu offers Remove worktree for a linked
# space, and there key enter closes the space and removes its checkout, with --force when it has
# changes or submodules: so a run opens a space menu only on a capture's card. A toast takes no
# keys, nor does a window as it opens, and a peek, listed as layout, gives them to its own
# terminal.
KEYED_OVERLAYS=(worktree menu prompt)

# Stops unless herdr-app status lists one of KEYED_OVERLAYS open and none off the list but a
# toast, or when it fails or does not say: what says is one JSON object with a list of overlays
# that holds names alone, strings, as an entry of another kind is an overlay it does not name.
# An overlay off the list beside a listed one may hold the keys, and the status does not say
# which has them: on this Mac a peek opened over the Rename dialog took its keys.
overlay_open() {
  local status open
  status=$(herdr-app status) || die "herdr-app status failed, so no key is sent"
  open=$(jq -sr --args '
    if length == 1
      and (.[0] | type) == "object"
      and (.[0].overlays | type) == "array"
      and all(.[0].overlays[]; type == "string")
    then
      .[0].overlays as $open
      | if any($open[]; IN($ARGS.positional[])) | not then "none"
        elif all($open[]; IN($ARGS.positional[]) or . == "toast") then "keyed"
        else "beside"
        end
    else empty
    end' "${KEYED_OVERLAYS[@]}" <<<"$status" 2>/dev/null)
  case $open in
    keyed) ;;
    none) die "herdr-app status lists no overlay a run drives keys into (${KEYED_OVERLAYS[*]}), so no key is sent; open the dialog or menu first" ;;
    beside) die "herdr-app status lists an overlay off the list (${KEYED_OVERLAYS[*]}) other than a toast, which may hold the keys, so no key is sent; close it first" ;;
    *) die "herdr-app status did not say which overlays are open, so no key is sent" ;;
  esac
}

# A key with a name, pressed by its code with no key held: a keystroke types characters. It only
# sends: its caller, to_overlay, looks first.
named_key() {
  events "key code $1"
}

# Runs the send, "$@", of `type`, `key enter` or `key esc`, which are for a dialog or a menu. One
# a run saw open can close before its keys are sent, as a dialog does on its return: they would
# then go to the focused terminal, which may be the one this runs in. So herdr-app status is
# asked first, so that a run with nothing open stops before macOS is asked anything, and again
# as the last thing before the send, as the looks at the app in front and at the windows take
# some 0.3 to 0.5 s.
to_overlay() {
  overlay_open
  in_front
  unveiled
  overlay_open
  "$@"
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
  hover | click | rclick | cmdclick)
    [ $# -eq 3 ] || usage
    whole_numbers "$2" "$3"
    case $1 in
      hover) action=m ;;
      click | cmdclick) action=c ;;
      rclick) action=rc ;;
    esac
    # A move may go anywhere, off the window too; a press may not. The app in front is looked
    # at twice: at once, so a run with another app in front stops before anything is asked,
    # and once the window and the displays have answered, which takes them a moment. What is
    # at the point is asked after that, as the last thing before the press.
    [ "$1" = hover ] || in_front
    origin
    point "$2" "$3"
    [ "$1" = hover ] || in_front
    [ "$1" = hover ] || on_top_at "$2" "$3" "$POINT"
    if [ "$1" = cmdclick ]; then
      # Cmd down, the click and Cmd up are one call, so nothing of the run comes between them.
      # cliclick stops at the command that fails, so its own release may not have been sent,
      # and a Cmd left held turns the next keys into shortcuts, cmd-q among them: it is
      # released once more.
      cliclick kd:cmd "$action:$POINT" ku:cmd && exit
      status=$?
      cliclick ku:cmd || echo "drive.sh: Cmd may still be held: the click with Cmd held failed, and so did the release after it; press and release Cmd by hand" >&2
      exit "$status"
    fi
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
    in_front
    on_top_at "$2" "$3" "$from"
    on_top_at "$4" "$5" "$POINT"
    cliclick "dd:$from" "dm:$POINT" "du:$POINT" || exit
    if button_held "$4" "$5"; then
      cliclick "du:$POINT" || exit
      ! button_held "$4" "$5" || die "the left button is still held after the drag let go at window point $4,$5; click to let it go"
    fi
    ;;
  key)
    if [ $# -eq 2 ]; then
      case $2 in
        enter) code=36 ;;
        esc) code=53 ;;
        *) usage ;;
      esac
      to_overlay named_key "$code"
    else
      [ $# -eq 3 ] || usage
      one_key "$3" || usage
      case $2 in
        ctrl) held="control" ;;
        cmd) held="command" ;;
        alt) held="option" ;;
        shift) held="shift" ;;
        *) usage ;;
      esac
      in_front
      unveiled
      keystroke "$3" "$held"
    fi
    ;;
  type)
    [ $# -eq 2 ] && [ -n "$2" ] || usage
    plain_text "$2" || usage
    to_overlay keystroke "$2"
    ;;
  *)
    usage
    ;;
esac
