// Safelight — founded and principally authored by Anthony Reimche.
// Copyright (C) 2026 Anthony Reimche. Licensed under the GNU GPL v3 with an
// attribution-preservation term (GPL v3 §7b) — see LICENSE. This notice must
// be preserved in derived versions.

// What a stage and an extension are doing, from the live render status, the
// standing stage failures and the extensions list. A stage's status is the
// first rule that holds, in the order of STAGE_STATUSES. Mask copies (`id@n`)
// count as their stage.

import type {
  DevExtensionInfo,
  LiveRenderStatus,
  ProcessingStageContribution,
  StageFailureInfo,
  UniformValue,
} from "../safelight";
import { english, type Translate } from "../rt";
import type { StageValues } from "./relay";

/** How a status is drawn: failures red, problems amber, idle dim, running in
 *  the owner's colour, and unknown plain. */
export type Tone = "running" | "dim" | "neutral" | "problem" | "failure";

export const STAGE_STATUSES = [
  "crashed",
  "quarantined",
  "left-out",
  "overflowed",
  "not-built",
  "running",
  "registered",
] as const;

export type StageStatus = (typeof STAGE_STATUSES)[number];

export const STAGE_STATUS_LABEL: Readonly<Record<StageStatus, string>> = {
  crashed: "Crashed",
  quarantined: "Quarantined",
  "left-out": "Left out",
  overflowed: "Overflowed",
  "not-built": "Not built",
  running: "Running",
  registered: "Registered",
};

const STAGE_TONE: Readonly<Record<StageStatus, Tone>> = {
  crashed: "failure",
  quarantined: "failure",
  "left-out": "problem",
  overflowed: "problem",
  "not-built": "dim",
  running: "running",
  registered: "neutral",
};

export interface StageState {
  status: StageStatus;
  tone: Tone;
  label: string;
  reason: string;
  /** Mask copies running in the live program. */
  copies: number;
  /** Mask copies the live renderer has built without. */
  dormantCopies: number;
  failure: StageFailureInfo | null;
}

/** The live data, keyed by stage id for lookups in constant time. */
export interface LiveIndex {
  live: LiveRenderStatus | null;
  /** Each stage's first position in the program. */
  program: ReadonlyMap<string, number>;
  copies: ReadonlyMap<string, number>;
  /** Stage ids the live renderer has built without, copies (`id@n`) apart:
   *  a dormant copy says nothing about its stage. */
  dormant: ReadonlySet<string>;
  dormantCopies: ReadonlyMap<string, number>;
  overflowed: ReadonlySet<string>;
  failures: ReadonlyMap<string, StageFailureInfo>;
  /** isv names some registered stage that hasn't failed produces: the stages
   *  the renderer builds from, dormant ones included. */
  produced: ReadonlySet<string>;
}

const COPY = /@\d+$/;

/** The stage a mask copy id (`id@n`) belongs to. */
export function baseStageId(id: string): string {
  return id.replace(COPY, "");
}

export function indexLive(
  live: LiveRenderStatus | null,
  failures: Readonly<Record<string, StageFailureInfo>>,
  stages: Iterable<Pick<ProcessingStageContribution, "id" | "produces">>,
): LiveIndex {
  const program = new Map<string, number>();
  const copies = new Map<string, number>();
  live?.programStages.forEach((id, i) => {
    const base = baseStageId(id);
    if (!program.has(base)) program.set(base, i);
    if (base !== id) copies.set(base, (copies.get(base) ?? 0) + 1);
  });
  const failed = new Map<string, StageFailureInfo>();
  for (const [id, info] of Object.entries(failures)) {
    const base = baseStageId(id);
    if (!failed.get(base)?.crashed) failed.set(base, info);
  }
  const produced = new Set<string>();
  for (const stage of stages) {
    if (failed.has(stage.id)) continue;
    for (const v of stage.produces ?? []) produced.add(v.name);
  }
  const dormantCopies = new Map<string, number>();
  for (const id of live?.dormant ?? []) {
    const base = baseStageId(id);
    if (base !== id) dormantCopies.set(base, (dormantCopies.get(base) ?? 0) + 1);
  }
  return {
    live,
    program,
    copies,
    dormant: new Set(live?.dormant),
    dormantCopies,
    overflowed: new Set(live?.overflowed.map(baseStageId)),
    failures: failed,
    produced,
  };
}

function firstLine(text: string): string {
  return text.split("\n").find((line) => line.trim() !== "") ?? text;
}

function state(
  status: StageStatus,
  reason: string,
  copies = 0,
  dormantCopies = 0,
  failure: StageFailureInfo | null = null,
): StageState {
  return { status, tone: STAGE_TONE[status], label: STAGE_STATUS_LABEL[status], reason, copies, dormantCopies, failure };
}

/** How many mask copies a reason counts, for the wording that fits. */
type Count = "none" | "one" | "many";

const countOf = (n: number): Count => (n === 0 ? "none" : n === 1 ? "one" : "many");

/** Why a stage has its status, keyed for translation. A running stage's
 *  reason is worded by how many mask copies run and how many aren't built,
 *  each pairing a whole message. */
export const STAGE_REASON = {
  crashed: "Lost the GPU: {log}",
  quarantined: "Taken out after a failure: {log}",
  noLiveView: "No live view: open Develop, or pop out Dev, to see what runs.",
  leftOut: "Left out: no stage the renderer can build produces {values}.",
  overflowed: "Didn't fit in the last frame's limits.",
  notBuilt: "Not built this session: no frame has needed it since the renderer started.",
  notInProgram: "Not in the live program.",
  running: {
    none: {
      none: "In the live program.",
      one: "In the live program, 1 mask copy not built.",
      many: "In the live program, {idle} mask copies not built.",
    },
    one: {
      none: "In the live program, with 1 mask copy.",
      one: "In the live program, with 1 mask copy; 1 mask copy not built.",
      many: "In the live program, with 1 mask copy; {idle} mask copies not built.",
    },
    many: {
      none: "In the live program, with {copies} mask copies.",
      one: "In the live program, with {copies} mask copies; 1 mask copy not built.",
      many: "In the live program, with {copies} mask copies; {idle} mask copies not built.",
    },
  },
} as const satisfies Record<string, string | Readonly<Record<Count, Readonly<Record<Count, string>>>>>;

/** A stage's status, its reason in the language `t` gives (English without one). */
export function stageStatus(
  stage: Pick<ProcessingStageContribution, "id" | "consumes">,
  index: LiveIndex,
  t: Translate = english,
): StageState {
  const failure = index.failures.get(stage.id);
  if (failure?.crashed) return state("crashed", t(STAGE_REASON.crashed, { log: firstLine(failure.log) }), 0, 0, failure);
  if (failure) return state("quarantined", t(STAGE_REASON.quarantined, { log: firstLine(failure.log) }), 0, 0, failure);
  if (!index.live) return state("registered", t(STAGE_REASON.noLiveView));

  const running = index.program.has(stage.id);
  const orphans = (stage.consumes ?? []).filter((name) => !index.produced.has(name));
  if (!running && orphans.length > 0) {
    return state("left-out", t(STAGE_REASON.leftOut, { values: orphans.map((n) => `isv_${n}`).join(", ") }));
  }
  if (index.overflowed.has(stage.id)) return state("overflowed", t(STAGE_REASON.overflowed));
  if (index.dormant.has(stage.id)) return state("not-built", t(STAGE_REASON.notBuilt));
  if (running) {
    const copies = index.copies.get(stage.id) ?? 0;
    const idle = index.dormantCopies.get(stage.id) ?? 0;
    return state("running", t(STAGE_REASON.running[countOf(copies)][countOf(idle)], { copies, idle }), copies, idle);
  }
  return state("registered", t(STAGE_REASON.notInProgram));
}

function isNumberView(v: unknown): v is ArrayLike<number> {
  return ArrayBuffer.isView(v) && !(v instanceof DataView) && !(v instanceof BigInt64Array) && !(v instanceof BigUint64Array);
}

/** A vector's elements, from an array or from a typed array (structured clone
 *  keeps a Float32Array typed); null for anything else. */
export function elementsOf(v: unknown): readonly unknown[] | null {
  if (Array.isArray(v)) return v;
  return isNumberView(v) ? Array.from(v) : null;
}

function sameValue(a: UniformValue, b: unknown): boolean {
  if (!Array.isArray(a)) return a === b;
  const list = elementsOf(b);
  return list !== null && a.length === list.length && a.every((x, i) => x === list[i]);
}

/** A running stage is at rest while every uniform its `dormantWhen` lists is
 *  drawn at the value given there. */
export function atRest(
  stage: Pick<ProcessingStageContribution, "id" | "dormantWhen">,
  values: StageValues | null,
): boolean {
  const rule = stage.dormantWhen;
  if (!rule || !values) return false;
  const keys = Object.keys(rule);
  if (keys.length === 0) return false;
  return keys.every((key) => {
    const drawn = key in values ? values[key] : values[`${stage.id}.${key}`];
    return drawn !== undefined && sameValue(rule[key], drawn);
  });
}

export type ExtensionStatusKind = "running" | "off" | "failed" | "callback-failures" | "dev-error" | "installed";

export interface ExtensionState {
  kind: ExtensionStatusKind;
  tone: Tone;
  label: string;
  message: string | null;
}

/** An extension's status. Without the extensions list, an extension is known
 *  only by what it registered in this window, so it is running. */
export function extensionStatus(info: DevExtensionInfo | null): ExtensionState {
  if (!info) return { kind: "running", tone: "running", label: "Running", message: null };
  if (info.failure) return { kind: "failed", tone: "failure", label: "Failed to start", message: info.failure.message };
  if (info.devError) return { kind: "dev-error", tone: "failure", label: "Dev folder error", message: info.devError };
  if (!info.enabled) return { kind: "off", tone: "dim", label: "Turned off", message: null };
  if (info.callbackFailures > 0) {
    return { kind: "callback-failures", tone: "problem", label: "A callback failed", message: null };
  }
  if (info.running) return { kind: "running", tone: "running", label: "Running", message: null };
  return { kind: "installed", tone: "neutral", label: "Installed, not running", message: null };
}
