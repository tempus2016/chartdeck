import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/chartdeck-card';
import { dividerValue, quadrantBoxes, quadrantEntities, validateQuadrants } from '../src/chart/scatter-quadrants';
import { scatter } from '../src/styles/scatter';
import type { CardConfig, HomeAssistant } from '../src/types';
import { makeHass } from './helpers/hass';

class Stub extends HTMLElement {
  [key: string]: unknown;
}
for (const tag of [
  'ha-form',
  'ha-expansion-panel',
  'ha-selector',
  'ha-entity-picker',
  'ha-icon-picker',
  'ha-icon-button',
  'ha-switch',
]) {
  if (!customElements.get(tag)) customElements.define(tag, class extends Stub {});
}
await import('../src/editor/chartdeck-card-editor');

type Card = HTMLElement & { setConfig(c: CardConfig): void; hass?: HomeAssistant; updateComplete: Promise<boolean> };

const now = Date.now();
const sec = (msAgo: number) => (now - msAgo) / 1000;
const H = 3_600_000;

const history = {
  'sensor.temp': [
    { s: '18', lu: sec(20 * H) },
    { s: '20', lu: sec(14 * H) },
    { s: '23', lu: sec(8 * H) },
    { s: '24', lu: sec(3 * H) },
  ],
  'sensor.rh': [
    { s: '45', lu: sec(19 * H) },
    { s: '55', lu: sec(13 * H) },
    { s: '68', lu: sec(7 * H) },
    { s: '62', lu: sec(2 * H) },
  ],
};

function hassWith(extra: Record<string, string> = {}) {
  const hass = makeHass({
    'sensor.temp': ['24', { friendly_name: 'Temperature', unit_of_measurement: '°C' }],
    'sensor.rh': ['62', { friendly_name: 'Humidity', unit_of_measurement: '%' }],
    ...extra,
  });
  hass.callWS = vi.fn(async () => history) as HomeAssistant['callWS'];
  return hass;
}

async function mount(config: Record<string, unknown>, hass = hassWith()) {
  const card = document.createElement('chartdeck-card') as Card;
  card.setConfig({
    type: 'custom:chartdeck-card',
    style: 'scatter',
    entities: ['sensor.temp', 'sensor.rh'],
    ...config,
  } as CardConfig);
  card.hass = hass;
  document.body.appendChild(card);
  await card.updateComplete;
  await new Promise((r) => setTimeout(r, 0));
  await card.updateComplete;
  return card;
}

const q = (card: Card, sel: string) => card.shadowRoot!.querySelector(sel);
const qa = (card: Card, sel: string) => [...card.shadowRoot!.querySelectorAll(sel)];
const pctOf = (el: Element, prop: 'left' | 'top') => parseFloat((el as HTMLElement).style[prop]) / 100;

afterEach(() => {
  document.body.innerHTML = '';
});

const LABELS = {
  top_left: 'Cool & damp',
  top_right: 'Warm & damp',
  bottom_left: 'Cool & dry',
  bottom_right: 'Warm & dry',
};

describe('quadrant maths', () => {
  it('reads a divider from a number, numeric text or an entity state', () => {
    const hass = hassWith({ 'input_number.limit': '60', 'sensor.off': 'unavailable', 'sensor.blank': '' });
    expect(dividerValue(21, hass)).toBe(21);
    expect(dividerValue('21.5', hass)).toBe(21.5);
    expect(dividerValue('input_number.limit', hass)).toBe(60);
    expect(dividerValue('sensor.off', hass)).toBeUndefined();
    expect(dividerValue('sensor.blank', hass)).toBeUndefined();
    expect(dividerValue('sensor.gone', hass)).toBeUndefined();
    expect(dividerValue(undefined, hass)).toBeUndefined();
    expect(dividerValue(NaN, hass)).toBeUndefined();
    expect(dividerValue('input_number.limit', undefined)).toBeUndefined();
  });

  it('splits the plot into four boxes, clamped to its edges', () => {
    const b = quadrantBoxes(0.25, 0.6);
    expect(b.top_left).toEqual({ left: 0, top: 0, width: 0.25, height: 0.6 });
    expect(b.top_right).toEqual({ left: 0.25, top: 0, width: 0.75, height: 0.6 });
    expect(b.bottom_left.top).toBe(0.6);
    expect(b.bottom_right.width).toBe(0.75);
    expect(b.bottom_right.height).toBeCloseTo(0.4);
    expect(quadrantBoxes(-1, 2).top_left).toEqual({ left: 0, top: 0, width: 0, height: 1 });
  });

  it('watches the entities that set a divider', () => {
    expect(quadrantEntities({} as CardConfig)).toEqual([]);
    const raw = { quadrants: { x: 'input_number.t', y: '60' } } as unknown as CardConfig;
    expect(quadrantEntities(raw)).toEqual(['input_number.t']);
    expect(scatter.watch!(raw)).toEqual(['input_number.t']);
  });

  it('gives readable errors', () => {
    const check = (quadrants: unknown) => () => validateQuadrants({ quadrants } as unknown as CardConfig);
    expect(check(5)).toThrow('"quadrants" must be a list of options');
    expect(check({ x: 'warm' })).toThrow('"quadrants.x" must be a number or an entity id');
    expect(check({ y: true })).toThrow('"quadrants.y" must be a number or an entity id');
    expect(check({ labels: ['a'] })).toThrow('"quadrants.labels" must have top_left');
    expect(check({ tint: { middle: 'red' } })).toThrow('corners must be one of');
    expect(check({ labels: { top_left: 3 } })).toThrow('"quadrants.labels.top_left" must be text');
    expect(check({ x: 21, y: 'sensor.rh', labels: LABELS, tint: { top_right: 'red' } })).not.toThrow();
    expect(check(undefined)).not.toThrow();
  });
});

describe('scatter quadrants', () => {
  it('draws dashed dividers, corner names and tints', async () => {
    const card = await mount({
      quadrants: { x: 21, y: 60, labels: LABELS, tint: { top_left: 'blue', top_right: 'red' } },
    });
    const across = q(card, '.quadrant-divider.across')!;
    const down = q(card, '.quadrant-divider.down')!;
    expect(pctOf(across, 'left')).toBeGreaterThan(0);
    expect(pctOf(across, 'left')).toBeLessThan(1);
    expect(pctOf(down, 'top')).toBeGreaterThan(0);
    expect(pctOf(down, 'top')).toBeLessThan(1);
    expect(qa(card, '.quadrant-label').map((e) => e.textContent)).toEqual(Object.values(LABELS));
    expect(q(card, '.quadrant-label.bottom-right')!.textContent).toBe('Warm & dry');
    const tints = qa(card, '.quadrant-tint') as HTMLElement[];
    expect(tints).toHaveLength(2);
    expect(tints[0].style.background).toContain('--info-color');
    // Top left ends where the line across sits.
    expect(parseFloat(tints[0].style.width)).toBeCloseTo(parseFloat((across as HTMLElement).style.left), 1);
  });

  it('stretches the axes to show a divider beyond the readings', async () => {
    const card = await mount({ quadrants: { x: 30, y: 90 } });
    const bottom = qa(card, '.x-axis .axis-label').map((e) => Number(e.textContent));
    expect(Math.max(...bottom)).toBeGreaterThanOrEqual(30);
    const side = qa(card, '.y-axis .axis-label').map((e) => Number(e.textContent!.replace(/[^\d.-]/g, '')));
    expect(Math.max(...side)).toBeGreaterThanOrEqual(90);
  });

  it('takes a divider from an entity, and leaves out one that is unavailable', async () => {
    const card = await mount(
      { quadrants: { x: 'input_number.warm', y: 'sensor.damp', labels: LABELS, tint: { top_left: 'blue' } } },
      hassWith({ 'input_number.warm': '21', 'sensor.damp': 'unavailable' }),
    );
    expect(q(card, '.quadrant-divider.across')).not.toBeNull();
    expect(q(card, '.quadrant-divider.down')).toBeNull();
    // Tints need both lines; names stay in their corners.
    expect(q(card, '.quadrant-tint')).toBeNull();
    expect(qa(card, '.quadrant-label')).toHaveLength(4);
  });

  it('leaves out a fixed range that hides the divider, and is off against time', async () => {
    const card = await mount({ x_min: 22, x_max: 30, quadrants: { x: 5, y: 60 } });
    expect(q(card, '.quadrant-divider.across')).toBeNull();
    expect(q(card, '.quadrant-divider.down')).not.toBeNull();
    const time = await mount({
      against: 'time',
      entities: ['sensor.temp'],
      quadrants: { x: 21, y: 20, labels: LABELS },
    });
    expect(q(time, '.quadrants')).toBeNull();
    expect(q(await mount({}), '.quadrants')).toBeNull();
  });

  it('checks its options through the card', () => {
    const card = document.createElement('chartdeck-card') as Card;
    expect(() =>
      card.setConfig({
        type: 'x',
        style: 'scatter',
        entities: ['sensor.temp'],
        quadrants: { x: 'hot' },
      } as unknown as CardConfig),
    ).toThrow(/quadrants\.x/);
  });
});

describe('scatter quadrants editor', () => {
  it('writes the dividers, names and tints under quadrants', async () => {
    const ed = document.createElement('chartdeck-card-editor') as HTMLElement & {
      setConfig(c: CardConfig): void;
      hass?: unknown;
      updateComplete: Promise<boolean>;
    };
    const events: CardConfig[] = [];
    ed.addEventListener('config-changed', (e) => events.push((e as CustomEvent).detail.config));
    ed.hass = makeHass({});
    const raw = {
      type: 'custom:chartdeck-card',
      style: 'scatter',
      entities: ['sensor.temp', 'sensor.rh'],
    } as CardConfig;
    ed.setConfig(raw);
    document.body.appendChild(ed);
    await ed.updateComplete;
    const form = ed.shadowRoot!.querySelector('.section-chart ha-form') as Stub;
    const schema = JSON.stringify(form.schema);
    expect(schema).toContain('"scatter_quadrants_x"');
    expect(schema).toContain('"scatter_quadrants_tint_bottom_right"');
    form.dispatchEvent(
      new CustomEvent('value-changed', {
        detail: {
          value: {
            ...(form.data as object),
            scatter_quadrants_x: '21',
            scatter_quadrants_y: 'sensor.rh_limit',
            scatter_quadrants_top_left: 'Cool & damp',
            scatter_quadrants_tint_top_right: 'red',
          },
        },
      }),
    );
    expect(events.at(-1)).toEqual({
      ...raw,
      quadrants: { x: '21', y: 'sensor.rh_limit', labels: { top_left: 'Cool & damp' }, tint: { top_right: 'red' } },
    });
    // Clearing every field removes the option.
    ed.setConfig(events.at(-1)!);
    await ed.updateComplete;
    const again = ed.shadowRoot!.querySelector('.section-chart ha-form') as Stub;
    expect(again.data).toMatchObject({ scatter_quadrants_x: '21', scatter_quadrants_top_left: 'Cool & damp' });
    again.dispatchEvent(
      new CustomEvent('value-changed', {
        detail: {
          value: {
            ...(again.data as object),
            scatter_quadrants_x: '',
            scatter_quadrants_y: '',
            scatter_quadrants_top_left: '',
            scatter_quadrants_tint_top_right: '',
          },
        },
      }),
    );
    expect(events.at(-1)).toEqual(raw);
    ed.setConfig({ ...raw, against: 'time' } as CardConfig);
    await ed.updateComplete;
    const timeForm = ed.shadowRoot!.querySelector('.section-chart ha-form') as Stub;
    expect(JSON.stringify(timeForm.schema)).not.toContain('scatter_quadrants');
  });
});
