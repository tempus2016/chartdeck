import { afterEach, describe, expect, it } from 'vitest';
import { TICK_CHARS, fitNumber } from '../src/format';
import { fitLabel, labelRoom, sectorPath } from '../src/chart/polar';
import { keepInside } from '../src/chart/parts';
import { resolveEntities, shortDisplay, shortValueText } from '../src/resolve';
import type { ResolvedEntity } from '../src/resolve';
import { normalizeConfig } from '../src/config';
import type { CardConfig, HomeAssistant } from '../src/types';
import { makeHass } from './helpers/hass';

/*
 * Worst-case readings and names (13-digit meters, raw entity ids, one slice of 99.9998 %): the
 * labels they make must stay readable and inside the card.
 */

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
  'ha-alert',
]) {
  if (!customElements.get(tag)) customElements.define(tag, class extends Stub {});
}
await import('../src/chartdeck-card');
await import('../src/editor/chartdeck-card-editor');

type El = HTMLElement & { setConfig(c: CardConfig): void; hass?: HomeAssistant; updateComplete: Promise<boolean> };

afterEach(() => {
  document.body.innerHTML = '';
});

describe('fitNumber', () => {
  it('keeps a number that fits, and shortens one that does not', () => {
    expect(fitNumber(1284.5, 1, undefined, 7)).toBe('1,284.5');
    expect(fitNumber(4815162342108, 1, undefined, TICK_CHARS)).toBe('4.8T');
    expect(fitNumber(-2000000000000, 0, undefined, 5)).toBe('-2T');
    expect(fitNumber(21600000000, 1, undefined, 4)).toBe('22B');
  });

  it('never shortens below a thousand, where the short form would only drop decimals', () => {
    expect(fitNumber(0.000123, 6, undefined, 3)).toBe('0.000123');
    expect(fitNumber(493.4, 1, undefined, 4)).toBe('493.4');
  });

  it('shortens in the language the card uses', () => {
    const hass = { locale: { language: 'de', number_format: 'language' } } as unknown as HomeAssistant;
    expect(fitNumber(48213.7, 1, hass, 8)).toBe('48.213,7');
    expect(fitNumber(4815162342108, 1, hass, 9)).toMatch(/^4,8\s?Bio\.$/);
  });
});

describe('sectorPath', () => {
  const TAU = Math.PI * 2;
  it('draws a slice a hair short of a full turn as a whole ring, not an empty arc', () => {
    const path = sectorPath(40, 100, 0, TAU * (1 - 2e-6));
    // A whole ring is two half arcs each way; an arc from a point to itself would draw nothing.
    expect(path.match(/A/g)).toHaveLength(4);
    expect(sectorPath(0, 100, 0, TAU * (1 - 2e-6)).match(/A/g)).toHaveLength(2);
  });

  it('still draws an ordinary large slice as a sector', () => {
    expect(sectorPath(0, 100, 0, TAU * 0.99)).toMatch(/L0 0Z$/);
  });
});

describe('fitLabel and labelRoom', () => {
  it('gives a label the room to the view box edge on its anchored side, plus the card padding', () => {
    expect(labelRoom(100, 'start', 170)).toBe(78);
    expect(labelRoom(-100, 'end', 170)).toBe(78);
    expect(labelRoom(20, 'middle', 170)).toBe(316);
  });

  it('keeps a name that fits and cuts a long one with an ellipsis', () => {
    expect(fitLabel('Lounge', 80, 12)).toBe('Lounge');
    const cut = fitLabel('sensor.shellyplus1pm_a8032ab12c34_switch_0_power', 80, 12);
    expect(cut.endsWith('…')).toBe(true);
    expect(cut.length).toBeLessThan(20);
  });

  it('never splits an emoji or a wide character', () => {
    const cut = fitLabel('👩🏽‍💻 客厅空气质量传感器 PM2.5', 60, 12);
    expect(cut.endsWith('…')).toBe(true);
    expect(cut).not.toMatch(/\uFFFD/);
    // The whole emoji, skin tone and laptop included, or none of it.
    expect(cut.includes('👩') ? cut.includes('👩🏽‍💻') : true).toBe(true);
  });
});

describe('shortDisplay', () => {
  const resolve = (states: Parameters<typeof makeHass>[0], entity: CardConfig['entities'] = ['sensor.x']) => {
    const hass = makeHass(states);
    const config = normalizeConfig({ type: 'custom:chartdeck-card', entities: entity } as CardConfig);
    return { e: resolveEntities(config, hass)[0] as ResolvedEntity, hass };
  };

  it('shortens a long reading and keeps its unit', () => {
    const { e, hass } = resolve({ 'sensor.x': ['4815162342108', { unit_of_measurement: 'B' }] });
    expect(e.display).toBe('4,815,162,342,108.0 B');
    expect(shortDisplay(e, hass, 12)).toBe('4.8T B');
    expect(shortValueText(e, hass, 10)).toBe('4.8T');
  });

  it('leaves a short reading, a status and a mapped state as they are', () => {
    const short = resolve({ 'sensor.x': ['21.4', { unit_of_measurement: '°C' }] });
    expect(shortDisplay(short.e, short.hass, 12)).toBe('21.4 °C');
    const missing = resolve({});
    expect(shortDisplay(missing.e, missing.hass, 5)).toBe(missing.e.display);
    const mapped = resolve({ 'sensor.x': 'heating_and_cooling_together' }, [
      { entity: 'sensor.x', state_map: { heating_and_cooling_together: 1234567 } },
    ]);
    expect(shortDisplay(mapped.e, mapped.hass, 5)).toBe(mapped.e.display);
  });
});

describe('keepInside', () => {
  it('holds a label back from the plot edge, but never before its start', () => {
    expect(keepInside('92%', '4.8T B')).toBe('max(0px, min(92%, calc(100% - 6ch - 8px)))');
  });
});

describe('cards with worst-case data', () => {
  const W = { unit_of_measurement: 'W' };
  const hass = () =>
    makeHass({
      'sensor.solar': ['2400', { ...W, friendly_name: 'Solar' }],
      'sensor.grid': ['-1284.5', { ...W, friendly_name: 'Grid' }],
      'sensor.off': ['unavailable', { friendly_name: 'Off' }],
      'sensor.meter': ['4815162342108', { unit_of_measurement: 'B', friendly_name: 'Meter' }],
      'sensor.temp': ['21', { unit_of_measurement: '°C', friendly_name: 'Temp' }],
    });
  async function mount(config: Partial<CardConfig>): Promise<El> {
    const card = document.createElement('chartdeck-card') as El;
    card.setConfig({ type: 'custom:chartdeck-card', ...config } as CardConfig);
    card.hass = hass();
    document.body.appendChild(card);
    await card.updateComplete;
    return card;
  }
  const texts = (card: El, sel: string) =>
    [...card.shadowRoot!.querySelectorAll(sel)].map((e) => e.textContent!.replace(/\s+/g, ' ').trim());

  for (const style of ['sunburst', 'treemap', 'marimekko', 'circle_packing'] as const) {
    it(`${style} lists a reading below zero instead of dropping it silently`, async () => {
      const card = await mount({ style, entities: ['sensor.solar', 'sensor.grid', 'sensor.off'] });
      const lists = texts(card, '.hierarchy-missing, .treemap-missing, .mekko-missing, .packing-missing');
      expect(lists).toContain('No reading: Off (Unavailable)');
      expect(lists).toContain('Below zero, left out: Grid (-1,284.5 W)');
    });
  }

  it('polar area rings show bare numbers when the slices are in different units', async () => {
    const card = await mount({ style: 'polar_area', entities: ['sensor.temp', 'sensor.meter'] });
    const rings = texts(card, '.ring-label');
    expect(rings.length).toBeGreaterThan(0);
    expect(rings.every((t) => !t.includes('°C') && !t.includes(' B'))).toBe(true);
    expect(rings[rings.length - 1]).toBe('4.8T');
  });

  it('a gauge shows a 13-digit reading short, with the whole number in its tooltip', async () => {
    const card = await mount({ style: 'ring', entities: ['sensor.meter'] });
    const value = card.shadowRoot!.querySelector('text.value')!;
    const own = [...value.childNodes].filter((n) => n.nodeType === Node.TEXT_NODE).map((n) => n.textContent);
    expect(own.join('').trim()).toBe('4.8T');
    expect(value.querySelector('title')!.textContent).toBe('4,815,162,342,108.0 B');
  });
});

describe('editor hint for many entities', () => {
  async function hint(style: string, count: number, limit?: number): Promise<string | null> {
    const ids = Array.from({ length: count }, (_, i) => `sensor.room_${i}`);
    const editor = document.createElement('chartdeck-card-editor') as El;
    editor.hass = makeHass(Object.fromEntries(ids.map((id) => [id, '20'])));
    editor.setConfig({ type: 'custom:chartdeck-card', style, entities: ids, limit } as CardConfig);
    document.body.appendChild(editor);
    await editor.updateComplete;
    const text = editor.shadowRoot!.querySelector('ha-alert[data-hint="many"]')?.textContent ?? null;
    document.body.innerHTML = '';
    return text;
  }

  it('says a style that draws one chart per entity gets tall past a dozen', async () => {
    expect(await hint('heatmap', 13)).toBe(
      '13 entities: Heatmap draws one for each, so the card gets very tall. Set “Show at most” lower, or pick a line chart.',
    );
  });

  it('stays quiet for a dozen or fewer, with a limit, or for a compact style', async () => {
    expect(await hint('heatmap', 12)).toBeNull();
    expect(await hint('spiral', 40, 6)).toBeNull();
    expect(await hint('bar', 40)).toBeNull();
  });
});
