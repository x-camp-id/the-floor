import { describe, expect, it } from "vitest";
import { invalidSlotIndices, newPlayerId, reconcileSlots, restoreRoster, validRoster, validSetup } from "../lib/floor-setup";

const players = Array.from({ length: 8 }, (_, i) => ({ id: `p${i}`, name: `Player ${i}` }));
describe("setup", () => {
  it("applies the global multiplier to all players and retains assignments through edits", () => {
    const slots = reconcileSlots(players, 3, []);
    expect(slots).toHaveLength(24);
    slots[0].category = "first";
    slots[3].category = "second";
    const edited = reconcileSlots([players[1], players[0]], 2, slots);
    expect(edited.map(s => s.category)).toEqual(["second", "", "first", ""]);
    expect(reconcileSlots([players[1], players[0]], 3, edited)[3].category).toBe("first");
  });
  it("counts missing, unavailable and every duplicate and reacts to availability", () => {
    const slots = reconcileSlots(players.slice(0, 2), 2, []);
    slots[0].category = "a"; slots[1].category = "b"; slots[2].category = "b";
    expect(invalidSlotIndices(slots, ["a", "b"])).toEqual([1, 2, 3]);
    slots[2].category = "c"; slots[3].category = "d";
    expect(validSetup(players.slice(0, 2), 2, slots, ["a", "b", "c", "d"])).toBe(true);
    expect(invalidSlotIndices(slots, ["a", "b", "d"])).toEqual([2]);
    expect(validSetup(players.slice(0, 2), 2, slots, ["a", "b", "d"])).toBe(false);
    expect(validSetup(players.slice(0, 2), 2, slots.map(s => ({ ...s, playerId: "p0" })), ["a", "b", "c", "d"])).toBe(false);
  });
  it("validates names and multiplier, and creates IDs without crypto.randomUUID", () => {
    expect(validRoster(players.slice(0, 2), 1)).toBe(true);
    expect(validRoster([players[0], { ...players[1], name: ' player 0 ' }], 1)).toBe(false);
    expect(validRoster(players, 0)).toBe(false);
    expect(validRoster(players, 1.5)).toBe(false);
    expect(newPlayerId(players)).toBeTruthy();
    const restored = restoreRoster([{id: "", name: "A"}, {id: "same", name: "B"}, {id: "same", name: "C"}]);
    expect(new Set(restored.map(p => p.id)).size).toBe(3);
    expect(restored.every(p => p.id.trim())).toBe(true);
    expect(validRoster([{id: " ", name: "A"}, {id: "x", name: "B"}], 1)).toBe(false);
  });
});
