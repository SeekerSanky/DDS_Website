import { packages } from "@/lib/site-config";

/**
 * ─────────────────────────────────────────────────────────────
 *  TURNKEY ESTIMATOR
 *
 *  Turns a visitor's answers into an indicative price RANGE.
 *
 *  ⚠️  READ BEFORE CHANGING ANY NUMBER IN THIS FILE.
 *
 *  This module makes a commercial claim to the public. Two rules govern it:
 *
 *  1. It NEVER returns a single figure. Interiors are quoted after a site
 *     visit; a precise number here would be a promise the studio cannot keep,
 *     and the first thing an unhappy client would screenshot.
 *
 *  2. Every factor is either sourced from the studio's own published pricing
 *     or marked `ASSUMED`. Assumed factors are shaped so the LOW bound of a
 *     full-home Essential estimate lands exactly on the published starting
 *     price — so the site can never quote below what the studio advertises.
 *
 *  The published inputs are `packages` in lib/site-config.ts, which is itself
 *  flagged as needing reconfirmation with the studio before launch.
 * ─────────────────────────────────────────────────────────────
 */

/* ──────────────────────────── PUBLISHED INPUT ─────────────────────────── */

/** Parses "₹3.5 L" / "₹4.99 L" into rupees. Published figures are the anchor. */
function parseLakh(value: string): number {
  const digits = Number(value.replace(/[^\d.]/g, ""));
  return Math.round(digits * 100_000);
}

const publishedBase = new Map(
  packages.map((p) => [p.size, parseLakh(p.startingAt)]),
);

const BASE_2BHK = publishedBase.get("2 BHK")!;
const BASE_3BHK = publishedBase.get("3 BHK")!;

/**
 * The cost of one additional bedroom, derived from the gap between the two
 * published packages. This is the studio's own pricing talking, not ours —
 * it is the only defensible way to reach sizes it has not published.
 */
const PER_EXTRA_BEDROOM = BASE_3BHK - BASE_2BHK;

/* ───────────────────────────── HOME SIZES ─────────────────────────────── */

export const homeSizes = [
  { id: "1bhk", label: "1 BHK", bedrooms: 1 },
  { id: "2bhk", label: "2 BHK", bedrooms: 2 },
  { id: "3bhk", label: "3 BHK", bedrooms: 3 },
  { id: "4bhk", label: "4 BHK", bedrooms: 4 },
  { id: "villa", label: "Villa / Duplex", bedrooms: 4, villa: true },
] as const;

export type HomeSizeId = (typeof homeSizes)[number]["id"];

/**
 * ASSUMED: a villa carries more scope than a 4 BHK flat at the same bedroom
 * count — staircase, second living area, more circulation to finish.
 */
const VILLA_UPLIFT = 1.25;

function baseFor(sizeId: HomeSizeId): number {
  const size = homeSizes.find((s) => s.id === sizeId)!;

  // Published sizes are used verbatim; others extrapolate from the same line.
  const base = BASE_2BHK + (size.bedrooms - 2) * PER_EXTRA_BEDROOM;
  return "villa" in size && size.villa ? base * VILLA_UPLIFT : base;
}

/* ─────────────────────────────── SCOPE ────────────────────────────────── */

/**
 * ASSUMED share of a full turnkey job. The published packages describe the
 * full-home scope ("modular kitchen, wardrobes, false ceiling, lighting and
 * finishes"), so `full` is 1.0 by definition and the others are fractions of it.
 */
export const scopes = [
  {
    id: "full",
    label: "Full home, turnkey",
    detail: "Everything — kitchen, wardrobes, ceilings, lighting and finishes.",
    factor: 1,
  },
  {
    id: "kitchen-wardrobes",
    label: "Kitchen and wardrobes",
    detail: "The two pieces of joinery that carry most of a home.",
    factor: 0.55,
  },
  {
    id: "select-rooms",
    label: "Select rooms only",
    detail: "One or two rooms, done properly.",
    factor: 0.35,
  },
] as const;

export type ScopeId = (typeof scopes)[number]["id"];

/* ──────────────────────────── FINISH TIERS ────────────────────────────── */

/**
 * ASSUMED multiplier bands, matched to the tiers in lib/content.ts.
 *
 * `essential.low` is pinned to 1 deliberately: at full scope it reproduces the
 * published starting price exactly. Nothing here may ever dip below it.
 */
export const finishTiers = [
  {
    id: "essential",
    label: "Essential",
    detail: "Durable, well-made, tightly specified.",
    low: 1,
    high: 1.35,
  },
  {
    id: "premium",
    label: "Premium",
    detail: "Richer materials and more custom joinery throughout.",
    low: 1.35,
    high: 2,
  },
  {
    id: "luxury",
    label: "Luxury",
    detail: "Bespoke throughout — imported stone, veneer, lighting design.",
    low: 2,
    high: 3,
  },
] as const;

export type FinishTierId = (typeof finishTiers)[number]["id"];

/* ──────────────────────────────── OUTPUT ──────────────────────────────── */

export interface QuoteSelection {
  size: HomeSizeId;
  scope: ScopeId;
  tier: FinishTierId;
}

export interface QuoteEstimate {
  low: number;
  high: number;
  /** Pre-formatted for display, e.g. "₹4.2 L – ₹5.7 L". */
  display: string;
}

/**
 * Interiors are not priced to the rupee — ₹4,23,718 projects a precision this
 * estimate does not have — but the two bounds round differently on purpose.
 *
 * The LOW bound rounds to ₹1,000, not ₹10,000. At ₹10,000 granularity the
 * published ₹4.99 L starting price rounds to ₹5 L, and the estimator would
 * contradict the studio's own advertised figure. Published prices are already
 * whole thousands, so this granularity reproduces them exactly.
 *
 * The HIGH bound rounds UP to ₹10,000, so the top of the range is never
 * understated.
 */
function roundLow(value: number): number {
  return Math.round(value / 1_000) * 1_000;
}

function roundHigh(value: number): number {
  return Math.ceil(value / 10_000) * 10_000;
}

/**
 * "₹3.5 L", "₹4.99 L", "₹1.35 Cr" — up to two decimals, trailing zeros
 * trimmed. Two decimals matter: it is what lets ₹4.99 L survive display.
 */
export function formatRupees(value: number): string {
  const [divisor, unit] =
    value >= 10_000_000 ? [10_000_000, "Cr"] : [100_000, "L"];

  const scaled = (value / divisor).toFixed(2).replace(/\.?0+$/, "");
  return `₹${scaled} ${unit}`;
}

export function estimate({ size, scope, tier }: QuoteSelection): QuoteEstimate {
  const base = baseFor(size);
  const scopeFactor = scopes.find((s) => s.id === scope)!.factor;
  const band = finishTiers.find((t) => t.id === tier)!;

  const low = roundLow(base * scopeFactor * band.low);
  const high = roundHigh(base * scopeFactor * band.high);

  return {
    low,
    high,
    display: `${formatRupees(low)} – ${formatRupees(high)}`,
  };
}

/**
 * Shown to the visitor beneath every estimate.
 *
 * The estimator is only defensible if the visitor can see what it assumed.
 * This is not fine print to be hidden — it is the difference between a useful
 * planning tool and a bait price.
 */
export const ASSUMPTIONS: readonly string[] = [
  "Based on our published turnkey starting prices, for a standard-height apartment in a ready-to-occupy building.",
  "Includes design, factory-made joinery, installation and project supervision.",
  "Excludes civil work, plumbing and electrical rerouting, appliances and loose furniture.",
  "The final figure comes from a site visit and a signed, itemised quote — this range only tells you the neighbourhood.",
];

/**
 * The floor the estimator must never breach — the studio's own advertised
 * starting prices. Asserted in tests and by the /quote page in development.
 */
export const publishedFloor = {
  "2bhk": BASE_2BHK,
  "3bhk": BASE_3BHK,
} as const;
