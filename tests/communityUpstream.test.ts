import { afterEach, describe, expect, it, vi } from "vitest";

import {
  communityUpstreamUrl,
  routeCommunityRequest,
} from "../lib/community/upstream";

const UP = "https://the-floor-game.vercel.app";
const route = (method: string, path: string) =>
  routeCommunityRequest(method, path, UP);

describe("read-only community mirror", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("is off unless COMMUNITY_UPSTREAM_URL is set, and trims slashes", () => {
    vi.stubEnv("COMMUNITY_UPSTREAM_URL", "");
    expect(communityUpstreamUrl()).toBeUndefined();
    vi.stubEnv("COMMUNITY_UPSTREAM_URL", ` ${UP}// `);
    expect(communityUpstreamUrl()).toBe(UP);
  });

  it("sends listing and single-category reads upstream", () => {
    expect(route("GET", "/api/community/categories")).toEqual({ kind: "upstream" });
    expect(route("GET", "/api/community/categories/1c8162de52094507")).toEqual({
      kind: "upstream",
    });
  });

  it("refuses every write, including on readable paths", () => {
    for (const [method, path] of [
      ["POST", "/api/community/categories"],
      ["PATCH", "/api/community/categories/abc"],
      ["DELETE", "/api/community/categories/abc"],
      ["POST", "/api/community/categories/abc/vote"],
      ["POST", "/api/community/categories/abc/report"],
      ["POST", "/api/community/categories/abc/images"],
      ["POST", "/api/community/suggest"],
    ]) {
      expect(route(method, path)).toMatchObject({ kind: "respond", status: 403 });
    }
  });

  it("refuses admin reads and sub-resources rather than proxying them", () => {
    expect(route("GET", "/api/community/admin/categories")).toMatchObject({ status: 403 });
    expect(route("GET", "/api/community/admin/session")).toMatchObject({ status: 403 });
  });

  it("answers capabilities and mine locally", () => {
    expect(route("GET", "/api/community/capabilities")).toEqual({
      body: {
        aiSuggestions: false,
        readOnly: true,
        upstreamUrl: UP,
        webImageSearch: false,
      },
      kind: "respond",
      status: 200,
    });
    expect(route("GET", "/api/community/mine")).toEqual({
      body: { categories: [] },
      kind: "respond",
      status: 200,
    });
  });

  it("leaves the cleanup cron to this deployment", () => {
    expect(route("GET", "/api/community/cleanup")).toEqual({ kind: "local" });
  });
});
