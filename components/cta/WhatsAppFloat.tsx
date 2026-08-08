"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { whatsappLink } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/utils";

/**
 * Floating WhatsApp entry point.
 *
 * Appears only after 40% scroll depth — deliberately not on load. An immediate
 * pop-up reads as cheap and undercuts a premium brand; earning the prompt with
 * some engagement first does not.
 *
 * Hidden on /consultation, where a competing CTA would only leak conversions
 * out of a form the visitor has already started.
 */
export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.body.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      setVisible(window.scrollY / scrollable > 0.4);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (pathname?.startsWith("/consultation")) return null;

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_click", { source: "float" })}
      aria-label="Chat with us on WhatsApp"
      tabIndex={visible ? undefined : -1}
      aria-hidden={!visible}
      className={cn(
        // bottom-24 on mobile clears the sticky conversion bar
        "fixed bottom-24 right-5 z-40 flex size-13 items-center justify-center rounded-full md:bottom-8 md:right-8",
        "bg-[#25D366] text-white shadow-lg shadow-ink/15",
        "transition-all duration-500 ease-[var(--ease-calm)] hover:scale-105",
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
