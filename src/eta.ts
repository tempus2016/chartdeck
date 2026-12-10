import { css, html, nothing } from 'lit';
import type { TemplateResult } from 'lit';
import { hour12Of, timeZoneOf } from './chart/axes';
import { formatNumber, withUnit } from './format';
import { loadHistory } from './history/fetch';
import { parseWindow } from './history/transform-derivative';
import type { Point } from './history/types';
import { localize } from './localize';
import type { ResolvedEntity } from './resolve';
import type { HomeAssistant, Limit, StyleName } from './types';
import { convertPoints } from './units';

/*
 * Time to full / empty on the value styles: how fast the value has moved over the last `rate`
 * (a window such as 30min, read from the recorder's history), and when, at that pace, it reaches
 * full (the maximum), empty (the minimum) or a level of the card's choosing. Shown as one small
 * line: "Full at 14:40", "Empty in 1 hr 50 min", "Empty around 3 Feb" when it is days away.
 *
 * The pace is the least-squares slope through the window's readings (the one held when the window
 * opened counts from its start) and the current value now, so one noisy reading moves it little.
 * It is hidden while the value holds steady (less than half a shown step over the whole window),
 * while it moves away from where it is heading, once it is there, and when it is over a year off.
 *
 * What is loaded is kept per entity and window for every card on the page and loaded again on the
 * next draw once a quarter of the window has passed (1 to 30 minutes). Between loads the current
 * state is added at the present, so a reading that has just come in counts at once.
 */

/** The styles that can show it: every one that draws a single value against its limits. */
export const ETA_STYLES: StyleName[] = ['bar', 'thin', 'segmented', 'tank', 'battery', 'ring', 'arc', 'needle'];

export const ETA_FORMATS = ['duration', 'time'] as const;
export type EtaFormat = (typeof ETA_FORMATS)[number];

/** The rate's window when the card sets none. */
export const DEFAULT_ETA_RATE = '1h';
/** Windows the editor offers (any other up to 7 days can be typed). */
export const ETA_RATES = ['15min', '30min', '1h', '3h', '6h', '12h', '1d', '3d', '7d'];

export interface EtaOptions {
  /** The window the rate is measured over, as written, and in ms. */
  rate: string;
  windowMs: number;
  format: EtaFormat;
  /** The level to reach; unset, full when rising and empty when falling. */
  target?: Limit;
}

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
/** Further off than this, the line is left out: the pace says nothing useful that far ahead. */
export const MAX_ETA_MS = 366 * DAY;

/** Read and check a card's `eta`. Undefined when it is off. Throws a readable Error. */
export function parseEtaOptions(raw: unknown): EtaOptions | undefined {
  if (raw === undefined || raw === null || raw === false) return undefined;
  if (raw === true) raw = {};
  if (typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error('"eta" must be true, false, or options (rate, target, format)');
  }
  const o = raw as Record<string, unknown>;
  const rate = o.rate === undefined || o.rate === null || o.rate === '' ? DEFAULT_ETA_RATE : o.rate;
  const windowMs = parseWindow(rate);
  if (windowMs === undefined) throw new Error('"eta.rate" must be a time up to 7 days, like 30min, 1h or 1d');
  const format = o.format ?? 'duration';
  if (!(ETA_FORMATS as readonly unknown[]).includes(format)) {
    throw new Error(`"eta.format" must be one of: ${ETA_FORMATS.join(', ')}`);
  }
  const options: EtaOptions = { rate: rate as string, windowMs, format: format as EtaFormat };
  const target = o.target;
  if (target !== undefined && target !== null && target !== '') {
    if (typeof target === 'number' && Number.isFinite(target)) options.target = target;
    else if (typeof target === 'string' && target.trim() !== '') {
      const n = Number(target);
      options.target = Number.isFinite(n) ? n : target.trim();
    } else throw new Error('"eta.target" must be a number or an entity id');
  }
  return options;
}

/**
 * The readings of a window from `start` to `now`: the one held at `start` moved to it, those after,
 * and `current` at `now` (when it is a number). Gaps are left out.
 */
export function windowPoints(points: readonly Point[], start: number, now: number, current: number | null): Point[] {
  const out: Point[] = [];
  let held: number | null = null;
  for (const p of points) {
    if (p.t > now) break;
    if (p.t <= start) {
      held = p.v;
      continue;
    }
    if (p.v !== null) out.push({ t: p.t, v: p.v });
  }
  if (held !== null) out.unshift({ t: start, v: held });
  if (current !== null) out.push({ t: now, v: current });
  return out;
}

/** Least-squares slope (value per ms) through the readings; null with fewer than two moments. */
export function paceOf(points: readonly Point[]): number | null {
  const pts = points.filter((p) => p.v !== null) as { t: number; v: number }[];
  if (pts.length < 2) return null;
  const t0 = pts[0].t;
  let mt = 0;
  let mv = 0;
  for (const p of pts) {
    mt += p.t - t0;
    mv += p.v;
  }
  mt /= pts.length;
  mv /= pts.length;
  let num = 0;
  let den = 0;
  for (const p of pts) {
    const dt = p.t - t0 - mt;
    num += dt * (p.v - mv);
    den += dt * dt;
  }
  return den > 0 ? num / den : null;
}

export type EtaKind = 'full' | 'empty' | 'reach';

export interface Eta {
  kind: EtaKind;
  /** Rising or falling. */
  up: boolean;
  /** The level it heads for. */
  level: number;
  /** How long until it gets there (ms), and when. */
  ms: number;
  at: number;
  /** Value per hour. */
  perHour: number;
}

/**
 * Where a value moving at `pace` (per ms) is heading and when it gets there; null while it holds
 * steady (moving less than half a shown step, `10^-decimals / 2`, over the whole window), moves
 * away from the level, is already there, or would take longer than `MAX_ETA_MS`.
 */
export function etaOf(
  v: { value: number; min: number; max: number; decimals: number },
  pace: number | null,
  windowMs: number,
  now: number,
  target?: number | null,
): Eta | null {
  if (pace === null || !Number.isFinite(pace) || pace === 0) return null;
  if (Math.abs(pace * windowMs) < 0.5 * 10 ** -v.decimals) return null;
  const up = pace > 0;
  let level: number;
  let kind: EtaKind;
  if (target !== undefined && target !== null) {
    level = target;
    kind = target >= v.max ? 'full' : target <= v.min ? 'empty' : 'reach';
  } else {
    level = up ? v.max : v.min;
    kind = up ? 'full' : 'empty';
  }
  const ms = (level - v.value) / pace;
  if (!(ms > 0) || ms > MAX_ETA_MS) return null;
  return { kind, up, level, ms, at: now + ms, perHour: pace * HOUR };
}

const unitFormats = new Map<string, Intl.NumberFormat>();

/** "1 hr", "50 min", "3 days" in the user's language (English when the language has no such unit). */
function unitText(n: number, unit: 'minute' | 'hour' | 'day', hass?: HomeAssistant): string {
  const language = hass?.locale?.language ?? hass?.language ?? 'en';
  const k = `${language}|${unit}`;
  let f = unitFormats.get(k);
  if (!f) {
    try {
      f = new Intl.NumberFormat(language, { style: 'unit', unit, unitDisplay: 'short' });
    } catch {
      f = new Intl.NumberFormat('en', { style: 'unit', unit, unitDisplay: 'short' });
    }
    unitFormats.set(k, f);
  }
  // Kept on one line: "1 hr" never splits from its number when the line wraps in a narrow tile.
  return f.format(n).replace(/ /g, '\u00a0');
}

/**
 * A length of time in a few words: minutes up to an hour, hours and minutes up to 10 hours, whole
 * hours up to two days, then whole days. Rounded up to the minute, so it never reads "0 min".
 */
export function formatEtaDuration(ms: number, hass?: HomeAssistant): string {
  const minutes = Math.max(1, Math.ceil(ms / MINUTE));
  if (minutes < 60) return unitText(minutes, 'minute', hass);
  if (minutes < 10 * 60) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return m ? `${unitText(h, 'hour', hass)}\u00a0${unitText(m, 'minute', hass)}` : unitText(h, 'hour', hass);
  }
  if (minutes < 48 * 60) return unitText(Math.round(minutes / 60), 'hour', hass);
  return unitText(Math.round(minutes / (24 * 60)), 'day', hass);
}

/** A window as the editor and hover text name it: "30 min", "1 hr", "12 hr", "3 days". */
export function formatEtaWindow(ms: number, hass?: HomeAssistant): string {
  if (ms >= DAY && ms % DAY === 0) return unitText(ms / DAY, 'day', hass);
  if (ms >= HOUR && ms % HOUR === 0) return unitText(ms / HOUR, 'hour', hass);
  if (ms >= MINUTE && ms % MINUTE === 0 && ms < HOUR) return unitText(ms / MINUTE, 'minute', hass);
  return formatEtaDuration(ms, hass);
}

const dateFormats = new Map<string, Intl.DateTimeFormat>();

function dateFormat(hass: HomeAssistant | undefined, opts: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const language = hass?.locale?.language ?? hass?.language ?? 'en';
  const timeZone = timeZoneOf(hass);
  const k = `${language}|${timeZone}|${JSON.stringify(opts)}`;
  let f = dateFormats.get(k);
  if (!f) {
    try {
      f = new Intl.DateTimeFormat(language, { ...opts, timeZone });
    } catch {
      f = new Intl.DateTimeFormat('en', opts);
    }
    dateFormats.set(k, f);
  }
  return f;
}

/** The calendar day of `t` in the user's zone, comparable between moments. */
function dayOf(t: number, hass?: HomeAssistant): string {
  return dateFormat(hass, { year: 'numeric', month: 'numeric', day: 'numeric' }).format(t);
}

/** A clock time, with the weekday when it is not today: "14:40", "Tue 02:10". */
export function formatEtaTime(t: number, now: number, hass?: HomeAssistant): string {
  const sameDay = dayOf(t, hass) === dayOf(now, hass);
  return dateFormat(hass, {
    ...(sameDay ? {} : { weekday: 'short' }),
    hour: 'numeric',
    minute: '2-digit',
    hour12: hour12Of(hass),
  }).format(t);
}

/** A day and month, with the year when it is not this year: "3 Feb", "3 Feb 2028". */
export function formatEtaDate(t: number, now: number, hass?: HomeAssistant): string {
  const year = (x: number) => dateFormat(hass, { year: 'numeric' }).format(x);
  return dateFormat(hass, {
    day: 'numeric',
    month: 'short',
    ...(year(t) === year(now) ? {} : { year: 'numeric' }),
  }).format(t);
}

/** How the line says it: "in" a duration, "at" a clock time, or "around" a date when days away. */
export function etaWhen(eta: Eta, format: EtaFormat): 'in' | 'at' | 'around' {
  if (format === 'time') return eta.ms < DAY ? 'at' : 'around';
  return eta.ms < 2 * DAY ? 'in' : 'around';
}

export interface EtaView extends Eta {
  /** "Full at 14:40". */
  text: string;
  /** The pace, for the hover text: "Rising 11 % an hour, over the last 30 min". */
  title: string;
}

/** The line's words and hover text for an entity's ETA. */
export function etaView(
  eta: Eta,
  e: { decimals: number; unit: string },
  options: EtaOptions,
  now: number,
  hass?: HomeAssistant,
): EtaView {
  const when = etaWhen(eta, options.format);
  const value = withUnit(formatNumber(eta.level, e.decimals, hass), e.unit);
  const text = localize(hass, `eta_${eta.kind}_${when}`, {
    value,
    duration: formatEtaDuration(eta.ms, hass),
    time: formatEtaTime(eta.at, now, hass),
    date: formatEtaDate(eta.at, now, hass),
  });
  // A slow pace (an oil tank) reads better per day: when an hour's change rounds to nothing.
  const step = 10 ** -e.decimals;
  const daily = Math.abs(eta.perHour) < step || options.windowMs >= DAY;
  const amount = Math.abs(daily ? eta.perHour * 24 : eta.perHour);
  const rate = withUnit(formatNumber(amount, amount < step ? e.decimals + 1 : e.decimals, hass), e.unit);
  const title = localize(hass, `eta_${eta.up ? 'rising' : 'falling'}_${daily ? 'day' : 'hour'}`, {
    rate,
    window: formatEtaWindow(options.windowMs, hass),
  });
  return { ...eta, text, title };
}

interface Entry {
  points: Point[];
  /** When it was loaded (or asked for, while loading). */
  at: number;
  loading: boolean;
  /** Redraws waiting for it to arrive. */
  waiting: Set<() => void>;
}

const cache = new Map<string, Entry>();

/** Forget everything loaded (tests). */
export function clearEta(): void {
  cache.clear();
}

/** How old a window's history may get before the next draw loads it again. */
export function etaRefreshMs(windowMs: number): number {
  return Math.min(30 * MINUTE, Math.max(MINUTE, windowMs / 4));
}

/** The window's history as loaded so far, asking for it (again) when missing or stale. */
function historyFor(
  hass: HomeAssistant,
  entity: string,
  attribute: string | undefined,
  windowMs: number,
  redraw: (() => void) | undefined,
  now: number,
): Point[] | undefined {
  const k = `${entity}|${attribute ?? ''}|${windowMs}`;
  let entry = cache.get(k);
  if (!entry) {
    entry = { points: [], at: -Infinity, loading: false, waiting: new Set() };
    cache.set(k, entry);
  }
  const first = entry.at === -Infinity;
  if (!entry.loading && now - entry.at > etaRefreshMs(windowMs)) {
    const current = entry;
    current.loading = true;
    current.at = now;
    const done = (points: Point[]) => {
      current.points = points;
      current.loading = false;
      const waiting = [...current.waiting];
      current.waiting.clear();
      for (const fn of waiting) fn();
    };
    const series = { entity, attribute };
    loadHistory(hass, [series], { start: now - windowMs, end: now }).then(
      (data) => done(data.get(attribute ? `${entity}|${attribute}` : entity) ?? []),
      () => done(current.points),
    );
  }
  if (entry.loading && redraw) entry.waiting.add(redraw);
  return first && entry.loading ? undefined : entry.points;
}

/** An entity's ETA line as far as it is known; null when the card doesn't ask for one or it is hidden. */
export function entityEta(
  e: ResolvedEntity,
  hass: HomeAssistant | undefined,
  redraw?: () => void,
  now = Date.now(),
): EtaView | null {
  const options = e.config.eta;
  if (!options || !hass?.callWS || !e.available || e.value === null || !e.stateObj) return null;
  // A formula or a mapped state has no single history of numbers to measure.
  if (e.formula || e.config.state_map) return null;
  const loaded = historyFor(hass, e.entityId, e.config.attribute, options.windowMs, redraw, now);
  if (!loaded) return null;
  const points = windowPoints(convertPoints(loaded, e.conversion), now - options.windowMs, now, e.value);
  const target = options.target === undefined ? undefined : (e.etaTarget ?? null);
  // A target entity with no number: nothing to head for.
  if (options.target !== undefined && target === null) return null;
  const eta = etaOf(
    { value: e.value, min: e.min, max: e.max, decimals: e.decimals },
    paceOf(points),
    options.windowMs,
    now,
    target,
  );
  return eta ? etaView(eta, e, options, now, hass) : null;
}

/** The line itself: an arrow and the words, with the pace on hover. */
export function etaLine(eta: EtaView | null | undefined): TemplateResult | typeof nothing {
  if (!eta) return nothing;
  return html`<span class="eta ${eta.up ? 'up' : 'down'}" title=${eta.title}
    ><span class="eta-arrow" aria-hidden="true"></span><span class="eta-text">${eta.text}</span></span
  >`;
}

/**
 * The line's look, shared by every style that shows it: a soft pill in the entity's band colour.
 * It wraps onto a second line in a narrow tile (battery, tank, gauges) rather than being cut.
 */
export const etaStyles = css`
  .eta {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    max-width: 100%;
    box-sizing: border-box;
    padding: 1px 8px 1px 6px;
    border-radius: 9px;
    font-size: 12px;
    line-height: 16px;
    text-align: start;
    overflow-wrap: anywhere;
    color: var(--primary-text-color);
    background: color-mix(in srgb, var(--c-start, var(--primary-color)) 16%, transparent);
  }
  @supports not (color: color-mix(in srgb, red 50%, white)) {
    .eta {
      background: var(--cd-track);
    }
  }
  .eta-arrow {
    flex: none;
    width: 8px;
    height: 7px;
    background: var(--c-start, var(--primary-color));
    clip-path: polygon(50% 0, 100% 100%, 0 100%);
  }
  .eta.down .eta-arrow {
    clip-path: polygon(0 0, 100% 0, 50% 100%);
  }
  .eta-text {
    min-width: 0;
  }
  .layout-tiles .eta,
  .battery .eta {
    text-align: center;
  }
`;
