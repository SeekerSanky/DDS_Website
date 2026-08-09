import { MapPin } from "lucide-react";
import type { StudioLocation } from "@/lib/site-config";
import { formatAddress } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/**
 * An embedded Google map of one studio.
 *
 * Two deliberate choices:
 *
 *  - **No API key.** `maps.google.com/…&output=embed` is the keyless embed
 *    endpoint. The documented Embed API alternative needs a billed key in
 *    `NEXT_PUBLIC_*`, i.e. a key shipped to every browser, for a plain pin on
 *    a plain map. Not worth the key rotation problem.
 *
 *  - **Coordinates, not the address string.** `q=<lat>,<lng>` drops the pin
 *    exactly where the JSON-LD says the studio is. Passing the address instead
 *    would re-geocode it on Google's side, and Nagondanahalli street numbers
 *    are the kind of input that resolves a few hundred metres off.
 *
 * Renders nothing without `geo` — the Hyderabad entry has no coordinates yet,
 * and a map centred on the middle of the ocean is worse than no map. See the
 * `published` gate in lib/site-config.ts for the same reasoning.
 *
 * Note this is a real third-party iframe, not a facade like VideoFacade: the
 * whole point is that the visitor sees where the studio is without asking.
 * `loading="lazy"` keeps it off the critical path — it sits well below the
 * fold on every page that uses it, so nothing loads from Google until the
 * visitor scrolls near it.
 */
export function StudioMap({
  location,
  headingLevel: Heading,
  className,
}: {
  location: StudioLocation;
  /**
   * Required, not defaulted: the right level depends on what the map is
   * nested under. On the experience-centre page it is a peer of Address and
   * Hours (h2); on the homepage it sits inside a section that already owns an
   * h2, so it has to step down to h3.
   */
  headingLevel: "h2" | "h3";
  className?: string;
}) {
  if (!location.geo) return null;

  const { latitude, longitude } = location.geo;
  const center = `${latitude},${longitude}`;
  const src = `https://maps.google.com/maps?q=${encodeURIComponent(
    center,
  )}&z=16&hl=en&output=embed`;

  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-4">
        <Heading className="label-eyebrow">Find us</Heading>

        {location.mapUrl && (
          <a
            href={location.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 label-caps text-ink-muted transition-colors hover:text-accent"
          >
            <MapPin className="size-3.5" aria-hidden="true" />
            Directions
          </a>
        )}
      </div>

      {/* The border keeps a bright Google tile from floating unframed on the
          dark ground. Height is fixed by ratio so the embed costs no CLS. */}
      <div
        className={cn(
          "mt-5 aspect-4/3 w-full overflow-hidden border border-line bg-surface",
          "sm:aspect-video md:aspect-21/9",
        )}
      >
        <iframe
          src={src}
          title={`Map showing ${location.city} experience centre — ${formatAddress(
            location,
          )}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="size-full border-0"
        />
      </div>
    </div>
  );
}
