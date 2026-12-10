/**
 * Circle packing maths: circles placed side by side with none overlapping (the front-chain method
 * of Wang, Wang, Dai and Wang, "Visualization of large hierarchical data by circle packing",
 * CHI 2006), the smallest circle round a set of circles (Welzl's method, extended from points to
 * circles), and a whole tree packed into a box. Pure functions only; no chart library.
 */
import type { TreeNode } from './hierarchy';

export interface Circle {
  x: number;
  y: number;
  r: number;
}

/**
 * Place circle `c` touching both `a` and `b`, on the side that keeps a front chain turning the
 * same way. With `a` and `b` on the same spot, `c` goes just right of `a`.
 */
export function placeTouching(a: Circle, b: Circle, c: Circle): void {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const d2 = dx * dx + dy * dy;
  if (!d2) {
    c.x = b.x + c.r;
    c.y = b.y;
    return;
  }
  const ra = (a.r + c.r) ** 2;
  const rb = (b.r + c.r) ** 2;
  if (rb > ra) {
    const along = (d2 + ra - rb) / (2 * d2);
    const across = Math.sqrt(Math.max(0, ra / d2 - along * along));
    c.x = a.x - along * dx - across * dy;
    c.y = a.y - along * dy + across * dx;
  } else {
    const along = (d2 + rb - ra) / (2 * d2);
    const across = Math.sqrt(Math.max(0, rb / d2 - along * along));
    c.x = b.x + along * dx - across * dy;
    c.y = b.y + along * dy + across * dx;
  }
}

/** Whether two circles overlap (touching doesn't count). */
export function overlaps(a: Circle, b: Circle): boolean {
  const dr = a.r + b.r - 1e-6;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return dr > 0 && dr * dr > dx * dx + dy * dy;
}

/** A fixed-seed random sequence (a linear congruential generator), so layouts repeat exactly. */
export function seededRandom(seed = 1): () => number {
  let s = seed >>> 0;
  return () => {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Whether `a` holds `b`, with a hair of tolerance. */
function holds(a: Circle, b: Circle): boolean {
  const dr = a.r - b.r + Math.max(a.r, b.r, 1) * 1e-9;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return dr > 0 && dr * dr > dx * dx + dy * dy;
}

function holdsAll(a: Circle, list: Circle[]): boolean {
  return list.every((b) => holds(a, b));
}

/** Strictly not holding: `b` pokes out of `a`. */
function missing(a: Circle, b: Circle): boolean {
  const dr = a.r - b.r;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  return dr < 0 || dr * dr < dx * dx + dy * dy;
}

/** The smallest circle round two circles. */
function around2(a: Circle, b: Circle): Circle {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dr = b.r - a.r;
  const l = Math.sqrt(dx * dx + dy * dy);
  return { x: (a.x + b.x + (dx / l) * dr) / 2, y: (a.y + b.y + (dy / l) * dr) / 2, r: (l + a.r + b.r) / 2 };
}

/** The circle touching three circles from outside (Apollonius), as the smallest round all three. */
function around3(a: Circle, b: Circle, c: Circle): Circle {
  const a2 = a.x - b.x;
  const a3 = a.x - c.x;
  const b2 = a.y - b.y;
  const b3 = a.y - c.y;
  const c2 = b.r - a.r;
  const c3 = c.r - a.r;
  const d1 = a.x * a.x + a.y * a.y - a.r * a.r;
  const d2 = d1 - b.x * b.x - b.y * b.y + b.r * b.r;
  const d3 = d1 - c.x * c.x - c.y * c.y + c.r * c.r;
  const ab = a3 * b2 - a2 * b3;
  const xa = (b2 * d3 - b3 * d2) / (ab * 2) - a.x;
  const xb = (b3 * c2 - b2 * c3) / ab;
  const ya = (a3 * d2 - a2 * d3) / (ab * 2) - a.y;
  const yb = (a2 * c3 - a3 * c2) / ab;
  const qa = xb * xb + yb * yb - 1;
  const qb = 2 * (a.r + xa * xb + ya * yb);
  const qc = xa * xa + ya * ya - a.r * a.r;
  const r = -(Math.abs(qa) > 1e-6 ? (qb + Math.sqrt(qb * qb - 4 * qa * qc)) / (2 * qa) : qc / qb);
  return { x: a.x + xa + xb * r, y: a.y + ya + yb * r, r };
}

function aroundBasis(basis: Circle[]): Circle {
  if (basis.length === 1) return { ...basis[0] };
  if (basis.length === 2) return around2(basis[0], basis[1]);
  return around3(basis[0], basis[1], basis[2]);
}

/** The new basis once `p` has to be on the edge: the fewest circles whose enclosure holds all. */
function grow(basis: Circle[], p: Circle): Circle[] | undefined {
  if (holdsAll(p, basis)) return [p];
  for (const b of basis) {
    if (missing(p, b) && holdsAll(around2(b, p), basis)) return [b, p];
  }
  for (let i = 0; i < basis.length - 1; i++) {
    for (let j = i + 1; j < basis.length; j++) {
      const [bi, bj] = [basis[i], basis[j]];
      if (
        missing(around2(bi, bj), p) &&
        missing(around2(bi, p), bj) &&
        missing(around2(bj, p), bi) &&
        holdsAll(around3(bi, bj, p), basis)
      ) {
        return [bi, bj, p];
      }
    }
  }
  return undefined;
}

/** A circle round everything from the bounding box: a safe fallback when rounding defeats Welzl. */
function roughEnclosure(circles: Circle[]): Circle {
  const x0 = Math.min(...circles.map((c) => c.x - c.r));
  const x1 = Math.max(...circles.map((c) => c.x + c.r));
  const y0 = Math.min(...circles.map((c) => c.y - c.r));
  const y1 = Math.max(...circles.map((c) => c.y + c.r));
  const x = (x0 + x1) / 2;
  const y = (y0 + y1) / 2;
  return { x, y, r: Math.max(...circles.map((c) => Math.hypot(c.x - x, c.y - y) + c.r)) };
}

/**
 * The smallest circle holding every circle given, by Welzl's method: go through them in a fixed
 * shuffled order, and each time one sticks out, rebuild the enclosure with it on the edge.
 */
export function enclose(circles: Circle[]): Circle {
  if (!circles.length) return { x: 0, y: 0, r: 0 };
  const list = [...circles];
  const random = seededRandom(1);
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  let basis: Circle[] = [];
  let e: Circle | undefined;
  let guard = 0;
  for (let i = 0; i < list.length;) {
    const p = list[i];
    if (e && holds(e, p)) {
      i++;
      continue;
    }
    const next = grow(basis, p);
    if (!next || ++guard > 10000) return roughEnclosure(circles);
    basis = next;
    e = aroundBasis(basis);
    if (!Number.isFinite(e.x) || !Number.isFinite(e.y) || !Number.isFinite(e.r)) return roughEnclosure(circles);
    i = 0;
  }
  return e!;
}

/**
 * Pack circles of the given radii side by side, in the order given (largest first packs
 * tightest): each new circle goes against the front chain where it sits nearest the middle.
 * Returns their centres, moved so the circle round them all is centred on 0,0, and its radius.
 */
export function packSiblings(radii: number[]): { circles: Circle[]; r: number } {
  const circles: Circle[] = radii.map((r) => ({ x: 0, y: 0, r: Math.max(0, r) }));
  const n = circles.length;
  if (n === 0) return { circles, r: 0 };
  if (n === 1) return { circles, r: circles[0].r };
  const [first, second] = circles;
  first.x = -second.r;
  second.x = first.r;
  if (n === 2) {
    const e = enclose(circles);
    circles.forEach((c) => ((c.x -= e.x), (c.y -= e.y)));
    return { circles, r: e.r };
  }
  placeTouching(second, first, circles[2]);
  // The front chain: a ring of circle indexes round the outside of what is placed so far.
  const next = new Array<number>(n).fill(-1);
  const prev = new Array<number>(n).fill(-1);
  next[0] = 1;
  next[1] = 2;
  next[2] = 0;
  prev[1] = 0;
  prev[2] = 1;
  prev[0] = 2;
  let a = 0;
  let b = 1;
  // How close the point between a chain circle and the next one is to the middle.
  const score = (i: number) => {
    const p = circles[i];
    const q = circles[next[i]];
    const sum = p.r + q.r;
    const x = (p.x * q.r + q.x * p.r) / sum;
    const y = (p.y * q.r + q.y * p.r) / sum;
    return x * x + y * y;
  };
  for (let i = 3; i < n; i++) {
    const c = circles[i];
    let tries = 0;
    for (;;) {
      placeTouching(circles[a], circles[b], c);
      // Walk the chain both ways from a and b, nearest first, for a circle c would overlap.
      let j = next[b];
      let k = prev[a];
      let sj = circles[b].r;
      let sk = circles[a].r;
      let hit = false;
      do {
        if (sj <= sk) {
          if (overlaps(circles[j], c)) {
            b = j;
            next[a] = b;
            prev[b] = a;
            hit = true;
            break;
          }
          sj += circles[j].r;
          j = next[j];
        } else {
          if (overlaps(circles[k], c)) {
            a = k;
            next[a] = b;
            prev[b] = a;
            hit = true;
            break;
          }
          sk += circles[k].r;
          k = prev[k];
        }
      } while (j !== next[k]);
      if (!hit || ++tries > n * 4) break;
    }
    // Put c into the chain between a and b, then start the next one from the pair nearest the middle.
    prev[i] = a;
    next[i] = b;
    next[a] = i;
    prev[b] = i;
    b = i;
    let best = score(a);
    for (let m = next[i]; m !== b; m = next[m]) {
      const s = score(m);
      if (s < best) {
        a = m;
        best = s;
      }
    }
    b = next[a];
  }
  const chain: Circle[] = [circles[b]];
  for (let m = next[b]; m !== b; m = next[m]) chain.push(circles[m]);
  const e = enclose(chain);
  circles.forEach((c) => ((c.x -= e.x), (c.y -= e.y)));
  return { circles, r: e.r };
}

/**
 * The tree with each run of groups holding just one group merged into one ("First / Office"),
 * so a lone room on a floor draws as one outline with one name, not rings inside rings.
 */
export function mergeLoneGroups(node: TreeNode): TreeNode {
  if (node.entity) return node;
  let merged = node;
  for (;;) {
    const shown = merged.children.filter((c) => c.value > 0);
    const only = shown.length === 1 ? shown[0] : undefined;
    if (!only || only.entity || merged.depth === 0) break;
    merged = { ...only, name: `${merged.name} / ${only.name}`, depth: merged.depth };
  }
  return { ...merged, children: merged.children.map(mergeLoneGroups) };
}

/** A node of a packed tree, its centre relative to its parent's. */
export interface PackedNode {
  node: TreeNode;
  x: number;
  y: number;
  r: number;
  children: PackedNode[];
}

/**
 * Pack a tree in value units: a leaf's area is its value (r = √value), and a group is the circle
 * round its packed children, `pad` out from them. Top-level siblings sit `gap` apart, siblings
 * inside a group `pad` apart. Nodes with nothing to show are left out.
 */
export function packTree(root: TreeNode, pad: number, gap: number): PackedNode {
  const walk = (node: TreeNode, depth: number): PackedNode => {
    if (node.entity) return { node, x: 0, y: 0, r: Math.sqrt(node.value), children: [] };
    const kids = node.children.filter((c) => c.value > 0).map((c) => walk(c, depth + 1));
    const space = depth === 0 ? gap : pad;
    const packed = packSiblings(kids.map((k) => k.r + space / 2));
    kids.forEach((k, i) => {
      k.x = packed.circles[i].x;
      k.y = packed.circles[i].y;
    });
    // The children's circles carry half the gap each; a group's outline adds the other half.
    return { node, x: 0, y: 0, r: kids.length ? packed.r + (depth === 0 ? 0 : pad / 2) : 0, children: kids };
  };
  return walk(root, 0);
}

/** Every node of a packed tree drawn in px, outermost first. */
export interface PlacedCircle {
  node: TreeNode;
  x: number;
  y: number;
  r: number;
  /** 1 for a top-level group or entity, 2 inside it… */
  depth: number;
  /** The top-level node it sits in, as an index among the top level: its colour. */
  series: number;
  /** Its place among its siblings, largest first. */
  rank: number;
}

export interface PackOptions {
  /** Px between circles inside a group, and from them to the group's outline. */
  pad: number;
  /** Px between top-level circles (room for a group's name). */
  gap: number;
  /** Px kept free across the top, for the topmost group's name. */
  head: number;
}

/** A top-level arrangement to try: positions of the top-level circles, in value units. */
interface Arrangement {
  at: { x: number; y: number }[];
}

function bounds(kids: PackedNode[], at: { x: number; y: number }[]) {
  let x0 = Infinity;
  let x1 = -Infinity;
  let y0 = Infinity;
  let y1 = -Infinity;
  kids.forEach((k, i) => {
    x0 = Math.min(x0, at[i].x - k.r);
    x1 = Math.max(x1, at[i].x + k.r);
    y0 = Math.min(y0, at[i].y - k.r);
    y1 = Math.max(y1, at[i].y + k.r);
  });
  return { x0, y0, w: x1 - x0, h: y1 - y0 };
}

/** Arrangements worth trying: the packing turned in 15° steps, and (for a few) one row. */
function arrangements(kids: PackedNode[], gap: number): Arrangement[] {
  const out: Arrangement[] = [];
  for (let step = 0; step < 12; step++) {
    const t = (step * Math.PI) / 12;
    const cos = Math.cos(t);
    const sin = Math.sin(t);
    out.push({ at: kids.map((k) => ({ x: k.x * cos - k.y * sin, y: k.x * sin + k.y * cos })) });
  }
  if (kids.length >= 2 && kids.length <= 8) {
    let x = 0;
    out.push({
      at: kids.map((k) => {
        const c = { x: x + k.r, y: 0 };
        x += 2 * k.r + gap;
        return c;
      }),
    });
  }
  return out;
}

/** The scale (px per value unit) an arrangement fits the box at. */
function fitScale(kids: PackedNode[], at: { x: number; y: number }[], w: number, h: number): number {
  const b = bounds(kids, at);
  if (b.w <= 0 || b.h <= 0) return 0;
  return Math.min(w / b.w, h / b.h);
}

function bestArrangement(kids: PackedNode[], gap: number, w: number, h: number) {
  const options = arrangements(kids, gap);
  let best = 0;
  let scale = fitScale(kids, options[0].at, w, h);
  options.forEach((o, i) => {
    const s = fitScale(kids, o.at, w, h);
    // Turning only pays when it gains something you can see.
    if (s > scale * 1.02) {
      best = i;
      scale = s;
    }
  });
  return { at: options[best].at, scale };
}

/**
 * Pack a tree into a `width` × `height` px box, as large as it goes: a first pass finds the
 * scale, a second packs again with the px padding in value units at that scale. Returns every
 * group and entity with its centre and radius in px.
 */
export function packLayout(root: TreeNode, width: number, height: number, options: PackOptions): PlacedCircle[] {
  const w = Math.max(1, width);
  const h = Math.max(1, height - options.head);
  let packed = packTree(root, 0, 0);
  if (!packed.children.length) return [];
  let { scale } = bestArrangement(packed.children, 0, w, h);
  if (!(scale > 0)) return [];
  packed = packTree(root, options.pad / scale, options.gap / scale);
  const best = bestArrangement(packed.children, options.gap / scale, w, h);
  scale = best.scale;
  const b = bounds(packed.children, best.at);
  const ox = (w - b.w * scale) / 2 - b.x0 * scale;
  const oy = options.head + (h - b.h * scale) / 2 - b.y0 * scale;
  const out: PlacedCircle[] = [];
  const place = (n: PackedNode, x: number, y: number, depth: number, series: number, rank: number) => {
    out.push({ node: n.node, x, y, r: n.r * scale, depth, series, rank });
    n.children.forEach((c, i) => place(c, x + c.x * scale, y + c.y * scale, depth + 1, series, i));
  };
  packed.children.forEach((k, i) => place(k, ox + best.at[i].x * scale, oy + best.at[i].y * scale, 1, i, i));
  return out;
}

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Whether a box and a circle overlap. */
export function boxHitsCircle(box: Box, c: Circle): boolean {
  const nx = Math.max(box.x, Math.min(c.x, box.x + box.w));
  const ny = Math.max(box.y, Math.min(c.y, box.y + box.h));
  return (nx - c.x) ** 2 + (ny - c.y) ** 2 < c.r * c.r;
}

/**
 * Where a group's name goes (its text's centre-x and baseline): just above its outline, else just
 * below, else beside it on the right or left, whichever is clear of the `others` and inside the
 * box; failing all of those, inside its top edge.
 */
export function nameSpot(
  c: Circle,
  textW: number,
  textH: number,
  others: Circle[],
  width: number,
  height: number,
): { x: number; y: number; inside: boolean } {
  const clampX = (x: number) => Math.min(Math.max(x, textW / 2), width - textW / 2);
  const fits = (x: number, top: number) => {
    const box = { x: x - textW / 2, y: top, w: textW, h: textH };
    return (
      top >= 0 &&
      top + textH <= height &&
      box.x >= 0 &&
      box.x + box.w <= width &&
      !others.some((o) => boxHitsCircle(box, o))
    );
  };
  const spots = [
    { x: clampX(c.x), top: c.y - c.r - 3 - textH },
    { x: clampX(c.x), top: c.y + c.r + 3 },
    { x: c.x + c.r + 4 + textW / 2, top: c.y - textH / 2 },
    { x: c.x - c.r - 4 - textW / 2, top: c.y - textH / 2 },
  ];
  for (const s of spots) if (fits(s.x, s.top)) return { x: s.x, y: s.top + textH - 2, inside: false };
  return { x: c.x, y: c.y - c.r + textH + 2, inside: true };
}
