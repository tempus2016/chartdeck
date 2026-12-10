import { afterEach, describe, expect, it } from 'vitest';
import '../src/chartdeck-card';
import { leafLabel, shareText } from '../src/styles/circle-packing';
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
  const h = makeHass({
    'sensor.ev': ['3.6', { friendly_name: 'EV charger', unit_of_measurement: 'kW' }],
    'sensor.oven': ['1.2', { friendly_name: 'Oven', unit_of_measurement: 'kW' }],
    'sensor.kettle': ['0.6', { friendly_name: 'Kettle', unit_of_measurement: 'kW' }],
    'sensor.tv': ['0.1', { friendly_name: 'TV', unit_of_measurement: 'kW' }],
    'sensor.led': ['0.005', { friendly_name: 'LED', unit_of_measurement: 'kW' }],
    'sensor.idle': ['0', { friendly_name: 'Idle', unit_of_measurement: 'kW' }],
    'sensor.off': ['unavailable', { friendly_name: 'Fridge', unit_of_measurement: 'kW' }],
  });
  Object.assign(h, {
    entities: {
      'sensor.ev': { entity_id: 'sensor.ev', area_id: 'garage' },
      'sensor.oven': { entity_id: 'sensor.oven', area_id: 'kitchen' },
      'sensor.kettle': { entity_id: 'sensor.kettle', area_id: 'kitchen' },
    },
    areas: { garage: { area_id: 'garage', name: 'Garage' }, kitchen: { area_id: 'kitchen', name: 'Kitchen' } },
  });
  return h;
}

async function mount(config: Partial<CardConfig>, h = hass()) {
  const card = document.createElement('chartdeck-card') as Card;
  card.setConfig({
    type: 'custom:chartdeck-card',
    style: 'circle_packing',
    entities: ['sensor.ev', 'sensor.oven', 'sensor.kettle', 'sensor.tv'],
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

describe('circle packing labels', () => {
  const show = { name: true, value: true };
  it('fits name and value, the name alone, or nothing, by size', () => {
    expect(leafLabel(30, 'Oven', '1.2 kW', 'auto', show)).toEqual({ name: 'Oven', value: '1.2 kW', inside: true });
    expect(leafLabel(15, 'Oven', '1.2 kW', 'auto', show)).toEqual({ name: 'Oven', value: '', inside: true });
    expect(leafLabel(5, 'Oven', '1.2 kW', 'auto', show)).toBeUndefined();
    expect(leafLabel(5, 'Oven', '1.2 kW', 'all', show)).toEqual({ name: 'Oven', value: '', inside: false });
    expect(leafLabel(30, 'Oven', '1.2 kW', 'none', show)).toBeUndefined();
    // A long name is cut to fit.
    expect(leafLabel(22, 'The very long dishwasher name', '1 kW', 'auto', show)!.name).toMatch(/…$/);
  });

  it('follows show name and show value', () => {
    expect(leafLabel(30, 'Oven', '1.2 kW', 'auto', { name: false, value: true })).toEqual({
      name: '',
      value: '1.2 kW',
      inside: true,
    });
    expect(leafLabel(15, 'Oven', '1.2', 'auto', { name: false, value: true })!.value).toBe('1.2');
    expect(leafLabel(5, 'Oven', '1.2 kW', 'all', { name: false, value: true })!.value).toBe('1.2 kW');
    expect(leafLabel(30, 'Oven', '1.2 kW', 'auto', { name: false, value: false })).toBeUndefined();
  });

  it('writes a share', () => {
    expect(shareText(37, 100)).toBe('37 %');
    expect(shareText(1, 200)).toBe('0.5 %');
    expect(shareText(0, 10)).toBe('0 %');
    expect(shareText(1, 0)).toBe('');
  });
});

describe('circle packing chart', () => {
  it('draws a circle per entity with a value, a total, and opens more-info from a circle', async () => {
    const card = await mount({});
    const svg = q(card, 'svg.packing')!;
    expect(svg.getAttribute('role')).toBe('img');
    expect(svg.getAttribute('aria-label')).toBe('Circle packing of EV charger, Oven, Kettle, TV');
    const circles = qa(card, 'circle.entity');
    expect(circles.map((c) => c.dataset.index)).toEqual(['0', '1', '2', '3']);
    expect(circles[0].getAttribute('aria-label')).toBe('EV charger, 3.6 kW');
    expect(circles[0].getAttribute('fill')).toContain('--primary-color');
    const r = (i: number) => Number(circles[i].getAttribute('r'));
    // Area follows the value: 3.6 kW has six times the area of 0.6 kW.
    expect((r(0) / r(2)) ** 2).toBeCloseTo(6, 1);
    expect(text(q(card, '.packing-head'))).toBe('5.5 kW in all');
    expect(q(card, 'circle.group')).toBeNull();
    expect(qa(card, '.leaf-label .name').map(text)).toContain('EV charger');
    const fired: string[] = [];
    card.addEventListener('hass-action', (e) => fired.push((e as CustomEvent).detail.config.entity));
    circles[1].dispatchEvent(new MouseEvent('pointerdown', { bubbles: true }));
    circles[1].dispatchEvent(new MouseEvent('pointerup', { bubbles: true }));
    expect(fired).toEqual(['sensor.oven']);
  });

  it('groups by area with outlines and names, an own group and colour winning', async () => {
    const card = await mount({
      group_by: 'area',
      entities: ['sensor.ev', 'sensor.oven', 'sensor.kettle', { entity: 'sensor.tv', group: 'Den', color: '#123456' }],
    } as Partial<CardConfig>);
    expect(qa(card, 'circle.group')).toHaveLength(3);
    expect(qa(card, '.group-name').map(text)).toEqual(['Garage', 'Kitchen', 'Den']);
    const circle = (i: number) => qa(card, 'circle.entity').find((c) => c.dataset.index === String(i))!;
    // Kitchen's second circle is a fainter shade of its colour; the TV keeps its own.
    expect(circle(2).getAttribute('fill')).toContain('color-mix');
    expect(circle(3).getAttribute('fill')).toBe('#123456');
  });

  it('shows a tooltip with the share on hover or focus', async () => {
    const card = await mount({});
    const circle = qa(card, 'circle.entity')[1];
    circle.dispatchEvent(new Event('pointerenter'));
    await card.updateComplete;
    expect(text(q(card, '.packing-tip .tooltip-row'))).toBe('Oven 1.2 kW');
    expect(text(q(card, '.tooltip-share'))).toBe('22 % of 5.5 kW');
    circle.dispatchEvent(new Event('pointerleave'));
    await card.updateComplete;
    expect(q(card, '.packing-tip')).toBeNull();
    qa(card, 'circle.entity')[0].dispatchEvent(new Event('focus'));
    await card.updateComplete;
    expect(text(q(card, '.packing-tip .tooltip-name'))).toBe('EV charger');
  });

  it('says "of the total" when units differ, and leaves the total out', async () => {
    const card = await mount({
      entities: ['sensor.ev', { entity: 'sensor.oven', unit: 'W' }],
    } as Partial<CardConfig>);
    expect(q(card, '.packing-head')).toBeNull();
    qa(card, 'circle.entity')[0].dispatchEvent(new Event('pointerenter'));
    await card.updateComplete;
    expect(text(q(card, '.tooltip-share'))).toMatch(/% of the total$/);
  });

  it('puts small names outside with labels: all, and none with labels: none', async () => {
    const all = await mount({ labels: 'all', entities: ['sensor.ev', 'sensor.led'] } as Partial<CardConfig>);
    expect(qa(all, '.outside-label').map(text)).toEqual(['LED']);
    expect(qa(all, '.leader')).toHaveLength(1);
    const none = await mount({ labels: 'none' } as Partial<CardConfig>);
    expect(q(none, '.leaf-label')).toBeNull();
  });

  it('lists entities with no reading, and says so when nothing has a value', async () => {
    const card = await mount({ entities: ['sensor.ev', 'sensor.off', 'sensor.gone', 'sensor.idle'] });
    expect(qa(card, '.packing-missing .entity').map((m) => [m.dataset.index, text(m)])).toEqual([
      ['1', 'Fridge (Unavailable)'],
      ['2', 'sensor.gone (Entity not found)'],
    ]);
    expect(qa(card, 'circle.entity')).toHaveLength(1);
    const empty = await mount({ entities: ['sensor.idle', 'sensor.off'] });
    expect(text(q(empty, '.packing-message'))).toMatch(/Nothing to show/);
  });

  it('merges a lone room into its floor, and hides group names with show name off', async () => {
    const card = await mount({
      entities: [
        { entity: 'sensor.ev', group: 'Outside / Drive' },
        { entity: 'sensor.oven', group: 'Ground / Kitchen' },
        { entity: 'sensor.tv', group: 'Ground / Lounge' },
      ],
    } as Partial<CardConfig>);
    expect(qa(card, '.group-name').map(text)).toEqual(['Outside / Drive', 'Ground', 'Kitchen', 'Lounge']);
    const quiet = await mount({ group_by: 'area', show: { name: false } } as Partial<CardConfig>);
    expect(q(quiet, '.group-name')).toBeNull();
  });

  it('checks its options', () => {
    const card = document.createElement('chartdeck-card') as Card;
    const set = (extra: Record<string, unknown>) => () =>
      card.setConfig({ type: 'x', style: 'circle_packing', entities: ['sensor.ev'], ...extra } as CardConfig);
    expect(set({ labels: 'some' })).toThrow(/"labels" must be one of: auto, all, none/);
    expect(set({ group_by: 'room' })).toThrow(/group_by/);
    expect(set({ entities: [{ entity: 'sensor.ev', group: 4 }] })).toThrow(/group/);
    expect(set({ labels: 'all', group_by: ['floor', 'area'] })).not.toThrow();
  });
});

describe('circle packing editor', () => {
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

  it('writes the group levels and labels, and offers a group and colour per entity', async () => {
    const raw = {
      type: 'custom:chartdeck-card',
      style: 'circle_packing',
      group_by: 'floor',
      entities: ['sensor.ev'],
    } as CardConfig;
    const { ed, events } = await editor(raw);
    const form = ed.shadowRoot!.querySelector('.section-chart ha-form[data-section="chart"]') as Stub;
    expect(form.data).toEqual({ group_by: ['floor'], circle_packing_labels: 'auto' });
    form.dispatchEvent(
      new CustomEvent('value-changed', {
        detail: { value: { group_by: ['area'], circle_packing_labels: 'all' } },
      }),
    );
    expect(events.at(-1)).toEqual({ ...raw, group_by: ['area'], labels: 'all' });
    const labels = (form as unknown as { computeLabel(s: { name: string }): string }).computeLabel;
    expect(labels({ name: 'group_by' })).toBe('Group by');
    const list = ed.shadowRoot!.querySelector('cd-entities-editor') as Stub;
    const fields = (list.chartFields as { fields: { path: string[] }[] }).fields;
    expect(fields.map((f) => f.path[0])).toEqual(['group', 'color']);
  });
});
