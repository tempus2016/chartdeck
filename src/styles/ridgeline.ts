import { sharedUnit } from '../chart/parts';
import { css, html, nothing, svg } from 'lit';
import type { TemplateResult } from 'lit';
import { baseColor } from '../bands';
import { shade } from '../chart/colors';
import { bandwidth, densityCurve, readingsOf, splitReadings, summarize } from '../chart/density';
import type { Reading, Summary } from '../chart/density';
import {
  disconnectHistory,
  frameMessage,
  frameStyles,
  historyFrame,
  periodNav,
  validateHistoryOptions,
} from '../chart/frame';
import type { ChartSeries } from '../chart/frame';
import { chartWidth, stopChartWidth } from '../chart/grid';
import { chartFrame, chartLayout, layoutStyles, validateLayout } from '../chart/layout';
import {
  HIGHLIGHTS,
  curveAt,
  highlightIndex,
  namedRow,
  periodShade,
  ridgeAt,
  ridgeLayout,
  ridgePath,
  rowPitch,
  valueTicks,
} from '../chart/ridgeline';
import type { Highlight, RidgeLayout } from '../chart/ridgeline';
import { formatDuration } from '../chart/timeline';
import { TOUCH_LINGER_MS, tooltipEnabled, tooltipStyles, validateTooltipOptions } from '../chart/tooltip';
import { stepDecimals } from '../chart/axes';
import {
  HISTORY_FIELDS,
  cachedSchema,
  chartForm,
  choice,
  historySchema,
  historyVariant,
} from '../editor/chart-editors';
import type { FieldBinding } from '../editor/schemas';
import { TICK_CHARS, fitNumber, formatNumber, withUnit } from '../format';
import { boundaries, wallTime } from '../history/timezone';
import type { Zone } from '../history/timezone';
import { localize } from '../localize';
import type { CardConfig, HomeAssistant } from '../types';
import type { ChartContext, ChartEditorContext, ChartStyleModule } from './index';

/**
 * Ridgeline: how readings were spread, as a smooth density ridge per entity (or per day, week or
 * month of the first entity), stacked so each peak reaches into the row above.
 *
 *   style: ridgeline
 *   split_by: day      # none (a ridge per entity) | day | week | month; default none with 2+
 *                      # entities, else day
 *   overlap: 0.5       # 0–1, how far a peak reaches into the row above
 *   median: true       # dashed mark at each ridge's median
 *   highlight: max     # none | max | min: the ridge with the highest / lowest median in red
 *   bandwidth: 0.3     # smoothing in the entity's unit; empty for automatic
 */

export const SPLITS = ['none', 'day', 'week', 'month'] as const;
export type Split = (typeof SPLITS)[number];

/** Points along each ridge. */
const STEPS = 64;
/** Room each value label needs, in px. */
const LABEL_PX = 56;
/** The names column takes at most this share of the card. */
const NAMES_SHARE = 0.35;

export interface RidgelineOptions {
  split: Split;
  overlap: number;
  median: boolean;
  highlight: Highlight;
  bandwidth?: number;
}

/** The options, with the split defaulting to a ridge per entity for 2+ entities and per day for one. */
export function ridgelineOptions(raw: CardConfig, entities: number): RidgelineOptions {
  return {
    split: (raw.split_by as Split | undefined) ?? (entities > 1 ? 'none' : 'day'),
    overlap: typeof raw.overlap === 'number' ? Math.min(1, Math.max(0, raw.overlap)) : 0.5,
    median: raw.median !== false,
    highlight: (raw.highlight as Highlight | undefined) ?? 'none',
    bandwidth: typeof raw.bandwidth === 'number' ? raw.bandwidth : undefined,
  };
}

/**
 * A period's name under its ridge: the weekday for up to a week of days ("Thu"), the weekday and
 * date beyond ("Thu 4 Dec"), a week's first day ("1 Dec"), a month ("Oct", with the year when the
 * months shown span two years).
 */
export function periodName(
  t: number,
  split: Exclude<Split, 'none'>,
  zone: Zone,
  hass: HomeAssistant | undefined,
  opts: { many: boolean; years: boolean },
): string {
  const options: Intl.DateTimeFormatOptions =
    split === 'day'
      ? opts.many
        ? { weekday: 'short', day: 'numeric', month: 'short' }
        : { weekday: 'short' }
      : split === 'week'
        ? { day: 'numeric', month: 'short' }
        : { month: 'short', ...(opts.years ? { year: 'numeric' } : {}) };
  try {
    return new Intl.DateTimeFormat(hass?.locale?.language ?? hass?.language ?? 'en', {
      ...options,
      timeZone: zone.timeZone,
    }).format(t);
  } catch {
    return new Intl.DateTimeFormat('en', { ...options, timeZone: zone.timeZone }).format(t);
  }
}

interface Ridge {
  series: ChartSeries;
  readings: Reading[];
  summary?: Summary;
  name: string;
  h: number;
}

/** The ridges to draw: one per entity, or one per period of the first entity (empty periods left out). */
function ridgesOf(
  series: ChartSeries[],
  o: RidgelineOptions,
  weighted: boolean,
  range: { start: number; until: number },
  zone: Zone,
  hass: HomeAssistant | undefined,
): Ridge[] {
  const make = (s: ChartSeries, readings: Reading[], name: string): Ridge => ({
    series: s,
    readings,
    summary: summarize(readings),
    name,
    h: o.bandwidth ?? bandwidth(readings),
  });
  if (o.split === 'none') {
    return series.map((s) => make(s, readingsOf(s.points, weighted, range.until), s.entity.name));
  }
  const first = series[0];
  if (!first) return [];
  const bounds = boundaries(o.split, range.start, range.until, zone);
  const parts = splitReadings(readingsOf(first.points, weighted, range.until), bounds, weighted);
  const years = new Set(bounds.slice(0, -1).map((b) => wallTime(b, zone.timeZone).year)).size > 1;
  const split = o.split;
  return parts
    .map((readings, i) => ({ readings, start: bounds[i] }))
    .filter((p) => p.readings.length > 0)
    .map((p, _, all) =>
      make(first, p.readings, periodName(p.start, split, zone, hass, { many: all.length > 7, years })),
    );
}

const valueText = (v: number, s: ChartSeries, hass: HomeAssistant | undefined) =>
  withUnit(formatNumber(v, s.entity.decimals, hass), s.entity.unit);

interface HoverState {
  i?: number;
  /** The pointer is on the plot's right half: the box goes left. */
  right?: boolean;
  timer?: ReturnType<typeof setTimeout>;
}

const hovers = new WeakMap<HTMLElement, HoverState>();

function hoverOf(host: HTMLElement): HoverState {
  let s = hovers.get(host);
  if (!s) {
    s = {};
    hovers.set(host, s);
  }
  return s;
}

export function stopRidgeHover(host: HTMLElement): void {
  const s = hovers.get(host);
  if (s?.timer !== undefined) clearTimeout(s.timer);
  hovers.delete(host);
}

/** Pointer handlers: the ridge under the pointer (by its row), redrawn only when it changes. */
function hoverHandlers(ctx: ChartContext, layout: RidgeLayout) {
  const state = hoverOf(ctx.host);
  const set = (i: number | undefined, right: boolean | undefined) => {
    if (state.timer !== undefined) clearTimeout(state.timer);
    state.timer = undefined;
    if (state.i === i && state.right === right) return;
    state.i = i;
    state.right = right;
    ctx.requestUpdate();
  };
  return {
    move(ev: PointerEvent) {
      const rect = (ev.currentTarget as HTMLElement).getBoundingClientRect();
      if (!(rect.height > 0)) return;
      const y = ((ev.clientY - rect.top) / rect.height) * layout.height;
      set(ridgeAt(y, layout), ev.clientX - rect.left > rect.width / 2);
    },
    leave(ev: PointerEvent) {
      if (ev.pointerType === 'touch' || ev.pointerType === 'pen') {
        if (state.timer !== undefined) clearTimeout(state.timer);
        state.timer = setTimeout(() => {
          state.timer = undefined;
          state.i = undefined;
          ctx.requestUpdate();
        }, TOUCH_LINGER_MS);
      } else set(undefined, undefined);
    },
  };
}

/**
 * The box for the ridge under the pointer: its name, median, range, and how much time (or how
 * many readings) it covers. Below the ridge in the top half, above it in the bottom half, on the
 * side away from the pointer.
 */
function tooltipBox(
  ridge: Ridge,
  i: number,
  layout: RidgeLayout,
  right: boolean,
  weighted: boolean,
  ctx: ChartContext,
) {
  const s = ridge.summary;
  if (!s) return nothing;
  const base = layout.bases[i];
  const f = (v: number) => formatNumber(v, ridge.series.entity.decimals, ctx.hass);
  const total = ridge.readings.reduce((a, r) => a + r.w, 0);
  const rows: [string, string][] = [
    [localize(ctx.hass, 'dist_median'), valueText(s.median, ridge.series, ctx.hass)],
    [localize(ctx.hass, 'dist_range'), withUnit(`${f(s.min)} – ${f(s.max)}`, ridge.series.entity.unit)],
    weighted
      ? [localize(ctx.hass, 'ridgeline_time'), formatDuration(total)]
      : [localize(ctx.hass, 'dist_count'), formatNumber(s.n, 0, ctx.hass)],
  ];
  const vertical =
    base < layout.height / 2 ? `top:${base + 4}px` : `top:auto;bottom:${layout.height - (base - layout.peak) + 4}px`;
  return html`<div class="hover-layer" aria-hidden="true">
    <div class="tooltip rl-tooltip" style="${vertical};${right ? 'left:0' : 'right:0'}">
      <div class="tooltip-time">${ridge.name}</div>
      ${rows.map(
        ([name, value]) =>
          html`<div class="tooltip-row">
            <span class="tooltip-name">${name}</span> <span class="tooltip-value">${value}</span>
          </div>`,
      )}
    </div>
  </div>`;
}

const pct = (n: number) => `${Math.round(n * 10000) / 100}%`;

function render(ctx: ChartContext): TemplateResult {
  const now = Date.now();
  const frame = historyFrame(ctx, now);
  const nav = periodNav(frame, ctx);
  const layoutOpts = { ...chartLayout(ctx.raw), header: 'above' as const };
  const message = frameMessage(frame, ctx);
  if (message) return chartFrame(layoutOpts, nav, message);
  const o = ridgelineOptions(ctx.raw, ctx.items.length);
  const until = Math.min(frame.range.end, now);
  const weighted = frame.source === 'history' && !frame.group;
  const ridges = ridgesOf(frame.series, o, weighted, { start: frame.range.start, until }, frame.zone, ctx.hass);
  let lo = Infinity;
  let hi = -Infinity;
  for (const r of ridges) {
    if (!r.summary) continue;
    // Each ridge's tails run two bandwidths past its lowest and highest readings.
    lo = Math.min(lo, r.summary.min - 2 * r.h);
    hi = Math.max(hi, r.summary.max + 2 * r.h);
  }
  if (lo === Infinity) return chartFrame(layoutOpts, nav, frameMessage({ ...frame, series: [] }, ctx)!);

  const layout = ridgeLayout(ridges.length, rowPitch(ridges.length, layoutOpts.compact), o.overlap);
  const x = (v: number) => ((v - lo) / (hi - lo)) * 1000;
  const lit = highlightIndex(
    ridges.map((r) => r.summary),
    o.highlight,
  );
  const byPeriod = o.split !== 'none';
  const ridgeColor = (r: Ridge, i: number) =>
    i === lit ? baseColor('red') : byPeriod ? periodShade(r.series.color, i, ridges.length) : shade(r.series.color, 80);
  const drawn = svg`${ridges.map((r, i) => {
    if (!r.summary) return nothing;
    const curve = densityCurve(r.readings, r.h, [lo, hi], STEPS);
    const base = layout.bases[i];
    const m = r.summary.median;
    const mark = o.median
      ? svg`<line class="rl-median" x1=${x(m)} x2=${x(m)} y1=${base}
          y2=${base - curveAt(curve, m) * layout.peak}></line>`
      : nothing;
    return svg`<g class="entity ridge ${i === lit ? 'lit' : ''}" data-index=${r.series.index}>
      <path class="rl-shape" d=${ridgePath(curve, x, base, layout.peak)} fill=${ridgeColor(r, i)}></path>${mark}
    </g>`;
  })}`;

  const width = chartWidth(ctx);
  const longest = Math.max(0, ...ridges.map((r) => r.name.length));
  const plotPx = Math.max(40, width - 32 - Math.min(width * NAMES_SHARE, longest * 7 + 10));
  const { step, ticks } = valueTicks(lo, hi, Math.floor(plotPx / LABEL_PX));
  // Ridges in different units share no unit: the axis then shows bare numbers.
  const unit = sharedUnit(ridges.map((r) => r.series.entity));
  const tooltip = tooltipEnabled(ctx.raw);
  const hover = tooltip ? hoverHandlers(ctx, layout) : undefined;
  const state = hovers.get(ctx.host);
  const at = tooltip && state?.i !== undefined && state.i < ridges.length ? state.i : undefined;
  const label = localize(ctx.hass, 'chart_aria', {
    style: localize(ctx.hass, 'editor_style_ridgeline'),
    names: frame.series.map((s) => s.entity.name).join(', '),
  });
  return chartFrame(
    layoutOpts,
    nav,
    html`<div class="rl-wrap" style="--rl-h:${layout.height}px">
      <div class="rl-names">
        <div class="rl-sizer" aria-hidden="true">${ridges.map((r) => html`<div>${r.name}</div>`)}</div>
        ${ridges.map((r, i) =>
          !namedRow(i, ridges.length, layout.pitch, lit)
            ? nothing
            : html`<div
                class="entity rl-name ${i === lit ? 'lit' : ''}"
                data-index=${r.series.index}
                tabindex="0"
                aria-label=${
                  r.summary
                    ? `${r.name}, ${localize(ctx.hass, 'dist_median')} ${valueText(r.summary.median, r.series, ctx.hass)}`
                    : `${r.name}, ${localize(ctx.hass, 'violin_none')}`
                }
                style="top:${layout.bases[i]}px"
              >
                ${r.name}
              </div>`,
        )}
      </div>
      <div
        class="rl-plot plot-area ${hover ? 'hoverable' : ''}"
        role="img"
        aria-label=${label}
        @pointerdown=${hover?.move}
        @pointermove=${hover?.move}
        @pointerleave=${hover?.leave}
        @pointercancel=${hover?.leave}
      >
        <svg class="rl-svg" viewBox="0 0 1000 ${layout.height}" preserveAspectRatio="none" aria-hidden="true">
          ${drawn}
        </svg>
        ${at !== undefined ? tooltipBox(ridges[at], at, layout, state!.right === true, weighted, ctx) : nothing}
      </div>
      <div class="rl-axis">
        ${ticks.map((v, i) => {
          const left = (v - lo) / (hi - lo);
          const text = fitNumber(v, stepDecimals(step), ctx.hass, TICK_CHARS);
          const edge = left < 0.06 ? 'start' : left > 0.94 ? 'end' : '';
          return html`<span class="axis-label ${edge}" style="left:${pct(left)}"
            >${i === ticks.length - 1 ? withUnit(text, unit) : text}</span
          >`;
        })}
      </div>
    </div>`,
  );
}

const fieldsByCount = new Map<string, FieldBinding[]>();

/** The fields; one ridge per entity is the default with several entities, per day with one. */
function ridgelineFields(split: Split): FieldBinding[] {
  let fields = fieldsByCount.get(split);
  if (!fields) {
    fields = [
      ...HISTORY_FIELDS,
      { name: 'ridgeline_split', path: ['split_by'], default: split },
      { name: 'ridgeline_overlap', path: ['overlap'], default: 0.5 },
      { name: 'ridgeline_median', path: ['median'], default: true },
      { name: 'ridgeline_highlight', path: ['highlight'], default: 'none' },
      { name: 'bandwidth', path: ['bandwidth'] },
      { name: 'tooltip', path: ['tooltip'], default: true },
      { name: 'compact', path: ['compact'], default: false },
    ];
    fieldsByCount.set(split, fields);
  }
  return fields;
}

export function ridgelineEditor(ctx: ChartEditorContext): TemplateResult {
  const count = ctx.config.entities?.length ?? 0;
  const schema = cachedSchema(`ridgeline|${historyVariant(ctx.config)}`, ctx.hass, () => [
    ...historySchema(ctx.hass, ctx.config),
    {
      type: 'grid',
      name: '',
      schema: [
        { name: 'ridgeline_split', selector: choice(ctx.hass, 'ridgeline_split', SPLITS) },
        { name: 'ridgeline_highlight', selector: choice(ctx.hass, 'ridgeline_highlight', HIGHLIGHTS) },
      ],
    },
    { name: 'ridgeline_overlap', selector: { number: { min: 0, max: 1, step: 0.05, mode: 'slider' } } },
    { name: 'bandwidth', selector: { number: { min: 0, mode: 'box', step: 'any' } } },
    {
      type: 'grid',
      name: '',
      schema: [
        { name: 'ridgeline_median', selector: { boolean: {} } },
        { name: 'tooltip', selector: { boolean: {} } },
        { name: 'compact', selector: { boolean: {} } },
      ],
    },
  ]);
  return chartForm(ctx, 'chart', schema, ridgelineFields(count > 1 ? 'none' : 'day'));
}

function validate(raw: CardConfig): void {
  validateHistoryOptions(raw);
  validateTooltipOptions(raw);
  validateLayout(raw);
  if (raw.split_by !== undefined && !SPLITS.includes(raw.split_by as Split)) {
    throw new Error(`"split_by" must be one of: ${SPLITS.join(', ')}`);
  }
  if (raw.highlight !== undefined && !HIGHLIGHTS.includes(raw.highlight as Highlight)) {
    throw new Error(`"highlight" must be one of: ${HIGHLIGHTS.join(', ')}`);
  }
  const overlap = raw.overlap;
  if (overlap !== undefined && !(typeof overlap === 'number' && overlap >= 0 && overlap <= 1)) {
    throw new Error('"overlap" must be a number from 0 to 1');
  }
  if (raw.median !== undefined && typeof raw.median !== 'boolean') throw new Error('"median" must be true or false');
  const bw = raw.bandwidth;
  if (bw !== undefined && !(typeof bw === 'number' && Number.isFinite(bw) && bw > 0)) {
    throw new Error('"bandwidth" must be a number above 0');
  }
}

const ENTITY_FIELDS = {
  schema: [{ name: 'fill_color', selector: { text: {} } }],
  fields: [{ name: 'fill_color', path: ['color'] }],
};

export const ridgeline: ChartStyleModule = {
  layout: 'chart',
  group: 'distribution',
  height: 220,
  styles: css`
    ${frameStyles}
    ${tooltipStyles}
    ${layoutStyles}
    .rl-wrap {
      display: grid;
      grid-template-columns: fit-content(35%) minmax(0, 1fr);
      grid-template-rows: auto auto;
    }
    .rl-names {
      position: relative;
      grid-column: 1;
      grid-row: 1;
      height: var(--rl-h);
      min-width: 0;
      padding-right: 10px;
    }
    .rl-sizer {
      height: 0;
      overflow: hidden;
      visibility: hidden;
      font-size: 0.8125em;
      white-space: nowrap;
    }
    .rl-name {
      position: absolute;
      left: 0;
      right: 10px;
      transform: translateY(-100%);
      padding-bottom: 1px;
      font-size: 0.8125em;
      line-height: 1.2;
      color: var(--secondary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      cursor: pointer;
      border-radius: 4px;
    }
    .rl-name.lit {
      color: var(--error-color, #db4437);
      font-weight: 500;
    }
    .rl-name:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 1px;
    }
    .rl-plot {
      position: relative;
      grid-column: 2;
      grid-row: 1;
      height: var(--rl-h);
      min-width: 0;
    }
    .rl-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      overflow: visible;
      opacity: 0;
      transition: opacity var(--cd-duration) var(--cd-easing);
    }
    :host([ready]) .rl-svg {
      opacity: 1;
    }
    .rl-svg path,
    .rl-svg line {
      vector-effect: non-scaling-stroke;
    }
    .ridge {
      cursor: pointer;
    }
    .rl-shape {
      stroke: var(--card-background-color, #fff);
      stroke-width: 1.5px;
      stroke-linejoin: round;
    }
    .rl-median {
      stroke: var(--card-background-color, #fff);
      stroke-width: 1.5px;
      stroke-dasharray: 3 2;
    }
    .rl-tooltip {
      min-width: 140px;
    }
    .rl-tooltip .tooltip-name {
      flex: 1;
    }
    .rl-axis {
      position: relative;
      grid-column: 2;
      grid-row: 2;
      height: 20px;
    }
    .rl-axis .axis-label {
      position: absolute;
      top: 5px;
      transform: translateX(-50%);
      font-size: 11px;
      line-height: 1;
      color: var(--secondary-text-color);
      white-space: nowrap;
    }
    .rl-axis .axis-label.start {
      transform: none;
    }
    .rl-axis .axis-label.end {
      transform: translateX(-100%);
    }
    .frame.compact .rl-axis {
      height: 15px;
    }
    .frame.compact .rl-axis .axis-label {
      top: 3px;
    }
  `,
  thumbnail: () => svg`
    <path d="M6 14 C16 14 20 4 28 4 S40 14 58 14 Z" fill="color-mix(in srgb, var(--primary-color, #03a9f4) 55%, var(--card-background-color, #fff))"
      stroke="var(--card-background-color, #fff)" stroke-width="1" />
    <path d="M6 24 C18 24 26 10 34 10 S46 24 58 24 Z" fill="color-mix(in srgb, var(--primary-color, #03a9f4) 75%, var(--card-background-color, #fff))"
      stroke="var(--card-background-color, #fff)" stroke-width="1" />
    <path d="M6 35 C14 35 18 20 24 20 S34 30 40 26 S50 35 58 35 Z" fill="var(--error-color, #db4437)"
      stroke="var(--card-background-color, #fff)" stroke-width="1" />`,
  validate,
  editor: ridgelineEditor,
  entityFields: () => ENTITY_FIELDS,
  disconnect(host) {
    disconnectHistory(host);
    stopChartWidth(host);
    stopRidgeHover(host);
  },
  render,
};
