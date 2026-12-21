import { css, html, nothing, svg } from 'lit';
import type { TemplateResult } from 'lit';
import { baseColor } from '../bands';
import { SERIES_COLORS } from '../chart/colors';
import {
  DIVERGING_SORT,
  captionAlign,
  divergingLayout,
  divergingOrder,
  labelRoom,
  pyramidLayout,
  pyramidOrder,
} from '../chart/diverging';
import type { DivergingSort, PyramidRow, PyramidSegment, PyramidSide } from '../chart/diverging';
import { cachedSchema, chartForm, choice } from '../editor/chart-editors';
import { setOption } from '../editor/edit';
import '../editor/limit-field';
import type { FieldBinding } from '../editor/schemas';
import { fitNumber, formatNumber, withUnit } from '../format';
import { localize } from '../localize';
import { shortDisplay } from '../resolve';
import type { ResolvedEntity } from '../resolve';
import type { CardConfig, HomeAssistant, Limit } from '../types';
import type { ChartContext, ChartEditorContext, ChartStyleModule, EntityFields } from './index';

export const DIVERGING_MODES = ['diverging', 'pyramid'] as const;
export type DivergingMode = (typeof DIVERGING_MODES)[number];
export const DIVERGING_LABELS = ['difference', 'value', 'none'] as const;
export type DivergingLabels = (typeof DIVERGING_LABELS)[number];
export const PYRAMID_LABELS = ['value', 'none'] as const;
export const PYRAMID_SORT = ['none', 'value'] as const;
export const DIVERGING_COLOR_BY = ['direction', 'band'] as const;
export type DivergingColorBy = (typeof DIVERGING_COLOR_BY)[number];
export const PYRAMID_SIDES = ['alternate', 'left', 'right'] as const;

/** Card options this chart reads, with their defaults. */
export interface DivergingOptions {
  mode: DivergingMode;
  /** A number, or an entity id whose state is the centre. */
  center: number | string;
  centerName?: string;
  sortBy: DivergingSort;
  labels: DivergingLabels;
  colorBy: DivergingColorBy;
  above: string;
  below: string;
}

/** A number written as text ("20.5") reads as that number; any other text is an entity id. */
function centerOf(raw: unknown): number | string {
  if (typeof raw === 'number') return raw;
  if (typeof raw === 'string' && raw.trim() !== '') {
    const n = Number(raw);
    return Number.isFinite(n) ? n : raw.trim();
  }
  return 0;
}

export function divergingOptions(raw: CardConfig): DivergingOptions {
  const mode = (raw.mode as DivergingMode | undefined) ?? 'diverging';
  const pyramid = mode === 'pyramid';
  const labels = (raw.labels as DivergingLabels | undefined) ?? (pyramid ? 'value' : 'difference');
  return {
    mode,
    center: centerOf(raw.center),
    centerName: typeof raw.center_name === 'string' ? raw.center_name : undefined,
    sortBy: (raw.sort_by as DivergingSort | undefined) ?? 'none',
    // A pyramid has no centre to differ from: its labels show the values.
    labels: pyramid && labels === 'difference' ? 'value' : labels,
    colorBy: (raw.color_by as DivergingColorBy | undefined) ?? 'direction',
    above: typeof raw.above_color === 'string' && raw.above_color ? raw.above_color : 'red',
    below: typeof raw.below_color === 'string' && raw.below_color ? raw.below_color : 'primary',
  };
}

const oneOf = (raw: CardConfig, key: string, values: readonly string[]) => {
  const v = raw[key];
  if (v !== undefined && !values.includes(v as string)) {
    throw new Error(`"${key}" must be one of: ${values.join(', ')}`);
  }
};

export function validateDiverging(raw: CardConfig): void {
  oneOf(raw, 'mode', DIVERGING_MODES);
  oneOf(raw, 'sort_by', DIVERGING_SORT);
  oneOf(raw, 'labels', DIVERGING_LABELS);
  oneOf(raw, 'color_by', DIVERGING_COLOR_BY);
  const c = raw.center;
  if (c !== undefined && c !== null && typeof c !== 'string' && !(typeof c === 'number' && Number.isFinite(c))) {
    throw new Error('"center" must be a number or an entity id, such as 20 or sensor.set_point');
  }
  if (raw.center_name !== undefined && raw.center_name !== null && typeof raw.center_name !== 'string') {
    throw new Error('"center_name" must be text');
  }
  (raw.entities ?? []).forEach((e, i) => {
    if (typeof e !== 'object' || !e) return;
    const own = e as { side?: unknown; group?: unknown; series?: unknown };
    if (own.side !== undefined && own.side !== 'left' && own.side !== 'right') {
      throw new Error(`Entity ${i + 1}: "side" must be one of: left, right`);
    }
    for (const key of ['group', 'series'] as const) {
      const v = own[key];
      if (v !== undefined && v !== null && typeof v !== 'string' && typeof v !== 'number') {
        throw new Error(`Entity ${i + 1}: "${key}" must be text`);
      }
    }
  });
}

/** The centre's value and name: a number as written, or an entity's state and friendly name. */
export function resolveCenter(
  center: number | string,
  hass: HomeAssistant,
): { value: number | null; name: string; entity?: string } {
  if (typeof center === 'number') return { value: center, name: '' };
  const stateObj = hass.states[center];
  const text = stateObj?.state;
  const n = text === undefined || text.trim() === '' ? NaN : Number(text);
  const friendly = stateObj?.attributes?.friendly_name;
  return {
    value: Number.isFinite(n) ? n : null,
    name: typeof friendly === 'string' && friendly ? friendly : center,
    entity: center,
  };
}

/**
 * "+1.4 °C" or "−0.8 °C": a difference with its sign, in the entity's decimals and unit. `short`
 * shortens a long number (+4.8T B), for a label beside its bar.
 */
export function differenceText(
  diff: number,
  e: ResolvedEntity,
  hass: HomeAssistant | undefined,
  short = false,
): string {
  const text = short
    ? fitNumber(Math.abs(diff), e.decimals, hass, LABEL_CHARS)
    : formatNumber(Math.abs(diff), e.decimals, hass);
  const zero = Number(text.replace(/[^\d]/g, '')) === 0;
  const sign = zero ? '' : diff < 0 ? '−' : '+';
  return withUnit(`${sign}${text}`, e.unit);
}

/** Characters of number a bar's label keeps before it shortens (4.8T): the labels' room comes off the bars. */
const LABEL_CHARS = 8;

const pct = (f: number) => `${(f * 100).toFixed(3)}%`;

function chartLabel(ctx: ChartContext): string {
  return localize(ctx.hass, 'chart_aria', {
    style: localize(ctx.hass, 'editor_style_diverging_bars'),
    names: ctx.items.map((e) => e.name).join(', '),
  });
}

function nameWidth(names: string[]): string {
  const longest = Math.max(0, ...names.map((n) => n.length));
  return `min(${Math.min(longest, 18) + 1}ch, 38cqw)`;
}

function renderDiverging(ctx: ChartContext, o: DivergingOptions): TemplateResult {
  const center = resolveCenter(o.center, ctx.hass);
  if (center.value === null) {
    return html`<div class="dv-message">${localize(ctx.hass, 'diverging_no_center', { name: center.name })}</div>`;
  }
  const values = ctx.items.map((e) => (e.available ? e.value : null));
  const layout = divergingLayout(values, center.value);
  const order = divergingOrder(values, center.value, o.sortBy);
  const { show } = ctx.config;
  const text = (i: number): string => {
    const e = ctx.items[i];
    const diff = layout.bars[i].diff;
    if (diff === null) return '–';
    if (o.labels === 'none' || !show.value) return '';
    return o.labels === 'value' ? shortDisplay(e, ctx.hass, LABEL_CHARS + 4) : differenceText(diff, e, ctx.hass, true);
  };
  const texts = ctx.items.map((_, i) => text(i));
  const below = texts.filter((_, i) => (layout.bars[i].diff ?? 0) < 0);
  const above = texts.filter((_, i) => (layout.bars[i].diff ?? 0) >= 0);
  const l = labelRoom(below);
  const r = labelRoom(above);
  const caption = o.centerName ?? center.name;
  const centerText = withUnit(formatNumber(center.value, ctx.items[0]?.decimals ?? 1, ctx.hass), sharedUnit(ctx.items));
  const describe = (i: number) => {
    const e = ctx.items[i];
    const diff = layout.bars[i].diff;
    if (diff === null) return e.label;
    return localize(ctx.hass, 'diverging_row_aria', {
      name: e.name,
      value: e.display,
      difference: differenceText(diff, e, ctx.hass),
      center: caption || centerText,
    });
  };
  const color = (e: ResolvedEntity, diff: number) =>
    o.colorBy === 'band' ? baseColor(e.band.color) : baseColor(diff < 0 ? o.below : o.above);
  const align = captionAlign(layout.zero);
  return html`<div
    class="dv ${show.name ? '' : 'no-names'}"
    style="--name-w:${nameWidth(ctx.items.map((e) => e.name))};--l:${l}px;--r:${r}px;--z:${layout.zero}"
    role="img"
    aria-label=${chartLabel(ctx)}
  >
    <div class="dv-body">
      <span class="dv-center" aria-hidden="true"></span>
      ${order.map((i) => {
        const e = ctx.items[i];
        const bar = layout.bars[i];
        const diff = bar.diff;
        const label = texts[i];
        const side = diff !== null && diff < 0 ? 'below' : 'above';
        return html`<div
          class="entity dv-row ${e.available ? '' : 'unavailable'}"
          data-index=${i}
          tabindex="0"
          role="img"
          aria-label=${describe(i)}
          title=${describe(i)}
        >
          ${show.name ? html`<span class="dv-name">${e.name}</span>` : nothing}
          <div class="dv-track">
            ${
              diff !== null && bar.to > bar.from
                ? html`<span
                    class="dv-bar ${side}"
                    style="left:${pct(bar.from)};width:${pct(bar.to - bar.from)};--c:${color(e, diff)}"
                  ></span>`
                : nothing
            }
            ${
              label
                ? html`<span
                    class="dv-label ${side} ${diff === null ? 'none' : ''}"
                    style=${side === 'below' ? `right:${pct(1 - bar.from)}` : `left:${pct(bar.to)}`}
                    >${label}</span
                  >`
                : nothing
            }
          </div>
        </div>`;
      })}
    </div>
    ${
      caption
        ? html`<div class="dv-caption-row" aria-hidden="true">
            <div class="dv-track">
              <span class="dv-caption ${align}" style="left:${pct(layout.zero)}">${caption}</span>
            </div>
          </div>`
        : nothing
    }
  </div>`;
}

/** The unit every entity shares, else ''. */
function sharedUnit(items: ResolvedEntity[]): string {
  const units = new Set(items.map((e) => e.unit));
  return units.size === 1 ? [...units][0] : '';
}

/** An entity's own pyramid field as text ('' when unset). */
function own(e: ResolvedEntity, key: 'group' | 'series' | 'color' | 'side'): string {
  const v = (e.config as unknown as Record<string, unknown>)[key];
  return typeof v === 'string' || typeof v === 'number' ? String(v).trim() : '';
}

/**
 * Each entity's pyramid colour: its own `color`, else its series' (series in order, left side's
 * first), else the first palette colour on the left and the second on the right.
 */
export function pyramidColors(rows: PyramidRow[], items: ResolvedEntity[], colorBy: DivergingColorBy): string[] {
  const series: string[] = [];
  const sideOf = new Map<number, PyramidSide>();
  for (const side of ['left', 'right'] as const) {
    for (const row of rows) {
      for (const seg of row[side]) {
        sideOf.set(seg.index, side);
        const s = own(items[seg.index], 'series');
        if (s && !series.includes(s)) series.push(s);
      }
    }
  }
  return items.map((e, i) => {
    if (colorBy === 'band') return baseColor(e.band.color);
    const color = own(e, 'color');
    if (color) return baseColor(color);
    const s = own(e, 'series');
    const n = s ? series.indexOf(s) : sideOf.get(i) === 'right' ? 1 : 0;
    return baseColor(SERIES_COLORS[n % SERIES_COLORS.length]);
  });
}

function sideTotal(segs: PyramidSegment[], total: number | null, ctx: ChartContext): string {
  if (total === null) return segs.length ? '–' : '';
  if (segs.length === 1) return ctx.items[segs[0].index].display;
  const first = ctx.items[segs.find((s) => s.size !== null)!.index];
  return withUnit(formatNumber(total, first.decimals, ctx.hass), first.unit);
}

function pyramidLegend(rows: PyramidRow[], ctx: ChartContext, colors: string[]): TemplateResult {
  const keys: { side: PyramidSide; name: string; color: string }[] = [];
  for (const side of ['left', 'right'] as const) {
    for (const row of rows) {
      for (const seg of row[side]) {
        const e = ctx.items[seg.index];
        const name = own(e, 'series') || e.name;
        if (!keys.some((k) => k.name === name)) keys.push({ side, name, color: colors[seg.index] });
      }
    }
  }
  const key = (k: { name: string; color: string }) =>
    html`<span class="dv-key"><span class="dv-swatch" style="background:${k.color}"></span>${k.name}</span>`;
  return html`<div class="dv-legend" aria-hidden="true">
    <span class="dv-legend-side">${keys.filter((k) => k.side === 'left').map(key)}</span>
    <span class="dv-legend-side right">${keys.filter((k) => k.side === 'right').map(key)}</span>
  </div>`;
}

function renderPyramid(ctx: ChartContext, o: DivergingOptions): TemplateResult {
  const inputs = ctx.items.map((e, index) => ({
    index,
    group: own(e, 'group'),
    side: (own(e, 'side') || undefined) as PyramidSide | undefined,
    value: e.available ? e.value : null,
  }));
  const layout = pyramidLayout(inputs);
  const rows = pyramidOrder(layout.rows, o.sortBy);
  const colors = pyramidColors(layout.rows, ctx.items, o.colorBy);
  const { show } = ctx.config;
  const labelled = o.labels !== 'none' && show.value;
  const ends = rows.map((row) => ({
    left: labelled ? sideTotal(row.left, row.leftTotal, ctx) : '',
    right: labelled ? sideTotal(row.right, row.rightTotal, ctx) : '',
  }));
  const room = labelRoom(ends.flatMap((t) => [t.left, t.right]));
  const named = show.name && rows.some((r) => r.group);
  const segment = (seg: PyramidSegment, side: PyramidSide) => {
    const e = ctx.items[seg.index];
    return html`<span
      class="entity dv-bar ${side === 'left' ? 'below' : 'above'} ${e.available ? '' : 'unavailable'}"
      data-index=${seg.index}
      tabindex="0"
      role="img"
      aria-label=${e.label}
      title=${e.label}
      style="${side === 'left' ? 'right' : 'left'}:calc(50% + 50% * ${seg.from});width:calc(50% * ${seg.to - seg.from});--c:${colors[seg.index]}"
    ></span>`;
  };
  const endLabel = (text: string, row: PyramidRow, side: PyramidSide) => {
    if (!text) return nothing;
    const segs = row[side];
    const reach = segs.length ? segs[segs.length - 1].to : 0;
    return html`<span
      class="dv-label ${side === 'left' ? 'below' : 'above'}"
      style="${side === 'left' ? 'right' : 'left'}:calc(50% + 50% * ${reach})"
      >${text}</span
    >`;
  };
  // On unless turned off: two sides mean nothing without saying which is which.
  const legend = (ctx.raw.show as { legend?: unknown } | undefined)?.legend !== false && o.colorBy !== 'band';
  return html`<div
    class="dv pyramid ${named ? '' : 'no-names'}"
    style="--name-w:${nameWidth(rows.map((r) => r.group))};--l:${room}px;--r:${room}px;--z:0.5"
    role="img"
    aria-label=${chartLabel(ctx)}
  >
    <div class="dv-body">
      <span class="dv-center" aria-hidden="true"></span>
      ${rows.map(
        (row, i) =>
          html`<div class="dv-row pyramid-row">
            ${named ? html`<span class="dv-name">${row.group}</span>` : nothing}
            <div class="dv-track">
              ${row.left.map((s) => segment(s, 'left'))} ${row.right.map((s) => segment(s, 'right'))}
              ${endLabel(ends[i].left, row, 'left')} ${endLabel(ends[i].right, row, 'right')}
            </div>
          </div>`,
      )}
    </div>
    ${legend ? pyramidLegend(layout.rows, ctx, colors) : nothing}
  </div>`;
}

const FIELDS: FieldBinding[] = [
  { name: 'diverging_mode', path: ['mode'], default: 'diverging' },
  { name: 'diverging_sort_by', path: ['sort_by'], default: 'none' },
  { name: 'diverging_labels', path: ['labels'], default: 'difference' },
  { name: 'diverging_color_by', path: ['color_by'], default: 'direction' },
  { name: 'diverging_above_color', path: ['above_color'], default: '' },
  { name: 'diverging_below_color', path: ['below_color'], default: '' },
  { name: 'diverging_center_name', path: ['center_name'], default: '' },
];

const PYRAMID_FIELDS: FieldBinding[] = [
  FIELDS[0],
  { name: 'diverging_pyramid_sort_by', path: ['sort_by'], default: 'none' },
  { name: 'diverging_pyramid_labels', path: ['labels'], default: 'value' },
  { name: 'diverging_pyramid_color_by', path: ['color_by'], default: 'direction' },
];

const grid = (...schema: unknown[]) => ({ type: 'grid', name: '', schema });

export function divergingEditor(ctx: ChartEditorContext): TemplateResult {
  const { mode } = divergingOptions(ctx.config);
  if (mode === 'pyramid') {
    const schema = cachedSchema('diverging-pyramid', ctx.hass, () => [
      grid(
        { name: 'diverging_mode', selector: choice(ctx.hass, 'diverging_mode', DIVERGING_MODES) },
        { name: 'diverging_pyramid_sort_by', selector: choice(ctx.hass, 'diverging_pyramid_sort_by', PYRAMID_SORT) },
      ),
      grid(
        { name: 'diverging_pyramid_labels', selector: choice(ctx.hass, 'diverging_pyramid_labels', PYRAMID_LABELS) },
        {
          name: 'diverging_pyramid_color_by',
          selector: choice(ctx.hass, 'diverging_pyramid_color_by', DIVERGING_COLOR_BY),
        },
      ),
    ]);
    return chartForm(ctx, 'chart', schema, PYRAMID_FIELDS);
  }
  const schema = cachedSchema('diverging', ctx.hass, () => [
    grid(
      { name: 'diverging_mode', selector: choice(ctx.hass, 'diverging_mode', DIVERGING_MODES) },
      { name: 'diverging_sort_by', selector: choice(ctx.hass, 'diverging_sort_by', DIVERGING_SORT) },
    ),
    grid(
      { name: 'diverging_labels', selector: choice(ctx.hass, 'diverging_labels', DIVERGING_LABELS) },
      { name: 'diverging_color_by', selector: choice(ctx.hass, 'diverging_color_by', DIVERGING_COLOR_BY) },
    ),
    grid(
      { name: 'diverging_above_color', selector: { text: {} } },
      { name: 'diverging_below_color', selector: { text: {} } },
    ),
    { name: 'diverging_center_name', selector: { text: {} } },
  ]);
  return html`${chartForm(ctx, 'chart', schema, FIELDS)}
    <cd-limit-field
      data-limit="center"
      .hass=${ctx.hass}
      .label=${localize(ctx.hass, 'editor_diverging_center')}
      .value=${ctx.config.center as Limit | undefined}
      .defaultLabel=${'0'}
      @value-changed=${(ev: CustomEvent) => {
        ev.stopPropagation();
        const next = setOption(ctx.config, ['center'], ev.detail?.value);
        if (next !== ctx.config) ctx.commit(next);
      }}
    ></cd-limit-field>`;
}

const ENTITY_FIELDS: FieldBinding[] = [
  { name: 'diverging_group', path: ['group'] },
  { name: 'diverging_side', path: ['side'], default: 'alternate' },
  { name: 'diverging_series', path: ['series'] },
  { name: 'diverging_color', path: ['color'] },
];

/** Pyramid mode reads a row, side, series and colour from each entity; diverging mode nothing. */
export function divergingEntityFields(hass: HomeAssistant | undefined, config: CardConfig): EntityFields | undefined {
  if (divergingOptions(config).mode !== 'pyramid') return undefined;
  return {
    schema: cachedSchema('diverging-entity', hass, () => [
      grid(
        { name: 'diverging_group', selector: { text: {} } },
        { name: 'diverging_side', selector: choice(hass, 'diverging_side', PYRAMID_SIDES) },
      ),
      grid({ name: 'diverging_series', selector: { text: {} } }, { name: 'diverging_color', selector: { text: {} } }),
    ]),
    fields: ENTITY_FIELDS,
  };
}

export const divergingBars: ChartStyleModule = {
  layout: 'chart',
  group: 'compare',
  height: 200,
  styles: css`
    .dv {
      --gap: 8px;
      --bar-h: 18px;
      container-type: inline-size;
      display: flex;
      flex-direction: column;
    }
    .dv-message {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 80px;
      padding: 8px;
      color: var(--secondary-text-color);
      font-size: 0.875em;
      text-align: center;
    }
    .dv-body {
      position: relative;
    }
    .dv-row,
    .dv-caption-row {
      display: grid;
      grid-template-columns: var(--name-w) minmax(0, 1fr);
      column-gap: var(--gap);
      align-items: center;
    }
    .dv.no-names .dv-row,
    .dv.no-names .dv-caption-row {
      grid-template-columns: minmax(0, 1fr);
    }
    .dv-row {
      height: 32px;
      border-radius: 6px;
      outline: none;
    }
    .dv-row.entity {
      cursor: pointer;
    }
    .dv-row.entity:focus-visible,
    .dv-bar.entity:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: -2px;
    }
    .dv-name {
      text-align: right;
      color: var(--primary-text-color);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 0.875em;
    }
    .dv.no-names .dv-name {
      display: none;
    }
    /* The plot: an inner box inset by the room the value labels need on each side. */
    .dv-track {
      position: relative;
      height: 100%;
      margin: 0 var(--r) 0 var(--l);
    }
    .dv-caption-row .dv-track {
      height: 18px;
    }
    .dv.no-names .dv-row > .dv-track,
    .dv.no-names .dv-caption-row > .dv-track {
      grid-column: 1;
    }
    .dv-row > .dv-track,
    .dv-caption-row > .dv-track {
      grid-column: -2;
    }
    /* One line down every row, where the centre sits. */
    .dv-center {
      position: absolute;
      top: 0;
      bottom: 0;
      left: calc(
        var(--name-w) + var(--gap) + var(--l) + (100% - var(--name-w) - var(--gap) - var(--l) - var(--r)) * var(--z)
      );
      width: 0;
      border-left: 1.5px solid var(--secondary-text-color);
      opacity: 0.6;
      z-index: 1;
      pointer-events: none;
    }
    .dv.no-names .dv-center {
      left: calc(var(--l) + (100% - var(--l) - var(--r)) * var(--z));
    }
    .dv-bar {
      position: absolute;
      top: 50%;
      height: var(--bar-h);
      transform: translateY(-50%);
      box-sizing: border-box;
    }
    .dv-bar::before {
      content: '';
      position: absolute;
      inset: 0;
      background: var(--c);
      transform: scaleX(0);
      transition: transform var(--cd-duration) var(--cd-easing);
    }
    .dv-bar.above::before {
      transform-origin: left;
      border-radius: 0 4px 4px 0;
    }
    .dv-bar.below::before {
      transform-origin: right;
      border-radius: 4px 0 0 4px;
    }
    :host([ready]) .dv-bar::before {
      transform: none;
    }
    :host([static]) .dv-bar::before {
      transition: none;
    }
    .dv-bar.entity {
      cursor: pointer;
      border-radius: 4px;
    }
    .dv-label,
    .dv-caption {
      position: absolute;
      top: 50%;
      font-size: 0.8125em;
      line-height: 1;
      white-space: nowrap;
      color: var(--secondary-text-color);
    }
    .dv-label.above {
      transform: translate(5px, -50%);
    }
    .dv-label.below {
      transform: translate(-5px, -50%);
    }
    .dv-label.none {
      opacity: 0.7;
    }
    .dv-caption {
      transform: translate(-50%, -50%);
      font-size: 0.75em;
    }
    .dv-caption.start {
      transform: translate(0, -50%);
    }
    .dv-caption.end {
      transform: translate(-100%, -50%);
    }
    .dv-row.unavailable .dv-name {
      color: var(--secondary-text-color);
    }

    /* Pyramid: two sides growing out from the middle. */
    .pyramid .dv-row {
      height: 30px;
    }
    .pyramid .dv-bar.below::before,
    .pyramid .dv-bar.above::before {
      border-radius: 0;
    }
    .dv-legend {
      display: flex;
      justify-content: space-between;
      gap: 4px 16px;
      padding-top: 8px;
      font-size: 0.8125em;
      color: var(--secondary-text-color);
    }
    .dv-legend-side {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 12px;
    }
    .dv-legend-side.right {
      justify-content: flex-end;
    }
    .dv-key {
      display: inline-flex;
      align-items: center;
      gap: 6px;
    }
    .dv-swatch {
      width: 10px;
      height: 10px;
      border-radius: 2px;
    }
  `,
  thumbnail: () => svg`
    <line x1="32" y1="3" x2="32" y2="37" stroke="var(--secondary-text-color, #727272)" stroke-width="1" />
    <rect x="32" y="6" width="22" height="6" rx="1.5" fill="var(--error-color, #db4437)" />
    <rect x="18" y="14" width="14" height="6" rx="1.5" fill="var(--primary-color, #03a9f4)" />
    <rect x="32" y="22" width="12" height="6" rx="1.5" fill="var(--error-color, #db4437)" />
    <rect x="8" y="30" width="24" height="6" rx="1.5" fill="var(--primary-color, #03a9f4)" />`,
  validate: validateDiverging,
  editor: divergingEditor,
  entityFields: divergingEntityFields,
  watch(raw) {
    const c = centerOf(raw.center);
    return typeof c === 'string' && (raw.mode ?? 'diverging') === 'diverging' ? [c] : [];
  },
  render(ctx) {
    const o = divergingOptions(ctx.raw);
    return o.mode === 'pyramid' ? renderPyramid(ctx, o) : renderDiverging(ctx, o);
  },
};
