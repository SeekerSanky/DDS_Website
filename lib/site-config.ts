/**
 * ─────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH FOR BRAND + CONTACT DATA
 *
 *  Sourced from the live site (designdwellersstudio.com) on
 *  2026-08-01, including its LocalBusiness JSON-LD.
 *
 *  Nothing else in the codebase hardcodes these values — change
 *  them here only.
 * ─────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  name: "Design Dwellers Studio",
  /** Short form for tight spaces (mobile header, sticky bar). */
  shortName: "Design Dwellers",
  tagline: "Where luxury meets living",

  description:
    "Design Dwellers Studio designs and builds residential interiors in Whitefield, Bengaluru — modular kitchens, wardrobes, living rooms and full turnkey homes, made in our own 10,000 sq ft factory.",

  url: "https://designdwellersstudio.com",

  /** The neighbourhood the studio and factory actually sit in. */
  locality: "Whitefield",
  city: "Bengaluru",
  state: "Karnataka",
  country: "IN",

  address: {
    street: "SY No. 101/2, Kaithota Road, Mythri Square, Nagondanahalli",
    locality: "Whitefield",
    city: "Bengaluru",
    region: "Karnataka",
    postalCode: "560066",
    country: "IN",
  },

  /** From the live site's JSON-LD. Used for the map link and LocalBusiness schema. */
  geo: { latitude: 12.9720108, longitude: 77.7728826 },
  mapUrl: "https://share.google/X4r5i6UZjk7MPgy7I",

  contact: {
    email: "interior.digipartner@gmail.com",
    /** E.164, for `tel:` links and schema. */
    phone: "+919380576368",
    /** Human-readable, for anything a visitor reads. */
    phoneDisplay: "+91 93805 76368",
    /**
     * WhatsApp business number in wa.me format:
     * country code + number, digits only, NO plus sign, NO spaces.
     */
    whatsapp: "919380576368",
  },

  /** Mon–Sat, 10:00–20:00. Closed Sunday. Shown on the contact page and in schema. */
  hours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "10:00",
    closes: "20:00",
    display: "Mon – Sat, 10am – 8pm",
  },

  languages: ["English", "Kannada", "Hindi", "Tamil"],

  social: {
    /** Handle without the @. */
    instagram: "design_dwellers_studio",
    facebook:
      "https://www.facebook.com/p/Design-Dwellers-Studio-61564027716687/",
    youtube: "https://www.youtube.com/@DesignDwellersStudio",
  },

  /** Legal identifiers, shown in the footer fine print. */
  legal: {
    registeredName: "DESIGN DWELLERS STUDIO",
    gstin: "29SXTPS1531Q1ZY",
    foundedYear: 2017,
  },

  /** How quickly you commit to responding. Shown to users — keep it true. */
  responseTime: "within 24 hours",
} as const;

export const instagramUrl = `https://instagram.com/${siteConfig.social.instagram}`;

/** Single-line address for the footer and contact card. */
export const addressLine = [
  siteConfig.address.street,
  siteConfig.address.locality,
  `${siteConfig.address.city} ${siteConfig.address.postalCode}`,
  siteConfig.address.region,
].join(", ");

/* ─────────────────────────────── VIDEO ───────────────────────────────── */

export interface VideoRef {
  /** The YouTube ID only — the 11 characters after `v=`, not the full URL. */
  id: string;
  title: string;
  /** Shown beneath the title, e.g. "3 BHK · Whitefield". */
  detail?: string;
}

/**
 * ⚠️  INTENTIONALLY EMPTY — real videos only.
 *
 * Both sections below render nothing at all while their array is empty, the
 * same way `testimonials` in lib/content.ts does. An empty state is honest;
 * a stock walkthrough of someone else's home is not.
 *
 * To populate: take the ID from a youtube.com/watch?v=<ID> link on
 * @DesignDwellersStudio and add an entry. The sections appear automatically.
 */
export const walkthroughVideos: VideoRef[] = [];

/** Filmed client testimonials. Same rule — real, consented footage only. */
export const testimonialVideos: VideoRef[] = [];

/**
 * Films published on the studio's OWN YouTube channel.
 *
 * Separate from `walkthroughVideos` on purpose: that section argues "see your
 * home in 3D before we build it", and a factory tour placed under that
 * heading would contradict its own copy.
 *
 * ⚠️  Every entry must be verified as published by @DesignDwellersStudio
 * before being added. The ID below was checked against the channel; a second
 * candidate found in search ("complete house starting from 2.5 lak") was
 * REJECTED — its channel could not be confirmed and its price contradicts the
 * ₹3.5 L this site publishes in `packages`.
 */
export const channelFilms: VideoRef[] = [
  {
    id: "q6-Zz_V_g2g",
    title: "From factory to finish",
    detail: "Inside the Whitefield modular factory",
  },
];

/* ───────────────────────────── LOCATIONS ─────────────────────────────── */

/**
 * A self-hosted walkthrough film for one studio.
 *
 * Self-hosted rather than YouTube because this is short owned footage, not a
 * channel upload — see VideoFacade.tsx for the embed we deliberately avoid.
 *
 * `eyebrow`, `heading` and `body` must describe what the film ACTUALLY shows.
 * The Bengaluru file is factory floor footage, not showroom footage, and is
 * labelled as such.
 */
export interface LocationVideo {
  /** Path under /public. H.264 MP4 — HEVC will not play in Chrome or Firefox. */
  src: string;
  poster: string;
  eyebrow: string;
  heading: string;
  body: string;
  /** Intrinsic ratio, so the player reserves its space and costs no CLS. */
  aspect: "9/16" | "16/9";
}

export interface StudioLocation {
  /** URL segment: /experience-centre/<slug> and /interior-designers-in-<slug>. */
  slug: string;
  city: string;
  /** The neighbourhood, used in headings: "Whitefield, Bengaluru". */
  locality: string;
  isHeadOffice: boolean;
  address: {
    street: string;
    locality: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
  };
  geo?: { latitude: number; longitude: number };
  mapUrl?: string;
  /** Optional walkthrough film. Omit and the section disappears. */
  video?: LocationVideo;
  phone: string;
  phoneDisplay: string;
  whatsapp: string;
  hours: {
    days: readonly string[];
    opens: string;
    closes: string;
    display: string;
  };
  /**
   * The publication gate.
   *
   * A location with `published: false` is excluded from the nav, the sitemap,
   * the footer and the LocalBusiness schema — its pages still build, so the
   * layout can be reviewed, but nothing points a visitor or a crawler at them.
   *
   * This exists so a studio can be built before its real address is confirmed
   * without ever shipping an invented address on a live commercial site.
   */
  published: boolean;
}

export const locations: StudioLocation[] = [
  {
    slug: "bengaluru",
    city: "Bengaluru",
    locality: siteConfig.locality,
    isHeadOffice: true,
    address: { ...siteConfig.address },
    geo: { ...siteConfig.geo },
    mapUrl: siteConfig.mapUrl,
    video: {
      src: "/video/bengaluru-factory.mp4",
      poster: "/video/bengaluru-factory-poster.jpg",
      eyebrow: "Inside the factory",
      heading: "Where your kitchen is actually made.",
      body: "Filmed on our own floor in Whitefield — panel saw, edge bander, boring machine and press. The units you see in the experience centre are cut and assembled here, which is why we can answer questions about them properly.",
      aspect: "9/16",
    },
    phone: siteConfig.contact.phone,
    phoneDisplay: siteConfig.contact.phoneDisplay,
    whatsapp: siteConfig.contact.whatsapp,
    hours: siteConfig.hours,
    published: true,
  },
  {
    /*
     * ⚠️  AWAITING REAL DATA — do not publish.
     *
     * Every address field below is empty on purpose. Fill them from the actual
     * Hyderabad studio (street, locality, PIN, phone, hours, map link), then
     * flip `published` to true. Nothing else needs to change: the nav, sitemap,
     * footer, schema and city landing page all read from this array.
     */
    slug: "hyderabad",
    city: "Hyderabad",
    locality: "",
    isHeadOffice: false,
    address: {
      street: "",
      locality: "",
      city: "Hyderabad",
      region: "Telangana",
      postalCode: "",
      country: "IN",
    },
    phone: siteConfig.contact.phone,
    phoneDisplay: siteConfig.contact.phoneDisplay,
    whatsapp: siteConfig.contact.whatsapp,
    hours: siteConfig.hours,
    published: false,
  },
];

/** The only list anything user-facing should iterate. See `published` above. */
export const publishedLocations = locations.filter((l) => l.published);

export const headOffice =
  locations.find((l) => l.isHeadOffice) ?? locations[0];

export function getLocation(slug: string): StudioLocation | undefined {
  return locations.find((l) => l.slug === slug);
}

/** Single-line address for any location. Mirrors `addressLine` for the HQ. */
export function formatAddress(location: StudioLocation): string {
  return [
    location.address.street,
    location.address.locality,
    [location.address.city, location.address.postalCode]
      .filter(Boolean)
      .join(" "),
    location.address.region,
  ]
    .filter(Boolean)
    .join(", ");
}

/**
 * Proof points, taken from the studio's own published claims.
 * Each is a real number — do not invent new ones or round them up.
 */
export const stats = [
  { value: "2017", label: "Studio founded" },
  { value: "800+", label: "Projects delivered" },
  { value: "10,000", label: "Sq ft in-house factory" },
  { value: "10", label: "Quality checks per home" },
] as const;

/** Services, in display order. `featured` ones lead the homepage row. */
export const services = [
  {
    slug: "modular-kitchen",
    title: "Modular kitchens",
    summary:
      "Kitchens planned around how you actually cook, built in our own factory.",
    featured: true,
  },
  {
    slug: "wardrobes-storage",
    title: "Wardrobes & storage",
    summary:
      "Space-efficient wardrobes that hold more than they look like they do.",
    featured: true,
  },
  {
    slug: "living-room",
    title: "Living rooms",
    summary: "Rooms built for conversation, not just for photographs.",
    featured: true,
  },
  {
    slug: "bedroom",
    title: "Bedrooms",
    summary:
      "Master, kids', parents' and guest rooms, with custom storage and lighting.",
    featured: true,
  },
  {
    slug: "false-ceiling",
    title: "False ceiling & lighting",
    summary:
      "Ceiling and ambient lighting designed together, not bolted on afterwards.",
  },
  {
    slug: "tv-units",
    title: "TV units",
    summary: "Media walls that absorb the clutter instead of adding to it.",
  },
  {
    slug: "pooja-room",
    title: "Pooja rooms",
    summary:
      "Traditional and contemporary pooja units, sized to the space you have.",
  },
  {
    slug: "wall-decor",
    title: "Wall decor & wallpaper",
    summary: "Paint, texture and wallpaper chosen against the room's real light.",
  },
  {
    slug: "commercial",
    title: "Commercial interiors",
    summary: "Offices and workspaces that carry the brand without shouting it.",
  },
] as const;

/**
 * Turnkey package starting prices.
 * ⚠️ Commercial claims — reconfirm with the studio before launch.
 */
export const packages = [
  {
    size: "2 BHK",
    startingAt: "₹3.5 L",
    summary:
      "Turnkey: modular kitchen, wardrobes, false ceiling, lighting and finishes.",
  },
  {
    size: "3 BHK",
    startingAt: "₹4.99 L",
    summary:
      "Living, dining, bedrooms and kitchen, with on-site supervision throughout.",
  },
] as const;

/* ──────────────────────────── NAVIGATION ─────────────────────────────── */

export interface NavItem {
  href: string;
  label: string;
}

export interface NavGroup {
  label: string;
  items: readonly NavItem[];
}

export type NavEntry = NavItem | NavGroup;

export function isNavGroup(entry: NavEntry): entry is NavGroup {
  return "items" in entry;
}

/**
 * Primary nav. `/consultation` is deliberately excluded — it is the CTA, not
 * a nav item.
 *
 * The site now has eleven destinations, which is far past what a single row
 * of links can carry without wrapping or shrinking to unreadable type. So
 * related pages are grouped behind two menus, and only the five things a
 * visitor is most likely to want sit at the top level.
 */
export const navLinks: readonly NavEntry[] = [
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  {
    label: "Ideas",
    items: [
      { href: "/design-ideas", label: "Design ideas" },
      { href: "/guides", label: "Guides" },
    ],
  },
  { href: "/quote", label: "Calculator" },
  {
    label: "Studio",
    items: [
      { href: "/studio", label: "About the studio" },
      { href: "/experience-centre", label: "Experience centre" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

/** Every nav destination, flattened — for the footer and the mobile drawer. */
export const flatNavLinks: NavItem[] = navLinks.flatMap((entry) =>
  isNavGroup(entry) ? [...entry.items] : [entry],
);

/** Policy pages. Footer-only — never in the primary nav. */
export const legalLinks: readonly NavItem[] = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/disclaimer", label: "Disclaimer" },
];

/** The one CTA the entire site drives toward. */
export const PRIMARY_CTA = {
  label: "Book a free consultation",
  shortLabel: "Free consultation",
  href: "/consultation",
} as const;
