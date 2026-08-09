"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react";
import {
  budgetOptions,
  consultationSchema,
  propertyTypes,
  scopeOptions,
  stepFields,
  timelineOptions,
  type ConsultationInput,
} from "@/lib/consultation-schema";
import { trackEvent } from "@/lib/analytics";
import { getAttribution } from "@/lib/attribution";
import { Button } from "@/components/ui/Button";
import { Checkbox, RadioCardGroup, TextArea, TextInput } from "./Fields";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "consultation-draft";
const TOTAL_STEPS = 3;

const stepTitles = [
  "What are we designing?",
  "Scope and timing",
  "How should we reach you?",
] as const;

type Values = Record<string, string | boolean>;

const emptyValues: Values = {
  propertyType: "",
  carpetArea: "",
  locality: "",
  scope: "",
  timeline: "",
  budget: "",
  name: "",
  phone: "",
  email: "",
  whatsappOptIn: true,
  message: "",
  company: "",
};

/**
 * Three steps rather than one long form.
 *
 * An interior consultation is a high-consideration decision. Showing eleven
 * fields at once reads as work; showing three at a time reads as a
 * conversation, and the visitor has already invested effort by the time the
 * contact details are asked for.
 */
export function ConsultationForm() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [restored, setRestored] = useState(false);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const startedRef = useRef(false);

  // Restore any partial answers. Someone who tabs away to check their carpet
  // area should not come back to an empty form.
  //
  // This must happen in a mount effect, not in lazy initial state: localStorage
  // does not exist during SSR, so reading it during render would make the
  // server and client markup disagree and break hydration. The lint rule's
  // usual advice ("you might not need an effect") does not apply to reading a
  // browser-only external store.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setValues({ ...emptyValues, ...JSON.parse(saved) });
    } catch {
      // Corrupt or unavailable storage is not worth failing the form over.
    }
    setRestored(true);
  }, []);

  useEffect(() => {
    if (!restored) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
    } catch {
      // Private browsing can reject writes — the form still works without it.
    }
  }, [values, restored]);

  // Move focus to the new step heading so screen reader and keyboard users are
  // told where they landed instead of being silently repositioned.
  useEffect(() => {
    if (step > 0) headingRef.current?.focus();
  }, [step]);

  function set(field: string, value: string | boolean) {
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent("consultation_start");
    }
    setValues((v) => ({ ...v, [field]: value }));
    // Clear the error as soon as the user acts on it, rather than making them
    // re-submit to find out whether it is fixed.
    setErrors((e) => (e[field] ? { ...e, [field]: "" } : e));
  }

  /** Validate only the current step's fields against the shared schema. */
  function validateStep(index: number): boolean {
    const parsed = consultationSchema.safeParse(normalise(values));
    if (parsed.success) return true;

    const fields = stepFields[index] as readonly string[];
    const next: Record<string, string> = {};

    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0]);
      if (fields.includes(field) && !next[field]) next[field] = issue.message;
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function goNext() {
    if (!validateStep(step)) return;
    const next = step + 1;
    setStep(next);
    trackEvent(next === 1 ? "consultation_step_2" : "consultation_step_3");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validateStep(2)) return;

    setSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // `source` is the discriminant on the shared lead schema — see
        // lib/lead-schema.ts. Without it the union cannot parse.
        body: JSON.stringify({
          ...normalise(values),
          source: "consultation",
          attribution: getAttribution(),
        }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? "Something went wrong");
      }

      trackEvent("consultation_submit", {
        property_type: values.propertyType,
        timeline: values.timeline,
      });

      localStorage.removeItem(STORAGE_KEY);
      router.push("/thank-you");
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "We could not send that. Please try again, or message us on WhatsApp.",
      );
      setSubmitting(false);
    }
  }

  const progress = ((step + 1) / TOTAL_STEPS) * 100;

  return (
    <form onSubmit={handleSubmit} noValidate>
      {/* Progress. Numeric as well as visual — a bare bar does not tell you how much is left. */}
      <div>
        <div className="flex items-baseline justify-between">
          <p className="label-eyebrow">
            Step {step + 1} of {TOTAL_STEPS}
          </p>
          <p className="font-body text-xs text-ink-muted">
            Takes about a minute
          </p>
        </div>
        <div
          className="mt-3 h-px w-full bg-line"
          role="progressbar"
          aria-valuenow={step + 1}
          aria-valuemin={1}
          aria-valuemax={TOTAL_STEPS}
          aria-label="Consultation form progress"
        >
          <div
            className="h-px bg-accent transition-all duration-500 ease-[var(--ease-calm)]"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-9 font-display text-3xl text-ink outline-none md:text-4xl"
      >
        {stepTitles[step]}
      </h2>

      <div className="mt-8 space-y-7">
        {step === 0 && (
          <>
            <RadioCardGroup
              required
              label="Type of property"
              options={propertyTypes}
              value={values.propertyType as string}
              onChange={(v) => set("propertyType", v)}
              error={errors.propertyType}
              columns={2}
            />
            <TextInput
              required
              label="Area or locality"
              hint="So we know which of our teams is closest to you."
              placeholder="Whitefield, Indiranagar, HSR…"
              value={values.locality as string}
              onChange={(v) => set("locality", v)}
              error={errors.locality}
            />
            <TextInput
              label="Carpet area"
              placeholder="e.g. 1,450 sq ft"
              inputMode="text"
              value={values.carpetArea as string}
              onChange={(v) => set("carpetArea", v)}
              error={errors.carpetArea}
            />
          </>
        )}

        {step === 1 && (
          <>
            <RadioCardGroup
              required
              label="What would you like done?"
              options={scopeOptions}
              value={values.scope as string}
              onChange={(v) => set("scope", v)}
              error={errors.scope}
              columns={2}
            />
            <RadioCardGroup
              required
              label="When would you like to start?"
              options={timelineOptions}
              value={values.timeline as string}
              onChange={(v) => set("timeline", v)}
              error={errors.timeline}
              columns={2}
            />
            {/* Optional, and after the visitor has already invested a step. */}
            <RadioCardGroup
              label="Budget range"
              options={budgetOptions}
              value={values.budget as string}
              onChange={(v) => set("budget", v)}
              error={errors.budget}
              columns={2}
            />
          </>
        )}

        {step === 2 && (
          <>
            <TextInput
              required
              label="Your name"
              autoComplete="name"
              value={values.name as string}
              onChange={(v) => set("name", v)}
              error={errors.name}
            />
            <TextInput
              required
              label="Mobile number"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="98765 43210"
              value={values.phone as string}
              onChange={(v) => set("phone", v)}
              error={errors.phone}
            />
            <TextInput
              label="Email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={values.email as string}
              onChange={(v) => set("email", v)}
              error={errors.email}
            />
            <Checkbox
              label="You can reach me on WhatsApp"
              checked={values.whatsappOptIn as boolean}
              onChange={(v) => set("whatsappOptIn", v)}
            />
            <TextArea
              label="Anything you would like us to know"
              placeholder="A room you care most about, a deadline, a reference you love…"
              value={values.message as string}
              onChange={(v) => set("message", v)}
              error={errors.message}
            />

            {/* Honeypot — hidden from people, irresistible to bots. */}
            <div className="absolute left-[-9999px]" aria-hidden="true">
              <label htmlFor="company">Company</label>
              <input
                id="company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.company as string}
                onChange={(e) => set("company", e.target.value)}
              />
            </div>
          </>
        )}
      </div>

      {submitError && (
        <p
          role="alert"
          className="mt-7 rounded-xs border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger"
        >
          {submitError}
        </p>
      )}

      <div className="mt-10 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          className={cn(
            "inline-flex min-h-11 cursor-pointer items-center gap-2 label-caps text-ink-muted transition-colors hover:text-ink",
            step === 0 && "invisible",
          )}
        >
          <ArrowLeft size={15} aria-hidden="true" />
          Back
        </button>

        {step < TOTAL_STEPS - 1 ? (
          <Button type="button" size="lg" onClick={goNext}>
            Continue
            <ArrowRight size={15} aria-hidden="true" />
          </Button>
        ) : (
          <Button type="submit" size="lg" disabled={submitting}>
            {submitting ? (
              <>
                <Loader2 size={15} aria-hidden="true" className="animate-spin" />
                Sending
              </>
            ) : (
              "Request my free consultation"
            )}
          </Button>
        )}
      </div>
    </form>
  );
}

/** Strip empty optional selects so `z.enum().optional()` does not see "". */
function normalise(values: Values) {
  const out: Record<string, unknown> = { ...values };
  if (out.budget === "") delete out.budget;
  return out as unknown as ConsultationInput;
}
