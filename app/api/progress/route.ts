import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import {
  isConfigured,
  loadServerProgress,
  saveServerProgress,
} from "@/lib/server-store";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isConfigured()) {
    return NextResponse.json({
      configured: false,
      data: null,
    });
  }
  const data = await loadServerProgress(session.user);
  return NextResponse.json({ configured: true, data });
}

export async function PUT(request: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isConfigured()) {
    return NextResponse.json(
      { configured: false, error: "Server storage not configured" },
      { status: 200 }
    );
  }
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }
  const ok = await saveServerProgress(session.user, body);
  return NextResponse.json({ configured: true, ok });
}
