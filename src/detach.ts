// Safelight — founded and principally authored by Anthony Reimche.
// Copyright (C) 2026 Anthony Reimche. Licensed under the GNU GPL v3 with an
// attribution-preservation term (GPL v3 §7b) — see LICENSE. This notice must
// be preserved in derived versions.

// Pops the Developer Tools panel out into its own browser window: the app's
// URL with a query flag. The desktop app's window policy refuses a page's
// window.open, so there the pop-out is core's top-bar button, which asks the
// main process; the panel offers its own button only in a browser.
//
// The popped-out window renders only the panel. Its log buffer is filled from
// the main window over the log BroadcastChannel (log-capture.ts); this module
// adds a small control channel for re-docking.

import { api } from "./rt";
import type { DockPanelPlacement, PanelPlacement } from "./safelight";

export const PANEL_ID = "core.devtools";
const DEVTOOLS_PARAM = "devtools";
const WINDOW_NAME = "safelight-devtools";
export const CTL_CHANNEL = "safelight-devtools-ctl";

/** True when the current window is the popped-out Developer Tools window. */
export function isDevtoolsWindow(): boolean {
  return new URLSearchParams(window.location.search).get(DEVTOOLS_PARAM) === "1";
}

// The popped window, so a second detach focuses it instead of opening a
// duplicate. The window `name` also keeps it single-instance in the browser.
let popped: Window | null = null;
let ctlChannel: BroadcastChannel | null = null;
// Where the docked panel last sat, so Re-dock puts it back there. Unknown (the
// main window reloaded while popped out) re-docks it in the right rail.
let dockedSide: PanelPlacement["side"] = "right";

/** Called by the docked panel on each render with where the dock hosts it. */
export function rememberDockedSide(side: PanelPlacement["side"]): void {
  dockedSide = side;
}

function ensurePanelOpen(): void {
  if (api.dock.isPanelOpen(PANEL_ID)) return;
  const at: DockPanelPlacement | undefined = dockedSide === "float" ? undefined : { direction: dockedSide };
  api.dock.togglePanel(PANEL_ID, at);
}
function ensurePanelClosed(): void {
  if (api.dock.isPanelOpen(PANEL_ID)) api.dock.togglePanel(PANEL_ID);
}

/** Open (or focus) the Developer Tools window and remove the in-dock panel. */
export function detachDevtools(): void {
  if (popped && !popped.closed) {
    popped.focus();
    return;
  }
  const url = `${window.location.origin}${window.location.pathname}?${DEVTOOLS_PARAM}=1`;
  const win = window.open(url, WINDOW_NAME, "width=760,height=600");
  if (!win) return;
  popped = win;
  ensurePanelClosed();
  win.focus();
}

/** Called from the popped-out window: re-dock in the main window, then close. */
export function reattachDevtools(): void {
  const ch = ctlChannel ?? new BroadcastChannel(CTL_CHANNEL);
  ch.postMessage({ type: "reattach" });
  window.close();
}

export function initDevtoolsDetachSync(): void {
  if (ctlChannel) return;
  ctlChannel = new BroadcastChannel(CTL_CHANNEL);
  ctlChannel.onmessage = (e: MessageEvent<{ type: string }>) => {
    // Only the main window re-docks; the popped-out window is the one closing.
    if (e.data?.type === "reattach" && !isDevtoolsWindow()) {
      popped = null;
      ensurePanelOpen();
    }
  };
}

export function teardownDevtoolsDetachSync(): void {
  ctlChannel?.close();
  ctlChannel = null;
  dockedSide = "right";
}
