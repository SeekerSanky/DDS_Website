import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/**
 * The studio logo lockup.
 *
 * TWO VARIANTS, swapped by theme.
 *
 *  /dds-logo.png       the artwork exactly as supplied — used on the ivory bar
 *  /dds-logo-dark.png  a reversed cut for the dark bar
 *
 * The reversed cut exists because the supplied artwork cannot survive on the
 * dark theme: its largest element measures #07343b against a #01212a bar, or
 * 1.25:1 — invisible. No blend mode fixes that; `screen` and `multiply` both
 * need the mark and the backdrop to differ in luminance, and here they are
 * near enough the same colour.
 *
 * What the reversed cut changes, and what it deliberately does not:
 *   blob      deep teal  -> #1F5C70, lifted until it reads as a shape
 *   house     crimson    -> #D47B7B, the same hue carried up into the light
 *   wordmark  grey       -> ivory
 *   monogram  gold       -> UNTOUCHED, it already reads at 7.9:1
 *   sage      pale green -> UNTOUCHED
 *
 * WCAG exempts logotypes from contrast minimums, so these values are chosen
 * for legibility and for keeping the mark recognisably itself, not to hit a
 * threshold.
 *
 * Both are rendered and one is hidden in CSS rather than picking in JS: the
 * server cannot know the visitor's theme, so choosing at render time would
 * either flash the wrong mark or break hydration.
 *
 * ⚠️  Replace both with proper light/dark exports from the studio's designer
 * when they exist. The dark cut here is derived, not authored.
 */
/**
 * The house mark on its own — the lockup with the wordmark cropped away.
 *
 * Used in the header, where the studio name is set as live text beside it.
 * Same two-variant swap as `Logo` below, for the same reason.
 */
export function LogoMark({
  className,
  priority = false,
  height = 56,
}: {
  className?: string;
  priority?: boolean;
  height?: number;
}) {
  // Cropped asset is 687×512 (ratio 1.3418).
  const width = Math.round(height * (687 / 512));
  const common = {
    width,
    height,
    priority,
    sizes: `${width * 2}px`,
    style: { height, width },
  };

  return (
    <span
      className={cn("relative block shrink-0 select-none", className)}
      style={{ height, width }}
    >
      <Image src="/dds-mark.png" alt="" aria-hidden="true" {...common} className="logo-on-light" />
      <Image
        src="/dds-mark-dark.png"
        alt=""
        aria-hidden="true"
        {...common}
        className="logo-on-dark absolute inset-0"
      />
    </span>
  );
}

export function Logo({
  className,
  priority = false,
  /** Rendered height in CSS pixels. Drives the width via the 803:652 ratio. */
  height = 56,
}: {
  className?: string;
  priority?: boolean;
  height?: number;
}) {
  // Native asset is 803×652 (ratio 1.2316). Keep that exactly to avoid distortion.
  const width = Math.round(height * (803 / 652));

  const common = {
    width,
    height,
    priority,
    // Let next/image serve AVIF/WebP at the actual display size. The 803px
    // source covers 2x everywhere it is used, so this only ever downscales.
    sizes: `${width * 2}px`,
    style: { height, width },
  };

  return (
    <span
      className={cn("relative block select-none", className)}
      style={{ height, width }}
    >
      <Image
        src="/dds-logo.png"
        alt={`${siteConfig.name} — ${siteConfig.tagline}`}
        {...common}
        className="logo-on-light"
      />
      <Image
        src="/dds-logo-dark.png"
        // Empty alt: the variant above already names the mark, and announcing
        // it twice would just be noise to a screen reader.
        alt=""
        aria-hidden="true"
        {...common}
        className="logo-on-dark absolute inset-0"
      />
    </span>
  );
}
