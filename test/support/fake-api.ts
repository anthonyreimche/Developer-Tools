// A stand-in Safelight API over real React and zustand. The UI kit is
// fake-kit.tsx's, the dock keeps a set of open panels, the pipeline reads and
// the contribution registry come from zustand stores a test can set, shared
// variables follow core's stale-write rule (fake-variables.ts), the extensions
// list and the live render status are observables a test can set, and every
// registration, navigation and native DevTools call is recorded.

import * as React from "react";
import { create, type StoreApi, type UseBoundStore } from "zustand";
import type { DevtoolsAPI, ElectronDevtools, NativeDetails } from "../../src/devtools-api";
import type {
  CommandContribution,
  DevExtensionInfo,
  DevtoolsExtensions,
  DevtoolsObservable,
  DevtoolsRender,
  KeyActionContribution,
  LiveRenderStatus,
  ModuleContribution,
  DockPanelPlacement,
  PanelContribution,
  PanelPlacement,
  PipelineRow,
  ProcessVersion,
  RegisteredGridFilter,
  RegisteredPanel,
  RegisteredProcessingStage,
  RegisteredSettings,
  RegistryState,
  SafelightAPI,
  ScreenTarget,
  SettingsContribution,
  StageFailureInfo,
  StylesheetContribution,
  UITokens,
  WebGLInfo,
} from "../../src/safelight";
import { fakeKit, type FakeKit } from "./fake-kit";
import { fakeVariables, type FakeScope, type FakeVariables } from "./fake-variables";

export const TOKENS: UITokens = {
  surface0: "var(--color-surface-0)",
  surface1: "var(--color-surface-1)",
  surface2: "var(--color-surface-2)",
  surface3: "var(--color-surface-3)",
  surface4: "var(--color-surface-4)",
  border: "var(--color-border)",
  borderSubtle: "var(--color-border-subtle)",
  textPrimary: "var(--color-text-primary)",
  textSecondary: "var(--color-text-secondary)",
  textMuted: "var(--color-text-muted)",
  accent: "var(--color-accent)",
  accentHover: "var(--color-accent-hover)",
  sliderFill: "var(--color-slider-fill)",
  rating: "var(--color-rating)",
  labelRed: "var(--color-label-red)",
  labelYellow: "var(--color-label-yellow)",
  labelGreen: "var(--color-label-green)",
  labelBlue: "var(--color-label-blue)",
  labelPurple: "var(--color-label-purple)",
  white: "var(--color-white)",
  fontMono: "var(--font-mono)",
  fontCode: "var(--font-code)",
  text2xs: "var(--sl-text-2xs)",
  textXs: "var(--sl-text-xs)",
  textSm: "var(--sl-text-sm)",
  headingCase: "var(--sl-heading-case)",
  headingTracking: "var(--sl-heading-tracking)",
  shadowMenu: "var(--shadow-menu)",
  shadowOverlay: "var(--shadow-overlay)",
  scrim: "var(--color-scrim)",
  warning: "var(--color-warning)",
  danger: "var(--color-danger)",
  rowSelected: "var(--sl-row-selected)",
};

export interface PipelineState {
  photoId: string | null;
  /** The open photo's version (the defaults' with none open). */
  version: ProcessVersion;
  /** What useRows returns for each version. */
  rows: Record<ProcessVersion, PipelineRow[]>;
  screen: ScreenTarget;
}

/** An observable whose value a test sets. */
export interface Settable<T> extends DevtoolsObservable<T> {
  set(value: T): void;
}

export function observable<T>(initial: T): Settable<T> {
  let value = initial;
  const listeners = new Set<() => void>();
  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => void listeners.delete(listener);
  };
  const get = () => value;
  return {
    get,
    subscribe,
    use: () => React.useSyncExternalStore(subscribe, get),
    set: (next) => {
      value = next;
      for (const l of [...listeners]) l();
    },
  };
}

/** A develop store with no photo open, holding only the fields the dev
 *  command's host follows. */
function emptyDevelopStore(): SafelightAPI["stores"]["useDevelopStore"] {
  const store = create(() => ({ photoId: null, params: {}, paramBag: {} }));
  // The full DevelopState is far wider than what activation reads.
  return store as unknown as SafelightAPI["stores"]["useDevelopStore"];
}

export function emptyRegistry(): RegistryState {
  return {
    panels: {},
    themes: {},
    sliderIcons: {},
    layouts: {},
    settings: {},
    pipelines: {},
    exportProcessors: {},
    filenameTemplates: {},
    processingStages: {},
    catalogHooks: {},
    presetImporters: {},
    gridFilters: {},
    gridMenuItems: {},
    slots: {},
    panelHeaderAccessories: {},
    librarySorts: {},
    thumbnailBadges: {},
    stylesheets: {},
    modules: {},
    commands: {},
    topBarButtons: {},
    windows: {},
    layoutMenus: {},
  };
}

export function panelOf(extensionId: string): RegisteredPanel {
  return { extensionId, id: `${extensionId}.panel`, title: extensionId, component: () => null };
}

export function gridFilterOf(extensionId: string): RegisteredGridFilter {
  return { extensionId, id: `${extensionId}.filter`, test: () => true };
}

export function settingsOf(extensionId: string): RegisteredSettings {
  return { extensionId, fields: [] };
}

/** A registered stage with the fields every stage has. */
export function stageOf(
  extensionId: string,
  id: string,
  more: Partial<RegisteredProcessingStage> = {},
): RegisteredProcessingStage {
  return { extensionId, id, name: id, phase: "effects", glsl: "", uniforms: [], ...more };
}

export function extensionInfo(id: string, more: Partial<DevExtensionInfo> = {}): DevExtensionInfo {
  return {
    id,
    name: id,
    version: "1.0.0",
    source: "installed",
    running: true,
    enabled: true,
    failure: null,
    callbackFailures: 0,
    devError: null,
    ...more,
  };
}

export function liveStatus(more: Partial<LiveRenderStatus> = {}): LiveRenderStatus {
  return {
    at: Date.now(),
    photoId: "p1",
    processVersion: 2,
    programStages: [],
    dormant: [],
    overflowed: [],
    frameMs: 16,
    lastError: null,
    ...more,
  };
}

export interface FakeRender extends DevtoolsRender {
  live: Settable<LiveRenderStatus | null>;
  stageFailures: Settable<Readonly<Record<string, StageFailureInfo>>>;
  /** What liveValues answers while there is a live view, by stage id. */
  values: Map<string, Record<string, unknown>>;
}

export interface FakeExtensions extends DevtoolsExtensions {
  set(value: readonly DevExtensionInfo[]): void;
  /** Every reloadDev call's id. */
  reloads: string[];
}

/** The part of the api this extension reaches. */
type FakeMembers = Pick<
  SafelightAPI,
  | "version"
  | "extensionId"
  | "react"
  | "registerPanel"
  | "registerModule"
  | "registerSettings"
  | "registerKeybinding"
  | "registerStylesheet"
  | "registry"
  | "titleBar"
  | "devtools"
  | "i18n"
> & {
  ui: FakeKit;
  stores: Pick<SafelightAPI["stores"], "create" | "useDevelopStore">;
  navigation: Pick<SafelightAPI["navigation"], "goTo" | "ownModule">;
  cursors: Pick<SafelightAPI["cursors"], "resolve">;
  develop: Pick<SafelightAPI["develop"], "framePoint">;
  dock: Pick<SafelightAPI["dock"], "togglePanel" | "isPanelOpen" | "usePanelPlacement">;
  variables: FakeScope;
  commands: Pick<SafelightAPI["commands"], "register" | "unregister">;
};

export interface Rig {
  api: SafelightAPI;
  panels: PanelContribution[];
  modules: ModuleContribution[];
  settings: SettingsContribution[];
  keybindings: KeyActionContribution[];
  stylesheets: StylesheetContribution[];
  /** Panels open in the dock. */
  open: Set<string>;
  /** Every dock.togglePanel call. */
  toggles: string[];
  /** The placement each dock.togglePanel call asked for. */
  placements: (DockPanelPlacement | undefined)[];
  /** Every titleBar.useOverlay variable, once per render. */
  overlays: string[];
  /** Every devtools call: "init", "teardown", "open:detach", "reload:true" … */
  calls: string[];
  /** The version each useRows call asked for. */
  rowRequests: ProcessVersion[];
  pipeline: UseBoundStore<StoreApi<PipelineState>>;
  variables: FakeVariables;
  registry: UseBoundStore<StoreApi<RegistryState>>;
  /** Every navigation.goTo module. */
  navigations: string[];
  /** The module navigation.ownModule() answers: set it to pop this window out for one. */
  own: { module: string | null };
  /** Undefined with `seams: false`. */
  extensions: FakeExtensions | undefined;
  render: FakeRender | undefined;
  /** Every key the extension asked api.i18n for, in any language. */
  asked: Set<string>;
  /** The console commands registered and not unregistered, by name. */
  commands: Map<string, CommandContribution>;
}

/** Fills `{name}` placeholders the way core does; plural forms aren't needed here. */
const fill = (text: string, values?: Readonly<Record<string, string | number>>): string =>
  text.replace(/\{(\w+)\}/g, (token, name: string) => (values?.[name] === undefined ? token : String(values[name])));

export const CONTROLS_TEST_ID = "dev-folder-controls";

export const NATIVE: NativeDetails = {
  platform: "win32",
  versions: { electron: "37.2.0", chrome: "138.0.7204.97" },
  gpuInfo: async () => ({ gpu_compositing: "enabled", webgl2: "enabled", vulkan: "disabled_off" }),
  metrics: async () => [
    { type: "Browser", pid: 4100, cpuPercent: 1.2, memoryMB: 182.4 },
    { type: "GPU", pid: 4101, cpuPercent: 3, memoryMB: 251.6 },
  ],
};

export interface RigOptions {
  /** false: the host hands over no api.devtools. */
  devtools?: boolean;
  /** false: outside the desktop app (no Electron DevTools bridge). */
  desktop?: boolean;
  /** The desktop app's api.devtools.native; NATIVE in the desktop app, none
   *  outside it. */
  native?: NativeDetails;
  webgl?: WebGLInfo | null;
  appVersion?: string;
  pipeline?: Partial<PipelineState>;
  /** false: a Safelight without api.devtools.extensions and .render. */
  seams?: boolean;
  /** The registry's processing stages. */
  stages?: RegisteredProcessingStage[];
  /** Where dock.usePanelPlacement says the calling panel is hosted. */
  placement?: PanelPlacement["side"];
  /** The interface language, and the locale table api.i18n reads for it. */
  language?: string;
  messages?: Record<string, string>;
}

export function fakeApi({
  devtools = true,
  desktop = true,
  native = desktop ? NATIVE : undefined,
  webgl = {
    vendor: "Acme",
    renderer: "Acme GPU",
    glsl: "WebGL GLSL ES 3.00",
    maxTexture: 16384,
    fragmentUniformVectors: 1024,
    colorBufferFloat: true,
  },
  appVersion = "3.2.0",
  pipeline: pipelineState = {},
  seams = true,
  stages = [],
  placement = "right",
  language = "en",
  messages = {},
}: RigOptions = {}): Rig {
  const asked = new Set<string>();
  const t = (key: string, values?: Readonly<Record<string, string | number>>): string => {
    asked.add(key);
    return fill(messages[key] ?? key, values);
  };
  const panels: PanelContribution[] = [];
  const modules: ModuleContribution[] = [];
  const settings: SettingsContribution[] = [];
  const keybindings: KeyActionContribution[] = [];
  const stylesheets: StylesheetContribution[] = [];
  const open = new Set<string>();
  const toggles: string[] = [];
  const placements: (DockPanelPlacement | undefined)[] = [];
  const overlays: string[] = [];
  const calls: string[] = [];
  const rowRequests: ProcessVersion[] = [];
  const navigations: string[] = [];
  const own: { module: string | null } = { module: null };
  const variables = fakeVariables();
  const commands = new Map<string, CommandContribution>();

  const pipeline = create<PipelineState>()(() => ({
    photoId: null,
    version: 2,
    rows: { 1: [], 2: [], 3: [] },
    screen: { space: "srgb", profile: null },
    ...pipelineState,
  }));

  const registry = create<RegistryState>()(() => ({
    ...emptyRegistry(),
    processingStages: Object.fromEntries(stages.map((s) => [s.id, s])),
  }));

  const extensionsList = observable<readonly DevExtensionInfo[]>([]);
  const reloads: string[] = [];
  const extensions: FakeExtensions | undefined = seams
    ? { ...extensionsList, reloads, reloadDev: async (id) => void reloads.push(id) }
    : undefined;
  const values = new Map<string, Record<string, unknown>>();
  const live = observable<LiveRenderStatus | null>(null);
  const render: FakeRender | undefined = seams
    ? {
        live,
        stageFailures: observable<Readonly<Record<string, StageFailureInfo>>>({}),
        values,
        liveValues: (id) => (live.get() ? (values.get(id) ?? {}) : null),
      }
    : undefined;

  const call = (name: string) => async () => void calls.push(name);
  const electron: ElectronDevtools = {
    open: async (mode) => void calls.push(`open:${mode}`),
    close: call("close"),
    toggle: call("toggle"),
    isOpen: async () => false,
    reload: async (hard) => void calls.push(`reload:${hard}`),
  };

  function Controls({ variant }: { variant: "tab" | "settings" }) {
    return React.createElement("div", { "data-testid": CONTROLS_TEST_ID }, variant);
  }

  const devtoolsApi: DevtoolsAPI = {
    devFolder: {
      init: () => void calls.push("init"),
      teardown: () => void calls.push("teardown"),
      Controls,
    },
    pipeline: {
      versions: [1, 2, 3],
      useOpenVersion: () => {
        const photoId = pipeline((s) => s.photoId);
        const version = pipeline((s) => s.version);
        return { photoId, version };
      },
      useRows: (version) => {
        rowRequests.push(version);
        return pipeline((s) => s.rows[version]);
      },
      useScreen: () => pipeline((s) => s.screen),
    },
    variables,
    webglInfo: () => webgl,
    appVersion: async () => appVersion,
    electron: desktop ? electron : undefined,
    native,
    extensions,
    render,
  };

  const members: FakeMembers = {
    version: 1,
    extensionId: "safelight.devtools",
    react: React,
    registerPanel: (c) => void panels.push(c),
    registerModule: (c) => void modules.push(c),
    registerSettings: (c) => void settings.push(c),
    registerKeybinding: (c) => void keybindings.push(c),
    registerStylesheet: (c) => void stylesheets.push(c),
    ui: fakeKit(TOKENS),
    stores: { create, useDevelopStore: emptyDevelopStore() },
    registry: { use: (selector) => registry(selector) },
    navigation: { goTo: (module) => void navigations.push(module), ownModule: () => own.module },
    // A cursor theme that restyles the panning cursor, so a test sees it was asked for.
    cursors: { resolve: (token) => (token === "panning" ? "move" : token) },
    develop: {
      framePoint: (el, clientX, clientY) => {
        const box = el.getBoundingClientRect();
        const scale = el instanceof HTMLElement && el.offsetWidth > 0 && box.width > 0 ? box.width / el.offsetWidth : 1;
        return { x: (clientX - box.left) / scale, y: (clientY - box.top) / scale };
      },
    },
    dock: {
      togglePanel: (id, at) => {
        toggles.push(id);
        placements.push(at);
        if (!open.delete(id)) open.add(id);
      },
      isPanelOpen: (id) => open.has(id),
      usePanelPlacement: () => ({ side: placement }),
    },
    titleBar: { useOverlay: (bgVar) => void overlays.push(bgVar) },
    i18n: { t, useT: () => t, language: () => language, useLanguage: () => language, onChange: () => () => {} },
    devtools: devtools ? devtoolsApi : undefined,
    variables: variables.scoped("safelight.devtools"),
    commands: {
      register: (c) => void commands.set(c.name, c),
      unregister: (name) => void commands.delete(name),
    },
  };

  return {
    api: members as unknown as SafelightAPI,
    panels,
    modules,
    settings,
    keybindings,
    stylesheets,
    open,
    toggles,
    placements,
    overlays,
    calls,
    rowRequests,
    pipeline,
    variables,
    registry,
    navigations,
    own,
    extensions,
    render,
    asked,
    commands,
  };
}
