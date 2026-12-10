import type { Point } from '../history/types';
import { shade } from './colors';

/**
 * Horizon chart maths. Each row is one series' distance from a baseline, folded into bands
 * (`layers`) of `step` each: the part of the reading within the first step fills the first band,
 * the next step the second, and so on, all drawn up from the row's bottom edge and overlaid,
 * darkest on top. Readings above the baseline use one colour and those below another, so a
 * row only `layers` times shorter than a line chart still tells how far off each moment was.
 */

/** A reading as its distance from the baseline; `d: null` is a gap. */
export interface Deviation {
  t: number;
  d: number | null;
}

/** One band's fill along a run of readings: each time with how full the band is there (0–1). */
export type BandRun = [number, number][];

/** Both sides of a row: per band (0 = nearest the baseline), the runs to fill. */
export interface FoldedRow {
  above: BandRun[][];
  below: BandRun[][];
}

/**
 * A series' readings as distances from `baseline`. A grouped value (it has an `end`) holds flat
 * from its start to its end, so a single group still draws, and a missing value is a gap.
 */
export function rowDeviations(points: readonly Point[], baseline: number): Deviation[] {
  const out: Deviation[] = [];
  for (const p of points) {
    const d = p.v === null || !Number.isFinite(p.v) ? null : p.v - baseline;
    out.push({ t: p.t, d });
    if (p.end !== undefined && d !== null && p.end > p.t) out.push({ t: p.end, d });
  }
  return out;
}

/** Round up to two significant figures (1.234 → 1.3, 0.0456 → 0.046, 123 → 130). */
export function ceilTwoFigures(n: number): number {
  if (!(n > 0) || !Number.isFinite(n)) return n;
  const scale = 10 ** (1 - Math.floor(Math.log10(n)));
  return Number((Math.ceil(n * scale - 1e-9) / scale).toPrecision(12));
}

/**
 * The value each band covers, the same for every row so a shade means the same distance
 * everywhere: `step` when set, else the largest distance in any row split into `layers`, rounded
 * up to two figures (so the outer band still holds the furthest reading). With nothing to measure,
 * 1.
 */
export function horizonStep(rows: readonly Deviation[][], layers: number, step?: number): number {
  if (step !== undefined && step > 0 && Number.isFinite(step)) return step;
  let most = 0;
  for (const row of rows) for (const p of row) if (p.d !== null && Math.abs(p.d) > most) most = Math.abs(p.d);
  if (!(most > 0) || !Number.isFinite(most)) return 1;
  return ceilTwoFigures(most / Math.max(1, layers));
}

/** Decimals a number is written with, at most 4 (1.5 → 1, 0.046 → 3, 130 → 0). */
export function decimalsOf(n: number): number {
  const text = String(n);
  if (text.includes('e')) return 0;
  const dot = text.indexOf('.');
  return dot < 0 ? 0 : Math.min(4, text.length - dot - 1);
}

/**
 * Runs of readings with a point added wherever a straight segment crosses the baseline or a band
 * edge (± k × step for k up to `layers`). Between two neighbours a band's fill is then a straight
 * line too, so clamping each band stays exact instead of cutting the corner at a kink. A gap
 * ends a run.
 */
export function crossings(points: readonly Deviation[], step: number, layers: number): { t: number; d: number }[][] {
  const runs: { t: number; d: number }[][] = [];
  let run: { t: number; d: number }[] = [];
  let prev: { t: number; d: number } | undefined;
  for (const p of points) {
    if (p.d === null) {
      if (run.length) runs.push(run);
      run = [];
      prev = undefined;
      continue;
    }
    const cur = { t: p.t, d: p.d };
    if (prev && prev.d !== cur.d) {
      const lo = Math.min(prev.d, cur.d);
      const hi = Math.max(prev.d, cur.d);
      const levels: number[] = [];
      for (let k = -layers; k <= layers; k++) {
        const level = k * step;
        if (level > lo && level < hi) levels.push(level);
      }
      if (cur.d < prev.d) levels.reverse();
      for (const level of levels) {
        const f = (level - prev.d) / (cur.d - prev.d);
        run.push({ t: prev.t + f * (cur.t - prev.t), d: level });
      }
    }
    run.push(cur);
    prev = cur;
  }
  if (run.length) runs.push(run);
  return runs;
}

const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

/**
 * A row folded into bands: for each side (above, below) and band `l`, how full the band is at
 * each time, (side × d − l × step) / step held to 0–1. Readings past `layers` steps fill every
 * band. Runs that leave a band empty are left out.
 */
export function foldRow(points: readonly Deviation[], step: number, layers: number): FoldedRow {
  const runs = crossings(points, step, layers);
  const side = (sign: 1 | -1): BandRun[][] =>
    Array.from({ length: layers }, (_, l) =>
      runs
        .map((run): BandRun => run.map((p) => [p.t, clamp01((sign * p.d - l * step) / step)]))
        .filter((run) => run.length > 1 && run.some(([, f]) => f > 0)),
    );
  return { above: side(1), below: side(-1) };
}

const r2 = (n: number) => Math.round(n * 100) / 100;

/**
 * One band's outline in a row `height` tall whose bottom edge is at `bottom`: up from the edge at
 * the run's start, along its fill, and back down at its end.
 */
export function bandPath(runs: readonly BandRun[], x: (t: number) => number, bottom: number, height: number): string {
  return runs
    .map((run) => {
      const pts = run.map(([t, f]) => `L${r2(x(t))},${r2(bottom - f * height)}`).join('');
      return `M${r2(x(run[0][0]))},${r2(bottom)}${pts}L${r2(x(run[run.length - 1][0]))},${r2(bottom)}Z`;
    })
    .join('');
}

/**
 * Band `l`'s shade: the colour mixed into the card's background, palest nearest the baseline and
 * the full colour for the outer band, so the same shades read in light and dark themes.
 */
export function bandShade(color: string, l: number, layers: number): string {
  if (layers <= 1 || l >= layers - 1) return color;
  return shade(color, 30 + (70 * l) / (layers - 1));
}

/**
 * The value a series read at `t`: the last reading at or before it (a sensor holds its value until
 * it changes), the group `t` falls in when grouped, or null in a gap or before the first.
 */
export function heldValue(points: readonly Point[], t: number): number | null {
  let lo = 0;
  let hi = points.length - 1;
  let at = -1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (points[mid].t <= t) {
      at = mid;
      lo = mid + 1;
    } else hi = mid - 1;
  }
  if (at < 0) return null;
  const p = points[at];
  if (p.end !== undefined && t > p.end) return null;
  return p.v === null || !Number.isFinite(p.v) ? null : p.v;
}
