// Safelight — founded and principally authored by Anthony Reimche.
// Copyright (C) 2026 Anthony Reimche. Licensed under the GNU GPL v3 with an
// attribution-preservation term (GPL v3 §7b) — see LICENSE. This notice must
// be preserved in derived versions.

// The Dev module's footer: extension and stage counts, the last live frame's
// request-to-answer time, and how old the live data is.

import { React, api, english, type Translate } from "../rt";
import { tw } from "../styles";
import type { LiveSource } from "./relay";
import { useLive, useModel } from "./sources";

/** Live data younger than this reads as live rather than with its age. */
const FRESH_MS = 3000;

/** How old the live data is, in the language `t` gives (English without one). */
export function liveAge(source: LiveSource | null, now: number, t: Translate = english): string {
  if (!source) return t("Open Develop, or pop out Dev, to see what runs");
  const age = now - source.live.at;
  if (age < FRESH_MS) return t("live from {window}", { window: source.window });
  const s = Math.round(age / 1000);
  return s < 120 ? t("{seconds} s ago", { seconds: s }) : t("{minutes} min ago", { minutes: Math.round(s / 60) });
}

function useNow(everyMs: number): number {
  const [now, setNow] = React.useState(() => Date.now());
  React.useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), everyMs);
    return () => clearInterval(timer);
  }, [everyMs]);
  return now;
}

export function DevStatusBar() {
  const { stats } = useModel();
  const source = useLive();
  const now = Math.max(useNow(1000), source?.live.at ?? 0);
  const frameMs = source?.live.frameMs ?? null;
  const { extensions: e, stages: s } = stats;
  const t = api.i18n.useT();
  const stages = { running: s.running, notBuilt: s.notBuilt, problems: s.problems };
  return (
    <div className={tw("flex min-w-0 items-center gap-4 text-[11px] text-text-secondary")}>
      <span>{t("Extensions: {running} running · {failed} failed · {off} off", { running: e.running, failed: e.failed, off: e.off })}</span>
      <span>
        {s.problems === 1
          ? t("Stages: {running} running · {notBuilt} not built · 1 problem", stages)
          : t("Stages: {running} running · {notBuilt} not built · {problems} problems", stages)}
      </span>
      {frameMs !== null && <span>{t("Frame {ms} ms", { ms: Math.round(frameMs) })}</span>}
      <span className={tw("truncate")}>{liveAge(source, now, t)}</span>
    </div>
  );
}
