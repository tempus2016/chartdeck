import { describe, expect, it, vi } from 'vitest';
import '../src/chartdeck-card';
import { entitySuggestions } from '../src/card-suggestions';
import type { CardConfig, HomeAssistant } from '../src/types';
import { makeHass } from './helpers/hass';

const kept = { state_class: 'measurement' };
const hass = makeHass({
  'sensor.temp': ['21', { ...kept, device_class: 'temperature', unit_of_measurement: '°C' }],
  'sensor.battery': ['80', { ...kept, device_class: 'battery', unit_of_measurement: '%' }],
  'sensor.power': ['1500', { ...kept, device_class: 'power', unit_of_measurement: 'W' }],
  'sensor.energy': ['12', { state_class: 'total_increasing', device_class: 'energy', unit_of_measurement: 'kWh' }],
  'sensor.co2': ['600', { ...kept, device_class: 'carbon_dioxide', unit_of_measurement: 'ppm' }],
  'sensor.wind_speed': ['5', { ...kept, device_class: 'wind_speed', unit_of_measurement: 'm/s' }],
  'sensor.wind_from': ['90', { ...kept, device_class: 'wind_direction', unit_of_measurement: '°' }],
  'sensor.count': '3',
  'sensor.no_history': ['5', { unit_of_measurement: 'lx' }],
  'sensor.mode': 'eco',
  'sensor.offline': ['unavailable', { ...kept, unit_of_measurement: 'W' }],
  'climate.hall': ['heat', { current_temperature: 20, temperature: 21 }],
  'binary_sensor.door': ['on', { device_class: 'door' }],
  'light.hall': 'on',
});
const styles = (id: string) => entitySuggestions(hass, id)?.map((s) => s.config.style) ?? null;

describe('card picker suggestions', () => {
  it('is registered on the card', () => {
    type Entry = { type: string; getEntitySuggestion?: (h: HomeAssistant, id: string) => unknown };
    const cards = (window as unknown as { customCards: Entry[] }).customCards;
    const entry = cards.find((c) => c.type === 'chartdeck-card')!;
    expect(entry.getEntitySuggestion!(hass, 'sensor.temp')).toEqual(entitySuggestions(hass, 'sensor.temp'));
  });

  it('offers styles that suit the entity, at most three', () => {
    expect(styles('sensor.temp')).toEqual(['arc', 'line', 'histogram']);
    expect(styles('sensor.battery')).toEqual(['battery', 'bar', 'ring']);
    expect(styles('sensor.energy')).toEqual(['column', 'line', 'heatmap']);
    expect(styles('climate.hall')).toEqual(['climate', 'state_duration', 'timeline']);
    expect(styles('binary_sensor.door')).toEqual(['timeline']);
  });

  it('leaves out gauges when the range is not known', () => {
    expect(styles('sensor.power')).toEqual(['line', 'heatmap', 'trend']);
    expect(styles('sensor.co2')).toEqual(['line', 'trend']);
  });

  it('offers a wind rose for a direction, not for a speed alone', () => {
    expect(styles('sensor.wind_from')).toEqual(['wind_rose', 'line']);
    expect(styles('sensor.wind_speed')).toEqual(['line']);
  });

  it('offers nothing for entities it has no good card for', () => {
    for (const id of [
      'sensor.count',
      'sensor.no_history',
      'sensor.mode',
      'sensor.offline',
      'light.hall',
      'sensor.gone',
    ]) {
      expect(styles(id), id).toBeNull();
    }
  });

  it('gives gauges limits and names the style in the label', () => {
    const [arc, line] = entitySuggestions(hass, 'sensor.temp')!;
    expect(arc).toMatchObject({ label: 'Arc', config: { min: 10, max: 30, entities: ['sensor.temp'] } });
    expect(line).toEqual({
      label: 'Line',
      config: { type: 'custom:chartdeck-card', style: 'line', entities: ['sensor.temp'] },
    });
  });

  it('only offers configs the card accepts', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    for (const id of Object.keys(hass.states)) {
      for (const { config } of entitySuggestions(hass, id) ?? []) {
        const card = document.createElement('chartdeck-card') as HTMLElement & { setConfig(c: CardConfig): void };
        expect(() => card.setConfig(config), `${id} ${config.style}`).not.toThrow();
      }
    }
  });
});
