import { withClassDefaults } from './class-defaults';
import { entityTraits, suggestStyles } from './editor/style-suggest';
import { localize } from './localize';
import type { CardConfig, HomeAssistant, StyleName } from './types';

/** One card offered for an entity in Home Assistant's card picker (2026.6+). */
export interface CardSuggestion {
  /** The style; Home Assistant puts the card's name before it. */
  label: string;
  config: CardConfig;
}

/** The picker lists every custom card's suggestions together, so Chartdeck keeps to a few. */
const MAX = 3;

/** Styles that fill between min and max: with no known limits they would only show a full bar. */
const NEEDS_LIMITS: readonly StyleName[] = ['arc', 'bar', 'battery', 'needle', 'ring'];

/** What a binary sensor is offered: when it was on. The editor has the rest. */
const STATE_STYLES: readonly StyleName[] = ['timeline'];

/**
 * Cards for an entity picked in the card picker, best first, or null when Chartdeck has nothing
 * worth offering: only measuring sensors, thermostats and binary sensors get any. The styles are
 * the editor's own suggestions, less the gauges whose range can't be told from the sensor.
 */
export function entitySuggestions(hass: HomeAssistant, entityId: string): CardSuggestion[] | null {
  const traits = entityTraits(hass, entityId);
  if (!traits) return null;
  const { domain, numeric, unit, deviceClass, hasHistory } = traits;
  const measures = domain === 'sensor' && numeric && (unit !== undefined || hasHistory);
  if (!measures && domain !== 'climate' && domain !== 'binary_sensor') return null;

  const base = withClassDefaults({ type: 'custom:chartdeck-card', entities: [entityId] }, hass);
  const limits = base.max !== undefined || unit === '%';
  const list: CardSuggestion[] = [];
  for (const { style } of suggestStyles(traits)) {
    if (NEEDS_LIMITS.includes(style) && !limits) continue;
    if (domain === 'binary_sensor' && !STATE_STYLES.includes(style)) continue;
    // A wind rose is drawn from the direction; a speed alone has none.
    if (style === 'wind_rose' && deviceClass !== 'wind_direction') continue;
    const { type, ...options } = base;
    list.push({
      label: localize(hass, `editor_style_${style}`),
      config: { type, style, ...(NEEDS_LIMITS.includes(style) ? options : { entities: [entityId] }) },
    });
  }
  return list.length ? list.slice(0, MAX) : null;
}
