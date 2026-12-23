import { describe, expect, it } from "vitest";
import { listSelectableCategories, resolveCategory, toCommunityCategory } from "../app/categories/registry";
import { playerKey } from "../lib/floor-game";
import type { FloorData } from "../app/data";

describe("playable categories and saved players", () => {
  it("excludes empty snapshots while retaining saved-game resolution", () => {
    const empty = toCommunityCategory({ id: "empty", name: "Empty", items: [{ name: "Waiting", alternatives: [], imageUrl: null }] });
    const full = toCommunityCategory({ id: "full", name: "Full", items: [{ name: "Ready", alternatives: [], imageUrl: "https://example.com/image.png" }] });
    const stored = { "community:empty": empty, "community:full": full, "daily:2026-12-21:1": { id: "daily:2026-12-21:1", name: "Empty daily", examples: [] } };
    const ids = listSelectableCategories(stored).map(category => category.id);
    expect(ids).not.toContain("community:empty");
    expect(ids).not.toContain("daily:2026-12-21:1");
    expect(ids).toContain("community:full");
    expect(resolveCategory("community:empty", stored)?.examples).toEqual([]);
  });
  it("counts identities rather than tiles, including legacy names", () => {
    const tile = (person: string, playerId?: string) => ({ person, playerId, category: "Fruits", hasPlayed: false, isStillInTheGame: true } as FloorData);
    const tiles = [tile("Alex", "a"), tile("Alex", "a"), tile("Alex", "b"), tile("Legacy"), tile("Legacy")];
    expect(new Set(tiles.map(playerKey)).size).toBe(3);
  });
});
