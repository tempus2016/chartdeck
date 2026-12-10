import { css, html, nothing, svg } from 'lit';
import type { TemplateResult } from 'lit';
import { formatTime, timeZoneOf, validateAxisOptions } from '../chart/axes';
import { BUMP_GROUPS, BUMP_RANKS, bumpPath, bumpTable, labelStep, periodAt } from '../chart/bump';
import type { BumpRank, BumpTable } from '../chart/bump';
import { COLUMN_AGGREGATES, columnRaw } from '../chart/columns';
import {
  disconnectHistory,
  frameMessage,
  frameStyles,
  historyFrame,
  periodNav,
  validateHistoryOptions,
} from '../chart/frame';
import type { ChartSeries, HistoryFrame } from '../chart/frame';
import { chartWidth, stopChartWidth } from '../chart/grid';
import { dotSize, dotsPath, drawOrder, seriesStyle, validateSeriesStyle } from '../chart/series-style';
import { TOUCH_LINGER_MS, tooltipSide, tooltipStyles } from '../chart/tooltip';
import {
  HISTORY_FIELDS,
  cachedSchema,
  chartForm,
  choice,
  historySchema,
  historyVariant,
} from '../editor/chart-editors';
import { LINE_WIDTH_SELECTOR } from '../editor/schemas';
import type { FieldBinding } from '../editor/schemas';
import { formatNumber, withUnit } from '../format';
import type { Aggregate, GroupUnit } from '../history/group';
import { localize } from '../localize';
import type { CardConfig, HomeAssistant } from '../types';
import { fullPeriod, groupHeading } from './column';
import type { ChartContext, ChartEditorContext, ChartStyleModule } from './index';

/** Row height per rank, px, and in a compact card. */
const ROW_PX = 34;
const COMPACT_ROW_PX = 24;
/** A bump line's width when neither the card nor the entity sets one, px. */
const BUMP_LINE_WIDTH = 3;
/** Room the names either side take before the plot, px (as the CSS below sets them). */
const LEFT_NAMES_PX = 96;
const RIGHT_NAMES_PX = 128;
/** Below this card width the left-hand names are hidden (see the container query below). */
const NARROW_PX = 360;
/** Card padding either side, px. */
const CARD_PAD_PX = 32;
/** Periods closer than this (px) get no dots: they would merge into the line. */
const MIN_DOT_GAP_PX = 16;
/** Room one period label needs, px, by group unit. */
const LABEL_PX: Record<GroupUnit, number> = { hour: 64, day: 44, week: 44, month: 34 };
/** A weekday's short name ("Thu") needs less. */
const WEEKDAY_PX = 30;

const isColumnGroup = (v: unknown) => BUMP_GROUPS.includes(v as (typeof BUMP_GROUPS)[number]);

/* -------------------------------------------------------------- options --------------------------------------------------------------- */

function rankOf(raw: CardConfig): BumpRank {
  return raw.rank === 'lowest' ? 'lowest' : 'highest';
}

/** Check the bump chart's options, with its own grouping choices taken out first. */
export function validateBump(raw: CardConfig): void {
  if (raw.group_by !== undefined && !isColumnGroup(raw.group_by)) {
    throw new Error(`"group_by" must be one of: ${BUMP_GROUPS.join(', ')}`);
  }
  if (raw.aggregate !== undefined && !COLUMN_AGGREGATES.includes(raw.aggregate as (typeof COLUMN_AGGREGATES)[number])) {
    throw new Error(`"aggregate" must be one of: ${COLUMN_AGGREGATES.join(', ')}`);
  }
  const shared: Record<string, unknown> = { ...raw };
  if (raw.group_by === 'auto') delete shared.group_by;
  if (raw.aggregate === 'auto') delete shared.aggregate;
  validateHistoryOptions(shared as CardConfig);
  validateAxisOptions(raw);
  validateSeriesStyle(raw);
  if (raw.rank !== undefined && !BUMP_RANKS.includes(raw.rank as BumpRank)) {
    throw new Error(`"rank" must be one of: ${BUMP_RANKS.join(', ')}`);
  }
  for (const k of ['tooltip', 'compact']) {
    if (raw[k] !== undefined && typeof raw[k] !== 'boolean') throw new Error(`"${k}" must be true or false`);
  }
}

/* ------------------------------------------------------------- period names ----------------------------------------------------------- */

function dateFormat(hass: HomeAssistant | undefined, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  try {
    return new Intl.DateTimeFormat(hass?.locale?.language ?? 'en', { ...options, timeZone: timeZoneOf(hass) });
  } catch {
    return new Intl.DateTimeFormat('en', options);
  }
}

/**
 * A period's short name under the chart: "14:00" for an hour, "Thu" for a day in a span of up to
 * a week and a bit ("3 Dec" for longer ones), "1 Dec" for the week starting then, "Dec" for a month.
 */
export function periodTick(t: number, unit: GroupUnit, count: number, hass: HomeAssistant | undefined): string {
  if (unit === 'hour') return formatTime(t, hass);
  if (unit === 'month') return dateFormat(hass, { month: 'short' }).format(t);
  if (unit === 'day' && count <= 8) return dateFormat(hass, { weekday: 'short' }).format(t);
  return dateFormat(hass, { day: 'numeric', month: 'short' }).format(t);
}

/* ---------------------------------------------------------------- hover --------------------------------------------------------------- */

interface HoverState {
  /** Index into the drawn periods. */
  period?: number;
  /** Index into the card's items of the line in focus. */
  entity?: number;
  timer?: ReturnType<typeof setTimeout>;
}

const hovers = new WeakMap<HTMLElement, HoverState>();

function hoverOf(host: HTMLElement): HoverState {
  let state = hovers.get(host);
  if (!state) {
    state = {};
    hovers.set(host, state);
  }
  return state;
}

function setHover(ctx: ChartContext, next: { period?: number; entity?: number }): void {
  const state = hoverOf(ctx.host);
  if (state.timer !== undefined) clearTimeout(state.timer);
  state.timer = undefined;
  if (state.period === next.period && state.entity === next.entity) return;
  state.period = next.period;
  state.entity = next.entity;
  ctx.requestUpdate();
}

/** The line (`.bump-line` with a data-index) an event happened on, if any. */
function lineOf(ev: Event): number | undefined {
  const el = (ev.target as Element | null)?.closest?.<HTMLElement | SVGElement>('[data-index]');
  const index = el?.dataset.index;
  return index === undefined ? undefined : Number(index);
}

/**
 * Pointer handlers for the plot: the period under the pointer shows its ranking, and the line
 * under it (if any) is brought forward. A mouse leaving clears it at once; a finger lifting
 * leaves it up for a moment so it can be read.
 */
function hoverHandlers(ctx: ChartContext, count: number) {
  return {
    move(ev: PointerEvent) {
      const rect = (ev.currentTarget as HTMLElement).getBoundingClientRect();
      if (!(rect.width > 0)) return;
      setHover(ctx, { period: periodAt((ev.clientX - rect.left) / rect.width, count), entity: lineOf(ev) });
    },
    leave(ev: PointerEvent) {
      if (ev.pointerType === 'touch' || ev.pointerType === 'pen') {
        const state = hoverOf(ctx.host);
        if (state.timer !== undefined) clearTimeout(state.timer);
        state.timer = setTimeout(() => {
          state.timer = undefined;
          state.period = undefined;
          state.entity = undefined;
          ctx.requestUpdate();
        }, TOUCH_LINGER_MS);
      } else {
        setHover(ctx, {});
      }
    },
  };
}

/* ---------------------------------------------------------------- drawing ------------------------------------------------------------- */

interface Line {
  series: ChartSeries;
  /** Row per drawn period (null with no value). */
  slots: (number | null)[];
  ranks: (number | null)[];
  values: (number | null)[];
  width: number;
  dots: boolean;
  onTop: boolean;
}

const pct = (n: number) => `${Math.round(n * 10000) / 100}%`;

/** "Ranked by the average each day, highest first". */
function caption(hass: HomeAssistant | undefined, aggregate: Aggregate, unit: GroupUnit, rank: BumpRank): string {
  return localize(hass, 'bump_caption', {
    measure: localize(hass, `bump_measure_${aggregate}`),
    each: localize(hass, `bump_each_${unit}`),
    order: localize(hass, `bump_rank_${rank}_first`),
  });
}

function tooltip(
  ctx: ChartContext,
  lines: Line[],
  period: number,
  heading: string,
  focus: number | undefined,
  count: number,
  plotPx: number,
): TemplateResult | typeof nothing {
  const ranked = lines
    .filter((l) => l.slots[period] !== null)
    .sort((a, b) => (a.slots[period] as number) - (b.slots[period] as number));
  if (!ranked.length) return nothing;
  const x = (period + 0.5) / count;
  const side = tooltipSide(x, plotPx);
  const hass = ctx.hass;
  return html`<div class="hover-layer" aria-hidden="true">
    <div class="crosshair" style="left:${pct(x)}"></div>
    <div class="tooltip ${side}" style=${side.startsWith('pin') ? '' : `left:${pct(x)}`}>
      <div class="tooltip-time">${heading}</div>
      ${ranked.map((l) => {
        const e = l.series.entity;
        const v = l.values[period] as number;
        return html`<div class="tooltip-row ${focus === l.series.index ? 'bump-focus-row' : ''}">
          <span class="swatch" style="background:${l.series.color}"></span>
          <span class="tooltip-name">${localize(hass, 'bump_ranked', { rank: l.ranks[period]!, name: e.name })}</span>
          <span class="tooltip-value">${withUnit(formatNumber(v, e.decimals, hass), e.unit)}</span>
        </div>`;
      })}
    </div>
  </div>`;
}

function drawing(ctx: ChartContext, frame: HistoryFrame, table: BumpTable, rank: BumpRank): TemplateResult {
  const { hass, raw } = ctx;
  const group = frame.group!;
  const compact = raw.compact === true;
  const row = compact ? COMPACT_ROW_PX : ROW_PX;
  const rows = table.rows;
  const height = rows * row;
  const count = table.periods.length;
  const points = frame.series[0]?.points ?? [];
  const times = table.periods.map((p) => points[p].t);
  const ends = table.periods.map((p) => points[p].end ?? points[p].t);
  // The card's own width less what the names take; under NARROW_PX the left names are hidden.
  const card = chartWidth(ctx);
  const plotPx = Math.max(40, card - CARD_PAD_PX - RIGHT_NAMES_PX - (card >= NARROW_PX ? LEFT_NAMES_PX : 0) - 16);
  const gap = plotPx / Math.max(1, count);
  const weekdays = group.unit === 'day' && count <= 8;
  const step = labelStep(count, plotPx - gap, weekdays ? WEEKDAY_PX : LABEL_PX[group.unit]);
  const styleRaw = { ...raw, line_width: raw.line_width ?? BUMP_LINE_WIDTH, dots: raw.dots !== false } as CardConfig;
  const lines: Line[] = frame.series.map((s) => {
    const k = s.index;
    const own = seriesStyle(s.entity.config, styleRaw);
    return {
      series: s,
      slots: table.slots[k],
      ranks: table.ranks[k],
      values: table.values[k],
      width: own.width,
      dots: own.dots && gap >= MIN_DOT_GAP_PX,
      onTop: own.onTop,
    };
  });
  const hover = raw.tooltip !== false ? hoverHandlers(ctx, count) : undefined;
  const state = hover ? hoverOf(ctx.host) : undefined;
  const focus = state?.entity;
  const period = state?.period;

  const VIEW_W = 1000;
  const xAt = (i: number) => ((i + 0.5) / count) * VIEW_W;
  const yAt = (slot: number) => (slot - 0.5) * row;
  const xy = (l: Line) => l.slots.map((s, i) => (s === null ? null : { x: xAt(i), y: yAt(s) }));
  const marks = (l: Line, copy: boolean) => {
    const pts = xy(l);
    const d = bumpPath(pts);
    const dots = l.dots
      ? dotsPath(pts.filter((p): p is { x: number; y: number } => p !== null).map((p) => [p.x, p.y]))
      : '';
    // A period on its own (no neighbour either side) shows as a dot even when dots are off.
    const lone = pts
      .map((p, i) => (p && !pts[i - 1] && !pts[i + 1] ? ([p.x, p.y] as [number, number]) : null))
      .filter((p): p is [number, number] => p !== null);
    const size = dotSize(l.width) + 1;
    const ring = `stroke:var(--card-background-color, #fff);stroke-width:${size + 2}px`;
    const fill = `stroke:${l.series.color};stroke-width:${size}px`;
    const all = dots || dotsPath(lone);
    return svg`<g
      class="bump-line ${copy ? 'bump-copy' : 'entity'} ${focus !== undefined && focus !== l.series.index && !copy ? 'dim' : ''}"
      data-index=${copy ? nothing : l.series.index}
    >
      ${d ? svg`<path class="hit" d=${d}></path>` : nothing}
      ${d ? svg`<path class="stroke" d=${d} style="stroke:${l.series.color};stroke-width:${l.width}px"></path>` : nothing}
      ${all ? svg`<path class="dot ring" d=${all} style=${ring}></path><path class="dot" d=${all} style=${fill}></path>` : nothing}
    </g>`;
  };
  const ordered = drawOrder(lines, (l) => l.onTop);
  const focused = focus === undefined ? undefined : lines.find((l) => l.series.index === focus);

  const nameAt = (l: Line, at: number, side: 'left' | 'right') => {
    const slot = l.slots[at];
    if (slot === null) return nothing;
    const e = l.series.entity;
    const text = side === 'right' ? localize(hass, 'bump_ranked', { rank: l.ranks[at]!, name: e.name }) : e.name;
    const label = localize(hass, 'bump_entity_aria', {
      name: e.name,
      rank: l.ranks[at]!,
      period: groupHeading(times[at], ends[at], group.unit, hass),
    });
    const dim = focus !== undefined && focus !== l.series.index;
    return side === 'right'
      ? html`<div
          class="bump-name right entity ${dim ? 'dim' : ''}"
          data-index=${l.series.index}
          tabindex="0"
          aria-label=${label}
          style="top:${yAt(slot)}px;--color:${l.series.color}"
          @pointerenter=${hover ? () => setHover(ctx, { entity: l.series.index, period: count - 1 }) : nothing}
          @pointerleave=${hover ? () => setHover(ctx, {}) : nothing}
          @focus=${hover ? () => setHover(ctx, { entity: l.series.index, period: count - 1 }) : nothing}
          @blur=${hover ? () => setHover(ctx, {}) : nothing}
        >
          <span>${text}</span>
        </div>`
      : html`<div class="bump-name left ${dim ? 'dim' : ''}" aria-hidden="true" style="top:${yAt(slot)}px">
          <span>${text}</span>
        </div>`;
  };
  const ticks = times.map((t, i) =>
    i % step === (count - 1) % step
      ? html`<span class="bump-tick" style="left:${pct((i + 0.5) / count)}"
          >${periodTick(t, group.unit, count, hass)}</span
        >`
      : nothing,
  );
  const aria = localize(hass, 'chart_aria', {
    style: localize(hass, 'editor_style_bump'),
    names: lines
      .map((l) => {
        const last = l.ranks[count - 1];
        return last === null
          ? l.series.entity.name
          : localize(hass, 'bump_ranked', { rank: last, name: l.series.entity.name });
      })
      .join(', '),
  });
  return html`${periodNav(frame, ctx)}
    <div class="bump ${compact ? 'compact' : ''}" style="--rows:${rows};--row:${row}px">
      <div class="bump-names left-names" style="height:${height}px">${lines.map((l) => nameAt(l, 0, 'left'))}</div>
      <div
        class="bump-plot ${hover ? 'hoverable' : ''}"
        style="height:${height}px"
        role="img"
        aria-label=${aria}
        @pointermove=${hover?.move}
        @pointerdown=${hover?.move}
        @pointerleave=${hover?.leave}
      >
        <svg class="bump-svg" viewBox="-20 0 ${VIEW_W + 40} ${height}" preserveAspectRatio="none" aria-hidden="true">
          ${ordered.map((l) => marks(l, false))} ${focused ? marks(focused, true) : nothing}
        </svg>
        ${
          period !== undefined && period < count
            ? tooltip(
                ctx,
                lines,
                period,
                groupHeading(times[period], ends[period], group.unit, hass),
                focus,
                count,
                plotPx,
              )
            : nothing
        }
      </div>
      <div class="bump-names right-names" style="height:${height}px">
        ${lines.map((l) => nameAt(l, count - 1, 'right'))}
      </div>
      <div class="bump-ticks" aria-hidden="true">${ticks}</div>
    </div>
    ${compact ? nothing : html`<div class="bump-caption">${caption(hass, group.aggregate, group.unit, rank)}</div>`}`;
}

/* ---------------------------------------------------------------- editor -------------------------------------------------------------- */

/** The shared history fields with the bump chart's defaults: 7 days, grouping chosen for you. */
const BUMP_FIELDS: FieldBinding[] = [
  ...HISTORY_FIELDS.map((f) => {
    if (f.name === 'period_last') return { ...f, default: 7 };
    if (f.name === 'period_unit') return { ...f, default: 'day' };
    if (f.name === 'group_by' || f.name === 'aggregate') return { ...f, default: 'auto' };
    return f;
  }),
  { name: 'bump_rank', path: ['rank'], default: 'highest' },
  { name: 'line_width', path: ['line_width'], default: BUMP_LINE_WIDTH },
  { name: 'dots', path: ['dots'], default: true },
  { name: 'tooltip', path: ['tooltip'], default: true },
  { name: 'compact', path: ['compact'], default: false },
];

export function bumpEditor(ctx: ChartEditorContext): TemplateResult {
  // The shared period fields without their grouping row: the bump chart has its own choices.
  const period = { ...ctx.config, group_by: undefined };
  const schema = cachedSchema(`bump|${historyVariant(period)}`, ctx.hass, () => [
    ...historySchema(ctx.hass, period).slice(0, -1),
    {
      type: 'grid',
      name: '',
      schema: [
        { name: 'group_by', selector: choice(ctx.hass, 'group_by', BUMP_GROUPS) },
        { name: 'aggregate', selector: choice(ctx.hass, 'aggregate', COLUMN_AGGREGATES) },
      ],
    },
    { name: 'bump_rank', selector: choice(ctx.hass, 'bump_rank', BUMP_RANKS) },
    {
      type: 'grid',
      name: '',
      schema: [
        { name: 'line_width', selector: LINE_WIDTH_SELECTOR },
        { name: 'dots', selector: { boolean: {} } },
      ],
    },
    { name: 'tooltip', selector: { boolean: {} } },
    { name: 'compact', selector: { boolean: {} } },
  ]);
  return chartForm({ ...ctx, commit: (c) => ctx.commit(fullPeriod(c)) }, 'chart', schema, BUMP_FIELDS, {
    dots: 'editor_bump_dots',
  });
}

const ENTITY_FIELDS: FieldBinding[] = [
  { name: 'series_color', path: ['color'] },
  { name: 'line_width', path: ['line_width'] },
  { name: 'on_top', path: ['on_top'], default: false },
];

/* ---------------------------------------------------------------- module -------------------------------------------------------------- */

function disconnect(host: HTMLElement): void {
  disconnectHistory(host);
  stopChartWidth(host);
  const state = hovers.get(host);
  if (state?.timer !== undefined) clearTimeout(state.timer);
  hovers.delete(host);
}

export const bump: ChartStyleModule = {
  layout: 'chart',
  group: 'compare',
  height: 240,
  styles: css`
    ${frameStyles}
    ${tooltipStyles}
    .bump {
      display: grid;
      grid-template-columns: ${LEFT_NAMES_PX}px minmax(0, 1fr) ${RIGHT_NAMES_PX}px;
      column-gap: 8px;
      padding-top: 6px;
    }
    .bump-names {
      position: relative;
      min-width: 0;
      font-size: 0.8125em;
    }
    .bump.compact .bump-names {
      font-size: 0.75em;
    }
    .bump-name {
      position: absolute;
      left: 0;
      right: 0;
      transform: translateY(-50%);
      line-height: 1.2;
      white-space: nowrap;
      transition: opacity 0.15s;
    }
    .bump-name span {
      display: block;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .bump-name.left {
      text-align: right;
      color: var(--secondary-text-color);
    }
    .bump-name.right {
      cursor: pointer;
      border-radius: 4px;
      color: var(--primary-text-color);
      outline: none;
    }
    .bump-name.right span {
      border-left: 3px solid var(--color);
      padding-left: 5px;
    }
    .bump-name.right:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 1px;
    }
    .bump-name.dim {
      opacity: 0.35;
    }
    .bump-plot {
      position: relative;
      min-width: 0;
    }
    .bump-plot.hoverable {
      touch-action: pan-y;
    }
    .bump-svg {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      overflow: visible;
      clip-path: inset(-12px 100% -12px -12px);
      transition: clip-path var(--cd-duration) var(--cd-easing);
    }
    :host([ready]) .bump-svg {
      clip-path: inset(-12px -12px -12px -12px);
    }
    :host([static]) .bump-svg {
      transition: none;
    }
    .bump-svg path {
      fill: none;
      vector-effect: non-scaling-stroke;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .bump-svg .hit {
      stroke: transparent;
      stroke-width: 14px;
      pointer-events: stroke;
    }
    .bump-line.entity {
      cursor: pointer;
    }
    .bump-line {
      transition: opacity 0.15s;
    }
    .bump-line.dim {
      opacity: 0.2;
    }
    .bump-copy {
      pointer-events: none;
    }
    .bump-ticks {
      grid-column: 2;
      position: relative;
      height: 18px;
      margin-top: 4px;
      font-size: 0.75em;
      color: var(--secondary-text-color);
    }
    .bump-tick {
      position: absolute;
      top: 0;
      transform: translateX(-50%);
      white-space: nowrap;
    }
    .bump-caption {
      padding-top: 4px;
      font-size: 0.8125em;
      color: var(--secondary-text-color);
    }
    .bump-focus-row .tooltip-name {
      color: var(--primary-text-color);
      font-weight: 500;
    }
    /* Narrow cards: the right-hand names (with their rank) are enough. */
    @container (max-width: ${NARROW_PX - 1}px) {
      .bump {
        grid-template-columns: 0 minmax(0, 1fr) ${RIGHT_NAMES_PX - 24}px;
        column-gap: 6px;
      }
      .bump .left-names {
        visibility: hidden;
      }
    }
  `,
  thumbnail: () => svg`
    <path d="M8 10 C18 10 18 20 28 20 C38 20 38 10 48 10 C53 10 53 10 56 10" fill="none" stroke="var(--primary-color, #03a9f4)" stroke-width="2.5" stroke-linecap="round" />
    <path d="M8 20 C18 20 18 10 28 10 C38 10 38 30 48 30 C53 30 53 20 56 20" fill="none" stroke="var(--warning-color, #f59e0b)" stroke-width="2.5" stroke-linecap="round" />
    <path d="M8 30 C18 30 18 30 28 30 C38 30 38 20 48 20 C53 20 53 30 56 30" fill="none" stroke="var(--success-color, #1fae7a)" stroke-width="2.5" stroke-linecap="round" />
    ${[8, 28, 48].flatMap((x) => [10, 20, 30].map((y) => svg`<circle cx=${x} cy=${y} r="2.5" fill="var(--secondary-text-color, #727272)" />`))}`,
  validate: validateBump,
  editor: bumpEditor,
  entityFields: (hass) => ({
    schema: cachedSchema('bump-entity', hass, () => [
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'series_color', selector: { text: {} } },
          { name: 'line_width', selector: LINE_WIDTH_SELECTOR },
        ],
      },
      { name: 'on_top', selector: { boolean: {} } },
    ]),
    fields: ENTITY_FIELDS,
  }),
  disconnect,
  render(card) {
    const ctx = { ...card, raw: columnRaw(card.raw, card.items) };
    const frame = historyFrame(ctx);
    const message = frameMessage(frame, ctx);
    if (message) return html`${periodNav(frame, ctx)}${message}`;
    const rank = rankOf(ctx.raw);
    const values = card.items.map((_, i) => {
      const s = frame.series.find((x) => x.index === i);
      return s ? s.points.map((p) => p.v) : [];
    });
    const table = bumpTable(values, rank);
    if (!table.periods.length || !frame.group) {
      return html`${periodNav(frame, ctx)}
        <div class="chart-message">${localize(ctx.hass, 'chart_no_data')}</div>`;
    }
    return drawing(ctx, frame, table, rank);
  },
};
