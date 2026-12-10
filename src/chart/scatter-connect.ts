import { css, html, nothing, svg } from 'lit';
import type { SVGTemplateResult, TemplateResult } from 'lit';
import type { CardConfig } from '../types';
import { VIEW_H, VIEW_W } from './frame';
import { dotsPath } from './series-style';

/**
 * Connected scatter: a scatter chart's dots joined in time order, so the path shows how the two
 * readings moved together. Older parts fade, the newest dot is drawn larger, and small arrows can
 * show which way it went.
 */

export interface ConnectOptions {
  connect: boolean;
  arrows: boolean;
}

/** `connect` and `arrows`, both off unless set. Arrows only mean something on a joined path. */
export function connectOptions(raw: CardConfig): ConnectOptions {
  const connect = raw.connect === true;
  return { connect, arrows: connect && raw.arrows === true };
}

/** Readable errors for `connect` and `arrows`. */
export function validateConnect(raw: CardConfig): void {
  for (const k of ['connect', 'arrows'] as const) {
    if (raw[k] !== undefined && typeof raw[k] !== 'boolean') throw new Error(`"${k}" must be true or false`);
  }
}

/** Opacity of the oldest and newest parts of a joined path. */
export const FADE_FROM = 0.2;
export const FADE_TO = 0.9;
/** How many steps the fade is drawn in: one path each, not one element per segment. */
export const FADE_STEPS = 6;

/** One stretch of a joined path, from point `from` to point `to` (both drawn), at one opacity. */
export interface AgeBand {
  from: number;
  to: number;
  opacity: number;
}

/**
 * Split `n` points in time order into at most `steps` stretches, oldest first, each fading in from
 * `FADE_FROM` to `FADE_TO`. Neighbouring stretches share their end point, so the line has no
 * breaks. One point is one stretch at full strength; none is none.
 */
export function ageBands(n: number, steps = FADE_STEPS): AgeBand[] {
  if (n <= 0) return [];
  if (n === 1) return [{ from: 0, to: 0, opacity: FADE_TO }];
  const k = Math.max(1, Math.min(steps, n - 1));
  const out: AgeBand[] = [];
  for (let i = 0; i < k; i++) {
    const from = Math.round((i * (n - 1)) / k);
    const to = Math.round(((i + 1) * (n - 1)) / k);
    const opacity = k === 1 ? FADE_TO : FADE_FROM + ((FADE_TO - FADE_FROM) * i) / (k - 1);
    out.push({ from, to, opacity: Math.round(opacity * 100) / 100 });
  }
  return out;
}

/** The band a segment from point `i` to `i + 1` falls in. */
export function bandOf(bands: AgeBand[], i: number): AgeBand | undefined {
  return bands.find((b) => i >= b.from && i < b.to);
}

/** Arrows drawn per series at most, so a long path stays readable. */
export const MAX_ARROWS = 10;
/** A segment shorter than this (px) is too short to carry an arrow. */
export const MIN_ARROW_PX = 18;

/**
 * Which segments (index of their first point) get an arrow: those at least `minPx` long, spread
 * evenly along the path, at most `max`, always including the newest such segment. `pts` are in px.
 */
export function arrowSegments(
  pts: readonly (readonly [number, number])[],
  max = MAX_ARROWS,
  minPx = MIN_ARROW_PX,
): number[] {
  const long: number[] = [];
  for (let i = 0; i + 1 < pts.length; i++) {
    if (Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]) >= minPx) long.push(i);
  }
  if (long.length <= max) return long;
  const out = new Set<number>();
  const step = (long.length - 1) / (max - 1);
  for (let j = 0; j < max; j++) out.add(long[Math.round(j * step)]);
  return [...out].sort((a, b) => a - b);
}

/** Direction of travel from `a` to `b` in px, in degrees clockwise from pointing right. */
export function headingDeg(a: readonly [number, number], b: readonly [number, number]): number {
  return Math.round((Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI);
}

const pct = (n: number) => `${Math.round(n * 10000) / 100}%`;
const r2 = (n: number) => Math.round(n * 100) / 100;

/** One series' joined path: its dots in time order (view box), colour and dot size. */
export interface ConnectSeries {
  index: number;
  color: string;
  pts: readonly (readonly [number, number])[];
}

/**
 * The joined paths and their dots, faded by age, with the newest dot larger. Drawn in place of
 * the plain dots.
 */
export function connectLines(series: ConnectSeries[], dotSize: number): SVGTemplateResult {
  return svg`${series.map(({ index, color, pts }) => {
    if (pts.length === 0) return nothing;
    const bands = ageBands(pts.length);
    const newest = pts[pts.length - 1];
    return svg`<g class="connect" data-series=${index}>
      ${bands.map(({ from, to, opacity }) => {
        const part = pts.slice(from, to + 1);
        const line =
          part.length > 1
            ? svg`<path class="connect-line" d=${`M${part.map(([x, y]) => `${r2(x)},${r2(y)}`).join('L')}`}
                stroke=${color} style="stroke-opacity:${opacity}"></path>`
            : nothing;
        // Each dot once: a band draws its points but the last, which starts the next band (or is
        // the newest, drawn larger below).
        const dots = part.slice(0, -1);
        return svg`${line}${
          dots.length
            ? svg`<path class="dots connect-dots" d=${dotsPath(dots.map(([x, y]) => [x, y]))} stroke=${color}
                style="stroke-width:${dotSize}px;stroke-opacity:${opacity}"></path>`
            : nothing
        }`;
      })}
      <path class="dots connect-newest" d=${dotsPath([[newest[0], newest[1]]])} stroke=${color}
        style="stroke-width:${r2(dotSize * 1.8)}px"></path>
    </g>`;
  })}`;
}

/**
 * Small arrowheads on the joined paths, pointing the way time ran. Drawn over the plot in px (the
 * plot stretches to fit, so an arrow drawn in it would stretch too), `width` × `height` px.
 */
export function connectArrows(series: ConnectSeries[], width: number, height: number): TemplateResult {
  const toPx = ([x, y]: readonly [number, number]) => [(x / VIEW_W) * width, (y / VIEW_H) * height] as const;
  const arrows = series.flatMap(({ color, pts }) => {
    const bands = ageBands(pts.length);
    const px = pts.map(toPx);
    return arrowSegments(px).map((i) => {
      const a = pts[i];
      const b = pts[i + 1];
      const opacity = bandOf(bands, i)?.opacity ?? FADE_TO;
      return html`<span
        class="connect-arrow"
        style="left:${pct((a[0] + b[0]) / 2 / VIEW_W)};top:${pct((a[1] + b[1]) / 2 / VIEW_H)};background:${color};opacity:${opacity};transform:translate(-50%,-50%) rotate(${headingDeg(px[i], px[i + 1])}deg)"
      ></span>`;
    });
  });
  return arrows.length ? html`<div class="connect-arrows" aria-hidden="true">${arrows}</div>` : html``;
}

export const connectStyles = css`
  .plot .connect-line {
    fill: none;
    stroke-width: 1.5;
    stroke-linejoin: round;
    stroke-linecap: round;
  }
  .plot .connect-newest {
    stroke-opacity: 1;
  }
  .connect-arrows {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .connect-arrow {
    position: absolute;
    width: 8px;
    height: 8px;
    clip-path: polygon(0 0, 100% 50%, 0 100%);
  }
`;
