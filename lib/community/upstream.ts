/**
 * Read-only mirror of another deployment's community pool.
 *
 * Set COMMUNITY_UPSTREAM_URL (e.g. https://the-floor-game.vercel.app) and this
 * deployment browses and plays that pool without a database or R2 bucket of
 * its own. Only reads go upstream, and they go without this browser's cookies:
 * votes, reports, drafts and admin actions belong to the upstream site, so a
 * mirror refuses them instead of writing into someone else's database.
 *
 * `proxy.ts` applies this; the decision itself is kept pure so it's testable.
 */

export const communityUpstreamUrl = (): string | undefined => {
  const value = process.env.COMMUNITY_UPSTREAM_URL?.trim().replace(/\/+$/, "");
  return value ? value : undefined;
};

export type UpstreamRoute =
  /** Fetch the same path and query from upstream. */
  | { kind: "upstream" }
  /** Answer here with this JSON. */
  | { body: unknown; kind: "respond"; status: number }
  /** Not a community concern -- let our own route handle it. */
  | { kind: "local" };

const ID = "[A-Za-z0-9_-]+";
const READABLE = [
  new RegExp("^/api/community/categories/?$"),
  new RegExp(`^/api/community/categories/${ID}/?$`),
];

export const readOnlyMessage = (upstream: string) =>
  `Community categories on this site are a read-only copy of ${upstream}. ` +
  `Create, vote and report there.`;

export function routeCommunityRequest(
  method: string,
  pathname: string,
  upstream: string
): UpstreamRoute {
  const isRead = method === "GET" || method === "HEAD";

  if (isRead && READABLE.some((pattern) => pattern.test(pathname))) {
    return { kind: "upstream" };
  }

  if (isRead && pathname.replace(/\/$/, "") === "/api/community/capabilities") {
    return {
      body: {
        aiSuggestions: false,
        readOnly: true,
        upstreamUrl: upstream,
        webImageSearch: false,
      },
      kind: "respond",
      status: 200,
    };
  }

  // Nothing here was made in this browser -- the upstream would know, but we
  // don't send it our cookies.
  if (isRead && pathname.replace(/\/$/, "") === "/api/community/mine") {
    return { body: { categories: [] }, kind: "respond", status: 200 };
  }

  // The cron job tidies this deployment's own storage, if it has any.
  if (pathname.startsWith("/api/community/cleanup")) return { kind: "local" };

  return {
    body: { error: readOnlyMessage(upstream) },
    kind: "respond",
    status: 403,
  };
}
