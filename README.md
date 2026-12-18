# Developer Tools for Safelight

An in-app inspector for people building Safelight extensions, or tracking
down a problem. Open it from View ▸ Developer Tools or with Ctrl+Alt+I.

- **Console:** everything the app logs, with a text filter, a toggle per
  level, autoscroll and a JavaScript line to evaluate. The desktop app's
  security policy refuses `eval`, so there the line reports the refusal; the
  Native tab opens the full native DevTools console instead.
- **Issues:** only the warnings, errors and uncaught exceptions. Its tab
  shows how many there are.
- **System:** the app version, the Electron and Chromium versions, platform,
  screen, WebGL renderer and memory, and in the desktop app Chromium's GPU
  feature status.
- **Storage:** every localStorage key, with an editor to change or delete it.
- **Variables:** every shared variable (`api.variables`) in this window, with
  who wrote it, who listens, its value and its recent history. Edit value
  writes as `safelight.devtools`, under the same stale-write rule as any
  extension.
- **Pipeline:** the develop program the open photo renders with, or the one
  any process version would: core blocks, extension stages, conversions and
  every clip of the colour.
- **Native:** open, dock, close and reload the native DevTools, and each
  process's CPU and memory, in the desktop app.

The top bar's bug button pops the panel out into its own window (in a
browser, the panel's ⧉ button does); Re-dock there puts it back on the side it left. The console is captured only while the extension is enabled, and
disabling it gives the console back untouched.

## Dev module

The **Dev** tab draws every installed extension as a band, the processing
stages it registers as nodes in their phase columns (geometry, decode, noise
reduction, scene-linear, tone map, display adjust, effects, output encode),
and the links between them: the colour chain from core's image through each
stage to display and export, inter-stage values, the resources core hands
each stage, and, for the selected extension, its registrations with core.
Each stage shows what the live develop view does with it: running, not built
this session, left out, overflowed, quarantined or crashed. The live view can
be in any window, popped-out Develop included; Dev reads the newest one.

Drag to pan, wheel to zoom, double-click to fit, click to select and Esc to
clear. The toolbar searches, shows every extension or only those with stages
or problems, widens empty phases and collapses bands. Its panels are an
Extensions list (with Reload for dev-folder extensions), an Inspector for the
selection with each uniform's live value, and the Variables, Pipeline and
Console views. Go to Dev has no default shortcut; bind one under Preferences
▸ Shortcuts. On a Safelight without the live render and extension reads, Dev
still draws the registry and the pipeline.

**Preferences ▸ Developer Tools** points Safelight at a folder of built
extensions to load them without installing them through GitHub. The loaded
extensions appear under Extensions ▸ Dev.

Until Safelight 3.2.0 this was built in. It keeps the built-in panel's id
(`core.devtools`) and shortcut id (`core.devtools.toggle`), so layouts and
rebinds saved before then keep working.

## The dev command

From 1.4.0, Developer Tools adds a `dev` console command, for the Terminal and for a test rig that drives the app through it. Each answer is a few lines of text; add `--json` for the same as JSON, which is also the command's result for `api.commands.run`.

| Command | What it answers |
|---|---|
| `dev health` | ok or PROBLEMS, the version, the GPU, the last frame's time and the memory; errors and warnings since the mark; failed stages, render errors, extensions that failed to start |
| `dev mark` | Start counting `health` and `log --since-mark` from now |
| `dev log [--since-mark] [--level error\|warn\|all] [--grep text] [--limit n]` | What the app logged, a line each |
| `dev ext list [--problems]` | Every extension, on, off or failed |
| `dev ext state <id>` | One extension, with the commands, shortcuts, params and stages it holds |
| `dev ext disable <id>` / `enable <id>` / `reload <id>` | Turn one off or on and wait for it, with what it left behind and the panels that went and came back; `reload` reloads a dev-folder extension from disk, and turns an installed one off and on |
| `dev ext cycle <id> [--times n]` | Off and on again, n times: what it left behind, whether it came back whole, and how the page's stylesheets and elements moved |
| `dev photos` / `dev open <number\|name>` | The project's photos, and open one in Develop, waiting for its first frame |
| `dev module [id]` / `dev panel <id> [show\|hide]` | The module shown and the panels open, or change them |
| `dev wait render\|idle [--timeout ms] [--quiet ms]` | Wait for a frame of the last edit, or until no frame or log line has come for a while |
| `dev stats [--point output\|pre-output\|scene] [--edge n]` | The Develop view as numbers: luma mean, spread and range, the channel means and a 16×16 grid, and how far it moved since the last `stats` |
| `dev rect <canvas\|panel:id\|el:selector\|rect:x,y,w,h>` | A region's box in CSS pixels, to clip a screenshot to |
| `dev stages` | The live program's stages, and the dormant, overflowed and failed ones |
| `dev keys [clashes\|<id>]` | Keys an extension shares with another action, or one extension's shortcuts |
| `dev storage list [prefix]` / `get` / `set` / `remove` | localStorage keys |
| `dev folder [path\|off]` / `dev page` | The dev folder; the page's stylesheets, elements and docked panels |

Turning an extension on or off goes through the list of turned-off extensions every window follows, so it is recorded for this app only and not in the file the `slu` command shares. The develop values themselves are read and set with the Terminal's own `params`, `get` and `set`.

## Languages

From 1.3.0, on Safelight 3.2.11 or newer, the panel, the Dev module and Preferences ▸ Developer Tools follow Safelight's language: English, French, German, Simplified Chinese and Traditional Chinese. The translations are in `locales/`, keyed by the English text. Console output, log levels, code names (stage ids, uniforms, ports) and what Safelight itself reports (pipeline rows, failure logs) stay as they are.

## Development

```bash
npm install
npm run typecheck
npm run build    # dist/index.js, the file Safelight loads
npm test         # vitest; the bundle checks read dist/, so build first
npm run check    # all three, in that order
```

Safelight hands the extension its own React through `api.react`, so the
bundle never includes React. `src/safelight.d.ts` mirrors the part of the
app's extension API the extension uses. The dev-folder loader, the pipeline
description and the variable registry stay in Safelight; the extension reads
them through `api.devtools`, which only this extension's id is given.

The look is core's Tailwind utilities, written out in `src/styles.ts` under
the `sldt-` prefix: `tw("flex px-2 hover:bg-surface-3")` returns the
prefixed classes, and the type refuses a name the sheet doesn't define.

## Licence

GPL-3.0-only with an attribution term (GPL v3 §7b), the same licence as Safelight; see LICENSE. Copyright (C) 2026 Anthony Reimche.
