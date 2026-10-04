import { NextResponse } from "next/server";
import { recordEvent, recordPageView } from "@/lib/activity";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (!body || typeof body !== "object") {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  const row = body as { kind?: unknown; path?: unknown; name?: unknown; detail?: unknown };
  if (row.kind === "page" && typeof row.path === "string") {
    const saved = await recordPageView(row.path);
    return NextResponse.json({ ok: saved }, { status: saved ? 200 : 400 });
  }
  if (row.kind === "event" && typeof row.name === "string") {
    const detail = typeof row.detail === "string" ? row.detail : undefined;
    const saved = await recordEvent(row.name, detail);
    return NextResponse.json({ ok: saved }, { status: saved ? 200 : 400 });
  }
  return NextResponse.json({ ok: false }, { status: 400 });
}
