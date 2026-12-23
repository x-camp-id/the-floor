import type { CategoryId } from "../app/data";

export type Player = { id: string; name: string };
export type Slot = { playerId: string; category: CategoryId | "" };

// UI identity only; no security decision depends on these identifiers.
export function newPlayerId(players: Player[]): string {
  let id: string;
  do { id = `player-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`; }
  while (players.some(player => player.id === id));
  return id;
}

export function restoreRoster(value: unknown): Player[] {
  if (!Array.isArray(value)) return [];
  const result: Player[] = [];
  for (const item of value) {
    if (!item || typeof item.name !== "string") continue;
    const id = typeof item.id === "string" && item.id.trim() && !result.some(p => p.id === item.id) ? item.id : newPlayerId(result);
    result.push({ id, name: item.name });
  }
  return result;
}

export function validRoster(players: Player[], tiles: number): boolean {
  return players.length >= 2 && Number.isInteger(tiles) && tiles >= 1 && tiles <= 100 &&
    players.every(p => !!p.id.trim() && !!p.name.trim()) &&
    new Set(players.map(p => p.id)).size === players.length &&
    new Set(players.map(p => p.name.trim().toLocaleLowerCase())).size === players.length;
}

export function reconcileSlots(players: Player[], tiles: number, existing: Slot[]): Slot[] {
  return players.flatMap(p => {
    const prior = existing.filter(slot => slot.playerId === p.id);
    return Array.from({ length: tiles }, (_, i) => prior[i] ?? { playerId: p.id, category: "" });
  });
}

export function invalidSlotIndices(slots: Slot[], availableIds: Iterable<string>): number[] {
  const available = new Set(availableIds);
  const counts = new Map<string, number>();
  for (const slot of slots) if (slot.category) counts.set(slot.category, (counts.get(slot.category) ?? 0) + 1);
  return slots.flatMap((slot, index) => !slot.category || !available.has(slot.category) || counts.get(slot.category)! > 1 ? [index] : []);
}

export function validSetup(players: Player[], tiles: number, slots: Slot[], availableIds: Iterable<string>): boolean {
  if (!validRoster(players, tiles) || slots.length !== players.length * tiles) return false;
  if (players.some(p => slots.filter(s => s.playerId === p.id).length !== tiles)) return false;
  return invalidSlotIndices(slots, availableIds).length === 0;
}
