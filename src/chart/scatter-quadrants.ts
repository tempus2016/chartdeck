import { css, html, nothing } from 'lit';
import type { TemplateResult } from 'lit';
import { baseColor } from '../bands';
import type { CardConfig, HomeAssistant } from '../types';

/**
 * Quadrants on a scatter chart: a dashed line across at one value and up at another (each a number
 * or an entity's state), a name in each corner of the plot, and an optional tint per quadrant.
 *
 *   quadrants:
 *     x: 21                    # number or entity id
 *     y: input_number.damp_rh
 *     labels: { top_left: Cool & damp, top_right: Warm & damp, bottom_left: Cool & dry, bottom_right: Warm & dry }
 *     tint: { top_right: red, top_left: blue }
 */

export const QUADRANT_CORNERS = ['top_left', 'top_right', 'bottom_left', 'bottom_right'] as const;
export type Corner = (typeof QUADRANT_CORNERS)[number];

export interface QuadrantsConfig {
  x?: number | string;
  y?: number | string;
  labels?: Partial<Record<Corner, string>>;
  tint?: Partial<Record<Corner, string>>;
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** A number written as text ("21", "-0.5"), as the editor's text field gives it. */
const NUMERIC = /^\s*-?(\d+\.?\d*|\.\d+)\s*$/;
/** Something that looks like an entity id. */
const ENTITY_ID = /^[a-z_]+\.[a-z0-9_]+$/;

/** A divider is a number (or numeric text) or an entity id. */
function checkDivider(v: unknown, key: string): void {
  if (v === undefined) return;
  if (typeof v === 'number' && Number.isFinite(v)) return;
  if (typeof v === 'string' && (NUMERIC.test(v) || ENTITY_ID.test(v.trim()))) return;
  throw new Error(`"quadrants.${key}" must be a number or an entity id`);
}

/** Readable errors for `quadrants`. */
export function validateQuadrants(raw: CardConfig): void {
  const q = raw.quadrants;
  if (q === undefined) return;
  if (!isObject(q)) throw new Error('"quadrants" must be a list of options (x, y, labels, tint)');
  checkDivider(q.x, 'x');
  checkDivider(q.y, 'y');
  for (const k of ['labels', 'tint'] as const) {
    const v = q[k];
    if (v === undefined) continue;
    if (!isObject(v)) throw new Error(`"quadrants.${k}" must have ${QUADRANT_CORNERS.join(', ')}`);
    for (const [corner, text] of Object.entries(v)) {
      if (!QUADRANT_CORNERS.includes(corner as Corner)) {
        throw new Error(`"quadrants.${k}" corners must be one of: ${QUADRANT_CORNERS.join(', ')}`);
      }
      if (text !== undefined && text !== null && typeof text !== 'string') {
        throw new Error(`"quadrants.${k}.${corner}" must be text`);
      }
    }
  }
}

/** The card's quadrants, when set. */
export function quadrantsOf(raw: CardConfig): QuadrantsConfig | undefined {
  return isObject(raw.quadrants) ? (raw.quadrants as QuadrantsConfig) : undefined;
}

/** Entities whose state sets a divider, so the card redraws when they change. */
export function quadrantEntities(raw: CardConfig): string[] {
  const q = quadrantsOf(raw);
  if (!q) return [];
  return [q.x, q.y].filter((v): v is string => typeof v === 'string' && !NUMERIC.test(v)).map((v) => v.trim());
}

/**
 * Where a divider sits: the number itself, or the entity's state as a number. An entity that is
 * missing, unavailable or not a number gives none, and that line is left out.
 */
export function dividerValue(v: number | string | undefined, hass: HomeAssistant | undefined): number | undefined {
  if (typeof v === 'number') return Number.isFinite(v) ? v : undefined;
  if (typeof v !== 'string') return undefined;
  if (NUMERIC.test(v)) return Number(v);
  const state = hass?.states[v.trim()]?.state;
  const n = state === undefined || state.trim() === '' ? NaN : Number(state);
  return Number.isFinite(n) ? n : undefined;
}

/** A box as fractions of the plot, from its top-left corner. */
export interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Each quadrant's box, given where the dividers fall as fractions of the plot across (`fx`, from
 * the left) and down (`fy`, from the top). A divider past the edge leaves its quadrants empty.
 */
export function quadrantBoxes(fx: number, fy: number): Record<Corner, Box> {
  const x = clamp01(fx);
  const y = clamp01(fy);
  return {
    top_left: { left: 0, top: 0, width: x, height: y },
    top_right: { left: x, top: 0, width: 1 - x, height: y },
    bottom_left: { left: 0, top: y, width: x, height: 1 - y },
    bottom_right: { left: x, top: y, width: 1 - x, height: 1 - y },
  };
}

const pct = (n: number) => `${Math.round(n * 10000) / 100}%`;

/**
 * The quadrants over the plot: tints (both dividers known), the dashed dividers that fall inside
 * the plot, and the corner names. `fx` / `fy` are the dividers as fractions of the plot (across
 * from the left, down from the top), undefined when unknown.
 */
export function quadrantLayer(q: QuadrantsConfig, fx: number | undefined, fy: number | undefined): TemplateResult {
  const inside = (f: number | undefined): f is number => f !== undefined && f >= 0 && f <= 1;
  const boxes = fx !== undefined && fy !== undefined ? quadrantBoxes(fx, fy) : undefined;
  const tints = boxes
    ? QUADRANT_CORNERS.map((corner) => {
        const color = q.tint?.[corner];
        const b = boxes[corner];
        return color && b.width > 0 && b.height > 0
          ? html`<div
              class="quadrant-tint"
              style="left:${pct(b.left)};top:${pct(b.top)};width:${pct(b.width)};height:${pct(b.height)};background:${baseColor(color)}"
            ></div>`
          : nothing;
      })
    : [];
  const labels = QUADRANT_CORNERS.map((corner) => {
    const text = q.labels?.[corner];
    return text ? html`<span class="quadrant-label ${corner.replace('_', '-')}">${text}</span>` : nothing;
  });
  return html`<div class="quadrants">
    ${tints} ${inside(fx) ? html`<div class="quadrant-divider across" style="left:${pct(fx)}"></div>` : nothing}
    ${inside(fy) ? html`<div class="quadrant-divider down" style="top:${pct(fy)}"></div>` : nothing} ${labels}
  </div>`;
}

export const quadrantStyles = css`
  /* Behind the drawing: the plot area keeps it above the card, and the dots stay on top. */
  .plot-area:has(> .quadrants) {
    isolation: isolate;
  }
  .quadrants {
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none;
  }
  .quadrant-tint {
    position: absolute;
    opacity: 0.1;
  }
  .quadrant-divider {
    position: absolute;
    border: 0 dashed var(--secondary-text-color);
    opacity: 0.7;
  }
  .quadrant-divider.across {
    top: 0;
    bottom: 0;
    border-left-width: 1px;
  }
  .quadrant-divider.down {
    left: 0;
    right: 0;
    border-top-width: 1px;
  }
  .quadrant-label {
    position: absolute;
    max-width: 48%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 11px;
    line-height: 1.2;
    font-weight: 500;
    color: var(--secondary-text-color);
    text-shadow: 0 0 3px var(--card-background-color, #fff);
  }
  .quadrant-label.top-left {
    top: 2px;
    left: 4px;
  }
  .quadrant-label.top-right {
    top: 2px;
    right: 4px;
  }
  .quadrant-label.bottom-left {
    bottom: 2px;
    left: 4px;
  }
  .quadrant-label.bottom-right {
    bottom: 2px;
    right: 4px;
  }
`;

/* ------------------------------------------------------------- editor ------------------------------------------------------------- */

const cornerField = (group: 'labels' | 'tint', corner: Corner) => ({
  name: `scatter_quadrants_${group === 'tint' ? 'tint_' : ''}${corner}`,
  path: ['quadrants', group, corner],
});

/** Where each quadrant field lives in the card config. */
export const QUADRANT_FIELDS = [
  { name: 'scatter_quadrants_x', path: ['quadrants', 'x'] },
  { name: 'scatter_quadrants_y', path: ['quadrants', 'y'] },
  ...QUADRANT_CORNERS.map((c) => cornerField('labels', c)),
  ...QUADRANT_CORNERS.map((c) => cornerField('tint', c)),
];

const pair = (a: string, b: string) => ({
  type: 'grid',
  name: '',
  schema: [
    { name: a, selector: { text: {} } },
    { name: b, selector: { text: {} } },
  ],
});

/** The quadrant fields, in pairs: the two dividers, the corner names, then the tints. */
export const QUADRANT_SCHEMA = [
  pair('scatter_quadrants_x', 'scatter_quadrants_y'),
  pair('scatter_quadrants_top_left', 'scatter_quadrants_top_right'),
  pair('scatter_quadrants_bottom_left', 'scatter_quadrants_bottom_right'),
  pair('scatter_quadrants_tint_top_left', 'scatter_quadrants_tint_top_right'),
  pair('scatter_quadrants_tint_bottom_left', 'scatter_quadrants_tint_bottom_right'),
];
