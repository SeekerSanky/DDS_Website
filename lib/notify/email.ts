import { Resend } from "resend";
import { type Lead, sourceLabel } from "@/lib/lead-schema";
import { siteConfig } from "@/lib/site-config";

/**
 * Lead delivery by email.
 *
 * SETUP
 *  1. Create an account at https://resend.com
 *  2. Verify your sending domain (required — unverified domains land in spam)
 *  3. Set RESEND_API_KEY, LEAD_FROM_EMAIL and LEAD_TO_EMAIL
 */

const apiKey = process.env.RESEND_API_KEY;
const from = process.env.LEAD_FROM_EMAIL;
const to = process.env.LEAD_TO_EMAIL ?? siteConfig.contact.email;

/** Where the lead came from, in the subject line, so the inbox is triageable. */
function subjectFor(lead: Lead): string {
  const where = leadContext(lead);
  return `${sourceLabel[lead.source]} — ${lead.name}${where ? `, ${where}` : ""}`;
}

/** The most useful single locator for this lead, whatever its source. */
function leadContext(lead: Lead): string {
  switch (lead.source) {
    case "consultation":
      return lead.locality;
    case "quote":
      return lead.locality || lead.city || "";
    case "contact":
      return lead.city || "";
  }
}

export async function sendLeadEmail(lead: Lead): Promise<void> {
  if (!apiKey || !from) {
    throw new Error(
      "Email not configured — set RESEND_API_KEY and LEAD_FROM_EMAIL",
    );
  }

  const resend = new Resend(apiKey);

  const { error } = await resend.emails.send({
    from,
    to,
    subject: subjectFor(lead),
    // Reply-To is the lead's own address, so hitting reply in your inbox
    // actually reaches them.
    replyTo: lead.email || undefined,
    text: asPlainText(lead),
    html: asHtml(lead),
  });

  if (error) throw new Error(error.message);
}

/** Fields every lead has, shown first in the email. */
function contactRows(lead: Lead): [string, string][] {
  return [
    ["Name", lead.name],
    ["Phone", lead.phone],
    ["WhatsApp OK", lead.whatsappOptIn ? "Yes" : "No"],
    ["Email", lead.email || "—"],
  ];
}

/**
 * Campaign rows, appended last so they never push the phone number down the
 * email. Omitted entirely for organic traffic rather than printing a column of
 * dashes — an enquiry with no campaign is the normal case, not a gap.
 */
function attributionRows(lead: Lead): [string, string][] {
  const a = lead.attribution;
  if (!a) return [];

  const pairs: [string, string | undefined][] = [
    ["Campaign", a.campaign],
    ["Ad source", a.source],
    ["Medium", a.medium],
    ["Ad content", a.content],
    ["Keyword", a.term],
    ["Landed on", a.landingPath],
    ["Referrer", a.referrer],
    // Presence alone is the useful signal: it means the click came from Meta.
    ["Meta click ID", a.fbclid ? "Yes" : undefined],
    ["Google click ID", a.gclid ? "Yes" : undefined],
  ];

  return pairs.filter((pair): pair is [string, string] => Boolean(pair[1]));
}

function rows(lead: Lead): [string, string][] {
  return [...baseRows(lead), ...attributionRows(lead)];
}

function baseRows(lead: Lead): [string, string][] {
  switch (lead.source) {
    case "consultation":
      return [
        ...contactRows(lead),
        ["Property", lead.propertyType],
        ["Locality", lead.locality],
        ["Carpet area", lead.carpetArea || "—"],
        ["Scope", lead.scope],
        ["Timeline", lead.timeline],
        ["Budget", lead.budget ?? "Not shared"],
        ["Message", lead.message || "—"],
      ];

    case "quote":
      return [
        ...contactRows(lead),
        ["Home size", lead.size],
        ["Scope", lead.scope],
        ["Finish level", lead.tier],
        ["City", lead.city || "—"],
        ["Locality", lead.locality || "—"],
        // The exact range the visitor saw. Keep this — it is the record of
        // what the site told them before they picked up the phone.
        ["Range shown", lead.estimateDisplay],
        ["Message", lead.message || "—"],
      ];

    case "contact":
      return [
        ...contactRows(lead),
        ["Subject", lead.subject || "—"],
        ["City", lead.city || "—"],
        ["Message", lead.message || "—"],
      ];
  }
}

function asPlainText(lead: Lead): string {
  return [
    sourceLabel[lead.source],
    "",
    ...rows(lead).map(([k, v]) => `${k}: ${v}`),
    "",
    `Reply on WhatsApp: https://wa.me/${lead.phone.replace(/\D/g, "").slice(-10).padStart(12, "91")}`,
  ].join("\n");
}

function asHtml(lead: Lead): string {
  const cells = rows(lead)
    .map(
      ([k, v]) =>
        `<tr>
          <td style="padding:8px 16px 8px 0;color:#6b6157;font-size:13px;white-space:nowrap;vertical-align:top">${k}</td>
          <td style="padding:8px 0;color:#1c1917;font-size:14px">${escapeHtml(v)}</td>
        </tr>`,
    )
    .join("");

  return `<div style="font-family:system-ui,sans-serif;background:#faf7f4;padding:32px">
    <div style="max-width:560px;margin:0 auto;background:#fff;padding:32px;border:1px solid #e5ddd3">
      <p style="margin:0 0 4px;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#7d6140">${escapeHtml(sourceLabel[lead.source])}</p>
      <h1 style="margin:0 0 24px;font-size:22px;color:#1c1917">${escapeHtml(lead.name)}${
        leadContext(lead) ? ` — ${escapeHtml(leadContext(lead))}` : ""
      }</h1>
      <table style="border-collapse:collapse;width:100%">${cells}</table>
    </div>
  </div>`;
}

/** Lead data is user input and goes straight into an HTML email — escape it. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
