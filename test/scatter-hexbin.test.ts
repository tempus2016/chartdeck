import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/chartdeck-card';
import {
  densityOptions,
  hexCell,
  hexCorners,
  hexShade,
  hexbin,
  hexbinLayer,
  validateDensity,
} from '../src/chart/hexbin';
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

/** 1200 readings each: irradiance and a solar output that follows it, with some spread. */
function bigHistory() {
  const sun: { s: string; lu: number }[] = [];
  const pv: { s: string; lu: number }[] = [];
  for (let i = 0; i < 1200; i++) {
    const t = sec((1200 - i) * 60_000);
    const irr = Math.round(500 + 450 * Math.sin(i / 37));
    sun.push({ s: String(irr), lu: t });
    pv.push({ s: String(Math.round(irr * 4 + 300 * Math.sin(i * 1.7))), lu: t + 0.5 });
  }
  return { 'sensor.sun': sun, 'sensor.pv': pv };
}

function hassWith(data: Record<string, { s: string; lu: number }[]> = bigHistory()) {
  const hass = makeHass({
    'sensor.sun': ['600', { friendly_name: 'Irradiance', unit_of_measurement: 'W/m²' }],
    'sensor.pv': ['2400', { friendly_name: 'Solar', unit_of_measurement: 'W' }],
  });
  hass.callWS = vi.fn(async () => data) as HomeAssistant['callWS'];
  return hass;
}

async function mount(config: Record<string, unknown>, hass = hassWith()) {
  const card = document.createElement('chartdeck-card') as Card;
  card.setConfig({
    type: 'custom:chartdeck-card',
    style: 'scatter',
    entities: ['sensor.sun', 'sensor.pv'],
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

function point(el: Element, type: string, fx: number, fy: number) {
  el.getBoundingClientRect = () => ({ left: 0, top: 0, width: 1000, height: 200, right: 1000, bottom: 200 }) as DOMRect;
  const ev = new MouseEvent(type, { bubbles: true, clientX: fx * 1000, clientY: fy * 200 });
  Object.defineProperty(ev, 'pointerType', { value: 'mouse' });
  el.dispatchEvent(ev);
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('hexbin maths', () => {
  it('puts a point in the hexagon whose centre is nearest', () => {
    const r = 10;
    // Every centre near the point, by brute force.
    const centres: [number, number][] = [];
    for (let row = -3; row <= 30; row++) {
      for (let col = -3; col <= 30; col++) centres.push([(col + (row & 1) / 2) * Math.sqrt(3) * r, row * 1.5 * r]);
    }
    let seed = 3;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    for (let i = 0; i < 2000; i++) {
      const px = rnd() * 400;
      const py = rnd() * 400;
      const c = hexCell(px, py, r);
      const d = Math.hypot(c.cx - px, c.cy - py);
      const best = Math.min(...centres.map(([x, y]) => Math.hypot(x - px, y - py)));
      expect(d).toBeCloseTo(best, 6);
      expect(d).toBeLessThanOrEqual(r + 1e-9);
    }
    expect(hexCell(0, 0, 10)).toEqual({ col: 0, row: 0, cx: 0, cy: 0 });
  });

  it('counts points per hexagon with the range of each reading', () => {
    const bins = hexbin(
      [
        { px: 1, py: 1, v: [10, 100] },
        { px: -2, py: 2, v: [12, 90] },
        { px: 50, py: 50, v: [30, 300] },
        { px: NaN, py: 0, v: [0, 0] },
      ],
      10,
    );
    expect(bins).toHaveLength(2);
    expect(bins[0]).toMatchObject({ count: 2, x: [10, 12], y: [90, 100] });
    expect(bins[1]).toMatchObject({ count: 1, x: [30, 30], y: [300, 300] });
    expect(hexbin([], 10)).toEqual([]);
  });

  it('shades by the square root of the count', () => {
    expect(hexShade(100, 100)).toBe(1);
    expect(hexShade(25, 100)).toBeCloseTo(0.575, 1);
    expect(hexShade(1, 100)).toBe(0.24);
    expect(hexShade(0, 100)).toBe(0);
    expect(hexShade(3, 0)).toBe(0);
  });

  it('draws regular, pointy-topped hexagons', () => {
    const c = hexCorners(0, 0, 10);
    expect(c).toHaveLength(6);
    expect(c[0][0]).toBeCloseTo(0);
    expect(c[0][1]).toBeCloseTo(-10);
    for (const [x, y] of c) expect(Math.hypot(x, y)).toBeCloseTo(10);
  });

  it('picks the hexagon under the pointer, the fuller one when series share it', () => {
    const layer = hexbinLayer(
      [
        { index: 1, color: 'red', points: [{ x: 500, y: 100, v: [1, 1] }] },
        {
          index: 2,
          color: 'blue',
          points: [
            { x: 500, y: 100, v: [1, 1] },
            { x: 501, y: 101, v: [2, 2] },
          ],
        },
      ],
      10,
      1000,
      200,
    );
    expect(layer.max).toBe(2);
    expect(layer.bins.map((b) => b.series)).toEqual([1, 2]);
    expect(layer.pick(0.5, 0.5)).toBe(1);
    expect(layer.pick(0.05, 0.05)).toBeUndefined();
  });

  it('reads and checks its options', () => {
    expect(densityOptions({} as CardConfig)).toEqual({ density: 'none', hexSize: 10 });
    expect(densityOptions({ density: 'hexbin', hex_size: 16 } as unknown as CardConfig)).toEqual({
      density: 'hexbin',
      hexSize: 16,
    });
    const check = (raw: Record<string, unknown>) => () => validateDensity(raw as CardConfig);
    expect(check({ density: 'kde' })).toThrow('"density" must be one of: none, hexbin');
    expect(check({ hex_size: 2 })).toThrow('"hex_size" must be a number from 4 to 40');
    expect(check({ hex_size: '8' })).toThrow('hex_size');
    expect(check({ density: 'hexbin', hex_size: 40 })).not.toThrow();
  });
});

describe('scatter hexbin', () => {
  it('draws shaded hexagons from every reading instead of dots, with a legend', async () => {
    const card = await mount({ density: 'hexbin' });
    expect(q(card, 'path.dots')).toBeNull();
    const hexes = qa(card, 'path.hexbin') as SVGElement[];
    expect(hexes.length).toBeGreaterThan(5);
    expect(hexes[0].getAttribute('fill')).toContain('--primary-color');
    const shades = hexes.map((h) => Number(h.style.fillOpacity));
    expect(Math.max(...shades)).toBe(1);
    expect(Math.min(...shades)).toBeGreaterThan(0);
    expect(Math.min(...shades)).toBeLessThan(1);
    const legend = q(card, '.hex-legend')!.textContent!.replace(/\s+/g, ' ').trim();
    expect(legend).toBe('Fewer More readings');
    expect(qa(card, '.hex-step')).toHaveLength(5);
    expect(q(card, 'svg.plot')!.getAttribute('role')).toBe('img');
    // A larger size makes fewer hexagons.
    const big = await mount({ density: 'hexbin', hex_size: 30 });
    expect(qa(big, 'path.hexbin').length).toBeLessThan(hexes.length);
  });

  it('shows the count and the range each way for the hexagon under the pointer', async () => {
    const card = await mount({ density: 'hexbin', x_axis: false, y_axis: false });
    const area = q(card, '.plot-area')!;
    // Centre of the first hexagon, as a fraction of the plot.
    const d = q(card, 'path.hexbin')!.getAttribute('d')!;
    const pts = [...d.matchAll(/([\d.-]+),([\d.-]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
    const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length;
    const cy = pts.reduce((a, p) => a + p[1], 0) / pts.length;
    point(area, 'pointermove', cx / 1000, cy / 200);
    await card.updateComplete;
    expect(q(card, '.tooltip-time')!.textContent).toMatch(/^Readings: \d+$/);
    const rows = qa(card, '.tooltip-row').map((e) => e.textContent!.replace(/\s+/g, ' ').trim());
    expect(rows).toHaveLength(2);
    expect(rows[0]).toMatch(/^Irradiance /);
    expect(rows[1]).toMatch(/^Solar .*W/);
    point(area, 'pointerleave', 0, 0);
    await card.updateComplete;
    expect(q(card, '.tooltip')).toBeNull();
  });

  it('bins against time too, with the time span in the tooltip', async () => {
    const card = await mount({
      density: 'hexbin',
      against: 'time',
      entities: ['sensor.pv'],
      x_axis: false,
      y_axis: false,
    });
    expect(qa(card, 'path.hexbin').length).toBeGreaterThan(0);
    const area = q(card, '.plot-area')!;
    const d = q(card, 'path.hexbin')!.getAttribute('d')!;
    const pts = [...d.matchAll(/([\d.-]+),([\d.-]+)/g)].map((m) => [Number(m[1]), Number(m[2])]);
    point(
      area,
      'pointermove',
      pts.reduce((a, p) => a + p[0], 0) / pts.length / 1000,
      pts.reduce((a, p) => a + p[1], 0) / pts.length / 200,
    );
    await card.updateComplete;
    expect(q(card, '.tooltip-row')!.textContent).toContain('When');
  });

  it('copes with no readings and an unavailable entity, and stays dots by default', async () => {
    const none = await mount({ density: 'hexbin' }, hassWith({}));
    expect(q(none, '.chart-message')!.textContent).toBe('No readings in this period.');
    expect(q(none, '.hex-legend')).toBeNull();
    const hass = hassWith();
    hass.states['sensor.pv'].state = 'unavailable';
    expect(q(await mount({ density: 'hexbin' }, hass), 'path.hexbin')).not.toBeNull();
    const plain = await mount({});
    expect(q(plain, 'path.hexbin')).toBeNull();
    expect(q(plain, '.hex-legend')).toBeNull();
  });

  it('checks its options through the card', () => {
    const card = document.createElement('chartdeck-card') as Card;
    expect(() =>
      card.setConfig({
        type: 'x',
        style: 'scatter',
        entities: ['sensor.sun'],
        density: 'blobs',
      } as unknown as CardConfig),
    ).toThrow(/density/);
  });
});

describe('scatter hexbin editor', () => {
  it('sets how readings are drawn and the hexagon size', async () => {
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
      entities: ['sensor.sun', 'sensor.pv'],
    } as CardConfig;
    ed.setConfig(raw);
    document.body.appendChild(ed);
    await ed.updateComplete;
    const form = ed.shadowRoot!.querySelector('.section-chart ha-form') as Stub;
    expect(form.data).toMatchObject({ scatter_density: 'none', scatter_hex_size: 10 });
    expect(JSON.stringify(form.schema)).toContain('Hexagons, shaded by how many');
    form.dispatchEvent(
      new CustomEvent('value-changed', {
        detail: { value: { ...(form.data as object), scatter_density: 'hexbin', scatter_hex_size: 14 } },
      }),
    );
    expect(events.at(-1)).toEqual({ ...raw, density: 'hexbin', hex_size: 14 });
  });
});
