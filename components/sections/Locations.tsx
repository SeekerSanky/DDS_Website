import Link from "next/link";
import { MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { StudioMap } from "@/components/locations/StudioMap";
import { formatAddress, publishedLocations } from "@/lib/site-config";

/**
 * The studio network.
 *
 * Reads from `publishedLocations`, so a city appears here the moment its
 * address is confirmed and never before. See `published` in lib/site-config.ts.
 */
export function Locations() {
  if (publishedLocations.length === 0) return null;

  /*
   * The head office gets the map — it is the address most visitors are
   * deciding whether to drive to. Taken from `publishedLocations` rather than
   * the `headOffice` export so an unpublished head office can never put an
   * unconfirmed address on the homepage. StudioMap itself returns null
   * without coordinates, so this degrades twice over.
   */
  const mapped =
    publishedLocations.find((l) => l.isHeadOffice) ?? publishedLocations[0];

  return (
    <section className="border-t border-line py-20 md:py-28">
      <div className="container-page">
        <Reveal>
          <p className="label-eyebrow">Where to find us</p>
          <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink md:text-4xl">
            Come and see the materials in person.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted">
            Bring your floor plan. Open the hardware, hold the samples in
            daylight, and ask us the awkward questions face to face.
          </p>
        </Reveal>

        {/*
          The map sits BESIDE the cards, never inside one: each card is a
          <Link>, and an iframe nested in a link swallows the click and traps
          keyboard focus. Two columns also stop a single published studio from
          leaving half the row empty.
        */}
        <div className="mt-14 grid gap-10 md:grid-cols-12 md:gap-12">
          <ul className="grid content-start gap-10 md:col-span-5">
            {publishedLocations.map((location, i) => (
              <Reveal as="li" key={location.slug} delay={i * 0.06}>
                <Link
                  href={`/experience-centre/${location.slug}`}
                  className="group block border-t border-line pt-6"
                >
                  <p className="label-eyebrow flex items-center gap-2">
                    <MapPin
                      aria-hidden="true"
                      className="size-3.5 text-accent-soft"
                    />
                    {location.isHeadOffice ? "Head office" : "Studio"}
                  </p>

                  <h3 className="mt-4 font-display text-2xl text-ink transition-colors duration-200 group-hover:text-accent md:text-3xl">
                    {location.city}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {formatAddress(location)}
                  </p>

                  <p className="mt-2 text-sm text-ink-muted">
                    {location.hours.display}
                  </p>
                </Link>
              </Reveal>
            ))}
          </ul>

          {mapped?.geo && (
            <Reveal delay={0.06} className="md:col-span-7">
              <StudioMap location={mapped} headingLevel="h3" />
            </Reveal>
          )}
        </div>

        <Reveal className="mt-12">
          <ButtonLink href="/experience-centre" variant="outline">
            Plan a visit
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
