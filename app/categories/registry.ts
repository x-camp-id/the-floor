import {
  CATEGORY_METADATA,
  type Category,
  type CategoryId,
  type AudioExample,
  type ImageExample,
  type TextExample,
} from "../data";
import { DAILY_ID_PREFIX, dailyIdDate } from "../../lib/dailyMusic";
import { proxiedImageUrl } from "../../lib/community/imageProxy";

/**
 * Turning a category key into something the screen can render.
 *
 * Curated categories live in `app/data.ts` and point at files under
 * `public/images/<folder>/` -- served from R2 in production, see
 * `curatedImageSrc`. Community categories are created in the browser
 * and point at absolute URLs on the image host. The game shouldn't have to care
 * which it got, so both collapse into a `ResolvedCategory` whose image examples
 * carry a ready-to-use `src`.
 */

export type CategorySource = "curated" | "daily" | "community";

export type ResolvedImageExample = {
  name: string;
  alternatives: string[];
  src: string;
};

export type ResolvedTextExample = {
  name: string;
  alternatives: string[];
  text: string;
};

export type ResolvedAudioExample = {
  name: string;
  alternatives: string[];
  artist: string;
  audio: AudioExample["audio"];
};

export type ResolvedExample =
  | ResolvedImageExample
  | ResolvedTextExample
  | ResolvedAudioExample;

export type ResolvedCategory = {
  id: CategoryId;
  /** What the host and the projector show. */
  name: string;
  source: CategorySource;
  examples: ResolvedExample[];
};

/**
 * A community category as it travels through the app: already flattened, with
 * absolute image URLs, so it can be dropped into a game and replayed later
 * without another round trip to the API.
 *
 * Daily Music sets travel the same way (their ids start with `daily:`), so the
 * two game windows share one snapshot of the day's songs.
 */
export type CommunityCategory = {
  id: string;
  name: string;
  examples: ResolvedExample[];
};

/** Namespaces community keys so they can never collide with a curated name. */
export const COMMUNITY_ID_PREFIX = "community:";

export const communityCategoryId = (id: string): string =>
  id.startsWith(COMMUNITY_ID_PREFIX) ? id : `${COMMUNITY_ID_PREFIX}${id}`;

export { DAILY_ID_PREFIX };

export const isDailyCategoryId = (id: CategoryId): boolean =>
  typeof id === "string" && dailyIdDate(id) !== undefined;

/** The key a stored category lives under: daily ids as-is, community prefixed. */
export const storedCategoryKey = (id: string): string =>
  isDailyCategoryId(id) ? id : communityCategoryId(id);

/**
 * The dates of any Daily Music sets among `ids` that this browser doesn't
 * hold, so they can be fetched again.
 */
export const missingDailyDates = (
  ids: ReadonlyArray<CategoryId | undefined>,
  stored: Readonly<Record<string, CommunityCategory>>
): string[] => {
  const missing = new Set<string>();
  for (const id of ids) {
    const date = id ? dailyIdDate(String(id)) : undefined;
    if (date && !own(stored, String(id))) missing.add(date);
  }
  return [...missing];
};

export const isCommunityCategoryId = (id: CategoryId): boolean =>
  typeof id === "string" && id.startsWith(COMMUNITY_ID_PREFIX);

/** The shape of a community category as the API returns it. */
type PublishedCategory = {
  id: string;
  name: string;
  items: ReadonlyArray<{
    name: string;
    alternatives: string[];
    imageUrl: string | null;
  }>;
};

/**
 * The snapshot a browser stores when a category is added to its game. Items
 * still waiting for a picture are left out -- a round can't show them.
 */
export const toCommunityCategory = (
  category: PublishedCategory
): CommunityCategory => ({
  examples: category.items.flatMap((item) =>
    item.imageUrl
      ? [{ alternatives: item.alternatives, name: item.name, src: item.imageUrl }]
      : []
  ),
  id: category.id,
  name: category.name,
});

/**
 * The community categories among `ids` that this browser doesn't hold, as the
 * bare ids the API takes. Curated names, blanks and duplicates are skipped.
 */
export const missingCommunityIds = (
  ids: ReadonlyArray<CategoryId | undefined>,
  community: Readonly<Record<string, CommunityCategory>>
): string[] => {
  const missing = new Set<string>();
  for (const id of ids) {
    if (!id || !isCommunityCategoryId(id)) continue;
    const key = communityCategoryId(id);
    if (own(community, key)) continue;
    missing.add(key.slice(COMMUNITY_ID_PREFIX.length));
  }
  return [...missing];
};

/**
 * Own-property lookup only.
 *
 * These maps are keyed by names that ultimately come from user input, so a
 * plain `map[id]` happily returns `Object.prototype` for "__proto__" and a
 * function for "constructor" -- both truthy, neither a category.
 */
const own = <T>(
  map: Readonly<Record<string, T>>,
  key: string
): T | undefined =>
  Object.prototype.hasOwnProperty.call(map, key) ? map[key] : undefined;

export const isCuratedCategoryId = (id: CategoryId): id is Category =>
  Object.prototype.hasOwnProperty.call(CATEGORY_METADATA, id);

export const isImageExample = (
  example: ResolvedExample
): example is ResolvedImageExample => "src" in example;

export const isTextExample = (
  example: ResolvedExample
): example is ResolvedTextExample => "text" in example;

export const isAudioExample = (
  example: ResolvedExample
): example is ResolvedAudioExample => "audio" in example;

/**
 * The URL of a curated image. Production builds serve public/images from R2
 * (see next.config.ts); everywhere else the base is empty and the path is
 * served by Next itself.
 */
export const curatedImageSrc = (folder: string, image: string): string =>
  `${process.env.NEXT_PUBLIC_CURATED_IMAGE_BASE_URL ?? ""}/images/${folder}/${image}`;

const resolveCuratedExample = (
  folder: string,
  example: ImageExample | TextExample | AudioExample
): ResolvedExample => {
  if ("audio" in example) {
    return {
      name: example.name,
      alternatives: example.alternatives,
      artist: example.artist,
      audio: example.audio,
    };
  }

  if ("text" in example) {
    return {
      name: example.name,
      alternatives: example.alternatives,
      text: example.text,
    };
  }

  return {
    name: example.name,
    alternatives: example.alternatives,
    src: curatedImageSrc(folder, example.image),
  };
};

export const resolveCuratedCategory = (id: Category): ResolvedCategory => {
  const meta = CATEGORY_METADATA[id];

  return {
    id,
    name: meta.name,
    source: "curated",
    examples: (meta.examples as Array<ImageExample | TextExample | AudioExample>).map(
      (example) => resolveCuratedExample(meta.folder, example)
    ),
  };
};

export const resolveCommunityCategory = (
  category: CommunityCategory
): ResolvedCategory => ({
  id: storedCategoryKey(category.id),
  name: category.name,
  source: isDailyCategoryId(category.id) ? "daily" : "community",
  // Stored snapshots hold the original r2.dev URLs; serve them through our
  // own domain, which also covers games saved before the proxy existed.
  examples: category.examples.map((example) =>
    "src" in example ? { ...example, src: proxiedImageUrl(example.src) } : example
  ),
});

/**
 * The single lookup the game uses. `community` is whatever the host has pulled
 * into this game -- see `useCommunityCategories`.
 *
 * Returns undefined for a key we no longer know about, which happens when a
 * saved game references a community category the host has since removed. Every
 * caller has to handle that; the game used to crash on `CATEGORY_METADATA[id]`
 * returning undefined.
 */
export const resolveCategory = (
  id: CategoryId | undefined,
  community: Readonly<Record<string, CommunityCategory>> = {}
): ResolvedCategory | undefined => {
  if (!id) return undefined;

  if (isCuratedCategoryId(id)) {
    return resolveCuratedCategory(id);
  }

  const found =
    own(community, communityCategoryId(id)) ?? own(community, id);
  return found ? resolveCommunityCategory(found) : undefined;
};

/**
 * Every category a host can currently assign to a player: today's Daily Music
 * sets on top where they're easy to find, then curated, then community, each
 * group alphabetical -- the order the presenter's dropdown shows.
 */
// Ids are saved in games, so a wrong or outdated one is corrected on screen only.
const LISTED_BY_NAME = new Set<Category>([
  "Tebak Idol K-Pop Cowo", "Tebak Idol K-Pop Cewe", "Superheros", "Time Tables",
]);

export const curatedListName = (id: Category): string =>
  LISTED_BY_NAME.has(id) ? CATEGORY_METADATA[id].name : id;

// Hidden from new games, but retained in metadata for existing saved games.
export const UNAVAILABLE_CURATED_CATEGORIES = new Set<Category>([
  "Chicago tourist stuff", "States", "MLB Teams", "NFL Teams", "NHL Teams",
  "Thanksgiving", "Spirit Halloween Catalogue", "Airport Codes", "Fair foods",
  "Fast food chains", "Comedians", "Reality tv shows", "Brand slogans",
  "Holidays", "Broadway shows", "NBA Teams",
  "Top K-Pop All Time",
  "Famous people who died before turning 30", "Rom Coms", "Board games", "Books", "Garage", "Fridge", "Amusement Parks", "The Office", "Apps",
]);

export const listAvailableCuratedCategoryIds = (): Category[] =>
  (Object.keys(CATEGORY_METADATA) as Category[]).filter(
    (id) => !UNAVAILABLE_CURATED_CATEGORIES.has(id)
  );

export const listSelectableCategories = (
  community: Readonly<Record<string, CommunityCategory>> = {}
): Array<{ id: CategoryId; name: string; source: CategorySource }> => {
  const curated = listAvailableCuratedCategoryIds()
    .map((id) => ({ id: id as CategoryId, name: curatedListName(id), source: "curated" as const }))
    .sort((a, b) => a.name.localeCompare(b.name));

  const stored = Object.values(community).map((category) => ({
    id: storedCategoryKey(category.id),
    name: category.name,
    source: isDailyCategoryId(category.id)
      ? ("daily" as const)
      : ("community" as const),
  }));
  const byName = (a: { name: string }, b: { name: string }) =>
    a.name.localeCompare(b.name);

  const typeOrder = { Audio: 0, Image: 1, Text: 2, Community: 3 };
  // Keep empty snapshots resolvable for saved games, but never offer them for play.
  return [...stored, ...curated].filter(({ id }) =>
    (resolveCategory(id, community)?.examples.length ?? 0) > 0
  ).sort((a, b) =>
    typeOrder[categoryTypeLabel(a.id, community)] - typeOrder[categoryTypeLabel(b.id, community)] || byName(a, b)
  );
};

/** Display type without changing the underlying category ID. */
export const categoryTypeLabel = (
  id: CategoryId,
  stored: Readonly<Record<string, CommunityCategory>> = {}
): "Audio" | "Image" | "Text" | "Community" => {
  if (isDailyCategoryId(id)) return "Audio";
  if (isCommunityCategoryId(id)) return "Community";
  const category = resolveCategory(id, stored);
  const example = category?.examples[0];
  if (example && isAudioExample(example)) return "Audio";
  if (example && isTextExample(example)) return "Text";
  return "Image";
};

/**
 * What to print for a category key. Community ids are opaque, so fall back to
 * the stored name and only ever show the raw key when we've lost the category
 * entirely.
 */
export const categoryDisplayName = (
  id: CategoryId | undefined,
  community: Readonly<Record<string, CommunityCategory>> = {}
): string => {
  if (!id) return "";
  return resolveCategory(id, community)?.name ?? String(id);
};
