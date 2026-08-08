/**
 * ─────────────────────────────────────────────────────────────
 *  PLACEHOLDER CONTENT
 *
 *  In Phase 2 this file is replaced by Sanity queries. Until then it keeps
 *  every piece of editable copy in one place rather than scattered through
 *  JSX, so the migration is mechanical.
 *
 *  ⚠️  All project entries below are PLACEHOLDERS. Replace with real work.
 * ─────────────────────────────────────────────────────────────
 */

/**
 * Investment tiers, used to filter the project index.
 *
 * These describe the *scope and material palette* of a finished project, not a
 * price the visitor is being quoted. The quote estimator in `lib/quote.ts` is
 * the only place a number is ever attached to a tier.
 */
export const projectTiers = [
  {
    id: "essential",
    label: "Essential",
    summary: "Considered layouts and durable finishes, held to a tight budget.",
  },
  {
    id: "premium",
    label: "Premium",
    summary: "Fuller scope, richer materials, more custom joinery throughout.",
  },
  {
    id: "luxury",
    label: "Luxury",
    summary: "Bespoke everything — imported stone, veneer and lighting design.",
  },
] as const;

export type ProjectTier = (typeof projectTiers)[number]["id"];

export interface Project {
  slug: string;
  title: string;
  location: string;
  /** Must match a `slug` in `locations` (lib/site-config.ts) — drives filtering. */
  city: string;
  /** e.g. "4 BHK Apartment", "Villa" */
  type: string;
  /** Scope/material tier. Drives the tier filter on /projects. */
  tier: ProjectTier;
  /** Apartment complex or development, where the home sits in one. */
  property?: string;
  /** Carpet area, e.g. "1,850 sq ft". Shown on the project page when known. */
  area?: string;
  /** One line that sells the feeling, not the spec sheet. */
  summary: string;
  /** Undefined until real photography exists — MediaFrame handles the gap. */
  image?: string;
  /**
   * Detail shots for the project page, in display order: the first two render
   * as a 4:5 pair, the third as a 16:9 band. Fewer than three is fine — the
   * remaining frames fall back to placeholders.
   */
  gallery?: string[];
}

export const featuredProjects: Project[] = [
  {
    slug: "whitefield-residence",
    title: "The Quiet Apartment",
    location: "Whitefield",
    city: "bengaluru",
    type: "4 BHK Apartment",
    tier: "premium",
    area: "1,850 sq ft",
    summary:
      "Warm oak, brushed brass, and light that moves through the day.",
    image: "/images/living-room-daylight.png",
    gallery: [
      "/images/foyer-bench.jpg",
      "/images/bedroom-mural.jpg",
      "/images/living-room-night.png",
    ],
  },
  {
    slug: "indiranagar-villa",
    title: "A House of Long Afternoons",
    location: "Indiranagar",
    city: "bengaluru",
    type: "Independent Villa",
    tier: "luxury",
    area: "3,200 sq ft",
    summary: "Built around a courtyard, and the hours a family spends in it.",
    image: "/images/bedroom-mural.jpg",
    gallery: ["/images/foyer-bench.jpg", "/images/entrance-arch.png"],
  },
  {
    slug: "koramangala-duplex",
    title: "Duplex in Stone and Linen",
    location: "Koramangala",
    city: "bengaluru",
    type: "Duplex",
    tier: "essential",
    area: "1,400 sq ft",
    summary: "Restraint at every turn, so the materials can speak.",
    image: "/images/foyer-bench.jpg",
    gallery: ["/images/bedroom-mural.jpg", "/images/living-room-wide.jpg"],
  },
];

/* ─────────────────────── PROJECT FILTER HELPERS ──────────────────────── */

/** Distinct home types present in the data, for the /projects type filter. */
export const projectTypes = [
  ...new Set(featuredProjects.map((p) => p.type)),
].sort();

/** Distinct city slugs present in the data. */
export const projectCities = [
  ...new Set(featuredProjects.map((p) => p.city)),
].sort();

export interface ProjectFilters {
  tier?: ProjectTier | "all";
  type?: string | "all";
  city?: string | "all";
}

export function filterProjects(
  projects: Project[],
  { tier = "all", type = "all", city = "all" }: ProjectFilters,
): Project[] {
  return projects.filter(
    (p) =>
      (tier === "all" || p.tier === tier) &&
      (type === "all" || p.type === type) &&
      (city === "all" || p.city === city),
  );
}

/**
 * Group by apartment complex for the "browse by property" view.
 * Projects in standalone homes have no `property` and are omitted.
 */
export function groupByProperty(projects: Project[]): Map<string, Project[]> {
  const groups = new Map<string, Project[]>();
  for (const project of projects) {
    if (!project.property) continue;
    const existing = groups.get(project.property) ?? [];
    existing.push(project);
    groups.set(project.property, existing);
  }
  return groups;
}

/**
 * The craft proof — macro detail shots. This is where "luxury" is earned.
 *
 * ⚠️ The images below are tight crops of room shots, not true macro detail.
 * They hold the layout honestly, but the section is at its weakest until it
 * has real close-ups of joinery, material samples, and a lit reveal.
 */
export const craftDetails = [
  {
    title: "Joinery",
    body: "Every cabinet is made to the millimetre for the wall it will live against — not ordered from a catalogue and adjusted on site.",
    image: "/images/entrance-arch.png",
    alt: "A fluted wooden arch panel with a concealed lit reveal, built into the wall.",
  },
  {
    title: "Material",
    body: "Stone, veneer, and metal are selected as physical samples in daylight, never from a swatch on a screen.",
    image: "/images/living-room-wide.jpg",
    alt: "An arched display niche in oak against warm plaster, styled with ceramics.",
  },
  {
    title: "Light",
    body: "Layered warm lighting, planned room by room, so a home reads differently at 8am than it does at 8pm.",
    image: "/images/living-room-night.png",
    alt: "The same living room after dark, lit by wall sconces and a warm ceiling cove.",
  },
];

/** Demystifying the process removes the anxiety that stops people booking. */
export const processSteps = [
  {
    step: "01",
    title: "Consultation",
    body: "A free, unhurried conversation about how you actually live. No obligation, no sales pitch.",
  },
  {
    step: "02",
    title: "Concept",
    body: "Layouts, mood, and materials — a clear picture of the home before a single thing is ordered.",
  },
  {
    step: "03",
    title: "Detail",
    body: "Drawings, finishes, and a fixed, itemised cost. You know precisely what you are paying for.",
  },
  {
    step: "04",
    title: "Craft",
    body: "Fabrication and site work under our supervision, with weekly updates you never have to chase.",
  },
  {
    step: "05",
    title: "Handover",
    body: "Styled, cleaned, and photographed. You walk in and it is finished.",
  },
];

export interface Testimonial {
  quote: string;
  author: string;
  detail: string;
}

/**
 * ⚠️  INTENTIONALLY EMPTY — real quotes only.
 *
 * Fabricated testimonials are not an option — they mislead customers and they
 * poison your review schema. Add real, attributed quotes with the client's
 * permission and the section appears automatically, in production too.
 */
export const testimonials: Testimonial[] = [];

/**
 * Layout placeholders. Rendered ONLY in development — see Testimonials.tsx.
 *
 * These exist so the section can be designed against realistic quote lengths
 * before real quotes arrive. The attribution is deliberately unmistakable:
 * if one of these ever appears on the live site, it reads as an unfinished
 * page rather than as a lie about a customer who does not exist.
 *
 * Delete this array once `testimonials` above is populated.
 */
export const placeholderTestimonials: Testimonial[] = [
  {
    quote:
      "Placeholder quote — replace before launch. Realistic length so the three-column layout can be judged against text that behaves like the real thing.",
    author: "Client name — placeholder",
    detail: "3 BHK · Whitefield — sample",
  },
  {
    quote:
      "Placeholder quote — replace before launch. Deliberately a little shorter, to check how the grid handles quotes of uneven length beside one another.",
    author: "Client name — placeholder",
    detail: "Villa · Indiranagar — sample",
  },
  {
    quote:
      "Placeholder quote — replace before launch. The longest of the three, so the tallest card sets the row height and any overflow shows up here first.",
    author: "Client name — placeholder",
    detail: "4 BHK · Koramangala — sample",
  },
];
