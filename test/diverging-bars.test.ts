import { afterEach, describe, expect, it } from 'vitest';
import '../src/chartdeck-card';
import {
  captionAlign,
  divergingLayout,
  divergingOrder,
  labelRoom,
  pyramidLayout,
  pyramidOrder,
} from '../src/chart/diverging';
import { normalizeConfig } from '../src/config';
import { resolveEntities } from '../src/resolve';
import { differenceText, divergingOptions, pyramidColors, resolveCenter } from '../src/styles/diverging-bars';
import { STYLES } from '../src/styles/index';
import type { ChartStyleModule } from '../src/styles/index';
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

function hass(): HomeAssistant {
  return makeHass({
    'sensor.lounge': ['21.4', { friendly_name: 'Lounge', unit_of_measurement: '°C' }],
    'sensor.kitchen': ['19.2', { friendly_name: 'Kitchen', unit_of_measurement: '°C' }],
    'sensor.bed': ['17.0', { friendly_name: 'Bedroom', unit_of_measurement: '°C' }],
    'sensor.loft': ['unavailable', { friendly_name: 'Loft', unit_of_measurement: '°C' }],
    'sensor.set': ['20', { friendly_name: 'Thermostat', unit_of_measurement: '°C' }],
    'sensor.set_off': ['unknown', { friendly_name: 'Old thermostat' }],
    'sensor.import': ['3.2', { friendly_name: 'Import', unit_of_measurement: 'kWh' }],
    'sensor.export': ['-1.5', { friendly_name: 'Export', unit_of_measurement: 'kWh' }],
    'sensor.import2': ['2.0', { friendly_name: 'Import 2', unit_of_measurement: 'kWh' }],
    'sensor.export2': ['2.5', { friendly_name: 'Export 2', unit_of_measurement: 'kWh' }],
    'sensor.battery': ['0.5', { friendly_name: 'Battery', unit_of_measurement: 'kWh' }],
  });
}

async function mount(config: Partial<CardConfig>, h = hass()) {
  const card = document.createElement('chartdeck-card') as Card;
  card.setConfig({
    type: 'custom:chartdeck-card',
    style: 'diverging_bars',
    entities: ['sensor.lounge', 'sensor.kitchen', 'sensor.bed', 'sensor.loft'],
    ...config,
  } as CardConfig);
  card.hass = h;
  document.body.appendChild(card);
  await card.updateComplete;
  return card;
}

const q = (card: Element, sel: string) => card.shadowRoot!.querySelector<HTMLElement>(sel);
const qa = (card: Element, sel: string) => [...card.shadowRoot!.querySelectorAll<HTMLElement>(sel)];
const text = (el: Element | null) => el!.textContent!.replace(/\s+/g, ' ').trim();

afterEach(() => {
  document.body.innerHTML = '';
});

describe('diverging maths', () => {
  it('puts the centre where the differences need it', () => {
    const both = divergingLayout([25, 10, null], 20);
    expect(both.zero).toBeCloseTo(10 / 15);
    expect(both.bars[0]).toEqual({ diff: 5, from: both.zero, to: 1 });
    expect(both.bars[1]).toEqual({ diff: -10, from: 0, to: both.zero });
    expect(both.bars[2]).toEqual({ diff: null, from: both.zero, to: both.zero });
    // All above: the line at the left edge. Nothing either way: in the middle.
    expect(divergingLayout([3, 5], 0).zero).toBe(0);
    expect(divergingLayout([-3, -5], 0).zero).toBe(1);
    expect(divergingLayout([20, 20], 20)).toEqual({
      zero: 0.5,
      bars: [
        { diff: 0, from: 0.5, to: 0.5 },
        { diff: 0, from: 0.5, to: 0.5 },
      ],
    });
    expect(divergingLayout([null], 0).zero).toBe(0.5);
  });

  it('orders as listed, by value, or by distance from the centre, missing last', () => {
    const values = [21, null, 15, 24, 19];
    expect(divergingOrder(values, 20, 'none')).toEqual([0, 1, 2, 3, 4]);
    expect(divergingOrder(values, 20, 'value')).toEqual([3, 0, 4, 2, 1]);
    expect(divergingOrder(values, 20, 'difference')).toEqual([2, 3, 0, 4, 1]);
  });

  it('pins the caption to an edge when the centre is near one', () => {
    expect(captionAlign(0)).toBe('start');
    expect(captionAlign(0.5)).toBe('middle');
    expect(captionAlign(0.9)).toBe('end');
  });

  it('makes room for the longest label', () => {
    expect(labelRoom([])).toBe(0);
    expect(labelRoom(['', ''])).toBe(0);
    expect(labelRoom(['+1.4 °C', '−12 °C'])).toBe(Math.ceil(7 * 6.6) + 6);
  });

  it('builds pyramid rows: groups share a row, sides alternate or are set, and stack outwards', () => {
    const { rows, max } = pyramidLayout([
      { index: 0, group: 'Mon', value: 3 },
      { index: 1, group: 'Mon', value: -1 },
      { index: 2, group: 'Tue', value: 2 },
      { index: 3, group: 'Tue', value: 1, side: 'left' },
      { index: 4, group: 'Tue', value: null },
    ]);
    expect(max).toBe(3);
    expect(rows.map((r) => r.group)).toEqual(['Mon', 'Tue']);
    expect(rows[0].left).toEqual([{ index: 0, from: 0, to: 1, size: 3 }]);
    // A negative export draws as its size.
    expect(rows[0].right).toEqual([{ index: 1, from: 0, to: 1 / 3, size: 1 }]);
    // Tue: 2 alternates left, 3 is set left (stacks outside 2), 4 alternates right with no value.
    expect(rows[1].left.map((s) => [s.index, s.from, s.to])).toEqual([
      [2, 0, 2 / 3],
      [3, 2 / 3, 1],
    ]);
    expect(rows[1].right).toEqual([{ index: 4, from: 0, to: 0, size: null }]);
    expect(rows[1].leftTotal).toBe(3);
    expect(rows[1].rightTotal).toBeNull();
    expect(pyramidLayout([{ index: 0, group: '', value: null }]).max).toBe(0);
  });

  it('orders pyramid rows by their total when asked', () => {
    const { rows } = pyramidLayout([
      { index: 0, group: 'A', value: 1 },
      { index: 1, group: 'B', value: 5 },
      { index: 2, group: 'C', value: null },
      { index: 3, group: 'D', value: 2 },
    ]);
    expect(pyramidOrder(rows, 'none').map((r) => r.group)).toEqual(['A', 'B', 'C', 'D']);
    expect(pyramidOrder(rows, 'value').map((r) => r.group)).toEqual(['B', 'D', 'A', 'C']);
  });
});

describe('diverging helpers', () => {
  const items = (entities: CardConfig['entities']) =>
    resolveEntities(normalizeConfig({ type: 'x', entities } as CardConfig), hass());

  it('reads the centre from a number, numeric text or an entity', () => {
    expect(resolveCenter(18, hass())).toEqual({ value: 18, name: '' });
    expect(resolveCenter('sensor.set', hass())).toEqual({ value: 20, name: 'Thermostat', entity: 'sensor.set' });
    expect(resolveCenter('sensor.set_off', hass()).value).toBeNull();
    expect(resolveCenter('sensor.nope', hass())).toEqual({ value: null, name: 'sensor.nope', entity: 'sensor.nope' });
    expect(divergingOptions({ type: 'x', center: '18.5' } as CardConfig).center).toBe(18.5);
    expect(divergingOptions({ type: 'x', center: '' } as CardConfig).center).toBe(0);
  });

  it('writes a difference with its sign, and no sign when it rounds to nothing', () => {
    const [e] = items(['sensor.lounge']);
    expect(differenceText(1.44, e, undefined)).toBe('+1.4 °C');
    expect(differenceText(-0.8, e, undefined)).toBe('−0.8 °C');
    expect(differenceText(0.01, e, undefined)).toBe('0.0 °C');
  });

  it('shows values in a pyramid even when difference labels are set', () => {
    const o = divergingOptions({ type: 'x', mode: 'pyramid', labels: 'difference' } as CardConfig);
    expect(o.labels).toBe('value');
    expect(divergingOptions({ type: 'x' } as CardConfig)).toMatchObject({
      mode: 'diverging',
      labels: 'difference',
      sortBy: 'none',
      colorBy: 'direction',
      above: 'red',
      below: 'primary',
    });
  });

  it('colours pyramid bars by own colour, series (left first), or side', () => {
    const list = items([
      { entity: 'sensor.import', series: 'In' },
      { entity: 'sensor.export', series: 'Out' },
      { entity: 'sensor.import2', color: 'purple' },
      'sensor.export2',
    ] as CardConfig['entities']);
    const { rows } = pyramidLayout(list.map((e, index) => ({ index, group: '', value: e.value })));
    const colors = pyramidColors(rows, list, 'direction');
    expect(colors[0]).toContain('--primary-color');
    expect(colors[1]).not.toBe(colors[0]);
    expect(colors[2]).toContain('--purple-color');
    // No series: the right side takes the second palette colour, as the second series does.
    expect(colors[3]).toBe(colors[1]);
    expect(pyramidColors(rows, list, 'band')[0]).toBe(pyramidColors(rows, list, 'band')[1]);
  });
});

describe('diverging bars chart', () => {
  it('draws a bar per entity around the centre, with signed labels and a caption', async () => {
    const card = await mount({ center: 'sensor.set' } as Partial<CardConfig>);
    const chart = q(card, '.dv')!;
    expect(chart.getAttribute('role')).toBe('img');
    expect(chart.getAttribute('aria-label')).toBe('Diverging bars chart of Lounge, Kitchen, Bedroom, Loft');
    const rows = qa(card, '.dv-row.entity');
    expect(rows.map((r) => r.dataset.index)).toEqual(['0', '1', '2', '3']);
    expect(rows[0].getAttribute('aria-label')).toBe('Lounge, 21.4 °C, +1.4 °C from Thermostat');
    expect(qa(card, '.dv-label').map(text)).toEqual(['+1.4 °C', '−0.8 °C', '−3.0 °C', '–']);
    expect(rows[0].querySelector('.dv-bar.above')).not.toBeNull();
    expect(rows[0].querySelector<HTMLElement>('.dv-bar')!.style.getPropertyValue('--c')).toContain('--error-color');
    expect(rows[1].querySelector<HTMLElement>('.dv-bar')!.style.getPropertyValue('--c')).toContain('--primary-color');
    // The unavailable row is still there to tap, with no bar.
    expect(rows[3].classList.contains('unavailable')).toBe(true);
    expect(rows[3].querySelector('.dv-bar')).toBeNull();
    expect(text(q(card, '.dv-caption'))).toBe('Thermostat');
    const fired: string[] = [];
    card.addEventListener('hass-action', (e) => fired.push((e as CustomEvent).detail.config.entity));
    rows[2].dispatchEvent(new MouseEvent('pointerdown', { bubbles: true }));
    rows[2].dispatchEvent(new MouseEvent('pointerup', { bubbles: true }));
    expect(fired).toEqual(['sensor.bed']);
  });

  it('sorts, shows values, colours by band, and names the centre', async () => {
    const card = await mount({
      center: 20,
      center_name: 'Target',
      sort_by: 'difference',
      labels: 'value',
      color_by: 'band',
      above_color: 'green',
    } as Partial<CardConfig>);
    expect(qa(card, '.dv-row').map((r) => r.dataset.index)).toEqual(['2', '0', '1', '3']);
    expect(text(q(card, '.dv-label'))).toBe('17.0 °C');
    expect(text(q(card, '.dv-caption'))).toBe('Target');
    expect(q(card, '.dv-bar')!.style.getPropertyValue('--c')).not.toContain('--success-color');
  });

  it('uses its own colours and hides labels and names when asked', async () => {
    const card = await mount({
      center: 20,
      above_color: 'green',
      below_color: '#123456',
      labels: 'none',
      show: { name: false },
    } as Partial<CardConfig>);
    const bars = qa(card, '.dv-bar');
    expect(bars[0].style.getPropertyValue('--c')).toContain('--success-color');
    expect(bars[1].style.getPropertyValue('--c')).toBe('#123456');
    expect(qa(card, '.dv-label').map(text)).toEqual(['–']);
    expect(q(card, '.dv-name')).toBeNull();
    expect(q(card, '.dv')!.classList.contains('no-names')).toBe(true);
    // A number centre has no caption unless named.
    expect(q(card, '.dv-caption')).toBeNull();
  });

  it('says so when the centre entity has no reading', async () => {
    const card = await mount({ center: 'sensor.set_off' } as Partial<CardConfig>);
    expect(text(q(card, '.dv-message'))).toBe('Old thermostat has no reading, so there is no centre to compare with.');
    expect(q(card, '.dv-row')).toBeNull();
  });

  it('redraws when the centre entity changes', async () => {
    const module = STYLES.diverging_bars as ChartStyleModule;
    expect(module.watch!({ type: 'x', center: 'sensor.set' } as CardConfig)).toEqual(['sensor.set']);
    expect(module.watch!({ type: 'x', center: 4 } as CardConfig)).toEqual([]);
    expect(module.watch!({ type: 'x', center: 'sensor.set', mode: 'pyramid' } as CardConfig)).toEqual([]);
    const h = hass();
    const card = await mount({ center: 'sensor.set' } as Partial<CardConfig>, h);
    const next = hass();
    next.states['sensor.set'] = { ...next.states['sensor.set'], state: '21.4' };
    card.hass = next;
    await card.updateComplete;
    expect(text(q(card, '.dv-label'))).toBe('0.0 °C');
  });

  it('draws a pyramid: rows by group, sides, stacked totals and a legend', async () => {
    const card = await mount({
      mode: 'pyramid',
      entities: [
        { entity: 'sensor.import', group: 'Mon', series: 'Import' },
        { entity: 'sensor.export', group: 'Mon', series: 'Export' },
        { entity: 'sensor.import2', group: 'Tue', series: 'Import' },
        { entity: 'sensor.export2', group: 'Tue', series: 'Export', side: 'right' },
        { entity: 'sensor.battery', group: 'Tue', series: 'Battery', side: 'right' },
      ],
    } as Partial<CardConfig>);
    expect(qa(card, '.dv-name').map(text)).toEqual(['Mon', 'Tue']);
    const bars = qa(card, '.dv-bar.entity');
    expect(bars.map((b) => b.dataset.index)).toEqual(['0', '1', '2', '3', '4']);
    expect(bars[0].getAttribute('style')).toMatch(/^right:calc\(50% \+ 50% \* 0\)/);
    expect(bars[1].getAttribute('style')).toMatch(/^left:/);
    expect(bars[0].getAttribute('aria-label')).toBe('Import, 3.2 kWh');
    // Export reported as −1.5 keeps its own text; Tue's right side shows its stacked total.
    expect(qa(card, '.dv-label').map(text)).toEqual(['3.2 kWh', '-1.5 kWh', '2.0 kWh', '3.0 kWh']);
    expect(qa(card, '.dv-legend-side').map((s) => [...s.children].map(text))).toEqual([
      ['Import'],
      ['Export', 'Battery'],
    ]);
  });

  it('hides the pyramid legend and labels when asked, and keeps one unnamed row', async () => {
    const card = await mount({
      mode: 'pyramid',
      labels: 'none',
      show: { legend: false },
      entities: ['sensor.import', 'sensor.export'],
    } as Partial<CardConfig>);
    expect(q(card, '.dv-legend')).toBeNull();
    expect(q(card, '.dv-label')).toBeNull();
    expect(q(card, '.dv-name')).toBeNull();
    expect(qa(card, '.pyramid-row')).toHaveLength(1);
    const plain = await mount({ mode: 'pyramid', entities: ['sensor.import', 'sensor.loft'] } as Partial<CardConfig>);
    expect(qa(plain, '.dv-key').map(text)).toEqual(['Import', 'Loft']);
    expect(qa(plain, '.dv-label').map(text)).toEqual(['3.2 kWh', '–']);
    expect(qa(plain, '.dv-bar.unavailable')).toHaveLength(1);
  });

  it('checks its options', () => {
    const card = document.createElement('chartdeck-card') as Card;
    const set = (extra: Record<string, unknown>) => () =>
      card.setConfig({ type: 'x', style: 'diverging_bars', entities: ['sensor.lounge'], ...extra } as CardConfig);
    expect(set({ mode: 'tornado' })).toThrow(/"mode" must be one of: diverging, pyramid/);
    expect(set({ sort_by: 'name' })).toThrow(/sort_by/);
    expect(set({ labels: 'all' })).toThrow(/labels/);
    expect(set({ color_by: 'mood' })).toThrow(/color_by/);
    expect(set({ center: [1] })).toThrow(/"center" must be a number or an entity id/);
    expect(set({ center: Infinity })).toThrow(/center/);
    expect(set({ center_name: 3 })).toThrow(/center_name/);
    expect(set({ entities: [{ entity: 'sensor.lounge', side: 'up' }] })).toThrow(/side/);
    expect(set({ entities: [{ entity: 'sensor.lounge', series: ['a'] }] })).toThrow(/series/);
    expect(
      set({ center: 'sensor.set', mode: 'pyramid', entities: ['sensor.lounge', { entity: 'x.y' }] }),
    ).not.toThrow();
  });
});

describe('diverging bars editor', () => {
  async function editor(raw: CardConfig) {
    const ed = document.createElement('chartdeck-card-editor') as HTMLElement & {
      setConfig(c: CardConfig): void;
      hass?: unknown;
      updateComplete: Promise<boolean>;
    };
    const events: CardConfig[] = [];
    ed.addEventListener('config-changed', (e) => events.push((e as CustomEvent).detail.config));
    ed.hass = hass();
    ed.setConfig(raw);
    document.body.appendChild(ed);
    await ed.updateComplete;
    return { ed, events };
  }
  const raw = { type: 'custom:chartdeck-card', style: 'diverging_bars', entities: ['sensor.lounge'] } as CardConfig;

  it('writes the layout, order, labels, colours and caption', async () => {
    const { ed, events } = await editor(raw);
    const form = ed.shadowRoot!.querySelector('.section-chart ha-form[data-section="chart"]') as Stub;
    expect(form.data).toEqual({
      diverging_mode: 'diverging',
      diverging_sort_by: 'none',
      diverging_labels: 'difference',
      diverging_color_by: 'direction',
      diverging_above_color: '',
      diverging_below_color: '',
      diverging_center_name: '',
    });
    form.dispatchEvent(
      new CustomEvent('value-changed', {
        detail: {
          value: {
            ...(form.data as object),
            diverging_sort_by: 'difference',
            diverging_above_color: 'amber',
            diverging_center_name: 'Set point',
          },
        },
      }),
    );
    expect(events.at(-1)).toEqual({ ...raw, sort_by: 'difference', above_color: 'amber', center_name: 'Set point' });
    const labels = (form as unknown as { computeLabel(s: { name: string }): string }).computeLabel;
    expect(labels({ name: 'diverging_center_name' })).toBe('Name under the centre line');
  });

  it('sets the centre to a number or an entity', async () => {
    const { ed, events } = await editor({ ...raw, center: 'sensor.set' } as CardConfig);
    const field = ed.shadowRoot!.querySelector('.section-chart cd-limit-field[data-limit="center"]') as Stub;
    expect(field.value).toBe('sensor.set');
    expect(field.defaultLabel).toBe('0');
    field.dispatchEvent(new CustomEvent('value-changed', { detail: { value: 18 } }));
    expect(events.at(-1)!.center).toBe(18);
    field.dispatchEvent(new CustomEvent('value-changed', { detail: { value: undefined } }));
    expect(events.at(-1)).not.toHaveProperty('center');
  });

  it('swaps in the pyramid options and per-entity row, side, series and colour', async () => {
    const { ed } = await editor({ ...raw, mode: 'pyramid' } as CardConfig);
    const form = ed.shadowRoot!.querySelector('.section-chart ha-form[data-section="chart"]') as Stub;
    expect(form.data).toEqual({
      diverging_mode: 'pyramid',
      diverging_pyramid_sort_by: 'none',
      diverging_pyramid_labels: 'value',
      diverging_pyramid_color_by: 'direction',
    });
    expect(ed.shadowRoot!.querySelector('cd-limit-field[data-limit="center"]')).toBeNull();
    const list = ed.shadowRoot!.querySelector('cd-entities-editor') as Stub;
    const fields = (list.chartFields as { fields: { name: string; path: string[] }[] }).fields;
    expect(fields.map((f) => f.path[0])).toEqual(['group', 'side', 'series', 'color']);
    const plain = await editor(raw);
    expect((plain.ed.shadowRoot!.querySelector('cd-entities-editor') as Stub).chartFields).toBeUndefined();
  });
});
