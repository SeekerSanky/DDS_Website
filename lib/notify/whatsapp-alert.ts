import { type Lead, sourceLabel } from "@/lib/lead-schema";

/**
 * Owner alert over the WhatsApp Cloud API.
 *
 * IMPORTANT — why this needs a template.
 * A business-initiated WhatsApp message (one not sent inside a 24-hour reply
 * window) can only be a pre-approved template. Free-form text is rejected.
 * That approval is a Meta process, so this notifier is deliberately kept
 * OPTIONAL: if it is not configured, or if it fails, the lead is already safe
 * in your inbox by email.
 *
 * SETUP
 *  1. Meta Business account → WhatsApp → API setup
 *  2. Create a UTILITY template named `new_consultation_lead` with 4 body
 *     variables: {{1}} name, {{2}} phone, {{3}} locality, {{4}} scope
 *  3. Set WHATSAPP_PHONE_NUMBER_ID, WHATSAPP_ACCESS_TOKEN, WHATSAPP_ALERT_TO
 */

const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
const alertTo = process.env.WHATSAPP_ALERT_TO;
const templateName = process.env.WHATSAPP_TEMPLATE_NAME ?? "new_consultation_lead";

export function isWhatsAppAlertConfigured(): boolean {
  return Boolean(phoneNumberId && accessToken && alertTo);
}

/**
 * The 4th template variable is the lead's "scope" for a consultation. The
 * other two intake paths have no such field, so each supplies the most useful
 * equivalent — the template shape is fixed by Meta approval and cannot vary
 * per source.
 */
function scopeSlot(lead: Lead): string {
  switch (lead.source) {
    case "consultation":
      return lead.scope;
    case "quote":
      return `${lead.size} · ${lead.estimateDisplay}`;
    case "contact":
      return lead.subject || sourceLabel.contact;
  }
}

function localitySlot(lead: Lead): string {
  switch (lead.source) {
    case "consultation":
      return lead.locality;
    case "quote":
      return lead.locality || lead.city || "—";
    case "contact":
      return lead.city || "—";
  }
}

export async function sendWhatsAppAlert(lead: Lead): Promise<void> {
  if (!isWhatsAppAlertConfigured()) {
    throw new Error("WhatsApp alerts not configured");
  }

  const res = await fetch(
    `https://graph.facebook.com/v21.0/${phoneNumberId}/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: alertTo,
        type: "template",
        template: {
          name: templateName,
          language: { code: "en" },
          components: [
            {
              type: "body",
              parameters: [
                { type: "text", text: lead.name },
                { type: "text", text: lead.phone },
                { type: "text", text: localitySlot(lead) },
                { type: "text", text: scopeSlot(lead) },
              ],
            },
          ],
        },
      }),
    },
  );

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`WhatsApp API ${res.status}: ${body.slice(0, 300)}`);
  }
}
