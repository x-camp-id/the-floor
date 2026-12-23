import { describe, expect, it } from "vitest";
import { eligibleTargets, eligibleTerritory, markPlayerPlayed, mergeTerritories, playerKey, randomizerCandidates } from "../lib/floor-game";
import type { FloorData } from "../app/data";
const tile = (person: string, category: string, playerId?: string): FloorData => ({ person, playerId, category, hasPlayed: false, isStillInTheGame: true });
describe("multiple territories", () => {
  it("only highlights other players and uses the entire selected territory", () => {
    const pieces = [tile("A", "one", "a"), tile("A", "one", "a"), tile("A", "two", "a"), tile("B", "three", "b"), tile("C", "four", "c")];
    expect(eligibleTargets(pieces, pieces[0])).toEqual([4]);
    expect(eligibleTargets(pieces, pieces[2])).toEqual([3]);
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
