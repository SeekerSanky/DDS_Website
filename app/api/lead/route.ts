import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/lead-schema";
import { sendLeadEmail } from "@/lib/notify/email";
import {
  isWhatsAppAlertConfigured,
  sendWhatsAppAlert,
} from "@/lib/notify/whatsapp-alert";

/**
 * Unified lead intake — consultation, quote estimator and contact page.
 *
 * Delivery priority is deliberate: EMAIL IS THE SOURCE OF TRUTH. The WhatsApp
 * alert is a convenience layered on top, and its Meta template approval must
 * never be able to block a lead from reaching the studio. So email failing is
 * a 500; WhatsApp failing is a log line.
 *
 * The three sources share this route rather than each having their own so the
 * rate limiting, honeypot and delivery guarantees exist in exactly one place.
 */

export const runtime = "nodejs";

/**
 * In-memory rate limit: 5 submissions per IP per 10 minutes.
 *
 * NOTE: per-instance only, so it resets on redeploy and does not coordinate
 * across serverless instances. That is adequate against casual spam alongside
 * the honeypot. If this site ever attracts targeted abuse, move to Upstash
 * Redis — the interface here stays the same.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);

  // Opportunistic cleanup so the map cannot grow without bound.
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }

  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again shortly." },
      { status: 429 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Re-validated server-side. The client checks the same schema, but anything
  // arriving over the wire is untrusted.
  const parsed = leadSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form and try again." },
      { status: 400 },
    );
  }

  const lead = parsed.data;

  // Honeypot tripped. Return 200 so the bot believes it succeeded and does not
  // retry with a different strategy.
  if (lead.company) {
    console.warn(`[lead:${lead.source}] honeypot triggered`, { ip });
    return NextResponse.json({ ok: true });
  }

  try {
    await sendLeadEmail(lead);
  } catch (error) {
    // The only genuinely fatal case: the studio would never learn about this
    // lead. Log the full payload so it can be recovered from logs manually.
    console.error(`[lead:${lead.source}] EMAIL FAILED — lead at risk`, {
      error,
      lead,
    });
    return NextResponse.json(
      {
        error:
          "We could not send that just now. Please message us on WhatsApp and we will pick it up straight away.",
      },
      { status: 500 },
    );
  }

  if (isWhatsAppAlertConfigured()) {
    try {
      await sendWhatsAppAlert(lead);
    } catch (error) {
      // Non-fatal by design — the lead is already delivered by email.
      console.error(`[lead:${lead.source}] WhatsApp alert failed`, error);
    }
  }

  return NextResponse.json({ ok: true });
}
