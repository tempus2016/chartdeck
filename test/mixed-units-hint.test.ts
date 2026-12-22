import { describe, expect, it } from 'vitest';
import type { CardConfig, HomeAssistant } from '../src/types';
import { makeHass } from './helpers/hass';

/*
 * Styles that add readings together warn in the editor when the entities they add use different
 * units. The card itself still draws them, so cards that already mix keep working.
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
await import('../src/editor/chartdeck-card-editor');

type El = HTMLElement & { setConfig(c: CardConfig): void; hass?: HomeAssistant; updateComplete: Promise<boolean> };

const STATES = {
  'sensor.kettle': ['1200', { unit_of_measurement: 'W' }],
  'sensor.oven': ['2400', { unit_of_measurement: 'W' }],
  'sensor.oven_kw': ['2.4', { unit_of_measurement: 'kW' }],
  'sensor.lounge': ['21.4', { unit_of_measurement: '°C' }],
  'sensor.count': ['7', {}],
  'sensor.gone': ['unavailable', { unit_of_measurement: '°C' }],
} as const;

async function hint(config: Record<string, unknown>): Promise<string | null> {
  const editor = document.createElement('chartdeck-card-editor') as El;
  editor.hass = makeHass(STATES as never);
  editor.setConfig({ type: 'custom:chartdeck-card', ...config } as CardConfig);
  document.body.appendChild(editor);
  await editor.updateComplete;
  const alert = editor.shadowRoot!.querySelector('ha-alert[data-hint="units"]');
  const text = alert ? `${alert.getAttribute('alert-type')}: ${alert.textContent}` : null;
  document.body.innerHTML = '';
  return text;
}

describe('editor warning for mixed units', () => {
  it('names the units a total-making style would add together', async () => {
    expect(await hint({ style: 'pie', entities: ['sensor.kettle', 'sensor.lounge', 'sensor.count'] })).toBe(
      'warning: Pie / donut adds the readings together, but they use different units: W, °C, no unit. Pick entities with the same unit, or set “Unit” on each to convert them (W and kW, for example).',
    );
  });

  it('warns for waterfall, pareto and treemap too', async () => {
    for (const style of ['waterfall', 'pareto', 'treemap'])
      expect(await hint({ style, entities: ['sensor.kettle', 'sensor.oven_kw'] })).toMatch(/: W, kW\./);
  });

  it('is quiet once a unit converts them to one', async () => {
    expect(
      await hint({ style: 'pie', entities: ['sensor.kettle', { entity: 'sensor.oven_kw', unit: 'W' }] }),
    ).toBeNull();
    expect(await hint({ style: 'pie', unit: 'kW', entities: ['sensor.kettle', 'sensor.oven_kw'] })).toBeNull();
  });

  it('is quiet for one unit, unavailable entities, entities past the limit, and styles that add nothing', async () => {
    expect(await hint({ style: 'pie', entities: ['sensor.kettle', 'sensor.oven'] })).toBeNull();
    expect(await hint({ style: 'pie', entities: ['sensor.kettle', 'sensor.gone'] })).toBeNull();
    expect(
      await hint({ style: 'pie', limit: 2, entities: ['sensor.kettle', 'sensor.oven', 'sensor.lounge'] }),
    ).toBeNull();
    expect(await hint({ style: 'bar', entities: ['sensor.kettle', 'sensor.lounge'] })).toBeNull();
    expect(await hint({ style: 'line', entities: ['sensor.kettle', 'sensor.lounge'] })).toBeNull();
  });

  it('warns for rings only when the middle shows a total or average', async () => {
    expect(await hint({ style: 'rings', entities: ['sensor.kettle', 'sensor.lounge'] })).toMatch(
      /^warning: Rings adds/,
    );
    expect(await hint({ style: 'rings', center: 'none', entities: ['sensor.kettle', 'sensor.lounge'] })).toBeNull();
  });
});

describe('entities summary', () => {
  it('says mixed units under the closed Entities section', async () => {
    const editor = document.createElement('chartdeck-card-editor') as El;
    editor.hass = makeHass(STATES as never);
    editor.setConfig({ type: 'custom:chartdeck-card', style: 'pie', entities: ['sensor.kettle', 'sensor.lounge'] });
    document.body.appendChild(editor);
    await editor.updateComplete;
    const summary = (editor as unknown as { _summary(k: string): string })._summary('entities');
    document.body.innerHTML = '';
    expect(summary).toBe('2 entities · mixed units');
  });
});
