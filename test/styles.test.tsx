// The stylesheet that stands in for core's Tailwind utilities: core's values,
// zero specificity, core's type tokens, and a rule behind every class
// the panel and the Dev module render.

import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { DevToolsPanel, DevToolsWindow } from "../src/DevToolsPanel";
import { clearLog, pushEntry } from "../src/log-capture";
import { React, initRuntime } from "../src/rt";
import { PREFIX, classOf, cx, devtoolsCss, tw } from "../src/styles";
import { DevModule } from "../src/dev/DevModule";
import { toneColour } from "../src/dev/palette";
import { ConsolePanel } from "../src/dev/panels/TabPanels";
import { ExtensionsPanel } from "../src/dev/panels/ExtensionsPanel";
import { InspectorPanel } from "../src/dev/panels/InspectorPanel";
import { stopLiveRelay } from "../src/dev/sources";
import { DevStatusBar } from "../src/dev/StatusBar";
import { devView, resetDevView } from "../src/dev/store";
import { TOKENS, extensionInfo, fakeApi, liveStatus, stageOf } from "./support/fake-api";

afterEach(() => {
  cleanup();
  localStorage.clear();
});

const css = devtoolsCss(TOKENS);
const lines = css.split("\n").filter(Boolean);

describe("devtoolsCss", () => {
  it("prefixes Tailwind's names, keeping them valid class names", () => {
    expect(tw("flex px-2.5 hover:bg-surface-3 text-[11px] w-1/2")).toBe(
      "sldt-flex sldt-px-2_5 sldt-hover_bg-surface-3 sldt-text-_11px_ sldt-w-1_2",
    );
    expect(cx(tw("flex"), false, null, undefined, tw("block"))).toBe("sldt-flex sldt-block");
  });

  it("gives the utilities core's values, coloured from the theme tokens", () => {
    expect(css).toContain(`:where(.${classOf("px-2.5")}) { padding-inline: 0.625rem; }`);
    expect(css).toContain(`:where(.${classOf("bg-surface-2")}) { background-color: var(--color-surface-2); }`);
    expect(css).toContain(`:where(.${classOf("font-code")}) { font-family: var(--font-code); }`);
    expect(css).toContain(
      `:where(.${classOf("border-border-subtle/50")}) { border-color: color-mix(in oklab, var(--color-border-subtle) 50%, transparent); }`,
    );
  });

  it("takes the status colours from the theme's label tokens", () => {
    expect(css).toContain(`:where(.${classOf("text-label-yellow")}) { color: var(--color-label-yellow); }`);
    expect(css).toContain(`:where(.${classOf("text-label-red")}) { color: var(--color-label-red); }`);
    expect(css).toContain(`:where(.${classOf("text-label-green")}) { color: var(--color-label-green); }`);
    expect(css).toContain(`:where(.${classOf("text-label-blue")}) { color: var(--color-label-blue); }`);
    expect(css).toContain(
      `:where(.${classOf("bg-label-red/5")}) { background-color: color-mix(in oklab, var(--color-label-red) 5%, transparent); }`,
    );
    expect(css).not.toMatch(/oklch/);
  });

  it("draws the graph's failure and problem marks in the theme's label colours", () => {
    expect(toneColour("failure", "base", TOKENS)).toBe(TOKENS.labelRed);
    expect(toneColour("problem", "base", TOKENS)).toBe(TOKENS.labelYellow);
    expect(toneColour("running", "base", TOKENS)).toBe("base");
  });

  it("keeps hover behind a hover-capable pointer, as Tailwind does", () => {
    expect(css).toContain(
      `@media (hover: hover) { :where(.${classOf("hover:bg-surface-3")}:hover) { background-color: var(--color-surface-3); } }`,
    );
    expect(css).toContain(
      `@media (hover: hover) { :where(.${classOf("group")}:hover .${classOf("group-hover:opacity-100")}) { opacity: 1; } }`,
    );
    expect(css).toContain(`:where(.${classOf("placeholder:text-text-muted")})::placeholder { color: var(--color-text-muted); }`);
  });

  it("tints a focused field over its resting colour, as core's focus: utilities do", () => {
    expect(css).toContain(`:where(.${classOf("focus:bg-surface-3")}:focus) { background-color: var(--color-surface-3); }`);
    expect(css.indexOf(`.${classOf("focus:bg-surface-3")}`)).toBeGreaterThan(css.indexOf(`.${classOf("bg-surface-1")})`));
  });

  it("switches @max-lg utilities on below Tailwind's @lg container width", () => {
    expect(css).toContain(`:where(.${classOf("@container")}) { container-type: inline-size; }`);
    expect(css).toContain(
      `@container (width < 32rem) { :where(.${classOf("@max-lg:flex-col")}) { flex-direction: column; } }`,
    );
    expect(css).toContain(`:where(.${classOf("wrap-anywhere")}) { overflow-wrap: anywhere; }`);
    expect(css.indexOf(classOf("@max-lg:w-full"))).toBeGreaterThan(css.indexOf(`.${classOf("w-56")})`));
  });

  it("puts every rule at zero specificity", () => {
    const plain = lines.filter((line) => !line.includes(":where("));
    expect(plain).toEqual([]);
  });

  it("takes the small text size and the heading case from the theme's tokens", () => {
    expect(css).toContain(`:where(.${classOf("text-[11px]")}) { font-size: var(--sl-text-sm); }`);
    expect(css).toContain(`:where(.${classOf("uppercase")}) { text-transform: var(--sl-heading-case); }`);
    expect(css).toContain(`:where(.${classOf("tracking-widest")}) { letter-spacing: var(--sl-heading-tracking); }`);
  });

  it("leaves Larger text and Lowercase headings to core's variables", () => {
    expect(css).not.toContain("sl-larger-text");
    expect(css).not.toContain("sl-title-headings");
    expect(css).not.toContain("font-size: 11px");
  });

  it("has a rule for every class the panel renders", async () => {
    const rig = fakeApi({ pipeline: { photoId: "p1", rows: { 1: [], 2: [{ kind: "core", label: "Exposure" }], 3: [] } } });
    initRuntime(rig.api);
    clearLog();
    localStorage.setItem("sl_key", "v");
    rig.variables.scoped("map").register("map.overlays", { initial: {} });
    rig.variables.scoped("gps").set("map.overlays", { stale: true });
    const used = new Set<string>();
    const collect = () =>
      document.querySelectorAll("[class]").forEach((el) => {
        for (const c of el.classList) if (c.startsWith(PREFIX)) used.add(c);
      });

    render(<DevToolsWindow />);
    act(() => {
      pushEntry("warn", ["careful"]);
      pushEntry("exception", ["thrown"], "at x.js:1:1");
    });
    fireEvent.click(screen.getByText("thrown"));
    collect();
    for (const name of ["Issues", "System", "Storage", "Variables", "Pipeline", "Native"]) {
      await act(async () => fireEvent.click(screen.getByRole("button", { name: new RegExp(`^${name}`) })));
      if (name === "Storage") fireEvent.click(screen.getByText("sl_key"));
      if (name === "Variables") fireEvent.click(screen.getByRole("button", { name: "Edit value" }));
      collect();
    }
    cleanup();
    render(<DevToolsPanel />);
    collect();

    expect(used.size).toBeGreaterThan(50);
    const missing = [...used].filter((c) => !css.includes(`.${c}`));
    expect(missing).toEqual([]);
  });

  it("has a rule for every class the Dev module and its panels render", async () => {
    const rig = fakeApi({
      stages: [
        stageOf("core", "core.crop", { phase: "geometry", anchor: "geometry" }),
        stageOf("a", "a.s", {
          phase: "tone-map",
          uniforms: [{ key: "amount", glslType: "float", default: 0 }],
          passes: [{ glsl: "", iterations: { key: "amount", max: 4 } }],
          textures: [{ key: "lut", kind: "lut" }],
          produces: [{ name: "a_v", glslType: "float" }],
          dormantWhen: { amount: 0 },
        }),
        stageOf("b", "b.s", { consumes: ["a_v", "gone_v"] }),
      ],
    });
    initRuntime(rig.api);
    resetDevView();
    const used = new Set<string>();
    const collect = () =>
      document.querySelectorAll("[class]").forEach((el) => {
        for (const c of el.classList) if (c.startsWith(PREFIX)) used.add(c);
      });
    const select = (id: string) => act(() => devView().getState().select({ kind: "node", id }));

    render(
      <>
        <DevModule />
        <DevStatusBar />
        <ExtensionsPanel />
        <InspectorPanel />
        <ConsolePanel />
      </>,
    );
    act(() => {
      rig.extensions?.set([
        extensionInfo("a", { source: "dev", failure: { reason: "threw", message: "boom" } }),
        extensionInfo("b", { callbackFailures: 1 }),
      ]);
      rig.render?.live.set(liveStatus({ programStages: ["a.s"], dormant: ["core.crop"] }));
      rig.render?.stageFailures.set({ "b.s": { log: "ERROR: 0:1", crashed: false } });
      rig.render?.values.set("a.s", { amount: 0 });
    });
    collect();
    for (const id of ["stage:a.s", "stage:b.s", "band:a", "core"]) {
      select(id);
      await act(async () => undefined);
      collect();
    }
    act(() => devView().getState().select({ kind: "port", node: "stage:a.s", port: "uniforms" }));
    collect();
    const edge = document.querySelector("[data-edge]")?.getAttribute("data-edge");
    if (edge) act(() => devView().getState().select({ kind: "edge", id: edge }));
    fireEvent.click(screen.getByRole("button", { name: "All extensions" }));
    collect();
    stopLiveRelay();

    expect(used.size).toBeGreaterThan(40);
    const missing = [...used].filter((c) => !css.includes(`.${c}`));
    expect(missing).toEqual([]);
  });
});
