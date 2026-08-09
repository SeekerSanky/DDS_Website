/**
 * ─────────────────────────────────────────────────────────────
 *  THE GUIDES BRIEFING
 *
 *  The lead content on /guides: cost, timeline, materials and process, in
 *  that order. Separate from the MDX library under content/guides, which
 *  holds long-form articles and is currently all drafts.
 *
 *  ⚠️  Everything here is a PUBLISHED COMMITMENT — prices, day counts, the
 *  inspection count. Prices are not repeated in this file: they are read from
 *  `packages` in lib/site-config.ts, which is the same source the quote
 *  estimator anchors on (see lib/quote.ts). A price stated here that differed
 *  from the estimator would be the worst kind of bug on a commercial site.
 * ─────────────────────────────────────────────────────────────
 */

export const guidesIntro =
  "Building a home should not involve guesswork. Below is the reality of cost, timelines, materials and process — explained the way we would explain it sitting across a table from you. No jargon, no sales pitch.";

/**
 * The one-page summary graphic.
 *
 * It is a summary, not the content: every figure in it is also set as real
 * text further down the page, because text in a picture cannot be read by a
 * screen reader, cannot be found by search, and cannot be resized by someone
 * who needs it larger. The image links to itself at full size for anyone who
 * wants to read the fine print in it directly.
 */
export const processDiagram = {
  src: "/images/process-at-a-glance.png",
  alt: "Summary graphic of the studio's approach: transparent pricing for 2 and 3 BHK homes, a four-stage delivery timeline, material standards, and a seven-step process from first conversation to handover. Every figure in it is set out as text below.",
  caption: "The whole thing on one page. Open it to read at full size.",
};

export const costGuide = {
  id: "cost",
  title: "Let's talk about cost.",
  lede: "We price transparently. Turnkey residential interiors start from:",
  closing:
    "Interior design is personal, though, and a starting price is only ever a start. We tell you in advance how each change or material upgrade moves the final number — including the small ones, which are the ones that quietly add up. You stay informed, and in control, the whole way through.",
};

export const timelineGuide = {
  id: "timeline",
  title: "The timeline truth.",
  lede: "Delays are the fear everyone arrives with, and often the industry deserves it. We commit to 45 days for a turnkey home, and we hold it. Because we design and execute end to end, there is no unpredictable third-party contractor sitting between the promise and the work.",
  /** The end-to-end commitment, from signed drawings to handover. */
  total: "45 days",
  /**
   * Stage durations exactly as published in the summary graphic above.
   *
   * ⚠️  These deliberately do NOT sum to `total`, and the note below is why:
   * the middle two stages overlap. Do not "correct" them into an addition —
   * the graphic on this page shows these exact figures, and text that
   * disagreed with the image beside it would undermine both.
   */
  stages: [
    { stage: "Planning and design", days: "7–10 days" },
    { stage: "Manufacturing and procurement", days: "20–30 days" },
    { stage: "Site execution", days: "20–30 days" },
    { stage: "Quality check and handover", days: "2–3 days" },
  ],
  note: "The stages overlap rather than queue: your joinery is in production at the factory while ceiling, electrical and paint work run on site. That is why the end-to-end figure is shorter than the stages added together — and it holds as long as material selections are confirmed when we ask for them.",
};

export const materialsGuide = {
  id: "materials",
  title: "Materials, and the factory advantage.",
  lede: "A finish that still looks right in year five comes less from the drawing than from controlling how the thing was made. We run our own 10,000 sq ft modular factory in Whitefield, which lets us build smart, space-saving units and handcrafted pieces in best-in-class materials, cut for your home rather than to a standard size. Every project passes 10 inspections before we hand over the keys.",
};

export const processGuide = {
  id: "process",
  title: "From concept to handover.",
  lede: "We do not hand over a 3D render and leave you to work out the rest. The whole thing is turnkey.",
  phases: [
    {
      title: "The vision",
      body: "It starts with a conversation. Come to the Whitefield experience centre, open the hardware, handle the finishes and see the concepts at full size before anything is decided.",
    },
    {
      title: "The design",
      body: "We tailor the aesthetic to how you actually live — warm and eclectic, sleek and contemporary, or somewhere in between.",
    },
    {
      title: "The execution",
      body: "Once approved, our team starts. On-site supervision throughout and an update at every stage, so you never have to wonder what is happening inside your home.",
    },
  ],
};
