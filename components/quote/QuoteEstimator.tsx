"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import {
  Checkbox,
  OptionCardGroup,
  TextArea,
  TextInput,
} from "@/components/consultation/Fields";
import { trackEvent } from "@/lib/analytics";
import { getAttribution } from "@/lib/attribution";
import { quoteLeadSchema } from "@/lib/lead-schema";
import {
  ASSUMPTIONS,
  estimate,
  finishTiers,
  homeSizes,
  scopes,
  type FinishTierId,
  type HomeSizeId,
  type ScopeId,
} from "@/lib/quote";
import { publishedLocations } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/**
 * The estimator.
 *
 * Two decisions shape this component:
 *
 * 1. The range updates LIVE as the visitor changes an option, and it appears
 *    before any contact field is asked for. Gating the number behind a form
 *    is the pattern every competitor uses and the reason visitors distrust
 *    these tools — they cannot tell whether the number is real until after
 *    they have paid for it with their phone number.
 *
 * 2. The assumptions sit next to the number, not behind a disclosure. See
 *    ASSUMPTIONS in lib/quote.ts for why.
 */

type Values = {
  size: HomeSizeId;
  scope: ScopeId;
  tier: FinishTierId;
  city: string;
  locality: string;
  name: string;
  phone: string;
  email: string;
  whatsappOptIn: boolean;
  message: string;
  company: string;
};

const emptyValues: Values = {
  size: "3bhk",
  scope: "full",
  tier: "premium",
  city: publishedLocations[0]?.city ?? "",
  locality: "",
  name: "",
  phone: "",
  email: "",
  whatsappOptIn: true,
  message: "",
  company: "",
};

export function QuoteEstimator() {
  const router = useRouter();

  const [values, setValues] = useState<Values>(emptyValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [started, setStarted] = useState(false);

  function set<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((v) => ({ ...v, [key]: value }));
    if (!started) {
      setStarted(true);
      trackEvent("quote_start");
    }
  }

  const result = useMemo(
    () => estimate({ size: values.size, scope: values.scope, tier: values.tier }),
    [values.size, values.scope, values.tier],
  );

  // Fires once per distinct configuration the visitor actually lands on.
  useEffect(() => {
    if (!started) return;
    trackEvent("quote_estimate_shown", {
      size: values.size,
      scope: values.scope,
      tier: values.tier,
      range: result.display,
    });
  }, [started, values.size, values.scope, values.tier, result.display]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const payload = {
      source: "quote" as const,
      size: values.size,
      scope: values.scope,
      tier: values.tier,
      city: values.city,
      locality: values.locality,
      estimateDisplay: result.display,
      estimateLow: result.low,
      estimateHigh: result.high,
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      whatsappOptIn: values.whatsappOptIn,
      message: values.message.trim(),
      company: values.company,
      attribution: getAttribution(),
    };

    // Same schema the route re-checks server-side, so the two cannot drift.
    const parsed = quoteLeadSchema.safeParse(payload);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const field = String(issue.path[0]);
        if (!next[field]) next[field] = issue.message;
      }
      setErrors(next);
      return;
    }

    setErrors({});
    setSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? "Something went wrong");
      }

      trackEvent("quote_submit", {
        size: values.size,
        tier: values.tier,
        range: result.display,
      });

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

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-14 lg:grid-cols-12 lg:gap-16">
      {/* ── Configure ─────────────────────────────────────────────── */}
      <div className="grid gap-10 lg:col-span-7">
        <OptionCardGroup
          required
          label="What size is the home?"
          columns={3}
          value={values.size}
          onChange={(v) => set("size", v as HomeSizeId)}
          options={homeSizes.map((s) => ({ value: s.id, label: s.label }))}
        />

        <OptionCardGroup
          required
          label="How much of it?"
          value={values.scope}
          onChange={(v) => set("scope", v as ScopeId)}
          options={scopes.map((s) => ({
            value: s.id,
            label: s.label,
            detail: s.detail,
          }))}
        />

        <OptionCardGroup
          required
          label="What level of finish?"
          value={values.tier}
          onChange={(v) => set("tier", v as FinishTierId)}
          options={finishTiers.map((t) => ({
            value: t.id,
            label: t.label,
            detail: t.detail,
          }))}
        />
      </div>

      {/* ── Result + contact ──────────────────────────────────────── */}
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-32">
          <div className="rounded-xs border border-line bg-surface p-7">
            <p className="label-eyebrow">Indicative range</p>

            <p
              className="mt-4 font-display text-[clamp(2rem,5vw,2.75rem)] leading-none text-ink"
              aria-live="polite"
            >
              {result.display}
            </p>

            <ul className="mt-6 space-y-2 border-t border-line pt-5">
              {ASSUMPTIONS.map((line) => (
                <li
                  key={line}
                  className="flex gap-2 text-xs leading-relaxed text-ink-muted"
                >
                  <span aria-hidden="true" className="text-accent-soft">
                    —
                  </span>
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 grid gap-5">
            <h2 className="font-display text-2xl text-ink">
              Want the real number?
            </h2>
            <p className="-mt-2 text-sm leading-relaxed text-ink-muted">
              Leave your details and we will come back with an itemised quote
              built around your actual floor plan.
            </p>

            <TextInput
              required
              label="Your name"
              value={values.name}
              onChange={(v) => set("name", v)}
              autoComplete="name"
              error={errors.name}
            />

            <TextInput
              required
              label="Mobile number"
              value={values.phone}
              onChange={(v) => set("phone", v)}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              error={errors.phone}
            />

            <TextInput
              label="Email"
              value={values.email}
              onChange={(v) => set("email", v)}
              type="email"
              inputMode="email"
              autoComplete="email"
              error={errors.email}
            />

            <TextInput
              label="Area or locality"
              hint="Helps us send the right team."
              value={values.locality}
              onChange={(v) => set("locality", v)}
              error={errors.locality}
            />

            <TextArea
              label="Anything else"
              value={values.message}
              onChange={(v) => set("message", v)}
              placeholder="Possession date, must-haves, anything on your mind."
              error={errors.message}
            />

            <Checkbox
              label="You can reach me on WhatsApp"
              checked={values.whatsappOptIn}
              onChange={(v) => set("whatsappOptIn", v)}
            />

            {/* Honeypot — hidden from people, irresistible to bots. */}
            <div aria-hidden="true" className="absolute -left-[9999px]">
              <label htmlFor="company-quote">Company</label>
              <input
                id="company-quote"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={values.company}
                onChange={(e) =>
                  setValues((v) => ({ ...v, company: e.target.value }))
                }
              />
            </div>

            {submitError && (
              <p role="alert" className="text-sm text-danger">
                {submitError}
              </p>
            )}

            <Button
              type="submit"
              size="lg"
              disabled={submitting}
              className={cn("w-full", submitting && "opacity-60")}
            >
              {submitting ? "Sending…" : "Get my exact quote"}
            </Button>

            <p className="text-xs leading-relaxed text-ink-muted">
              No obligation. We reply within 24 hours.
            </p>
          </div>
        </div>
      </div>
    </form>
  );
}
