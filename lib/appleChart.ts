import type { AudioExample } from "../app/data";
import { cleanTitle } from "./dailyMusic";

/**
 * Apple's public "most played" chart, turned into playable song examples.
 *
 * The RSS feed only names the songs; preview clips come from a second call to
 * the iTunes lookup API, which takes all hundred ids at once. Both are free and
 * keyless. Either failing yields an empty chart rather than an error -- Daily
 * Music backfills from the curated songs instead.
 */

const CHART_URL = (country: string, limit: number) =>
  `https://rss.marketingtools.apple.com/api/v2/${country}/music/most-played/${limit}/songs.json`;

const LOOKUP_URL = (country: string, ids: string[]) =>
  `https://itunes.apple.com/lookup?country=${country}&entity=song&id=${ids.join(",")}`;

const TIMEOUT_MS = 8000;

type ChartEntry = { id: string; name: string; artistName: string };

type LookupTrack = {
  trackId?: number;
  trackName?: string;
  artistName?: string;
  previewUrl?: string;
  artworkUrl100?: string;
};

const getJson = async (url: string): Promise<unknown> => {
  const response = await fetch(url, {
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status} from ${url}`);
  return response.json();
};

/** The chart's songs in chart order, minus any without a preview clip. */
export const fetchAppleChart = async (
  country = "id",
  limit = 100
): Promise<AudioExample[]> => {
  try {
    const feed = (await getJson(CHART_URL(country, limit))) as {
      feed?: { results?: ChartEntry[] };
    };
    const entries = (feed.feed?.results ?? []).filter((entry) => entry?.id);
    if (entries.length === 0) return [];

    const lookup = (await getJson(
      LOOKUP_URL(
        country,
        entries.map((entry) => entry.id)
      )
    )) as { results?: LookupTrack[] };

    const tracks = new Map<string, LookupTrack>();
    for (const track of lookup.results ?? []) {
      if (track.trackId && track.previewUrl) tracks.set(String(track.trackId), track);
    }

    return entries.flatMap((entry): AudioExample[] => {
      const track = tracks.get(entry.id);
      if (!track?.previewUrl) return [];

      const fullTitle = track.trackName ?? entry.name;
      const name = cleanTitle(fullTitle);
      return [
        {
          alternatives: name === fullTitle ? [] : [fullTitle],
          artist: track.artistName ?? entry.artistName,
          audio: {
            artworkUrl: track.artworkUrl100?.replace(/\/\d+x\d+bb\./, "/600x600bb."),
            itunesId: Number(entry.id),
            previewUrl: track.previewUrl,
          },
          name,
        },
      ];
    });
  } catch (error) {
    console.warn("[daily-music] Apple chart unavailable:", error);
    return [];
  }
};
