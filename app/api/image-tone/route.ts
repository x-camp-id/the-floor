import sharp from "sharp";

import { isLightOnTransparent, isToneCheckableUrl } from "@/lib/imageTone";

/**
 * GET /api/image-tone?src=<url> -> { light: boolean }
 *
 * Whether a community picture is a light shape on transparency (a white logo)
 * that would vanish on the game's white board. The browser does this check
 * itself for same-origin pictures; community ones sit on R2 without CORS, so
 * it asks here instead. Only R2 hosts are fetched, small files only, and each
 * answer is cached -- a picture never changes under the same URL.
 */

const MAX_BYTES = 5 * 1024 * 1024;
const SAMPLE = 48;
const memo = new Map<string, boolean>();

const extraHosts = (): string[] => {
  const base = process.env.R2_PUBLIC_BASE_URL?.trim();
  if (!base) return [];
  try {
    return [new URL(base).hostname.toLowerCase()];
  } catch {
    return [];
  }
};

const answer = (light: boolean) =>
  Response.json(
    { light },
    { headers: { "Cache-Control": "public, max-age=86400, s-maxage=604800" } }
  );

export async function GET(request: Request) {
  const src = new URL(request.url).searchParams.get("src") ?? "";
  if (!isToneCheckableUrl(src, extraHosts())) {
    return Response.json({ error: "Unsupported image host" }, { status: 400 });
  }

  const known = memo.get(src);
  if (known !== undefined) return answer(known);

  try {
    const response = await fetch(src, { signal: AbortSignal.timeout(8000) });
    const length = Number(response.headers.get("content-length") ?? 0);
    if (!response.ok || length > MAX_BYTES) return answer(false);

    const bytes = Buffer.from(await response.arrayBuffer());
    if (bytes.length > MAX_BYTES) return answer(false);

    const { data } = await sharp(bytes)
      .resize(SAMPLE, SAMPLE, { fit: "fill" })
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    const light = isLightOnTransparent(data);

    if (memo.size > 5000) memo.clear();
    memo.set(src, light);
    return answer(light);
  } catch {
    // Unreadable picture: say "not light", the board stays white as before.
    return answer(false);
  }
}
