import type { EntityName, HassEntity, HomeAssistant, NameItem, NormalizedConfig } from './types';

/** A name put together from parts (device, area, text…), as Home Assistant's own cards take. */
export function isComposed(name: unknown): name is NameItem | NameItem[] {
  return typeof name === 'object' && name !== null;
}

/** Throws, naming `where`, unless a name from YAML is text or a list of parts. */
export function checkName(name: unknown, where: string): void {
  if (!isComposed(name)) return;
  for (const item of [name].flat() as unknown[]) {
    const part = item as NameItem | null;
    if (typeof part !== 'object' || part === null || typeof part.type !== 'string') {
      throw new Error(`${where}: "name" must be text, or parts such as { type: device }`);
    }
    if (part.type === 'text' && typeof part.text !== 'string') {
      throw new Error(`${where}: a "name" part of type text needs a "text"`);
    }
  }
}

/**
 * An entity's name: its own as written, one put together from its device, area and so on, or its
 * friendly name. Before Home Assistant 2026.4, which can't put names together, only text parts
 * can be read, so anything else falls back to the friendly name.
 */
export function displayName(
  name: EntityName | undefined,
  stateObj: HassEntity | undefined,
  entityId: string,
  hass: HomeAssistant | undefined,
): string {
  if (!isComposed(name)) return name ?? stateObj?.attributes?.friendly_name ?? entityId;
  const items = [name].flat();
  let composed = '';
  if (items.length && items.every((i) => i.type === 'text')) composed = items.map((i) => i.text).join(' ');
  else if (items.length && stateObj) composed = hass?.formatEntityName?.(stateObj, items) ?? '';
  return composed || (stateObj?.attributes?.friendly_name ?? entityId);
}

/**
 * Whether a name put together from the registries may read differently now: Home Assistant hands
 * out a new formatter when a device, area or floor changes, though no state has.
 */
export function namesChanged(config: NormalizedConfig | undefined, prev: HomeAssistant, next: HomeAssistant): boolean {
  if (!config || prev.formatEntityName === next.formatEntityName) return false;
  return isComposed(config.cardOptions.name) || config.entities.some((e) => isComposed(e.name));
}
