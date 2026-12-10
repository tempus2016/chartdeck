import { niceStep } from './axes';
import { shade } from './colors';
import type { Summary } from './density';

/**
 * Ridgeline layout maths: each ridge is a density curve (see `density.ts`) standing on its own
 * baseline, the rows stacked so a peak reaches up into the row above by `overlap`.
 */

/** Row pitch in px by how many ridges there are: roomy for a few, tight for many. */
export function rowPitch(count: number, compact: boolean): number {
  const px = count <= 3 ? 48 : count <= 7 ? 28 : count <= 14 ? 20 : 14;
  return Math.round(compact ? px * 0.7 : px);
}

export interface RidgeLayout {
  pitch: number;
  /** A ridge's full height (its peak), in px. */
  peak: number;
  /** Room above the first baseline's row for its peak to reach into. */
  head: number;
  /** The plot's height in px. */
  height: number;
  /** Each ridge's baseline, top to bottom, in px from the plot's top. */
  bases: number[];
}

/**
 * Where each ridge stands: a row `pitch` apart, peaks `pitch × (1 + overlap)` tall, so the first
 * ridge's peak touches the top and each other one reaches `overlap` of a row into the one above.
 */
export function ridgeLayout(count: number, pitch: number, overlap: number): RidgeLayout {
  const o = Math.min(1, Math.max(0, overlap));
  const head = Math.round(pitch * o * 100) / 100;
  const bases = Array.from({ length: count }, (_, i) => head + (i + 1) * pitch);
  return { pitch, peak: pitch * (1 + o), head, height: head + count * pitch, bases };
}

/** The ridge a point `y` px down the plot is in: the row between its baseline and the one above. */
export function ridgeAt(y: number, layout: RidgeLayout): number | undefined {
  const n = layout.bases.length;
  if (n === 0) return undefined;
  const i = Math.floor((y - layout.head) / layout.pitch);
  return Math.min(n - 1, Math.max(0, i));
}

const r2 = (n: number) => Math.round(n * 100) / 100;

/** A ridge's closed outline: along its baseline's ends and up over the curve (`d` 0–1 of `peak`). */
export function ridgePath(
  curve: readonly { x: number; d: number }[],
  x: (v: number) => number,
  base: number,
  peak: number,
): string {
  if (curve.length < 2) return '';
  const top = curve.map((p) => `L${r2(x(p.x))},${r2(base - p.d * peak)}`).join('');
  return `M${r2(x(curve[0].x))},${r2(base)}${top}L${r2(x(curve[curve.length - 1].x))},${r2(base)}Z`;
}

/** The curve's height (0–1) at `v`, straight between its points; 0 outside it. */
export function curveAt(curve: readonly { x: number; d: number }[], v: number): number {
  if (curve.length === 0 || v < curve[0].x || v > curve[curve.length - 1].x) return 0;
  let j = 0;
  while (j < curve.length - 2 && curve[j + 1].x < v) j++;
  const a = curve[j];
  const b = curve[j + 1] ?? a;
  return b.x === a.x ? a.d : a.d + ((b.d - a.d) * (v - a.x)) / (b.x - a.x);
}

/** Rows tighter than this (px) can't each hold a name: only every n-th is named. */
const NAME_PX = 14;

/**
 * Whether ridge `i` of `count` gets a name beside it: all of them when rows are tall enough,
 * else every n-th counting up from the newest (bottom) one, plus the highlighted one.
 */
export function namedRow(i: number, count: number, pitch: number, lit = -1): boolean {
  const every = Math.max(1, Math.ceil(NAME_PX / pitch));
  return i === lit || (count - 1 - i) % every === 0;
}

export const HIGHLIGHTS = ['none', 'max', 'min'] as const;
export type Highlight = (typeof HIGHLIGHTS)[number];

/** The ridge with the highest (or lowest) median, or -1 for none (or nothing to compare). */
export function highlightIndex(summaries: readonly (Summary | undefined)[], mode: Highlight): number {
  if (mode === 'none') return -1;
  let best = -1;
  for (let i = 0; i < summaries.length; i++) {
    const s = summaries[i];
    if (!s) continue;
    const b = best < 0 ? undefined : summaries[best];
    if (!b || (mode === 'max' ? s.median > b.median : s.median < b.median)) best = i;
  }
  return summaries.filter((s) => s).length > 1 ? best : -1;
}

/**
 * Ridge `i` of `count` split by period: the series colour mixed into the card's background, from
 * 45 % for the oldest (top) to the full colour for the newest, so time reads as depth.
 */
export function periodShade(color: string, i: number, count: number): string {
  if (count <= 1 || i >= count - 1) return color;
  return shade(color, 45 + (55 * i) / (count - 1));
}

/**
 * Round values for the value axis inside `lo`–`hi`: about `count` of them, the step halved (and
 * halved again) until at least three fit.
 */
export function valueTicks(lo: number, hi: number, count: number): { step: number; ticks: number[] } {
  const span = hi - lo;
  if (!(span > 0) || !Number.isFinite(span)) return { step: 1, ticks: Number.isFinite(lo) ? [lo] : [] };
  let n = Math.max(2, count);
  let step = niceStep(span, n);
  let ticks: number[] = [];
  for (let tries = 0; tries < 4; tries++) {
    ticks = [];
    for (let v = Math.ceil(lo / step - 1e-9) * step; v <= hi + step * 1e-9; v += step) {
      ticks.push(Number(v.toPrecision(12)));
    }
    if (ticks.length >= 3) break;
    n *= 2;
    step = niceStep(span, n);
  }
  return { step, ticks };
}
