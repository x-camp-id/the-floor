import type { AudioExample } from "../app/data";
import { seededShuffle } from "./shuffle";

/**
 * Daily Music: three song categories that change every night at midnight WIB.
 *
 * Nothing is stored and nothing runs on a schedule. A day's sets are a pure
 * function of the date and the song pools: the date seeds which songs are
 * picked and how they're split, so every window that asks for the same date
 * gets the same three sets. The day rolling over in Jakarta is what "changes
 * them every night".
 */

export const DAILY_SET_COUNT = 3;
export const DAILY_SET_SIZE = 30;

/**
 * How many of the day's 90 songs come from each pool. The chart is the part
 * that's actually new each day; the Blend and the all-time hits keep it from
 * being only whatever's trending this week.
 */
export const DAILY_MIX = { allTime: 20, blend: 30, chart: 40 } as const;

/** WIB has no daylight saving, so a fixed offset is exact. */
const JAKARTA_OFFSET_MS = 7 * 60 * 60 * 1000;

/** Today's date in Jakarta as YYYY-MM-DD. */
export const jakartaDate = (now: number = Date.now()): string =>
  new Date(now + JAKARTA_OFFSET_MS).toISOString().slice(0, 10);

/** A real calendar date in YYYY-MM-DD form. */
export const isDailyDate = (value: string): boolean => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(value);
};

/** FNV-1a: turns "2026-12-18:chart" into a 32-bit seed. */
const hashSeed = (text: string): number => {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
};

/**
 * The guessable part of a track title: no "(feat. ...)", "[Taylor's Version]",
 * "- Remastered" and so on. Falls back to the full title if stripping would
 * leave nothing.
 */
export const cleanTitle = (title: string): string => {
  const cleaned = title
    .replace(/\s*[([][^)\]]*[)\]]/g, "")
    .replace(/\s+-\s+.*$/, "")
    .replace(/\s+/g, " ")
    .trim();
  return cleaned || title.trim();
};

/**
 * Two songs with the same answer can't both be in a day: covers ("Negoro
 * Angin" twice in one chart) and the same hit in two pools would otherwise
 * repeat the answer.
 */
export const songKey = (song: Pick<AudioExample, "name">): string =>
  cleanTitle(song.name)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\p{L}\p{N}]/gu, "");

export type DailyPools = {
  /** Today's chart, already resolved to playable previews. May be empty. */
  chart: readonly AudioExample[];
  blend: readonly AudioExample[];
  allTime: readonly AudioExample[];
  /** Tops the day up when a pool runs short -- most often the chart failing. */
  backfill: readonly AudioExample[];
};

export type DailySet = {
  /** Stable for the day: `daily:<date>:<n>`. */
  id: string;
  name: string;
  examples: AudioExample[];
};

export const DAILY_ID_PREFIX = "daily:";

export const dailyCategoryId = (date: string, index: number): string =>
  `${DAILY_ID_PREFIX}${date}:${index}`;

/** The date in a `daily:<date>:<n>` id, or undefined for anything else. */
export const dailyIdDate = (id: string): string | undefined => {
  const match = /^daily:(\d{4}-\d{2}-\d{2}):\d+$/.exec(id);
  return match && isDailyDate(match[1]) ? match[1] : undefined;
};

/**
 * Picks the day's songs and deals them into the three sets.
 *
 * Each pool is shuffled with its own date-derived seed and taken in order,
 * skipping anything whose answer is already in. Dealing round-robin gives each
 * set the same mix of chart, Blend and classics rather than one set of all
 * new songs and one of all old ones.
 */
export const buildDailySets = (date: string, pools: DailyPools): DailySet[] => {
  const seen = new Set<string>();
  const picked: AudioExample[] = [];
  const total = DAILY_SET_COUNT * DAILY_SET_SIZE;

  const take = (name: string, pool: readonly AudioExample[], limit: number) => {
    let taken = 0;
    for (const song of seededShuffle(pool, hashSeed(`${date}:${name}`))) {
      if (taken >= limit || picked.length >= total) break;
      const key = songKey(song);
      if (!key || seen.has(key)) continue;
      seen.add(key);
      picked.push(song);
      taken++;
    }
  };

  // Smallest pools first, so a hit that's both on the chart and in the
  // all-time list is counted once and the chart's share goes to a new song.
  take("allTime", pools.allTime, DAILY_MIX.allTime);
  take("blend", pools.blend, DAILY_MIX.blend);
  take("chart", pools.chart, DAILY_MIX.chart);
  take("backfill", pools.backfill, total - picked.length);

  const sets: AudioExample[][] = Array.from({ length: DAILY_SET_COUNT }, () => []);
  picked.forEach((song, i) => sets[i % DAILY_SET_COUNT].push(song));

  return sets.map((examples, i) => ({
    examples: seededShuffle(examples, hashSeed(`${date}:set:${i + 1}`)),
    id: dailyCategoryId(date, i + 1),
    name: `Daily Music #${i + 1}`,
  }));
};
