import { NextResponse } from "next/server";
import { episodes, season } from "@/content/episodes";

// Reads the query string, so it must run per request rather than at build time.
export const dynamic = "force-dynamic";

/**
 * GET /api/episodes
 * The season's episodes, optionally filtered with ?kind=story|talk.
 */
export function GET(request: Request) {
  const kind = new URL(request.url).searchParams.get("kind");
  if (kind && kind !== "story" && kind !== "talk") {
    return NextResponse.json(
      { ok: false, error: "unknown_kind", allowed: ["story", "talk"] },
      { status: 400 },
    );
  }

  const items = kind ? episodes.filter((episode) => episode.kind === kind) : episodes;
  return NextResponse.json(
    { season: season.label, state: season.state, count: items.length, episodes: items },
    { headers: { "Cache-Control": "public, max-age=300" } },
  );
}
