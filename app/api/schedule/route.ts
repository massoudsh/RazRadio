import { NextResponse } from "next/server";
import { schedule } from "@/content/schedule";

// Reads the query string, so it must run per request rather than at build time.
export const dynamic = "force-dynamic";

/**
 * GET /api/schedule
 * The weekly programme, optionally narrowed with ?day=fri.
 */
export function GET(request: Request) {
  const day = new URL(request.url).searchParams.get("day");
  if (!day) {
    return NextResponse.json(
      { season: schedule.season, phase: schedule.phase, timezone: schedule.timezone, days: schedule.days },
      { headers: { "Cache-Control": "public, max-age=300" } },
    );
  }

  const match = schedule.days.find((item) => item.id === day);
  if (!match) {
    return NextResponse.json(
      { ok: false, error: "unknown_day", allowed: schedule.days.map((item) => item.id) },
      { status: 404 },
    );
  }

  return NextResponse.json(match, { headers: { "Cache-Control": "public, max-age=300" } });
}
