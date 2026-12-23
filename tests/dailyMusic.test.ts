import { describe, expect, it } from "vitest";

import type { AudioExample } from "../app/data";
import {
  buildDailySets,
  cleanTitle,
  dailyIdDate,
  DAILY_SET_COUNT,
  DAILY_SET_SIZE,
  isDailyDate,
  jakartaDate,
  songKey,
  type DailyPools,
} from "../lib/dailyMusic";
import {
  isDailyCategoryId,
  listSelectableCategories,
  missingDailyDates,
  resolveCategory,
  type CommunityCategory,
} from "../app/categories/registry";

const song = (name: string, id: number): AudioExample => ({
  alternatives: [],
  artist: "Someone",
  audio: { itunesId: id, previewUrl: `https://example.com/${id}.m4a` },
  name,
});

const pool = (prefix: string, count: number, start: number) =>
  Array.from({ length: count }, (_, i) => song(`${prefix} ${i}`, start + i));

const pools: DailyPools = {
  allTime: pool("Classic", 30, 3000),
  backfill: pool("Spare", 70, 4000),
  blend: pool("Blend", 50, 2000),
  chart: pool("Chart", 100, 1000),
};

const names = (sets: ReturnType<typeof buildDailySets>) =>
  sets.flatMap((set) => set.examples.map((example) => example.name));

describe("jakartaDate", () => {
  it("rolls over at midnight WIB, not UTC", () => {
    expect(jakartaDate(Date.parse("2026-12-18T16:59:59Z"))).toBe("2026-12-18");
    expect(jakartaDate(Date.parse("2026-12-18T17:00:00Z"))).toBe("2026-12-19");
  });
});

describe("isDailyDate / dailyIdDate", () => {
  it("accepts real dates only", () => {
    expect(isDailyDate("2026-12-18")).toBe(true);
    expect(isDailyDate("2026-02-30")).toBe(false);
    expect(isDailyDate("18-12-2026")).toBe(false);
  });

  it("reads the date out of a daily id", () => {
    expect(dailyIdDate("daily:2026-12-18:2")).toBe("2026-12-18");
    expect(dailyIdDate("community:daily:2026-12-18:2")).toBeUndefined();
    expect(dailyIdDate("Dogs")).toBeUndefined();
  });
});

describe("cleanTitle / songKey", () => {
  it("strips features, versions and suffixes", () => {
    expect(cleanTitle("Hong Kong (feat. 王菲季候風)")).toBe("Hong Kong");
    expect(
      cleanTitle("All Too Well (10 Minute Version) [Taylor's Version] [From The Vault]")
    ).toBe("All Too Well");
    expect(cleanTitle("Bohemian Rhapsody - Remastered 2011")).toBe("Bohemian Rhapsody");
    expect(cleanTitle("(untitled)")).toBe("(untitled)");
  });

  it("treats covers and reworded versions as the same answer", () => {
    expect(songKey({ name: "Negoro Angin" })).toBe(songKey({ name: "negoro angin" }));
    expect(songKey({ name: "Blinding Lights" })).toBe(
      songKey({ name: "Blinding Lights (feat. Someone)" })
    );
  });
});

describe("buildDailySets", () => {
  it("makes three sets of thirty with no answer repeated", () => {
    const sets = buildDailySets("2026-12-18", pools);
    expect(sets).toHaveLength(DAILY_SET_COUNT);
    for (const set of sets) expect(set.examples).toHaveLength(DAILY_SET_SIZE);
    expect(new Set(names(sets)).size).toBe(DAILY_SET_COUNT * DAILY_SET_SIZE);
    expect(sets.map((s) => s.id)).toEqual([
      "daily:2026-12-18:1",
      "daily:2026-12-18:2",
      "daily:2026-12-18:3",
    ]);
    expect(sets.map((s) => s.name)).toEqual([
      "Daily Music #1",
      "Daily Music #2",
      "Daily Music #3",
    ]);
  });

  it("mixes 40 chart, 30 Blend and 20 classics, spread across the sets", () => {
    const sets = buildDailySets("2026-12-18", pools);
    const count = (prefix: string, list: string[]) =>
      list.filter((name) => name.startsWith(prefix)).length;
    const all = names(sets);
    expect([count("Chart", all), count("Blend", all), count("Classic", all)]).toEqual([
      40, 30, 20,
    ]);
    for (const set of sets) {
      const inSet = set.examples.map((e) => e.name);
      expect(count("Chart", inSet)).toBeGreaterThanOrEqual(13);
      expect(count("Blend", inSet)).toBe(10);
    }
  });

  it("is the same all day and different the next", () => {
    expect(buildDailySets("2026-12-18", pools)).toEqual(
      buildDailySets("2026-12-18", pools)
    );
    expect(names(buildDailySets("2026-12-18", pools))).not.toEqual(
      names(buildDailySets("2026-12-19", pools))
    );
  });

  it("backfills when the chart is unavailable", () => {
    const sets = buildDailySets("2026-12-18", { ...pools, chart: [] });
    const all = names(sets);
    expect(all).toHaveLength(90);
    expect(all.filter((n) => n.startsWith("Spare"))).toHaveLength(40);
  });

  it("counts a hit that's in two pools once", () => {
    const shared = song("Blinding Lights", 1);
    const sets = buildDailySets("2026-12-18", {
      allTime: [shared, ...pools.allTime.slice(0, 29)],
      backfill: pools.backfill,
      blend: pools.blend,
      chart: [song("Blinding Lights (feat. Daft Punk)", 2), ...pools.chart],
    });
    const hits = names(sets).filter((n) => n.startsWith("Blinding Lights"));
    expect(hits.length).toBeLessThanOrEqual(1);
  });
});

describe("daily categories in the registry", () => {
  const [daily] = buildDailySets("2026-12-18", pools);
  const stored: Record<string, CommunityCategory> = {
    [daily.id]: {
      examples: daily.examples.map((e) => ({
        alternatives: e.alternatives,
        artist: e.artist,
        audio: e.audio,
        name: e.name,
      })),
      id: daily.id,
      name: daily.name,
    },
  };

  it("resolves a stored daily set as its own source", () => {
    expect(isDailyCategoryId(daily.id)).toBe(true);
    const resolved = resolveCategory(daily.id, stored);
    expect(resolved?.source).toBe("daily");
    expect(resolved?.id).toBe(daily.id);
    expect(resolved?.examples).toHaveLength(30);
  });

  it("lists daily sets among audio categories in alphabetical order", () => {
    const listed = listSelectableCategories(stored);
    const dailyIndex = listed.findIndex((item) => item.id === daily.id);
    const animeIndex = listed.findIndex((item) => item.name === "Anime Openings");
    expect(listed[dailyIndex]).toEqual({ id: daily.id, name: "Daily Music #1", source: "daily" });
    expect(animeIndex).toBeGreaterThanOrEqual(0);
    expect(animeIndex).toBeLessThan(dailyIndex);
  });

  it("knows which days a saved game still needs", () => {
    expect(
      missingDailyDates(["daily:2026-12-18:1", "daily:2026-12-17:3", "Dogs"], stored)
    ).toEqual(["2026-12-17"]);
  });
});
