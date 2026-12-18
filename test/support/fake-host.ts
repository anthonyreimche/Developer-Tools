// A DevHost a test sets up by hand: the log, the extensions list, the live
// render status and the develop state are settable observables or values,
// the clock moves only when a command sleeps, and every action (open, go to,
// toggle, turn on or off, reload, set the dev folder) is recorded.

import type { DevHost, DevelopInfo, Owned, PageCounts, PhotoEntry } from "../../src/commands/dev-command";
import type { Rect } from "../../src/commands/regions";
import type { LogEntry } from "../../src/log-capture";
import type {
  CapturePoint,
  DevExtensionInfo,
  FloatFrame,
  KeybindingInfo,
  LiveRenderStatus,
  StageFailureInfo,
} from "../../src/safelight";
import { observable, type Settable } from "./fake-api";

export interface FakeHost extends DevHost {
  extensions: Settable<readonly DevExtensionInfo[]>;
  live: Settable<LiveRenderStatus | null>;
  develop: Settable<DevelopInfo>;
  entries: LogEntry[];
  failures: Record<string, StageFailureInfo>;
  owners: Map<string, Owned>;
  keys: KeybindingInfo[];
  counts: PageCounts;
  photoList: PhotoEntry[];
  folder: string | null;
  current: string;
  openPanels: Set<string>;
  /** Every open, goTo, toggle, enable, disable, reload and dev-folder call, as "open:p2" … */
  actions: string[];
  frame: FloatFrame | null;
  captures: { point: CapturePoint; edge: number }[];
  rects: Map<string, Rect>;
  store: Map<string, string>;
  clock: { now: number };
  /** What editedAt() answers. */
  lastEdit: number;
  /** Called after each sleep with the new time: a test moves the app along here. */
  onSleep: ((now: number) => void) | null;
}

export function entry(level: LogEntry["level"], text: string, more: Partial<LogEntry> = {}): LogEntry {
  return { id: `w-${Math.random().toString(36).slice(2)}`, level, parts: [text], time: 1_000_000, ...more };
}

const NOTHING: Owned = { commands: [], shortcuts: [], params: [], stages: [] };

export function fakeHost(): FakeHost {
  const host: FakeHost = {
    extensions: observable<readonly DevExtensionInfo[]>([]),
    live: observable<LiveRenderStatus | null>(null),
    develop: observable<DevelopInfo>({ photoId: null, steps: 0, position: -1, bagKeys: 0, editError: null }),
    entries: [],
    failures: {},
    owners: new Map(),
    keys: [],
    counts: { styles: 10, nodes: 500, panels: [] },
    photoList: [],
    folder: null,
    current: "library",
    openPanels: new Set(),
    actions: [],
    frame: null,
    captures: [],
    rects: new Map(),
    store: new Map(),
    clock: { now: 1_000_000 },
    lastEdit: 0,
    onSleep: null,

    editedAt: () => host.lastEdit,
    now: () => host.clock.now,
    sleep: async (ms) => {
      host.clock.now += ms;
      host.onSleep?.(host.clock.now);
    },
    log: () => host.entries,
    appVersion: async () => "3.2.11",
    webgl: () => ({
      vendor: "Acme",
      renderer: "ANGLE (Acme GPU Direct3D11)",
      glsl: "WebGL GLSL ES 3.00",
      maxTexture: 16384,
      fragmentUniformVectors: 1024,
      colorBufferFloat: true,
    }),
    heap: () => ({ used: 200 * 1024 * 1024, limit: 4096 * 1024 * 1024 }),
    stageFailures: () => host.failures,
    setEnabled: async (id, on) => void host.actions.push(`${on ? "enable" : "disable"}:${id}`),
    reloadDev: async (id) => void host.actions.push(`reload:${id}`),
    devFolder: () => host.folder,
    setDevFolder: (path) => {
      host.folder = path;
      host.actions.push(`folder:${path}`);
    },
    owned: (id) => host.owners.get(id) ?? NOTHING,
    shortcuts: () => host.keys,
    page: () => host.counts,
    photos: () => host.photoList,
    open: (id) => void host.actions.push(`open:${id}`),
    module: () => host.current,
    goTo: (module) => {
      host.current = module;
      host.actions.push(`goTo:${module}`);
    },
    panelOpen: (id) => host.openPanels.has(id),
    togglePanel: (id) => {
      host.actions.push(`toggle:${id}`);
      if (!host.openPanels.delete(id)) host.openPanels.add(id);
    },
    captureFloat: async (point, edge) => {
      host.captures.push({ point, edge });
      return host.frame;
    },
    rect: (region) => {
      const key = region.kind === "panel" ? `panel:${region.id}` : region.kind === "el" ? `el:${region.selector}` : region.kind;
      const found = host.rects.get(key);
      if (!found) throw new Error(`Nothing at ${key}.`);
      return found;
    },
    devicePixelRatio: () => 1.5,
    storage: {
      get length() {
        return host.store.size;
      },
      key: (i) => [...host.store.keys()][i] ?? null,
      getItem: (k) => host.store.get(k) ?? null,
      setItem: (k, v) => void host.store.set(k, v),
      removeItem: (k) => void host.store.delete(k),
    },
  };
  return host;
}

/** A frame of `width` × `height` pixels, each `rgb(x, y)`. */
export function frameOf(width: number, height: number, rgb: (x: number, y: number) => [number, number, number]): FloatFrame {
  const data = new Float32Array(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const [r, g, b] = rgb(x, y);
      data.set([r, g, b, 1], (y * width + x) * 4);
    }
  }
  return { data, width, height, space: { encoding: "linear", primaries: "rec709" }, point: "output" };
}
