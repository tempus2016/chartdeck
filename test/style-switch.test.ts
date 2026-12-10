import { describe, expect, it } from 'vitest';
import { checkConfig, dropUnfitOptions, optionInError } from '../src/editor/style-switch';
import type { CardConfig } from '../src/types';

const card = (c: Record<string, unknown>) => ({ entities: ['sensor.a'], ...c }) as CardConfig;

describe('dropping options a new style rejects', () => {
  it('reads the option an error names, top level only', () => {
    expect(optionInError('"labels" must be true or false')).toBe('labels');
    expect(optionInError('"period.unit" must be one of: hour, day')).toBe('period');
    expect(optionInError('"quadrants[0]" is not a number')).toBe('quadrants');
    expect(optionInError('Unknown sort "x". Use one of: none')).toBeUndefined();
    expect(optionInError('Invalid configuration')).toBeUndefined();
  });

  it('drops what the line chart reads differently, and keeps the rest', () => {
    const { config, dropped } = dropUnfitOptions(
      card({ style: 'line', labels: 'difference', sort_by: 'difference', title: 'Rooms', line_width: 3 }),
    );
    expect(dropped).toEqual(['labels']);
    expect(config).toEqual(card({ style: 'line', sort_by: 'difference', title: 'Rooms', line_width: 3 }));
    expect(() => checkConfig(config)).not.toThrow();
  });

  it('drops several, one by one', () => {
    const { config, dropped } = dropUnfitOptions(card({ style: 'line', labels: 'difference', curve: 'zigzag' }));
    expect(dropped.sort()).toEqual(['curve', 'labels']);
    expect(() => checkConfig(config)).not.toThrow();
  });

  it('drops a true/false the circle packing chart reads as a choice', () => {
    expect(dropUnfitOptions(card({ style: 'circle_packing', labels: true })).dropped).toEqual(['labels']);
  });

  it('changes nothing on a config that loads', () => {
    const c = card({ style: 'diverging_bars', labels: 'value', mode: 'diverging' });
    const out = dropUnfitOptions(c);
    expect(out.dropped).toEqual([]);
    expect(out.config).toBe(c);
  });

  it('leaves an error it cannot fix for the card to show', () => {
    expect(dropUnfitOptions({ style: 'line', entities: 'nope' } as unknown as CardConfig).dropped).toEqual([]);
    expect(dropUnfitOptions(card({ style: 'line', sort: 'sideways' })).dropped).toEqual([]);
    // An option named by the error but not set (a default the style can't use) isn't there to drop.
    const missing = () => {
      throw new Error('"layers" must be 2 to 4');
    };
    expect(dropUnfitOptions(card({ style: 'line' }), missing).dropped).toEqual([]);
    // The same option failing again after it was dropped stops the loop.
    let calls = 0;
    const stubborn = () => {
      calls++;
      throw new Error('"title" is wrong');
    };
    expect(dropUnfitOptions(card({ style: 'line', title: 'x' }), stubborn).dropped).toEqual(['title']);
    expect(calls).toBe(2);
  });

  it('never drops the style or entities, and gives up after ten', () => {
    const always = (key: string) => () => {
      throw new Error(`"${key}" is wrong`);
    };
    expect(dropUnfitOptions(card({ style: 'line' }), always('style')).dropped).toEqual([]);
    expect(dropUnfitOptions(card({ style: 'line' }), always('entities')).dropped).toEqual([]);
    const many = Object.fromEntries(Array.from({ length: 12 }, (_, i) => [`k${i}`, i]));
    let n = 0;
    const each = () => {
      throw new Error(`"k${n++}" is wrong`);
    };
    expect(dropUnfitOptions(card({ style: 'line', ...many }), each).dropped).toHaveLength(10);
  });
});
