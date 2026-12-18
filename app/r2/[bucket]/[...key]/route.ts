import { r2SourceUrl } from "@/lib/community/imageProxy";

/**
 * GET /r2/<bucket>/<key> -> the object at https://<bucket>.r2.dev/<key>.
 *
 * See lib/community/imageProxy.ts for why. Only r2.dev buckets and plain keys
 * are accepted, and only images are passed back.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ bucket: string; key: string[] }> }
) {
  const { bucket, key } = await params;
  const source = r2SourceUrl(bucket, key.join("/"));
  if (!source) return new Response("Not found", { status: 404 });

  let upstream: Response;
  try {
    upstream = await fetch(source, { signal: AbortSignal.timeout(15000) });
  } catch {
    return new Response("Image host unavailable", { status: 502 });
  }

  const type = upstream.headers.get("content-type") ?? "";
  if (!upstream.ok || !type.startsWith("image/")) {
    return new Response(null, { status: upstream.ok ? 404 : upstream.status });
  }

  const headers = new Headers({
    "Cache-Control": "public, max-age=31536000, immutable",
    "Content-Type": type,
  });
  const length = upstream.headers.get("content-length");
  if (length) headers.set("Content-Length", length);
  const etag = upstream.headers.get("etag");
  if (etag) headers.set("ETag", etag);

  return new Response(upstream.body, { headers });
}
