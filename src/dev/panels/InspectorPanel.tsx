// Safelight — founded and principally authored by Anthony Reimche.
// Copyright (C) 2026 Anthony Reimche. Licensed under the GNU GPL v3 with an
// attribution-preservation term (GPL v3 §7b) — see LICENSE. This notice must
// be preserved in derived versions.

// Dev ▸ Inspector: the selection in detail. A stage shows its declaration, its
// uniforms with the values the live view last drew, and why it has the status
// it has; an extension its contributions, variables and failures; an edge its
// two ends and what flows along it; a port its node and the edges at it.

import type { ReactNode } from "react";
import { React, api, english, type Translate } from "../../rt";
import type { UniformDeclaration } from "../../safelight";
import { cx, tw } from "../../styles";
import { StatusBadge } from "../GraphView";
import { CORE_GROUP_LABEL, CORE_NODE, type Band, type Edge, type Graph, type Model, type StageNode } from "../model";
import type { LiveSource, StageValues } from "../relay";
import { atRest, elementsOf } from "../status";
import { useGraph, useLive, useLiveValues, useModel } from "../sources";
import { devView } from "../store";
import { TONE_TEXT } from "./ExtensionsPanel";

const MUTED = tw("text-text-secondary");
const CODE = tw("font-code text-[11px]");

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={tw("border-b border-border-subtle/50 px-2 py-1.5")}>
      <api.ui.Section title={title}>{children}</api.ui.Section>
    </section>
  );
}

/** Term, value and an optional tooltip on the term. */
type Fact = readonly [string, ReactNode, string?];

function Facts({ rows }: { rows: readonly Fact[] }) {
  return (
    <dl className={tw("grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5")}>
      {rows.map(([term, value, tip]) => (
        <React.Fragment key={term}>
          <dt className={MUTED} title={tip}>
            {term}
          </dt>
          <dd className={tw("min-w-0 break-words")}>{value}</dd>
        </React.Fragment>
      ))}
    </dl>
  );
}

const NONE = "—";

function formatNumber(n: number): string {
  return Number.isInteger(n) ? String(n) : String(Number(n.toPrecision(4)));
}

/** A drawn value as short text: numbers to four figures, long vectors cut,
 *  in the language `t` gives (English without one). */
export function formatValue(v: unknown, t: Translate = english): string {
  if (v === undefined || v === null) return NONE;
  if (typeof v === "number") return formatNumber(v);
  if (typeof v === "boolean") return String(v);
  const list = elementsOf(v);
  if (list) {
    const shown = list.slice(0, 8).map((x) => (typeof x === "number" ? formatNumber(x) : String(x))).join(", ");
    return list.length > 8 ? t("[{values}, … {count} in all]", { values: shown, count: list.length }) : `[${shown}]`;
  }
  const json = JSON.stringify(v) ?? String(v);
  return json.length > 120 ? `${json.slice(0, 120)}…` : json;
}

const valueOf = (values: StageValues | null, stageId: string, key: string): unknown =>
  values ? (key in values ? values[key] : values[`${stageId}.${key}`]) : undefined;

export function InspectorPanel() {
  const model = useModel();
  const graph = useGraph(model);
  const selection = devView()((s) => s.selection);
  const source = useLive();
  const t = api.i18n.useT();

  let body: ReactNode;
  if (!selection) {
    body = <div className={tw("p-3 text-text-muted")}>{t("Select a node, port or edge in the graph.")}</div>;
  } else if (selection.kind === "edge") {
    const edge = graph.edges.find((e) => e.id === selection.id);
    body = edge ? <EdgeInspector edge={edge} model={model} /> : <Gone />;
  } else {
    const node = selection.kind === "node" ? selection.id : selection.node;
    const view = <NodeInspector id={node} model={model} graph={graph} source={source} />;
    body =
      selection.kind === "port" ? (
        <>
          <PortInspector node={node} port={selection.port} graph={graph} model={model} />
          {view}
        </>
      ) : (
        view
      );
  }
  return <div className={tw("h-full overflow-y-auto text-[11px]")}>{body}</div>;
}

function Gone() {
  const t = api.i18n.useT();
  return <div className={tw("p-3 text-text-muted")}>{t("The selection is no longer in the graph.")}</div>;
}

function NodeInspector({
  id,
  model,
  graph,
  source,
}: {
  id: string;
  model: Model;
  graph: Graph;
  source: LiveSource | null;
}) {
  if (id === CORE_NODE) return <CoreInspector graph={graph} />;
  const band = model.bands.find((b) => b.id === id);
  if (band) return <BandInspector band={band} />;
  const stage = model.stages.find((s) => s.id === id);
  if (stage) return <StageInspector node={stage} source={source} />;
  return <Gone />;
}

function nodeName(id: string, model: Model, t: Translate): string {
  if (id === CORE_NODE) return t("Safelight core");
  const band = model.bands.find((b) => b.id === id);
  if (band) return band.name;
  return model.stages.find((s) => s.id === id)?.name ?? id;
}

function CoreInspector({ graph }: { graph: Graph }) {
  const groups = Object.entries(CORE_GROUP_LABEL);
  const t = api.i18n.useT();
  return (
    <>
      <Section title={t("Node")}>
        <div
          className={tw("font-medium text-text-primary")}
          title={t("What core hands extensions and stages, and what it takes back from them.")}
        >
          {t("Safelight core")}
        </div>
      </Section>
      {groups.map(([group, label]) => (
        <Section key={group} title={t(label)}>
          <ul>
            {graph.core
              .filter((p) => p.group === group)
              .map((p) => (
                <li key={p.id} className={p.used ? undefined : MUTED}>
                  {p.label}
                  {!p.used && ` ${t("(nothing in the graph uses it)")}`}
                </li>
              ))}
          </ul>
        </Section>
      ))}
    </>
  );
}

export const SOURCE_TEXT = { builtin: "built-in", installed: "installed", dev: "dev folder" } as const;

function BandInspector({ band }: { band: Band }) {
  const info = band.info;
  const t = api.i18n.useT();
  const none = t("none");
  return (
    <>
      <Section title={t("Extension")}>
        <div className={tw("font-medium text-text-primary")}>{band.name}</div>
        <div className={CODE}>{band.extensionId}</div>
        <div className={tw("mt-1 flex flex-wrap items-center gap-1.5")}>
          <StatusBadge state={band.status} />
          {band.version && <span className={MUTED}>v{band.version}</span>}
          {band.source && <span className={MUTED}>{t(SOURCE_TEXT[band.source])}</span>}
        </div>
        {band.status.message && <p className={tw("mt-1 break-words text-label-red")}>{band.status.message}</p>}
      </Section>
      <Section title={t("Contributions")}>
        {band.contributions.length === 0 ? (
          <div className={MUTED}>{t("Nothing registered in this window.")}</div>
        ) : (
          <Facts
            rows={band.contributions.map((c) => [
              t(c.label),
              <span key={c.kind} className={CODE}>
                {c.ids.join(", ")}
              </span>,
            ])}
          />
        )}
      </Section>
      <Section title={t("Variables")}>
        <Facts
          rows={[
            [t("Subscribed"), band.subscribed.length > 0 ? band.subscribed.join(", ") : none],
            [
              t("Written"),
              band.written.length > 0 ? band.written.join(", ") : none,
              t("Writers come from each variable's recent history, so an older write may not show."),
            ],
          ]}
        />
      </Section>
      {info && (
        <Section title={t("Failures")}>
          <Facts
            rows={[
              [t("Start"), info.failure ? `${info.failure.reason}: ${info.failure.message}` : none],
              [t("Callbacks"), info.callbackFailures > 0 ? t("one has failed") : t("none failed")],
              [t("Dev folder"), info.devError ?? none],
            ]}
          />
        </Section>
      )}
    </>
  );
}

interface UniformRow {
  key: string;
  decl: UniformDeclaration | null;
  /** The pass, counted from 1, that declares it; "derived" for a value only
   *  the stage's derive gives; null for the stage's own. */
  where: number | "derived" | null;
}

function uniformRows(node: StageNode, values: StageValues | null): UniformRow[] {
  const s = node.stage;
  const rows: UniformRow[] = s.uniforms.map((u) => ({ key: u.key, decl: u, where: null }));
  (s.passes ?? []).forEach((p, i) => {
    for (const u of p.uniforms ?? []) rows.push({ key: u.key, decl: u, where: i + 1 });
  });
  const declared = new Set(rows.map((r) => r.key));
  const prefix = `${s.id}.`;
  for (const key of Object.keys(values ?? {})) {
    const bare = key.startsWith(prefix) ? key.slice(prefix.length) : key;
    if (!declared.has(bare)) {
      declared.add(bare);
      rows.push({ key: bare, decl: null, where: "derived" });
    }
  }
  return rows;
}

function StageInspector({ node, source }: { node: StageNode; source: LiveSource | null }) {
  const s = node.stage;
  const values = useLiveValues(node.stageId, source);
  const running = node.state.status === "running";
  const rest = running && s.dormantWhen ? (values ? atRest(s, values) : null) : undefined;
  const t = api.i18n.useT();
  const yesNo = (v: boolean | undefined) => (v ? t("yes") : t("no"));
  const iterations = (s.passes ?? []).map((p) =>
    p.iterations === undefined
      ? "1"
      : typeof p.iterations === "number"
        ? String(p.iterations)
        : t("{key} (up to {max})", { key: p.iterations.key, max: p.iterations.max }),
  );
  const passes = s.passes?.length ?? 0;

  return (
    <>
      <Section title={t("Stage")}>
        <div className={tw("font-medium text-text-primary")}>{node.name}</div>
        <div className={CODE}>{node.stageId}</div>
        <div className={tw("mt-1")}>
          <span className={TONE_TEXT[node.state.tone]}>{t(node.state.label)}</span>
          <span className={tw("ml-1.5 text-text-secondary")}>{node.state.reason}</span>
        </div>
        {node.state.failure && (
          <pre className={tw("mt-1 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded bg-surface-2 p-1.5 font-code text-[11px] text-label-red")}>
            {node.state.failure.log}
          </pre>
        )}
      </Section>
      <Section title={t("Declaration")}>
        <Facts
          rows={[
            [t("Extension"), node.extensionId],
            [t("Phase"), s.phase],
            [t("Priority"), String(s.priority ?? 100)],
            [t("Anchor"), s.anchor ?? NONE],
            [t("After"), s.after?.length ? s.after.join(", ") : NONE],
            [t("Reads"), s.reads ?? "source"],
            [t("Space"), s.space ? `${s.space.encoding}/${s.space.primaries ?? "rec709"}` : NONE],
            [t("Mask"), s.mask?.maskable ? t("maskable") : t("no")],
            [
              t("Geometry"),
              s.geometry ? t("region {region}, inverse {inverse}", { region: s.geometry.region, inverse: s.geometry.inverse }) : t("no"),
            ],
            [t("View only"), yesNo(s.viewOnly)],
            [t("Keeps detail"), yesNo(s.keepsDetail)],
            [t("Dormant when"), s.dormantWhen ? formatValue(s.dormantWhen, t) : NONE],
            [
              t("At rest"),
              rest === undefined
                ? NONE
                : rest === null
                  ? t("waiting for the drawn values")
                  : rest
                    ? t("yes: idle, every listed uniform at its rest value")
                    : t("no"),
            ],
          ]}
        />
      </Section>
      <Section title={t("Uniforms")}>
        <UniformTable node={node} values={values} source={source} />
      </Section>
      {passes > 0 && (
        <Section title={t("Passes")}>
          <div>
            {passes === 1
              ? t("1 pass, draws: {draws}", { draws: iterations.join(", ") })
              : t("{count} passes, draws: {draws}", { count: passes, draws: iterations.join(", ") })}
          </div>
        </Section>
      )}
      {(s.textures?.length ?? 0) > 0 && (
        <Section title={t("Textures")}>
          <Facts rows={(s.textures ?? []).map((texture) => [texture.key, texture.kind])} />
        </Section>
      )}
      {((s.produces?.length ?? 0) > 0 || (s.consumes?.length ?? 0) > 0) && (
        <Section title={t("Inter-stage values")}>
          <Facts
            rows={[
              [t("Produces"), s.produces?.map((p) => `isv_${p.name} (${p.glslType})`).join(", ") || NONE],
              [t("Consumes"), s.consumes?.map((n) => `isv_${n}`).join(", ") || NONE],
            ]}
          />
        </Section>
      )}
    </>
  );
}

function UniformTable({ node, values, source }: { node: StageNode; values: StageValues | null; source: LiveSource | null }) {
  const rows = uniformRows(node, values);
  const t = api.i18n.useT();
  if (rows.length === 0) return <div className={MUTED}>{t("None.")}</div>;
  const derived = node.stage.derive !== undefined;
  const where = (r: UniformRow) =>
    r.where === null ? null : r.where === "derived" ? t("derived") : t("pass {number}", { number: r.where });
  return (
    <table className={tw("w-full")}>
      <thead>
        <tr className={MUTED}>
          <th className={tw("pr-2 text-left font-normal")}>{t("Key")}</th>
          <th className={tw("pr-2 text-left font-normal")}>{t("Type")}</th>
          <th className={tw("pr-2 text-left font-normal")}>{t("Default")}</th>
          <th
            className={tw("text-left font-normal")}
            title={source ? t("Live values from {window}", { window: source.window }) : t("Live values show while a window has a live develop view")}
          >
            {derived ? t("Live (derived)") : t("Live")}
          </th>
        </tr>
      </thead>
      <tbody className={CODE}>
        {rows.map((r) => (
          <tr key={`${r.where}:${r.key}`} className={tw("align-top")}>
            <td className={tw("pr-2 break-all")}>
              {r.key}
              {r.where !== null && <span className={tw("ml-1 text-text-secondary")}>{where(r)}</span>}
            </td>
            <td className={tw("pr-2 text-text-secondary")}>{r.decl ? r.decl.glslType : NONE}</td>
            <td className={tw("pr-2 text-text-secondary")}>{r.decl ? formatValue(r.decl.default, t) : NONE}</td>
            <td className={cx(tw("break-all"), values ? tw("text-text-primary") : tw("text-text-secondary"))}>
              {formatValue(valueOf(values, node.stageId, r.key), t)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export const EDGE_KIND: Readonly<Record<Edge["kind"], string>> = {
  colour: "Colour, from one stage to the next",
  isv: "An inter-stage value",
  resource: "A resource core hands the stage",
  geometry: "The stage's coordinate mapping, back to core",
  registration: "A registration between the extension and core",
};

function EdgeInspector({ edge, model }: { edge: Edge; model: Model }) {
  const t = api.i18n.useT();
  return (
    <Section title={t("Edge")}>
      <Facts
        rows={[
          [t("From"), `${nodeName(edge.from.node, model, t)} · ${edge.from.port}`],
          [t("To"), `${nodeName(edge.to.node, model, t)} · ${edge.to.port}`],
          [t("Kind"), t(EDGE_KIND[edge.kind])],
          [t("Carries"), edge.label],
          [t("Owner"), nodeName(`band:${edge.owner}`, model, t)],
        ]}
      />
    </Section>
  );
}

function PortInspector({ node, port, graph, model }: { node: string; port: string; graph: Graph; model: Model }) {
  const edges = graph.edges.filter(
    (e) => (e.from.node === node && e.from.port === port) || (e.to.node === node && e.to.port === port),
  );
  const t = api.i18n.useT();
  return (
    <Section title={t("Port")}>
      <div className={tw("text-text-primary")}>
        {nodeName(node, model, t)} · <span className={CODE}>{port}</span>
      </div>
      {edges.length === 0 ? (
        <div className={MUTED}>{t("No edges in the graph end here.")}</div>
      ) : (
        <ul className={tw("mt-1")}>
          {edges.map((e) => {
            const other = e.from.node === node && e.from.port === port ? e.to : e.from;
            return (
              <li key={e.id} className={tw("text-text-secondary")}>
                {e.from.node === node
                  ? t("{carries} to {node}", { carries: e.label, node: nodeName(other.node, model, t) })
                  : t("{carries} from {node}", { carries: e.label, node: nodeName(other.node, model, t) })}
              </li>
            );
          })}
        </ul>
      )}
    </Section>
  );
}
