import type { Metadata } from "next";
import { ConsultationForm } from "@/components/consultation/ConsultationForm";
import { WhatsAppCtaLink } from "@/components/cta/WhatsAppCtaLink";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Book a free consultation",
  description: `Tell us about your home and we will get back to you ${siteConfig.responseTime}. No obligation.`,
};

const reassurances = [
  {
    title: "It is genuinely free",
    body: "The first consultation costs nothing and commits you to nothing.",
  },
  {
    title: "No hard sell",
    body: "We would rather understand the home first. Numbers come later, in writing.",
  },
  {
    title: `A reply ${siteConfig.responseTime}`,
    body: "By WhatsApp or a call, whichever you prefer.",
  },
];

export default function ConsultationPage() {
  return (
    <div className="pt-header">
      <div className="container-page py-16 md:py-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
          {/*
            Reassurance sits BESIDE the form on desktop and ABOVE it on mobile.
            The objections it answers — cost, pressure, silence — are exactly
            the ones that cause abandonment mid-form.
          */}
          <aside className="lg:col-span-5 lg:pt-4">
            <p className="label-eyebrow">Free consultation</p>
            <h1 className="mt-5 font-display text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.08] text-ink">
              Let&rsquo;s begin with a conversation.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink-muted">
              A few quick questions so the first conversation is a useful one,
              rather than a form we read out back to you.
            </p>

            <ul className="mt-10 space-y-6 border-t border-line pt-8">
              {reassurances.map((item) => (
                <li key={item.title}>
                  <h2 className="font-display text-lg text-ink">{item.title}</h2>
                  <p className="mt-1 text-sm text-ink-muted">{item.body}</p>
                </li>
              ))}
            </ul>

            <div className="mt-10 border-t border-line pt-8">
              <p className="text-sm text-ink-muted">
                Would rather just message us?
              </p>
              <WhatsAppCtaLink
                source="consultation_page_sidebar"
                className="mt-4 w-full sm:w-auto"
              />
            </div>
          </aside>

          <div className="lg:col-span-7">
            <div className="border border-line bg-surface/60 p-6 sm:p-10">
              <ConsultationForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
