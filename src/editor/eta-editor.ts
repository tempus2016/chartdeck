import { html, nothing } from 'lit';
import type { TemplateResult } from 'lit';
import { live } from 'lit/directives/live.js';
import { ETA_FORMATS, ETA_RATES, formatEtaWindow } from '../eta';
import { parseWindow } from '../history/transform-derivative';
import { languageOf, localize } from '../localize';
import type { CardConfig, HomeAssistant, Limit } from '../types';
import { setOption } from './edit';
import './limit-field';

/*
 * The style section's "Time to full or empty" switch and, while it is on, the window the pace is
 * measured over, how the time is written, and the level to reach. On is `eta: true`; changing any
 * of its options turns that into a map, and the defaults leave the map (back to `eta: true`).
 */

export interface EtaEditorContext {
  hass?: HomeAssistant;
  config: CardConfig;
  commit(config: CardConfig): void;
}

const schemas = new Map<string, unknown[]>();

/** The rate and format fields, built once per language. */
export function etaSchema(hass?: HomeAssistant): unknown[] {
  const language = languageOf(hass);
  let schema = schemas.get(language);
  if (!schema) {
    schema = [
      {
        type: 'grid',
        name: '',
        schema: [
          {
            name: 'eta_rate',
            selector: {
              select: {
                mode: 'dropdown',
                custom_value: true,
                options: ETA_RATES.map((value) => ({ value, label: formatEtaWindow(parseWindow(value)!, hass) })),
              },
            },
          },
          {
            name: 'eta_format',
            selector: {
              select: {
                mode: 'dropdown',
                options: ETA_FORMATS.map((value) => ({ value, label: localize(hass, `editor_eta_format_${value}`) })),
              },
            },
          },
        ],
      },
    ];
    schemas.set(language, schema);
  }
  return schema;
}

/** The card's `eta` as a map of its options (empty for `true`), or undefined when off. */
export function etaMap(config: CardConfig): Record<string, unknown> | undefined {
  const raw = config.eta;
  if (raw === undefined || raw === null || raw === false) return undefined;
  return typeof raw === 'object' && !Array.isArray(raw) ? (raw as Record<string, unknown>) : {};
}

/** The config with one `eta` option set (undefined or the default removes it). */
export function setEtaOption(config: CardConfig, key: 'rate' | 'format' | 'target', value: unknown): CardConfig {
  const defaults: Record<string, unknown> = { rate: '1h', format: 'duration' };
  const map = { ...(etaMap(config) ?? {}) };
  if (value === undefined || value === null || value === '' || value === defaults[key]) delete map[key];
  else map[key] = value;
  return setOption(config, ['eta'], Object.keys(map).length ? map : true);
}

/** The switch, then the options while it is on. */
export function etaEditor(ctx: EtaEditorContext): TemplateResult {
  const { hass, config } = ctx;
  const map = etaMap(config);
  const on = map !== undefined;
  const label = localize(hass, 'editor_eta');
  const toggle = (checked: boolean) => ctx.commit(setOption(config, ['eta'], checked ? true : undefined));
  return html`<div class="eta-editor" data-section="eta">
    <div class="toggle">
      <span @click=${() => toggle(!on)}>${label}</span
      ><ha-switch
        data-name="eta"
        aria-label=${label}
        .checked=${live(on)}
        @change=${(ev: Event) => toggle((ev.target as HTMLInputElement).checked)}
      ></ha-switch>
    </div>
    ${
      on
        ? html`<p class="gauge-help">${localize(hass, 'editor_eta_help')}</p>
            <ha-form
              data-section="eta-options"
              .hass=${hass}
              .data=${{ eta_rate: map.rate ?? '1h', eta_format: map.format ?? 'duration' }}
              .schema=${etaSchema(hass)}
              .computeLabel=${(s: { name: string }) => localize(hass, `editor_${s.name}`)}
              @value-changed=${(ev: CustomEvent) => {
                ev.stopPropagation();
                const v = (ev.detail?.value ?? {}) as Record<string, unknown>;
                let next = config;
                if (v.eta_rate !== (map.rate ?? '1h')) next = setEtaOption(next, 'rate', v.eta_rate);
                if (v.eta_format !== (map.format ?? 'duration')) next = setEtaOption(next, 'format', v.eta_format);
                if (next !== config) ctx.commit(next);
              }}
            ></ha-form>
            <cd-limit-field
              data-limit="eta_target"
              .hass=${hass}
              .label=${localize(hass, 'editor_eta_target')}
              .value=${map.target as Limit | undefined}
              .defaultLabel=${localize(hass, 'editor_eta_target_default')}
              @value-changed=${(ev: CustomEvent) => {
                ev.stopPropagation();
                ctx.commit(setEtaOption(config, 'target', ev.detail?.value));
              }}
            ></cd-limit-field>`
        : nothing
    }
  </div>`;
}
