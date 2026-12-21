import { css, html, nothing, svg } from 'lit';
import type { TemplateResult } from 'lit';
import { baseColor } from '../bands';
import { valueAxis } from '../chart/axes';
import { chartWidth, stopChartWidth } from '../chart/grid';
import { MIN_PARETO_BARS, PARETO_THRESHOLD, columnAt, labelMode, pareto, percentText } from '../chart/pareto';
import type { Pareto, ParetoBar } from '../chart/pareto';
import { TOUCH_LINGER_MS, tooltipSide, tooltipStyles } from '../chart/tooltip';
import { cachedSchema, chartForm } from '../editor/chart-editors';
import type { FieldBinding } from '../editor/schemas';
import { fitNumber, formatNumber, withUnit } from '../format';
import { localize } from '../localize';
import type { ResolvedEntity } from '../resolve';
import type { CardConfig } from '../types';
import type { ChartContext, ChartEditorContext, ChartStyleModule } from './index';

/** Room the value labels left of the plot and the percentages right of it take, px. */
const LEFT_AXIS_PX = 40;
const RIGHT_AXIS_PX = 40;
/** Characters a value label fits in `LEFT_AXIS_PX`; longer ones shorten (4.8T). */
const AXIS_CHARS = 5;
/** Card padding either side, px. */
const CARD_PAD_PX = 32;
/** Members of Other listed by name in its tooltip before "and n more". */
const OTHER_LISTED = 5;

const isNumber = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);

/** The threshold from YAML: a percentage from 0 (no line) to just under 100. */
function thresholdOf(raw: CardConfig): number {
  return isNumber(raw.threshold) ? raw.threshold : PARETO_THRESHOLD;
}

function maxBarsOf(raw: CardConfig): number | undefined {
  return isNumber(raw.max_bars) ? raw.max_bars : undefined;
}

/* ---------------------------------------------------------------- hover --------------------------------------------------------------- */

interface HoverState {
  column?: number;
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

function setColumn(ctx: ChartContext, column: number | undefined): void {
  const state = hoverOf(ctx.host);
  if (state.timer !== undefined) clearTimeout(state.timer);
  state.timer = undefined;
  if (state.column === column) return;
  state.column = column;
  ctx.requestUpdate();
}

function hoverHandlers(ctx: ChartContext, count: number) {
  return {
    move(ev: PointerEvent) {
      const rect = (ev.currentTarget as HTMLElement).getBoundingClientRect();
      if (!(rect.width > 0)) return;
      setColumn(ctx, columnAt((ev.clientX - rect.left) / rect.width, count));
    },
    leave(ev: PointerEvent) {
      const state = hoverOf(ctx.host);
      if (ev.pointerType === 'touch' || ev.pointerType === 'pen') {
        if (state.timer !== undefined) clearTimeout(state.timer);
        state.timer = setTimeout(() => {
          state.timer = undefined;
          state.column = undefined;
          ctx.requestUpdate();
        }, TOUCH_LINGER_MS);
      } else {
        setColumn(ctx, undefined);
      }
    },
    focus(ev: FocusEvent) {
      const el = (ev.target as Element | null)?.closest?.<HTMLElement>('.pareto-col');
      if (el?.dataset.column !== undefined) setColumn(ctx, Number(el.dataset.column));
    },
    blur() {
      setColumn(ctx, undefined);
    },
  };
}

/* ---------------------------------------------------------------- drawing ------------------------------------------------------------- */

interface Shown {
  bar: ParetoBar;
  name: string;
  /** The value with its unit. */
  text: string;
  entity?: ResolvedEntity;
}

const pct = (n: number) => `${Math.round(n * 10000) / 100}%`;

function tooltip(ctx: ChartContext, shown: Shown[], column: number, plotPx: number) {
  const s = shown[column];
  if (!s) return nothing;
  const hass = ctx.hass;
  const x = (column + 0.5) / shown.length;
  const side = tooltipSide(x, plotPx);
  const percent = (share: number) => percentText(share, (n, d) => formatNumber(n, d, hass));
  const members = s.bar.members ?? [];
  const value = (i: number) => {
    const e = ctx.items[i];
    return withUnit(formatNumber(e.value ?? 0, e.decimals, hass), e.unit);
  };
  const row = (name: string, text: string, color?: string) =>
    html`<div class="tooltip-row">
      <span class="swatch" style=${color ? `background:${color}` : 'visibility:hidden'}></span>
      <span class="tooltip-name">${name}</span>
      <span class="tooltip-value">${text}</span>
    </div>`;
  return html`<div class="hover-layer" aria-hidden="true">
    <div class="tooltip ${side}" style=${side.startsWith('pin') ? '' : `left:${pct(x)}`}>
      <div class="tooltip-time">${s.name}</div>
      ${row(localize(hass, 'pareto_value'), s.text, s.bar.highlighted ? baseColor('primary') : 'var(--cd-pareto-muted)')}
      ${row(localize(hass, 'pareto_share'), percent(s.bar.share))}
      ${row(localize(hass, 'pareto_running'), percent(s.bar.running), 'var(--cd-pareto-line)')}
      ${members.slice(0, OTHER_LISTED).map((i) => row(ctx.items[i].name, value(i)))}
      ${
        members.length > OTHER_LISTED
          ? html`<div class="tooltip-row pareto-more">
              ${localize(hass, 'pareto_more', { n: members.length - OTHER_LISTED })}
            </div>`
          : nothing
      }
    </div>
  </div>`;
}

function footer(ctx: ChartContext, result: Pareto, threshold: number, totalText: string): TemplateResult {
  const hass = ctx.hass;
  const percent = percentText(result.vitalShare, (n, d) => formatNumber(n, d, hass));
  let summary = '';
  if (result.bars.length && result.total > 0) {
    summary =
      threshold > 0
        ? localize(hass, 'pareto_summary', { n: result.vital, of: result.counted, share: percent, total: totalText })
        : localize(hass, 'pareto_total', { total: totalText });
  }
  // Left out for having no number, or (with one) for being below zero: a Pareto adds up shares.
  const dropped = result.dropped.map((i) => ctx.items[i]);
  const none = dropped.filter((e) => !e.available).map((e) => e.name);
  const negative = dropped.filter((e) => e.available).map((e) => e.name);
  const line = (key: string, names: string[]) =>
    names.length
      ? html`<div class="pareto-left-out">${localize(hass, key, { names: names.join(', ') })}</div>`
      : nothing;
  if (!summary && !dropped.length) return html``;
  return html`<div class="pareto-foot">
    ${summary ? html`<div class="pareto-summary">${summary}</div>` : nothing} ${line('pareto_left_out', none)}
    ${line('pareto_left_out_negative', negative)}
  </div>`;
}

function drawing(ctx: ChartContext): TemplateResult {
  const { items, raw, hass } = ctx;
  const threshold = thresholdOf(raw);
  const result = pareto(
    items.map((e, index) => ({ index, value: e.available ? e.value : null })),
    threshold,
    maxBarsOf(raw),
  );
  if (result.bars.length === 0) {
    return html`<div class="chart-message">${localize(hass, 'pareto_no_values')}</div>
      ${footer(ctx, result, 0, '')}`;
  }
  // The total reads in the first counted entity's unit and decimals (mixed units add up as they are).
  const first = items[result.bars[0].index ?? result.bars[0].members![0]];
  const unit = first.unit;
  const decimals = first.decimals;
  const totalText = withUnit(formatNumber(result.total, decimals, hass), unit);
  if (result.total === 0) {
    return html`<div class="chart-message">${localize(hass, 'pareto_all_zero')}</div>
      ${footer(ctx, result, 0, totalText)}`;
  }
  const otherName = (b: ParetoBar) => localize(hass, 'pareto_other', { n: b.members!.length });
  const shown: Shown[] = result.bars.map((bar) => {
    const entity = bar.index === undefined ? undefined : items[bar.index];
    const places = entity?.decimals ?? decimals;
    return {
      bar,
      entity,
      name: entity ? entity.name : otherName(bar),
      text: withUnit(formatNumber(bar.value, places, hass), entity?.unit ?? unit),
    };
  });
  const n = shown.length;
  const maxValue = Math.max(...result.bars.map((b) => b.value));
  const axis = valueAxis([0, maxValue], { min: 0 }, 4);
  const top = axis.domain[1];
  const at = (v: number) => (top > 0 ? Math.max(0, Math.min(1, v / top)) : 0);
  const plotPx = Math.max(0, chartWidth(ctx) - CARD_PAD_PX - LEFT_AXIS_PX - RIGHT_AXIS_PX);
  const mode = labelMode(plotPx / n);
  const cut = threshold / 100;
  // Right-hand percentages; one too close to the threshold's own label is left out.
  const percents = [0, 0.25, 0.5, 0.75, 1].filter((p) => threshold <= 0 || Math.abs(p - cut) >= 0.12);
  const hover = tooltipOn(raw) ? hoverHandlers(ctx, n) : undefined;
  const column = hover ? hoverOf(ctx.host).column : undefined;
  const x = (i: number) => ((i + 0.5) / n) * 100;
  const line = shown.map((s, i) => `${x(i).toFixed(3)},${(100 - s.bar.running * 100).toFixed(3)}`).join(' ');
  const percent = (share: number) => percentText(share, (v, d) => formatNumber(v, d, hass));
  const aria = localize(hass, 'pareto_aria', {
    columns: shown.map((s) => `${s.name} ${s.text} (${percent(s.bar.share)})`).join(', '),
  });

  const columns = shown.map((s, i) => {
    const interactive = s.entity !== undefined;
    return html`<div
      class="pareto-col ${s.bar.highlighted ? 'vital' : ''} ${interactive ? 'entity' : 'other'} ${
        column === i ? 'hovered' : ''
      }"
      data-index=${s.bar.index ?? nothing}
      data-column=${i}
      tabindex=${interactive ? 0 : nothing}
      aria-label=${`${s.name}, ${s.text}, ${percent(s.bar.share)}`}
      style="--c0:${(i / n) * 100}%;--c1:${((i + 1) / n) * 100}%;--h:${at(s.bar.value) * 100}%"
    ></div>`;
  });
  const dots = shown.map(
    (s, i) => html`<span class="pareto-dot" style="left:${x(i)}%;bottom:${s.bar.running * 100}%"></span>`,
  );
  const names = shown.map(
    (s, i) =>
      html`<div
        class="pareto-name ${s.entity ? 'entity' : ''}"
        data-index=${s.bar.index ?? nothing}
        data-column=${i}
        title=${s.name}
      >
        <span>${s.name}</span>
      </div>`,
  );
  return html`<div class="pareto ${mode}" style="--n:${n}">
      <div class="pareto-body">
        <div class="pareto-axis left" aria-hidden="true">
          ${axis.ticks.map(
            (t) =>
              html`<span style="bottom:${at(t) * 100}%"
                >${fitNumber(t, Math.max(0, axis.decimals), hass, AXIS_CHARS)}</span
              >`,
          )}
        </div>
        <div
          class="pareto-plot ${hover ? 'hoverable' : ''}"
          role="img"
          aria-label=${aria}
          @pointermove=${hover?.move}
          @pointerdown=${hover?.move}
          @pointerleave=${hover?.leave}
          @focusin=${hover?.focus}
          @focusout=${hover?.blur}
        >
          ${axis.ticks.map((t) => html`<div class="pareto-grid" style="bottom:${at(t) * 100}%"></div>`)} ${columns}
          ${threshold > 0 ? html`<div class="pareto-threshold" style="bottom:${threshold}%"></div>` : nothing}
          <svg class="pareto-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <polyline points=${line}></polyline>
          </svg>
          ${dots} ${column !== undefined ? tooltip(ctx, shown, column, plotPx) : nothing}
        </div>
        <div class="pareto-axis right" aria-hidden="true">
          ${percents.map((p) => html`<span style="bottom:${p * 100}%">${percent(p)}</span>`)}
          ${
            threshold > 0 ? html`<span class="pareto-cut" style="bottom:${threshold}%">${percent(cut)}</span>` : nothing
          }
        </div>
      </div>
      <div class="pareto-names" aria-hidden="true">${names}</div>
    </div>
    ${footer(ctx, result, threshold, totalText)}`;
}

function tooltipOn(raw: CardConfig): boolean {
  return raw.tooltip !== false;
}

/* ---------------------------------------------------------------- editor -------------------------------------------------------------- */

const FIELDS: FieldBinding[] = [
  { name: 'pareto_threshold', path: ['threshold'], default: PARETO_THRESHOLD },
  { name: 'pareto_max_bars', path: ['max_bars'] },
  { name: 'tooltip', path: ['tooltip'], default: true },
];

export function paretoEditor(ctx: ChartEditorContext): TemplateResult {
  const schema = cachedSchema('pareto', ctx.hass, () => [
    {
      type: 'grid',
      name: '',
      schema: [
        { name: 'pareto_threshold', selector: { number: { min: 0, max: 99, step: 'any', mode: 'box' } } },
        { name: 'pareto_max_bars', selector: { number: { min: MIN_PARETO_BARS, mode: 'box' } } },
      ],
    },
    { name: 'tooltip', selector: { boolean: {} } },
  ]);
  return chartForm(ctx, 'chart', schema, FIELDS);
}

/** Checks `threshold`, `max_bars` and `tooltip`, with readable errors. */
export function validatePareto(raw: CardConfig): void {
  if (raw.threshold !== undefined && (!isNumber(raw.threshold) || raw.threshold < 0 || raw.threshold >= 100)) {
    throw new Error('"threshold" must be a number from 0 to 99');
  }
  if (
    raw.max_bars !== undefined &&
    (!isNumber(raw.max_bars) || !Number.isInteger(raw.max_bars) || raw.max_bars < MIN_PARETO_BARS)
  ) {
    throw new Error(`"max_bars" must be a whole number of at least ${MIN_PARETO_BARS}`);
  }
  if (raw.tooltip !== undefined && typeof raw.tooltip !== 'boolean') throw new Error('"tooltip" must be true or false');
}

function disconnect(host: HTMLElement): void {
  const state = hovers.get(host);
  if (state?.timer !== undefined) clearTimeout(state.timer);
  hovers.delete(host);
  stopChartWidth(host);
}

export const paretoChart: ChartStyleModule = {
  layout: 'chart',
  group: 'compare',
  height: 260,
  styles: css`
    ${tooltipStyles}
    .style-pareto {
      --cd-pareto-muted: color-mix(
        in srgb,
        var(--secondary-text-color, #727272) 40%,
        var(--card-background-color, #fff)
      );
      --cd-pareto-line: var(--warning-color, #f59e0b);
    }
    .pareto-body {
      display: grid;
      grid-template-columns: ${LEFT_AXIS_PX}px minmax(0, 1fr) ${RIGHT_AXIS_PX}px;
      height: 170px;
      padding-top: 8px;
    }
    .pareto-plot {
      position: relative;
      border-bottom: 1px solid var(--divider-color, rgba(127, 127, 127, 0.3));
    }
    .pareto-plot.hoverable {
      touch-action: pan-y;
    }
    .pareto-axis {
      position: relative;
      font-size: 0.6875em;
      color: var(--secondary-text-color);
      font-variant-numeric: tabular-nums;
    }
    .pareto-axis span {
      position: absolute;
      transform: translateY(50%);
      line-height: 1;
      white-space: nowrap;
    }
    .pareto-axis.left span {
      right: 6px;
    }
    .pareto-axis.right span {
      left: 6px;
    }
    .pareto-axis .pareto-cut {
      color: var(--primary-text-color);
      font-weight: 500;
    }
    .pareto-grid {
      position: absolute;
      left: 0;
      right: 0;
      border-top: 1px dashed var(--divider-color, rgba(127, 127, 127, 0.3));
      pointer-events: none;
    }
    .pareto-col {
      position: absolute;
      bottom: 0;
      left: calc(var(--c0) + (var(--c1) - var(--c0)) * 0.14);
      width: calc((var(--c1) - var(--c0)) * 0.72);
      height: max(var(--h), 1px);
      border-radius: 4px 4px 0 0;
      background: var(--cd-pareto-muted);
      transform-origin: 50% 100%;
      transform: scaleY(0);
      transition: transform var(--cd-duration) var(--cd-easing);
      outline: none;
    }
    .pareto-col.vital {
      background: linear-gradient(var(--primary-color), color-mix(in srgb, var(--primary-color) 80%, #fff));
    }
    .pareto-col.entity {
      cursor: pointer;
    }
    .pareto-col.hovered,
    .pareto-col:focus-visible {
      filter: brightness(1.12);
      box-shadow:
        0 0 0 2px var(--card-background-color, #fff),
        0 0 0 4px var(--primary-color);
    }
    :host([ready]) .pareto-col {
      transform: none;
    }
    .pareto-threshold {
      position: absolute;
      left: 0;
      right: 0;
      border-top: 1.5px dashed var(--secondary-text-color);
      opacity: 0.8;
      pointer-events: none;
    }
    .pareto-line {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      overflow: visible;
      pointer-events: none;
      opacity: 0;
      transition: opacity var(--cd-duration) var(--cd-easing);
    }
    .pareto-line polyline {
      fill: none;
      stroke: var(--cd-pareto-line);
      stroke-width: 2;
      stroke-linejoin: round;
      vector-effect: non-scaling-stroke;
    }
    .pareto-dot {
      position: absolute;
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--cd-pareto-line);
      border: 1.5px solid var(--card-background-color, #fff);
      transform: translate(-50%, 50%);
      pointer-events: none;
      opacity: 0;
      transition: opacity var(--cd-duration) var(--cd-easing);
    }
    :host([ready]) .pareto-line,
    :host([ready]) .pareto-dot {
      opacity: 1;
    }
    :host([static]) .pareto-col,
    :host([static]) .pareto-line,
    :host([static]) .pareto-dot {
      transition: none;
    }
    .pareto-names {
      display: grid;
      grid-template-columns: ${LEFT_AXIS_PX}px repeat(var(--n), minmax(0, 1fr)) ${RIGHT_AXIS_PX}px;
      font-size: 0.75em;
      color: var(--secondary-text-color);
    }
    .pareto-name:first-child {
      grid-column: 2;
    }
    .pareto-name {
      min-width: 0;
      position: relative;
    }
    .pareto-name.entity {
      cursor: pointer;
    }
    .pareto.level .pareto-name {
      padding: 4px 2px 0;
      text-align: center;
    }
    .pareto.level .pareto-name span {
      display: block;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .pareto.tilted .pareto-names {
      height: 64px;
    }
    .pareto.tilted .pareto-name span {
      position: absolute;
      top: 6px;
      right: 50%;
      max-width: 72px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      transform-origin: 100% 0;
      transform: rotate(-40deg);
    }
    .pareto-foot {
      padding-top: 6px;
      font-size: 0.875em;
      color: var(--secondary-text-color);
    }
    .pareto-summary {
      color: var(--primary-text-color);
    }
    .pareto-left-out {
      font-size: 0.9em;
      padding-top: 2px;
    }
    .pareto-more {
      color: var(--secondary-text-color);
      padding-left: 14px;
    }
    .style-pareto .chart-message {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 170px;
      color: var(--secondary-text-color);
      font-size: 0.875em;
      text-align: center;
    }
  `,
  thumbnail: () => svg`
    <rect x="6" y="8" width="9" height="28" rx="1.5" fill="var(--primary-color, #03a9f4)" />
    <rect x="18" y="18" width="9" height="18" rx="1.5" fill="var(--primary-color, #03a9f4)" />
    <rect x="30" y="25" width="9" height="11" rx="1.5" fill="var(--divider-color, #ccc)" />
    <rect x="42" y="29" width="9" height="7" rx="1.5" fill="var(--divider-color, #ccc)" />
    <polyline points="10.5,22 22.5,12 34.5,7 46.5,4" fill="none" stroke="var(--warning-color, #f59e0b)" stroke-width="2" stroke-linejoin="round" />
    <line x1="4" y1="9" x2="58" y2="9" stroke="var(--secondary-text-color, #727272)" stroke-width="1" stroke-dasharray="3 2" />`,
  validate: validatePareto,
  editor: paretoEditor,
  disconnect,
  render: drawing,
};
