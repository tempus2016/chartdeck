import { css, html, nothing, svg } from 'lit';
import type { SVGTemplateResult, TemplateResult } from 'lit';
import { baseColor, onFillText } from '../bands';
import { SERIES_COLORS, shade } from '../chart/colors';
import { chartWidth, stopChartWidth } from '../chart/grid';
import { validateGroups } from '../chart/hierarchy';
import { mergeLoneGroups, nameSpot, packLayout } from '../chart/pack';
import type { PlacedCircle } from '../chart/pack';
import { fitText, textWidth } from '../chart/sankey';
import { tooltipStyles } from '../chart/tooltip';
import { cachedSchema, chartForm, choice } from '../editor/chart-editors';
import { GROUP_FIELDS, HIERARCHY_LABELS, groupBySchema, withGroupList } from '../editor/group-fields';
import type { FieldBinding } from '../editor/schemas';
import { localize } from '../localize';
import type { CardConfig, HomeAssistant } from '../types';
import type { ChartContext, ChartEditorContext, ChartStyleModule } from './index';
import { sharedUnit, totalText, treeFor } from './treemap';

export const PACKING_LABELS = ['auto', 'all', 'none'] as const;
export type PackingLabels = (typeof PACKING_LABELS)[number];

/** The drawing's height in px; its width follows the card. */
const HEIGHT = 240;
/** Px between circles in a group, between top-level circles, and kept free over the top. */
const PAD = 3;
const GROUP_GAP = 16;
const FLAT_GAP = 3;
const HEAD = 14;
/** Font sizes: a circle's name and value, and a group's name. */
const NAME_FONT = 11;
const VALUE_FONT = 10;
const GROUP_FONT = 11;
/** Radii from which a circle holds its name and value, or its name alone. */
const BOTH_R = 22;
const NAME_R = 12;

/** Which circle the pointer or keyboard is on, per card. */
const hovered = new WeakMap<HTMLElement, number>();

export interface LeafLabel {
  name: string;
  value: string;
  /** Inside the circle, or outside on a leader line. */
  inside: boolean;
}

/**
 * What a circle of radius `r` shows inside: name and value when both fit, the name alone when
 * only that does, else nothing (`auto`); `all` puts the name outside instead of nothing.
 */
export function leafLabel(
  r: number,
  name: string,
  value: string,
  mode: PackingLabels,
  show: { name: boolean; value: boolean },
): LeafLabel | undefined {
  if (mode === 'none' || (!show.name && !show.value)) return undefined;
  const room = 2 * r * 0.86;
  const n = show.name ? fitText(name, room, NAME_FONT) : '';
  const v = show.value && textWidth(value, VALUE_FONT) <= room ? value : '';
  if (r >= BOTH_R && (n || v)) return { name: n, value: v, inside: true };
  if (r >= NAME_R && (n || (!show.name && v))) return { name: n, value: n ? '' : v, inside: true };
  if (mode === 'all') return { name: show.name ? name : '', value: show.name ? '' : value, inside: false };
  return undefined;
}

/** The share of the whole a value is, as "37 %". */
export function shareText(value: number, total: number): string {
  if (!(total > 0)) return '';
  const p = (value / total) * 100;
  return `${p >= 10 || p === 0 ? Math.round(p) : p.toFixed(1)} %`;
}

function own(node: PlacedCircle['node'], key: 'color'): string | undefined {
  const v = (node.entity?.config as unknown as Record<string, unknown> | undefined)?.[key];
  return typeof v === 'string' && v ? v : undefined;
}

/** A leaf's colour as a name (palette or CSS), and the fill drawn from it. */
function leafPaint(c: PlacedCircle, grouped: boolean): { name: string; fill: string } {
  const mine = own(c.node, 'color');
  if (mine) return { name: mine, fill: baseColor(mine) };
  if (!grouped) {
    const name = SERIES_COLORS[(c.node.index ?? 0) % SERIES_COLORS.length];
    return { name, fill: baseColor(name) };
  }
  // Later circles in a group fade a little, as the treemap's tiles do, so neighbours read apart.
  const name = SERIES_COLORS[c.series % SERIES_COLORS.length];
  return { name, fill: shade(baseColor(name), Math.max(70, 100 - 12 * c.rank)) };
}

function leaf(
  c: PlacedCircle,
  ctx: ChartContext,
  grouped: boolean,
  mode: PackingLabels,
  set: (i: number | undefined) => () => void,
): SVGTemplateResult {
  const e = c.node.entity!;
  const index = c.node.index!;
  const paint = leafPaint(c, grouped);
  const label = leafLabel(c.r, e.name, e.display, mode, ctx.config.show);
  const text = onFillText(paint.name);
  return svg`<g class="leaf">
    <circle
      class="entity bubble"
      data-index=${index}
      tabindex="0"
      role="img"
      aria-label=${e.label}
      cx=${c.x.toFixed(1)}
      cy=${c.y.toFixed(1)}
      r=${Math.max(0.5, c.r).toFixed(1)}
      fill=${paint.fill}
      @pointerenter=${set(index)}
      @pointerleave=${set(undefined)}
      @focus=${set(index)}
      @blur=${set(undefined)}
    ></circle>
    ${label?.inside ? insideText(c, label, text) : nothing}
  </g>`;
}

function insideText(c: PlacedCircle, label: LeafLabel, text: 'dark' | 'light' | 'theme'): SVGTemplateResult {
  const both = label.name && label.value;
  const x = c.x.toFixed(1);
  return svg`<text class="leaf-label text-${text}" x=${x} text-anchor="middle" aria-hidden="true">
    ${label.name ? svg`<tspan class="name" x=${x} y=${(c.y + (both ? -1 : 4)).toFixed(1)}>${label.name}</tspan>` : nothing}
    ${
      label.value
        ? svg`<tspan class="value" x=${x} y=${(c.y + (both ? 11 : 4)).toFixed(1)}>${label.value}</tspan>`
        : nothing
    }
  </text>`;
}

/**
 * Names that don't fit inside go outside, along the line from the middle of the group (or of
 * the drawing) through the circle, with a short leader; pinned inside the drawing's edges.
 */
function outsideLabels(
  circles: PlacedCircle[],
  ctx: ChartContext,
  mode: PackingLabels,
  width: number,
  centres: Map<number, { x: number; y: number }>,
): SVGTemplateResult[] {
  if (mode !== 'all') return [];
  return circles
    .filter((c) => c.node.entity)
    .flatMap((c) => {
      const e = c.node.entity!;
      const label = leafLabel(c.r, e.name, e.display, mode, ctx.config.show);
      if (!label || label.inside) return [];
      const from = centres.get(c.series) ?? { x: width / 2, y: HEIGHT / 2 };
      let dx = c.x - from.x;
      let dy = c.y - from.y;
      const d = Math.hypot(dx, dy);
      [dx, dy] = d > 0.5 ? [dx / d, dy / d] : [0, -1];
      const sx = c.x + dx * c.r;
      const sy = c.y + dy * c.r;
      const ex = sx + dx * 10;
      const ey = sy + dy * 10;
      const text = label.name || label.value;
      const w = textWidth(text, NAME_FONT);
      const anchor = dx >= 0 ? 'start' : 'end';
      const tx = Math.min(Math.max(ex + (dx >= 0 ? 2 : -2), dx >= 0 ? 0 : w), width - (dx >= 0 ? w : 0));
      const ty = Math.min(Math.max(ey + 4, NAME_FONT), HEIGHT - 2);
      return [
        svg`<g class="outside" aria-hidden="true">
          <line class="leader" x1=${sx.toFixed(1)} y1=${sy.toFixed(1)} x2=${ex.toFixed(1)} y2=${ey.toFixed(1)}></line>
          <text class="leaf-label outside-label" x=${tx.toFixed(1)} y=${ty.toFixed(1)} text-anchor=${anchor}>${text}</text>
        </g>`,
      ];
    });
}

function groupOutline(c: PlacedCircle): SVGTemplateResult {
  const color = baseColor(SERIES_COLORS[c.series % SERIES_COLORS.length]);
  return svg`<circle
    class="group"
    cx=${c.x.toFixed(1)}
    cy=${c.y.toFixed(1)}
    r=${c.r.toFixed(1)}
    fill=${shade(color, 10)}
    stroke=${shade(color, 55)}
  ></circle>`;
}

function groupName(c: PlacedCircle, circles: PlacedCircle[], width: number): SVGTemplateResult {
  const name = fitText(c.node.name, Math.max(width - 4, 0), GROUP_FONT);
  const w = textWidth(name, GROUP_FONT);
  // Clear of every circle but its own and the groups round it (it may sit inside its parent).
  const around = (g: PlacedCircle) =>
    g.depth < c.depth && !g.node.entity && g.node.path.every((name, i) => c.node.path[i] === name);
  const others = circles.filter((g) => g !== c && !around(g));
  const spot = nameSpot(c, w, GROUP_FONT + 2, others, width, HEIGHT);
  const inside = spot.inside ? fitText(c.node.name, 2 * c.r * 0.7, GROUP_FONT) : name;
  return svg`<text
    class="group-name ${spot.inside ? 'inside' : ''}"
    x=${spot.x.toFixed(1)}
    y=${spot.y.toFixed(1)}
    text-anchor="middle"
    aria-hidden="true"
    >${inside}</text
  >`;
}

function tooltip(ctx: ChartContext, circles: PlacedCircle[], width: number, total: number, unit?: string) {
  const index = hovered.get(ctx.host);
  const c = index === undefined ? undefined : circles.find((p) => p.node.index === index);
  if (!c) return nothing;
  const e = c.node.entity!;
  const share = shareText(c.node.value, total);
  const of =
    unit !== undefined
      ? localize(ctx.hass, 'circle_packing_share', { share, total: totalText(total, ctx, unit) })
      : localize(ctx.hass, 'circle_packing_share_total', { share });
  const left = Math.min(Math.max(c.x, 80), width - 80);
  const above = c.y - c.r > 50;
  return html`<div
    class="tooltip packing-tip ${above ? 'above' : 'below'}"
    aria-hidden="true"
    style="left:${(left / width) * 100}%;top:${((above ? c.y - c.r : c.y + c.r) / HEIGHT) * 100}%"
  >
    <div class="tooltip-row">
      <span
        class="swatch"
        style="background:${
          leafPaint(
            c,
            circles.some((p) => !p.node.entity),
          ).fill
        }"
      ></span>
      <span class="tooltip-name">${e.name}</span>
      <span class="tooltip-value">${e.display}</span>
    </div>
    ${share ? html`<div class="tooltip-share">${of}</div>` : nothing}
  </div>`;
}

function render(ctx: ChartContext): TemplateResult {
  const width = Math.max(160, chartWidth(ctx) - 32);
  const root = mergeLoneGroups(treeFor(ctx));
  const mode = (ctx.raw.labels as PackingLabels | undefined) ?? 'auto';
  const grouped = root.children.some((c) => !c.entity && c.value > 0);
  const circles = packLayout(root, width, HEIGHT, {
    pad: PAD,
    gap: grouped ? GROUP_GAP : FLAT_GAP,
    head: grouped ? HEAD : 0,
  });
  const groups = circles.filter((c) => !c.node.entity);
  const leaves = circles.filter((c) => c.node.entity);
  const unit = sharedUnit(ctx.items);
  const noReading = ctx.items.map((e, index) => ({ e, index })).filter(({ e }) => !e.available);
  const set = (i: number | undefined) => () => {
    if (i === undefined) hovered.delete(ctx.host);
    else hovered.set(ctx.host, i);
    ctx.requestUpdate();
  };
  const sum = unit !== undefined && ctx.config.show.value && root.value > 0 ? totalText(root.value, ctx, unit) : '';
  const label = localize(ctx.hass, 'circle_packing_aria', {
    names: root.children
      .filter((c) => c.value > 0)
      .map((c) => c.name)
      .join(', '),
  });
  const centres = new Map(groups.filter((g) => g.depth === 1).map((g) => [g.series, { x: g.x, y: g.y }]));
  const body = leaves.length
    ? html`<div class="packing-wrap">
        <svg class="packing" viewBox="0 0 ${width} ${HEIGHT}" role="img" aria-label=${label}>
          <g class="groups">${groups.map(groupOutline)}</g>
          <g class="leaves">${leaves.map((c) => leaf(c, ctx, grouped, mode, set))}</g>
          <g class="names">
            ${ctx.config.show.name ? groups.map((g) => groupName(g, circles, width)) : nothing}
            ${outsideLabels(circles, ctx, mode, width, centres)}
          </g>
        </svg>
        ${tooltip(ctx, circles, width, root.value, unit)}
      </div>`
    : html`<div class="packing-message">${localize(ctx.hass, 'treemap_empty')}</div>`;
  return html`${
    sum ? html`<div class="packing-head">${localize(ctx.hass, 'treemap_total', { value: sum })}</div>` : nothing
  }
  ${body}
  ${
    noReading.length
      ? html`<div class="packing-missing">
          <span>${localize(ctx.hass, 'treemap_no_reading')}</span>
          ${noReading.map(
            ({ e, index }) =>
              html`<span class="entity" data-index=${index} tabindex="0" aria-label=${e.label}
                >${e.name} (${e.display})</span
              >`,
          )}
        </div>`
      : nothing
  }`;
}

const FIELDS: FieldBinding[] = [...GROUP_FIELDS, { name: 'circle_packing_labels', path: ['labels'], default: 'auto' }];

export function circlePackingEditor(ctx: ChartEditorContext): TemplateResult {
  const schema = cachedSchema('circle_packing', ctx.hass, () => [
    groupBySchema(ctx.hass),
    { name: 'circle_packing_labels', selector: choice(ctx.hass, 'circle_packing_labels', PACKING_LABELS) },
  ]);
  return chartForm(withGroupList(ctx), 'chart', schema, FIELDS, HIERARCHY_LABELS);
}

const ENTITY_FIELDS: FieldBinding[] = [
  { name: 'circle_packing_group', path: ['group'] },
  { name: 'circle_packing_color', path: ['color'] },
];

export function validateCirclePacking(raw: CardConfig): void {
  validateGroups(raw);
  if (raw.labels !== undefined && !PACKING_LABELS.includes(raw.labels as PackingLabels)) {
    throw new Error(`"labels" must be one of: ${PACKING_LABELS.join(', ')}`);
  }
}

export const circlePacking: ChartStyleModule = {
  layout: 'chart',
  group: 'totals',
  height: 280,
  styles: css`
    ${tooltipStyles}
    .packing-head {
      display: flex;
      justify-content: flex-end;
      min-height: 20px;
      padding-bottom: 6px;
      color: var(--secondary-text-color);
      font-size: 0.875em;
    }
    .packing-wrap {
      position: relative;
    }
    .packing {
      display: block;
      width: 100%;
      height: auto;
      overflow: visible;
    }
    .packing .group {
      stroke-width: 1;
      opacity: 0;
      transition: opacity var(--cd-duration) var(--cd-easing);
    }
    .packing .bubble {
      cursor: pointer;
      outline: none;
      transform-box: fill-box;
      transform-origin: center;
      transform: scale(0);
      transition: transform var(--cd-duration) var(--cd-easing);
    }
    .packing .leaf-label,
    .packing .group-name,
    .packing .outside {
      opacity: 0;
      transition: opacity var(--cd-duration) var(--cd-easing);
    }
    :host([ready]) .packing .group,
    :host([ready]) .packing .leaf-label,
    :host([ready]) .packing .group-name,
    :host([ready]) .packing .outside {
      opacity: 1;
    }
    :host([ready]) .packing .bubble {
      transform: none;
    }
    :host([static]) .packing .group,
    :host([static]) .packing .bubble,
    :host([static]) .packing .leaf-label,
    :host([static]) .packing .group-name,
    :host([static]) .packing .outside {
      transition: none;
    }
    .packing .bubble:hover,
    .packing .bubble:focus-visible {
      stroke: var(--primary-text-color);
      stroke-width: 2;
    }
    .packing .leaf-label {
      pointer-events: none;
      font-size: ${NAME_FONT}px;
    }
    .packing .leaf-label .name {
      font-weight: 500;
    }
    .packing .leaf-label .value {
      font-size: ${VALUE_FONT}px;
      opacity: 0.9;
    }
    .packing .text-light {
      fill: #fff;
    }
    .packing .text-dark {
      fill: rgba(0, 0, 0, 0.87);
    }
    .packing .text-theme,
    .packing .outside-label {
      fill: var(--primary-text-color);
    }
    .packing .leader {
      stroke: var(--secondary-text-color);
      stroke-width: 1;
      opacity: 0.7;
    }
    .packing .group-name {
      font-size: ${GROUP_FONT}px;
      font-weight: 500;
      fill: var(--secondary-text-color);
      pointer-events: none;
      /* A halo in the card's colour keeps a name readable where it crosses an outline. */
      paint-order: stroke;
      stroke: var(--card-background-color, #fff);
      stroke-width: 3px;
      stroke-linejoin: round;
    }
    .packing-tip {
      transform: translate(-50%, calc(-100% - 6px));
      pointer-events: none;
      z-index: 2;
      white-space: nowrap;
    }
    .packing-tip.below {
      transform: translate(-50%, 6px);
    }
    .packing-tip .swatch {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      flex: none;
    }
    .packing-tip .tooltip-value {
      margin-left: auto;
      padding-left: 8px;
      font-weight: 500;
    }
    .tooltip-share {
      color: var(--secondary-text-color);
    }
    .packing-message {
      display: flex;
      align-items: center;
      justify-content: center;
      height: ${HEIGHT}px;
      color: var(--secondary-text-color);
      font-size: 0.875em;
      text-align: center;
    }
    .packing-missing {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 12px;
      padding-top: 8px;
      font-size: 0.875em;
      color: var(--secondary-text-color);
    }
    .packing-missing .entity {
      cursor: pointer;
      border-radius: 4px;
    }
    .packing-missing .entity:focus-visible {
      outline: 2px solid var(--primary-color);
    }
  `,
  thumbnail: () => svg`
    <circle cx="22" cy="20" r="17" fill="var(--primary-color, #03a9f4)" fill-opacity="0.12"
      stroke="var(--primary-color, #03a9f4)" stroke-opacity="0.5" />
    <circle cx="17" cy="16" r="8" fill="var(--primary-color, #03a9f4)" />
    <circle cx="28" cy="25" r="6" fill="var(--primary-color, #03a9f4)" opacity="0.75" />
    <circle cx="16" cy="29" r="4" fill="var(--primary-color, #03a9f4)" opacity="0.6" />
    <circle cx="49" cy="15" r="11" fill="var(--warning-color, #ffa600)" fill-opacity="0.12"
      stroke="var(--warning-color, #ffa600)" stroke-opacity="0.5" />
    <circle cx="49" cy="15" r="7" fill="var(--warning-color, #ffa600)" />
    <circle cx="48" cy="33" r="5" fill="var(--success-color, #43a047)" />`,
  validate: validateCirclePacking,
  editor: circlePackingEditor,
  entityFields: (hass: HomeAssistant | undefined) => ({
    schema: cachedSchema('circle_packing_entity', hass, () => [
      {
        type: 'grid',
        name: '',
        schema: [
          { name: 'circle_packing_group', selector: { text: {} } },
          { name: 'circle_packing_color', selector: { text: {} } },
        ],
      },
    ]),
    fields: ENTITY_FIELDS,
  }),
  disconnect(host) {
    stopChartWidth(host);
    hovered.delete(host);
  },
  render,
};
