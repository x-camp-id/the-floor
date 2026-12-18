import { NextResponse, type NextRequest } from "next/server";

import {
  communityUpstreamUrl,
  routeCommunityRequest,
} from "@/lib/community/upstream";

/** Upstream response headers worth passing on. Never Set-Cookie. */
const FORWARDED_HEADERS = ["content-type", "cache-control", "etag", "last-modified"];

/**
 * Read-only community mirror -- see lib/community/upstream.ts. Without
 * COMMUNITY_UPSTREAM_URL this does nothing and our own routes answer.
 */
export async function proxy(request: NextRequest) {
  const upstream = communityUpstreamUrl();
  if (!upstream) return NextResponse.next();

  const { pathname, search } = request.nextUrl;
  const route = routeCommunityRequest(request.method, pathname, upstream);

  if (route.kind === "local") return NextResponse.next();
  if (route.kind === "respond") {
    return NextResponse.json(route.body, { status: route.status });
  }

  try {
    const response = await fetch(`${upstream}${pathname}${search}`, {
      cache: "no-store",
      // Deliberately no cookies: we only read the public view.
      headers: { accept: "application/json" },
      method: request.method,
    });

    const headers = new Headers();
    for (const name of FORWARDED_HEADERS) {
      const value = response.headers.get(name);
      if (value) headers.set(name, value);
    }
    return new NextResponse(response.body, { headers, status: response.status });
  } catch {
    return NextResponse.json(
      { error: `Couldn't reach the community pool at ${upstream}.` },
      { status: 502 }
    );
  }
}

export const config = {
  matcher: "/api/community/:path*",
};
