// Safelight — founded and principally authored by Anthony Reimche.
// Copyright (C) 2026 Anthony Reimche. Licensed under the GNU GPL v3 with an
// attribution-preservation term (GPL v3 §7b) — see LICENSE. This notice must
// be preserved in derived versions.

// Developer Tools ▸ Variables: every shared variable this window holds, with
// its writers, subscribers, value and recent history, plus an editor that
// writes through this extension's own api.variables, under the same
// stale-write rule as any extension.

import { React, api, type Translate } from "./rt";
import type {
  SharedVariablesAPI,
  VariableHistoryItem,
  VariableInspection,
  VariablesInspector,
  VariableWriter,
} from "./safelight";
import { tw } from "./styles";
import { Unavailable } from "./Unavailable";

/** Characters of a value's JSON shown before it is cut off. */
const VALUE_DISPLAY_LIMIT = 200_000;

function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1048576) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1048576).toFixed(1)} MB`;
}

/** What inspector.windowName names the window the tab runs in. */
const OWN_WINDOW = "this window";

function writerName(inspector: VariablesInspector, w: VariableWriter, t: Translate): string {
  const name = inspector.windowName(w.window);
  return name === OWN_WINDOW ? t("{extension} (this window)", { extension: w.extension }) : `${w.extension} (${name})`;
}

function formatTime(time: number, language: string): string {
  return new Date(time).toLocaleTimeString(language);
}

export function VariablesTab() {
  const inspector = api.devtools?.variables;
  if (!inspector) return <Unavailable />;
  return <VariablesView inspector={inspector} variables={api.variables} />;
}

function VariablesView({ inspector, variables }: { inspector: VariablesInspector; variables: SharedVariablesAPI }) {
  const count = React.useSyncExternalStore(inspector.subscribeChanges, inspector.changeCount);
  // `count` is the store's version: a new one means inspect() would differ.
  const list = React.useMemo(() => inspector.inspect(), [inspector, count]);
  const [selected, setSelected] = React.useState<string | null>(null);
  const current = list.find((v) => v.snapshot.name === selected) ?? list[0] ?? null;
  const t = api.i18n.useT();

  if (!current)
    return (
      <div className={tw("p-3 text-text-muted")}>
        {t("No shared variables yet. Extensions create them with api.variables.register().")}
      </div>
    );

  // In a side rail there's no room for the list beside the detail: it goes on top.
  return (
    <div className={tw("@container h-full min-h-0")}>
      <div className={tw("flex h-full min-h-0 @max-lg:flex-col")}>
        <div
          className={tw(
            "w-56 shrink-0 overflow-y-auto border-r border-border-subtle @max-lg:w-full @max-lg:max-h-32 @max-lg:border-r-0 @max-lg:border-b",
          )}
        >
          <api.ui.List ariaLabel={t("Variables")}>
            {list.map((v) => {
              const name = v.snapshot.name;
              const problems = v.history.filter((h) => h.outcome !== "accepted").length;
              return (
                <api.ui.ListRow
                  key={name}
                  label={<span className={tw("font-code")}>{name}</span>}
                  detail={
                    <>
                      {t("rev {revision} · {size}", { revision: v.snapshot.revision.n, size: formatBytes(v.size) })}
                      {problems > 0 && (
                        <span className={tw("ml-1")} aria-label={t("{count} refused or lost", { count: problems })}>
                          <api.ui.Badge color={api.ui.tokens.labelYellow}>{problems}</api.ui.Badge>
                        </span>
                      )}
                    </>
                  }
                  subtitle={writerName(inspector, v.snapshot.writer, t)}
                  selected={current.snapshot.name === name}
                  onClick={() => setSelected(name)}
                />
              );
            })}
          </api.ui.List>
        </div>
        <VariableDetail key={current.snapshot.name} v={current} inspector={inspector} variables={variables} />
      </div>
    </div>
  );
}

const TERM = tw("text-text-muted");

function VariableDetail({
  v,
  inspector,
  variables,
}: {
  v: VariableInspection;
  inspector: VariablesInspector;
  variables: SharedVariablesAPI;
}) {
  const [draft, setDraft] = React.useState<string | null>(null);
  const [result, setResult] = React.useState<string | null>(null);
  const t = api.i18n.useT();
  const language = api.i18n.useLanguage();
  const s = v.snapshot;
  const json = React.useMemo(() => JSON.stringify(s.value, null, 2), [s.value]);
  const shown =
    json.length > VALUE_DISPLAY_LIMIT
      ? `${json.slice(0, VALUE_DISPLAY_LIMIT)}\n${t("… cut off: {size} of JSON", { size: formatBytes(json.length) })}`
      : json;
  const lastWrite = [...v.history].reverse().find((h) => h.outcome === "accepted");

  const startEdit = () => {
    const now = variables.get(s.name); // what Save is checked against
    setDraft(JSON.stringify(now?.value ?? null, null, 2));
    setResult(null);
  };

  const save = () => {
    let value: unknown;
    try {
      value = JSON.parse(draft ?? "");
    } catch (err) {
      setResult(t("Not valid JSON: {message}", { message: err instanceof Error ? err.message : String(err) }));
      return;
    }
    const r = variables.set(s.name, value);
    if (r.ok) {
      setDraft(null);
      setResult(t("Saved as revision {revision}.", { revision: r.revision.n }));
    } else if (r.reason === "stale") {
      setResult(
        t("{writer} changed it since you opened the editor. Cancel and edit again to start from the new value.", {
          writer: writerName(inspector, r.current.writer, t),
        }),
      );
    } else if (r.reason === "invalid") {
      setResult(t("Refused: {message}.", { message: r.message }));
    } else {
      setResult(t("Refused: nobody has registered this variable."));
    }
  };

  const outcomeText = (h: VariableHistoryItem): string => {
    switch (h.outcome) {
      case "accepted":
        return t("accepted");
      case "stale":
        return h.other
          ? t("refused: hadn't seen rev {revision} by {writer}", { revision: h.revision.n, writer: writerName(inspector, h.other, t) })
          : t("refused: hadn't seen rev {revision}", { revision: h.revision.n });
      case "invalid":
        return h.message === undefined ? t("refused: not JSON data") : t("refused: {message}", { message: h.message });
      case "lost":
        return h.other ? t("lost to {writer}", { writer: writerName(inspector, h.other, t) }) : t("lost to another window");
    }
  };

  return (
    <div className={tw("flex min-h-0 min-w-0 flex-1 flex-col gap-2 overflow-y-auto p-2 wrap-anywhere")}>
      <dl className={tw("grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5")}>
        <dt className={TERM}>{t("Name")}</dt>
        <dd className={tw("font-code")}>{s.name}</dd>
        {s.description && (
          <>
            <dt className={TERM}>{t("Description")}</dt>
            <dd>{s.description}</dd>
          </>
        )}
        <dt className={TERM}>{t("Registered by")}</dt>
        <dd>{writerName(inspector, s.registeredBy, t)}</dd>
        <dt className={TERM}>{t("Last write")}</dt>
        <dd>
          {lastWrite
            ? t("{writer}, revision {revision}, {time}", {
                writer: writerName(inspector, s.writer, t),
                revision: s.revision.n,
                time: formatTime(lastWrite.time, language),
              })
            : t("{writer}, revision {revision}", { writer: writerName(inspector, s.writer, t), revision: s.revision.n })}
        </dd>
        <dt className={TERM}>{t("Subscribers here")}</dt>
        <dd>{v.subscribers.length > 0 ? v.subscribers.join(", ") : t("none")}</dd>
      </dl>

      <details open>
        <summary className={tw("cursor-pointer text-text-muted")}>{t("Value")}</summary>
        <div className={tw("my-1 flex items-center gap-2")}>
          {draft === null ? (
            <api.ui.Button size="sm" variant="ghost" onClick={startEdit}>
              {t("Edit value")}
            </api.ui.Button>
          ) : (
            <>
              <api.ui.Button size="sm" variant="primary" onClick={save}>
                {t("Save")}
              </api.ui.Button>
              <api.ui.Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setDraft(null);
                  setResult(null);
                }}
              >
                {t("Cancel")}
              </api.ui.Button>
            </>
          )}
        </div>
        {draft === null ? (
          <pre className={tw("max-h-64 overflow-auto rounded bg-surface-2 p-1.5 font-code text-[11px]")}>{shown}</pre>
        ) : (
          <api.ui.TextArea mono aria-label={t("New value (JSON)")} value={draft} onChange={setDraft} className={tw("h-40")} />
        )}
        {result && <p className={tw("mt-1 text-text-secondary")}>{result}</p>}
      </details>

      <section>
        <div className={tw("mb-1 text-text-muted")}>{t("History (newest first)")}</div>
        <table className={tw("w-full")}>
          <tbody>
            {[...v.history].reverse().map((h, i) => (
              <tr key={`${h.time}-${i}`} className={h.outcome === "accepted" ? undefined : tw("text-label-yellow")}>
                <td className={tw("pr-2 align-top text-text-muted")}>{formatTime(h.time, language)}</td>
                <td className={tw("pr-2 align-top")}>{writerName(inspector, h.writer, t)}</td>
                <td className={tw("pr-2 align-top")}>{t("rev {revision}", { revision: h.revision.n })}</td>
                <td className={tw("align-top")}>{outcomeText(h)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
