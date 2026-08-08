import { siteConfig } from "./site-config";

/**
 * Build a WhatsApp click-to-chat link.
 *
 * Uses wa.me, which needs no API, no token, and no approval — it works on
 * desktop (WhatsApp Web) and both mobile platforms.
 *
 * @param context Optional detail about where the user clicked from. This gets
 *   woven into the prefilled message so you know what they were looking at
 *   before they type a word.
 */
export function whatsappLink(context?: string): string {
  const message = context
    ? `Hi ${siteConfig.name}, I'd like to book a free consultation. I was looking at ${context} on your website.`
    : `Hi ${siteConfig.name}, I'd like to book a free consultation.`;

  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}
