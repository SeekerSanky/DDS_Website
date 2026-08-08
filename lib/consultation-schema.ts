import { z } from "zod";

/**
 * Shared by the client form and the API route, so validation can never drift
 * between the two. Client-side checks are for UX; the server re-validates
 * because anything from a browser is untrusted.
 */

export const propertyTypes = [
  "Apartment",
  "Villa / Independent house",
  "Duplex / Penthouse",
  "Renovation of existing home",
  "Commercial space",
] as const;

export const scopeOptions = [
  "Full home, turnkey",
  "Kitchen and wardrobes",
  "Select rooms only",
  "Not sure yet",
] as const;

export const timelineOptions = [
  "Ready to start now",
  "In 1–3 months",
  "In 3–6 months",
  "Just exploring",
] as const;

/**
 * Budget is OPTIONAL and deliberately placed in step 2, never step 1.
 *
 * Asking for budget qualifies leads but measurably suppresses form completion.
 * Asking after the visitor has already invested a step — and letting them skip
 * it — keeps most of the qualifying value at a fraction of the drop-off.
 */
export const budgetOptions = [
  "Under ₹5 lakh",
  "₹5 – 10 lakh",
  "₹10 – 20 lakh",
  "₹20 lakh +",
  "Prefer not to say",
] as const;

/**
 * Indian mobile numbers: 10 digits starting 6-9, with optional +91 / 0 prefix.
 * Exported so the quote and contact schemas validate identically — one regex,
 * so the three intake paths can never drift apart.
 */
export const phoneRegex = /^(?:\+?91[\s-]?|0)?[6-9]\d{9}$/;

export const consultationSchema = z.object({
  // Step 1 — the project
  propertyType: z.enum(propertyTypes, {
    message: "Please choose the type of property",
  }),
  carpetArea: z.string().trim().max(40).optional().or(z.literal("")),
  locality: z
    .string()
    .trim()
    .min(2, "Please tell us the area or locality")
    .max(120),

  // Step 2 — scope
  scope: z.enum(scopeOptions, { message: "Please choose a scope" }),
  timeline: z.enum(timelineOptions, { message: "Please choose a timeline" }),
  budget: z.enum(budgetOptions).optional(),

  // Step 3 — contact
  name: z.string().trim().min(2, "Please enter your name").max(120),
  phone: z
    .string()
    .trim()
    .regex(phoneRegex, "Please enter a valid 10-digit mobile number"),
  // `z.email()` — the chained `z.string().email()` form is deprecated in zod 4.
  email: z
    .email("Please enter a valid email")
    .trim()
    .max(200)
    .optional()
    .or(z.literal("")),
  whatsappOptIn: z.boolean().default(true),
  message: z.string().trim().max(2000).optional().or(z.literal("")),

  /**
   * Honeypot. Real users never see this field, so anything in it is a bot.
   *
   * Deliberately permissive: it must PARSE so the route can inspect it and
   * answer 200, letting the bot believe it succeeded. Rejecting it here with
   * `.max(0)` would return a 400 that tells the bot to retry differently —
   * and would make the route's honeypot branch unreachable.
   */
  company: z.string().max(200).optional(),
});

export type ConsultationInput = z.infer<typeof consultationSchema>;

/** Which fields belong to which step — drives per-step validation in the form. */
export const stepFields = [
  ["propertyType", "carpetArea", "locality"],
  ["scope", "timeline", "budget"],
  ["name", "phone", "email", "whatsappOptIn", "message"],
] as const satisfies readonly (readonly (keyof ConsultationInput)[])[];
