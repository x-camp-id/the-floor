import { CATEGORY_METADATA, type AudioExample } from "@/app/data";
import { fetchAppleChart } from "@/lib/appleChart";
import {
  buildDailySets,
  isDailyDate,
  jakartaDate,
  type DailySet,
} from "@/lib/dailyMusic";

/**
 * GET /api/daily-music/2026-12-18 -> that day's three Daily Music sets.
 *
 * Computed on request, no cron and no database: the date seeds the picks, so
 * the answer only changes if Apple's chart does. Responses are cached by the
 * CDN for the day, and in memory here, so both game windows -- and everyone
 * else that day -- get the same sets and Apple is asked about once a day.
 */

const DAY_MS = 24 * 60 * 60 * 1000;

/** A day built without the chart is retried after this long. */
const FALLBACK_TTL_MS = 10 * 60 * 1000;

const songs = (category: keyof typeof CATEGORY_METADATA) =>
  CATEGORY_METADATA[category].examples as AudioExample[];

const memo = new Map<
  string,
  { sets: DailySet[]; fromChart: boolean; expires: number }
>();

const buildDay = async (date: string) => {
  const cached = memo.get(date);
  if (cached && cached.expires > Date.now()) return cached;

  const chart = await fetchAppleChart("id", 100);
  const sets = buildDailySets(date, {
    allTime: songs("Top Hits All Time"),
    backfill: [...songs("Top 50 Global Hits"), ...songs("Tebak Lagu")],
    blend: songs("X-BLEND #10"),
    chart,
  });

  const fromChart = chart.length > 0;
  // Only the last couple of days are ever asked for; don't grow forever.
  if (memo.size > 4) memo.clear();
  memo.set(date, {
    expires: Date.now() + (fromChart ? DAY_MS : FALLBACK_TTL_MS),
    fromChart,
    sets,
  });
  return { fromChart, sets };
};

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ date: string }> }
) {
  const { date } = await params;

  // Any past day is fine (a saved game restoring its songs); the future isn't,
  // beyond a day of slack for a client clock that's running ahead.
  const tomorrow = jakartaDate(Date.now() + DAY_MS);
  if (!isDailyDate(date) || date > tomorrow) {
    return Response.json({ error: "Unknown date" }, { status: 404 });
  }

  const { sets, fromChart } = await buildDay(date);

  return Response.json(
    { categories: sets, date },
    {
      headers: {
        "Cache-Control": fromChart
          ? "public, s-maxage=86400, stale-while-revalidate=3600"
          : "public, s-maxage=600",
      },
    }
  );
}
