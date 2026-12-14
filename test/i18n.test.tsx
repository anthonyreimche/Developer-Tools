// Developer Tools in the interface's language (Safelight 3.2.11, #326). Its text
// is keyed by the English: the panel, the Dev module and Preferences ▸
// Developer Tools read it through api.i18n, and what it registers (the panels'
// titles, the Dev module, the shortcuts, the settings section) Safelight
// translates under the same keys. Console output, log levels, code names and
// what core describes (pipeline rows, failure logs) stay as they are.
//
// The keys it shows: what activate registers, every t("…") literal in the
// source, the label tables its components translate as they draw, and what
// they ask for while drawn here. Every locale file translates each of them.

import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { CORE_GROUP_LABEL, CONTRIBUTION_KINDS } from "../src/dev/model";
import { DevModule } from "../src/dev/DevModule";
import { SOURCE_LABEL } from "../src/dev/GraphView";
import { ExtensionsPanel } from "../src/dev/panels/ExtensionsPanel";
import { EDGE_KIND, InspectorPanel, SOURCE_TEXT } from "../src/dev/panels/InspectorPanel";
import { LANE_LABEL } from "../src/dev/phases";
import { stopLiveRelay } from "../src/dev/sources";
import { DevStatusBar } from "../src/dev/StatusBar";
import { STAGE_REASON, STAGE_STATUS_LABEL, extensionStatus } from "../src/dev/status";
import { devView, resetDevView } from "../src/dev/store";
import { teardownDevtoolsDetachSync } from "../src/detach";
import { DevSettings } from "../src/DevSettings";
import { DevToolsPanel, TABS } from "../src/DevToolsPanel";
import { activate, deactivate } from "../src/index";
import { clearLog } from "../src/log-capture";
import { WHEN, WHERE } from "../src/PipelineTab";
import { React, initRuntime } from "../src/rt";
import { VariablesTab } from "../src/VariablesTab";
import { extensionInfo, fakeApi, stageOf, type Rig, type RigOptions } from "./support/fake-api";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const LOCALES = join(ROOT, "locales");
const manifest: { name: string; minAppVersion: string; languages: { available: string[] } } = JSON.parse(
  readFileSync(join(ROOT, "safelight.json"), "utf8"),
);

/** A message as a locale file holds it: text, or text per plural category. */
type Message = string | Readonly<Record<string, string>>;

const locale = (code: string): Record<string, Message> => JSON.parse(readFileSync(join(LOCALES, `${code}.json`), "utf8"));
/** The plain-text messages, for a fake that fills placeholders only. */
const texts = (table: Record<string, Message>): Record<string, string> =>
  Object.fromEntries(Object.entries(table).filter((entry): entry is [string, string] => typeof entry[1] === "string"));
const placeholders = (text: string) => [...new Set([...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]))].sort();
const forms = (message: Message): string[] => (typeof message === "string" ? [message] : Object.values(message));

afterEach(() => {
  cleanup();
  teardownDevtoolsDetachSync();
  stopLiveRelay();
  resetDevView();
  localStorage.clear();
});

/** Every source file but the vendored API types. */
function sources(dir = join(ROOT, "src")): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sources(path);
    return /\.tsx?$/.test(entry.name) && entry.name !== "safelight.d.ts" ? [path] : [];
  });
}

/** The literal keys the source hands t() (tr() where `t` is the theme's tokens). */
function literalKeys(): string[] {
  return sources().flatMap((file) =>
    [...readFileSync(file, "utf8").matchAll(/\btr?\(\s*"((?:[^"\\]|\\.)*)"/g)].map((m) => {
      const key: unknown = JSON.parse(`"${m[1]}"`);
      if (typeof key !== "string") throw new Error(`not a string in ${relative(ROOT, file)}`);
      return key;
    }),
  );
}

/** The keys the label tables give t() as the components draw them. */
function tableKeys(): string[] {
  const reasons = Object.values(STAGE_REASON).flatMap((r) =>
    typeof r === "string" ? [r] : Object.values(r).flatMap((byIdle) => Object.values(byIdle)),
  );
  const extensionLabels = [
    null,
    extensionInfo("a", { failure: { reason: "threw", message: "boom" } }),
    extensionInfo("a", { devError: "no manifest" }),
    extensionInfo("a", { enabled: false, running: false }),
    extensionInfo("a", { callbackFailures: 1 }),
    extensionInfo("a", { running: false }),
  ].map((info) => extensionStatus(info).label);
  return [
    ...TABS,
    ...Object.values(WHERE),
    ...Object.values(WHEN),
    ...Object.values(STAGE_STATUS_LABEL),
    ...reasons,
    ...extensionLabels,
    ...Object.values(LANE_LABEL),
    ...Object.values(CORE_GROUP_LABEL),
    ...Object.values(SOURCE_TEXT),
    ...Object.values(SOURCE_LABEL),
    ...Object.values(EDGE_KIND),
    ...CONTRIBUTION_KINDS.map((k) => k.label),
  ];
}

const STAGES = [
  stageOf("a", "a.s", { name: "Alpha Tone", phase: "tone-map", uniforms: [{ key: "amount", glslType: "float", default: 0 }] }),
  stageOf("b", "b.s", { name: "Beta Grain", phase: "effects" }),
];

function mount(options: RigOptions, ui: () => React.ReactElement): Rig {
  const rig = fakeApi({ stages: STAGES, ...options });
  initRuntime(rig.api);
  clearLog();
  resetDevView();
  render(ui());
  return rig;
}

/** What the panels ask for while drawn: the Developer Tools panel's tabs on
 *  the desktop and in a browser, Preferences in each state, and the Dev module
 *  with an extension and a stage selected. */
function askedKeys(): Set<string> {
  const keys = new Set<string>();
  const collect = (rig: Rig) => {
    for (const k of rig.asked) keys.add(k);
    cleanup();
  };
  for (const options of [{}, { desktop: false }]) {
    const rig = mount(options, () => <DevToolsPanel />);
    const strip = screen.getByRole("tablist");
    for (const tab of within(strip).getAllByRole("tab")) fireEvent.click(tab);
    collect(rig);
  }
  for (const options of [{}, { desktop: false }, { devtools: false }]) collect(mount(options, () => <DevSettings />));
  const rig = mount({}, () => (
    <>
      <DevModule />
      <ExtensionsPanel />
      <InspectorPanel />
      <DevStatusBar />
    </>
  ));
  for (const id of ["band:a", "stage:a.s"]) act(() => devView().getState().select({ kind: "node", id }));
  collect(rig);
  return keys;
}

/** Every key the extension shows. */
function shownKeys(): Set<string> {
  const rig = fakeApi();
  activate(rig.api);
  const registered = [
    manifest.name,
    ...rig.panels.map((p) => p.title),
    ...rig.modules.map((m) => m.label),
    ...rig.keybindings.map((k) => k.label),
    ...rig.settings.flatMap((s) => (s.title ? [s.title] : [])),
  ];
  deactivate();
  return new Set([...registered, ...literalKeys(), ...tableKeys(), ...askedKeys()]);
}

describe("Developer Tools in other languages", () => {
  it("declares the languages it ships, and needs the Safelight that reads them", () => {
    const files = readdirSync(LOCALES).map((f) => f.replace(/\.json$/, "")).sort();
    expect([...manifest.languages.available].sort()).toEqual(files);
    expect(manifest.minAppVersion).toBe("3.2.11");
  });

  it("translates every key it shows, in every language, with the same placeholders", () => {
    const keys = [...shownKeys()].sort();
    for (const code of manifest.languages.available) {
      const table = locale(code);
      expect(keys.filter((k) => !(k in table)), `${code} is missing`).toEqual([]);
      expect(Object.keys(table).filter((k) => !keys.includes(k)), `${code} has unused`).toEqual([]);
      for (const k of keys) for (const form of forms(table[k])) expect(placeholders(form), `${code} ${k}`).toEqual(placeholders(k));
    }
  });

  it("names its tabs and controls in the language in use, and leaves log levels as the console names them", () => {
    const de = texts(locale("de"));
    mount({ language: "de", messages: de }, () => <DevToolsPanel />);
    const strip = screen.getByRole("tablist", { name: de["Developer Tools"] });
    expect(within(strip).getAllByRole("tab").map((tab) => tab.textContent)).toEqual(TABS.map((name) => de[name]));
    expect(screen.getByPlaceholderText(de["Filter…"])).toBeTruthy();
    expect(screen.getByRole("button", { name: "warn" }).getAttribute("title")).toBe(de["Toggle {level}"].replace("{level}", "warn"));
  });

  it("words a stage's reason in the language in use", () => {
    const fr = texts(locale("fr"));
    mount({ language: "fr", messages: fr }, () => <InspectorPanel />);
    act(() => devView().getState().select({ kind: "node", id: "stage:a.s" }));
    expect(screen.getByText(fr[STAGE_REASON.noLiveView])).toBeTruthy();
    expect(screen.getByText(fr[STAGE_STATUS_LABEL.registered])).toBeTruthy();
  });

  it("names this window and gives a variable's times in the language in use", () => {
    const zh = texts(locale("zh-Hans"));
    const rig = fakeApi({ language: "zh-Hans", messages: zh });
    initRuntime(rig.api);
    const map = rig.variables.scoped("map");
    map.register("map.overlays", { initial: {} });
    map.set("map.overlays", { a: 1 });
    render(<VariablesTab />);
    const own = zh["{extension} (this window)"].replace("{extension}", "map");
    expect(screen.getByText(own, { selector: "dd" })).toBeTruthy();
    expect(screen.queryByText(/this window/)).toBeNull();
    const [written] = rig.variables.inspect()[0].history;
    const time = new Date(written.time).toLocaleTimeString("zh-Hans");
    expect(time).not.toBe(new Date(written.time).toLocaleTimeString("en-US"));
    expect(screen.getByText(time, { selector: "td" })).toBeTruthy();
  });
});
