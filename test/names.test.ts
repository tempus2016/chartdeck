import { afterEach, describe, expect, it } from 'vitest';
import '../src/chartdeck-card';
import { normalizeConfig } from '../src/config';
import { badgeSchema } from '../src/editor/badge-editor';
import { applyFormData, ENTITY_TEXT_FIELDS, entityTextSchema, nameField } from '../src/editor/schemas';
import { displayName } from '../src/names';
import { resolveEntities } from '../src/resolve';
import type { CardConfig, EntityName, HassEntity, HomeAssistant, NameItem } from '../src/types';
import { makeHass } from './helpers/hass';

/** Stands in for Home Assistant's formatter: each part's word, joined with a space. */
const formatter = (words: Record<string, string>) => (_s: HassEntity, name?: EntityName) =>
  ([name].flat() as NameItem[])
    .map((i) => (i.type === 'text' ? i.text : words[i.type]))
    .filter(Boolean)
    .join(' ');

const kitchen = { device: 'Fridge', area: 'Kitchen', entity: 'Power' };
const house = (words?: Record<string, string>): HomeAssistant =>
  makeHass(
    { 'sensor.a': ['5', { friendly_name: 'Fridge Power' }], 'sensor.b': ['6', { friendly_name: 'Oven Power' }] },
    words ? { formatEntityName: formatter(words) } : {},
  );
const names = (config: Partial<CardConfig>, hass: HomeAssistant) =>
  resolveEntities(normalizeConfig({ type: 'x', ...config }), hass).map((e) => e.name);

type Card = HTMLElement & { hass?: HomeAssistant; setConfig(c: unknown): void; updateComplete: Promise<boolean> };
const mounted: Card[] = [];
async function mount(tag: string, config: unknown, hass: HomeAssistant): Promise<Card> {
  const el = document.createElement(tag) as Card;
  el.setConfig(config);
  el.hass = hass;
  document.body.append(el);
  mounted.push(el);
  await el.updateComplete;
  return el;
}
afterEach(() => mounted.splice(0).forEach((el) => el.remove()));

describe('names put together from parts', () => {
  const parts = [{ type: 'area' }, { type: 'text', text: '-' }, { type: 'device' }];

  it('shows the parts, one part or a list, on an entity or for the whole card', () => {
    const hass = house(kitchen);
    expect(names({ entities: [{ entity: 'sensor.a', name: parts }] }, hass)).toEqual(['Kitchen - Fridge']);
    expect(
      names({ name: { type: 'device' }, entities: ['sensor.a', { entity: 'sensor.b', name: 'Oven' }] }, hass),
    ).toEqual(['Fridge', 'Oven']);
  });

  it('leaves text and unset names as they were', () => {
    const hass = house(kitchen);
    expect(names({ entities: ['sensor.a', { entity: 'sensor.b', name: 'Mine' }] }, hass)).toEqual([
      'Fridge Power',
      'Mine',
    ]);
    expect(names({ entities: ['sensor.gone'] }, hass)).toEqual(['sensor.gone']);
  });

  it('falls back to the friendly name when the parts give nothing', () => {
    expect(names({ entities: [{ entity: 'sensor.a', name: parts }] }, house())).toEqual(['Fridge Power']);
    expect(names({ entities: [{ entity: 'sensor.a', name: { type: 'floor' } }] }, house(kitchen))).toEqual([
      'Fridge Power',
    ]);
    expect(names({ entities: [{ entity: 'sensor.a', name: [] }] }, house(kitchen))).toEqual(['Fridge Power']);
    expect(names({ entities: [{ entity: 'sensor.gone', name: parts }] }, house(kitchen))).toEqual(['sensor.gone']);
  });

  it('reads text parts without help from Home Assistant', () => {
    const text = [
      { type: 'text', text: 'Big' },
      { type: 'text', text: 'fridge' },
    ];
    expect(displayName(text, undefined, 'sensor.a', undefined)).toBe('Big fridge');
  });

  it('rejects a name that is neither', () => {
    for (const name of [{ device: true }, ['device'], [null], { type: 'text' }]) {
      expect(() => normalizeConfig({ type: 'x', entities: [{ entity: 'sensor.a', name: name as never }] })).toThrow(
        /Entity 1: .*"name"/,
      );
    }
  });

  it.each([
    ['chartdeck-card', { type: 'x', entities: [{ entity: 'sensor.a', name: { type: 'area' } }] }],
    ['chartdeck-card', { type: 'x', name: { type: 'area' }, include: { domain: 'sensor' } }],
    ['chartdeck-badge', { type: 'x', entity: 'sensor.a', name: { type: 'area' } }],
  ])('redraws %s when only the registries change', async (tag, config) => {
    const hass = house(kitchen);
    const el = await mount(tag, config, hass);
    expect(el.shadowRoot!.textContent).toContain('Kitchen');
    el.hass = { ...hass, formatEntityName: formatter({ ...kitchen, area: 'Scullery' }) };
    await el.updateComplete;
    expect(el.shadowRoot!.textContent).toContain('Scullery');
  });

  it('does not redraw for the registries when names are plain', async () => {
    const hass = house(kitchen);
    const el = await mount('chartdeck-card', { type: 'x', entities: ['sensor.a'] }, hass);
    let draws = 0;
    const render = (el as unknown as { render(): unknown }).render.bind(el);
    (el as unknown as { render(): unknown }).render = () => (draws++, render());
    el.hass = { ...hass, formatEntityName: formatter(kitchen) };
    await el.updateComplete;
    expect(draws).toBe(0);
  });
});

describe('name field in the editors', () => {
  const picker = { name: 'name', selector: { entity_name: { entity_id: 'sensor.a' } } };

  it("uses Home Assistant's name picker where there is one, else a text box", () => {
    expect(nameField(house(kitchen), 'sensor.a')).toEqual(picker);
    expect(nameField(house(kitchen), 'sensor.a', 'a - b').selector).toEqual({
      entity_name: { entity_id: 'sensor.a', default_name: 'a - b' },
    });
    expect(nameField(house(), 'sensor.a').selector).toEqual({ text: {} });
    expect(nameField(house(kitchen), '').selector).toEqual({ text: {} });
  });

  it('puts the picker on its own line, and keeps the unit list', () => {
    const [name, grid] = entityTextSchema('W', nameField(house(kitchen), 'sensor.a')) as [
      unknown,
      { schema: { name: string }[] },
    ];
    expect(name).toEqual(picker);
    expect(grid.schema.map((f) => f.name)).toEqual(['unit', 'decimals']);
    expect(grid.schema[0]).toHaveProperty('selector.select');
    expect(entityTextSchema()).toHaveLength(1);
    expect(JSON.stringify(badgeSchema(house(kitchen), { type: 'x', entity: 'sensor.a' }))).toContain(
      JSON.stringify(picker),
    );
    expect(JSON.stringify(badgeSchema(house(), { type: 'x', entity: 'sensor.a' }))).not.toContain('entity_name');
  });

  it('writes parts, and removes the key when the picker is restored', () => {
    const before = { type: '', entity: 'sensor.a' } as CardConfig;
    const parts = [{ type: 'device' }, { type: 'entity' }];
    const after = applyFormData(before, ENTITY_TEXT_FIELDS, { name: parts });
    expect(after).toEqual({ ...before, name: parts });
    expect(applyFormData(after, ENTITY_TEXT_FIELDS, { name: undefined })).toEqual(before);
    expect(applyFormData(after, ENTITY_TEXT_FIELDS, { name: '' })).toEqual(before);
  });
});
