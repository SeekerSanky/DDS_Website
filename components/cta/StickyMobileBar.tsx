"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { PRIMARY_CTA } from "@/lib/site-config";
import { whatsappLink } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

/**
 * Persistent mobile conversion bar.
 *
 * Mobile is where most Instagram traffic lands, so the primary action is never
 * more than a thumb-reach away. Two actions only — one primary, one secondary.
 * Adding a third would dilute both.
 *
 * Hidden on /consultation: the visitor is already converting, and a duplicate
 * CTA there would only compete with the form.
 */
export function StickyMobileBar() {
  const pathname = usePathname();
  if (pathname?.startsWith("/consultation")) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-45 border-t border-line bg-bg/95 backdrop-blur-sm md:hidden">
      <div className="flex items-stretch gap-3 px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <Link
          href={PRIMARY_CTA.href}
          className="flex min-h-12 flex-1 items-center justify-center rounded-xs bg-cta-bg px-4 label-caps text-cta-ink transition-colors duration-200 active:bg-cta-bg-hover"
        >
          {PRIMARY_CTA.shortLabel}
        </Link>

        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent("whatsapp_click", { source: "sticky_bar" })}
          aria-label="Chat with us on WhatsApp"
          className="flex min-h-12 min-w-12 items-center justify-center rounded-xs border border-ink/20 text-ink transition-colors duration-200 active:border-accent-soft"
        >
          <WhatsAppIcon className="size-5" />
        </a>
      </div>
    </div>
  );
}
