// Safelight — founded and principally authored by Anthony Reimche.
// Copyright (C) 2026 Anthony Reimche. Licensed under the GNU GPL v3 with an
// attribution-preservation term (GPL v3 §7b) — see LICENSE. This notice must
// be preserved in derived versions.

// The Dev module's main view: a toolbar over the graph of every extension, the
// stages each one registers and what the live view runs. Read-only.

import { React, api } from "../rt";
import { tw } from "../styles";
import { GraphView } from "./GraphView";
import { layoutGraph } from "./layout";
import { linkedTo } from "./model";
import { useGraph, useHello, useModel } from "./sources";
import { devView } from "./store";

function Toolbar({ bandIds }: { bandIds: readonly string[] }) {
  const store = devView();
  const search = store((s) => s.search);
  const showAll = store((s) => s.showAll);
  const showEmpty = store((s) => s.showEmpty);
  const actions = store.getState();
  const t = api.i18n.useT();
  return (
    <div className={tw("flex shrink-0 flex-wrap items-center gap-1.5 border-b border-border-subtle bg-surface-2 px-2 py-1.5")}>
      <span className={tw("w-56 min-w-0")}>
        <api.ui.TextInput
          value={search}
          onChange={actions.setSearch}
          placeholder={t("Search extensions and stages…")}
          className={tw("bg-surface-1 focus:bg-surface-3")}
        />
      </span>
      <api.ui.Button size="sm" variant="ghost" active={showAll} aria-pressed={showAll} onClick={actions.toggleShowAll}>
        {t("All extensions")}
      </api.ui.Button>
      <api.ui.Button size="sm" variant="ghost" active={showEmpty} aria-pressed={showEmpty} onClick={actions.toggleShowEmpty}>
        {t("Empty phases")}
      </api.ui.Button>
      <span className={tw("flex-1")} />
      <api.ui.Button size="sm" variant="ghost" onClick={actions.requestFit}>
        {t("Fit")}
      </api.ui.Button>
      <api.ui.Button size="sm" variant="ghost" onClick={() => actions.setCollapsed(bandIds, true)}>
        {t("Collapse all")}
      </api.ui.Button>
      <api.ui.Button size="sm" variant="ghost" onClick={() => actions.setCollapsed(bandIds, false)}>
        {t("Expand all")}
      </api.ui.Button>
    </div>
  );
}

export function DevModule() {
  useHello();
  const model = useModel();
  const graph = useGraph(model);
  const store = devView();
  const showEmpty = store((s) => s.showEmpty);
  const selection = store((s) => s.selection);
  const layout = React.useMemo(() => layoutGraph(graph, { showEmptyPhases: showEmpty }), [graph, showEmpty]);
  const linked = React.useMemo(() => linkedTo(graph, selection), [graph, selection]);
  const bandIds = React.useMemo(() => model.bands.map((b) => b.id), [model]);

  return (
    <div className={tw("flex h-full w-full flex-col bg-surface-1 text-[11px] text-text-primary")}>
      <Toolbar bandIds={bandIds} />
      <div className={tw("relative min-h-0 flex-1")}>
        <GraphView layout={layout} linked={linked} selection={selection} />
      </div>
    </div>
  );
}
