/**
 * Is this picture a light shape on a transparent background -- a white logo,
 * say -- that would disappear on the game's white board?
 *
 * `rgba` is raw canvas pixel data. Only pixels that are actually drawn count;
 * a picture qualifies when nearly all of them are near-white *and* a fair part
 * of it is see-through. A photo with a white backdrop isn't transparent, so it never
 * qualifies -- it already looks right on white.
 */
export const isLightOnTransparent = (rgba: ArrayLike<number>): boolean => {
  let drawn = 0;
  let light = 0;
  let clear = 0;
  for (let i = 0; i + 3 < rgba.length; i += 4) {
    if (rgba[i + 3] < 128) {
      clear++;
      continue;
    }
    drawn++;
    // Near-white or light grey; bright colours like yellow still show on white.
    if (Math.min(rgba[i], rgba[i + 1], rgba[i + 2]) >= 200) light++;
  }
  const total = drawn + clear;
  // 95%: a logo sitting on its own white disc (most team logos) is still a
  // tenth coloured and looks fine on white; a white logo is white throughout.
  return drawn > 0 && light / drawn > 0.95 && clear / total > 0.05;
};

/**
 * Hosts the server will fetch a picture from to check it: community images
 * live in public R2 buckets, which don't send CORS headers, so the browser
 * can't read their pixels itself. Anything else is refused -- this must not
 * become a way to make the server fetch arbitrary URLs.
 */
export const isToneCheckableUrl = (
  src: string,
  extraHosts: readonly string[] = []
): boolean => {
  let url: URL;
  try {
    url = new URL(src);
  } catch {
    return false;
  }
  if (url.protocol !== "https:") return false;
  const host = url.hostname.toLowerCase();
  return host.endsWith(".r2.dev") || extraHosts.includes(host);
};
