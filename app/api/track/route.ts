import { NextResponse } from "next/server";
import geoip from "geoip-lite";
import { recordVisit } from "@/lib/visits";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Visit counter, GDPR-friendly by design: the IP address is used only
// in-memory to resolve a country via a local database, then immediately
// discarded — it is never logged or stored anywhere. The visitor token is
// entirely optional and only ever present if the visitor explicitly
// accepted the cookie consent banner client-side; we never generate or
// require one here.
export async function POST(request: Request) {
  let path = "/";
  let token: string | null = null;
  try {
    const body = await request.json();
    if (typeof body?.path === "string") path = body.path.slice(0, 200);
    if (typeof body?.token === "string" && UUID_RE.test(body.token)) token = body.token;
  } catch {
    // ignore malformed body, fall back to defaults
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    request.headers.get("x-real-ip") ||
    null;

  const country = ip ? geoip.lookup(ip)?.country ?? null : null;

  try {
    recordVisit(path, country, token);
  } catch {
    // Never let analytics failures surface to the visitor.
  }

  return new NextResponse(null, { status: 204 });
}
