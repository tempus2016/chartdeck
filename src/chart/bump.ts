/**
 * Bump chart maths: each period's ranking of the entities, the table of ranks across periods,
 * and the S-curves joining one entity's ranks. Pure, so the chart only places what this works out.
 */

/** Which end ranks first: the highest value (the biggest user) or the lowest (the coolest room). */
export const BUMP_RANKS = ['highest', 'lowest'] as const;
export type BumpRank = (typeof BUMP_RANKS)[number];

/** Grouping choices a bump chart offers: `auto` picks one for the span. A bump chart needs periods, so no `none`. */
export const BUMP_GROUPS = ['auto', 'hour', 'day', 'week', 'month'] as const;

export interface PeriodRanks {
  /** Competition rank per entity (ties share the better number: 1, 2, 2, 4); null with no value. */
  rank: (number | null)[];
  /** Row per entity, 1 at the top: unique, ties split in listed order; null with no value. */
  slot: (number | null)[];
}

/**
 * Rank one period's values. Ties share a rank (competition ranking: 1, 2, 2, 4) but each entity
 * still gets a row of its own, in listed order, so tied lines sit side by side, not on top of
 * each other. An entity with no value has neither.
 */
export function rankPeriod(values: readonly (number | null)[], rankBy: BumpRank = 'highest'): PeriodRanks {
  const known = values
    .map((v, i) => ({ v, i }))
    .filter((x): x is { v: number; i: number } => x.v !== null && Number.isFinite(x.v));
  const sign = rankBy === 'highest' ? -1 : 1;
  known.sort((a, b) => sign * (a.v - b.v) || a.i - b.i);
  const rank: (number | null)[] = values.map(() => null);
  const slot: (number | null)[] = values.map(() => null);
  known.forEach((x, k) => {
    slot[x.i] = k + 1;
    rank[x.i] = k > 0 && known[k - 1].v === x.v ? rank[known[k - 1].i] : k + 1;
  });
  return { rank, slot };
}

export interface BumpTable {
  /** Indices into the input periods that are drawn: leading and trailing periods nobody has a value in are dropped. */
  periods: number[];
  /** Per entity, per drawn period: rank and row (null with no value). */
  ranks: (number | null)[][];
  slots: (number | null)[][];
  /** Per entity, per drawn period: the value it was ranked by. */
  values: (number | null)[][];
  /** Rows the plot needs: the most entities ranked in any one period. */
  rows: number;
}

/**
 * Rank every period. `series[e][p]` is entity e's value in period p (every series has one value
 * per period). Periods at either end with no value for anyone are trimmed (a calendar span that
 * runs to the end of today, a meter that only started reporting); gaps in the middle stay, as a
 * break in the lines.
 */
export function bumpTable(series: readonly (readonly (number | null)[])[], rankBy: BumpRank = 'highest'): BumpTable {
  const count = Math.max(0, ...series.map((s) => s.length));
  const has = (p: number) => series.some((s) => s[p] !== null && s[p] !== undefined && Number.isFinite(s[p]));
  let first = 0;
  while (first < count && !has(first)) first++;
  let last = count - 1;
  while (last >= first && !has(last)) last--;
  const periods: number[] = [];
  for (let p = first; p <= last; p++) periods.push(p);
  const ranks: (number | null)[][] = series.map(() => []);
  const slots: (number | null)[][] = series.map(() => []);
  const values: (number | null)[][] = series.map(() => []);
  let rows = 0;
  for (const p of periods) {
    const column = series.map((s) => {
      const v = s[p];
      return v === undefined || v === null || !Number.isFinite(v) ? null : v;
    });
    const ranked = rankPeriod(column, rankBy);
    rows = Math.max(rows, column.filter((v) => v !== null).length);
    series.forEach((_, e) => {
      ranks[e].push(ranked.rank[e]);
      slots[e].push(ranked.slot[e]);
      values[e].push(column[e]);
    });
  }
  return { periods, ranks, slots, values, rows };
}

export interface XY {
  x: number;
  y: number;
}

/**
 * SVG path data joining one entity's points with S-curves: each step a cubic with both control
 * points at the middle x, so the line leaves and arrives level. A null breaks the line; a point
 * on its own (no neighbour either side) is left to its dot.
 */
export function bumpPath(points: readonly (XY | null)[]): string {
  const f = (n: number) => Number(n.toFixed(2));
  const runs: XY[][] = [];
  let run: XY[] = [];
  for (const p of points) {
    if (p) run.push(p);
    else if (run.length) {
      runs.push(run);
      run = [];
    }
  }
  if (run.length) runs.push(run);
  return runs
    .filter((r) => r.length > 1)
    .map((r) =>
      r
        .map((p, i) => {
          if (i === 0) return `M${f(p.x)} ${f(p.y)}`;
          const mx = f((r[i - 1].x + p.x) / 2);
          return `C${mx} ${f(r[i - 1].y)} ${mx} ${f(p.y)} ${f(p.x)} ${f(p.y)}`;
        })
        .join(' '),
    )
    .join(' ');
}

/** Every how-many-th period gets a label, so labels at least `minPx` apart fit in `px`. */
export function labelStep(count: number, px: number, minPx: number): number {
  if (count <= 1 || !(px > 0)) return 1;
  const gap = px / (count - 1);
  return Math.max(1, Math.ceil(minPx / gap));
}

/** The period index nearest to `fraction` (0…1) across a plot whose periods sit at `(i + 0.5) / count`. */
export function periodAt(fraction: number, count: number): number | undefined {
  if (count <= 0 || !Number.isFinite(fraction)) return undefined;
  return Math.min(count - 1, Math.max(0, Math.floor(fraction * count)));
}
