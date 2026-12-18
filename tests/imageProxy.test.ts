import { describe, expect, it } from "vitest";

import { proxiedImageUrl, r2SourceUrl } from "../lib/community/imageProxy";

const BUCKET = "pub-9dd870aeeb87423db6a23d0397c7b7ac";
const KEY = "categories/1c8162de52094507/09517bac81d84470-99dbfbe173533cc4.webp";

describe("community image proxy", () => {
  it("routes r2.dev pictures through our own domain and back", () => {
    const proxied = proxiedImageUrl(`https://${BUCKET}.r2.dev/${KEY}`);
    expect(proxied).toBe(`/r2/${BUCKET}/${KEY}`);
    expect(r2SourceUrl(BUCKET, KEY)).toBe(`https://${BUCKET}.r2.dev/${KEY}`);
  });

  it("leaves every other URL alone", () => {
    for (const url of [
      "https://images.example.com/a.webp",
      "/images/fruits/apple.png",
      "data:image/png;base64,AAAA",
      `http://${BUCKET}.r2.dev/${KEY}`,
      `https://${BUCKET}.r2.dev/a/../../secret`,
    ]) {
      expect(proxiedImageUrl(url), url).toBe(url);
    }
  });

  it("refuses anything that isn't an r2.dev bucket and a plain key", () => {
    expect(r2SourceUrl("evil.com", KEY)).toBeUndefined();
    expect(r2SourceUrl("pub-xyz", KEY)).toBeUndefined();
    expect(r2SourceUrl(BUCKET, "../x")).toBeUndefined();
    expect(r2SourceUrl(BUCKET, "a/./b")).toBeUndefined();
    expect(r2SourceUrl(BUCKET, "a?b=1")).toBeUndefined();
  });
});
