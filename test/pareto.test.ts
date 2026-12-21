import { afterEach, describe, expect, it, vi } from 'vitest';
import { columnAt, labelMode, pareto, percentText } from '../src/chart/pareto';
import { STYLES } from '../src/styles';
import type { ChartStyleModule } from '../src/styles';
import { validatePareto } from '../src/styles/pareto';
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

const W = { unit_of_measurement: 'W' };
const hass = () =>
  makeHass({
    'sensor.tv': ['46', { ...W, friendly_name: 'TV' }],
    'sensor.network': ['31', { ...W, friendly_name: 'Network' }],
    'sensor.desktop': ['22', { ...W, friendly_name: 'Desktop' }],
    'sensor.fridge': ['15', { ...W, friendly_name: 'Fridge' }],
    'sensor.chargers': ['10', { ...W, friendly_name: 'Chargers' }],
    'sensor.printer': ['7', { ...W, friendly_name: 'Printer' }],
    'sensor.lamp': ['6', { ...W, friendly_name: 'Lamp' }],
    'sensor.router': ['5', { ...W, friendly_name: 'Router' }],
    'sensor.zero': ['0', { ...W, friendly_name: 'Zero' }],
    'sensor.minus': ['-4', { ...W, friendly_name: 'Minus' }],
    'sensor.off': ['unavailable', { friendly_name: 'Off' }],
  });

async function mount(config: Partial<CardConfig>) {
  const card = document.createElement('chartdeck-card') as Card;
  card.setConfig({
    type: 'custom:chartdeck-card',
    style: 'pareto',
    entities: ['sensor.fridge', 'sensor.tv', 'sensor.network', 'sensor.desktop'],
    ...config,
  } as CardConfig);
  card.hass = hass();
  document.body.appendChild(card);
  await card.updateComplete;
  return card;
}

const qa = (card: Card, sel: string) => [...card.shadowRoot!.querySelectorAll(sel)] as HTMLElement[];
const text = (card: Card, sel: string) => qa(card, sel).map((e) => e.textContent!.replace(/\s+/g, ' ').trim());

afterEach(() => {
  document.body.innerHTML = '';
});

describe('pareto maths', () => {
  const inputs = [15, 46, 31, 22].map((value, index) => ({ index, value }));

  it('sorts largest first with a running share, highlighting the fewest that reach the threshold', () => {
    const r = pareto(inputs, 80);
    expect(r.total).toBe(114);
    expect(r.bars.map((b) => b.index)).toEqual([1, 2, 3, 0]);
    expect(r.bars.map((b) => +b.running.toFixed(3))).toEqual([0.404, 0.675, 0.868, 1]);
    // 40 % and 67 % are still below 80 % before the third column, so three are highlighted.
    expect(r.bars.map((b) => b.highlighted)).toEqual([true, true, true, false]);
    expect(r).toMatchObject({ counted: 4, vital: 3 });
    expect(r.vitalShare).toBeCloseTo(99 / 114);
    expect(r.bars[0].share).toBeCloseTo(46 / 114);
  });

  it('stops at a column that reaches the threshold exactly, and highlights every column at 0', () => {
    const exact = pareto(
      [
        { index: 0, value: 8 },
        { index: 1, value: 2 },
      ],
      80,
    );
    expect(exact.bars.map((b) => b.highlighted)).toEqual([true, false]);
    expect(pareto(inputs, 0).bars.every((b) => b.highlighted)).toBe(true);
    // One entity over the threshold on its own is the only one.
    expect(pareto(inputs, 30).vital).toBe(1);
  });

  it('folds the smallest into Other, last, and never highlights it', () => {
    const many = [46, 31, 22, 15, 10, 7, 6, 5].map((value, index) => ({ index, value }));
    const r = pareto(many, 95, 4);
    expect(r.bars).toHaveLength(4);
    const other = r.bars[3];
    expect(other.index).toBeUndefined();
    expect(other.members).toEqual([3, 4, 5, 6, 7]);
    expect(other.value).toBe(43);
    expect(other.highlighted).toBe(false);
    expect(r.counted).toBe(8);
    expect(r.vital).toBe(3);
    // Fewer entities than columns: no Other.
    expect(pareto(many, 80, 8).bars.some((b) => b.members)).toBe(false);
    // Below two columns asks for nothing.
    expect(pareto(many, 80, 1).bars).toHaveLength(8);
  });

  it('leaves out missing and negative values, keeps zero, and ties keep their listed order', () => {
    const r = pareto(
      [
        { index: 0, value: null },
        { index: 1, value: 5 },
        { index: 2, value: -2 },
        { index: 3, value: 0 },
        { index: 4, value: 5 },
        { index: 5, value: Number.NaN },
      ],
      80,
    );
    expect(r.dropped).toEqual([0, 2, 5]);
    expect(r.bars.map((b) => b.index)).toEqual([1, 4, 3]);
    expect(r.counted).toBe(3);
  });

  it('gives a zero total zero shares and highlights nothing', () => {
    const r = pareto([{ index: 0, value: 0 }], 80);
    expect(r.total).toBe(0);
    expect(r.bars[0]).toMatchObject({ share: 0, running: 0, highlighted: false });
    expect(pareto([], 80).bars).toEqual([]);
  });

  it('tilts names in narrow columns, finds the column under a pointer, and writes percentages', () => {
    expect(labelMode(44)).toBe('level');
    expect(labelMode(43.9)).toBe('tilted');
    expect(columnAt(0, 4)).toBe(0);
    expect(columnAt(0.49, 4)).toBe(1);
    expect(columnAt(1, 4)).toBe(3);
    expect(columnAt(-0.2, 4)).toBe(0);
    expect(columnAt(0.5, 0)).toBeUndefined();
    expect(columnAt(Number.NaN, 3)).toBeUndefined();
    const fmt = (n: number, d: number) => n.toFixed(d);
    expect(percentText(0.8, fmt)).toBe('80 %');
    expect(percentText(0.0726, fmt)).toBe('7.3 %');
    expect(percentText(0.123, fmt)).toBe('12 %');
    expect(percentText(0.05, fmt)).toBe('5 %');
  });
});

describe('pareto options', () => {
  it('checks threshold, max_bars and tooltip', () => {
    expect(() => validatePareto({ threshold: 80, max_bars: 5, tooltip: false } as CardConfig)).not.toThrow();
    expect(() => validatePareto({ threshold: 0 } as CardConfig)).not.toThrow();
    expect(() => validatePareto({ threshold: 100 } as CardConfig)).toThrow('"threshold" must be a number from 0 to 99');
    expect(() => validatePareto({ threshold: -1 } as CardConfig)).toThrow('"threshold"');
    expect(() => validatePareto({ threshold: '80' } as unknown as CardConfig)).toThrow('"threshold"');
    expect(() => validatePareto({ max_bars: 1 } as CardConfig)).toThrow(
      '"max_bars" must be a whole number of at least 2',
    );
    expect(() => validatePareto({ max_bars: 2.5 } as CardConfig)).toThrow('"max_bars"');
    expect(() => validatePareto({ tooltip: 'yes' } as unknown as CardConfig)).toThrow(
      '"tooltip" must be true or false',
    );
  });

  it('is a compare chart with a thumbnail', () => {
    const style = STYLES.pareto as ChartStyleModule;
    expect(style.layout).toBe('chart');
    expect(style.group).toBe('compare');
    expect(style.thumbnail().strings.join('')).toContain('polyline');
  });
});

describe('pareto chart', () => {
  it('draws columns largest first, the threshold and running line, and the summary', async () => {
    const card = await mount({});
    const cols = qa(card, '.pareto-col');
    expect(cols.map((c) => c.dataset.index)).toEqual(['1', '2', '3', '0']);
    expect(cols.map((c) => c.classList.contains('vital'))).toEqual([true, true, true, false]);
    expect(cols.every((c) => c.classList.contains('entity') && c.getAttribute('tabindex') === '0')).toBe(true);
    expect(text(card, '.pareto-name')).toEqual(['TV', 'Network', 'Desktop', 'Fridge']);
    expect(qa(card, '.pareto-threshold')[0].style.bottom).toBe('80%');
    expect(text(card, '.pareto-cut')).toEqual(['80 %']);
    expect(card.shadowRoot!.querySelector('.pareto-line polyline')!.getAttribute('points')!.split(' ')).toHaveLength(4);
    expect(qa(card, '.pareto-dot')).toHaveLength(4);
    expect(text(card, '.pareto-summary')).toEqual(['3 of 4 make up 87 % of 114.0 W']);
    const plot = qa(card, '.pareto-plot')[0];
    expect(plot.getAttribute('role')).toBe('img');
    expect(plot.getAttribute('aria-label')).toBe(
      'Pareto chart: TV 46.0 W (40 %), Network 31.0 W (27 %), Desktop 22.0 W (19 %), Fridge 15.0 W (13 %)',
    );
    expect(qa(card, '.pareto-left-out')).toHaveLength(0);
  });

  it('folds the rest into Other, lists what was left out, and hides the line at threshold 0', async () => {
    const card = await mount({
      threshold: 0,
      max_bars: 4,
      entities: [
        'sensor.tv',
        'sensor.network',
        'sensor.desktop',
        'sensor.fridge',
        'sensor.chargers',
        'sensor.off',
        'sensor.minus',
        'sensor.missing',
      ],
    });
    expect(text(card, '.pareto-name')).toEqual(['TV', 'Network', 'Desktop', 'Other (2)']);
    const other = qa(card, '.pareto-col')[3];
    expect(other.classList.contains('other')).toBe(true);
    expect(other.dataset.index).toBeUndefined();
    expect(other.hasAttribute('tabindex')).toBe(false);
    expect(qa(card, '.pareto-threshold')).toHaveLength(0);
    expect(text(card, '.pareto-summary')).toEqual(['124.0 W in all']);
    // No reading and below zero are told apart: a negative reading has a value, it just can't be a share.
    expect(text(card, '.pareto-left-out')).toEqual([
      expect.stringMatching(/^Left out \(no value\): Off, sensor\.missing/),
      'Left out (below zero): Minus',
    ]);
  });

  it('says so when nothing has a value or everything is zero', async () => {
    const none = await mount({ entities: ['sensor.off', 'sensor.missing'] });
    expect(text(none, '.chart-message')).toEqual(['None of these has a value to compare.']);
    expect(text(none, '.pareto-summary')).toEqual([]);
    expect(text(none, '.pareto-left-out')).toHaveLength(1);
    const zero = await mount({ entities: ['sensor.zero'] });
    expect(text(zero, '.chart-message')).toEqual(['Every value is zero.']);
    expect(qa(zero, '.pareto-foot')).toHaveLength(0);
  });

  it('tilts the names when the columns are narrow', async () => {
    const card = await mount({
      entities: [
        'sensor.tv',
        'sensor.network',
        'sensor.desktop',
        'sensor.fridge',
        'sensor.chargers',
        'sensor.printer',
        'sensor.lamp',
        'sensor.router',
      ],
    });
    // jsdom has no layout: the chart reads the default 400 px width, 288 px of plot for 8 columns.
    expect(qa(card, '.pareto.tilted')).toHaveLength(1);
    const wide = await mount({});
    expect(qa(wide, '.pareto.level')).toHaveLength(1);
  });

  it('shows a tooltip for the column under the pointer, keyboard focus, and Other members', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    try {
      const card = await mount({
        max_bars: 2,
        entities: [
          'sensor.tv',
          'sensor.network',
          'sensor.desktop',
          'sensor.fridge',
          'sensor.chargers',
          'sensor.printer',
          'sensor.lamp',
          'sensor.router',
        ],
      });
      const plot = qa(card, '.pareto-plot')[0];
      plot.getBoundingClientRect = () => ({ left: 0, width: 200, top: 0, height: 100 }) as DOMRect;
      const move = (x: number, pointerType = 'mouse') => {
        const ev = new MouseEvent('pointermove', { clientX: x, bubbles: true }) as MouseEvent & { pointerType: string };
        Object.defineProperty(ev, 'pointerType', { value: pointerType });
        plot.dispatchEvent(ev);
      };
      move(20);
      await card.updateComplete;
      expect(text(card, '.tooltip-time')).toEqual(['TV']);
      expect(text(card, '.tooltip-row')).toEqual(['Value 46.0 W', 'Of the total 32 %', 'Running total 32 %']);
      expect(qa(card, '.pareto-col.hovered')).toHaveLength(1);
      move(190);
      await card.updateComplete;
      expect(text(card, '.tooltip-time')).toEqual(['Other (7)']);
      const rows = text(card, '.tooltip-row');
      expect(rows.slice(3)).toEqual([
        'Network 31.0 W',
        'Desktop 22.0 W',
        'Fridge 15.0 W',
        'Chargers 10.0 W',
        'Printer 7.0 W',
        'and 2 more',
      ]);
      // A mouse leaving hides it at once.
      const leave = (pointerType: string) => {
        const ev = new MouseEvent('pointerleave') as MouseEvent & { pointerType: string };
        Object.defineProperty(ev, 'pointerType', { value: pointerType });
        plot.dispatchEvent(ev);
      };
      leave('mouse');
      await card.updateComplete;
      expect(qa(card, '.tooltip')).toHaveLength(0);
      // A finger lifting leaves it up for a moment.
      move(20, 'touch');
      await card.updateComplete;
      leave('touch');
      await card.updateComplete;
      expect(qa(card, '.tooltip')).toHaveLength(1);
      vi.advanceTimersByTime(3100);
      await card.updateComplete;
      expect(qa(card, '.tooltip')).toHaveLength(0);
      // Keyboard focus on a column shows it.
      qa(card, '.pareto-col')[0].dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
      await card.updateComplete;
      expect(text(card, '.tooltip-time')).toEqual(['TV']);
      qa(card, '.pareto-col')[0].dispatchEvent(new FocusEvent('focusout', { bubbles: true }));
      await card.updateComplete;
      expect(qa(card, '.tooltip')).toHaveLength(0);
      card.remove();
    } finally {
      vi.useRealTimers();
    }
  });

  it('has no tooltip with tooltip: false', async () => {
    const card = await mount({ tooltip: false });
    expect(qa(card, '.pareto-plot.hoverable')).toHaveLength(0);
  });
});

describe('pareto editor', () => {
  it('edits threshold, max_bars and tooltip, dropping defaults', async () => {
    const editor = document.createElement('chartdeck-card-editor') as HTMLElement & {
      setConfig(c: CardConfig): void;
      hass?: HomeAssistant;
      updateComplete: Promise<boolean>;
    };
    editor.hass = hass();
    editor.setConfig({ type: 'custom:chartdeck-card', style: 'pareto', entities: ['sensor.tv'] } as CardConfig);
    const events: CardConfig[] = [];
    editor.addEventListener('config-changed', (ev) => events.push((ev as CustomEvent).detail.config));
    document.body.appendChild(editor);
    await editor.updateComplete;
    const form = editor.shadowRoot!.querySelector('ha-form[data-section="chart"]') as HTMLElement & {
      schema: { name?: string; schema?: { name: string }[] }[];
      data: Record<string, unknown>;
      computeLabel(s: { name: string }): string;
      computeHelper(s: { name: string }): string | undefined;
    };
    expect(form).not.toBeNull();
    const names = form.schema.flatMap((s) => (s.schema ? s.schema.map((c) => c.name) : [s.name]));
    expect(names).toEqual(['pareto_threshold', 'pareto_max_bars', 'tooltip']);
    expect(form.data).toMatchObject({ pareto_threshold: 80, tooltip: true });
    expect(form.computeLabel({ name: 'pareto_threshold' })).toBe('Highlight the largest that make up (%)');
    expect(form.computeHelper({ name: 'pareto_max_bars' })).toContain('Other');
    form.dispatchEvent(
      new CustomEvent('value-changed', {
        detail: { value: { pareto_threshold: 70, pareto_max_bars: 5, tooltip: true } },
      }),
    );
    expect(events.at(-1)).toMatchObject({ threshold: 70, max_bars: 5 });
    expect(events.at(-1)).not.toHaveProperty('tooltip');
    form.dispatchEvent(
      new CustomEvent('value-changed', { detail: { value: { pareto_threshold: 80, tooltip: false } } }),
    );
    expect(events.at(-1)).not.toHaveProperty('threshold');
    expect(events.at(-1)).toMatchObject({ tooltip: false });
  });
});
