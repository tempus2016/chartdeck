import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { normalizeConfig } from '../src/config';
import {
  MAX_ETA_MS,
  clearEta,
  entityEta,
  etaOf,
  etaRefreshMs,
  etaView,
  etaWhen,
  formatEtaDate,
  formatEtaDuration,
  formatEtaTime,
  formatEtaWindow,
  paceOf,
  parseEtaOptions,
  windowPoints,
} from '../src/eta';
import { resolveEntities, watchedEntityIds } from '../src/resolve';
import { etaMap, setEtaOption } from '../src/editor/eta-editor';
import type { CardConfig, HomeAssistant } from '../src/types';
import { makeHass } from './helpers/hass';
import { H, mountCard, mountEditor, q, qa, stubEditorElements } from './helpers/chart';

stubEditorElements();
await import('../src/chartdeck-card');

const NOW = Date.UTC(2026, 10, 8, 12);
const MIN = 60_000;
const NBSP = ' ';
/** Text with no-break spaces read as spaces, for comparing. */
const plain = (s: string | null | undefined) => (s ?? '').replace(/ /g, ' ').replace(/\s+/g, ' ').trim();

/** A recorder whose history rows for each entity are `[minutes ago, state]`. */
function recorder(
  states: Parameters<typeof makeHass>[0],
  history: Record<string, [number, string][]>,
  fail = false,
): HomeAssistant {
  const hass = makeHass(states);
  hass.callWS = vi.fn(async () => {
    if (fail) throw new Error('boom');
    const out: Record<string, { s: string; lu: number }[]> = {};
    for (const [id, rows] of Object.entries(history)) {
      out[id] = rows.map(([m, s]) => ({ s, lu: (NOW - m * MIN) / 1000 }));
    }
    return out;
  }) as HomeAssistant['callWS'];
  return hass;
}

/** A battery that climbs 1 % every 6 minutes (10 % an hour) for the last hour, now at 60 %. */
const rising: [number, string][] = Array.from({ length: 11 }, (_, i) => [60 - i * 6, String(50 + i)]);
/** One that falls 1 % every 6 minutes, now at 20 %. */
const falling: [number, string][] = Array.from({ length: 11 }, (_, i) => [60 - i * 6, String(30 - i)]);

beforeEach(() => {
  clearEta();
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(NOW);
});

afterEach(() => {
  vi.useRealTimers();
  document.body.innerHTML = '';
});

describe('eta options', () => {
  it('is off unless set, and true takes the defaults', () => {
    expect(parseEtaOptions(undefined)).toBeUndefined();
    expect(parseEtaOptions(false)).toBeUndefined();
    expect(parseEtaOptions(null)).toBeUndefined();
    expect(parseEtaOptions(true)).toEqual({ rate: '1h', windowMs: H, format: 'duration' });
    expect(parseEtaOptions({ rate: '', target: '' })).toEqual({ rate: '1h', windowMs: H, format: 'duration' });
  });

  it('reads the window, format and target', () => {
    expect(parseEtaOptions({ rate: '30 min', format: 'time', target: 80 })).toEqual({
      rate: '30 min',
      windowMs: 30 * MIN,
      format: 'time',
      target: 80,
    });
    expect(parseEtaOptions({ target: '90' })!.target).toBe(90);
    expect(parseEtaOptions({ target: ' input_number.charge_limit ' })!.target).toBe('input_number.charge_limit');
  });

  it('says plainly what is wrong', () => {
    expect(() => parseEtaOptions('yes')).toThrow('"eta" must be true, false, or options');
    expect(() => parseEtaOptions([1])).toThrow('"eta" must be');
    expect(() => parseEtaOptions({ rate: 'soon' })).toThrow('"eta.rate" must be a time up to 7 days');
    expect(() => parseEtaOptions({ rate: '8d' })).toThrow('"eta.rate"');
    expect(() => parseEtaOptions({ format: 'clock' })).toThrow('"eta.format" must be one of: duration, time');
    expect(() => parseEtaOptions({ target: {} })).toThrow('"eta.target" must be a number or an entity id');
    expect(() => parseEtaOptions({ target: Infinity })).toThrow('"eta.target"');
  });

  it('is the card option of the value styles only', () => {
    const value = normalizeConfig({ type: 'x', style: 'tank', eta: true, entities: ['sensor.a'] } as CardConfig);
    expect(value.entities[0].eta).toMatchObject({ windowMs: H });
    const chart = normalizeConfig({ type: 'x', style: 'line', eta: true, entities: ['sensor.a'] } as CardConfig);
    expect(chart.entities[0].eta).toBeUndefined();
    // An entity's own `eta` is not read: the card's applies to every entity.
    const own = normalizeConfig({
      type: 'x',
      style: 'bar',
      entities: [{ entity: 'sensor.a', eta: true }],
    } as CardConfig);
    expect(own.entities[0].eta).toBeUndefined();
    expect(() =>
      normalizeConfig({ type: 'x', style: 'bar', eta: { rate: 'x' }, entities: ['sensor.a'] } as CardConfig),
    ).toThrow('"eta.rate"');
  });

  it('reads and watches a target entity', () => {
    const config = normalizeConfig({
      type: 'x',
      style: 'bar',
      eta: { target: 'input_number.limit' },
      entities: ['sensor.a'],
    } as CardConfig);
    expect(watchedEntityIds(config).has('input_number.limit')).toBe(true);
    const hass = makeHass({ 'sensor.a': '50', 'input_number.limit': '80' });
    expect(resolveEntities(config, hass)[0].etaTarget).toBe(80);
    expect(resolveEntities(config, makeHass({ 'sensor.a': '50' }))[0].etaTarget).toBeNull();
  });
});

describe('eta maths', () => {
  it('takes the held reading from the window start, those after, and the value now', () => {
    const points = [
      { t: 0, v: 5 },
      { t: 10, v: 7 },
      { t: 20, v: null },
      { t: 30, v: 9 },
      { t: 60, v: 11 },
    ];
    expect(windowPoints(points, 15, 50, 10)).toEqual([
      { t: 15, v: 7 },
      { t: 30, v: 9 },
      { t: 50, v: 10 },
    ]);
    expect(windowPoints([], 0, 10, null)).toEqual([]);
    // A gap held at the start counts for nothing.
    expect(windowPoints([{ t: 0, v: null }], 5, 10, 3)).toEqual([{ t: 10, v: 3 }]);
  });

  it('fits a straight line through the readings', () => {
    expect(
      paceOf([
        { t: 0, v: 1 },
        { t: 10, v: 3 },
        { t: 20, v: 5 },
      ]),
    ).toBeCloseTo(0.2);
    // Noise around a slope of -1 still gives about -1.
    expect(
      paceOf([
        { t: 0, v: 10.5 },
        { t: 1, v: 8.5 },
        { t: 2, v: 8.5 },
        { t: 3, v: 6.5 },
      ]),
    ).toBeCloseTo(-1.2);
    expect(paceOf([{ t: 0, v: 1 }])).toBeNull();
    expect(
      paceOf([
        { t: 5, v: 1 },
        { t: 5, v: 2 },
      ]),
    ).toBeNull();
  });

  const v = { value: 60, min: 0, max: 100, decimals: 0 };
  const perHour = (n: number) => n / H;

  it('heads for full when rising and empty when falling', () => {
    expect(etaOf(v, perHour(10), H, NOW)).toEqual({
      kind: 'full',
      up: true,
      level: 100,
      ms: 4 * H,
      at: NOW + 4 * H,
      perHour: 10,
    });
    expect(etaOf(v, perHour(-20), H, NOW)).toMatchObject({ kind: 'empty', up: false, level: 0, ms: 3 * H });
  });

  it('heads for a target only when moving towards it', () => {
    expect(etaOf(v, perHour(10), H, NOW, 80)).toMatchObject({ kind: 'reach', level: 80, ms: 2 * H });
    expect(etaOf(v, perHour(-10), H, NOW, 80)).toBeNull();
    expect(etaOf(v, perHour(-10), H, NOW, 40)).toMatchObject({ kind: 'reach', ms: 2 * H });
    // A target at or past a limit reads as full or empty.
    expect(etaOf(v, perHour(10), H, NOW, 120)).toMatchObject({ kind: 'full', level: 120 });
    expect(etaOf(v, perHour(-10), H, NOW, 0)).toMatchObject({ kind: 'empty' });
  });

  it('is hidden when steady, already there, or too far off', () => {
    expect(etaOf(v, null, H, NOW)).toBeNull();
    expect(etaOf(v, 0, H, NOW)).toBeNull();
    expect(etaOf(v, NaN, H, NOW)).toBeNull();
    // Under half a shown step (0.5 at 0 decimals) over the window: steady.
    expect(etaOf(v, perHour(0.4), H, NOW)).toBeNull();
    // At 2 decimals the same pace is plenty.
    expect(etaOf({ ...v, decimals: 2 }, perHour(0.4), H, NOW)).not.toBeNull();
    expect(etaOf({ ...v, value: 100 }, perHour(10), H, NOW)).toBeNull();
    expect(etaOf({ ...v, value: 0 }, perHour(-10), H, NOW)).toBeNull();
    expect(etaOf({ ...v, decimals: 3 }, 40 / (MAX_ETA_MS + H), H, NOW)).toBeNull();
  });

  it('refreshes after a quarter of the window, between 1 and 30 minutes', () => {
    expect(etaRefreshMs(H)).toBe(15 * MIN);
    expect(etaRefreshMs(MIN)).toBe(MIN);
    expect(etaRefreshMs(7 * 24 * H)).toBe(30 * MIN);
  });
});

describe('eta words', () => {
  const hass = makeHass(
    {},
    { locale: { language: 'en-GB', time_format: '24', time_zone: 'server' }, config: { time_zone: 'UTC' } },
  );

  it('writes durations short, never zero, and keeps each number with its unit', () => {
    expect(formatEtaDuration(10_000, hass)).toBe(`1${NBSP}min`);
    expect(formatEtaDuration(50 * MIN, hass)).toBe(`50${NBSP}mins`);
    expect(formatEtaDuration(110 * MIN, hass)).toBe(`1${NBSP}hr${NBSP}50${NBSP}mins`);
    expect(formatEtaDuration(2 * H, hass)).toBe(`2${NBSP}hrs`);
    expect(formatEtaDuration(20.4 * H, hass)).toBe(`20${NBSP}hrs`);
    expect(plain(formatEtaDuration(80 * H, hass))).toBe('3 days');
    expect(plain(formatEtaDuration(110 * MIN, makeHass({}, { locale: { language: 'de' } })))).toBe('1 Std. 50 Min.');
    // A language Intl doesn't know falls back to English.
    expect(plain(formatEtaDuration(5 * MIN, makeHass({}, { locale: { language: 'xx-invalid-' } })))).toBe('5 min');
  });

  it('names windows by their own unit', () => {
    expect(plain(formatEtaWindow(30 * MIN, hass))).toBe('30 mins');
    expect(plain(formatEtaWindow(H, hass))).toBe('1 hr');
    expect(plain(formatEtaWindow(24 * H, hass))).toBe('1 day');
    expect(plain(formatEtaWindow(90 * 1000, hass))).toBe('2 mins');
  });

  it('writes clock times with the weekday when not today, and dates with the year when not this year', () => {
    expect(formatEtaTime(NOW + 2 * H, NOW, hass)).toBe('14:00');
    expect(formatEtaTime(NOW + 14 * H, NOW, hass)).toBe('Mon 02:00');
    expect(formatEtaDate(NOW + 10 * 24 * H, NOW, hass)).toBe('18 Nov');
    expect(formatEtaDate(NOW + 90 * 24 * H, NOW, hass)).toBe('6 Feb 2027');
  });

  it('says "in" up to two days, "at" up to one, and "around" after', () => {
    const at = (ms: number) => ({ kind: 'full' as const, up: true, level: 100, ms, at: NOW + ms, perHour: 1 });
    expect(etaWhen(at(47 * H), 'duration')).toBe('in');
    expect(etaWhen(at(49 * H), 'duration')).toBe('around');
    expect(etaWhen(at(23 * H), 'time')).toBe('at');
    expect(etaWhen(at(25 * H), 'time')).toBe('around');
  });

  it('builds the line and the pace, per day when an hour rounds to nothing', () => {
    const options = parseEtaOptions({ rate: '30min' })!;
    const e = { decimals: 0, unit: '%' };
    const full = etaView(
      etaOf({ value: 62, min: 0, max: 100, decimals: 0 }, 11 / H, 30 * MIN, NOW)!,
      e,
      options,
      NOW,
      hass,
    );
    expect(plain(full.text)).toBe('Full in 3 hrs 28 mins');
    expect(plain(full.title)).toBe('Rising 11 % an hour, over the last 30 mins');
    const oil = parseEtaOptions({ rate: '3d', format: 'time' })!;
    const tank = etaView(
      etaOf({ value: 410, min: 0, max: 1000, decimals: 0 }, -6 / (24 * H), 3 * 24 * H, NOW)!,
      { decimals: 0, unit: 'L' },
      oil,
      NOW,
      hass,
    );
    expect(tank.text).toBe('Empty around 15 Jan 2027');
    expect(plain(tank.title)).toBe('Falling 6 L a day, over the last 3 days');
    const slow = etaView(
      etaOf({ value: 50, min: 0, max: 100, decimals: 1 }, -0.04 / H, 24 * H, NOW, 40)!,
      { decimals: 1, unit: '' },
      parseEtaOptions({ format: 'time' })!,
      NOW,
      hass,
    );
    expect(slow.text).toBe('Reaches 40.0 around 18 Nov');
    // A pace smaller than a shown step gets one more decimal.
    expect(slow.title).toBe(`Falling 1.0 a day, over the last 1${NBSP}hr`);
    const soon = etaView(
      etaOf({ value: 62, min: 0, max: 100, decimals: 0 }, 11 / H, H, NOW, 80)!,
      e,
      parseEtaOptions({ format: 'time' })!,
      NOW,
      hass,
    );
    expect(soon.text).toBe('Reaches 80 % at 13:38');
  });
});

describe('eta loading', () => {
  it('loads the window once, redraws when it lands, and reloads once stale', async () => {
    const hass = recorder({ 'sensor.phone': ['60', { unit_of_measurement: '%' }] }, { 'sensor.phone': rising });
    const config = normalizeConfig({ type: 'x', style: 'bar', eta: true, entities: ['sensor.phone'] } as CardConfig);
    const [e] = resolveEntities(config, hass);
    const redraw = vi.fn();
    expect(entityEta(e, hass, redraw, NOW)).toBeNull();
    expect(entityEta(e, hass, redraw, NOW)).toBeNull();
    await vi.waitFor(() => expect(redraw).toHaveBeenCalledTimes(1));
    expect(hass.callWS).toHaveBeenCalledTimes(1);
    expect(hass.callWS).toHaveBeenCalledWith(
      expect.objectContaining({ start_time: new Date(NOW - H).toISOString(), entity_ids: ['sensor.phone'] }),
    );
    const eta = entityEta(e, hass, redraw, NOW)!;
    expect(eta).toMatchObject({ kind: 'full', up: true });
    expect(eta.perHour).toBeCloseTo(10);
    expect(plain(eta.text)).toBe('Full in 4 hr');
    // Still fresh a minute later; reloaded after a quarter of the window, keeping the old meanwhile.
    entityEta(e, hass, redraw, NOW + MIN);
    expect(hass.callWS).toHaveBeenCalledTimes(1);
    expect(entityEta(e, hass, redraw, NOW + 16 * MIN)).not.toBeNull();
    expect(hass.callWS).toHaveBeenCalledTimes(2);
  });

  it('reads an attribute, and converts the history with the unit', async () => {
    const hass = recorder({ 'sensor.car': ['5', { level: 60 }] }, {});
    hass.callWS = vi.fn(async () => ({
      'sensor.car': rising.map(([m, s]) => ({ s: 'on', a: { level: Number(s) }, lu: (NOW - m * MIN) / 1000 })),
    })) as HomeAssistant['callWS'];
    const config = normalizeConfig({
      type: 'x',
      style: 'bar',
      eta: true,
      entities: [{ entity: 'sensor.car', attribute: 'level' }],
    } as CardConfig);
    const [e] = resolveEntities(config, hass);
    entityEta(e, hass, undefined, NOW);
    await vi.waitFor(() => expect(entityEta(e, hass, undefined, NOW)).not.toBeNull());
    expect(hass.callWS).toHaveBeenCalledWith(expect.objectContaining({ no_attributes: false }));

    const power = recorder(
      { 'sensor.w': ['6000', { unit_of_measurement: 'W' }] },
      {
        'sensor.w': rising.map(([m, s]) => [m, String(Number(s) * 100)]),
      },
    );
    const kw = normalizeConfig({
      type: 'x',
      style: 'bar',
      unit: 'kW',
      max: 10,
      eta: true,
      entities: ['sensor.w'],
    } as CardConfig);
    const [k] = resolveEntities(kw, power);
    entityEta(k, power, undefined, NOW);
    await vi.waitFor(() => expect(entityEta(k, power, undefined, NOW)).not.toBeNull());
    // 6 kW climbing 1 kW an hour reaches 10 kW in 4 hours.
    expect(entityEta(k, power, undefined, NOW)!.ms).toBeCloseTo(4 * H, -4);
  });

  it('asks for nothing when off, without a recorder, unavailable, a formula or a mapped state', () => {
    const hass = recorder({ 'sensor.a': '5', 'sensor.b': 'unavailable', 'sensor.m': 'on' }, {});
    const make = (raw: Partial<CardConfig>) =>
      resolveEntities(normalizeConfig({ type: 'x', style: 'bar', ...raw } as CardConfig), hass);
    expect(entityEta(make({ entities: ['sensor.a'] })[0], hass)).toBeNull();
    expect(entityEta(make({ eta: true, entities: ['sensor.a'] })[0], makeHass({ 'sensor.a': '5' }))).toBeNull();
    expect(entityEta(make({ eta: true, entities: ['sensor.a'] })[0], undefined)).toBeNull();
    expect(entityEta(make({ eta: true, entities: ['sensor.b'] })[0], hass)).toBeNull();
    expect(
      entityEta(
        make({ eta: true, entities: [{ entity: 'sensor.a', formula: 'a * 2', vars: { a: 'sensor.a' } }] })[0],
        hass,
      ),
    ).toBeNull();
    expect(
      entityEta(make({ eta: true, entities: [{ entity: 'sensor.m', state_map: { on: 1, off: 0 } }] })[0], hass),
    ).toBeNull();
    expect(hass.callWS).not.toHaveBeenCalled();
  });

  it('hides when the target entity has no number, and keeps what it had when a reload fails', async () => {
    const hass = recorder({ 'sensor.p': '60' }, { 'sensor.p': rising });
    const target = normalizeConfig({
      type: 'x',
      style: 'bar',
      eta: { target: 'input_number.gone' },
      entities: ['sensor.p'],
    } as CardConfig);
    const [t] = resolveEntities(target, hass);
    entityEta(t, hass, undefined, NOW);
    await vi.waitFor(() => expect(hass.callWS).toHaveBeenCalled());
    await new Promise((r) => setTimeout(r, 0));
    expect(entityEta(t, hass, undefined, NOW)).toBeNull();

    clearEta();
    const failing = recorder({ 'sensor.p': '60' }, {}, true);
    const [e] = resolveEntities(
      normalizeConfig({ type: 'x', style: 'bar', eta: true, entities: ['sensor.p'] } as CardConfig),
      failing,
    );
    const redraw = vi.fn();
    entityEta(e, failing, redraw, NOW);
    await vi.waitFor(() => expect(redraw).toHaveBeenCalled());
    // Nothing loaded: only the value now, so no pace.
    expect(entityEta(e, failing, redraw, NOW)).toBeNull();
  });
});

describe('eta on the card', () => {
  const states = {
    'sensor.up': ['60', { unit_of_measurement: '%', friendly_name: 'Up' }],
    'sensor.down': ['20', { unit_of_measurement: '%', friendly_name: 'Down' }],
    'sensor.flat': ['40', { unit_of_measurement: '%', friendly_name: 'Flat' }],
  } as Parameters<typeof makeHass>[0];
  const history = { 'sensor.up': rising, 'sensor.down': falling, 'sensor.flat': [[60, '40']] as [number, string][] };

  it.each(['bar', 'thin', 'segmented', 'tank', 'ring', 'arc', 'needle'])(
    'shows the line on the %s style, and says it in the label',
    async (style) => {
      const hass = recorder(states, history);
      const card = await mountCard(
        { style: style as CardConfig['style'], eta: true, entities: ['sensor.up', 'sensor.down', 'sensor.flat'] },
        hass,
      );
      await vi.waitFor(() => expect(qa(card, '.eta')).toHaveLength(2));
      const lines = qa(card, '.eta');
      expect(plain(lines[0].textContent)).toBe('Full in 4 hr');
      expect(lines[0].classList.contains('up')).toBe(true);
      expect(plain(lines[1].textContent)).toBe('Empty in 2 hr');
      expect(lines[1].classList.contains('down')).toBe(true);
      expect(plain(lines[0].getAttribute('title'))).toBe('Rising 10 % an hour, over the last 1 hr');
      const entities = qa(card, '.entity');
      expect(plain(entities[0].getAttribute('aria-label'))).toBe('Up, 60 %, Full in 4 hr');
      expect(entities[2].getAttribute('aria-label')).toBe('Flat, 40 %');
      expect(hass.callWS).toHaveBeenCalledTimes(3);
    },
  );

  it('shows the line on the battery grid too', async () => {
    const hass = recorder(states, history);
    const card = await mountCard(
      { style: 'battery', eta: { format: 'time' }, entities: ['sensor.up', 'sensor.down'] },
      hass,
    );
    await vi.waitFor(() => expect(qa(card, '.eta')).toHaveLength(2));
    expect(plain(qa(card, '.eta')[0].textContent)).toMatch(/^Full at /);
    const tile = q(card, '.battery')!;
    expect(tile.getAttribute('aria-label')).toMatch(/^Up, 60 %, Full at /);
    expect(tile.getAttribute('style')).toContain('--c-start');
  });

  it('redraws once a minute while a line shows, and stops when the card leaves', async () => {
    const hass = recorder(states, history);
    vi.useFakeTimers({ toFake: ['Date', 'setInterval', 'clearInterval'] });
    vi.setSystemTime(NOW);
    try {
      const card = await mountCard({ style: 'bar', eta: true, entities: ['sensor.up'] }, hass);
      await vi.waitFor(() => expect(qa(card, '.eta')).toHaveLength(1));
      expect(vi.getTimerCount()).toBe(1);
      const redraw = vi.spyOn(card, 'requestUpdate');
      vi.advanceTimersByTime(MIN);
      expect(redraw).toHaveBeenCalledTimes(1);
      card.remove();
      expect(vi.getTimerCount()).toBe(0);
      vi.advanceTimersByTime(5 * MIN);
      expect(redraw).toHaveBeenCalledTimes(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it('sets no timer when no line shows', async () => {
    const hass = recorder(states, history);
    const card = await mountCard({ style: 'bar', eta: true, entities: ['sensor.flat'] }, hass);
    await vi.waitFor(() => expect(hass.callWS).toHaveBeenCalled());
    await new Promise((r) => setTimeout(r, 0));
    await card.updateComplete;
    expect(q(card, '.eta')).toBeNull();
    expect((card as unknown as { _etaTimer?: unknown })._etaTimer).toBeUndefined();
  });

  it('draws nothing when off', async () => {
    const hass = recorder(states, history);
    const card = await mountCard({ style: 'bar', entities: ['sensor.up'] }, hass);
    expect(qa(card, '.eta')).toHaveLength(0);
    expect(hass.callWS).not.toHaveBeenCalled();
  });
});

describe('eta in the editor', () => {
  it('turns it on as true and off again, and only on the value styles', async () => {
    const hass = makeHass({ 'sensor.a': '1' });
    const { ed, events } = await mountEditor(
      { type: 'custom:chartdeck-card', style: 'tank', entities: ['sensor.a'] },
      hass,
    );
    const sw = ed.shadowRoot!.querySelector('ha-switch[data-name="eta"]') as HTMLInputElement;
    expect(sw).not.toBeNull();
    expect(ed.shadowRoot!.querySelector('ha-form[data-section="eta-options"]')).toBeNull();
    sw.checked = true;
    sw.dispatchEvent(new Event('change'));
    expect(events.at(-1)!.eta).toBe(true);
    await ed.updateComplete;
    expect(ed.shadowRoot!.querySelector('ha-form[data-section="eta-options"]')).not.toBeNull();
    (ed.shadowRoot!.querySelector('.eta-editor .toggle span') as HTMLElement).click();
    expect('eta' in events.at(-1)!).toBe(false);

    const line = await mountEditor({ type: 'custom:chartdeck-card', style: 'line', entities: ['sensor.a'] }, hass);
    expect(line.ed.shadowRoot!.querySelector('ha-switch[data-name="eta"]')).toBeNull();
  });

  it('sets the window, format and target, and drops the defaults', async () => {
    const hass = makeHass({ 'sensor.a': '1' });
    const { ed, events } = await mountEditor(
      { type: 'custom:chartdeck-card', style: 'needle', eta: { rate: '30min' }, entities: ['sensor.a'] },
      hass,
    );
    const form = ed.shadowRoot!.querySelector('ha-form[data-section="eta-options"]') as HTMLElement & {
      schema: { schema: { name: string; selector: { select: { options: { value: string; label: string }[] } } }[] }[];
      data: Record<string, unknown>;
      computeLabel(s: { name: string }): string;
    };
    expect(form.data).toEqual({ eta_rate: '30min', eta_format: 'duration' });
    const [rate, format] = form.schema[0].schema;
    expect(rate.selector.select.options.map((o) => plain(o.label))).toContain('3 days');
    expect(format.selector.select.options.map((o) => o.label)).toEqual([
      'Time left (in 1 hr 50 min)',
      'Clock time (at 14:40)',
    ]);
    expect(form.computeLabel({ name: 'eta_rate' })).toBe('Measure the pace over');
    form.dispatchEvent(
      new CustomEvent('value-changed', { detail: { value: { eta_rate: '1h', eta_format: 'time' } }, bubbles: true }),
    );
    expect(events.at(-1)!.eta).toEqual({ format: 'time' });
    // Nothing changed: nothing sent.
    const before = events.length;
    form.dispatchEvent(
      new CustomEvent('value-changed', {
        detail: { value: { eta_rate: '30min', eta_format: 'duration' } },
        bubbles: true,
      }),
    );
    expect(events.length).toBe(before);
    const limit = ed.shadowRoot!.querySelector('cd-limit-field[data-limit="eta_target"]') as HTMLElement & {
      defaultLabel: string;
    };
    expect(limit.defaultLabel).toBe('Full or empty');
    limit.dispatchEvent(new CustomEvent('value-changed', { detail: { value: 80 }, bubbles: true }));
    expect(events.at(-1)!.eta).toEqual({ rate: '30min', target: 80 });
  });

  it('turns options back into true when every one is the default', () => {
    const base = { type: 'x', eta: { format: 'time' } } as CardConfig;
    expect(setEtaOption(base, 'format', 'duration').eta).toBe(true);
    expect(setEtaOption({ type: 'x', eta: true } as CardConfig, 'rate', '3h').eta).toEqual({ rate: '3h' });
    expect(etaMap({ type: 'x' } as CardConfig)).toBeUndefined();
    expect(etaMap({ type: 'x', eta: true } as CardConfig)).toEqual({});
  });
});
