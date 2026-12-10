/**
 * Maths for the diverging bars chart: bars that grow either way from a centre value (a set point,
 * zero, another entity), and the population-pyramid layout where two sides grow out from the
 * middle. Pure functions only.
 */
import { extentOf, withZero } from './compare';

export const DIVERGING_SORT = ['none', 'value', 'difference'] as const;
export type DivergingSort = (typeof DIVERGING_SORT)[number];

/** One diverging bar, as fractions (0–1) across the plot. */
export interface DivergingBar {
  /** Value minus the centre; null without a value. */
  diff: number | null;
  /** Left and right ends of the bar; equal for a bar with no length (or no value). */
  from: number;
  to: number;
}

export interface DivergingLayout {
  /** Where the centre line sits across the plot (0–1). */
  zero: number;
  bars: DivergingBar[];
}

/**
 * Lay out bars for `values` around `center`. The plot covers every difference and always the
 * centre itself, so when everything is above the centre the line sits at the left edge, and
 * when nothing differs (or nothing has a value) it sits in the middle.
 */
export function divergingLayout(values: (number | null)[], center: number): DivergingLayout {
  const diffs = values.map((v) => (v === null || !Number.isFinite(v) ? null : v - center));
  const span = extentOf(diffs);
  const [lo, hi] = span ? withZero(span) : [0, 0];
  if (hi === lo) {
    return { zero: 0.5, bars: diffs.map((diff) => ({ diff, from: 0.5, to: 0.5 })) };
  }
  const at = (d: number) => (d - lo) / (hi - lo);
  const zero = at(0);
  return {
    zero,
    bars: diffs.map((diff) => {
      if (diff === null) return { diff, from: zero, to: zero };
      const end = at(diff);
      return { diff, from: Math.min(zero, end), to: Math.max(zero, end) };
    }),
  };
}

/**
 * The order to draw rows in, as indexes into `values`: as listed (`none`), highest value first
 * (`value`), or furthest from the centre either way first (`difference`). Rows without a value go
 * last; ties keep the order they were listed in.
 */
export function divergingOrder(values: (number | null)[], center: number, sort: DivergingSort): number[] {
  const order = values.map((_, i) => i);
  if (sort === 'none') return order;
  const key = (v: number | null) => (v === null ? -Infinity : sort === 'value' ? v : Math.abs(v - center));
  return order.sort((a, b) => key(values[b]) - key(values[a]) || a - b);
}

/** Where the caption under the centre line goes: under it, or pinned to an edge when close to one. */
export function captionAlign(zero: number): 'start' | 'middle' | 'end' {
  return zero <= 0.15 ? 'start' : zero >= 0.85 ? 'end' : 'middle';
}

export type PyramidSide = 'left' | 'right';

/** One entity for the pyramid, in listed order. */
export interface PyramidInput {
  /** Index into the chart's items. */
  index: number;
  /** Row name; '' for the one shared unnamed row. */
  group: string;
  /** Its own side, or undefined to alternate. */
  side?: PyramidSide;
  value: number | null;
}

/** A bar on one side, as fractions (0–1) of that side's width, from the middle outwards. */
export interface PyramidSegment {
  index: number;
  from: number;
  to: number;
  /** Its size (|value|), or null without a value. */
  size: number | null;
}

export interface PyramidRow {
  group: string;
  left: PyramidSegment[];
  right: PyramidSegment[];
  /** Totals of each side's sizes; null when no entity on that side has a value. */
  leftTotal: number | null;
  rightTotal: number | null;
}

export interface PyramidLayout {
  rows: PyramidRow[];
  /** The largest side total: both sides share this scale, so they compare fairly. */
  max: number;
}

/**
 * Rows from the entities: those sharing a group share a row, in the order the groups first
 * appear. Each goes on its own side, or alternates left, right, left… within its row (only those
 * without a side of their own take turns). Several on one side stack outwards. A bar's size is
 * the value's size, so an export reported as a negative number draws the same as a positive one.
 */
export function pyramidLayout(inputs: PyramidInput[]): PyramidLayout {
  const rows = new Map<string, PyramidRow>();
  const seen = new Map<string, number>();
  for (const input of inputs) {
    let row = rows.get(input.group);
    if (!row) {
      row = { group: input.group, left: [], right: [], leftTotal: null, rightTotal: null };
      rows.set(input.group, row);
    }
    // Only entities without a side of their own take turns.
    const n = seen.get(input.group) ?? 0;
    const side = input.side ?? (n % 2 === 0 ? 'left' : 'right');
    if (!input.side) seen.set(input.group, n + 1);
    const size = input.value === null || !Number.isFinite(input.value) ? null : Math.abs(input.value);
    const list = side === 'left' ? row.left : row.right;
    list.push({ index: input.index, from: 0, to: 0, size });
    if (size !== null) {
      if (side === 'left') row.leftTotal = (row.leftTotal ?? 0) + size;
      else row.rightTotal = (row.rightTotal ?? 0) + size;
    }
  }
  const list = [...rows.values()];
  const max = Math.max(0, ...list.flatMap((r) => [r.leftTotal ?? 0, r.rightTotal ?? 0]));
  for (const row of list) {
    for (const side of [row.left, row.right]) {
      let at = 0;
      for (const seg of side) {
        seg.from = max > 0 ? at / max : 0;
        at += seg.size ?? 0;
        seg.to = max > 0 ? at / max : 0;
      }
    }
  }
  return { rows: list, max };
}

/** Pyramid rows in order: as listed, or (`value`) the largest total of both sides first. */
export function pyramidOrder(rows: PyramidRow[], sort: DivergingSort): PyramidRow[] {
  if (sort === 'none') return rows;
  const total = (r: PyramidRow) =>
    r.leftTotal === null && r.rightTotal === null ? -Infinity : (r.leftTotal ?? 0) + (r.rightTotal ?? 0);
  return rows
    .map((row, i) => ({ row, i }))
    .sort((a, b) => total(b.row) - total(a.row) || a.i - b.i)
    .map(({ row }) => row);
}

/** Room for value labels, roughly, in px: 6.6 px a character plus a small gap. No measuring. */
export function labelRoom(texts: string[]): number {
  const longest = Math.max(0, ...texts.map((t) => t.length));
  return longest ? Math.ceil(longest * 6.6) + 6 : 0;
}
