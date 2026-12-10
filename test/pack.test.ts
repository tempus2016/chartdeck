import { describe, expect, it } from 'vitest';
import { buildTree } from '../src/chart/hierarchy';
import {
  boxHitsCircle,
  enclose,
  mergeLoneGroups,
  nameSpot,
  overlaps,
  packLayout,
  packSiblings,
  packTree,
  placeTouching,
  seededRandom,
} from '../src/chart/pack';
import type { Circle } from '../src/chart/pack';
import { normalizeConfig } from '../src/config';
import { resolveEntities } from '../src/resolve';
import type { CardConfig } from '../src/types';
import { makeHass } from './helpers/hass';

const holds = (outer: Circle, inner: Circle) =>
  Math.hypot(inner.x - outer.x, inner.y - outer.y) + inner.r <= outer.r + 1e-6;

const noneOverlap = (list: Circle[]) =>
  list.every((a, i) => list.every((b, j) => i === j || Math.hypot(a.x - b.x, a.y - b.y) >= a.r + b.r - 1e-6));

describe('circle packing maths', () => {
  it('places a circle touching two others', () => {
    const a = { x: 0, y: 0, r: 2 };
    const b = { x: 5, y: 0, r: 3 };
    const c = { x: 0, y: 0, r: 1 };
    placeTouching(a, b, c);
    expect(Math.hypot(c.x - a.x, c.y - a.y)).toBeCloseTo(3);
    expect(Math.hypot(c.x - b.x, c.y - b.y)).toBeCloseTo(4);
    // The other branch: the second circle the smaller.
    const d = { x: 0, y: 0, r: 1 };
    placeTouching(b, a, d);
    expect(Math.hypot(d.x - a.x, d.y - a.y)).toBeCloseTo(3);
    expect(Math.hypot(d.x - b.x, d.y - b.y)).toBeCloseTo(4);
    // On the same spot: just beside.
    const e = { x: 0, y: 0, r: 1 };
    placeTouching(a, { x: 0, y: 0, r: 1 }, e);
    expect(e).toEqual({ x: 1, y: 0, r: 1 });
  });

  it('tells overlapping circles from touching ones', () => {
    expect(overlaps({ x: 0, y: 0, r: 1 }, { x: 1.5, y: 0, r: 1 })).toBe(true);
    expect(overlaps({ x: 0, y: 0, r: 1 }, { x: 2, y: 0, r: 1 })).toBe(false);
  });

  it('repeats the same random sequence for the same seed', () => {
    const a = seededRandom(7);
    const b = seededRandom(7);
    const first = [a(), a(), a()];
    expect([b(), b(), b()]).toEqual(first);
    expect(first.every((v) => v >= 0 && v < 1)).toBe(true);
  });

  it('finds the smallest circle round circles', () => {
    expect(enclose([])).toEqual({ x: 0, y: 0, r: 0 });
    expect(enclose([{ x: 1, y: 2, r: 3 }])).toEqual({ x: 1, y: 2, r: 3 });
    const two = enclose([
      { x: -2, y: 0, r: 1 },
      { x: 2, y: 0, r: 1 },
    ]);
    expect(two.x).toBeCloseTo(0);
    expect(two.r).toBeCloseTo(3);
    const list = [
      { x: 0, y: 0, r: 1 },
      { x: 4, y: 0, r: 1 },
      { x: 2, y: 3, r: 1 },
      { x: 2, y: 1, r: 0.5 },
    ];
    const e = enclose(list);
    expect(list.every((c) => holds(e, c))).toBe(true);
    // A circle inside another adds nothing.
    expect(
      enclose([
        { x: 0, y: 0, r: 5 },
        { x: 1, y: 1, r: 1 },
      ]).r,
    ).toBeCloseTo(5);
  });

  it('packs circles without overlaps, centred on the circle round them', () => {
    expect(packSiblings([])).toEqual({ circles: [], r: 0 });
    expect(packSiblings([4])).toEqual({ circles: [{ x: 0, y: 0, r: 4 }], r: 4 });
    const two = packSiblings([3, 1]);
    expect(two.r).toBeCloseTo(4);
    expect(two.circles[0].x).toBeCloseTo(-1);
    const radii = [9, 7, 6, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0.5, 0.5, 0.2];
    const many = packSiblings(radii);
    expect(many.circles.map((c) => c.r)).toEqual(radii);
    expect(noneOverlap(many.circles)).toBe(true);
    const outer = { x: 0, y: 0, r: many.r };
    expect(many.circles.every((c) => holds(outer, c))).toBe(true);
    // Packed tightly: the circles fill a fair share of the circle round them.
    const area = radii.reduce((s, r) => s + r * r, 0);
    expect(area / (many.r * many.r)).toBeGreaterThan(0.6);
    // The same radii pack the same way every time.
    expect(packSiblings(radii)).toEqual(many);
  });

  it('packs many equal circles', () => {
    const many = packSiblings(new Array(40).fill(1));
    expect(noneOverlap(many.circles)).toBe(true);
  });

  it('wraps a box test and finds a clear spot for a name', () => {
    expect(boxHitsCircle({ x: 0, y: 0, w: 2, h: 2 }, { x: 3, y: 1, r: 1.5 })).toBe(true);
    expect(boxHitsCircle({ x: 0, y: 0, w: 2, h: 2 }, { x: 4, y: 1, r: 1.5 })).toBe(false);
    const c = { x: 50, y: 50, r: 20 };
    expect(nameSpot(c, 30, 12, [], 200, 200)).toEqual({ x: 50, y: 25, inside: false });
    // Something above: below instead.
    expect(nameSpot(c, 30, 12, [{ x: 50, y: 20, r: 6 }], 200, 200).y).toBe(73 + 10);
    // Both taken: beside on the right, then the left.
    const mid = { x: 100, y: 50, r: 20 };
    const both = [
      { x: 100, y: 20, r: 6 },
      { x: 100, y: 80, r: 6 },
    ];
    expect(nameSpot(mid, 30, 12, both, 200, 200).x).toBe(100 + 20 + 4 + 15);
    expect(nameSpot(mid, 30, 12, [...both, { x: 140, y: 50, r: 6 }], 200, 200).x).toBe(100 - 20 - 4 - 15);
    // Nowhere outside: just inside the top.
    expect(nameSpot({ x: 20, y: 20, r: 20 }, 30, 12, [], 40, 40)).toEqual({ x: 20, y: 14, inside: true });
  });
});

describe('packing a tree', () => {
  const hass = makeHass({
    'sensor.a': ['400', { friendly_name: 'A' }],
    'sensor.b': ['100', { friendly_name: 'B' }],
    'sensor.c': ['100', { friendly_name: 'C' }],
    'sensor.d': ['0', { friendly_name: 'D' }],
  });
  const items = resolveEntities(
    normalizeConfig({ type: 'x', entities: ['sensor.a', 'sensor.b', 'sensor.c', 'sensor.d'] } as CardConfig),
    hass,
  );

  it('sizes leaves by area and wraps groups round their circles', () => {
    const root = buildTree(items, [['G1'], ['G2'], ['G2'], ['G2']], '');
    const packed = packTree(root, 0, 0);
    expect(packed.children.map((c) => c.node.name)).toEqual(['G1', 'G2']);
    expect(packed.children[0].children[0].r).toBeCloseTo(20);
    // G2 holds B and C (10 each) and leaves out D, which is zero.
    expect(packed.children[1].children).toHaveLength(2);
    expect(packed.children[1].r).toBeCloseTo(20);
    // Padding 2: B and C sit 2 apart, and 2 in from the outline.
    const padded = packTree(root, 2, 0);
    expect(padded.children[1].r).toBeCloseTo(23);
  });

  it('lays a tree out in px inside the box, largest it fits, with gaps and room on top', () => {
    const root = buildTree(items, [['G1'], ['G2'], ['G2'], ['G2']], '');
    const placed = packLayout(root, 400, 200, { pad: 3, gap: 16, head: 14 });
    expect(placed.map((p) => [p.node.name, p.depth, p.series, p.rank])).toEqual([
      ['G1', 1, 0, 0],
      ['A', 2, 0, 0],
      ['G2', 1, 1, 1],
      ['B', 2, 1, 0],
      ['C', 2, 1, 1],
    ]);
    for (const p of placed) {
      expect(p.x - p.r).toBeGreaterThanOrEqual(-0.5);
      expect(p.x + p.r).toBeLessThanOrEqual(400.5);
      expect(p.y - p.r).toBeGreaterThanOrEqual(14 - 0.5);
      expect(p.y + p.r).toBeLessThanOrEqual(200.5);
    }
    const [g1, , g2, b, c] = placed;
    expect(Math.hypot(g1.x - g2.x, g1.y - g2.y) - g1.r - g2.r).toBeGreaterThan(12);
    expect(Math.hypot(b.x - c.x, b.y - c.y) - b.r - c.r).toBeGreaterThan(2);
    // Wide box, two groups: they sit side by side, filling the height.
    expect(Math.max(g1.r, g2.r) * 2).toBeGreaterThan(170);
  });

  it('packs flat entities, and returns nothing when nothing has a value', () => {
    const flat = packLayout(buildTree(items, [[], [], [], []], ''), 300, 300, { pad: 2, gap: 2, head: 0 });
    expect(flat.map((p) => p.node.name)).toEqual(['A', 'B', 'C']);
    expect(noneOverlap(flat)).toBe(true);
    const none = buildTree(items.slice(3), [[]], '');
    expect(packLayout(none, 300, 300, { pad: 2, gap: 2, head: 0 })).toEqual([]);
  });

  it('merges a group holding only one group into one', () => {
    const root = buildTree(items, [['First', 'Office'], ['Ground', 'Kitchen'], ['Ground', 'Hall'], []], '');
    const merged = mergeLoneGroups(root);
    expect(merged.children.map((c) => c.name)).toEqual(['First / Office', 'Ground', 'D']);
    expect(merged.children[0].children.map((c) => c.name)).toEqual(['A']);
    expect(merged.children[1].children.map((c) => c.name)).toEqual(['Kitchen', 'Hall']);
  });
});
