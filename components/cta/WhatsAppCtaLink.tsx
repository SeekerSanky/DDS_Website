"use client";

import { whatsappLink } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import { buttonClasses } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/utils";

interface Props {
  /**
   * What the visitor was looking at. Gets woven into the prefilled message, so
   * an enquiry arrives already telling you which project prompted it.
   */
  context?: string;
  /** Where on the page this was clicked — recorded against the event. */
  source: string;
  className?: string;
  label?: string;
  /** Defaults to the quieter outline treatment; the header uses `primary`. */
  variant?: "primary" | "outline" | "ghost";
  size?: "md" | "lg";
}

export function WhatsAppCtaLink({
  context,
  source,
  className,
  label = "Message on WhatsApp",
  variant = "outline",
  size = "lg",
}: Props) {
  return (
    <a
      href={whatsappLink(context)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_click", { source, context })}
      className={cn(buttonClasses({ variant, size }), className)}
    >
      <WhatsAppIcon className="size-4" />
      {label}
    </a>
  );
}
