import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { StudioMap } from "@/components/locations/StudioMap";
import { StudioVideo } from "@/components/locations/StudioVideo";
import { WhatsAppCtaLink } from "@/components/cta/WhatsAppCtaLink";
import { formatAddress, siteConfig, type StudioLocation } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/** Why a visit is worth the trip — the same argument at every studio. */
const reasonsToVisit = [
  {
    title: "Materials in daylight",
    body: "Veneers, laminates and stone look different on a screen than they do on a board in your hand. Here you can see and feel the actual samples.",
  },
  {
    title: "Hardware you can open and close",
    body: "Hinges and drawer channels are the parts that fail first. Try them yourself rather than taking a brand name on trust.",
  },
  {
    title: "Full-scale built units",
    body: "Standing in front of a finished kitchen run tells you more about height and reach than any drawing can.",
  },
  {
    title: "An unhurried conversation",
    body: "No queue, no pitch. Bring your floor plan and we will talk through it properly.",
  },
];

/**
 * The argument for coming in person.
 *
 * Rendered beside the film when a studio has one, and as its own full-width
 * band when it does not — hence the two column treatments. Kept in one place
 * so the two never drift apart.
 */
function WhyVisit({ beside = false }: { beside?: boolean }) {
  return (
    <>
      <Reveal>
        <p className="label-eyebrow">Why visit</p>
        <h2
          className={cn(
            "mt-5 font-display leading-tight text-ink",
            beside ? "text-2xl md:text-3xl" : "max-w-2xl text-3xl md:text-4xl",
          )}
        >
          An hour here saves a great deal of second-guessing later.
        </h2>
      </Reveal>

      <ul
        className={cn(
          "grid",
          beside ? "mt-10 gap-8" : "mt-14 gap-10 md:grid-cols-2 md:gap-x-14",
        )}
      >
        {reasonsToVisit.map((reason, i) => (
          <Reveal as="li" key={reason.title} delay={(i % 2) * 0.06}>
            <div className="border-t border-line pt-6">
              <h3 className="font-display text-xl text-ink">{reason.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {reason.body}
              </p>
            </div>
          </Reveal>
        ))}
      </ul>
    </>
  );
}

/**
 * One studio, in full.
 *
 * Shared by the /experience-centre index (for a single published studio) and
 * by each /experience-centre/[city] page, so the two can never describe the
 * same studio differently.
 */
export function LocationDetail({ location }: { location: StudioLocation }) {
  const address = formatAddress(location);

  return (
    <>
      <section className="container-page pb-20 md:pb-28">
        {location.video && (
          <div className="mb-16 border-b border-line pb-16 md:mb-20 md:pb-20">
            {/* Sits where the page intro used to, so the film is introduced
                before it is played rather than captioned after the fact. */}
            <Reveal className="max-w-xl">
              <p className="label-eyebrow">{location.video.eyebrow}</p>
              <h2 className="mt-5 font-display text-3xl leading-tight text-ink md:text-4xl">
                {location.video.heading}
              </h2>
              <p className="mt-6 text-base leading-relaxed text-ink-muted">
                {location.video.body}
              </p>
            </Reveal>

            <StudioVideo video={location.video} className="mt-14 md:mt-16">
              <WhyVisit beside />
            </StudioVideo>
          </div>
        )}

        <div className="grid gap-12 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-5">
            <h2 className="label-eyebrow">Address</h2>
            <p className="mt-4 text-base leading-relaxed text-ink">
              {address || "Address to be confirmed."}
            </p>

            {location.mapUrl && (
              <a
                href={location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center border-b border-accent-soft pb-0.5 label-caps text-ink transition-colors hover:text-accent"
              >
                Open in maps
              </a>
            )}
          </Reveal>

          <Reveal delay={0.06} className="md:col-span-4">
            <h2 className="label-eyebrow">Hours</h2>
            <p className="mt-4 text-base text-ink">{location.hours.display}</p>
            <p className="mt-1 text-sm text-ink-muted">Closed Sunday</p>

            <h2 className="label-eyebrow mt-8 block">Languages</h2>
            <p className="mt-4 text-base text-ink">
              {siteConfig.languages.join(" · ")}
            </p>
          </Reveal>

          <Reveal delay={0.12} className="md:col-span-3">
            <h2 className="label-eyebrow">Get in touch</h2>
            <a
              href={`tel:${location.phone}`}
              className="mt-4 block min-h-11 text-base text-ink transition-colors hover:text-accent"
            >
              {location.phoneDisplay}
            </a>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="block min-h-11 text-sm text-ink-muted transition-colors hover:text-ink"
            >
              {siteConfig.contact.email}
            </a>
          </Reveal>
        </div>

        {/* Guarded on the same field StudioMap guards on, so a studio without
            coordinates gets no map AND no empty spacer where one would be. */}
        {location.geo && (
          <Reveal delay={0.06} className="mt-16">
            <StudioMap location={location} headingLevel="h2" />
          </Reveal>
        )}

        <Reveal className="mt-14 flex flex-col gap-3 border-t border-line pt-10 sm:flex-row sm:gap-4">
          <ButtonLink href="/consultation" size="lg">
            Book a visit
          </ButtonLink>
          <WhatsAppCtaLink
            source="experience_centre"
            context={`your ${location.city} experience centre`}
            className="border-ink/25"
          />
        </Reveal>
      </section>

      {/* Only when there is no film — otherwise this already sits beside it. */}
      {!location.video && (
        <section className="border-t border-line py-20 md:py-28">
          <div className="container-page">
            <WhyVisit />
          </div>
        </section>
      )}
    </>
  );
}
