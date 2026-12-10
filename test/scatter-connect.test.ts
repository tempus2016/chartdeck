import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/chartdeck-card';
import {
  FADE_FROM,
  FADE_TO,
  MAX_ARROWS,
  ageBands,
  arrowSegments,
  bandOf,
  connectOptions,
  headingDeg,
} from '../src/chart/scatter-connect';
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
  'sensor.out': [
    { s: '2', lu: sec(20 * H) },
    { s: '5', lu: sec(14 * H) },
    { s: '9', lu: sec(8 * H) },
    { s: '12', lu: sec(3 * H) },
  ],
  'sensor.heat': [
    { s: '3000', lu: sec(19 * H) },
    { s: '2200', lu: sec(13 * H) },
    { s: '900', lu: sec(7 * H) },
    { s: '400', lu: sec(2 * H) },
  ],
};

function hassWith(data: Record<string, { s: string; lu: number }[]> = history) {
  const hass = makeHass({
    'sensor.out': ['12', { friendly_name: 'Outside', unit_of_measurement: '°C' }],
    'sensor.heat': ['400', { friendly_name: 'Heating', unit_of_measurement: 'W' }],
  });
  hass.callWS = vi.fn(async () => data) as HomeAssistant['callWS'];
  return hass;
}

async function mount(config: Record<string, unknown>, hass = hassWith()) {
  const card = document.createElement('chartdeck-card') as Card;
  card.setConfig({
    type: 'custom:chartdeck-card',
    style: 'scatter',
    entities: ['sensor.out', 'sensor.heat'],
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
const marks = (el: Element) => (el.getAttribute('d')!.match(/M/g) ?? []).length;

afterEach(() => {
  document.body.innerHTML = '';
});

describe('connected scatter maths', () => {
  it('reads its options, arrows only on a joined path', () => {
    expect(connectOptions({} as CardConfig)).toEqual({ connect: false, arrows: false });
    expect(connectOptions({ connect: true } as unknown as CardConfig)).toEqual({ connect: true, arrows: false });
    expect(connectOptions({ connect: true, arrows: true } as unknown as CardConfig)).toEqual({
      connect: true,
      arrows: true,
    });
    expect(connectOptions({ arrows: true } as unknown as CardConfig).arrows).toBe(false);
  });

  it('splits a path into fading stretches that share their ends', () => {
    expect(ageBands(0)).toEqual([]);
    expect(ageBands(1)).toEqual([{ from: 0, to: 0, opacity: FADE_TO }]);
    expect(ageBands(2)).toEqual([{ from: 0, to: 1, opacity: FADE_TO }]);
    const bands = ageBands(100, 6);
    expect(bands).toHaveLength(6);
    expect(bands[0]).toMatchObject({ from: 0, opacity: FADE_FROM });
    expect(bands.at(-1)).toMatchObject({ to: 99, opacity: FADE_TO });
    for (let i = 1; i < bands.length; i++) {
      expect(bands[i].from).toBe(bands[i - 1].to);
      expect(bands[i].opacity).toBeGreaterThan(bands[i - 1].opacity);
    }
    // Fewer segments than steps: one stretch per segment.
    expect(ageBands(4, 6)).toHaveLength(3);
    expect(bandOf(bands, 0)).toBe(bands[0]);
    expect(bandOf(bands, 98)).toBe(bands.at(-1));
    expect(bandOf(bands, 99)).toBeUndefined();
  });

  it('puts arrows on long enough segments, spread out and capped', () => {
    expect(
      arrowSegments([
        [0, 0],
        [5, 0],
        [40, 0],
        [41, 1],
      ]),
    ).toEqual([1]);
    const zig = Array.from({ length: 60 }, (_, i) => [i * 20, i % 2 ? 30 : 0] as const);
    const picked = arrowSegments(zig);
    expect(picked).toHaveLength(MAX_ARROWS);
    expect(picked[0]).toBe(0);
    expect(picked.at(-1)).toBe(58);
    expect([...picked].sort((a, b) => a - b)).toEqual(picked);
    expect(arrowSegments([[0, 0]])).toEqual([]);
  });

  it('gives the heading in degrees, y down', () => {
    expect(headingDeg([0, 0], [10, 0])).toBe(0);
    expect(headingDeg([0, 0], [0, 10])).toBe(90);
    expect(headingDeg([0, 0], [-10, 0])).toBe(180);
    expect(headingDeg([0, 0], [0, -10])).toBe(-90);
  });
});

describe('connected scatter chart', () => {
  it('joins the dots in time order, fading older ones, with the newest larger', async () => {
    const card = await mount({ connect: true });
    expect(q(card, 'g.connect')).not.toBeNull();
    const lines = qa(card, 'path.connect-line');
    expect(lines.length).toBeGreaterThan(1);
    const opacities = lines.map((l) => Number((l as SVGElement).style.strokeOpacity));
    expect(opacities).toEqual([...opacities].sort((a, b) => a - b));
    expect(opacities[0]).toBeLessThan(opacities.at(-1)!);
    expect(lines[0].getAttribute('stroke')).toContain('--primary-color');
    // Every dot drawn once: the plain dots path is replaced, the newest drawn on its own.
    expect(q(card, 'path.dots:not(.connect-dots):not(.connect-newest)')).toBeNull();
    const newest = q(card, 'path.connect-newest') as SVGElement;
    expect(marks(newest)).toBe(1);
    expect(parseFloat(newest.style.strokeWidth)).toBeGreaterThan(6);
    const plain = await mount({});
    const total = marks(q(plain, 'path.dots')!);
    expect(qa(card, 'path.connect-dots').reduce((n, d) => n + marks(d), 0) + 1).toBe(total);
    // The joining line runs through the newest dot.
    const last = lines.at(-1)!.getAttribute('d')!.split('L').at(-1);
    expect(newest.getAttribute('d')).toBe(`M${last}h0`);
    expect(q(card, '.connect-arrow')).toBeNull();
  });

  it('adds arrows pointing the way time ran when asked', async () => {
    const card = await mount({ connect: true, arrows: true });
    const arrows = qa(card, '.connect-arrow') as HTMLElement[];
    expect(arrows.length).toBeGreaterThan(0);
    expect(arrows[0].style.left).toMatch(/%$/);
    expect(arrows[0].style.transform).toMatch(/rotate\(-?\d+deg\)/);
    expect(arrows[0].style.background).toContain('--primary-color');
    expect(q(card, '.connect-arrows')!.getAttribute('aria-hidden')).toBe('true');
  });

  it('gives way to hexagons, which already show where the readings sit', async () => {
    const card = await mount({ connect: true, arrows: true, density: 'hexbin' });
    expect(qa(card, 'path.hexbin').length).toBeGreaterThan(0);
    expect(q(card, 'g.connect')).toBeNull();
    expect(q(card, '.connect-arrow')).toBeNull();
  });

  it('leaves plain dots against time, and copes with one reading or none', async () => {
    const time = await mount({ connect: true, against: 'time', entities: ['sensor.out'] });
    expect(q(time, 'g.connect')).toBeNull();
    expect(q(time, 'path.dots')).not.toBeNull();
    const one = await mount(
      { connect: true, arrows: true },
      hassWith({ 'sensor.out': [{ s: '3', lu: sec(5 * H) }], 'sensor.heat': [{ s: '9', lu: sec(4 * H) }] }),
    );
    expect(q(one, 'path.connect-line')).toBeNull();
    expect(marks(q(one, 'path.connect-newest')!)).toBe(1);
    expect(q(one, '.connect-arrow')).toBeNull();
    const none = await mount({ connect: true }, hassWith({}));
    expect(q(none, '.chart-message')!.textContent).toBe('No readings in this period.');
    const unavailable = hassWith();
    unavailable.states['sensor.heat'].state = 'unavailable';
    expect(q(await mount({ connect: true }, unavailable), 'g.connect')).not.toBeNull();
  });

  it('checks its options', () => {
    const card = document.createElement('chartdeck-card') as Card;
    const set = (extra: Record<string, unknown>) => () =>
      card.setConfig({ type: 'x', style: 'scatter', entities: ['sensor.out'], ...extra } as CardConfig);
    expect(set({ connect: 'yes' })).toThrow('"connect" must be true or false');
    expect(set({ arrows: 1 })).toThrow('"arrows" must be true or false');
    expect(set({ connect: true, arrows: false })).not.toThrow();
  });
});

describe('connected scatter editor', () => {
  it('sets joining and arrows, against an entity only', async () => {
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
      entities: ['sensor.out', 'sensor.heat'],
    } as CardConfig;
    ed.setConfig(raw);
    document.body.appendChild(ed);
    await ed.updateComplete;
    const form = ed.shadowRoot!.querySelector('.section-chart ha-form') as Stub;
    expect(form.data).toMatchObject({ scatter_connect: false, scatter_connect_arrows: false });
    expect(JSON.stringify(form.schema)).toContain('"scatter_connect_arrows"');
    form.dispatchEvent(
      new CustomEvent('value-changed', {
        detail: { value: { ...(form.data as object), scatter_connect: true, scatter_connect_arrows: true } },
      }),
    );
    expect(events.at(-1)).toEqual({ ...raw, connect: true, arrows: true });
    ed.setConfig({ ...raw, against: 'time' } as CardConfig);
    await ed.updateComplete;
    const timeForm = ed.shadowRoot!.querySelector('.section-chart ha-form') as Stub;
    expect(JSON.stringify(timeForm.schema)).not.toContain('"scatter_connect"');
  });
});
