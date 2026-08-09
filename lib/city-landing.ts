import { publishedLocations, type StudioLocation } from "@/lib/site-config";

/**
 * ─────────────────────────────────────────────────────────────
 *  CITY LANDING PAGES
 *
 *  "Interior designers in <city>" is the highest-intent query this business
 *  can rank for, and it needs a page that answers it directly rather than a
 *  homepage that happens to mention the city.
 *
 *  These are generated ONLY for published locations. A landing page for a
 *  city with no confirmed studio would be exactly the kind of thin,
 *  location-spam page search engines penalise — and it would be untrue.
 *
 *  The copy per city is written by hand below. It is deliberately not a
 *  template with the city name substituted in: near-duplicate pages across
 *  cities compete with each other and rank worse than one good page.
 * ─────────────────────────────────────────────────────────────
 */

export interface CityLanding {
  /** URL segment, e.g. "interior-designers-in-bengaluru". */
  slug: string;
  location: StudioLocation;
  title: string;
  intro: string;
  /** Localised body sections, each a heading and a paragraph. */
  sections: { heading: string; body: string }[];
  faqs: { q: string; a: string }[];
}

export function citySlug(location: StudioLocation): string {
  return `interior-designers-in-${location.slug}`;
}

/** Hand-written copy, keyed by location slug. */
const copy: Record<
  string,
  Omit<CityLanding, "slug" | "location"> | undefined
> = {
  bengaluru: {
    title: "Interior designers in Bengaluru",
    intro:
      "We design, manufacture and install residential interiors across Bengaluru from our studio and factory in Whitefield — which means the people who draw your home are the people who build it.",
    sections: [
      {
        heading: "We build what we draw",
        body: "Most studios in the city outsource manufacturing to a third-party workshop and hope the finish matches the drawing. Our joinery is made in our own 10,000 sq ft factory in Whitefield, so a change to a drawing is a change on our own shop floor rather than a negotiation with a vendor.",
      },
      {
        heading: "We know the buildings",
        body: "Apartment interiors in Bengaluru are shaped by things that never appear on a floor plan — society working hours, service lift dimensions, how a particular builder runs plumbing behind a kitchen wall. Having worked across Whitefield, Sarjapur, Indiranagar, Koramangala and the northern corridor, we plan around those constraints rather than discovering them in week three.",
      },
      {
        heading: "Built for this climate",
        body: "Bengaluru is humid for a good part of the year. We specify boiling-water-proof ply in every wet zone as standard rather than as an upgrade, because the difference shows up within a few monsoons and it is not a place worth saving money.",
      },
    ],
    faqs: [
      {
        q: "Which parts of Bengaluru do you work in?",
        a: "All of it. Our studio and factory are in Whitefield, and we regularly deliver projects across east and south Bengaluru as well as the northern corridor toward the airport.",
      },
      {
        q: "Do you handle full turnkey projects?",
        a: "Yes — design, modular joinery, false ceiling, lighting, painting and installation, managed by us end to end. We also take on kitchen-and-wardrobe-only projects.",
      },
      {
        q: "How long does an apartment take?",
        a: "45 days from the day drawings are signed off. That holds because the joinery is made in our own factory while site work runs in parallel — the one thing that can move it is material selections confirmed late.",
      },
    ],
  },
};

export function getCityLandings(): CityLanding[] {
  return publishedLocations
    .map((location) => {
      const content = copy[location.slug];
      // A published city with no hand-written copy gets no page, by design.
      if (!content) return null;

      return { slug: citySlug(location), location, ...content };
    })
    .filter((c): c is CityLanding => c !== null);
}

export function getCityLanding(slug: string): CityLanding | undefined {
  return getCityLandings().find((c) => c.slug === slug);
}
