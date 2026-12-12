// Safelight — founded and principally authored by Anthony Reimche.
// Copyright (C) 2026 Anthony Reimche. Licensed under the GNU GPL v3 with an
// attribution-preservation term (GPL v3 §7b) — see LICENSE. This notice must
// be preserved in derived versions.

// Dev ▸ Extensions: every extension and its stages, each with its status.
// Clicking one selects it and brings it into view in the graph, showing its
// band first if the toolbar's filters hide it. Dev-folder extensions can be
// reloaded from here.

import { React, api } from "../../rt";
import { tw } from "../../styles";
import { isCollapsed, type Band, type StageNode } from "../model";
import { extensionColour } from "../palette";
import type { Tone } from "../status";
import { useGraph, useModel } from "../sources";
import { devView } from "../store";

export const TONE_TEXT: Readonly<Record<Tone, string>> = {
  running: tw("text-accent"),
  neutral: tw("text-text-secondary"),
  dim: tw("text-text-secondary"),
  problem: tw("text-label-yellow"),
  failure: tw("text-label-red"),
};


export function ExtensionsPanel() {
  const model = useModel();
  const graph = useGraph(model);
  const selection = devView()((s) => s.selection);
  const selected = selection?.kind === "node" ? selection.id : null;
  const shown = React.useMemo(() => new Map(graph.bands.map((b) => [b.id, b])), [graph]);
  const reload = api.devtools?.extensions?.reloadDev;
  const t = api.i18n.useT();

  const go = (band: Band, nodeId: string) => {
    const s = devView().getState();
    const laid = shown.get(band.id);
    if (!laid) {
      s.setSearch("");
      s.setShowAll(true);
    }
    if (nodeId !== band.id && (laid?.collapsed ?? isCollapsed(band, s.collapsed))) s.setCollapsed([band.id], false);
    s.select({ kind: "node", id: nodeId });
    s.focusOn(nodeId);
  };

  return (
    <div className={tw("h-full overflow-y-auto py-1 text-[11px]")}>
      <api.ui.List ariaLabel={t("Extensions")}>
        {model.bands.flatMap((band) => [
          <api.ui.ListRow
            key={band.id}
            leading={
              <span
                className={tw("shrink-0 rounded-full")}
                style={{ width: 8, height: 8, background: extensionColour(band.extensionId, api.ui.tokens) }}
              />
            }
            label={<span className={tw("text-text-primary")}>{band.name}</span>}
            detail={<span className={TONE_TEXT[band.status.tone]}>{t(band.status.label)}</span>}
            subtitle={band.status.message ? <span className={tw("text-label-red")}>{band.status.message}</span> : undefined}
            selected={selected === band.id}
            onClick={() => go(band, band.id)}
            actions={
              band.source === "dev" && reload
                ? [
                    {
                      label: t("Reload {name}", { name: band.name }),
                      icon: "↻",
                      title: t("Reload from the dev folder"),
                      onClick: () => void reload(band.extensionId),
                    },
                  ]
                : undefined
            }
          />,
          ...band.stages.map((stage) => (
            <StageRow key={stage.id} stage={stage} selected={selected === stage.id} onClick={() => go(band, stage.id)} />
          )),
        ])}
      </api.ui.List>
    </div>
  );
}

function StageRow({ stage, selected, onClick }: { stage: StageNode; selected: boolean; onClick: () => void }) {
  const { tone, label, reason } = stage.state;
  const flagged = tone === "failure" || tone === "problem";
  const t = api.i18n.useT();
  return (
    <api.ui.ListRow
      indent={1}
      title={`${stage.stageId}: ${reason}`}
      label={stage.name}
      detail={<span className={TONE_TEXT[tone]}>{t(label)}</span>}
      subtitle={flagged ? <span className={TONE_TEXT[tone]}>{reason}</span> : undefined}
      selected={selected}
      onClick={onClick}
    />
  );
}
