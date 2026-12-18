// Safelight — founded and principally authored by Anthony Reimche.
// Copyright (C) 2026 Anthony Reimche. Licensed under the GNU GPL v3 with an
// attribution-preservation term (GPL v3 §7b) — see LICENSE. This notice must
// be preserved in derived versions.

// Named parts of the window, for `dev rect`: a rig clips its screenshot to
// one instead of capturing the whole window.

/** A box in CSS pixels from the viewport's top-left corner. */
export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export type Region =
  | { kind: "canvas" }
  | { kind: "panel"; id: string }
  | { kind: "el"; selector: string }
  | { kind: "rect"; rect: Rect };

/** The regions the host finds on the page. */
export type PageRegion = Exclude<Region, { kind: "rect" }>;

export const REGION_FORMS = "canvas | panel:<id> | el:<selector> | rect:x,y,w,h";

export function parseRegion(text: string): Region {
  if (text === "canvas") return { kind: "canvas" };
  const colon = text.indexOf(":");
  const kind = colon < 0 ? "" : text.slice(0, colon);
  const rest = text.slice(colon + 1);
  if (kind === "panel" && rest) return { kind: "panel", id: rest };
  if (kind === "el" && rest) return { kind: "el", selector: rest };
  if (kind === "rect") {
    const n = rest.split(",").map(Number);
    if (n.length === 4 && n.every(Number.isFinite) && n[2] > 0 && n[3] > 0) {
      return { kind: "rect", rect: { x: n[0], y: n[1], width: n[2], height: n[3] } };
    }
  }
  throw new Error(`"${text}" isn't a region: ${REGION_FORMS}.`);
}
