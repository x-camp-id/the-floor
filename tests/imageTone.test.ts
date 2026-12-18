import { describe, expect, it } from "vitest";

import { isLightOnTransparent, isToneCheckableUrl } from "../lib/imageTone";

/** `count` pixels of one RGBA colour. */
const pixels = (count: number, rgba: [number, number, number, number]) =>
  Array.from({ length: count }, () => rgba).flat();

const WHITE: [number, number, number, number] = [255, 255, 255, 255];
const CLEAR: [number, number, number, number] = [0, 0, 0, 0];
const BLUE: [number, number, number, number] = [24, 119, 242, 255];

describe("isLightOnTransparent", () => {
  it("flags a white logo on a transparent background", () => {
    expect(isLightOnTransparent([...pixels(30, WHITE), ...pixels(70, CLEAR)])).toBe(true);
  });

  it("leaves a photo with a white backdrop alone -- nothing is see-through", () => {
    expect(isLightOnTransparent([...pixels(80, WHITE), ...pixels(20, BLUE)])).toBe(false);
  });

  it("leaves a coloured logo on transparency alone", () => {
    expect(isLightOnTransparent([...pixels(30, BLUE), ...pixels(70, CLEAR)])).toBe(false);
  });

  it("leaves a white logo inside a coloured tile alone", () => {
    expect(
      isLightOnTransparent([...pixels(20, WHITE), ...pixels(50, BLUE), ...pixels(30, CLEAR)])
    ).toBe(false);
  });

  it("handles an empty or fully transparent picture", () => {
    expect(isLightOnTransparent([])).toBe(false);
    expect(isLightOnTransparent(pixels(10, CLEAR))).toBe(false);
  });
});

describe("isToneCheckableUrl", () => {
  it("allows public R2 buckets over https", () => {
    expect(isToneCheckableUrl("https://pub-abc.r2.dev/categories/x/y.webp")).toBe(true);
  });

  it("allows a configured image host", () => {
    expect(isToneCheckableUrl("https://img.example.com/a.png", ["img.example.com"])).toBe(true);
  });

  it("refuses anything else", () => {
    for (const src of [
      "http://pub-abc.r2.dev/a.png",
      "https://example.com/a.png",
      "https://r2.dev.evil.com/a.png",
      "https://localhost/a.png",
      "file:///etc/passwd",
      "not a url",
    ]) {
      expect(isToneCheckableUrl(src), src).toBe(false);
    }
  });
});

describe("isLightOnTransparent -- logos that already look fine", () => {
  it("leaves a team logo on its own white disc alone", () => {
    expect(
      isLightOnTransparent([...pixels(68, WHITE), ...pixels(12, BLUE), ...pixels(20, CLEAR)])
    ).toBe(false);
  });

  it("leaves a yellow logo alone -- bright, but not white", () => {
    expect(
      isLightOnTransparent([...pixels(40, [255, 252, 0, 255]), ...pixels(60, CLEAR)])
    ).toBe(false);
  });
});
