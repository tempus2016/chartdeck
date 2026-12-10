import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { bumpPath, bumpTable, labelStep, periodAt, rankPeriod } from '../src/chart/bump';
import { STYLES } from '../src/styles';
import type { ChartStyleModule } from '../src/styles';
import { periodTick, validateBump } from '../src/styles/bump';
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
]) {
  if (!customElements.get(tag)) customElements.define(tag, class extends Stub {});
}
await import('../src/chartdeck-card');
await import('../src/editor/chartdeck-card-editor');

type Card = HTMLElement & { setConfig(c: CardConfig): void; hass?: HomeAssistant; updateComplete: Promise<boolean> };

// 12:30 UTC (the suite runs in UTC): the last 3 hours by hour are 09:00, 10:00, 11:00 and 12:00–12:30.
const NOW = Date.UTC(2026, 11, 10, 12, 30);
const hour = (h: number) => Date.UTC(2026, 11, 10, h) / 1000;

const history: Record<string, { s: string; lu: number }[]> = {
  'sensor.a': [
    { s: '10', lu: hour(9) },
    { s: '30', lu: hour(10) },
  ],
  'sensor.b': [{ s: '20', lu: hour(9) }],
  'sensor.c': [
    { s: '15', lu: hour(9) },
    { s: '40', lu: hour(11) },
  ],
  // Ties with B at 09:00, then has nothing to say.
  'sensor.d': [
    { s: '20', lu: hour(9) },
    { s: 'unavailable', lu: hour(10) },
  ],
};

function hassWith(data = history, fail = false) {
  const hass = makeHass({
    'sensor.a': ['30', { friendly_name: 'Alpha', unit_of_measurement: 'kWh' }],
    'sensor.b': ['20', { friendly_name: 'Beta', unit_of_measurement: 'kWh' }],
    'sensor.c': ['40', { friendly_name: 'Gamma', unit_of_measurement: 'kWh' }],
    'sensor.d': ['unavailable', { friendly_name: 'Delta' }],
  });
  hass.callWS = vi.fn(async () => {
    if (fail) throw new Error('boom');
    return data;
  }) as HomeAssistant['callWS'];
  return hass;
}

async function mount(config: Partial<CardConfig>, hass = hassWith()) {
  const card = document.createElement('chartdeck-card') as Card;
  card.setConfig({
    type: 'custom:chartdeck-card',
    style: 'bump',
    group_by: 'hour',
    period: { last: 3, unit: 'hour' },
    entities: ['sensor.a', 'sensor.b', 'sensor.c'],
    ...config,
  } as CardConfig);
  card.hass = hass;
  document.body.appendChild(card);
  await card.updateComplete;
  await vi.advanceTimersByTimeAsync(0);
  await card.updateComplete;
  return card;
}

const qa = (card: Card, sel: string) => [...card.shadowRoot!.querySelectorAll(sel)] as HTMLElement[];
const text = (card: Card, sel: string) => qa(card, sel).map((e) => e.textContent!.replace(/\s+/g, ' ').trim());

beforeAll(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  vi.setSystemTime(NOW);
});
afterAll(() => {
  vi.useRealTimers();
});
afterEach(() => {
  document.body.innerHTML = '';
});

describe('bump maths', () => {
  it('ranks a period with shared ranks for ties and a row each', () => {
    expect(rankPeriod([5, 9, 5, null, 1])).toEqual({ rank: [2, 1, 2, null, 4], slot: [2, 1, 3, null, 4] });
    expect(rankPeriod([5, 9, 5, null, 1], 'lowest')).toEqual({ rank: [2, 4, 2, null, 1], slot: [2, 4, 3, null, 1] });
    expect(rankPeriod([null, Number.NaN])).toEqual({ rank: [null, null], slot: [null, null] });
    expect(rankPeriod([])).toEqual({ rank: [], slot: [] });
  });

  it('ranks every period, trimming empty ones at the ends but not in the middle', () => {
    const t = bumpTable([
      [null, 3, null, 1, null],
      [null, 2, null, 4, null],
      [null, null, null, 5, null],
    ]);
    expect(t.periods).toEqual([1, 2, 3]);
    expect(t.ranks).toEqual([
      [1, null, 3],
      [2, null, 2],
      [null, null, 1],
    ]);
    expect(t.values[2]).toEqual([null, null, 5]);
    expect(t.rows).toBe(3);
    expect(bumpTable([[null], [null]])).toMatchObject({ periods: [], rows: 0 });
    expect(bumpTable([])).toMatchObject({ periods: [], rows: 0 });
  });

  it('joins ranks with level S-curves, breaking at gaps and leaving lone points to their dot', () => {
    expect(
      bumpPath([
        { x: 0, y: 10 },
        { x: 100, y: 30 },
      ]),
    ).toBe('M0 10 C50 10 50 30 100 30');
    expect(bumpPath([{ x: 0, y: 10 }, null, { x: 200, y: 30 }, { x: 300, y: 10 }])).toBe(
      'M200 30 C250 30 250 10 300 10',
    );
    expect(bumpPath([{ x: 1, y: 1 }, null])).toBe('');
  });

  it('thins period labels to fit and finds the period under a pointer', () => {
    expect(labelStep(8, 400, 40)).toBe(1);
    expect(labelStep(25, 240, 60)).toBe(6);
    expect(labelStep(1, 100, 40)).toBe(1);
    expect(labelStep(5, 0, 40)).toBe(1);
    expect(periodAt(0, 4)).toBe(0);
    expect(periodAt(0.6, 4)).toBe(2);
    expect(periodAt(1, 4)).toBe(3);
    expect(periodAt(0.5, 0)).toBeUndefined();
  });

  it('names periods short: hours, weekdays, dates and months', () => {
    const t = Date.UTC(2026, 11, 3, 14);
    expect(periodTick(t, 'hour', 12, undefined)).toMatch(/2:00\sPM|14:00/);
    expect(periodTick(t, 'day', 8, undefined)).toBe('Thu');
    expect(periodTick(t, 'day', 30, undefined)).toBe('Dec 3');
    expect(periodTick(t, 'week', 5, undefined)).toBe('Dec 3');
    expect(periodTick(t, 'month', 12, undefined)).toBe('Dec');
  });
});

describe('bump options', () => {
  it('checks its grouping, rank and switches', () => {
    expect(() => validateBump({ group_by: 'auto', aggregate: 'auto', rank: 'lowest' } as CardConfig)).not.toThrow();
    expect(() => validateBump({ group_by: 'none' } as CardConfig)).toThrow(
      '"group_by" must be one of: auto, hour, day, week, month',
    );
    expect(() => validateBump({ aggregate: 'median' } as CardConfig)).toThrow('"aggregate" must be one of');
    expect(() => validateBump({ rank: 'best' } as CardConfig)).toThrow('"rank" must be one of: highest, lowest');
    expect(() => validateBump({ tooltip: 1 } as unknown as CardConfig)).toThrow('"tooltip" must be true or false');
    expect(() => validateBump({ compact: 'no' } as unknown as CardConfig)).toThrow('"compact"');
    expect(() => validateBump({ line_width: 40 } as CardConfig)).toThrow('"line_width"');
    expect(() => validateBump({ period: { last: -1 } } as unknown as CardConfig)).toThrow();
  });

  it('is a compare chart with a thumbnail', () => {
    const style = STYLES.bump as ChartStyleModule;
    expect(style.group).toBe('compare');
    expect(style.thumbnail().strings.join('')).toContain('path');
    const fields = style.entityFields!(undefined, {} as CardConfig);
    expect(fields.fields.map((f) => f.name)).toEqual(['series_color', 'line_width', 'on_top']);
  });
});

describe('bump chart', () => {
  it('ranks the entities each hour, with names at both ends and a caption', async () => {
    const card = await mount({});
    expect(text(card, '.bump-tick').length).toBeGreaterThan(0);
    // 09:00 B C A, 10:00 A B C, 11:00 and 12:00 C A B.
    expect(text(card, '.bump-name.left')).toEqual(['Alpha', 'Beta', 'Gamma']);
    expect(qa(card, '.bump-name.left').map((e) => e.style.top)).toEqual(['85px', '17px', '51px']);
    expect(text(card, '.bump-name.right')).toEqual(['2. Alpha', '3. Beta', '1. Gamma']);
    const right = qa(card, '.bump-name.right');
    expect(right.map((e) => e.dataset.index)).toEqual(['0', '1', '2']);
    expect(right.every((e) => e.classList.contains('entity') && e.getAttribute('tabindex') === '0')).toBe(true);
    expect(right[0].getAttribute('aria-label')).toMatch(/^Alpha, ranked 2 for /);
    const lines = qa(card, '.bump-line.entity');
    expect(lines.map((l) => l.dataset.index)).toEqual(['0', '1', '2']);
    expect(lines[0].querySelector('.stroke')!.getAttribute('d')).toMatch(/^M125 85 C250 85 250 17 375 17/);
    expect(qa(card, '.bump-line .dot').length).toBe(6);
    expect(text(card, '.bump-caption')).toEqual(['Ranked by the average each hour, highest first']);
    const plot = qa(card, '.bump-plot')[0];
    expect(plot.getAttribute('role')).toBe('img');
    expect(plot.getAttribute('aria-label')).toBe('Bump (rank) chart of 2. Alpha, 3. Beta, 1. Gamma');
    expect(plot.style.height).toBe('102px');
  });

  it('ranks lowest first, ties share a rank, and an entity without readings is left out', async () => {
    const card = await mount({
      rank: 'lowest',
      compact: true,
      entities: ['sensor.a', 'sensor.b', 'sensor.c', 'sensor.d', 'sensor.missing'],
    });
    // 09:00 lowest first: A 10, C 15, B 20 and D 20 tie for third.
    expect(text(card, '.bump-name.left')).toEqual(['Alpha', 'Beta', 'Gamma', 'Delta']);
    expect(qa(card, '.bump-name.left').map((e) => e.style.top)).toEqual(['12px', '60px', '36px', '84px']);
    // Delta has no value at the end: no name on the right.
    expect(text(card, '.bump-name.right')).toEqual(['2. Alpha', '1. Beta', '3. Gamma']);
    expect(qa(card, '.bump-caption')).toHaveLength(0);
    expect(qa(card, '.bump.compact')).toHaveLength(1);
    // Delta's lone first period shows as a dot even though its line has nothing to join.
    const delta = qa(card, '.bump-line.entity').find((l) => l.dataset.index === '3')!;
    expect(delta.querySelector('.stroke')).toBeNull();
    expect(delta.querySelector('.dot')).not.toBeNull();
  });

  it('shows the period ranking under the pointer and brings the line forward', async () => {
    const card = await mount({ dots: false });
    expect(qa(card, '.bump-line .dot')).toHaveLength(0);
    const plot = qa(card, '.bump-plot')[0];
    plot.getBoundingClientRect = () => ({ left: 0, width: 400, top: 0, height: 102 }) as DOMRect;
    const fire = (type: string, x: number, target: Element = plot, pointerType = 'mouse') => {
      const ev = new MouseEvent(type, { clientX: x, bubbles: true }) as MouseEvent & { pointerType: string };
      Object.defineProperty(ev, 'pointerType', { value: pointerType });
      target.dispatchEvent(ev);
    };
    fire('pointermove', 150, qa(card, '.bump-line.entity')[0].querySelector('.hit')!);
    await card.updateComplete;
    expect(text(card, '.tooltip-row')).toEqual(['1. Alpha 30.0 kWh', '2. Beta 20.0 kWh', '3. Gamma 15.0 kWh']);
    expect(qa(card, '.bump-focus-row')).toHaveLength(1);
    expect(qa(card, '.bump-line.dim')).toHaveLength(2);
    expect(qa(card, '.bump-copy')).toHaveLength(1);
    expect(qa(card, '.bump-name.dim')).toHaveLength(4);
    fire('pointerleave', 0);
    await card.updateComplete;
    expect(qa(card, '.tooltip')).toHaveLength(0);
    // A finger lifting leaves it up for a moment.
    fire('pointermove', 390, plot, 'touch');
    await card.updateComplete;
    fire('pointerleave', 0, plot, 'touch');
    await card.updateComplete;
    expect(text(card, '.tooltip-row')[0]).toBe('1. Gamma 40.0 kWh');
    await vi.advanceTimersByTimeAsync(3100);
    await card.updateComplete;
    expect(qa(card, '.tooltip')).toHaveLength(0);
    // Focusing a name shows the last period with that line forward.
    const name = qa(card, '.bump-name.right')[1];
    name.dispatchEvent(new FocusEvent('focus'));
    await card.updateComplete;
    expect(qa(card, '.bump-focus-row').map((r) => r.textContent!.replace(/\s+/g, ' ').trim())).toEqual([
      '3. Beta 20.0 kWh',
    ]);
    name.dispatchEvent(new FocusEvent('blur'));
    await card.updateComplete;
    expect(qa(card, '.tooltip')).toHaveLength(0);
    name.dispatchEvent(new MouseEvent('pointerenter'));
    await card.updateComplete;
    expect(qa(card, '.tooltip')).toHaveLength(1);
    name.dispatchEvent(new MouseEvent('pointerleave'));
    await card.updateComplete;
    expect(qa(card, '.tooltip')).toHaveLength(0);
  });

  it('has no tooltip with tooltip: false, and draws an entity marked on top last', async () => {
    const card = await mount({
      tooltip: false,
      entities: [{ entity: 'sensor.a', on_top: true, color: 'purple', line_width: 6 }, 'sensor.b'],
    });
    expect(qa(card, '.bump-plot.hoverable')).toHaveLength(0);
    const lines = qa(card, '.bump-line.entity');
    expect(lines.map((l) => l.dataset.index)).toEqual(['1', '0']);
    expect(lines[1].querySelector('.stroke')!.getAttribute('style')).toContain('stroke-width:6px');
    expect(lines[1].querySelector('.stroke')!.getAttribute('style')).toContain('--purple-color');
  });

  it('defaults to the last 7 days by day, ranked by change when every entity is a meter', async () => {
    const hass = hassWith();
    for (const id of ['sensor.a', 'sensor.b']) hass.states[id].attributes.state_class = 'total_increasing';
    const card = await mount({ group_by: undefined, period: undefined, entities: ['sensor.a', 'sensor.b'] }, hass);
    expect(text(card, '.bump-caption')).toEqual(['Ranked by how much it went up each day, highest first']);
    const call = (hass.callWS as unknown as { mock: { calls: { start_time: string }[][] } }).mock.calls[0][0];
    expect(Date.parse(call.start_time)).toBe(Date.UTC(2026, 11, 3));
  });

  it('says so while loading, on an error, and with nothing to rank', async () => {
    const failed = await mount({}, hassWith(history, true));
    expect(text(failed, '.chart-message')[0]).toContain('boom');
    const empty = await mount({}, hassWith({}));
    expect(text(empty, '.chart-message')).toEqual(['No readings in this period.']);
  });
});

describe('bump editor', () => {
  it('edits the span, grouping, rank and look, keeping the period whole', async () => {
    const editor = document.createElement('chartdeck-card-editor') as HTMLElement & {
      setConfig(c: CardConfig): void;
      hass?: HomeAssistant;
      updateComplete: Promise<boolean>;
    };
    editor.hass = hassWith();
    editor.setConfig({ type: 'custom:chartdeck-card', style: 'bump', entities: ['sensor.a'] } as CardConfig);
    const events: CardConfig[] = [];
    editor.addEventListener('config-changed', (ev) => events.push((ev as CustomEvent).detail.config));
    document.body.appendChild(editor);
    await editor.updateComplete;
    const form = editor.shadowRoot!.querySelector('ha-form[data-section="chart"]') as HTMLElement & {
      schema: { name?: string; schema?: { name?: string; schema?: { name: string }[] }[] }[];
      data: Record<string, unknown>;
      computeLabel(s: { name: string }): string;
    };
    const names = (items: { name?: string; schema?: unknown[] }[]): string[] =>
      items.flatMap((s) =>
        s.schema ? names(s.schema as { name?: string; schema?: unknown[] }[]) : s.name ? [s.name] : [],
      );
    const all = names(form.schema);
    for (const n of ['period_last', 'group_by', 'aggregate', 'bump_rank', 'line_width', 'dots', 'tooltip', 'compact']) {
      expect(all).toContain(n);
    }
    expect(all).not.toContain('energy_flows');
    expect(form.data).toMatchObject({ period_last: 7, period_unit: 'day', group_by: 'auto', bump_rank: 'highest' });
    expect(form.computeLabel({ name: 'dots' })).toBe('Dot at each period');
    form.dispatchEvent(
      new CustomEvent('value-changed', {
        detail: { value: { ...form.data, period_last: 14, bump_rank: 'lowest', dots: false } },
      }),
    );
    expect(events.at(-1)).toMatchObject({ period: { last: 14, unit: 'day' }, rank: 'lowest', dots: false });
    expect(events.at(-1)).not.toHaveProperty('group_by');
  });
});
