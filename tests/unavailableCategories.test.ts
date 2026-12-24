import { describe, expect, it } from "vitest";
import { CATEGORY_METADATA } from "../app/data";
import { listAvailableCuratedCategoryIds, listSelectableCategories, resolveCategory } from "../app/categories/registry";

const hidden = ["Chicago tourist stuff", "States", "MLB Teams", "NFL Teams", "NHL Teams", "Thanksgiving", "Spirit Halloween Catalogue", "Airport Codes", "Fair foods", "Fast food chains", "Comedians", "Reality tv shows", "Brand slogans", "Holidays", "Broadway shows", "NBA Teams", "Top K-Pop All Time", "Famous people who died before turning 30", "Rom Coms", "Board games", "Books", "Garage", "Fridge", "Amusement Parks", "The Office", "Apps"];
describe("unavailable curated categories", () => {
  it("omits exactly the requested categories from browse and selectable lists while retaining saved-game resolution", () => {
    const browse = listAvailableCuratedCategoryIds();
    const selectable = listSelectableCategories();
    for (const id of hidden) {
      expect(browse).not.toContain(id);
      expect(selectable.map(c => c.id)).not.toContain(id);
      expect(resolveCategory(id)?.examples.length).toBeGreaterThan(0);
    }
    expect(new Set(browse)).toEqual(new Set(Object.keys(CATEGORY_METADATA).filter(id => !hidden.includes(id))));
    expect(browse).toContain("Fruits");
    expect(selectable.map(c => c.id)).toContain("Fruits");
  });
});
