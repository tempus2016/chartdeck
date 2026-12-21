import { shortDisplay } from '../resolve';
import type { ResolvedEntity } from '../resolve';
import type { HomeAssistant } from '../types';

/** Angles are in radians, measured clockwise from 12 o'clock, as a compass reads. */

const TAU = Math.PI * 2;

/** The point at radius `r` and `angle` from the centre (0, 0), in SVG coordinates (y down). */
export function polar(r: number, angle: number): [number, number] {
  return [round(r * Math.sin(angle)), round(-r * Math.cos(angle))];
}

function round(n: number): number {
  return Math.round(n * 100) / 100 || 0;
}

/**
 * The SVG path of a ring sector from `a0` to `a1` between radii `r0` (inner) and `r1` (outer).
 * An inner radius of 0 makes a pie wedge; a span of a full turn makes a whole ring (or disc).
 */
export function sectorPath(r0: number, r1: number, a0: number, a1: number): string {
  if (r1 <= 0 || a1 <= a0) return '';
  const inner = Math.max(0, r0);
  // Points round to 0.01, so a gap smaller than that at the outer edge would put both ends of
  // the arc on one point, and SVG draws nothing: draw that slice (99.999 % of a pie) as a full turn.
  if ((TAU - (a1 - a0)) * r1 < 0.01) {
    // A full turn: two half arcs each way, since one arc can't start and end on the same point.
    const ring = (r: number, sweep: 0 | 1) => {
      const [x0, y0] = polar(r, 0);
      const [x1, y1] = polar(r, Math.PI);
      return `M${x0} ${y0}A${r} ${r} 0 1 ${sweep} ${x1} ${y1}A${r} ${r} 0 1 ${sweep} ${x0} ${y0}Z`;
    };
    return inner > 0 ? `${ring(r1, 1)}${ring(inner, 0)}` : ring(r1, 1);
  }
  const large = a1 - a0 > Math.PI ? 1 : 0;
  const [ox0, oy0] = polar(r1, a0);
  const [ox1, oy1] = polar(r1, a1);
  const outer = `M${ox0} ${oy0}A${r1} ${r1} 0 ${large} 1 ${ox1} ${oy1}`;
  if (inner === 0) return `${outer}L0 0Z`;
  const [ix1, iy1] = polar(inner, a1);
  const [ix0, iy0] = polar(inner, a0);
  return `${outer}L${ix1} ${iy1}A${inner} ${inner} 0 ${large} 0 ${ix0} ${iy0}Z`;
}

/** The angle of spoke `i` of `n` evenly spaced round a circle, the first straight up. */
export function axisAngle(i: number, n: number): number {
  return n > 0 ? (i * TAU) / n : 0;
}

/** `points` as an SVG polygon `points` attribute. */
export function polygonPoints(points: [number, number][]): string {
  return points.map(([x, y]) => `${x},${y}`).join(' ');
}

/**
 * Where a label at `angle` should hang from its anchor point: text left of the centre line ends
 * at the point, right of it starts there, and on the line itself it is centred.
 */
export function labelAnchor(angle: number): 'start' | 'middle' | 'end' {
  const x = Math.sin(angle);
  if (Math.abs(x) < 0.2) return 'middle';
  return x > 0 ? 'start' : 'end';
}

/**
 * Room, in view units, a label at `x` anchored `anchor` has inside a view box ±`halfW` wide, plus
 * the card's padding beyond it (about 8 units), which a label may use.
 */
export function labelRoom(x: number, anchor: 'start' | 'middle' | 'end', halfW: number): number {
  const right = halfW - x + 8;
  const left = x + halfW + 8;
  const room = anchor === 'start' ? right : anchor === 'end' ? left : 2 * Math.min(left, right);
  return Math.max(0, room);
}

/** Wide characters (CJK, Hangul, full-width forms, emoji) take about a full em; others under half. */
const WIDE =
  /[\u1100-\u115F\u2E80-\uA4CF\uAC00-\uD7A3\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFF60\uFFE0-\uFFE6]|\p{Extended_Pictographic}/u;

/** Intl.Segmenter, typed here: the card targets ES2021, whose lib doesn't declare it. */
type Segmenter = new (
  locale: undefined,
  options: { granularity: 'grapheme' },
) => { segment(text: string): Iterable<{ segment: string }> };

function graphemes(text: string): string[] {
  const Seg = (Intl as unknown as { Segmenter?: Segmenter }).Segmenter;
  return Seg ? [...new Seg(undefined, { granularity: 'grapheme' }).segment(text)].map((s) => s.segment) : [...text];
}

let measurer: CanvasRenderingContext2D | null | undefined;

/** Width of `text` at `size` px in the theme's usual font: measured where a canvas can, else estimated. */
function textWidth(text: string, size: number): number {
  if (measurer === undefined) {
    try {
      measurer = typeof document === 'undefined' ? null : document.createElement('canvas').getContext('2d');
    } catch {
      measurer = null;
    }
  }
  if (measurer) {
    measurer.font = `${size}px Roboto, Noto, sans-serif`;
    return measurer.measureText(text).width;
  }
  return graphemes(text).reduce((w, g) => w + (WIDE.test(g) ? 1 : 0.45) * size, 0);
}

/**
 * `text` cut short with an ellipsis so it fits `room` view units at `size` px; whole when it fits.
 * Never splits an emoji or accent.
 */
export function fitLabel(text: string, room: number, size: number): string {
  if (textWidth(text, size) <= room) return text;
  const parts = graphemes(text);
  // The longest start that fits with the ellipsis, found by halving.
  let lo = 0;
  let hi = parts.length;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (textWidth(`${parts.slice(0, mid).join('')}…`, size) <= room) lo = mid;
    else hi = mid - 1;
  }
  return `${parts.slice(0, lo).join('').trimEnd()}…`;
}

/** An entity's reading for a label with `room` view units: whole, else shortened (4.8T B), else cut. */
export function fitValue(e: ResolvedEntity, room: number, size: number, hass: HomeAssistant | undefined): string {
  if (fitLabel(e.display, room, size) === e.display) return e.display;
  return fitLabel(shortDisplay(e, hass, 10), room, size);
}
