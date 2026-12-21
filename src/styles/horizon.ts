import { sharedUnit } from '../chart/parts';
import { css, html, nothing, svg } from 'lit';
import type { TemplateResult } from 'lit';
import { baseColor, isSafeColor } from '../bands';
import { formatDateTime, timeLabel } from '../chart/axes';
import {
  disconnectHistory,
  frameMessage,
  frameStyles,
  historyFrame,
  periodNav,
  validateHistoryOptions,
} from '../chart/frame';
import type { ChartSeries, HistoryFrame } from '../chart/frame';
import { chartWidth, gridStyles, stopChartWidth } from '../chart/grid';
import { bandPath, bandShade, decimalsOf, foldRow, heldValue, horizonStep, rowDeviations } from '../chart/horizon';
import type { FoldedRow } from '../chart/horizon';
import { chartLayout, layoutStyles, validateLayout } from '../chart/layout';
import {
  hoverHandlers,
  hoverTime,
  stopHover,
  tooltipEnabled,
  tooltipSide,
  tooltipStyles,
  validateTooltipOptions,
} from '../chart/tooltip';
import { HISTORY_FIELDS, cachedSchema, chartForm, historySchema, historyVariant } from '../editor/chart-editors';
import type { FieldBinding } from '../editor/schemas';
import { formatNumber, withUnit } from '../format';
import { BASELINES } from '../chart/stream';
import { localize } from '../localize';
import type { CardConfig, HomeAssistant, Limit } from '../types';
import { timeAxis } from './timeline';
import type { ChartContext, ChartEditorContext, ChartStyleModule } from './index';

/**
 * Horizon chart: one thin row per entity, its distance from a baseline folded into stacked
 * shades (see `src/chart/horizon.ts`), above in one colour and below in another.
 *
 *   style: horizon
 *   baseline: 20                 # a number, or an entity whose state (a thermostat's set point) it reads
 *   layers: 3                    # shades each side, 2–4
 *   step: 1.5                    # value per shade; empty for the furthest reading ÷ layers
 *   row_height: 26               # px, 12–60
 *   above_color: red
 *   below_color: primary
 *   legend: true                 # "Above 20 °C · Below · 1.5 °C per shade" under the rows
 */

export const MIN_LAYERS = 2;
export const MAX_LAYERS = 4;
export const MIN_ROW_PX = 12;
export const MAX_ROW_PX = 60;
const ROW_PX = { normal: 26, compact: 20 };
const GAP_PX = { normal: 4, compact: 2 };
/** The names column takes at most this share of the card. */
const NAMES_SHARE = 0.35;

export interface HorizonOptions {
  baseline?: Limit;
  layers: number;
  step?: number;
  rowHeight?: number;
  above: string;
  below: string;
  legend: boolean;
  xAxis: boolean;
  vertical: boolean;
}

export function horizonOptions(raw: CardConfig): HorizonOptions {
  const grid = raw.gridlines as { vertical?: boolean } | undefined;
  return {
    baseline: raw.baseline as Limit | undefined,
    layers: typeof raw.layers === 'number' ? raw.layers : 3,
    step: typeof raw.step === 'number' ? raw.step : undefined,
    rowHeight: typeof raw.row_height === 'number' ? raw.row_height : undefined,
    above: typeof raw.above_color === 'string' ? raw.above_color : 'red',
    below: typeof raw.below_color === 'string' ? raw.below_color : 'primary',
    legend: raw.legend !== false,
    xAxis: raw.x_axis !== false,
    vertical: grid?.vertical === true,
  };
}

const warned = new Set<string>();

/**
 * The baseline's value: a number, or an entity's state (a thermostat's target temperature when
 * its state is a mode such as "heat"). Unset, missing or not a number: 0, with one warning for
 * an entity that can't be read. A streamgraph's baseline word ("wiggle") left over after
 * switching style is ignored.
 */
export function readBaseline(baseline: unknown, hass: HomeAssistant | undefined): number {
  if (typeof baseline === 'number') return Number.isFinite(baseline) ? baseline : 0;
  if (typeof baseline !== 'string' || baseline.trim() === '') return 0;
  const text = baseline.trim();
  if (Number.isFinite(Number(text))) return Number(text);
  if ((BASELINES as readonly string[]).includes(text)) return 0;
  const stateObj = hass?.states[text];
  const state = Number(stateObj?.state);
  if (stateObj && stateObj.state.trim() !== '' && Number.isFinite(state)) return state;
  const target = Number(stateObj?.attributes?.temperature);
  if (stateObj && stateObj.attributes?.temperature != null && Number.isFinite(target)) return target;
  if (!warned.has(text)) {
    warned.add(text);
    console.warn(`Chartdeck: horizon baseline entity "${text}" is missing or not numeric; using 0.`);
  }
  return 0;
}

/** The baseline's entity, when it is one: its changes redraw the chart. */
function baselineEntity(raw: CardConfig): string[] {
  const b = raw.baseline;
  return typeof b === 'string' && b.includes('.') && !Number.isFinite(Number(b)) ? [b.trim()] : [];
}

function validate(raw: CardConfig): void {
  validateHistoryOptions(raw);
  validateTooltipOptions(raw);
  validateLayout(raw);
  const b = raw.baseline;
  if (b !== undefined && typeof b !== 'string' && !(typeof b === 'number' && Number.isFinite(b))) {
    throw new Error('"baseline" must be a number or an entity id');
  }
  const layers = raw.layers;
  if (
    layers !== undefined &&
    !(typeof layers === 'number' && Number.isInteger(layers) && layers >= MIN_LAYERS && layers <= MAX_LAYERS)
  ) {
    throw new Error(`"layers" must be a whole number from ${MIN_LAYERS} to ${MAX_LAYERS}`);
  }
  const step = raw.step;
  if (step !== undefined && !(typeof step === 'number' && Number.isFinite(step) && step > 0)) {
    throw new Error('"step" must be a number above 0');
  }
  const rh = raw.row_height;
  if (rh !== undefined && !(typeof rh === 'number' && rh >= MIN_ROW_PX && rh <= MAX_ROW_PX)) {
    throw new Error(`"row_height" must be a number from ${MIN_ROW_PX} to ${MAX_ROW_PX}`);
  }
  for (const k of ['above_color', 'below_color']) {
    if (raw[k] !== undefined && !isSafeColor(raw[k])) throw new Error(`"${k}" must be a plain colour`);
  }
  for (const k of ['legend', 'x_axis']) {
    if (raw[k] !== undefined && typeof raw[k] !== 'boolean') throw new Error(`"${k}" must be true or false`);
  }
  const grid = raw.gridlines as Record<string, unknown> | undefined;
  if (grid !== undefined && (typeof grid !== 'object' || grid === null || Array.isArray(grid))) {
    throw new Error('"gridlines" must have "vertical" (true or false)');
  }
  if (grid?.vertical !== undefined && typeof grid.vertical !== 'boolean') {
    throw new Error('"gridlines.vertical" must be true or false');
  }
}

interface Row {
  series: ChartSeries;
  folded: FoldedRow;
  empty: boolean;
}

const pct = (n: number) => `${Math.round(n * 10000) / 100}%`;

const valueText = (v: number, s: ChartSeries, hass: HomeAssistant) =>
  withUnit(formatNumber(v, s.entity.decimals, hass), s.entity.unit);

/** One row's shades: below first, then above, each band nearest the baseline first (palest). */
function rowDrawing(row: Row, x: (t: number) => number, height: number, o: HorizonOptions) {
  const sides: [string, FoldedRow['above']][] = [
    [baseColor(o.below), row.folded.below],
    [baseColor(o.above), row.folded.above],
  ];
  return svg`${sides.map(([color, bands], side) =>
    bands.map((runs, l) =>
      runs.length
        ? svg`<path class="hz-band ${side ? 'above' : 'below'}" d=${bandPath(runs, x, height, height)}
            fill=${bandShade(color, l, o.layers)}></path>`
        : nothing,
    ),
  )}`;
}

/** "Above 20 °C · Below · 1.5 °C per shade", under the rows. */
function legend(rows: Row[], baseline: number, step: number, o: HorizonOptions, ctx: ChartContext) {
  const first = rows[0].series;
  // Rows in different units share no unit: the legend then shows bare numbers.
  const unit = sharedUnit(rows.map((r) => r.series.entity));
  // A typed baseline prints as written (20, not 20.0); an entity's with the series' decimals.
  const decimals = typeof o.baseline === 'number' ? decimalsOf(baseline) : first.entity.decimals;
  const at = withUnit(formatNumber(baseline, decimals, ctx.hass), unit);
  const per = withUnit(formatNumber(step, decimalsOf(step), ctx.hass), unit);
  return html`<div class="hz-legend">
    <span class="hz-key"
      ><span class="swatch" style="background:${baseColor(o.above)}"></span>${localize(ctx.hass, 'horizon_above', {
        value: at,
      })}</span
    >
    <span class="hz-key"
      ><span class="swatch" style="background:${baseColor(o.below)}"></span>${localize(ctx.hass, 'horizon_below')}</span
    >
    <span class="hz-key">${localize(ctx.hass, 'horizon_per_shade', { value: per })}</span>
  </div>`;
}

/** The guide and a box with each row's reading at the hovered time and its distance from the baseline. */
function hoverLayer(
  rows: Row[],
  frame: HistoryFrame,
  ctx: ChartContext,
  plotPx: number,
  baseline: number,
  o: HorizonOptions,
) {
  const t = hoverTime(ctx.host);
  if (t === undefined) return nothing;
  const x = (t - frame.range.start) / (frame.range.end - frame.range.start);
  if (!(x >= 0 && x <= 1)) return nothing;
  const side = tooltipSide(x, plotPx);
  return html`<div class="hover-layer" aria-hidden="true">
    <div class="crosshair" style="left:${pct(x)}"></div>
    <div class="tooltip ${side}" style=${side.startsWith('pin') ? '' : `left:${pct(x)}`}>
      <div class="tooltip-time">${formatDateTime(t, ctx.hass)}</div>
      ${rows.map((row) => {
        const v = heldValue(row.series.points, t);
        const d = v === null ? 0 : v - baseline;
        const color = v === null || d === 0 ? 'transparent' : baseColor(d > 0 ? o.above : o.below);
        const diff =
          v === null || d === 0
            ? ''
            : `${d > 0 ? '+' : '−'}${formatNumber(Math.abs(d), row.series.entity.decimals, ctx.hass)}`;
        return html`<div class="tooltip-row">
          <span class="swatch" style="background:${color}"></span>
          <span class="tooltip-name">${row.series.entity.name}</span>
          <span class="tooltip-value"
            >${v === null ? '—' : valueText(v, row.series, ctx.hass)}${
              diff ? html` <span class="hz-diff">${diff}</span>` : nothing
            }</span
          >
        </div>`;
      })}
    </div>
  </div>`;
}

function render(ctx: ChartContext): TemplateResult {
  const now = Date.now();
  const frame = historyFrame(ctx, now);
  const layout = chartLayout(ctx.raw);
  const compact = layout.compact ? 'compact' : 'normal';
  const nav = periodNav(frame, ctx);
  const box = (top: unknown, body: TemplateResult, bottom: unknown = nothing) =>
    html`<div class="frame ${layout.compact ? 'compact' : ''}">${top}${body}${bottom}</div>`;
  const message = frameMessage(frame, ctx);
  if (message) return box(nav, message);

  const o = horizonOptions(ctx.raw);
  const baseline = readBaseline(o.baseline, ctx.hass);
  const deviations = frame.series.map((s) => rowDeviations(s.points, baseline));
  const step = horizonStep(deviations, o.layers, o.step);
  const rows: Row[] = frame.series.map((series, i) => ({
    series,
    folded: foldRow(deviations[i], step, o.layers),
    empty: deviations[i].every((p) => p.d === null),
  }));

  const rowPx = o.rowHeight ?? ROW_PX[compact];
  const gapPx = GAP_PX[compact];
  const showNames = ctx.config.show.name;
  const width = chartWidth(ctx);
  const longest = Math.max(0, ...rows.map((r) => r.series.entity.name.length));
  const namesPx = showNames ? Math.min(width * NAMES_SHARE, longest * 7 + 10) : 0;
  const plotPx = Math.max(40, width - 32 - namesPx);
  const axis = timeAxis(frame, ctx, plotPx);
  const span = frame.range.end - frame.range.start;
  const x = (t: number) => ((t - frame.range.start) / span) * 1000;
  const tooltip = tooltipEnabled(ctx.raw);
  const hover = tooltip
    ? hoverHandlers(
        ctx,
        frame.range,
        rows.map((r) => r.series.points),
      )
    : undefined;
  const label = localize(ctx.hass, 'chart_aria', {
    style: localize(ctx.hass, 'editor_style_horizon'),
    names: rows.map((r) => r.series.entity.name).join(', '),
  });
  const vars = `--hz-row:${rowPx}px;--hz-gap:${gapPx}px`;
  return box(
    nav,
    html`<div class="hz-wrap ${showNames ? '' : 'no-names'}" style=${vars}>
      ${
        showNames
          ? html`<div class="hz-names">
              ${rows.map(
                (r) =>
                  html`<div
                    class="entity hz-name"
                    data-index=${r.series.index}
                    tabindex="0"
                    aria-label=${r.series.entity.label}
                  >
                    <span>${r.series.entity.name}</span>
                  </div>`,
              )}
            </div>`
          : nothing
      }
      <div
        class="hz-plot plot-area ${hover ? 'hoverable' : ''}"
        role="img"
        aria-label=${label}
        @pointerdown=${hover?.move}
        @pointermove=${hover?.move}
        @pointerleave=${hover?.leave}
        @pointercancel=${hover?.leave}
      >
        ${o.vertical ? axis.ticks.map((t) => html`<div class="hz-grid" style="left:${pct(axis.x(t))}"></div>`) : nothing}
        ${rows.map(
          (r) =>
            html`<div class="entity hz-row" data-index=${r.series.index}>
              <div class="hz-track"></div>
              ${
                r.empty
                  ? html`<div class="hz-hint">${localize(ctx.hass, 'violin_none')}</div>`
                  : html`<svg class="hz-svg" viewBox="0 0 1000 ${rowPx}" preserveAspectRatio="none" aria-hidden="true">
                      ${rowDrawing(r, x, rowPx, o)}
                    </svg>`
              }
            </div>`,
        )}
        ${tooltip ? hoverLayer(rows, frame, ctx, plotPx, baseline, o) : nothing}
      </div>
      ${
        o.xAxis
          ? html`<div class="x-axis">
              ${axis.ticks.map((t) => {
                const left = axis.x(t);
                const edge = left < 0.05 ? 'start' : left > 0.95 ? 'end' : '';
                return html`<span class="axis-label ${edge}" style="left:${pct(left)}"
                  >${timeLabel(t, axis.unit, span, ctx.hass, axis.offset)}</span
                >`;
              })}
            </div>`
          : nothing
      }
    </div>`,
    o.legend && layout.header !== 'hidden' ? legend(rows, baseline, step, o, ctx) : nothing,
  );
}

const HORIZON_FIELDS: FieldBinding[] = [
  ...HISTORY_FIELDS,
  { name: 'horizon_layers', path: ['layers'], default: 3 },
  { name: 'horizon_step', path: ['step'] },
  { name: 'horizon_row_height', path: ['row_height'] },
  { name: 'horizon_above_color', path: ['above_color'] },
  { name: 'horizon_below_color', path: ['below_color'] },
  { name: 'legend', path: ['legend'], default: true },
  { name: 'x_axis', path: ['x_axis'], default: true },
  { name: 'grid_vertical', path: ['gridlines', 'vertical'], default: false },
  { name: 'tooltip', path: ['tooltip'], default: true },
  { name: 'compact', path: ['compact'], default: false },
];

/** The baseline (default 0, a number or an entity), then the span, shades, colours and display. */
export function horizonEditor(ctx: ChartEditorContext): TemplateResult {
  const schema = cachedSchema(`horizon|${historyVariant(ctx.config)}`, ctx.hass, () => [
    ...historySchema(ctx.hass, ctx.config),
    {
      type: 'grid',
      name: '',
      schema: [
        { name: 'horizon_layers', selector: { number: { min: MIN_LAYERS, max: MAX_LAYERS, mode: 'box' } } },
        { name: 'horizon_step', selector: { number: { min: 0, mode: 'box', step: 'any' } } },
      ],
    },
    {
      name: 'horizon_row_height',
      selector: { number: { min: MIN_ROW_PX, max: MAX_ROW_PX, mode: 'box', unit_of_measurement: 'px' } },
    },
    {
      type: 'grid',
      name: '',
      schema: [
        { name: 'horizon_above_color', selector: { text: {} } },
        { name: 'horizon_below_color', selector: { text: {} } },
      ],
    },
    { name: 'legend', selector: { boolean: {} } },
    {
      type: 'grid',
      name: '',
      schema: [
        { name: 'x_axis', selector: { boolean: {} } },
        { name: 'grid_vertical', selector: { boolean: {} } },
        { name: 'tooltip', selector: { boolean: {} } },
        { name: 'compact', selector: { boolean: {} } },
      ],
    },
  ]);
  const setBaseline = (ev: CustomEvent) => {
    ev.stopPropagation();
    const next = { ...ctx.config };
    const value = ev.detail?.value as Limit | undefined;
    if (value === undefined || value === '') delete next.baseline;
    else next.baseline = value;
    ctx.commit(next);
  };
  const current = ctx.config.baseline;
  return html`<cd-limit-field
      class="hz-baseline"
      data-limit="baseline"
      .hass=${ctx.hass}
      .label=${localize(ctx.hass, 'editor_horizon_baseline')}
      .value=${typeof current === 'number' || typeof current === 'string' ? current : undefined}
      .defaultLabel=${'0'}
      @value-changed=${setBaseline}
    ></cd-limit-field>
    ${chartForm(ctx, 'chart', schema, HORIZON_FIELDS)}`;
}

export const horizon: ChartStyleModule = {
  layout: 'chart',
  group: 'history',
  height: 200,
  styles: css`
    ${frameStyles}
    ${gridStyles}
    ${tooltipStyles}
    ${layoutStyles}
    .hz-wrap {
      display: grid;
      grid-template-columns: fit-content(35%) minmax(0, 1fr);
      grid-template-rows: auto auto;
    }
    .hz-wrap.no-names {
      grid-template-columns: 0 minmax(0, 1fr);
    }
    .hz-names {
      grid-column: 1;
      grid-row: 1;
      display: flex;
      flex-direction: column;
      gap: var(--hz-gap);
      min-width: 0;
      padding-right: 10px;
    }
    .hz-name {
      display: flex;
      align-items: center;
      height: var(--hz-row);
      min-width: 0;
      font-size: 0.875em;
      cursor: pointer;
      border-radius: 4px;
      white-space: nowrap;
      overflow: hidden;
    }
    .hz-name span {
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .hz-name:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: -2px;
    }
    .hz-plot {
      position: relative;
      grid-column: 2;
      grid-row: 1;
      display: flex;
      flex-direction: column;
      gap: var(--hz-gap);
      min-width: 0;
    }
    .hz-row {
      position: relative;
      height: var(--hz-row);
      cursor: pointer;
    }
    .hz-track {
      position: absolute;
      inset: 0;
      border-radius: 3px;
      background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
    }
    .hz-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      display: block;
      clip-path: inset(0 100% 0 0);
      transition: clip-path var(--cd-duration) var(--cd-easing);
    }
    :host([ready]) .hz-svg {
      clip-path: inset(0 0 0 0);
    }
    .hz-band {
      stroke: none;
    }
    .hz-hint {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      padding: 0 8px;
      font-size: 0.75em;
      color: var(--secondary-text-color);
      white-space: nowrap;
      overflow: hidden;
    }
    .hz-grid {
      position: absolute;
      top: 0;
      bottom: 0;
      border-left: 1px dashed var(--divider-color, rgba(127, 127, 127, 0.25));
      pointer-events: none;
      z-index: 1;
    }
    .hz-diff {
      font-weight: 400;
      color: var(--secondary-text-color);
    }
    .hz-wrap .x-axis {
      position: relative;
      grid-column: 2;
      grid-row: 2;
      height: 18px;
    }
    .hz-wrap .x-axis .axis-label {
      top: 5px;
    }
    .hz-legend {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 14px;
      padding: 8px 0 0;
      font-size: 0.8125em;
      color: var(--secondary-text-color);
    }
    .hz-key {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      white-space: nowrap;
    }
    .frame.compact .hz-wrap .x-axis {
      height: 14px;
    }
    .frame.compact .hz-wrap .x-axis .axis-label {
      top: 3px;
    }
    .frame.compact .hz-legend {
      padding-top: 4px;
      font-size: 0.75em;
    }
  `,
  thumbnail: () => svg`
    ${[4, 16, 28].map(
      (y, i) => svg`
        <rect x="4" y=${y} width="56" height="9" rx="2" fill="var(--divider-color, rgba(127,127,127,.2))" />
        <path d=${
          i === 1
            ? `M4 ${y + 9} L14 ${y + 3} L26 ${y + 6} L38 ${y + 1} L50 ${y + 5} L60 ${y + 4} L60 ${y + 9}Z`
            : `M4 ${y + 9} L12 ${y + 7} L24 ${y + 2} L36 ${y + 5} L48 ${y + 8} L60 ${y + 6} L60 ${y + 9}Z`
        }
          fill=${i === 1 ? 'var(--primary-color, #03a9f4)' : 'var(--error-color, #db4437)'} fill-opacity="0.45" />
        <path d=${
          i === 1
            ? `M10 ${y + 9} L14 ${y + 6} L18 ${y + 9}Z M32 ${y + 9} L38 ${y + 4} L44 ${y + 9}Z`
            : `M18 ${y + 9} L24 ${y + 5} L30 ${y + 9}Z`
        }
          fill=${i === 1 ? 'var(--primary-color, #03a9f4)' : 'var(--error-color, #db4437)'} />`,
    )}`,
  validate,
  editor: horizonEditor,
  watch: baselineEntity,
  disconnect(host) {
    disconnectHistory(host);
    stopChartWidth(host);
    stopHover(host);
  },
  render,
};
