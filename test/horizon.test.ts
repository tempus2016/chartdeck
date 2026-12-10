import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/chartdeck-card';
import {
  bandPath,
  bandShade,
  ceilTwoFigures,
  crossings,
  decimalsOf,
  foldRow,
  heldValue,
  horizonStep,
  rowDeviations,
} from '../src/chart/horizon';
import { horizonOptions, readBaseline } from '../src/styles/horizon';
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

describe('horizon maths', () => {
  it('measures each reading from the baseline, holding a group flat to its end', () => {
    expect(
      rowDeviations(
        [
          { t: 0, v: 21 },
          { t: 10, v: null },
          { t: 20, v: 18 },
        ],
        20,
      ),
    ).toEqual([
      { t: 0, d: 1 },
      { t: 10, d: null },
      { t: 20, d: -2 },
    ]);
    expect(rowDeviations([{ t: 0, v: 22, end: 60 }], 20)).toEqual([
      { t: 0, d: 2 },
      { t: 60, d: 2 },
    ]);
  });

  it('picks one step for every row, from the furthest reading, rounded up', () => {
    const rows = [
      [
        { t: 0, d: 1 },
        { t: 1, d: -3.7 },
      ],
      [{ t: 0, d: null }],
    ];
    expect(horizonStep(rows, 3)).toBe(1.3);
    expect(horizonStep(rows, 3, 2)).toBe(2);
    expect(horizonStep([[{ t: 0, d: 0 }]], 3)).toBe(1);
    expect(horizonStep([], 3)).toBe(1);
    expect(ceilTwoFigures(0.0456)).toBe(0.046);
    expect(ceilTwoFigures(123)).toBe(130);
    expect(ceilTwoFigures(1.2)).toBe(1.2);
    expect(decimalsOf(1.3)).toBe(1);
    expect(decimalsOf(130)).toBe(0);
    expect(decimalsOf(0.046)).toBe(3);
    expect(decimalsOf(1e-7)).toBe(0);
  });

  it('adds a point at each band edge and the baseline a segment crosses, and breaks at gaps', () => {
    const runs = crossings(
      [
        { t: 0, d: -1 },
        { t: 40, d: 3 },
        { t: 50, d: null },
        { t: 60, d: 2 },
      ],
      1,
      2,
    );
    expect(runs).toEqual([
      [
        { t: 0, d: -1 },
        { t: 10, d: 0 },
        { t: 20, d: 1 },
        { t: 30, d: 2 },
        { t: 40, d: 3 },
      ],
      [{ t: 60, d: 2 }],
    ]);
    // Falling, in the order it passes them.
    expect(
      crossings(
        [
          { t: 0, d: 2 },
          { t: 20, d: 0 },
        ],
        1,
        2,
      )[0].map((p) => p.d),
    ).toEqual([2, 1, 0]);
  });

  it('folds a row into bands either side, saturating past the last', () => {
    const folded = foldRow(
      [
        { t: 0, d: 0 },
        { t: 10, d: 2.5 },
        { t: 20, d: -0.5 },
      ],
      1,
      2,
    );
    expect(folded.above).toHaveLength(2);
    // The first band fills by d = 1 and stays full; the second from 1 to 2, then holds full at 2.5.
    const first = folded.above[0][0];
    expect(first.find(([t]) => t === 4)).toEqual([4, 1]);
    expect(first.find(([t]) => t === 10)).toEqual([10, 1]);
    const second = folded.above[1][0];
    expect(second.find(([t]) => t === 10)).toEqual([10, 1]);
    expect(second.find(([t]) => t === 4)).toEqual([4, 0]);
    // Below: only the dip at the end, half a band deep.
    expect(folded.below[0][0].at(-1)).toEqual([20, 0.5]);
    expect(folded.below[1]).toEqual([]);
  });

  it('draws a band as a closed shape up from the row bottom', () => {
    const d = bandPath(
      [
        [
          [0, 0],
          [10, 1],
        ],
      ],
      (t) => t * 10,
      20,
      20,
    );
    expect(d).toBe('M0,20L0,20L100,0L100,20Z');
  });

  it('shades bands from pale to the full colour', () => {
    expect(bandShade('red', 0, 3)).toBe('color-mix(in srgb, red 30%, var(--card-background-color, #fff))');
    expect(bandShade('red', 1, 3)).toBe('color-mix(in srgb, red 65%, var(--card-background-color, #fff))');
    expect(bandShade('red', 2, 3)).toBe('red');
    expect(bandShade('red', 0, 1)).toBe('red');
  });

  it('reads the value held at a time, or the group it is in', () => {
    const points = [
      { t: 0, v: 1 },
      { t: 10, v: null },
      { t: 20, v: 3 },
    ];
    expect(heldValue(points, -1)).toBeNull();
    expect(heldValue(points, 5)).toBe(1);
    expect(heldValue(points, 15)).toBeNull();
    expect(heldValue(points, 25)).toBe(3);
    expect(heldValue([{ t: 0, v: 4, end: 10 }], 5)).toBe(4);
    expect(heldValue([{ t: 0, v: 4, end: 10 }], 11)).toBeNull();
  });
});

describe('horizon baseline and options', () => {
  const hass = makeHass({
    'sensor.set': '19.5',
    'climate.living': ['heat', { temperature: 21 }],
    'sensor.text': 'on',
  });

  it('reads a number, an entity, or a thermostat target, else 0', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    expect(readBaseline(undefined, hass)).toBe(0);
    expect(readBaseline(18, hass)).toBe(18);
    expect(readBaseline(Number.NaN, hass)).toBe(0);
    expect(readBaseline('17.5', hass)).toBe(17.5);
    expect(readBaseline('sensor.set', hass)).toBe(19.5);
    expect(readBaseline('climate.living', hass)).toBe(21);
    expect(readBaseline('wiggle', hass)).toBe(0);
    expect(readBaseline('', hass)).toBe(0);
    expect(readBaseline('sensor.text', hass)).toBe(0);
    expect(readBaseline('sensor.text', hass)).toBe(0);
    expect(warn).toHaveBeenCalledTimes(1);
    warn.mockRestore();
  });

  it('has defaults', () => {
    expect(horizonOptions({} as CardConfig)).toEqual({
      baseline: undefined,
      layers: 3,
      step: undefined,
      rowHeight: undefined,
      above: 'red',
      below: 'primary',
      legend: true,
      xAxis: true,
      vertical: false,
    });
  });
});

/** A reading every 15 minutes for a day: living swings round 20, bedroom stays below it. */
function rows(base: number, swing: number) {
  const out: { s: string; lu: number }[] = [];
  for (let i = 0; i < 96; i++) {
    const t = now - 24 * H + i * 15 * 60_000;
    out.push({ s: String(Math.round((base + Math.sin(i / 10) * swing) * 10) / 10), lu: t / 1000 });
  }
  return out;
}

const history = {
  'sensor.living': rows(20, 2),
  'sensor.bedroom': rows(18, 0.5),
  'sensor.gone': [{ s: 'unavailable', lu: (now - 20 * H) / 1000 }],
};

function hassWith(data: Record<string, unknown>) {
  const hass = makeHass({
    'sensor.living': ['20.4', { friendly_name: 'Living', unit_of_measurement: '°C' }],
    'sensor.bedroom': ['18.1', { friendly_name: 'Bedroom', unit_of_measurement: '°C' }],
    'sensor.gone': ['unavailable', { friendly_name: 'Gone' }],
    'sensor.set': ['20', { unit_of_measurement: '°C' }],
  });
  hass.callWS = vi.fn(async () => data) as HomeAssistant['callWS'];
  return hass;
}

async function mount(config: Partial<CardConfig>, hass = hassWith(history)) {
  const card = document.createElement('chartdeck-card') as Card;
  card.setConfig({
    type: 'custom:chartdeck-card',
    style: 'horizon',
    entities: ['sensor.living', 'sensor.bedroom', 'sensor.gone'],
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

describe('horizon chart', () => {
  it('draws a row per entity with shades above and below the baseline, and a key', async () => {
    const card = await mount({ baseline: 'sensor.set' } as Partial<CardConfig>);
    expect(qa(card, '.hz-name').map(text)).toEqual(['Living', 'Bedroom', 'Gone']);
    expect(qa(card, '.hz-row')).toHaveLength(3);
    const living = qa(card, '.hz-row')[0];
    expect(living.querySelectorAll('.hz-band.above').length).toBeGreaterThan(0);
    expect(living.querySelectorAll('.hz-band.below').length).toBeGreaterThan(0);
    // The bedroom never reaches 20.
    const bedroom = qa(card, '.hz-row')[1];
    expect(bedroom.querySelectorAll('.hz-band.above')).toHaveLength(0);
    expect(text(qa(card, '.hz-row')[2])).toBe('No readings');
    expect(q(card, '.hz-plot')!.getAttribute('aria-label')).toBe('Horizon chart of Living, Bedroom, Gone');
    const key = qa(card, '.hz-key').map(text);
    expect(key[0]).toBe('Above 20.0 °C');
    expect(key[1]).toBe('Below');
    expect(key[2]).toMatch(/^[\d.]+ °C per shade$/);
    expect(qa(card, '.x-axis .axis-label').length).toBeGreaterThan(1);
    expect(q(card, '.hz-grid')).toBeNull();
  });

  it('follows the options: step, layers, row height, colours, no key, no time labels, lines down', async () => {
    const card = await mount({
      baseline: 20,
      step: 0.5,
      layers: 2,
      row_height: 40,
      above_color: '#ff8800',
      legend: false,
      x_axis: false,
      gridlines: { vertical: true },
      compact: true,
    } as Partial<CardConfig>);
    const svgEl = q(card, '.hz-svg')!;
    expect(svgEl.getAttribute('viewBox')).toBe('0 0 1000 40');
    const fills = qa(card, '.hz-band.above').map((p) => p.getAttribute('fill'));
    expect(fills).toContain('#ff8800');
    expect(fills.some((f) => f!.startsWith('color-mix(in srgb, #ff8800 30%'))).toBe(true);
    expect(q(card, '.hz-legend')).toBeNull();
    expect(q(card, '.x-axis')).toBeNull();
    expect(qa(card, '.hz-grid').length).toBeGreaterThan(0);
    expect(q(card, '.frame.compact')).not.toBeNull();
  });

  it('works from grouped readings', async () => {
    const card = await mount({ baseline: 19, group_by: 'hour' } as Partial<CardConfig>);
    expect(qa(card, '.hz-row')[0].querySelectorAll('.hz-band').length).toBeGreaterThan(0);
  });

  it('shows each row’s reading and its distance from the baseline under the pointer', async () => {
    const card = await mount({ baseline: 20 } as Partial<CardConfig>);
    expect(text(q(card, '.hz-key')!)).toBe('Above 20 °C');
    const area = q(card, '.hz-plot')!;
    area.getBoundingClientRect = () => ({ left: 0, top: 0, width: 300, height: 90, right: 300, bottom: 90 }) as DOMRect;
    area.dispatchEvent(new MouseEvent('pointermove', { bubbles: true, clientX: 150, clientY: 10 }));
    await card.updateComplete;
    const rowsShown = qa(card, '.tooltip .tooltip-row').map(text);
    expect(rowsShown).toHaveLength(3);
    expect(rowsShown[0]).toMatch(/^Living [\d.]+ °C ([+−][\d.]+)?$/);
    expect(rowsShown[1]).toMatch(/^Bedroom 1[78]\.\d °C −[\d.]+$/);
    expect(rowsShown[2]).toBe('Gone —');
    area.dispatchEvent(new MouseEvent('pointerleave', { bubbles: true }));
    await card.updateComplete;
    expect(q(card, '.tooltip')).toBeNull();
  });

  it('opens an entity from its row', async () => {
    const card = await mount({});
    const fired: string[] = [];
    card.addEventListener('hass-action', (e) => fired.push((e as CustomEvent).detail.config.entity));
    const row = qa(card, '.hz-name')[1];
    row.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true }));
    row.dispatchEvent(new MouseEvent('pointerup', { bubbles: true }));
    expect(fired).toEqual(['sensor.bedroom']);
  });

  it('says when there is nothing to draw', async () => {
    const card = await mount({}, hassWith({}));
    expect(q(card, '.chart-message')!.textContent).toBe('No readings in this period.');
  });

  it('checks its options', () => {
    const card = document.createElement('chartdeck-card') as Card;
    const set = (extra: Record<string, unknown>) => () =>
      card.setConfig({ type: 'x', style: 'horizon', entities: ['sensor.living'], ...extra } as CardConfig);
    expect(set({ baseline: true })).toThrow(/"baseline" must be a number or an entity id/);
    expect(set({ layers: 5 })).toThrow(/"layers" must be a whole number from 2 to 4/);
    expect(set({ layers: 2.5 })).toThrow(/layers/);
    expect(set({ step: 0 })).toThrow(/"step" must be a number above 0/);
    expect(set({ row_height: 4 })).toThrow(/"row_height" must be a number from 12 to 60/);
    expect(set({ above_color: 'red;}' })).toThrow(/above_color/);
    expect(set({ legend: 'yes' })).toThrow(/legend/);
    expect(set({ gridlines: 3 })).toThrow(/gridlines/);
    expect(set({ gridlines: { vertical: 'yes' } })).toThrow(/gridlines.vertical/);
    expect(set({ tooltip: 1 })).toThrow(/tooltip/);
    expect(
      set({ baseline: 'climate.x', layers: 4, step: 0.2, row_height: 30, above_color: 'amber', legend: false }),
    ).not.toThrow();
  });
});

describe('horizon editor', () => {
  it('sets the baseline and writes the shades, colours and display options', async () => {
    const ed = document.createElement('chartdeck-card-editor') as HTMLElement & {
      setConfig(c: CardConfig): void;
      hass?: unknown;
      updateComplete: Promise<boolean>;
    };
    const events: CardConfig[] = [];
    ed.addEventListener('config-changed', (e) => events.push((e as CustomEvent).detail.config));
    ed.hass = makeHass({});
    const raw = { type: 'custom:chartdeck-card', style: 'horizon', entities: ['sensor.living'] } as CardConfig;
    ed.setConfig(raw);
    document.body.appendChild(ed);
    await ed.updateComplete;
    const form = ed.shadowRoot!.querySelector('.section-chart ha-form') as Stub;
    expect(form.data).toMatchObject({
      horizon_layers: 3,
      legend: true,
      x_axis: true,
      grid_vertical: false,
      tooltip: true,
      compact: false,
    });
    form.dispatchEvent(
      new CustomEvent('value-changed', {
        detail: {
          value: {
            ...(form.data as object),
            horizon_layers: 4,
            horizon_step: 0.5,
            horizon_row_height: 30,
            horizon_above_color: 'amber',
            horizon_below_color: 'blue',
            legend: false,
            grid_vertical: true,
          },
        },
      }),
    );
    expect(events.at(-1)).toEqual({
      ...raw,
      layers: 4,
      step: 0.5,
      row_height: 30,
      above_color: 'amber',
      below_color: 'blue',
      legend: false,
      gridlines: { vertical: true },
    });
    const field = ed.shadowRoot!.querySelector('.section-chart cd-limit-field') as Stub;
    expect(field.defaultLabel).toBe('0');
    field.dispatchEvent(new CustomEvent('value-changed', { detail: { value: 'sensor.set' } }));
    expect(events.at(-1)!.baseline).toBe('sensor.set');
    ed.setConfig(events.at(-1)!);
    await ed.updateComplete;
    const again = ed.shadowRoot!.querySelector('.section-chart cd-limit-field') as Stub;
    expect(again.value).toBe('sensor.set');
    again.dispatchEvent(new CustomEvent('value-changed', { detail: { value: undefined } }));
    expect('baseline' in events.at(-1)!).toBe(false);
  });
});
