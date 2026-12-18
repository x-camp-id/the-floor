import { describe, expect, it } from "vitest";
import { seededShuffle } from "../lib/shuffle";

const items = Array.from({ length: 50 }, (_, i) => i);

describe("seededShuffle", () => {
  it("keeps every item exactly once", () => {
    expect([...seededShuffle(items, 123)].sort((a, b) => a - b)).toEqual(items);
  });

  it("gives the same order for the same seed", () => {
    expect(seededShuffle(items, 42)).toEqual(seededShuffle(items, 42));
  });

  it("gives different orders for different seeds", () => {
    expect(seededShuffle(items, 1)).not.toEqual(seededShuffle(items, 2));
  });

  it("does not mutate the input", () => {
    const copy = [...items];
    seededShuffle(copy, 7);
    expect(copy).toEqual(items);
  });
});
