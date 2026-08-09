/**
 * ─────────────────────────────────────────────────────────────
 *  FEATURED ROOM STUDIES
 *
 *  The lead content on /design-ideas. These are finished projects written up
 *  room by room, as opposed to the MDX library under content/design-ideas,
 *  which holds general how-to guides and is currently all drafts.
 *
 *  Every entry names a real client and a real development, so treat the text
 *  as a published claim: if a project detail changes, change it here rather
 *  than softening it in the JSX.
 * ─────────────────────────────────────────────────────────────
 */

export interface RoomStudyPoint {
  /** The four headings are fixed across studies so the two read as a series. */
  label: "What worked" | "The details" | "The execution" | "What we learned";
  body: string;
}

export interface RoomStudy {
  /** Anchor target, so the room can be linked to directly. */
  id: string;
  /** Room name, shown as the eyebrow. */
  room: string;
  title: string;
  /** Client and development, exactly as they should appear in public. */
  project: string;
  intro: string;
  image: string;
  /** Describes the image for screen readers — not a repeat of the title. */
  alt: string;
  points: RoomStudyPoint[];
}

export const roomStudies: RoomStudy[] = [
  {
    id: "airy-living-room",
    room: "Living room",
    title: "The airy living room",
    project: "Mohit's Scandinavian home at Candeur Signature",
    intro:
      "A room that feels expansive and inviting comes from a careful balance of light and texture. Here the goal was to win back breathing space without losing the premium feel — where luxury meets living.",
    image: "/images/airy-living-room.jpg",
    alt: "Scandinavian living room in warm beige and ivory, with a matte modular television unit, brass wall light and full-height sheer curtains.",
    points: [
      {
        label: "What worked",
        body: "A neutral, calm palette — warm beige, stone grey and creamy ivory — carried across every surface rather than broken up room by room.",
      },
      {
        label: "The details",
        body: "We avoided harsh, bright yellow-gold in favour of subtle champagne-gold and brushed brass. On a beige ground, the warmer metal is the difference between considered and gaudy.",
      },
      {
        label: "The execution",
        body: "A sleek modular television unit in a matte finish, run flush to the wall so the storage disappears and the room keeps its length.",
      },
      {
        label: "What we learned",
        body: "Soft, diffused shadows and layered lighting are what bring an uncluttered layout to life. Without them the same room reads cold rather than calm.",
      },
    ],
  },
  {
    id: "smart-modular-kitchen",
    room: "Kitchen",
    title: "The smart modular kitchen",
    /* "Sobha", not "Shobha" — Sobha Limited's development on Panathur Main Road. */
    project: "Nikhil's home at Sobha Sentosa",
    intro:
      "Urban kitchens have to work twice as hard without ever looking cluttered. This one was about space-saving modular solutions fitted to how the family actually cooks, not to a catalogue layout.",
    image: "/images/smart-modular-kitchen.jpg",
    alt: "L-shaped modular kitchen in grey and ivory, with tall integrated units, built-in oven, glass-fronted wall cabinets and lit under-cabinet strips.",
    points: [
      {
        label: "What worked",
        body: "Our own 10,000 sq ft modular factory in Whitefield meant every storage unit could be built to the exact millimetre of the floor plan, rather than to the nearest standard carcass.",
      },
      {
        label: "The details",
        body: "Storage maximised through the internal fittings — pull-outs, corner units, full-height tall storage — so the gain never showed up as bulk on the outside.",
      },
      {
        label: "The execution",
        body: "End-to-end design and build in materials chosen for how they wear over ten years, not for how they photograph on the day of handover.",
      },
      {
        label: "What we learned",
        body: "Being completely open about how small cost changes add up is what keeps a client informed and unstressed. Surprises at the end of a kitchen are almost always surprises that were visible at the start.",
      },
    ],
  },
];
