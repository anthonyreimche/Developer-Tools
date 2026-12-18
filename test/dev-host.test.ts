// The real DevHost over the api and the page: turning another extension on or
// off through the turned-off list, what an extension owns, the photos by
// display name and the regions a rig clips its screenshots to.

import { afterEach, describe, expect, it } from "vitest";
import { create } from "zustand";
import { createDevHost, type HostApi } from "../src/commands/host";
import type { CatalogPhoto, KeybindingInfo, ParamDescriptor, RegisteredCommand } from "../src/safelight";

const command = (name: string, extensionId: string): RegisteredCommand => ({
  name,
  summary: "",
  usage: [],
  examples: [],
  subcommands: [],
  extensionId,
});
const key = (id: string, extensionId: string): KeybindingInfo => ({ id, label: id, category: "Develop", combo: "", kind: "press", extensionId });
const param = (qualifiedKey: string, stageId: string, extensionId: string) =>
  ({ qualifiedKey, stageId, extensionId }) as ParamDescriptor;

interface EditState {
  photoId: string | null;
  params: Record<string, number>;
  paramBag: Record<string, unknown>;
  histogram: number;
}

const developStore = () =>
  create<EditState>()(() => ({ photoId: "p1", params: { exposure: 0 }, paramBag: {}, histogram: 0 }));

/** The api members the host reads, with only what each test needs filled in
 *  and a develop store holding just the fields the host follows. */
function apiWith(members: Partial<HostApi>, develop = developStore()): HostApi {
  // The host is typed against the full members; a test supplies the few it reads.
  return { stores: { useDevelopStore: develop }, ...members } as unknown as HostApi;
}

afterEach(() => {
  localStorage.clear();
  document.body.innerHTML = "";
});

describe("createDevHost", () => {
  it("turns an extension off and on through the turned-off list, telling this window as another window would", async () => {
    const host = createDevHost(apiWith({}));
    const heard: (string | null)[] = [];
    const listen = (e: StorageEvent) => heard.push(e.newValue);
    window.addEventListener("storage", listen);
    localStorage.setItem("sl_ext_disabled", JSON.stringify(["other"]));
    await host.setEnabled("tone", false);
    expect(JSON.parse(localStorage.getItem("sl_ext_disabled") ?? "")).toEqual(["other", "tone"]);
    await host.setEnabled("tone", true);
    expect(JSON.parse(localStorage.getItem("sl_ext_disabled") ?? "")).toEqual(["other"]);
    window.removeEventListener("storage", listen);
    expect(heard).toEqual(['["other","tone"]', '["other"]']);
  });

  it("reads what an extension owns from the commands, shortcuts and params it registered", () => {
    const host = createDevHost(
      apiWith({
        commands: { list: () => [command("curve", "tone"), command("gmic", "gmic")] } as HostApi["commands"],
        keybindings: { list: () => [key("tone.reset", "tone"), key("x", "other")] } as HostApi["keybindings"],
        params: { list: () => [param("tone.a", "tone", "tone"), param("tone.b", "tone", "tone"), param("lc.d", "lc", "lc")] } as HostApi["params"],
      }),
    );
    expect(host.owned("tone")).toEqual({ commands: ["curve"], shortcuts: ["tone.reset"], params: ["tone.a", "tone.b"], stages: ["tone"] });
  });

  it("notes when the open photo's edit last changed, not when anything else in Develop did", () => {
    const develop = developStore();
    const host = createDevHost(apiWith({}, develop));
    expect(host.editedAt()).toBe(0);
    develop.setState({ histogram: 1 });
    expect(host.editedAt()).toBe(0);
    develop.setState({ params: { exposure: 1 } });
    const edited = host.editedAt();
    expect(edited).toBeGreaterThan(0);
    host.stop();
    develop.setState({ paramBag: { a: 1 } });
    expect(host.editedAt()).toBe(edited);
  });

  it("names the photos as the Library does", () => {
    const photos = [{ id: "p1", filename: "IMG_1.CR3" }] as CatalogPhoto[];
    const host = createDevHost(
      apiWith({
        stores: { useDevelopStore: developStore(), useCatalogStore: { getState: () => ({ photos }) } } as unknown as HostApi["stores"],
        catalog: { photoDisplayName: (p: { filename: string }) => `shown ${p.filename}` } as unknown as HostApi["catalog"],
      }),
    );
    expect(host.photos()).toEqual([{ id: "p1", name: "shown IMG_1.CR3" }]);
  });

  it("finds a docked panel and an element by selector, and refuses one not on the page", () => {
    document.body.innerHTML = '<div data-dock-panel="core.basic"></div><p class="x"></p>';
    const panel = document.querySelector<HTMLElement>("[data-dock-panel]")!;
    panel.getBoundingClientRect = () => DOMRect.fromRect({ x: 5, y: 6, width: 70, height: 80 });
    const host = createDevHost(apiWith({}));
    expect(host.rect({ kind: "panel", id: "core.basic" })).toEqual({ x: 5, y: 6, width: 70, height: 80 });
    expect(() => host.rect({ kind: "panel", id: "core.hsl" })).toThrow("core.hsl isn't docked");
    expect(() => host.rect({ kind: "el", selector: "p.x" })).toThrow("p.x has no size");
  });

  it("scrolls a panel into view before measuring it, and keeps the box inside the window", () => {
    document.body.innerHTML = '<div data-dock-panel="core.tone-curve"></div>';
    const panel = document.querySelector<HTMLElement>("[data-dock-panel]")!;
    let top = window.innerHeight + 100;
    panel.scrollIntoView = () => {
      top = 600;
    };
    panel.getBoundingClientRect = () => DOMRect.fromRect({ x: 700, y: top, width: 269, height: 400 });
    const box = createDevHost(apiWith({})).rect({ kind: "panel", id: "core.tone-curve" });
    expect(box).toEqual({ x: 700, y: 600, width: 269, height: window.innerHeight - 600 });
  });

  it("clips the Develop canvas to the area it shows in", () => {
    document.body.innerHTML = '<div data-canvas-area><canvas aria-hidden="true"></canvas><canvas></canvas></div>';
    const area = document.querySelector<HTMLElement>("[data-canvas-area]")!;
    const canvas = document.querySelector<HTMLElement>("canvas:not([aria-hidden])")!;
    area.getBoundingClientRect = () => DOMRect.fromRect({ x: 100, y: 50, width: 800, height: 600 });
    canvas.getBoundingClientRect = () => DOMRect.fromRect({ x: 0, y: 100, width: 2000, height: 300 });
    expect(createDevHost(apiWith({})).rect({ kind: "canvas" })).toEqual({ x: 100, y: 100, width: 800, height: 300 });
  });
});
