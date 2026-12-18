// Safelight — founded and principally authored by Anthony Reimche.
// Copyright (C) 2026 Anthony Reimche. Licensed under the GNU GPL v3 with an
// attribution-preservation term (GPL v3 §7b) — see LICENSE. This notice must
// be preserved in derived versions.

// The `dev` console command: what a developer, or a test rig driving the app
// through the Terminal, asks of the running app. Every answer is compact
// text, or with --json the same as JSON, and each is also the command's
// structured result. It reaches the app through a DevHost (host.ts), so the
// checks run in tests against a fake one.

import type { LogEntry } from "../log-capture";
import type {
  CapturePoint,
  CommandContribution,
  CommandRunContext,
  DevExtensionInfo,
  FloatFrame,
  KeybindingInfo,
  LiveRenderStatus,
  StageFailureInfo,
  WebGLInfo,
} from "../safelight";
import { intOption, parseArgs, type Args } from "./args";
import { REGION_FORMS, parseRegion, type PageRegion, type Rect } from "./regions";
import { compareStats, frameStats, gridLines, type FrameStats } from "./stats";

/** A value read now or watched. */
export interface Watchable<T> {
  get(): T;
  subscribe(listener: () => void): () => void;
}

export interface DevelopInfo {
  photoId: string | null;
  steps: number;
  position: number;
  bagKeys: number;
  editError: string | null;
}

/** What an extension has registered that can be read without React. */
export interface Owned {
  commands: readonly string[];
  shortcuts: readonly string[];
  params: readonly string[];
  stages: readonly string[];
}

export interface PageCounts {
  styles: number;
  nodes: number;
  /** Docked panels, by id. */
  panels: readonly string[];
}

export interface PhotoEntry {
  id: string;
  name: string;
}

export interface DevHost {
  now(): number;
  sleep(ms: number): Promise<void>;
  log(): readonly LogEntry[];
  appVersion(): Promise<string>;
  webgl(): WebGLInfo | null;
  /** The JS heap in bytes; null where the browser doesn't say. */
  heap(): { used: number; limit: number } | null;
  extensions: Watchable<readonly DevExtensionInfo[]>;
  live: Watchable<LiveRenderStatus | null>;
  develop: Watchable<DevelopInfo>;
  /** When the open photo's edit (its params or param bag) last changed; 0 for never. */
  editedAt(): number;
  stageFailures(): Readonly<Record<string, StageFailureInfo>>;
  setEnabled(id: string, on: boolean): Promise<void>;
  reloadDev(id: string): Promise<void>;
  devFolder(): string | null;
  setDevFolder(path: string | null): void;
  owned(id: string): Owned;
  shortcuts(): readonly KeybindingInfo[];
  page(): PageCounts;
  photos(): readonly PhotoEntry[];
  open(id: string): void;
  module(): string;
  goTo(module: string): void;
  panelOpen(id: string): boolean;
  togglePanel(id: string): void;
  captureFloat(point: CapturePoint, edge: number): Promise<FloatFrame | null>;
  rect(region: PageRegion): Rect;
  devicePixelRatio(): number;
  storage: Pick<Storage, "length" | "key" | "getItem" | "setItem" | "removeItem">;
}

interface Answer {
  text: string | null;
  result: unknown;
}

interface State {
  mark: number | null;
  stats: FrameStats | null;
}

type Handler = (host: DevHost, args: Args, ctx: CommandRunContext, state: State) => Promise<Answer>;

const POLL_MS = 50;
const LINE_MAX = 240;
const CAPTURE_POINTS: readonly CapturePoint[] = ["pre-output", "output", "scene", "decode", "mask", "stage-input"];
const OWNED_KINDS = ["commands", "shortcuts", "params", "stages"] as const;
const SINGULAR: Record<(typeof OWNED_KINDS)[number], string> = {
  commands: "command",
  shortcuts: "shortcut",
  params: "param",
  stages: "stage",
};

const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;
const isError = (e: LogEntry) => e.level === "error" || e.level === "exception";
const LEVEL_LETTER: Record<LogEntry["level"], string> = {
  log: "L",
  info: "I",
  warn: "W",
  error: "E",
  debug: "D",
  exception: "E",
  input: ">",
  result: "<",
};

function oneLine(text: string): string {
  const flat = text.replace(/\s+/g, " ").trim();
  return flat.length > LINE_MAX ? `${flat.slice(0, LINE_MAX - 1)}…` : flat;
}

function clock(time: number): string {
  const d = new Date(time);
  const two = (n: number) => String(n).padStart(2, "0");
  return `${two(d.getHours())}:${two(d.getMinutes())}:${two(d.getSeconds())}.${String(d.getMilliseconds()).padStart(3, "0")}`;
}

const entryLine = (e: LogEntry) => `${clock(e.time)} ${LEVEL_LETTER[e.level]} ${oneLine(e.parts.join(" "))}`;

/** Poll until `done` answers, or null once `timeout` ms have gone by. */
async function waitFor<T>(host: DevHost, timeout: number, done: () => T | null): Promise<T | null> {
  const start = host.now();
  for (;;) {
    const got = done();
    if (got !== null) return got;
    if (host.now() - start >= timeout) return null;
    await host.sleep(POLL_MS);
  }
}

function extensionOf(host: DevHost, id: string | undefined): DevExtensionInfo {
  if (!id) throw new Error("Give an extension id. Type dev ext list to see them.");
  const info = host.extensions.get().find((e) => e.id === id);
  if (!info) throw new Error(`No extension "${id}". Type dev ext list to see them.`);
  return info;
}

const failureOf = (info: DevExtensionInfo): string | null =>
  info.failure?.message ?? info.devError ?? (info.callbackFailures > 0 ? "a callback threw" : null);

function stateWord(info: DevExtensionInfo): string {
  const failure = info.failure?.message ?? info.devError;
  if (failure) return `FAILED: ${oneLine(failure)}`;
  const state = !info.enabled ? "off" : info.running ? "on" : "not running";
  return info.callbackFailures > 0 ? `${state} · a callback threw` : state;
}

const ownsText = (o: Owned) => OWNED_KINDS.map((k) => plural(o[k].length, SINGULAR[k])).join(", ");

/** The kinds `o` still holds, or null when it holds nothing. */
function leftovers(o: Owned): Owned | null {
  return OWNED_KINDS.some((k) => o[k].length > 0) ? o : null;
}

function leftoversText(o: Owned | null): string {
  if (!o) return "nothing";
  return OWNED_KINDS.filter((k) => o[k].length > 0)
    .map((k) => {
      const ids = o[k];
      const shown = ids.slice(0, 5).join(", ") + (ids.length > 5 ? ", …" : "");
      return `${plural(ids.length, SINGULAR[k])} (${shown})`;
    })
    .join("; ");
}

function sameCounts(a: Owned, b: Owned): boolean {
  return OWNED_KINDS.every((k) => a[k].length === b[k].length);
}

const missingFrom = (before: PageCounts, after: PageCounts) => before.panels.filter((p) => !after.panels.includes(p));

function errorsSince(host: DevHost, since: number): LogEntry[] {
  return host.log().filter((e) => e.time >= since && isError(e));
}

/** Turn `id` on or off and wait for it to start or stop. */
async function switchExtension(host: DevHost, id: string, on: boolean, timeout: number): Promise<number> {
  const start = host.now();
  await host.setEnabled(id, on);
  const settled = await waitFor(host, timeout, () => {
    const info = host.extensions.get().find((e) => e.id === id);
    if (on && info?.failure) throw new Error(`${id} failed to start: ${info.failure.message}`);
    return info && info.running === on ? true : null;
  });
  if (!settled) throw new Error(`${id} didn't ${on ? "start" : "stop"} within ${timeout} ms.`);
  return host.now() - start;
}

const health: Handler = async (host, _args, _ctx, state) => {
  const since = state.mark ?? 0;
  const entries = host.log().filter((e) => e.time >= since);
  const errors = entries.filter(isError);
  const warnings = entries.filter((e) => e.level === "warn");
  const recent = [...errors, ...warnings].sort((a, b) => a.time - b.time).slice(-3);
  const live = host.live.get();
  const failures = host.stageFailures();
  const failedExtensions = host.extensions.get().filter((e) => failureOf(e) !== null);
  const editError = host.develop.get().editError;
  const heap = host.heap();
  const version = await host.appVersion();
  const gpu = host.webgl()?.renderer ?? null;
  const ok =
    errors.length === 0 &&
    Object.keys(failures).length === 0 &&
    !live?.lastError &&
    failedExtensions.length === 0 &&
    !editError;
  const mb = (bytes: number) => Math.round(bytes / (1024 * 1024));
  const head = [
    ok ? "ok" : "PROBLEMS",
    `Safelight ${version}`,
    gpu ?? "no WebGL",
    live?.frameMs != null ? `frame ${Math.round(live.frameMs)} ms` : "no frame yet",
    heap ? `heap ${mb(heap.used)}/${mb(heap.limit)} MB` : null,
  ].filter((p): p is string => p !== null);
  const span = state.mark === null ? "since launch" : `since mark (${Math.round((host.now() - state.mark) / 1000)} s)`;
  const lines = [head.join(" · "), `${span}: ${plural(errors.length, "error")}, ${plural(warnings.length, "warning")}`];
  for (const e of recent) lines.push(`  ${entryLine(e)}`);
  for (const [id, f] of Object.entries(failures)) {
    lines.push(`stage ${id} failed${f.crashed ? " (crashed)" : ""}: ${oneLine(f.log.split("\n")[0] ?? "")}`);
  }
  if (live?.lastError) lines.push(`render error: ${oneLine(live.lastError.message)}`);
  for (const e of failedExtensions) lines.push(`extension ${e.id}: ${oneLine(failureOf(e) ?? "")}`);
  if (editError) lines.push(`edit error: ${oneLine(editError)}`);
  return {
    text: lines.join("\n"),
    result: {
      ok,
      version,
      gpu,
      frameMs: live?.frameMs ?? null,
      heapMB: heap ? { used: mb(heap.used), limit: mb(heap.limit) } : null,
      since: state.mark,
      errors: errors.length,
      warnings: warnings.length,
      recent: recent.map(entryLine),
      failedStages: Object.keys(failures),
      renderError: live?.lastError?.message ?? null,
      failedExtensions: failedExtensions.map((e) => e.id),
      editError,
    },
  };
};

const mark: Handler = async (host, _args, _ctx, state) => {
  state.mark = host.now();
  return { text: `Mark set at ${clock(state.mark)}.`, result: { mark: state.mark } };
};

const LEVELS: Record<string, (e: LogEntry) => boolean> = {
  all: () => true,
  warn: (e) => e.level === "warn" || isError(e),
  error: isError,
};

const log: Handler = async (host, args, ctx, state) => {
  const level = args.options.get("level") ?? "all";
  const keep = LEVELS[level];
  if (!keep) throw new Error(`--level is error, warn or all, not "${level}".`);
  const since = args.flags.has("since-mark") ? (state.mark ?? 0) : 0;
  const grep = args.options.get("grep")?.toLowerCase();
  const limit = intOption(args, "limit", 30);
  const entries = host
    .log()
    .filter((e) => e.time >= since && keep(e) && (!grep || e.parts.join(" ").toLowerCase().includes(grep)))
    .slice(-limit);
  if (entries.length === 0) ctx.info("Nothing logged.");
  const lines = entries.map(entryLine);
  return { text: lines.length ? lines.join("\n") : null, result: lines };
};

const ext: Handler = async (host, args, ctx) => {
  const [verb, id] = args.words;
  const timeout = intOption(args, "timeout", 10_000);
  switch (verb) {
    case "list": {
      const all = host.extensions.get();
      const shown = args.flags.has("problems") ? all.filter((e) => failureOf(e) !== null) : all;
      if (shown.length === 0) ctx.info(all.length ? "No extension has a problem." : "No extensions.");
      const line = (e: DevExtensionInfo) => `${e.id} ${e.version} ${stateWord(e)}${e.source === "dev" ? " (dev)" : ""}`;
      return {
        text: shown.length ? shown.map(line).join("\n") : null,
        result: shown.map((e) => ({ id: e.id, version: e.version, source: e.source, enabled: e.enabled, running: e.running, problem: failureOf(e) })),
      };
    }
    case "state": {
      const info = extensionOf(host, id);
      const owned = host.owned(info.id);
      const program = host.live.get()?.programStages ?? [];
      const inProgram = owned.stages.filter((s) => program.includes(s));
      const lines = [
        `${info.id} ${info.version} ${info.source} · ${info.enabled ? "on" : "off"} · ${info.running ? "running" : "stopped"}`,
        `owns: ${ownsText(owned)} (${inProgram.length} in the live program)`,
      ];
      const failure = failureOf(info);
      if (failure) lines.push(`problem: ${oneLine(failure)}`);
      return {
        text: lines.join("\n"),
        result: { ...info, owned, inProgram },
      };
    }
    case "disable": {
      const info = extensionOf(host, id);
      const start = host.now();
      const before = host.page();
      const ms = await switchExtension(host, info.id, false, timeout);
      const left = leftovers(host.owned(info.id));
      const gone = missingFrom(before, host.page());
      const panels = gone.length ? ` · panels gone: ${gone.join(", ")}` : "";
      return {
        text: withErrors(host, start, `${info.id} off in ${ms} ms · left behind: ${leftoversText(left)}${panels}`),
        result: { id: info.id, running: false, ms, leftovers: left, panelsGone: gone, errors: errorsSince(host, start).length },
      };
    }
    case "enable": {
      const info = extensionOf(host, id);
      const start = host.now();
      const before = host.page();
      const ms = await switchExtension(host, info.id, true, timeout);
      const owned = host.owned(info.id);
      const back = missingFrom(host.page(), before);
      const panels = back.length ? ` · panels back: ${back.join(", ")}` : "";
      return {
        text: withErrors(host, start, `${info.id} on in ${ms} ms · owns: ${ownsText(owned)}${panels}`),
        result: { id: info.id, running: true, ms, owned, panelsBack: back, errors: errorsSince(host, start).length },
      };
    }
    case "reload": {
      const info = extensionOf(host, id);
      const start = host.now();
      if (info.source === "dev") {
        await host.reloadDev(info.id);
      } else {
        await switchExtension(host, info.id, false, timeout);
        await switchExtension(host, info.id, true, timeout);
      }
      const ms = host.now() - start;
      const how = info.source === "dev" ? "from the dev folder" : "off and on";
      return {
        text: withErrors(host, start, `${info.id} reloaded ${how} in ${ms} ms`),
        result: { id: info.id, ms, dev: info.source === "dev", errors: errorsSince(host, start).length },
      };
    }
    case "cycle":
      return cycle(host, extensionOf(host, id), intOption(args, "times", 1), timeout);
    default:
      throw new Error("dev ext list [--problems] | state <id> | enable <id> | disable <id> | reload <id> | cycle <id> [--times n]");
  }
};

function withErrors(host: DevHost, since: number, line: string): string {
  const errors = errorsSince(host, since);
  if (errors.length === 0) return line;
  return [line, `${plural(errors.length, "error")}, newest: ${entryLine(errors[errors.length - 1])}`].join("\n");
}

async function cycle(host: DevHost, info: DevExtensionInfo, times: number, timeout: number): Promise<Answer> {
  const start = host.now();
  const before = host.owned(info.id);
  const pageBefore = host.page();
  let offMs = 0;
  let onMs = 0;
  let left: Owned | null = null;
  let gone: string[] = [];
  for (let i = 0; i < times; i++) {
    offMs = Math.max(offMs, await switchExtension(host, info.id, false, timeout));
    left ??= leftovers(host.owned(info.id));
    if (i === 0) gone = missingFrom(pageBefore, host.page());
    onMs = Math.max(onMs, await switchExtension(host, info.id, true, timeout));
  }
  const after = host.owned(info.id);
  const restored = sameCounts(before, after);
  const pageAfter = host.page();
  const page = { styles: pageAfter.styles - pageBefore.styles, nodes: pageAfter.nodes - pageBefore.nodes };
  const missing = missingFrom(pageBefore, pageAfter);
  const signed = (n: number) => (n >= 0 ? `+${n}` : String(n));
  const errors = errorsSince(host, start);
  const lines = [
    `${info.id} cycled ${times}× · slowest off ${offMs} ms, on ${onMs} ms`,
    `left behind while off: ${leftoversText(left)}`,
    `back on: ${ownsText(after)} (${restored ? "as before" : `before: ${ownsText(before)}`})`,
    `page: styles ${signed(page.styles)}, nodes ${signed(page.nodes)}`,
    `panels while off: ${gone.length ? `${gone.join(", ")} gone` : "none gone"}, ${missing.length ? `not back: ${missing.join(", ")}` : "all back"}`,
    errors.length ? `${plural(errors.length, "error")}, newest: ${entryLine(errors[errors.length - 1])}` : "no errors",
  ];
  return {
    text: lines.join("\n"),
    result: {
      id: info.id,
      times,
      offMs,
      onMs,
      leftovers: left,
      restored,
      owned: after,
      page,
      panelsGone: gone,
      panelsMissing: missing,
      errors: errors.length,
    },
  };
}

const photos: Handler = async (host, args, ctx) => {
  const grep = args.options.get("grep")?.toLowerCase();
  const limit = intOption(args, "limit", 50);
  const listed = host
    .photos()
    .map((p, i) => ({ n: i + 1, ...p }))
    .filter((p) => !grep || p.name.toLowerCase().includes(grep))
    .slice(0, limit);
  if (listed.length === 0) ctx.info("No photos.");
  return { text: listed.length ? listed.map((p) => `${p.n} ${p.name}`).join("\n") : null, result: listed };
};

function findPhoto(host: DevHost, which: string | undefined): { n: number; photo: PhotoEntry } {
  if (!which) throw new Error("Give a photo's number or part of its name. Type dev photos to list them.");
  const list = host.photos();
  const index = /^\d+$/.test(which) ? Number(which) - 1 : list.findIndex((p) => p.name.toLowerCase().includes(which.toLowerCase()));
  const photo = list[index];
  if (!photo) throw new Error(`No photo ${which}. Type dev photos to list them.`);
  return { n: index + 1, photo };
}

const open: Handler = async (host, args, ctx) => {
  const { n, photo } = findPhoto(host, args.words[0]);
  const timeout = intOption(args, "timeout", 30_000);
  const start = host.now();
  host.open(photo.id);
  host.goTo("develop");
  const framed = await waitFor(host, timeout, () => {
    const live = host.live.get();
    return live && live.photoId === photo.id && live.at >= start ? live : null;
  });
  const ms = host.now() - start;
  const opened = `Opened ${photo.name} (${n}) in Develop`;
  if (!framed) ctx.warn(`No frame of ${photo.name} within ${timeout} ms.`);
  return {
    text: framed ? `${opened} · first frame ${ms} ms` : `${opened} · no frame within ${timeout} ms`,
    result: { id: photo.id, name: photo.name, n, firstFrameMs: framed ? ms : null },
  };
};

const module_: Handler = async (host, args) => {
  const target = args.words[0];
  if (target) host.goTo(target);
  const now = host.module();
  return { text: now, result: { module: now } };
};

const panel: Handler = async (host, args) => {
  const [id, want] = args.words;
  if (!id) throw new Error("dev panel <id> [show|hide]");
  if (want !== undefined && want !== "show" && want !== "hide") throw new Error(`Give show or hide, not "${want}".`);
  if (want && host.panelOpen(id) !== (want === "show")) host.togglePanel(id);
  const open = host.panelOpen(id);
  return { text: `${id} ${open ? "open" : "closed"}`, result: { id, open } };
};

const wait: Handler = async (host, args) => {
  const [what] = args.words;
  const start = host.now();
  if (what === "render") {
    const timeout = intOption(args, "timeout", 10_000);
    const edited = host.editedAt();
    const shown = host.live.get();
    const render = (ms: number | null) => (ms != null ? ` (render ${Math.round(ms)} ms)` : "");
    if (shown && shown.at >= edited) {
      const ago = start - shown.at;
      return { text: `up to date: last frame ${ago} ms ago${render(shown.frameMs)}`, result: { ms: 0, ago, frameMs: shown.frameMs } };
    }
    const frame = await waitFor(host, timeout, () => {
      const live = host.live.get();
      return live && live.at >= edited ? live : null;
    });
    if (!frame) throw new Error(`No frame of the last edit within ${timeout} ms.`);
    const ms = host.now() - start;
    return { text: `frame after ${ms} ms${render(frame.frameMs)}`, result: { ms, frameMs: frame.frameMs } };
  }
  if (what === "idle") {
    const timeout = intOption(args, "timeout", 15_000);
    const quiet = intOption(args, "quiet", 750);
    let seenAt = host.live.get()?.at;
    let seenLog = host.log().length;
    let lastActivity = start;
    const idle = await waitFor(host, timeout, () => {
      const at = host.live.get()?.at;
      const logged = host.log().length;
      if (at !== seenAt || logged !== seenLog) {
        seenAt = at;
        seenLog = logged;
        lastActivity = host.now();
      }
      return host.now() - lastActivity >= quiet ? true : null;
    });
    if (!idle) throw new Error(`Still busy after ${timeout} ms.`);
    const ms = host.now() - start;
    return { text: `idle after ${ms} ms`, result: { ms } };
  }
  throw new Error("dev wait render|idle [--timeout ms] [--quiet ms]");
};

const stats: Handler = async (host, args, _ctx, state) => {
  const point = (args.options.get("point") ?? "output") as CapturePoint;
  if (!CAPTURE_POINTS.includes(point)) throw new Error(`--point is one of ${CAPTURE_POINTS.join(", ")}.`);
  const frame = await host.captureFloat(point, intOption(args, "edge", 256, 16));
  if (!frame) throw new Error("No Develop view to read: open a photo in Develop first.");
  const now = frameStats(frame);
  const change = state.stats ? compareStats(state.stats, now) : null;
  state.stats = now;
  const f3 = (v: number) => v.toFixed(3);
  const { luma, rgb } = now;
  const lines = [
    `${now.width}×${now.height} ${now.point} · luma mean ${f3(luma.mean)} sd ${f3(luma.sd)} min ${f3(luma.min)} max ${f3(luma.max)} · rgb ${rgb.map(f3).join(" ")}`,
  ];
  if (change) {
    const sign = change.mean >= 0 ? "+" : "";
    lines.push(`vs last: mean ${sign}${f3(change.mean)}, ${plural(change.cells, "cell")} moved, most ${change.most}`);
  }
  lines.push(...gridLines(now.grid));
  return { text: lines.join("\n"), result: { ...now, change } };
};

const rect: Handler = async (host, args) => {
  const text = args.words[0];
  if (!text) throw new Error(`dev rect <${REGION_FORMS}>`);
  const region = parseRegion(text);
  const box = region.kind === "rect" ? region.rect : host.rect(region);
  const dpr = host.devicePixelRatio();
  const r = Math.round;
  return { text: `${r(box.x)},${r(box.y)} ${r(box.width)}×${r(box.height)} dpr ${dpr}`, result: { ...box, dpr } };
};

const STORAGE_SHOW = 2000;

const storage: Handler = async (host, args, ctx) => {
  const [verb, key, ...value] = args.words;
  const s = host.storage;
  switch (verb) {
    case "list":
    case undefined: {
      const keys: string[] = [];
      for (let i = 0; i < s.length; i++) {
        const k = s.key(i);
        if (k !== null && (!key || k.startsWith(key))) keys.push(k);
      }
      keys.sort();
      if (keys.length === 0) ctx.info("No keys.");
      const rows = keys.map((k) => ({ key: k, length: s.getItem(k)?.length ?? 0 }));
      return { text: rows.length ? rows.map((row) => `${row.key} (${row.length})`).join("\n") : null, result: rows };
    }
    case "get": {
      if (!key) throw new Error("dev storage get <key>");
      const got = s.getItem(key);
      if (got === null) throw new Error(`No key "${key}".`);
      const full = args.flags.has("full") || got.length <= STORAGE_SHOW;
      if (!full) ctx.info(`Showing ${STORAGE_SHOW} of ${got.length} characters; add --full for all.`);
      return { text: full ? got : got.slice(0, STORAGE_SHOW), result: { key, value: got } };
    }
    case "set": {
      if (!key || value.length === 0) throw new Error("dev storage set <key> <value>");
      s.setItem(key, value.join(" "));
      return { text: `${key} set (${value.join(" ").length})`, result: { key } };
    }
    case "remove": {
      if (!key) throw new Error("dev storage remove <key>");
      s.removeItem(key);
      return { text: `${key} removed`, result: { key } };
    }
    default:
      throw new Error("dev storage list [prefix] | get <key> [--full] | set <key> <value> | remove <key>");
  }
};

const keys: Handler = async (host, args) => {
  const which = args.words[0] ?? "clashes";
  const all = host.shortcuts();
  if (which === "clashes") {
    const byCombo = new Map<string, KeybindingInfo[]>();
    for (const k of all) {
      if (!k.combo) continue;
      const at = `${k.combo}|${k.kind}`;
      byCombo.set(at, [...(byCombo.get(at) ?? []), k]);
    }
    // Core holds some keys once per module (Ctrl+Z in Library and in Develop):
    // only a pair with an extension in it can be two actions fighting.
    const clashes = [...byCombo.values()].filter((list) => list.length > 1 && list.some((k) => k.extensionId));
    const name = (k: KeybindingInfo) => `${k.id} (${k.extensionId ?? "core"})`;
    const lines = clashes.map((list) => `${list[0].combo}: ${list.map(name).join(", ")}`);
    return {
      text: lines.length ? lines.join("\n") : "No two actions share keys.",
      result: clashes.map((list) => ({ combo: list[0].combo, actions: list.map((k) => ({ id: k.id, extensionId: k.extensionId ?? null })) })),
    };
  }
  const own = all.filter((k) => k.extensionId === which);
  return {
    text: own.length ? own.map((k) => `${k.id} (${k.combo || "unbound"}) ${k.label}`).join("\n") : `${which} has no shortcuts.`,
    result: own,
  };
};

const stages: Handler = async (host) => {
  const live = host.live.get();
  const failures = host.stageFailures();
  const lines: string[] = [];
  if (live) {
    lines.push(`${plural(live.programStages.length, "stage")}: ${live.programStages.join(", ")}`);
    if (live.dormant.length) lines.push(`dormant: ${live.dormant.join(", ")}`);
    if (live.overflowed.length) lines.push(`overflowed: ${live.overflowed.join(", ")}`);
  } else {
    lines.push("No live view yet.");
  }
  const failed = Object.entries(failures).map(([id, f]) => `${id}${f.crashed ? " (crashed)" : ""}`);
  if (failed.length) lines.push(`failed: ${failed.join(", ")}`);
  return {
    text: lines.join("\n"),
    result: {
      program: live?.programStages ?? [],
      dormant: live?.dormant ?? [],
      overflowed: live?.overflowed ?? [],
      failed: Object.keys(failures),
    },
  };
};

const folder: Handler = async (host, args) => {
  if (args.words.length > 0) host.setDevFolder(args.words[0] === "off" ? null : args.words.join(" "));
  const now = host.devFolder();
  return { text: now ?? "No dev folder.", result: { folder: now } };
};

const page: Handler = async (host) => {
  const counts = host.page();
  const panels = counts.panels.length ? counts.panels.join(", ") : "none";
  return { text: `${counts.styles} stylesheets · ${counts.nodes} elements · panels: ${panels}`, result: counts };
};

const SUBCOMMANDS: { name: string; summary: string; usage: string; run: Handler }[] = [
  { name: "health", summary: "errors, failed stages and extensions, GPU, frame time, memory", usage: "dev health", run: health },
  { name: "mark", summary: "start counting health and log from now", usage: "dev mark", run: mark },
  { name: "log", summary: "what the app logged", usage: "dev log [--since-mark] [--level error|warn|all] [--grep text] [--limit n]", run: log },
  {
    name: "ext",
    summary: "extensions: list, state, enable, disable, reload, cycle",
    usage: "dev ext list [--problems] | state <id> | enable <id> | disable <id> | reload <id> | cycle <id> [--times n]",
    run: ext,
  },
  { name: "photos", summary: "the project's photos, numbered", usage: "dev photos [--grep text] [--limit n]", run: photos },
  { name: "open", summary: "open a photo in Develop and wait for its first frame", usage: "dev open <number|name> [--timeout ms]", run: open },
  { name: "module", summary: "the module shown, or go to one", usage: "dev module [library|develop|<id>]", run: module_ },
  { name: "panel", summary: "whether a panel is open, or show or hide it", usage: "dev panel <id> [show|hide]", run: panel },
  { name: "wait", summary: "wait for a frame of the last edit, or until nothing happens", usage: "dev wait render|idle [--timeout ms] [--quiet ms]", run: wait },
  {
    name: "stats",
    summary: "the Develop view as numbers: luma mean, spread and a 16×16 grid",
    usage: "dev stats [--point output|pre-output|scene] [--edge n]",
    run: stats,
  },
  { name: "rect", summary: "a region's box in CSS pixels, for a clipped screenshot", usage: `dev rect <${REGION_FORMS}>`, run: rect },
  { name: "stages", summary: "the live program's stages, dormant, overflowed and failed", usage: "dev stages", run: stages },
  { name: "keys", summary: "shortcuts that share keys, or one extension's", usage: "dev keys [clashes|<extension id>]", run: keys },
  {
    name: "storage",
    summary: "localStorage keys: list, get, set, remove",
    usage: "dev storage list [prefix] | get <key> [--full] | set <key> <value> | remove <key>",
    run: storage,
  },
  { name: "folder", summary: "the dev folder, or set it", usage: "dev folder [<path>|off]", run: folder },
  { name: "page", summary: "stylesheets, elements and docked panels on the page", usage: "dev page", run: page },
];

/** The `dev` command over `host`. Its mark and last stats live as long as it does. */
export function devCommand(host: DevHost): CommandContribution {
  const state: State = { mark: null, stats: null };
  return {
    name: "dev",
    summary: "developer checks: health, log, extensions, render numbers (add --json for JSON)",
    usage: SUBCOMMANDS.map((s) => s.usage),
    examples: ["dev health", "dev ext cycle tone-curve --times 3", "dev open 1", "dev stats", "dev log --level error --since-mark"],
    subcommands: SUBCOMMANDS.map(({ name, summary }) => ({ name, summary })),
    async run(ctx) {
      const [name, ...rest] = ctx.words;
      const sub = SUBCOMMANDS.find((s) => s.name === name);
      if (!sub) {
        const known = name ? `Unknown subcommand "${name}". ` : "";
        throw new Error(`${known}Try: ${SUBCOMMANDS.map((s) => `dev ${s.name}`).join(", ")}.`);
      }
      const args = parseArgs(rest);
      const answer = await sub.run(host, args, ctx, state);
      ctx.result(answer.result);
      if (args.flags.has("json")) ctx.print(JSON.stringify(answer.result));
      else if (answer.text !== null) ctx.print(answer.text);
    },
  };
}
