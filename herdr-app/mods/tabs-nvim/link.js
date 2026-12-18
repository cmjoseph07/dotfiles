// The third way in to a tab's Neovim: a Cmd-click on a file's path in a terminal. Which click passes is model.js's
// decision. The shown tab bar opens the file, as it runs a press, one at a time (nvim.js).

import { exec, run, spaces } from "herdr";
import { HANDOFF, linkOf } from "./model.js";

/** Herdr's call for a Cmd-click on a path: "pass" sends the click on to where it went before. */
export const handleLink = async (click) => {
  const shown = spaces().find((space) => space.active)?.tabs.find((tab) => tab.active)?.id ?? null;
  const want = linkOf(click, shown);
  if (want === null) return "pass";
  // A directory, and a path with no file at it, pass. A link to a file is a file.
  const file = await exec("test", ["-f", want.path]).catch(() => null);
  if (file?.code !== 0) return "pass";
  localStorage.setItem(HANDOFF.key, JSON.stringify(want));
  run(`tabs-nvim.${HANDOFF.command}`);
  return "handled";
};
