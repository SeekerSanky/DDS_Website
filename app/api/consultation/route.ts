import { NextResponse } from "next/server";
import { POST as postLead } from "@/app/api/lead/route";

/**
 * Legacy consultation endpoint — kept as a thin forwarder.
 *
 * All intake now runs through /api/lead (see lib/lead-schema.ts). This route
 * survives so that anything already pointing here — a cached page mid-session,
 * a bookmarked integration — keeps delivering leads instead of 404ing. A lost
 * lead is the one failure mode this codebase is built to avoid.
 *
 * It injects the `source` discriminant the unified schema requires, then hands
 * off. Rate limiting, honeypot and delivery all happen downstream, once.
 */

export const runtime = "nodejs";

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const body =
    typeof payload === "object" && payload !== null
      ? { ...payload, source: "consultation" }
      : payload;

  // Rebuilt rather than forwarded directly: the original request's body stream
  // has already been consumed above, and the downstream handler reads it again.
  return postLead(
    new Request(request.url, {
      method: "POST",
      headers: request.headers,
      body: JSON.stringify(body),
    }),
  );
}
