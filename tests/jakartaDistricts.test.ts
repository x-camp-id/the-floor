import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { CATEGORY_METADATA } from "../app/data";
import { categoryTypeLabel, listSelectableCategories } from "../app/categories/registry";

describe("Jakarta Districts import", () => {
  it("preserves every source answer, filename and alternative", () => {
    const csv = readFileSync(path.join(process.cwd(), "public/credits/jakarta-districts/Jakarta Districts.csv"), "utf8").trim().split(/\r?\n/);
    expect(csv.shift()).toBe("answer,image_file,alternatives");
    const expected = csv.map(line => {
      const [name, image, alternatives] = line.split(",");
      return { name, image, alternatives: alternatives ? alternatives.split("|") : [] };
    });
    const category = CATEGORY_METADATA["Jakarta Districts"];
    expect(expected).toHaveLength(44);
    expect(expected.flatMap(row => row.alternatives)).toHaveLength(56);
    expect(category.folder).toBe("jakarta-districts");
    expect(category.examples).toEqual(expected);
    for (const row of expected) expect(readFileSync(path.join(process.cwd(), "public/images/jakarta-districts", row.image)).length).toBeGreaterThan(0);
    expect(readFileSync(path.join(process.cwd(), "public/credits/jakarta-districts/CREDITS.txt"), "utf8")).toContain("Badan Informasi Geospasial");
  });
  it("is selectable and classified as an image category", () => {
    expect(categoryTypeLabel("Jakarta Districts")).toBe("Image");
    expect(listSelectableCategories({}).some(item => item.id === "Jakarta Districts")).toBe(true);
  });
});
