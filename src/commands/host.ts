// Safelight — founded and principally authored by Anthony Reimche.
// Copyright (C) 2026 Anthony Reimche. Licensed under the GNU GPL v3 with an
// attribution-preservation term (GPL v3 §7b) — see LICENSE. This notice must
// be preserved in derived versions.

// The `dev` command's DevHost over the extension api and the page.

import { devLog } from "../log-capture";
import type { SafelightAPI } from "../safelight";
import type { DevHost, DevelopInfo, Owned, Watchable } from "./dev-command";
import type { PageRegion, Rect } from "./regions";

export type HostApi = Pick<
  SafelightAPI,
  "commands" | "keybindings" | "params" | "stores" | "catalog" | "navigation" | "dock" | "develop" | "settings" | "devtools"
>;

const DEV_FOLDER_KEY = "devFolder";
const DISABLED_KEY = "sl_ext_disabled";

/** Chromium's heap figures; other browsers leave `memory` out. */
type ChromiumPerformance = Performance & { memory?: { usedJSHeapSize: number; jsHeapSizeLimit: number } };

const never: Watchable<never[]> = { get: () => [], subscribe: () => () => undefined };
const none: Watchable<null> = { get: () => null, subscribe: () => () => undefined };

function readDisabled(): string[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(DISABLED_KEY) ?? "[]");
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

const outsideWindow = (r: DOMRect) => r.top < 0 || r.left < 0 || r.bottom > window.innerHeight || r.right > window.innerWidth;

/** `el`'s box inside the window: a screenshot only holds what the window
 *  shows. With `scroll`, a part its rail has scrolled out is scrolled in first. */
function boxOf(el: Element | null, name: string, missing: string, scroll = false): Rect {
  if (!el) throw new Error(missing);
  if (scroll && outsideWindow(el.getBoundingClientRect())) el.scrollIntoView({ block: "nearest", inline: "nearest" });
  const r = el.getBoundingClientRect();
  if (r.width <= 0 || r.height <= 0) throw new Error(`${name} has no size: it isn't showing.`);
  const x = Math.max(0, r.left);
  const y = Math.max(0, r.top);
  const width = Math.min(window.innerWidth, r.right) - x;
  const height = Math.min(window.innerHeight, r.bottom) - y;
  if (width <= 0 || height <= 0) throw new Error(`${name} is outside the window.`);
  return { x, y, width, height };
}

function intersect(a: Rect, b: Rect): Rect {
  const x = Math.max(a.x, b.x);
  const y = Math.max(a.y, b.y);
  const right = Math.min(a.x + a.width, b.x + b.width);
  const bottom = Math.min(a.y + a.height, b.y + b.height);
  if (right <= x || bottom <= y) throw new Error("The Develop canvas is outside its view.");
  return { x, y, width: right - x, height: bottom - y };
}

function regionRect(region: PageRegion): Rect {
  switch (region.kind) {
    case "canvas": {
      const area = document.querySelector("[data-canvas-area]");
      const view = boxOf(area, "The Develop view", "No Develop view: open a photo in Develop first.");
      const canvas = area?.querySelector("canvas:not([aria-hidden])") ?? null;
      return intersect(view, boxOf(canvas, "The Develop canvas", "The Develop view has no canvas yet."));
    }
    case "panel": {
      const el = [...document.querySelectorAll("[data-dock-panel]")].find((p) => p.getAttribute("data-dock-panel") === region.id);
      return boxOf(el ?? null, region.id, `${region.id} isn't docked: open it, or name a floating panel with el:<selector>.`, true);
    }
    case "el":
      return boxOf(document.querySelector(region.selector), region.selector, `Nothing matches ${region.selector}.`, true);
  }
}

/** A DevHost following the open photo's edits until `stop`. */
export type LiveDevHost = DevHost & { stop(): void };

export function createDevHost(api: HostApi): LiveDevHost {
  const devtools = api.devtools;
  const developInfo = (): DevelopInfo => {
    const s = api.stores.useDevelopStore.getState();
    return {
      photoId: s.photoId,
      steps: s.history.length,
      position: s.historyIndex,
      bagKeys: Object.keys(s.paramBag).length,
      editError: s.editError,
    };
  };

  let editedAt = 0;
  const stopFollowing = api.stores.useDevelopStore.subscribe((s, before) => {
    if (s.params !== before.params || s.paramBag !== before.paramBag || s.photoId !== before.photoId) editedAt = Date.now();
  });

  return {
    stop: stopFollowing,
    now: () => Date.now(),
    editedAt: () => editedAt,
    sleep: (ms) => new Promise((resolve) => setTimeout(resolve, ms)),
    log: () => devLog().getState().entries,
    appVersion: () => devtools?.appVersion() ?? Promise.resolve("unknown"),
    webgl: () => devtools?.webglInfo() ?? null,
    heap: () => {
      const memory = (performance as ChromiumPerformance).memory;
      return memory ? { used: memory.usedJSHeapSize, limit: memory.jsHeapSizeLimit } : null;
    },
    extensions: devtools?.extensions ?? never,
    live: devtools?.render?.live ?? none,
    develop: {
      get: developInfo,
      subscribe: (listener) => api.stores.useDevelopStore.subscribe(listener),
    },
    stageFailures: () => devtools?.render?.stageFailures.get() ?? {},
    // Core gives extensions no call that turns another extension on or off.
    // Every window follows the turned-off list when another window writes it,
    // through the storage event, so this writes it and tells this window the
    // same way: the switch the Extensions panel makes, recorded in
    // localStorage only, not in the file `slu` shares.
    setEnabled: async (id, on) => {
      const oldValue = localStorage.getItem(DISABLED_KEY);
      const ids = readDisabled().filter((x) => x !== id);
      if (!on) ids.push(id);
      const newValue = JSON.stringify(ids);
      localStorage.setItem(DISABLED_KEY, newValue);
      window.dispatchEvent(new StorageEvent("storage", { key: DISABLED_KEY, oldValue, newValue, storageArea: localStorage }));
    },
    reloadDev: async (id) => {
      if (!devtools?.extensions) throw new Error("This Safelight can't reload dev-folder extensions.");
      await devtools.extensions.reloadDev(id);
    },
    devFolder: () => api.settings.get<string | null>(DEV_FOLDER_KEY, null),
    setDevFolder: (path) => api.settings.set(DEV_FOLDER_KEY, path),
    owned: (id): Owned => {
      const params = api.params.list().filter((p) => p.extensionId === id);
      return {
        commands: api.commands.list().filter((c) => c.extensionId === id).map((c) => c.name),
        shortcuts: api.keybindings.list().filter((k) => k.extensionId === id).map((k) => k.id),
        params: params.map((p) => p.qualifiedKey),
        stages: [...new Set(params.map((p) => p.stageId))],
      };
    },
    shortcuts: () => api.keybindings.list(),
    page: () => ({
      styles: document.querySelectorAll('style, link[rel="stylesheet"]').length,
      nodes: document.getElementsByTagName("*").length,
      panels: [...document.querySelectorAll("[data-dock-panel]")].map((el) => el.getAttribute("data-dock-panel") ?? ""),
    }),
    photos: () =>
      api.stores.useCatalogStore.getState().photos.map((p) => ({ id: p.id, name: api.catalog.photoDisplayName(p) })),
    open: (id) => api.stores.useCatalogStore.getState().setActivePhoto(id),
    module: () => api.navigation.current(),
    goTo: (module) => api.navigation.goTo(module),
    panelOpen: (id) => api.dock.isPanelOpen(id),
    togglePanel: (id) => api.dock.togglePanel(id),
    captureFloat: async (point, edge) => {
      const s = api.stores.useDevelopStore.getState();
      if (!s.photoId || api.navigation.current() !== "develop") return null;
      return api.develop.captureFloatFrame(s.params, { point, maxEdge: edge });
    },
    rect: regionRect,
    devicePixelRatio: () => window.devicePixelRatio,
    storage: localStorage,
  };
}
