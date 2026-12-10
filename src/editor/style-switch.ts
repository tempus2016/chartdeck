import { normalizeConfig } from '../config';
import { STYLES, isChart } from '../styles/index';
import type { CardConfig } from '../types';

/** Keys a style change never drops: without them there is no card to check. */
const KEPT = new Set(['type', 'style', 'entities']);

/** How many options one style change may drop before giving up (each try drops one). */
const MAX_DROPS = 10;

/** Throws as the card would on this config: the card-wide checks, then the chart's own. */
export function checkConfig(config: CardConfig): void {
  const normalized = normalizeConfig(config);
  const style = STYLES[normalized.style];
  if (isChart(style)) style.validate?.(config);
}

/** The top-level option an error names (`"labels" must be…`, `"period.unit" must be…`), if any. */
export function optionInError(message: string): string | undefined {
  const match = /^"([A-Za-z_][\w]*)(?:[.[][^"]*)?"/.exec(message);
  return match?.[1];
}

/**
 * Options mean different things on different styles (`labels` is true/false on the line chart,
 * difference/value/none on diverging bars), and a style change keeps them all. Drop, one at a
 * time, each top-level option the new style rejects, until the card loads or an error names no
 * option it can drop (that error is left for the card to show, as before).
 */
export function dropUnfitOptions(
  config: CardConfig,
  check: (config: CardConfig) => void = checkConfig,
): { config: CardConfig; dropped: string[] } {
  let next = config;
  const dropped: string[] = [];
  for (let i = 0; i < MAX_DROPS; i++) {
    try {
      check(next);
      break;
    } catch (err) {
      const key = optionInError(err instanceof Error ? err.message : String(err));
      if (!key || KEPT.has(key) || !(key in next) || dropped.includes(key)) break;
      const rest = { ...next } as Record<string, unknown>;
      delete rest[key];
      next = rest as CardConfig;
      dropped.push(key);
    }
  }
  return { config: next, dropped };
}
