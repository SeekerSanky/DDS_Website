import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppCtaLink } from "@/components/cta/WhatsAppCtaLink";
import { instagramUrl, siteConfig } from "@/lib/site-config";
import { InstagramIcon } from "@/components/ui/BrandIcons";

export const metadata: Metadata = {
  title: "Thank you",
  description: "We have received your consultation request.",
  // A confirmation page has no business in search results.
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <div className="pt-header">
      <div className="container-page flex min-h-[70dvh] items-center py-20">
        <div className="mx-auto max-w-xl text-center">
          <p className="label-eyebrow">Received</p>

          <h1 className="mt-6 font-display text-[clamp(2.25rem,5.5vw,3.75rem)] leading-[1.08] text-ink">
            Thank you — we have your details.
          </h1>

          <p className="mt-6 text-base leading-relaxed text-ink-muted">
            One of us will be in touch {siteConfig.responseTime}. If you would
            like to talk sooner, WhatsApp is the fastest way to reach us.
          </p>

          {/*
            The moment after submitting is the highest-intent moment on the
            whole site. Rather than a dead end, it offers the one action that
            can shorten the wait.
          */}
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-4">
            <WhatsAppCtaLink
              source="thank_you"
              label="Message us now"
              className="w-full border-ink/25 sm:w-auto"
            />
            <ButtonLink href="/projects" variant="ghost" size="lg">
              Browse our projects
            </ButtonLink>
          </div>

          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-12 inline-flex min-h-11 items-center gap-2.5 text-sm text-ink-muted transition-colors hover:text-ink"
          >
            <InstagramIcon className="size-4" />
            Follow @{siteConfig.social.instagram}
          </a>
        </div>
      </div>
    </div>
  );
}
