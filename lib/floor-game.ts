import type { CategoryId, FloorData } from "../app/data";

/** IDs are present in new games; names identify players in legacy saves. */
export function playerKey(piece: FloorData): string {
  return piece.playerId ? `id:${piece.playerId}` : `legacy:${piece.person}`;
}

export function samePlayer(a: FloorData, b: FloorData): boolean {
  return playerKey(a) === playerKey(b);
}

/** A territory is the group represented by one player's category. */
export function sameTerritory(a: FloorData, b: FloorData): boolean {
  return samePlayer(a, b) && a.category === b.category;
}

/**
 * Columns of the floor for this many tiles: slightly wider than tall, and
 * preferring a full last row. Both windows draw the floor with this and
 * `neighbours` depends on it, so what looks adjacent is what can be challenged.
 */
export function gridColumns(length: number): number {
  if (length < 2) return 1;
  const ideal = Math.sqrt(length * 1.5);
  const base = Math.round(ideal);
  const gaps = (columns: number) => Math.ceil(length / columns) * columns - length;
  return [base - 1, base, base + 1]
    .filter(columns => columns >= 1 && columns <= length)
    .sort((a, b) => gaps(a) - gaps(b) || Math.abs(a - ideal) - Math.abs(b - ideal))[0];
}

export function neighbours(index: number, length: number, columns = gridColumns(length)): number[] {
  if (index < 0 || index >= length || columns < 1) return [];
  return [index - columns, index + columns, ...(index % columns ? [index - 1] : []), ...(index % columns < columns - 1 ? [index + 1] : [])].filter(i => i >= 0 && i < length);
}

export function eligibleTargets(pieces: FloorData[], selected: FloorData): number[] {
  const targets = new Set<number>();
  pieces.forEach((piece, index) => {
    if (!sameTerritory(piece, selected)) return;
    for (const adjacent of neighbours(index, pieces.length)) {
      if (!samePlayer(pieces[adjacent], selected)) targets.add(adjacent);
    }
  });
  return [...targets];
}

/** Keep the selected territory if possible, otherwise pick another eligible one. */
export function eligibleTerritory(pieces: FloorData[], selected: FloorData): FloorData | undefined {
  const current = pieces.find(p => sameTerritory(p, selected));
  if (current && eligibleTargets(pieces, current).length) return current;
  return pieces.find(p => samePlayer(p, selected) && eligibleTargets(pieces, p).length > 0);
}

/** Merge only the two participating territories, always under challenger category. */
export function mergeTerritories(pieces: FloorData[], challenger: FloorData, defender: FloorData, winner: FloorData): FloorData[] {
  if (samePlayer(challenger, defender) || (!samePlayer(winner, challenger) && !samePlayer(winner, defender))) throw new Error("Invalid duel");
  const category: CategoryId = challenger.category;
  const merged = pieces.map(piece => sameTerritory(piece, challenger) || sameTerritory(piece, defender)
    ? { ...piece, person: winner.person, playerId: winner.playerId, category, hasPlayed: true }
    : piece);
  return markPlayerPlayed(markPlayerPlayed(merged, challenger), winner);
}

export function markPlayerPlayed(pieces: FloorData[], player: FloorData): FloorData[] {
  return pieces.map(p => samePlayer(p, player) ? { ...p, hasPlayed: true } : p);
}

/** One candidate per unplayed physical player, including inconsistent older saves. */
export function randomizerCandidates(pieces: FloorData[]): FloorData[] {
  const played = new Set(pieces.filter(p => p.hasPlayed).map(playerKey));
  const candidates = new Map<string, FloorData>();
  for (const piece of pieces) {
    const key = playerKey(piece);
    if (played.has(key) || candidates.has(key)) continue;
    const eligible = eligibleTerritory(pieces, piece);
    if (eligible) candidates.set(key, eligible);
  }
  return [...candidates.values()];
}

/**
 * Who the Randomizer may pick. Once everyone left has played, a new cycle
 * starts; save the returned `pieces` so that reset lasts beyond this pick.
 */
export function randomizerCycle(pieces: FloorData[]): { pieces: FloorData[]; candidates: FloorData[] } {
  const candidates = randomizerCandidates(pieces);
  if (candidates.length) return { pieces, candidates };
  const reset = pieces.map(p => ({ ...p, hasPlayed: false }));
  const next = randomizerCandidates(reset);
  return next.length ? { pieces: reset, candidates: next } : { pieces, candidates: [] };
}
