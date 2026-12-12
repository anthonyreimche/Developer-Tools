// Safelight — founded and principally authored by Anthony Reimche.
// Copyright (C) 2026 Anthony Reimche. Licensed under the GNU GPL v3 with an
// attribution-preservation term (GPL v3 §7b) — see LICENSE. This notice must
// be preserved in derived versions.

// Developer Tools panel: a tabbed in-app inspector, opened from the View menu
// or Ctrl+Alt+I. Tabs: Console, Issues, System, Storage, Variables, Pipeline,
// Native. In the popped-out window it fills the window under its own title bar.

import type { CSSProperties, KeyboardEvent, ReactNode } from "react";
import { detachDevtools, isDevtoolsWindow, reattachDevtools, rememberDockedSide } from "./detach";
import { formatArg } from "./format-arg";
import { clearLog, devLog, pushEntry, type LogEntry, type LogLevel } from "./log-capture";
import { PipelineTab } from "./PipelineTab";
import { React, api } from "./rt";
import type { ProcessMetric } from "./devtools-api";
import { cx, tw } from "./styles";
import { VariablesTab } from "./VariablesTab";

type Tab = "Console" | "Issues" | "System" | "Storage" | "Variables" | "Pipeline" | "Native";
export const TABS: Tab[] = ["Console", "Issues", "System", "Storage", "Variables", "Pipeline", "Native"];
const asTab = (v: string): Tab => TABS.find((t) => t === v) ?? "Console";

const LEVEL_STYLE: Record<LogLevel, string> = {
  log: tw("text-text-primary"),
  info: tw("text-label-blue"),
  debug: tw("text-text-muted"),
  warn: tw("text-label-yellow"),
  error: tw("text-label-red"),
  exception: tw("text-label-red"),
  input: tw("text-accent"),
  result: tw("text-label-green"),
};
const LEVEL_GLYPH: Record<LogLevel, string> = {
  log: "",
  info: "ⓘ",
  debug: "",
  warn: "▲",
  error: "✕",
  exception: "✕",
  input: "›",
  result: "‹",
};

const isIssue = (e: LogEntry): boolean => e.level === "warn" || e.level === "error" || e.level === "exception";

/** The registered panel: the docked inspector, or the whole popped-out window. */
export function DevTools() {
  return isDevtoolsWindow() ? <DevToolsWindow /> : <DockedDevTools />;
}

function DockedDevTools() {
  const { side } = api.dock.usePanelPlacement();
  React.useEffect(() => rememberDockedSide(side), [side]);
  return <DevToolsPanel />;
}

export function DevToolsPanel({ fill = false }: { fill?: boolean } = {}) {
  const [tab, setTab] = React.useState<Tab>("Console");
  const entries = devLog()((s) => s.entries);
  const issueCount = React.useMemo(() => entries.filter(isIssue).length, [entries]);
  // In the desktop app the window policy refuses a page's window.open, and the
  // pop-out is core's top-bar button; only a browser can open it from here.
  const canDetach = !isDevtoolsWindow() && !api.devtools?.native && !api.devtools?.electron;
  const t = api.i18n.useT();

  return (
    <div className={cx(tw("flex flex-col text-[11px]"), fill ? tw("h-full") : tw("h-[420px]"))}>
      <div className={tw("shrink-0 bg-surface-2")}>
        <api.ui.Tabs
          ariaLabel={t("Developer Tools")}
          value={tab}
          onChange={(v) => setTab(asTab(v))}
          tabs={TABS.map((name) => ({
            value: name,
            label:
              name === "Issues" && issueCount > 0 ? (
                <>
                  {t(name)}
                  <span className={tw("ml-1")}>
                    <api.ui.Badge color={api.ui.tokens.labelRed}>{issueCount > 999 ? "999+" : issueCount}</api.ui.Badge>
                  </span>
                </>
              ) : (
                t(name)
              ),
          }))}
          right={
            canDetach ? (
              <api.ui.Button size="sm" variant="ghost" title={t("Open in a separate window")} onClick={detachDevtools}>
                ⧉
              </api.ui.Button>
            ) : undefined
          }
        />
      </div>

      <div className={tw("min-h-0 flex-1")}>
        {tab === "Console" && <ConsoleTab entries={entries} />}
        {tab === "Issues" && <ConsoleTab entries={entries} issuesOnly />}
        {tab === "System" && <SystemTab />}
        {tab === "Storage" && <StorageTab />}
        {tab === "Variables" && <VariablesTab />}
        {tab === "Pipeline" && <PipelineTab />}
        {tab === "Native" && <NativeTab />}
      </div>
    </div>
  );
}

// csstype predates the -webkit-app-region property.
type AppRegionStyle = CSSProperties & { WebkitAppRegion?: "drag" | "no-drag" };

/** The title bar drags the window and leaves room for the OS-drawn controls:
 *  traffic lights on the left (macOS), the min/max/close overlay on the right. */
function dragBarStyle(platform: string | undefined): AppRegionStyle {
  return {
    WebkitAppRegion: "drag",
    ...(platform === "darwin" ? { paddingLeft: 78 } : { paddingRight: 138 }),
  };
}
const noDragStyle: AppRegionStyle = { WebkitAppRegion: "no-drag" };

/** Full-window host in the popped-out Developer Tools window. */
export function DevToolsWindow() {
  api.titleBar.useOverlay("--color-surface-2");
  const t = api.i18n.useT();
  React.useEffect(() => {
    document.title = t("Safelight — Developer Tools");
  }, [t]);
  return (
    <div className={tw("flex h-screen flex-col bg-surface-1 text-text-primary")}>
      <div
        className={tw("flex h-[38px] shrink-0 items-center justify-between border-b border-border bg-surface-2 px-3")}
        style={dragBarStyle(api.devtools?.native?.platform)}
      >
        <span className={tw("text-[11px] uppercase tracking-widest text-text-secondary")}>{t("Developer Tools")}</span>
        <api.ui.Button
          size="sm"
          variant="ghost"
          style={noDragStyle}
          title={t("Close and re-dock in the main window")}
          onClick={reattachDevtools}
        >
          ⧉ {t("Re-dock")}
        </api.ui.Button>
      </div>
      <div className={tw("min-h-0 flex-1")}>
        <DevToolsPanel fill />
      </div>
    </div>
  );
}

// ─── Console / Issues ───────────────────────────────────────────────────────

const ALL_LEVELS: LogLevel[] = ["log", "info", "warn", "error", "debug"];

/** The Console tab, or with `issuesOnly` the Issues tab, over `entries`. */
export function ConsoleTab({ entries, issuesOnly = false }: { entries: LogEntry[]; issuesOnly?: boolean }) {
  const [filter, setFilter] = React.useState("");
  const [levels, setLevels] = React.useState<Set<LogLevel>>(new Set(ALL_LEVELS));
  const [autoscroll, setAutoscroll] = React.useState(true);
  const [expanded, setExpanded] = React.useState<string | null>(null);
  const scrollRef = React.useRef<HTMLDivElement>(null);
  const t = api.i18n.useT();

  const shown = React.useMemo(() => {
    const q = filter.trim().toLowerCase();
    return entries.filter((e) => {
      if (issuesOnly) {
        if (!isIssue(e)) return false;
      } else if (!levels.has(e.level) && e.level !== "exception" && e.level !== "input" && e.level !== "result") {
        return false;
      }
      if (q && !e.parts.join(" ").toLowerCase().includes(q)) return false;
      return true;
    });
  }, [entries, filter, levels, issuesOnly]);

  // Key on the newest entry's identity, not the count: once the buffer hits
  // its cap the length holds steady while ids keep rolling over.
  const newest = shown[shown.length - 1]?.id;
  React.useEffect(() => {
    if (autoscroll && scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [shown.length, newest, autoscroll]);

  const toggleLevel = (l: LogLevel) =>
    setLevels((prev) => {
      const next = new Set(prev);
      if (next.has(l)) next.delete(l);
      else next.add(l);
      return next;
    });

  return (
    <div className={tw("flex h-full flex-col")}>
      <div className={tw("flex shrink-0 flex-wrap items-center gap-1.5 border-b border-border-subtle px-2 py-1.5")}>
        <api.ui.TextInput value={filter} onChange={setFilter} placeholder={t("Filter…")} className={tw("min-w-0 grow basis-40")} />
        {!issuesOnly &&
          ALL_LEVELS.map((l) => (
            <api.ui.Button
              key={l}
              size="sm"
              variant="ghost"
              active={levels.has(l)}
              aria-pressed={levels.has(l)}
              title={t("Toggle {level}", { level: l })}
              onClick={() => toggleLevel(l)}
            >
              {l}
            </api.ui.Button>
          ))}
        <api.ui.Button
          size="sm"
          variant="ghost"
          active={autoscroll}
          aria-pressed={autoscroll}
          title={t("Autoscroll to newest")}
          onClick={() => setAutoscroll((v) => !v)}
        >
          ↓
        </api.ui.Button>
        <api.ui.Button size="sm" variant="ghost" title={t("Clear log")} onClick={clearLog}>
          {t("Clear")}
        </api.ui.Button>
      </div>

      <div ref={scrollRef} className={tw("min-h-0 flex-1 overflow-y-auto font-code")}>
        {shown.length === 0 ? (
          <div className={tw("px-3 py-4 text-center text-text-muted")}>
            {issuesOnly ? t("No warnings or errors.") : t("No console output yet.")}
          </div>
        ) : (
          shown.map((e) => {
            const hasStack = !!e.stack;
            const isOpen = expanded === e.id;
            return (
              <div
                key={e.id}
                onClick={() => hasStack && setExpanded(isOpen ? null : e.id)}
                className={cx(
                  tw("flex gap-1.5 border-b border-border-subtle/50 px-2 py-1"),
                  e.level === "error" || e.level === "exception"
                    ? tw("bg-label-red/5")
                    : e.level === "warn"
                      ? tw("bg-label-yellow/5")
                      : null,
                  hasStack && tw("cursor-pointer"),
                )}
              >
                <span className={cx(tw("w-3 shrink-0 text-center"), LEVEL_STYLE[e.level])}>{LEVEL_GLYPH[e.level]}</span>
                <span className={tw("shrink-0 text-text-muted")}>{clockTime(e.time)}</span>
                <div className={tw("min-w-0 flex-1")}>
                  <span className={cx(tw("whitespace-pre-wrap break-words"), LEVEL_STYLE[e.level])}>
                    {e.parts.join(" ")}
                  </span>
                  {hasStack && isOpen && (
                    <pre className={tw("mt-1 whitespace-pre-wrap break-words text-[11px] text-text-muted")}>{e.stack}</pre>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {!issuesOnly && <Repl />}
    </div>
  );
}

/** A best-effort REPL. The desktop app ships a strict CSP without
 *  'unsafe-eval', so eval() is refused there: the error shows inline, and the
 *  Native tab opens the full DevTools console. */
function Repl() {
  const [code, setCode] = React.useState("");
  const [history, setHistory] = React.useState<string[]>([]);
  const [hi, setHi] = React.useState(-1);
  const t = api.i18n.useT();

  const run = () => {
    const src = code.trim();
    if (!src) return;
    pushEntry("input", [src]);
    setHistory((h) => [...h, src]);
    setHi(-1);
    setCode("");
    try {
      // Indirect eval runs in global scope.
      const result: unknown = (0, eval)(src);
      pushEntry("result", [formatArg(result)]);
    } catch (err) {
      pushEntry(
        "exception",
        [err instanceof Error ? `${err.name}: ${err.message}` : formatArg(err)],
        err instanceof Error ? err.stack : undefined,
      );
    }
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      run();
    } else if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      const idx = hi < 0 ? history.length - 1 : Math.max(0, hi - 1);
      setHi(idx);
      setCode(history[idx]);
    } else if (e.key === "ArrowDown" && hi >= 0) {
      e.preventDefault();
      const idx = hi + 1;
      if (idx >= history.length) {
        setHi(-1);
        setCode("");
      } else {
        setHi(idx);
        setCode(history[idx]);
      }
    }
  };

  return (
    <div className={tw("flex shrink-0 items-center gap-1.5 border-t border-border-subtle bg-surface-2 px-2 py-1")}>
      <span className={tw("text-accent")}>›</span>
      <api.ui.TextInput
        value={code}
        onChange={setCode}
        onKeyDown={onKey}
        placeholder={t("Evaluate JavaScript…")}
        aria-label={t("Evaluate JavaScript")}
        spellCheck={false}
        autoComplete="off"
        className={tw("min-w-0 flex-1 font-code")}
      />
    </div>
  );
}

// ─── System ─────────────────────────────────────────────────────────────────

interface SysRow {
  label: string;
  value: string;
}

const SECTION = tw("border-b border-border-subtle px-2 py-1.5");

function SystemTab() {
  const [rows, setRows] = React.useState<SysRow[]>([]);
  const [gpu, setGpu] = React.useState<Record<string, string> | null>(null);
  const t = api.i18n.useT();

  const collect = React.useCallback(async () => {
    const devtools = api.devtools;
    const native = devtools?.native;
    const out: SysRow[] = [];

    const appVersion = devtools ? await devtools.appVersion() : "";
    out.push({ label: t("App version"), value: appVersion || t("unknown") });
    out.push({
      label: t("Runtime"),
      value: native
        ? `Electron ${native.versions.electron} · Chromium ${native.versions.chrome}`
        : t("Browser (no Electron bridge)"),
    });
    out.push({ label: t("Platform"), value: native?.platform ?? navigator.platform });
    out.push({ label: t("User agent"), value: navigator.userAgent });
    out.push({ label: t("Language"), value: navigator.language });
    const isolated = window.crossOriginIsolated === true;
    out.push({
      label: t("Cross-origin isolated"),
      value: isolated ? t("true (SharedArrayBuffer OK)") : t("false — RAW decode degraded"),
    });
    out.push({ label: t("Hardware threads"), value: String(navigator.hardwareConcurrency ?? "?") });
    out.push({
      label: t("Screen"),
      value: t("{width}×{height} · DPR {dpr} · {innerWidth}×{innerHeight} viewport", {
        width: screen.width,
        height: screen.height,
        dpr: window.devicePixelRatio,
        innerWidth: window.innerWidth,
        innerHeight: window.innerHeight,
      }),
    });

    const gl = devtools?.webglInfo() ?? null;
    if (gl) {
      out.push({ label: t("WebGL vendor"), value: gl.vendor });
      out.push({ label: t("WebGL renderer"), value: gl.renderer });
      out.push({ label: t("GLSL version"), value: gl.glsl });
      out.push({ label: t("Max texture size"), value: String(gl.maxTexture) });
    } else {
      out.push({ label: "WebGL", value: t("unavailable") });
    }

    const mem = (performance as { memory?: { usedJSHeapSize: number; jsHeapSizeLimit: number } }).memory;
    if (mem) {
      out.push({ label: t("JS heap"), value: t("{used} / {limit} limit", { used: mb(mem.usedJSHeapSize), limit: mb(mem.jsHeapSizeLimit) }) });
    }
    out.push({ label: t("localStorage keys"), value: String(localStorage.length) });

    setRows(out);

    if (native?.gpuInfo) {
      try {
        setGpu(await native.gpuInfo());
      } catch {
        setGpu(null);
      }
    }
  }, [t]);

  React.useEffect(() => {
    void collect();
  }, [collect]);

  return (
    <div className={tw("h-full overflow-y-auto")}>
      <div className={SECTION}>
        <api.ui.Section
          title={t("Environment")}
          right={
            <api.ui.Button size="sm" variant="ghost" onClick={() => void collect()}>
              ↻ {t("Refresh")}
            </api.ui.Button>
          }
        >
          <table className={tw("w-full")}>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label} className={tw("border-b border-border-subtle/50 align-top")}>
                  <td className={tw("w-36 shrink-0 px-2 py-1 text-text-secondary")}>{r.label}</td>
                  <td className={tw("px-2 py-1 font-code text-text-primary")}>
                    <span className={tw("break-all")}>{r.value}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </api.ui.Section>
      </div>
      {gpu && (
        <div className={SECTION}>
          <api.ui.Section title={t("GPU feature status")}>
            <table className={tw("w-full")}>
              <tbody>
                {Object.entries(gpu).map(([k, v]) => (
                  <tr key={k} className={tw("border-b border-border-subtle/50")}>
                    <td className={tw("wrap-anywhere px-2 py-1 text-text-secondary")}>{k}</td>
                    <td
                      className={cx(
                        tw("whitespace-nowrap px-2 py-1 font-code"),
                        /software|disabled|unavailable/i.test(v) ? tw("text-label-yellow") : tw("text-label-green"),
                      )}
                    >
                      {v}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </api.ui.Section>
        </div>
      )}
    </div>
  );
}

// ─── Storage ────────────────────────────────────────────────────────────────

function StorageTab() {
  const [keys, setKeys] = React.useState<string[]>([]);
  const [sel, setSel] = React.useState<string | null>(null);
  const [draft, setDraft] = React.useState("");
  const [saveError, setSaveError] = React.useState<string | null>(null);
  const t = api.i18n.useT();

  const refresh = React.useCallback(() => {
    const all: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k) all.push(k);
    }
    all.sort();
    setKeys(all);
  }, []);

  React.useEffect(refresh, [refresh]);

  const select = (k: string) => {
    setSel(k);
    setDraft(localStorage.getItem(k) ?? "");
    setSaveError(null);
  };
  const save = () => {
    if (sel == null) return;
    try {
      localStorage.setItem(sel, draft);
      setSaveError(null);
      refresh();
    } catch (e) {
      setSaveError(t("Save failed: {message}", { message: e instanceof Error ? e.message : String(e) }));
    }
  };
  const remove = (k: string) => {
    localStorage.removeItem(k);
    if (sel === k) setSel(null);
    refresh();
  };

  return (
    <div className={tw("flex h-full flex-col")}>
      {/* Header only: the key list and editor below have to fill and scroll
          in the tab's height, which the kit's Section doesn't. */}
      <div className={cx(tw("shrink-0"), SECTION)}>
        <api.ui.Section
          title={t("localStorage · {count} keys", { count: keys.length })}
          right={
            <api.ui.Button size="sm" variant="ghost" title={t("Refresh keys")} onClick={refresh}>
              ↻
            </api.ui.Button>
          }
        >
          {null}
        </api.ui.Section>
      </div>
      <div className={tw("flex min-h-0 flex-1")}>
        <div className={tw("w-1/2 shrink-0 overflow-y-auto border-r border-border-subtle")}>
          {keys.map((k) => (
            <div
              key={k}
              onClick={() => select(k)}
              className={cx(
                tw("group flex items-center justify-between gap-1 px-2 py-1"),
                sel === k ? tw("bg-surface-3") : tw("hover:bg-surface-2"),
              )}
            >
              <span
                className={cx(
                  tw("min-w-0 flex-1 cursor-pointer truncate font-code"),
                  k.startsWith("sl_") ? tw("text-text-primary") : tw("text-text-muted"),
                )}
                title={k}
              >
                {k}
              </span>
              <api.ui.Button
                size="sm"
                variant="danger"
                title={t("Delete key")}
                aria-label={t("Delete {key}", { key: k })}
                className={tw("shrink-0 opacity-0 group-hover:opacity-100")}
                onClick={(e) => {
                  e.stopPropagation();
                  remove(k);
                }}
              >
                ×
              </api.ui.Button>
            </div>
          ))}
        </div>
        <div className={tw("flex min-w-0 flex-1 flex-col p-2")}>
          {sel == null ? (
            <div className={tw("m-auto text-text-muted")}>{t("Select a key to inspect.")}</div>
          ) : (
            <>
              <div className={tw("mb-1 truncate font-code text-text-secondary")} title={sel}>
                {sel}
              </div>
              <api.ui.TextArea mono value={draft} onChange={setDraft} className={tw("min-h-0 flex-1")} />
              <div className={tw("mt-1.5 flex items-center justify-end gap-1.5")}>
                {saveError && <span className={tw("mr-auto text-label-red")}>{saveError}</span>}
                <api.ui.Button size="sm" variant="secondary" onClick={() => void navigator.clipboard?.writeText(draft)}>
                  {t("Copy")}
                </api.ui.Button>
                <api.ui.Button size="sm" variant="primary" onClick={save}>
                  {t("Save")}
                </api.ui.Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Native (Electron) ──────────────────────────────────────────────────────

function NativeButton({ onClick, title, children }: { onClick: () => void; title?: string; children: ReactNode }) {
  return (
    <api.ui.Button size="sm" variant="secondary" title={title} onClick={onClick}>
      {children}
    </api.ui.Button>
  );
}

const METRIC_HEAD = tw("px-2 py-1 text-right font-normal");
const METRIC_CELL = tw("px-2 py-1 text-right text-text-secondary");

function NativeTab() {
  const dt = api.devtools?.electron;
  const native = api.devtools?.native;
  const [metrics, setMetrics] = React.useState<ProcessMetric[] | null>(null);
  const [note, setNote] = React.useState<string | null>(null);
  const t = api.i18n.useT();

  const loadMetrics = React.useCallback(async () => {
    if (!native?.metrics) return;
    try {
      setMetrics(await native.metrics());
    } catch {
      setMetrics(null);
    }
  }, [native]);

  React.useEffect(() => {
    void loadMetrics();
  }, [loadMetrics]);

  if (!dt && !native) {
    return (
      <div className={tw("flex h-full items-center justify-center px-6 text-center text-text-muted")}>
        {t("Native tools require the Safelight desktop app. In a browser, use your browser's own DevTools (F12).")}
      </div>
    );
  }

  const act = async (fn: () => Promise<void>, label: string) => {
    try {
      await fn();
      setNote(null);
    } catch (e) {
      setNote(t("{action} failed: {message}", { action: label, message: e instanceof Error ? e.message : String(e) }));
    }
  };

  return (
    <div className={tw("flex h-full flex-col overflow-y-auto")}>
      <div className={SECTION}>
        <api.ui.Section title="DevTools">
          <div className={tw("flex flex-wrap gap-1.5")}>
            {dt ? (
              <>
                <NativeButton
                  title={t("Open DevTools in its own window")}
                  onClick={() => void act(() => dt.open("detach"), t("Open DevTools"))}
                >
                  {t("Open")} ⧉
                </NativeButton>
                <NativeButton
                  title={t("Open DevTools docked along the bottom of this window")}
                  onClick={() => void act(() => dt.open("bottom"), t("Dock bottom"))}
                >
                  {t("Dock bottom")}
                </NativeButton>
                <NativeButton title={t("Show or hide DevTools")} onClick={() => void act(() => dt.toggle(), t("Toggle"))}>
                  {t("Toggle")}
                </NativeButton>
                <NativeButton title={t("Close DevTools")} onClick={() => void act(() => dt.close(), t("Close"))}>
                  {t("Close")}
                </NativeButton>
              </>
            ) : (
              <span className={tw("text-text-muted")}>{t("DevTools control unavailable (older desktop build).")}</span>
            )}
          </div>
        </api.ui.Section>
      </div>

      <div className={SECTION}>
        <api.ui.Section title={t("Renderer")}>
          <div className={tw("flex flex-wrap gap-1.5")}>
            <NativeButton onClick={() => (dt ? void act(() => dt.reload(false), t("Reload")) : location.reload())}>
              {t("Reload")}
            </NativeButton>
            {dt && <NativeButton onClick={() => void act(() => dt.reload(true), t("Hard reload"))}>{t("Hard reload")}</NativeButton>}
          </div>
        </api.ui.Section>
      </div>

      <div className={SECTION}>
        <api.ui.Section
          title={t("Process metrics")}
          right={
            <api.ui.Button size="sm" variant="ghost" title={t("Refresh metrics")} onClick={() => void loadMetrics()}>
              ↻
            </api.ui.Button>
          }
        >
          {metrics ? (
            <table className={tw("w-full font-code")}>
              <thead>
                <tr className={tw("text-text-muted")}>
                  <th className={tw("px-2 py-1 text-left font-normal")}>{t("Process")}</th>
                  <th className={METRIC_HEAD}>PID</th>
                  <th className={METRIC_HEAD}>{t("CPU %")}</th>
                  <th className={METRIC_HEAD}>{t("Memory")}</th>
                </tr>
              </thead>
              <tbody>
                {metrics.map((m) => (
                  <tr key={m.pid} className={tw("border-t border-border-subtle/50")}>
                    <td className={tw("px-2 py-1 text-text-primary")}>{m.type}</td>
                    <td className={METRIC_CELL}>{m.pid}</td>
                    <td className={METRIC_CELL}>{m.cpuPercent.toFixed(1)}</td>
                    <td className={METRIC_CELL}>{m.memoryMB.toFixed(0)} MB</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className={tw("text-text-muted")}>{t("Metrics unavailable (older desktop build).")}</div>
          )}
        </api.ui.Section>
      </div>

      {note && <div className={tw("px-2 py-2 text-label-yellow")}>{note}</div>}
    </div>
  );
}

// ─── helpers ────────────────────────────────────────────────────────────────

function clockTime(ms: number): string {
  const d = new Date(ms);
  const p = (n: number, w = 2) => String(n).padStart(w, "0");
  return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}.${p(d.getMilliseconds(), 3)}`;
}

const mb = (bytes: number) => `${(bytes / 1048576).toFixed(1)} MB`;
