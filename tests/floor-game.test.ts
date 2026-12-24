import { describe, expect, it } from "vitest";
import { eligibleTargets, eligibleTerritory, gridColumns, markPlayerPlayed, mergeTerritories, neighbours, playerKey, randomizerCandidates, randomizerCycle } from "../lib/floor-game";
import type { FloorData } from "../app/data";
const tile = (person: string, category: string, playerId?: string): FloorData => ({ person, playerId, category, hasPlayed: false, isStillInTheGame: true });
describe("multiple territories", () => {
  it("only highlights other players and uses the entire selected territory", () => {
    const pieces = [tile("A", "one", "a"), tile("A", "one", "a"), tile("A", "two", "a"), tile("B", "three", "b"), tile("C", "four", "c")];
    // Five tiles are drawn as three over two.
    expect(eligibleTargets(pieces, pieces[0])).toEqual([3, 4]);
    expect(eligibleTargets(pieces, pieces[2])).toEqual([]);
  });
  it("falls back to an eligible territory of the same physical player", () => {
    const pieces = [tile("A", "one", "a"), tile("A", "two", "a"), tile("B", "three", "b")];
    expect(eligibleTerritory(pieces, pieces[0])).toEqual(pieces[1]);
  });
  it("merges only participating territories using challenger category even when defender wins", () => {
    const pieces = [tile("A", "one", "a"), tile("A", "two", "a"), tile("B", "three", "b"), tile("B", "four", "b")];
    const result = mergeTerritories(pieces, pieces[0], pieces[2], pieces[2]);
    expect(result.map(p => [p.playerId, p.category])).toEqual([["b", "one"], ["a", "two"], ["b", "one"], ["b", "four"]]);
    expect(eligibleTerritory(result, result[0])).toBeDefined();
    expect(() => mergeTerritories(result, result[0], result[3], result[0])).toThrow();
  });
  it("marks every tile for a player and supports legacy games", () => {
    const pieces = [tile("A", "one"), tile("A", "two"), tile("B", "three")];
    expect(markPlayerPlayed(pieces, pieces[0]).map(p => p.hasPlayed)).toEqual([true, true, false]);
    expect(playerKey(pieces[0])).toBe(playerKey(pieces[1]));
    expect(eligibleTargets(pieces, pieces[1])).toEqual([2]);
  });
});

describe("player-level randomization", () => {
  it.each([0, 2])("marks winner and selected challenger across territories when tile %i wins", winner => {
    const pieces = [tile("A", "one", "a"), tile("A", "two", "a"), tile("B", "three", "b"), tile("B", "four", "b"), tile("C", "five", "c")];
    const result = mergeTerritories(pieces, pieces[0], pieces[2], pieces[winner]);
    expect(result.filter(p => p.playerId === pieces[winner].playerId).every(p => p.hasPlayed)).toBe(true);
    expect(result.filter(p => p.playerId === "a").every(p => p.hasPlayed)).toBe(true);
    expect(randomizerCandidates(result).map(playerKey)).toEqual(winner === 0 ? ["id:b", "id:c"] : ["id:c"]);
  });
  it("excludes partially played legacy players and includes each unplayed player once", () => {
    const pieces = [tile("A", "one"), tile("A", "two"), tile("B", "three"), tile("B", "four"), tile("C", "five")];
    pieces[0].hasPlayed = true;
    expect(randomizerCandidates(pieces).map(playerKey)).toEqual(["legacy:B", "legacy:C"]);
  });
});

describe("randomizer cycle", () => {
  const game = () => [tile("A", "one", "a"), tile("B", "two", "b"), tile("C", "three", "c")];
  const ids = (pieces: FloorData[]) => pieces.map(p => p.playerId);

  it("prefers players who have not played and leaves the game data alone", () => {
    const pieces = markPlayerPlayed(game(), game()[0]);
    const cycle = randomizerCycle(pieces);
    expect(ids(cycle.candidates)).toEqual(["b", "c"]);
    expect(cycle.pieces).toBe(pieces);
  });
  it("starts one saved cycle when everyone has played", () => {
    const cycle = randomizerCycle(game().map(p => ({ ...p, hasPlayed: true })));
    expect(ids(cycle.candidates)).toEqual(["a", "b", "c"]);
    expect(cycle.pieces.every(p => !p.hasPlayed)).toBe(true);
    const next = randomizerCycle(markPlayerPlayed(cycle.pieces, cycle.candidates[0]));
    expect(ids(next.candidates)).toEqual(["b", "c"]);
  });
  it("gives each of 3 players one turn per cycle over many duel starts", () => {
    let pieces = game();
    const picked: (string | undefined)[] = [];
    for (let i = 0; i < 12; i++) {
      const cycle = randomizerCycle(pieces);
      const choice = cycle.candidates[i % cycle.candidates.length];
      picked.push(choice.playerId);
      pieces = markPlayerPlayed(cycle.pieces, choice);
    }
    for (let i = 0; i < 12; i += 3) expect(new Set(picked.slice(i, i + 3)).size).toBe(3);
  });
  it.each([0, 1])("still finds a candidate after a duel won by tile %i", winner => {
    const pieces = game();
    let next = mergeTerritories(pieces, pieces[0], pieces[1], pieces[winner]);
    expect(ids(randomizerCycle(next).candidates)).toContain("c");
    next = next.map(p => ({ ...p, hasPlayed: true }));
    expect(randomizerCycle(next).candidates).toHaveLength(2);
  });
  it("has no candidates when one player owns the floor or there is no game", () => {
    expect(randomizerCycle([tile("A", "one", "a"), tile("A", "one", "a")]).candidates).toEqual([]);
    expect(randomizerCycle([]).candidates).toEqual([]);
  });
});

describe("floor grid", () => {
  it.each([[1, 1], [2, 2], [3, 3], [4, 2], [6, 3], [8, 4], [12, 4], [20, 5]])("lays %i tiles out in %i columns", (tiles, columns) => {
    expect(gridColumns(tiles)).toBe(columns);
  });
  it("only calls tiles neighbours when they touch, for every size up to 100", () => {
    for (let n = 1; n <= 100; n++) {
      const columns = gridColumns(n);
      for (let a = 0; a < n; a++) {
        const touching = Array.from({ length: n }, (_, b) => b).filter(b =>
          Math.abs(a % columns - b % columns) + Math.abs(Math.floor(a / columns) - Math.floor(b / columns)) === 1);
        expect([...neighbours(a, n)].sort((x, y) => x - y)).toEqual(touching);
      }
    }
  });
  it("uses the drawn grid for challenges", () => {
    const pieces = Array.from({ length: 20 }, (_, i) => tile(`P${i}`, `c${i}`, `p${i}`));
    expect(eligibleTargets(pieces, pieces[7]).sort((a, b) => a - b)).toEqual([2, 6, 8, 12]);
    expect(eligibleTargets(pieces, pieces[4]).sort((a, b) => a - b)).toEqual([3, 9]);
  });
});
