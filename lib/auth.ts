import { cookies } from "next/headers";

export const SESSION_COOKIE = "carmelica_session";
export const ALLOWED_USER = "Carmelica";
// Password is the date we met (Damian + Carmelica): 31 May 2025.
export const PASSWORD = "31052025";

export type Session = {
  user: string;
  loggedInAt: number;
};

function encode(s: Session) {
  return Buffer.from(JSON.stringify(s)).toString("base64url");
}

function decode(value: string): Session | null {
  try {
    const json = Buffer.from(value, "base64url").toString("utf-8");
    const parsed = JSON.parse(json);
    if (parsed && typeof parsed.user === "string") return parsed;
    return null;
  } catch {
    return null;
  }
}

export async function getSession(): Promise<Session | null> {
  const store = await cookies();
  const cookie = store.get(SESSION_COOKIE);
  if (!cookie) return null;
  return decode(cookie.value);
}

export async function setSession(s: Session) {
  const store = await cookies();
  store.set(SESSION_COOKIE, encode(s), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });
}

export async function clearSession() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

/** Normalize date input like "31/05/2025", "31-05-2025", "31 05 2025" → "31052025". */
export function normalizePassword(raw: string) {
  return raw.replace(/[^\d]/g, "");
}

export function verifyCredentials(name: string, rawPassword: string) {
  return name === ALLOWED_USER && normalizePassword(rawPassword) === PASSWORD;
}
