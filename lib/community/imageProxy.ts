/**
 * Community pictures live in a public R2 bucket at `pub-<id>.r2.dev`. Some
 * networks and ad-block lists block r2.dev outright -- whole categories then
 * show as broken images -- so the browser is pointed at our own domain instead
 * (`/r2/<bucket>/<key>`) and the server fetches from R2. Behind Cloudflare the
 * responses are cached at the edge; the objects never change under a key.
 */

export const R2_PROXY_PREFIX = "/r2/";

const R2_URL = /^https:\/\/(pub-[0-9a-f]{32})\.r2\.dev\/(.+)$/i;
const BUCKET = /^pub-[0-9a-f]{32}$/i;
/** Object keys as the app writes them: no dot-segments, no query. */
const KEY = /^(?!.*(?:^|\/)\.\.?(?:\/|$))[A-Za-z0-9._\-/]+$/;

/** Same picture, through our domain if it's on r2.dev; anything else as-is. */
export const proxiedImageUrl = (url: string): string => {
  const match = R2_URL.exec(url);
  if (!match || !KEY.test(match[2])) return url;
  return `${R2_PROXY_PREFIX}${match[1].toLowerCase()}/${match[2]}`;
};

/** The r2.dev URL behind `/r2/<bucket>/<key>`, or undefined if it isn't one. */
export const r2SourceUrl = (bucket: string, key: string): string | undefined =>
  BUCKET.test(bucket) && KEY.test(key)
    ? `https://${bucket.toLowerCase()}.r2.dev/${key}`
    : undefined;
