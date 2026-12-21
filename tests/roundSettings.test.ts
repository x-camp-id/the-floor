import { describe, expect, it } from "vitest";
import {
  clampRoundSeconds,
  DEFAULT_ROUND_SECONDS,
  MAX_ROUND_SECONDS,
  MIN_ROUND_SECONDS,
} from "../app/projector/round-settings";

describe("clampRoundSeconds", () => {
  it("keeps whole seconds in range", () => {
    expect(clampRoundSeconds(60)).toBe(60);
    expect(clampRoundSeconds("90")).toBe(90);
    expect(clampRoundSeconds(30.4)).toBe(30);
  });

  it("clamps to the allowed range", () => {
    expect(clampRoundSeconds(1)).toBe(MIN_ROUND_SECONDS);
    expect(clampRoundSeconds(99999)).toBe(MAX_ROUND_SECONDS);
  });

  it("falls back to the default for unusable values", () => {
    for (const v of [0, -10, NaN, "abc", undefined, null]) {
      expect(clampRoundSeconds(v)).toBe(DEFAULT_ROUND_SECONDS);
    }
  });
});
