import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/chartdeck-card';
import {
  curveAt,
  highlightIndex,
  namedRow,
  periodShade,
  ridgeAt,
  ridgeLayout,
  ridgePath,
  rowPitch,
  valueTicks,
} from '../src/chart/ridgeline';
import type { Summary } from '../src/chart/density';
import { periodName, ridgelineOptions } from '../src/styles/ridgeline';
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
const H = 3_600_000;

const summary = (median: number) => ({ median }) as Summary;

describe('ridgeline maths', () => {
  it('spaces rows by how many ridges there are', () => {
    expect(rowPitch(3, false)).toBe(48);
    expect(rowPitch(7, false)).toBe(28);
    expect(rowPitch(14, false)).toBe(20);
    expect(rowPitch(30, false)).toBe(14);
    expect(rowPitch(3, true)).toBe(34);
  });

  it('stands each ridge a row apart, the first peak reaching the top', () => {
    const l = ridgeLayout(3, 20, 0.5);
    expect(l).toEqual({ pitch: 20, peak: 30, head: 10, height: 70, bases: [30, 50, 70] });
    expect(l.bases[0] - l.peak).toBe(0);
    expect(ridgeLayout(2, 20, 4).peak).toBe(40);
    expect(ridgeAt(5, l)).toBe(0);
    expect(ridgeAt(35, l)).toBe(1);
    expect(ridgeAt(69, l)).toBe(2);
    expect(ridgeAt(500, l)).toBe(2);
    expect(ridgeAt(5, ridgeLayout(0, 20, 0.5))).toBeUndefined();
  });

  it('outlines a ridge and reads its height between points', () => {
    const curve = [
      { x: 0, d: 0 },
      { x: 5, d: 1 },
      { x: 10, d: 0 },
    ];
    expect(ridgePath(curve, (v) => v * 100, 50, 40)).toBe('M0,50L0,50L500,10L1000,50L1000,50Z');
    expect(ridgePath([], (v) => v, 0, 1)).toBe('');
    expect(curveAt(curve, 2.5)).toBe(0.5);
    expect(curveAt(curve, 5)).toBe(1);
    expect(curveAt(curve, 11)).toBe(0);
    expect(curveAt([], 1)).toBe(0);
  });

  it('names every row, or every n-th from the bottom when rows are tight, and the lit one', () => {
    expect([0, 1, 2].map((i) => namedRow(i, 3, 20))).toEqual([true, true, true]);
    expect([0, 1, 2, 3, 4].map((i) => namedRow(i, 5, 10))).toEqual([true, false, true, false, true]);
    expect(namedRow(1, 5, 10, 1)).toBe(true);
  });

  it('finds the ridge to highlight, only when there are two to compare', () => {
    const s = [summary(18), undefined, summary(21), summary(19)];
    expect(highlightIndex(s, 'max')).toBe(2);
    expect(highlightIndex(s, 'min')).toBe(0);
    expect(highlightIndex(s, 'none')).toBe(-1);
    expect(highlightIndex([summary(1)], 'max')).toBe(-1);
  });

  it('shades period ridges from faint (oldest) to the full colour', () => {
    expect(periodShade('blue', 0, 3)).toBe('color-mix(in srgb, blue 45%, var(--card-background-color, #fff))');
    expect(periodShade('blue', 2, 3)).toBe('blue');
    expect(periodShade('blue', 0, 1)).toBe('blue');
  });

  it('puts at least three round values on the axis', () => {
    expect(valueTicks(14.3, 24.8, 5)).toEqual({ step: 2, ticks: [16, 18, 20, 22, 24] });
    const few = valueTicks(0.2, 1.9, 1);
    expect(few.ticks.length).toBeGreaterThanOrEqual(3);
    expect(valueTicks(5, 5, 4)).toEqual({ step: 1, ticks: [5] });
  });

  it('names days, weeks and months', () => {
    const zone = { timeZone: 'UTC', firstWeekday: 1 } as never;
    const thu = Date.UTC(2026, 11, 3, 12);
    expect(periodName(thu, 'day', zone, undefined, { many: false, years: false })).toBe('Thu');
    expect(periodName(thu, 'day', zone, undefined, { many: true, years: false })).toBe('Thu, Dec 3');
    expect(periodName(thu, 'week', zone, undefined, { many: false, years: false })).toBe('Dec 3');
    expect(periodName(thu, 'month', zone, undefined, { many: false, years: false })).toBe('Dec');
    expect(periodName(thu, 'month', zone, undefined, { many: false, years: true })).toBe('Dec 2026');
    const de = makeHass({}, { locale: { language: 'de' } });
    expect(periodName(thu, 'day', zone, de, { many: false, years: false })).toBe('Do');
    const bad = makeHass({}, { locale: { language: '!!' } });
    expect(periodName(thu, 'day', zone, bad, { many: false, years: false })).toBe('Thu');
  });

  it('defaults to a ridge per entity with several, per day with one', () => {
    expect(ridgelineOptions({} as CardConfig, 2)).toEqual({
      split: 'none',
      overlap: 0.5,
      median: true,
      highlight: 'none',
      bandwidth: undefined,
    });
    expect(ridgelineOptions({} as CardConfig, 1).split).toBe('day');
    expect(ridgelineOptions({ overlap: 2, bandwidth: 0.3 } as CardConfig, 1)).toMatchObject({
      overlap: 1,
      bandwidth: 0.3,
    });
  });
});

/** A reading every 20 minutes for seven days: bedroom around 19, warmer on day 4; nursery around 21. */
function rows(base: number) {
  const out: { s: string; lu: number }[] = [];
  for (let i = 0; i < 7 * 72; i++) {
    const t = now - 7 * 24 * H + i * 20 * 60_000;
    const warm = i >= 3 * 72 && i < 4 * 72 ? 3 : 0;
    out.push({ s: String(base + warm + Math.round(Math.sin(i / 5) * 15) / 10), lu: t / 1000 });
  }
  return out;
}

const history = {
  'sensor.bedroom': rows(19),
  'sensor.nursery': rows(21),
  'sensor.gone': [{ s: 'unavailable', lu: (now - 40 * H) / 1000 }],
};

function hassWith(data: Record<string, unknown>) {
  const hass = makeHass({
    'sensor.bedroom': ['19', { friendly_name: 'Bedroom', unit_of_measurement: '°C' }],
    'sensor.nursery': ['21', { friendly_name: 'Nursery', unit_of_measurement: '°C' }],
    'sensor.gone': ['unavailable', { friendly_name: 'Gone' }],
  });
  hass.callWS = vi.fn(async () => data) as HomeAssistant['callWS'];
  return hass;
}

async function mount(config: Partial<CardConfig>, hass = hassWith(history)) {
  const card = document.createElement('chartdeck-card') as Card;
  card.setConfig({
    type: 'custom:chartdeck-card',
    style: 'ridgeline',
    period: { last: 7, unit: 'day' },
    entities: ['sensor.bedroom', 'sensor.nursery', 'sensor.gone'],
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
const text = (e: Element) => e.textContent!.replace(/\s+/g, ' ').trim();

afterEach(() => {
  document.body.innerHTML = '';
});

describe('ridgeline chart', () => {
  it('draws a ridge with a median mark per entity, the unavailable one named but empty', async () => {
    const card = await mount({});
    expect(qa(card, '.rl-name').map(text)).toEqual(['Bedroom', 'Nursery', 'Gone']);
    expect(qa(card, 'path.rl-shape')).toHaveLength(2);
    expect(qa(card, 'line.rl-median')).toHaveLength(2);
    expect(qa(card, 'g.ridge')[1].getAttribute('data-index')).toBe('1');
    expect(qa(card, '.rl-name')[2].getAttribute('aria-label')).toBe('Gone, No readings');
    expect(qa(card, '.rl-name')[0].getAttribute('aria-label')).toMatch(/^Bedroom, Median 1\d\.\d °C$/);
    expect(q(card, '.rl-plot')!.getAttribute('aria-label')).toBe('Ridgeline chart of Bedroom, Nursery, Gone');
    const ticks = qa(card, '.rl-axis .axis-label').map(text);
    expect(ticks.length).toBeGreaterThanOrEqual(3);
    expect(ticks.at(-1)).toMatch(/ °C$/);
    expect(ticks[0]).not.toMatch(/°C/);
    // Three ridges: 48 px rows, a 24 px head.
    expect(q(card, '.rl-svg')!.getAttribute('viewBox')).toBe('0 0 1000 168');
  });

  it('splits one entity by day, oldest at the top, the warmest day highlighted', async () => {
    const card = await mount({ entities: ['sensor.bedroom'], highlight: 'max', median: false } as Partial<CardConfig>);
    const names = qa(card, '.rl-name').map(text);
    // Seven days back from now touches eight calendar days.
    expect(names).toHaveLength(8);
    expect(names[0]).toMatch(/^[A-Z][a-z]{2}, [A-Z][a-z]{2} \d+$/);
    expect(q(card, 'line.rl-median')).toBeNull();
    const lit = qa(card, 'g.ridge.lit');
    expect(lit).toHaveLength(1);
    expect(lit[0].querySelector('path')!.getAttribute('fill')).toBe('var(--error-color, #ef3b5a)');
    expect(qa(card, '.rl-name.lit')).toHaveLength(1);
    const fills = qa(card, 'path.rl-shape').map((p) => p.getAttribute('fill')!);
    expect(fills[0]).toMatch(/^color-mix\(in srgb, var\(--primary-color, #2f6fe4\) 45%/);
  });

  it('names weeks and months, and only uses the first entity for them', async () => {
    const weeks = await mount({ split_by: 'week' } as Partial<CardConfig>);
    expect(qa(weeks, '.rl-name').length).toBeGreaterThanOrEqual(2);
    expect(
      qa(weeks, '.rl-name')
        .map(text)
        .every((n) => /^[A-Z][a-z]{2} \d+$/.test(n)),
    ).toBe(true);
    const months = await mount({ split_by: 'month', highlight: 'min' } as Partial<CardConfig>);
    expect(qa(months, '.rl-name').length).toBeGreaterThanOrEqual(1);
  });

  it('works from grouped readings, with fixed smoothing and compact rows', async () => {
    const card = await mount({
      group_by: 'hour',
      bandwidth: 0.5,
      compact: true,
      overlap: 0,
    } as Partial<CardConfig>);
    expect(qa(card, 'path.rl-shape')).toHaveLength(2);
    // Compact rows of 34 px, no overlap: no head.
    expect(q(card, '.rl-svg')!.getAttribute('viewBox')).toBe('0 0 1000 102');
  });

  it('shows the median, range and time covered for the ridge under the pointer', async () => {
    const card = await mount({});
    const area = q(card, '.rl-plot')!;
    area.getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 300, height: 168, right: 300, bottom: 168 }) as DOMRect;
    area.dispatchEvent(new MouseEvent('pointermove', { bubbles: true, clientX: 50, clientY: 40 }));
    await card.updateComplete;
    expect(text(q(card, '.rl-tooltip .tooltip-time')!)).toBe('Bedroom');
    const rows = qa(card, '.rl-tooltip .tooltip-row').map(text);
    expect(rows.map((r) => r.split(' ')[0])).toEqual(['Median', 'Lowest', 'Time']);
    expect(rows[2]).toMatch(/^Time covered (6 d 2\d h|7 d)$/);
    expect(q(card, '.rl-tooltip')!.getAttribute('style')).toBe('top:76px;right:0');
    area.dispatchEvent(new MouseEvent('pointermove', { bubbles: true, clientX: 250, clientY: 100 }));
    await card.updateComplete;
    expect(text(q(card, '.rl-tooltip .tooltip-time')!)).toBe('Nursery');
    expect(q(card, '.rl-tooltip')!.getAttribute('style')).toBe('top:auto;bottom:124px;left:0');
    area.dispatchEvent(new MouseEvent('pointermove', { bubbles: true, clientX: 250, clientY: 160 }));
    await card.updateComplete;
    // Over the unavailable entity: nothing to show.
    expect(q(card, '.rl-tooltip')).toBeNull();
    area.dispatchEvent(new MouseEvent('pointerleave', { bubbles: true }));
    await card.updateComplete;
    expect(q(card, '.rl-tooltip')).toBeNull();
  });

  it('counts readings in the tooltip for grouped data, and lingers after a touch', async () => {
    const card = await mount({ group_by: 'hour' } as Partial<CardConfig>);
    const area = q(card, '.rl-plot')!;
    area.getBoundingClientRect = () =>
      ({ left: 0, top: 0, width: 300, height: 168, right: 300, bottom: 168 }) as DOMRect;
    area.dispatchEvent(new MouseEvent('pointermove', { bubbles: true, clientX: 50, clientY: 40 }));
    await card.updateComplete;
    expect(qa(card, '.rl-tooltip .tooltip-row').map(text)[2]).toMatch(/^Readings 1\d\d$/);
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const leave = new MouseEvent('pointerleave', { bubbles: true }) as MouseEvent & { pointerType: string };
    Object.defineProperty(leave, 'pointerType', { value: 'touch' });
    area.dispatchEvent(leave);
    await card.updateComplete;
    expect(q(card, '.rl-tooltip')).not.toBeNull();
    vi.advanceTimersByTime(3100);
    await card.updateComplete;
    expect(q(card, '.rl-tooltip')).toBeNull();
    vi.useRealTimers();
  });

  it('hides the tooltip when asked', async () => {
    const card = await mount({ tooltip: false } as Partial<CardConfig>);
    expect(q(card, '.rl-plot.hoverable')).toBeNull();
  });

  it('opens an entity from its ridge name', async () => {
    const card = await mount({});
    const fired: string[] = [];
    card.addEventListener('hass-action', (e) => fired.push((e as CustomEvent).detail.config.entity));
    const label = qa(card, '.rl-name')[1];
    label.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true }));
    label.dispatchEvent(new MouseEvent('pointerup', { bubbles: true }));
    expect(fired).toEqual(['sensor.nursery']);
  });

  it('says when there is nothing to draw', async () => {
    const card = await mount({}, hassWith({}));
    expect(q(card, '.chart-message')!.textContent).toBe('No readings in this period.');
    // A period split of an entity with no readings, while another has some.
    const split = await mount({ entities: ['sensor.gone', 'sensor.bedroom'], split_by: 'day' } as Partial<CardConfig>);
    expect(q(split, '.chart-message')!.textContent).toBe('No readings in this period.');
  });

  it('checks its options', () => {
    const card = document.createElement('chartdeck-card') as Card;
    const set = (extra: Record<string, unknown>) => () =>
      card.setConfig({ type: 'x', style: 'ridgeline', entities: ['sensor.bedroom'], ...extra } as CardConfig);
    expect(set({ split_by: 'year' })).toThrow(/"split_by" must be one of: none, day, week, month/);
    expect(set({ highlight: 'top' })).toThrow(/"highlight" must be one of: none, max, min/);
    expect(set({ overlap: 1.5 })).toThrow(/"overlap" must be a number from 0 to 1/);
    expect(set({ median: 'yes' })).toThrow(/median/);
    expect(set({ bandwidth: -1 })).toThrow(/"bandwidth" must be a number above 0/);
    expect(set({ compact: 'yes' })).toThrow(/compact/);
    expect(set({ split_by: 'week', highlight: 'max', overlap: 0.8, median: false, bandwidth: 0.2 })).not.toThrow();
  });
});

describe('ridgeline editor', () => {
  it('writes the split, overlap, median, highlight and smoothing, split defaulting by entity count', async () => {
    const ed = document.createElement('chartdeck-card-editor') as HTMLElement & {
      setConfig(c: CardConfig): void;
      hass?: unknown;
      updateComplete: Promise<boolean>;
    };
    const events: CardConfig[] = [];
    ed.addEventListener('config-changed', (e) => events.push((e as CustomEvent).detail.config));
    ed.hass = makeHass({});
    const raw = { type: 'custom:chartdeck-card', style: 'ridgeline', entities: ['sensor.bedroom'] } as CardConfig;
    ed.setConfig(raw);
    document.body.appendChild(ed);
    await ed.updateComplete;
    const form = ed.shadowRoot!.querySelector('.section-chart ha-form') as Stub;
    expect(form.data).toMatchObject({
      ridgeline_split: 'day',
      ridgeline_overlap: 0.5,
      ridgeline_median: true,
      ridgeline_highlight: 'none',
      tooltip: true,
      compact: false,
    });
    form.dispatchEvent(
      new CustomEvent('value-changed', {
        detail: {
          value: {
            ...(form.data as object),
            ridgeline_split: 'week',
            ridgeline_overlap: 0.8,
            ridgeline_median: false,
            ridgeline_highlight: 'max',
            bandwidth: 0.4,
          },
        },
      }),
    );
    expect(events.at(-1)).toEqual({
      ...raw,
      split_by: 'week',
      overlap: 0.8,
      median: false,
      highlight: 'max',
      bandwidth: 0.4,
    });
    ed.setConfig({ ...raw, entities: ['sensor.a', 'sensor.b'] });
    await ed.updateComplete;
    const two = ed.shadowRoot!.querySelector('.section-chart ha-form') as Stub;
    expect((two.data as { ridgeline_split: string }).ridgeline_split).toBe('none');
    const list = ed.shadowRoot!.querySelector('cd-entities-editor') as Stub;
    expect((list.chartFields as { fields: { name: string }[] }).fields.map((f) => f.name)).toEqual(['fill_color']);
  });
});
