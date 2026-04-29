import { NextResponse } from "next/server";
import { setSession, verifyCredentials } from "@/lib/auth";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body.name !== "string" || typeof body.password !== "string") {
    return NextResponse.json(
      { error: "Date de autentificare lipsă" },
      { status: 400 }
    );
  }

  const ok = verifyCredentials(body.name, body.password);
  if (!ok) {
    return NextResponse.json(
      { error: "Parola noastră nu pare corectă" },
      { status: 401 }
    );
  }

  await setSession({ user: body.name, loggedInAt: Date.now() });
  return NextResponse.json({ ok: true, user: body.name });
}
