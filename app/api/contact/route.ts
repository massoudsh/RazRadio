import { NextResponse } from "next/server";
import { allowAttempt, canSave, recordSaved, saveSubmission } from "@/lib/submissions";
import { validateContact } from "@/lib/validate-contact";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 16 * 1024;

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "local";
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json(
      { ok: false, errors: [{ field: "form", message: "درخواست باید JSON باشد." }] },
      { status: 415 },
    );
  }

  const declared = Number(request.headers.get("content-length") ?? 0);
  if (declared > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, errors: [{ field: "form", message: "متن ارسالی بیش از حد بزرگ است." }] },
      { status: 413 },
    );
  }

  const key = clientKey(request);
  if (!allowAttempt(key)) {
    return NextResponse.json(
      {
        ok: false,
        errors: [{ field: "form", message: "درخواست‌های زیادی فرستاده شد. کمی بعد دوباره تلاش کن." }],
      },
      { status: 429, headers: { "Retry-After": "600" } },
    );
  }

  let body: unknown;
  try {
    const text = await request.text();
    if (Buffer.byteLength(text, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, errors: [{ field: "form", message: "متن ارسالی بیش از حد بزرگ است." }] },
        { status: 413 },
      );
    }
    body = JSON.parse(text);
  } catch {
    return NextResponse.json(
      { ok: false, errors: [{ field: "form", message: "درخواست خوانده نشد." }] },
      { status: 400 },
    );
  }

  const { data, errors } = validateContact(body);
  if (!data) return NextResponse.json({ ok: false, errors }, { status: 422 });

  if (!canSave(key)) {
    return NextResponse.json(
      {
        ok: false,
        errors: [{ field: "form", message: "چند پیام پشت سر هم فرستادی. کمی بعد دوباره تلاش کن." }],
      },
      { status: 429, headers: { "Retry-After": "600" } },
    );
  }

  try {
    const saved = await saveSubmission(data);
    recordSaved(key);
    return NextResponse.json({ ok: true, id: saved.id, receivedAt: saved.createdAt }, { status: 201 });
  } catch (error) {
    console.error("contact submission failed", error);
    return NextResponse.json(
      {
        ok: false,
        errors: [
          {
            field: "form",
            message: "پیام ذخیره نشد. لطفاً کمی بعد دوباره تلاش کن یا مستقیم ایمیل بزن.",
          },
        ],
      },
      { status: 500 },
    );
  }
}

export function GET() {
  return NextResponse.json(
    { ok: false, error: "method_not_allowed" },
    { status: 405, headers: { Allow: "POST" } },
  );
}
