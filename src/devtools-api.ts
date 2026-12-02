// Safelight — founded and principally authored by Anthony Reimche.
// Copyright (C) 2026 Anthony Reimche. Licensed under the GNU GPL v3 with an
// attribution-preservation term (GPL v3 §7b) — see LICENSE. This notice must
// be preserved in derived versions.

// Names for the parts of `api.devtools` this extension passes around, taken
// from core's declaration of it.

import type { SafelightAPI } from "./safelight";

export type DevtoolsAPI = NonNullable<SafelightAPI["devtools"]>;
export type ElectronDevtools = NonNullable<DevtoolsAPI["electron"]>;
export type NativeDetails = NonNullable<DevtoolsAPI["native"]>;
/** One of the desktop app's processes, from Electron's `app.getAppMetrics()`. */
export type ProcessMetric = Awaited<ReturnType<NonNullable<NativeDetails["metrics"]>>>[number];
