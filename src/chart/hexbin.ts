import { css, html, svg } from 'lit';
import type { SVGTemplateResult, TemplateResult } from 'lit';
import type { CardConfig } from '../types';
import { VIEW_H, VIEW_W } from './frame';

/**
 * Hexbin: a scatter chart's readings counted into hexagons instead of drawn one dot each, each
 * hexagon shaded by how many fall in it. Thousands of readings stay quick to draw and easy to read.
 * Binned in px, so the hexagons are regular whatever the card's shape.
 */

export const DENSITY = ['none', 'hexbin'] as const;
export type Density = (typeof DENSITY)[number];

export const DEFAULT_HEX_SIZE = 10;
export const HEX_LIMITS = [4, 40] as const;

export interface DensityOptions {
  density: Density;
  /** Hexagon radius (centre to corner) in px. */
  hexSize: number;
}

const num = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);

export function densityOptions(raw: CardConfig): DensityOptions {
  return {
    density: raw.density === 'hexbin' ? 'hexbin' : 'none',
    hexSize: num(raw.hex_size) ? raw.hex_size : DEFAULT_HEX_SIZE,
  };
}

/** Readable errors for `density` and `hex_size`. */
export function validateDensity(raw: CardConfig): void {
  if (raw.density !== undefined && !DENSITY.includes(raw.density as Density)) {
    throw new Error(`"density" must be one of: ${DENSITY.join(', ')}`);
  }
  const s = raw.hex_size;
  if (s !== undefined && (!num(s) || s < HEX_LIMITS[0] || s > HEX_LIMITS[1])) {
    throw new Error(`"hex_size" must be a number from ${HEX_LIMITS[0]} to ${HEX_LIMITS[1]}`);
  }
}

/* -------------------------------------------------------------- maths -------------------------------------------------------------- */

const SQRT3 = Math.sqrt(3);

/**
 * The hexagon a point (px) falls in, on a grid of pointy-topped hexagons of radius `r` with one
 * centred on (0, 0) and every other row shifted half a hexagon right: its column, row and centre.
 * Takes the nearest row and the nearest column in it, then, near a row boundary, the nearest
 * hexagon in the row beside it, and keeps whichever centre is closer.
 */
export function hexCell(px: number, py: number, r: number): { col: number; row: number; cx: number; cy: number } {
  const dx = SQRT3 * r;
  const dy = 1.5 * r;
  const at = (row: number) => {
    const col = Math.round(px / dx - (row & 1) / 2);
    const cx = (col + (row & 1) / 2) * dx;
    const cy = row * dy;
    return { col, row, cx, cy, d: (cx - px) ** 2 + (cy - py) ** 2 };
  };
  const fy = py / dy;
  const near = Math.round(fy);
  let best = at(near);
  // Within a third of a row of the boundary, the hexagon in the next row may reach further.
  if (Math.abs(fy - near) * 3 > 1) {
    const other = at(near + (fy < near ? -1 : 1));
    if (other.d < best.d) best = other;
  }
  return { col: best.col, row: best.row, cx: best.cx, cy: best.cy };
}

/** One point to bin: where it is (px) and the two readings behind it. */
export interface BinPoint {
  px: number;
  py: number;
  /** [across, up]: the bottom entity's reading (or the time) and the side one. */
  v: readonly [number, number];
}

/** One hexagon: its cell, centre (px), how many readings, and their range each way. */
export interface HexBin {
  col: number;
  row: number;
  cx: number;
  cy: number;
  count: number;
  x: [number, number];
  y: [number, number];
}

/** Count points into hexagons of radius `r`. Bins come back in the order first met. */
export function hexbin(points: readonly BinPoint[], r: number): HexBin[] {
  const cells = new Map<string, HexBin>();
  for (const { px, py, v } of points) {
    if (!Number.isFinite(px) || !Number.isFinite(py)) continue;
    const c = hexCell(px, py, r);
    const key = `${c.col},${c.row}`;
    const bin = cells.get(key);
    if (bin) {
      bin.count++;
      bin.x = [Math.min(bin.x[0], v[0]), Math.max(bin.x[1], v[0])];
      bin.y = [Math.min(bin.y[0], v[1]), Math.max(bin.y[1], v[1])];
    } else {
      cells.set(key, { ...c, count: 1, x: [v[0], v[0]], y: [v[1], v[1]] });
    }
  }
  return [...cells.values()];
}

/** Fill opacity for a count: by its square root, so a few readings still show next to many. */
export function hexShade(count: number, max: number): number {
  if (max <= 0 || count <= 0) return 0;
  return Math.round((0.15 + 0.85 * Math.sqrt(Math.min(1, count / max))) * 100) / 100;
}

/** The six corners of a pointy-topped hexagon of radius `r` at (cx, cy), all in px. */
export function hexCorners(cx: number, cy: number, r: number): [number, number][] {
  return [0, 1, 2, 3, 4, 5].map((k) => {
    const a = (Math.PI / 3) * k;
    return [cx + r * Math.sin(a), cy - r * Math.cos(a)];
  });
}

/* ------------------------------------------------------------- drawing ------------------------------------------------------------- */

/** One series to bin: its colour and its points, in the plot's view box, with their readings. */
export interface HexSeries {
  /** The series' index in the card's entities. */
  index: number;
  color: string;
  points: { x: number; y: number; v: readonly [number, number] }[];
}

export interface PlacedBin extends HexBin {
  series: number;
  color: string;
}

export interface HexLayer {
  bins: PlacedBin[];
  max: number;
  content: SVGTemplateResult;
  /** The bin under the pointer (fractions of the plot across and down), if any. */
  pick(fx: number, fy: number): number | undefined;
}

const r2 = (n: number) => Math.round(n * 100) / 100;

/**
 * Bin each series into hexagons of radius `r` px on a plot `width` × `height` px, and draw them
 * in the view box, shaded by count (the most crowded hexagon of any series is full strength).
 */
export function hexbinLayer(series: HexSeries[], r: number, width: number, height: number): HexLayer {
  const sx = width / VIEW_W;
  const sy = height / VIEW_H;
  const bins: PlacedBin[] = series.flatMap(({ index, color, points }) =>
    hexbin(
      points.map((p) => ({ px: p.x * sx, py: p.y * sy, v: p.v })),
      r,
    ).map((b) => ({ ...b, series: index, color })),
  );
  const max = bins.reduce((m, b) => Math.max(m, b.count), 0);
  // A hair smaller than the grid, so neighbours read as separate hexagons.
  const drawn = Math.max(1, r - 0.6);
  const content = svg`<g class="hexbins">${bins.map((b) => {
    const d = `M${hexCorners(b.cx, b.cy, drawn)
      .map(([x, y]) => `${r2(x / sx)},${r2(y / sy)}`)
      .join('L')}Z`;
    return svg`<path class="hexbin" d=${d} fill=${b.color} style="fill-opacity:${hexShade(b.count, max)}"></path>`;
  })}</g>`;
  return {
    bins,
    max,
    content,
    pick(fx, fy) {
      const c = hexCell(fx * width, fy * height, r);
      let best: number | undefined;
      bins.forEach((b, i) => {
        if (b.col === c.col && b.row === c.row && (best === undefined || b.count > bins[best].count)) best = i;
      });
      return best;
    },
  };
}

/** Under the chart: "Fewer ▢▢▢▢▢ More readings", in the colour of the first series. */
export function hexLegend(color: string, fewer: string, more: string): TemplateResult {
  const steps = [0.2, 0.4, 0.6, 0.8, 1];
  return html`<div class="hex-legend" aria-hidden="true">
    <span>${fewer}</span>
    <span class="hex-ramp"
      >${steps.map(
        (f) => html`<span class="hex-step" style="background:${color};opacity:${hexShade(f * f * 100, 100)}"></span>`,
      )}</span
    >
    <span>${more}</span>
  </div>`;
}

export const hexStyles = css`
  .plot .hexbin {
    stroke: none;
  }
  .hex-legend {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 8px;
    padding-top: 6px;
    font-size: 0.8125em;
    color: var(--secondary-text-color);
  }
  .hex-ramp {
    display: inline-flex;
    gap: 2px;
  }
  .hex-step {
    width: 12px;
    height: 10px;
    border-radius: 2px;
  }
  .frame.compact .hex-legend {
    padding-top: 2px;
  }
`;
