// Safelight — founded and principally authored by Anthony Reimche.
// Copyright (C) 2026 Anthony Reimche. Licensed under the GNU GPL v3 with an
// attribution-preservation term (GPL v3 §7b) — see LICENSE. This notice must
// be preserved in derived versions.

// Preferences ▸ Developer Tools. It exists only while the extension is
// enabled. Lets the user point Safelight at a local folder of built extensions
// to load them live; the folder controls are core's, which holds the
// filesystem access.

import { React, api } from "./rt";
import { tw } from "./styles";
import { UNAVAILABLE_TEXT } from "./Unavailable";

const NOTE = tw("text-[11px] text-text-muted");

const FOLDER_HINT =
  "Point Safelight at a local folder of built extensions to load them live, without installing through GitHub. Point at a single extension's folder — a {manifest} manifest plus its built bundle, the same layout an installed extension uses — or at a parent folder whose immediate subfolders are each one. Loaded extensions appear under Extensions ▸ Dev.";

export function DevSettings() {
  const devtools = api.devtools;
  const t = api.i18n.useT();
  // The manifest's name is set as code, so the hint is cut where it goes.
  const [beforeManifest, afterManifest] = t(FOLDER_HINT).split("{manifest}");

  return (
    <api.ui.Field
      label={t("Development extensions folder")}
      hint={
        <>
          {beforeManifest}
          <code>safelight.json</code>
          {afterManifest}
        </>
      }
    >
      {!devtools ? (
        <p className={NOTE}>{t(UNAVAILABLE_TEXT)}</p>
      ) : !devtools.electron ? (
        <p className={NOTE}>{t("Loading extensions from a folder requires the desktop app.")}</p>
      ) : (
        <devtools.devFolder.Controls variant="settings" />
      )}
    </api.ui.Field>
  );
}
