import { z } from "zod";
import { consultationSchema, phoneRegex } from "@/lib/consultation-schema";
import { finishTiers, homeSizes, scopes } from "@/lib/quote";

/**
 * ─────────────────────────────────────────────────────────────
 *  UNIFIED LEAD INTAKE
 *
 *  Three paths now capture leads — the consultation form, the quote
 *  estimator and the contact page — and they all deliver through one route
 *  (app/api/lead/route.ts).
 *
 *  They share a schema rather than each getting a route of their own so the
 *  rate limiting, honeypot handling and delivery guarantees are written once.
 *  A second copy of that logic is a second place for a lead to go missing.
 *
 *  `source` is the discriminant, and it also becomes the email subject prefix
 *  so the studio can triage its inbox at a glance.
 * ─────────────────────────────────────────────────────────────
 */

/** Contact fields shared by every intake path. Identical validation across all three. */
const contactShape = {
  name: z.string().trim().min(2, "Please enter your name").max(120),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Please enter a valid 10-digit mobile number"),
  email: z
    .email("Please enter a valid email")
    .trim()
    .max(200)
    .optional()
    .or(z.literal("")),
  whatsappOptIn: z.boolean().default(true),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
  /** Honeypot — see the note in consultation-schema.ts for why it must parse. */
  company: z.string().max(200).optional(),
};

const sizeIds = homeSizes.map((s) => s.id) as [string, ...string[]];
const scopeIds = scopes.map((s) => s.id) as [string, ...string[]];
const tierIds = finishTiers.map((t) => t.id) as [string, ...string[]];

/**
 * The quote lead carries the visitor's configuration AND the range they were
 * shown. Storing what they saw matters: if a client later says "the site told
 * me four lakh", the studio has the exact figure that was on screen.
 */
export const quoteLeadSchema = z.object({
  source: z.literal("quote"),
  size: z.enum(sizeIds, { message: "Please choose your home size" }),
  scope: z.enum(scopeIds, { message: "Please choose a scope" }),
  tier: z.enum(tierIds, { message: "Please choose a finish level" }),
  city: z.string().trim().max(80).optional().or(z.literal("")),
  locality: z.string().trim().max(120).optional().or(z.literal("")),
  /** The range displayed to the visitor, as shown. */
  estimateDisplay: z.string().trim().max(60),
  estimateLow: z.number().int().nonnegative(),
  estimateHigh: z.number().int().nonnegative(),
  ...contactShape,
});

export const contactLeadSchema = z.object({
  source: z.literal("contact"),
  subject: z.string().trim().max(160).optional().or(z.literal("")),
  city: z.string().trim().max(80).optional().or(z.literal("")),
  ...contactShape,
});

/** The consultation form's existing schema, tagged so it joins the union. */
export const consultationLeadSchema = consultationSchema.extend({
  source: z.literal("consultation"),
});

export const leadSchema = z.discriminatedUnion("source", [
  consultationLeadSchema,
  quoteLeadSchema,
  contactLeadSchema,
]);

export type QuoteLead = z.infer<typeof quoteLeadSchema>;
export type ContactLead = z.infer<typeof contactLeadSchema>;
export type ConsultationLead = z.infer<typeof consultationLeadSchema>;
export type Lead = z.infer<typeof leadSchema>;

/** Human label per source, used in the email subject. */
export const sourceLabel: Record<Lead["source"], string> = {
  consultation: "Consultation request",
  quote: "Quote estimate",
  contact: "Contact enquiry",
};

/** Which fields belong to which step of the quote form. */
export const quoteStepFields = [
  ["size", "scope", "tier"],
  ["name", "phone", "email", "city", "locality", "whatsappOptIn", "message"],
] as const satisfies readonly (readonly (keyof QuoteLead)[])[];
