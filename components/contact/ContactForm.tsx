"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Checkbox,
  OptionCardGroup,
  TextArea,
  TextInput,
} from "@/components/consultation/Fields";
import { Button } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";
import { getAttribution } from "@/lib/attribution";
import { contactLeadSchema } from "@/lib/lead-schema";
import { publishedLocations } from "@/lib/site-config";

/**
 * General enquiry form.
 *
 * Deliberately short. This is the path for people who are not ready to book a
 * consultation — asking them the full qualifying question set here would push
 * them to the phone or to nothing at all.
 */

const subjects = [
  "A new project",
  "An existing project",
  "Careers",
  "Something else",
] as const;

export function ContactForm() {
  const router = useRouter();

  const [values, setValues] = useState({
    subject: subjects[0] as string,
    name: "",
    phone: "",
    email: "",
    city: publishedLocations[0]?.city ?? "",
    message: "",
    whatsappOptIn: true,
    company: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  function set<K extends keyof typeof values>(
    key: K,
    value: (typeof values)[K],
  ) {
    setValues((v) => ({ ...v, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const payload = {
      source: "contact" as const,
      subject: values.subject,
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      city: values.city,
      message: values.message.trim(),
      whatsappOptIn: values.whatsappOptIn,
      company: values.company,
      attribution: getAttribution(),
    };

    const parsed = contactLeadSchema.safeParse(payload);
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

      trackEvent("contact_submit", { subject: values.subject });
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
    <form onSubmit={handleSubmit} noValidate className="grid gap-6">
      <OptionCardGroup
        required
        label="What is this about?"
        columns={2}
        value={values.subject}
        onChange={(v) => set("subject", v)}
        options={subjects.map((s) => ({ value: s, label: s }))}
      />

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

      {publishedLocations.length > 1 && (
        <OptionCardGroup
          label="Nearest city"
          columns={2}
          value={values.city}
          onChange={(v) => set("city", v)}
          options={publishedLocations.map((l) => ({
            value: l.city,
            label: l.city,
          }))}
        />
      )}

      <TextArea
        label="Your message"
        value={values.message}
        onChange={(v) => set("message", v)}
        placeholder="Tell us what you need."
        error={errors.message}
      />

      <Checkbox
        label="You can reach me on WhatsApp"
        checked={values.whatsappOptIn}
        onChange={(v) => set("whatsappOptIn", v)}
      />

      {/* Honeypot — hidden from people, irresistible to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="company-contact">Company</label>
        <input
          id="company-contact"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.company}
          onChange={(e) => set("company", e.target.value)}
        />
      </div>

      {submitError && (
        <p role="alert" className="text-sm text-danger">
          {submitError}
        </p>
      )}

      <Button type="submit" size="lg" disabled={submitting}>
        {submitting ? "Sending…" : "Send message"}
      </Button>

      <p className="text-xs leading-relaxed text-ink-muted">
        We reply within 24 hours, Monday to Saturday.
      </p>
    </form>
  );
}
