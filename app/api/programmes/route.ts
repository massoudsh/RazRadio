import { NextResponse } from "next/server";
import { programmeList } from "@/content/programmes";

// Reads the query string, so it must run per request rather than at build time.
export const dynamic = "force-dynamic";

/**
 * GET /api/programmes
 * The twelve ideas from the planning sheet.
 * ?scheduled=true returns only those the sheet gave an hour to.
 */
export function GET(request: Request) {
  const scheduled = new URL(request.url).searchParams.get("scheduled");

  let items = programmeList.programmes;
  if (scheduled === "true") items = items.filter((programme) => programme.slot);
  else if (scheduled === "false") items = items.filter((programme) => !programme.slot);
  else if (scheduled !== null) {
    return NextResponse.json(
      { ok: false, error: "bad_filter", allowed: ["true", "false"] },
      { status: 400 },
    );
  }

  return NextResponse.json(
    {
      title: programmeList.title,
      note: programmeList.note,
      count: items.length,
      programmes: items,
    },
    { headers: { "Cache-Control": "public, max-age=300" } },
  );
}
