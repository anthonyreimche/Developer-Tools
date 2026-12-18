// Safelight — founded and principally authored by Anthony Reimche.
// Copyright (C) 2026 Anthony Reimche. Licensed under the GNU GPL v3 with an
// attribution-preservation term (GPL v3 §7b) — see LICENSE. This notice must
// be preserved in derived versions.

// A frame as a few numbers: its luma's mean, spread and range, the mean of
// each channel and a grid of luma means, so "did the render change, and
// where" costs a line of text instead of a screenshot.

import type { CapturePoint, FloatFrame } from "../safelight";

export const GRID = 16;

export interface FrameStats {
  width: number;
  height: number;
  point: CapturePoint;
  luma: { mean: number; sd: number; min: number; max: number };
  rgb: [number, number, number];
  /** GRID rows of GRID luma means, top row first. */
  grid: number[][];
}

/** How far a frame moved from an earlier one, in hundredths of luma. */
export interface StatsChange {
  mean: number;
  /** Cells whose mean moved by at least a hundredth. */
  cells: number;
  most: number;
}

const lumaOf = (r: number, g: number, b: number) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const round3 = (v: number) => Math.round(v * 1000) / 1000;

export function frameStats(frame: FloatFrame): FrameStats {
  const { data, width, height } = frame;
  const sums = Array.from({ length: GRID * GRID }, () => ({ total: 0, n: 0 }));
  let total = 0;
  let squares = 0;
  let min = Infinity;
  let max = -Infinity;
  const rgb: [number, number, number] = [0, 0, 0];
  for (let y = 0; y < height; y++) {
    const row = Math.min(GRID - 1, Math.floor((y * GRID) / height));
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const l = lumaOf(data[i], data[i + 1], data[i + 2]);
      total += l;
      squares += l * l;
      min = Math.min(min, l);
      max = Math.max(max, l);
      rgb[0] += data[i];
      rgb[1] += data[i + 1];
      rgb[2] += data[i + 2];
      const cell = sums[row * GRID + Math.min(GRID - 1, Math.floor((x * GRID) / width))];
      cell.total += l;
      cell.n++;
    }
  }
  const n = width * height;
  const mean = total / n;
  return {
    width,
    height,
    point: frame.point,
    luma: { mean: round3(mean), sd: round3(Math.sqrt(Math.max(0, squares / n - mean * mean))), min: round3(min), max: round3(max) },
    rgb: [round3(rgb[0] / n), round3(rgb[1] / n), round3(rgb[2] / n)],
    grid: Array.from({ length: GRID }, (_, r) =>
      sums.slice(r * GRID, (r + 1) * GRID).map((c) => round3(c.n ? c.total / c.n : 0)),
    ),
  };
}

export function compareStats(before: FrameStats, after: FrameStats): StatsChange {
  let cells = 0;
  let most = 0;
  for (let r = 0; r < GRID; r++) {
    for (let c = 0; c < GRID; c++) {
      const moved = Math.round(Math.abs(after.grid[r][c] - before.grid[r][c]) * 100);
      if (moved >= 1) cells++;
      most = Math.max(most, moved);
    }
  }
  return { mean: round3(after.luma.mean - before.luma.mean), cells, most };
}

/** The grid as rows of two-digit numbers, 00 for black to 99 for white and
 *  over (a value past 1 reads 99 here; the JSON keeps it). */
export function gridLines(grid: readonly (readonly number[])[]): string[] {
  return grid.map((row) => row.map((v) => String(Math.max(0, Math.min(99, Math.round(v * 99)))).padStart(2, "0")).join(" "));
}
