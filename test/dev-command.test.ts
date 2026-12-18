// The `dev` console command: compact text (or --json) a person or a test rig
// reads to check the app's health, an extension's lifetime and the render,
// without screenshots.

import { describe, expect, it } from "vitest";
import { devCommand } from "../src/commands/dev-command";
import type { CommandRunContext } from "../src/safelight";
import { extensionInfo, liveStatus } from "./support/fake-api";
import { entry, fakeHost, frameOf, type FakeHost } from "./support/fake-host";

interface Ran {
  text: string;
  notes: string[];
  warnings: string[];
  result: unknown;
}

/** Runs one `dev` line against `host` with a command made once per test. */
function console_(host: FakeHost) {
  const command = devCommand(host);
  return async (line: string): Promise<Ran> => {
    const printed: string[] = [];
    const notes: string[] = [];
    const warnings: string[] = [];
    let result: unknown;
    const ctx: CommandRunContext = {
      words: line.split(/\s+/).filter(Boolean),
      photos: [],
      caller: "app",
      from: "terminal",
      signal: new AbortController().signal,
      print: (t) => void printed.push(t),
      info: (t) => void notes.push(t),
      warn: (t) => void warnings.push(t),
      progress: () => ({ update: () => undefined, done: () => undefined }),
      canSaveBeside: async () => null,
      saveBeside: async () => "",
      result: (v) => {
        result = v;
      },
    };
    await command.run(ctx);
    return { text: printed.join("\n"), notes, warnings, result };
  };
}

describe("dev command", () => {
  it("registers as `dev` with a subcommand for each check", () => {
    const c = devCommand(fakeHost());
    expect(c.name).toBe("dev");
    expect(c.subcommands?.map((s) => s.name)).toEqual(
      expect.arrayContaining(["health", "mark", "log", "ext", "open", "module", "panel", "wait", "stats", "rect", "storage"]),
    );
  });

  it("says how to use it for an unknown subcommand", async () => {
    await expect(console_(fakeHost())("nope")).rejects.toThrow(/dev health/);
  });
});

describe("dev health", () => {
  it("reads ok with the version, GPU, last frame and memory when nothing is wrong", async () => {
    const host = fakeHost();
    host.live.set(liveStatus({ frameMs: 23 }));
    const { text } = await console_(host)("health");
    expect(text.split("\n")[0]).toBe("ok · Safelight 3.2.11 · ANGLE (Acme GPU Direct3D11) · frame 23 ms · heap 200/4096 MB");
    expect(text).toContain("0 errors, 0 warnings");
  });

  it("counts errors and warnings since the mark and quotes the newest", async () => {
    const host = fakeHost();
    const dev = console_(host);
    host.entries.push(entry("error", "old trouble", { time: host.now() - 10 }));
    await dev("mark");
    host.entries.push(entry("warn", "slow program", { time: host.now() + 1 }), entry("exception", "boom", { time: host.now() + 2 }));
    const { text, result } = await dev("health --json");
    expect(result).toMatchObject({ ok: false, errors: 1, warnings: 1 });
    expect(text).toContain('"errors":1');
    const plain = (await dev("health")).text;
    expect(plain.split("\n")[0].startsWith("PROBLEMS")).toBe(true);
    expect(plain).toContain("boom");
    expect(plain).not.toContain("old trouble");
  });

  it("names failed stages, a render error and extensions that failed to start", async () => {
    const host = fakeHost();
    host.failures = { "tone.curve": { log: "ERROR: 0:12 syntax", crashed: false } };
    host.live.set(liveStatus({ lastError: { at: 1, message: "context lost" } }));
    host.extensions.set([
      extensionInfo("good"),
      extensionInfo("bad", { running: false, failure: { reason: "threw", message: "x is undefined" } }),
      extensionInfo("devx", { source: "dev", devError: "no activate export" }),
    ]);
    const { text, result } = await console_(host)("health");
    expect(text).toContain("stage tone.curve failed: ERROR: 0:12 syntax");
    expect(text).toContain("render error: context lost");
    expect(text).toContain("bad: x is undefined");
    expect(text).toContain("devx: no activate export");
    expect(result).toMatchObject({ ok: false, failedStages: ["tone.curve"], failedExtensions: ["bad", "devx"] });
  });
});

describe("dev log", () => {
  it("lists entries at the level asked, newest last, at most --limit", async () => {
    const host = fakeHost();
    host.entries.push(
      entry("log", "hello", { time: 1_000_000 }),
      entry("warn", "careful", { time: 1_000_100 }),
      entry("error", "broke", { time: 1_000_200 }),
      entry("error", "broke again", { time: 1_000_300 }),
    );
    const dev = console_(host);
    expect((await dev("log --level error --limit 1")).text).toMatch(/E broke again$/);
    expect((await dev("log --level warn")).text.split("\n")).toHaveLength(3);
    expect((await dev("log")).text.split("\n")).toHaveLength(4);
  });

  it("keeps to the mark and the --grep text", async () => {
    const host = fakeHost();
    const dev = console_(host);
    host.entries.push(entry("log", "before", { time: host.now() - 1 }));
    await dev("mark");
    host.entries.push(entry("log", "after one", { time: host.now() + 1 }), entry("log", "after two", { time: host.now() + 2 }));
    expect((await dev("log --since-mark")).text.split("\n")).toHaveLength(2);
    expect((await dev("log --grep two")).text).toMatch(/after two$/);
  });

  it("says when nothing matches", async () => {
    expect((await console_(fakeHost())("log")).notes).toEqual(["Nothing logged."]);
  });

  it("keeps a long line short", async () => {
    const host = fakeHost();
    host.entries.push(entry("log", "x".repeat(1000)));
    expect((await console_(host)("log")).text.length).toBeLessThan(320);
  });
});

describe("dev ext", () => {
  it("lists every extension on one line each", async () => {
    const host = fakeHost();
    host.extensions.set([
      extensionInfo("a", { version: "1.2.0" }),
      extensionInfo("b", { enabled: false, running: false }),
      extensionInfo("c", { running: false, failure: { reason: "threw", message: "nope" } }),
    ]);
    const { text } = await console_(host)("ext list");
    expect(text.split("\n")).toEqual(["a 1.2.0 on", "b 1.0.0 off", "c 1.0.0 FAILED: nope"]);
  });

  it("gives one extension's state with what it owns", async () => {
    const host = fakeHost();
    host.extensions.set([extensionInfo("tone", { version: "1.4.0" })]);
    host.owners.set("tone", { commands: ["curve"], shortcuts: ["tone.reset"], params: ["tone.a", "tone.b"], stages: ["tone.curve"] });
    host.live.set(liveStatus({ programStages: ["tone.curve"] }));
    const { text, result } = await console_(host)("ext state tone");
    expect(text).toBe("tone 1.4.0 installed · on · running\nowns: 1 command, 1 shortcut, 2 params, 1 stage (1 in the live program)");
    expect(result).toMatchObject({ id: "tone", running: true, owned: { params: ["tone.a", "tone.b"] }, inProgram: ["tone.curve"] });
  });

  it("refuses an id it doesn't know", async () => {
    await expect(console_(fakeHost())("ext state ghost")).rejects.toThrow('No extension "ghost"');
  });

  it("turns one off, waits for it to stop and reports what it left behind", async () => {
    const host = fakeHost();
    host.extensions.set([extensionInfo("tone")]);
    host.owners.set("tone", { commands: [], shortcuts: ["tone.reset"], params: [], stages: [] });
    host.setEnabled = async (id, on) => {
      host.actions.push(`${on ? "enable" : "disable"}:${id}`);
      host.onSleep = () => host.extensions.set([extensionInfo("tone", { enabled: on, running: on })]);
    };
    const { text, result } = await console_(host)("ext disable tone");
    expect(host.actions).toEqual(["disable:tone"]);
    expect(text).toMatch(/^tone off in \d+ ms · left behind: 1 shortcut \(tone\.reset\)$/);
    expect(result).toMatchObject({ id: "tone", running: false, leftovers: { shortcuts: ["tone.reset"] } });
  });

  it("names the docked panels that went away with it and came back with it", async () => {
    const host = fakeHost();
    host.extensions.set([extensionInfo("tone")]);
    host.counts = { styles: 10, nodes: 500, panels: ["core.basic", "core.tone-curve"] };
    host.setEnabled = async (_id, on) => {
      host.extensions.set([extensionInfo("tone", { enabled: on, running: on })]);
      host.counts = { ...host.counts, panels: on ? ["core.basic", "core.tone-curve"] : ["core.basic"] };
    };
    const dev = console_(host);
    expect((await dev("ext disable tone")).text).toContain("panels gone: core.tone-curve");
    expect((await dev("ext enable tone")).text).toContain("panels back: core.tone-curve");
    const cycled = await dev("ext cycle tone");
    expect(cycled.text).toContain("panels while off: core.tone-curve gone, all back");
    expect(cycled.result).toMatchObject({ panelsGone: ["core.tone-curve"], panelsMissing: [] });
  });

  it("turns one on and fails when it doesn't start in time", async () => {
    const host = fakeHost();
    host.extensions.set([extensionInfo("tone", { enabled: false, running: false })]);
    await expect(console_(host)("ext enable tone --timeout 200")).rejects.toThrow("tone didn't start within 200 ms");
  });

  it("reloads a dev-folder extension from disk and cycles an installed one off and on", async () => {
    const host = fakeHost();
    host.extensions.set([extensionInfo("d", { source: "dev" }), extensionInfo("i")]);
    host.setEnabled = async (id, on) => {
      host.actions.push(`${on ? "enable" : "disable"}:${id}`);
      host.extensions.set([extensionInfo("d", { source: "dev" }), extensionInfo("i", { enabled: on, running: on })]);
    };
    const dev = console_(host);
    await dev("ext reload d");
    await dev("ext reload i");
    expect(host.actions).toEqual(["reload:d", "disable:i", "enable:i"]);
  });

  it("cycles one off and on --times over, comparing what it owns and the page", async () => {
    const host = fakeHost();
    const owns = { commands: ["curve"], shortcuts: [], params: ["tone.a"], stages: [] };
    host.extensions.set([extensionInfo("tone")]);
    host.owners.set("tone", owns);
    host.setEnabled = async (id, on) => {
      host.actions.push(`${on ? "enable" : "disable"}:${id}`);
      host.extensions.set([extensionInfo("tone", { enabled: on, running: on })]);
      if (on) host.owners.set("tone", owns);
      else host.owners.delete("tone");
      host.counts = { ...host.counts, styles: host.counts.styles + (on ? 1 : 0) };
    };
    const { text, result } = await console_(host)("ext cycle tone --times 2");
    expect(host.actions).toEqual(["disable:tone", "enable:tone", "disable:tone", "enable:tone"]);
    expect(text).toContain("tone cycled 2×");
    expect(text).toContain("left behind while off: nothing");
    expect(text).toContain("back on: 1 command, 0 shortcuts, 1 param, 0 stages (as before)");
    expect(text).toContain("page: styles +2, nodes +0");
    expect(result).toMatchObject({ times: 2, leftovers: null, restored: true, page: { styles: 2, nodes: 0 } });
  });
});

describe("dev photos and open", () => {
  it("numbers the photos from 1 and opens one by number or name, waiting for its first frame", async () => {
    const host = fakeHost();
    host.photoList = [
      { id: "p1", name: "IMG_0001.CR3" },
      { id: "p2", name: "DSC_0042.NEF" },
    ];
    const dev = console_(host);
    expect((await dev("photos")).text).toBe("1 IMG_0001.CR3\n2 DSC_0042.NEF");
    host.onSleep = (now) => host.live.set(liveStatus({ photoId: "p2", at: now }));
    const { text } = await dev("open dsc_0042");
    expect(host.actions).toEqual(["open:p2", "goTo:develop"]);
    expect(text).toMatch(/^Opened DSC_0042\.NEF \(2\) in Develop · first frame \d+ ms$/);
    await dev("open 1 --timeout 100");
    expect(host.actions.slice(2)).toEqual(["open:p1", "goTo:develop"]);
  });

  it("refuses a photo it can't find", async () => {
    await expect(console_(fakeHost())("open 3")).rejects.toThrow("No photo 3");
  });
});

describe("dev module and panel", () => {
  it("says the module and goes to another", async () => {
    const host = fakeHost();
    const dev = console_(host);
    expect((await dev("module")).text).toBe("library");
    await dev("module develop");
    expect(host.actions).toEqual(["goTo:develop"]);
  });

  it("shows or hides a panel only when it isn't already so", async () => {
    const host = fakeHost();
    const dev = console_(host);
    expect((await dev("panel core.histogram")).text).toBe("core.histogram closed");
    await dev("panel core.histogram show");
    await dev("panel core.histogram show");
    expect((await dev("panel core.histogram")).text).toBe("core.histogram open");
    await dev("panel core.histogram hide");
    expect(host.actions).toEqual(["toggle:core.histogram", "toggle:core.histogram"]);
  });
});

describe("dev wait", () => {
  it("waits for a frame drawn after the last edit and says how long it took", async () => {
    const host = fakeHost();
    host.live.set(liveStatus({ at: host.now() - 5 }));
    host.lastEdit = host.now();
    host.onSleep = (now) => {
      if (now - 1_000_000 >= 200) host.live.set(liveStatus({ at: now, frameMs: 31 }));
    };
    const { text } = await console_(host)("wait render");
    expect(text).toMatch(/^frame after 2\d\d ms \(render 31 ms\)$/);
  });

  it("answers at once when the view already shows the last edit", async () => {
    const host = fakeHost();
    host.lastEdit = host.now() - 100;
    host.live.set(liveStatus({ at: host.now() - 40, frameMs: 12 }));
    expect((await console_(host)("wait render")).text).toBe("up to date: last frame 40 ms ago (render 12 ms)");
  });

  it("fails when no frame comes in time", async () => {
    const host = fakeHost();
    host.lastEdit = host.now();
    await expect(console_(host)("wait render --timeout 300")).rejects.toThrow("No frame of the last edit within 300 ms");
  });

  it("waits until no frame and no log line has come for --quiet ms", async () => {
    const host = fakeHost();
    host.onSleep = (now) => {
      if (now - 1_000_000 < 400) host.live.set(liveStatus({ at: now }));
    };
    const { text } = await console_(host)("wait idle --quiet 300");
    expect(text).toBe("idle after 650 ms");
  });
});

describe("dev stats", () => {
  it("gives the canvas's means, spread and a 16×16 luma grid as numbers", async () => {
    const host = fakeHost();
    host.frame = frameOf(32, 32, (x) => (x < 16 ? [0, 0, 0] : [1, 1, 1]));
    const { text, result } = await console_(host)("stats");
    expect(host.captures).toEqual([{ point: "output", edge: 256 }]);
    const lines = text.split("\n");
    expect(lines[0]).toBe("32×32 output · luma mean 0.500 sd 0.500 min 0.000 max 1.000 · rgb 0.500 0.500 0.500");
    expect(lines.slice(1)).toHaveLength(16);
    expect(lines[1]).toBe("00 00 00 00 00 00 00 00 99 99 99 99 99 99 99 99");
    expect(result).toMatchObject({ width: 32, height: 32, luma: { mean: 0.5 } });
  });

  it("says how far the render moved since the last stats", async () => {
    const host = fakeHost();
    const dev = console_(host);
    host.frame = frameOf(16, 16, () => [0.2, 0.2, 0.2]);
    await dev("stats");
    host.frame = frameOf(16, 16, (x) => (x === 0 ? [0.5, 0.5, 0.5] : [0.2, 0.2, 0.2]));
    const { text, result } = await dev("stats --point pre-output --edge 64");
    expect(host.captures[1]).toEqual({ point: "pre-output", edge: 64 });
    expect(text).toContain("vs last: mean +0.019, 16 cells moved, most 30");
    expect(result).toMatchObject({ change: { cells: 16, most: 30 } });
  });

  it("fails without a live view to read", async () => {
    await expect(console_(fakeHost())("stats")).rejects.toThrow("No Develop view to read");
  });
});

describe("dev rect", () => {
  it("gives a named region's box in CSS pixels with the device pixel ratio", async () => {
    const host = fakeHost();
    host.rects.set("panel:core.basic", { x: 10, y: 20, width: 300, height: 400 });
    const { text, result } = await console_(host)("rect panel:core.basic");
    expect(text).toBe("10,20 300×400 dpr 1.5");
    expect(result).toEqual({ x: 10, y: 20, width: 300, height: 400, dpr: 1.5 });
  });

  it("takes an explicit rectangle as it is", async () => {
    expect((await console_(fakeHost())("rect rect:1,2,3,4")).result).toEqual({ x: 1, y: 2, width: 3, height: 4, dpr: 1.5 });
  });
});

describe("dev storage", () => {
  it("lists, reads, writes and removes localStorage keys", async () => {
    const host = fakeHost();
    const dev = console_(host);
    await dev("storage set sl_test 42");
    host.store.set("other", "x".repeat(50));
    expect((await dev("storage list sl_")).text).toBe("sl_test (2)");
    expect((await dev("storage get sl_test")).text).toBe("42");
    await dev("storage remove sl_test");
    expect(host.store.has("sl_test")).toBe(false);
  });
});

describe("dev keys, stages, folder and page", () => {
  it("lists combos an extension shares with another action, leaving core's own per-module pairs out", async () => {
    const host = fakeHost();
    host.keys = [
      { id: "a.go", label: "Go", category: "General", combo: "Ctrl+'", kind: "press", extensionId: "a" },
      { id: "b.copy", label: "Copy", category: "General", combo: "Ctrl+'", kind: "press", extensionId: "b" },
      { id: "c.x", label: "X", category: "General", combo: "", kind: "press", extensionId: "c" },
      { id: "c.y", label: "Y", category: "General", combo: "", kind: "press", extensionId: "c" },
      { id: "develop.undo", label: "Undo", category: "Develop", combo: "Ctrl+Z", kind: "press" },
      { id: "library.undo", label: "Undo", category: "Library", combo: "Ctrl+Z", kind: "press" },
    ];
    const dev = console_(host);
    expect((await dev("keys clashes")).text).toBe("Ctrl+': a.go (a), b.copy (b)");
    expect((await dev("keys c")).text).toBe("c.x (unbound) X\nc.y (unbound) Y");
  });

  it("lists the live program's stages with the dormant, overflowed and failed ones", async () => {
    const host = fakeHost();
    host.live.set(liveStatus({ programStages: ["a", "b", "c"], dormant: ["b"], overflowed: ["c"] }));
    host.failures = { d: { log: "bad", crashed: true } };
    expect((await console_(host)("stages")).text).toBe("3 stages: a, b, c\ndormant: b\noverflowed: c\nfailed: d (crashed)");
  });

  it("shows and sets the dev folder", async () => {
    const host = fakeHost();
    const dev = console_(host);
    expect((await dev("folder")).text).toBe("No dev folder.");
    await dev("folder D:/ext");
    await dev("folder off");
    expect(host.actions).toEqual(["folder:D:/ext", "folder:null"]);
  });

  it("counts the page's stylesheets, elements and docked panels", async () => {
    const host = fakeHost();
    host.counts = { styles: 12, nodes: 3400, panels: ["core.basic", "core.histogram"] };
    expect((await console_(host)("page")).text).toBe("12 stylesheets · 3400 elements · panels: core.basic, core.histogram");
  });
});
