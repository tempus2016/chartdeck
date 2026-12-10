/**
 * Pareto maths: the entities' values largest first, the running total as a share of the whole,
 * and which leading columns it takes to reach a threshold (the "vital few"). Pure, so the chart
 * only places what this works out.
 */

/** The threshold a Pareto chart marks when none is set: the 80 of the 80/20 rule. */
export const PARETO_THRESHOLD = 80;
/** The fewest columns `max_bars` may ask for: one entity and Other. */
export const MIN_PARETO_BARS = 2;

export interface ParetoInput {
  /** Index into the chart's items. */
  index: number;
  /** Its current value; null when it has none (unavailable, missing, not a number). */
  value: number | null;
}

export interface ParetoBar {
  /** Index into the chart's items; none for the Other column. */
  index?: number;
  /** The items folded into Other, largest first (Other only). */
  members?: number[];
  value: number;
  /** This column's share of the total, 0…1. */
  share: number;
  /** The running total up to and including this column, as a share of the total, 0…1. */
  running: number;
  /** Among the fewest leading columns that reach the threshold. */
  highlighted: boolean;
}

export interface Pareto {
  bars: ParetoBar[];
  total: number;
  /** Items left out: no value, or below zero (a share of a total cannot be negative). */
  dropped: number[];
  /** How many entities the chart counts (Other's members included). */
  counted: number;
  /** How many of those are in highlighted columns. */
  vital: number;
  /** The highlighted columns' share of the total, 0…1. */
  vitalShare: number;
}

/**
 * The columns of a Pareto chart. Values are sorted largest first (ties keep their listed order);
 * with `maxBars`, the smallest are folded into one Other column, always last, so there are at
 * most that many columns. A column is highlighted while the running total before it is still
 * below `threshold` percent: the fewest leading columns whose total reaches it. A threshold of 0
 * highlights every named column. Other is never highlighted: it stands for the many small ones, so
 * when the named columns fall short of the threshold the summary says so rather than counting
 * Other's members as "the few". A total of zero gives every column a share of zero.
 */
export function pareto(inputs: readonly ParetoInput[], threshold = PARETO_THRESHOLD, maxBars?: number): Pareto {
  const dropped: number[] = [];
  const kept: { index: number; value: number }[] = [];
  for (const input of inputs) {
    const v = input.value;
    if (v === null || !Number.isFinite(v) || v < 0) dropped.push(input.index);
    else kept.push({ index: input.index, value: v });
  }
  kept.sort((a, b) => b.value - a.value || a.index - b.index);
  const total = kept.reduce((sum, k) => sum + k.value, 0);
  const share = (v: number) => (total > 0 ? v / total : 0);
  const limit = maxBars !== undefined && maxBars >= MIN_PARETO_BARS ? Math.floor(maxBars) : Infinity;
  const own = kept.length > limit ? kept.slice(0, limit - 1) : kept;
  const rest = kept.length > limit ? kept.slice(limit - 1) : [];
  const columns: Omit<ParetoBar, 'running' | 'highlighted' | 'share'>[] = own.map((k) => ({
    index: k.index,
    value: k.value,
  }));
  if (rest.length) {
    columns.push({ members: rest.map((k) => k.index), value: rest.reduce((sum, k) => sum + k.value, 0) });
  }
  const cut = threshold / 100;
  let before = 0;
  let vital = 0;
  let vitalValue = 0;
  const bars = columns.map((c): ParetoBar => {
    // Other is the many small ones by definition: never among the few.
    const highlighted = !c.members && (threshold <= 0 || (total > 0 && before < cut - 1e-9));
    const s = share(c.value);
    before += s;
    if (highlighted) {
      vital += c.members?.length ?? 1;
      vitalValue += c.value;
    }
    return { ...c, share: s, running: Math.min(1, before), highlighted };
  });
  return { bars, total, dropped, counted: kept.length, vital, vitalShare: share(vitalValue) };
}

/** A column slot at least this wide (px) has its name level under it; narrower ones tilt. */
export const LEVEL_LABEL_PX = 44;

/** How the names under the columns read: level with an ellipsis, or tilted to fit more text. */
export function labelMode(slotPx: number): 'level' | 'tilted' {
  return slotPx >= LEVEL_LABEL_PX ? 'level' : 'tilted';
}

/** Which column a pointer at `fraction` (0…1) across the plot is over, for `count` columns. */
export function columnAt(fraction: number, count: number): number | undefined {
  if (count <= 0 || !Number.isFinite(fraction)) return undefined;
  return Math.min(count - 1, Math.max(0, Math.floor(fraction * count)));
}

/** "80 %" or "72.5 %": a share (0…1) as a percentage, whole unless that hides a difference. */
export function percentText(share: number, format: (n: number, decimals: number) => string): string {
  const pct = share * 100;
  const whole = Math.round(pct);
  const decimals = Math.abs(pct - whole) < 0.05 || pct >= 10 ? 0 : 1;
  return `${format(decimals ? Math.round(pct * 10) / 10 : whole, decimals)} %`;
}
