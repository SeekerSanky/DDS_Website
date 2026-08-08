import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { QuoteEstimator } from "@/components/quote/QuoteEstimator";
import { Process } from "@/components/sections/Process";
import { ConsultationCta } from "@/components/sections/ConsultationCta";
import { Reveal } from "@/components/ui/Reveal";
import { packages, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Interior design cost calculator",
  description: `Estimate what your home interiors will cost with ${siteConfig.name}. An honest price range in under a minute, built from our published turnkey packages.`,
};

/** The questions visitors actually ask before they will trust a number. */
const faqs = [
  {
    q: "How accurate is this?",
    a: "It puts you in the right neighbourhood, and that is all it claims to do. Two homes of the same size can differ by lakhs depending on the floor plan, the condition of the flat and how much joinery you want. The exact figure comes from a site visit.",
  },
  {
    q: "What is not included?",
    a: "Civil work, plumbing and electrical rerouting, appliances and loose furniture sit outside these ranges. We list every one of those separately in the written quote so nothing appears later as a surprise.",
  },
  {
    q: "Will the price change once work begins?",
    a: "The itemised quote you sign is fixed. It only moves if you ask for something that was not in it, and then only in writing, before we build it.",
  },
  {
    q: "Do I have to commit to anything?",
    a: "No. The estimate is free, the consultation that follows is free, and neither obliges you to work with us.",
  },
];

export default function QuotePage() {
  return (
    <>
      <PageHeader
        eyebrow="Cost calculator"
        title="What will your interiors cost?"
        intro="Answer three questions and see an honest range straight away — no form standing between you and the number."
      />

      <section className="container-page pb-24 md:pb-32">
        <QuoteEstimator />
      </section>

      {/* The published anchors the estimator is built on, shown openly. */}
      <section className="border-y border-line bg-surface py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <p className="label-eyebrow">Where these numbers come from</p>
            <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink md:text-4xl">
              Our published turnkey packages.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink-muted">
              The calculator is anchored to the same starting prices we quote
              anywhere else. Nothing above it is invented to make a range look
              attractive.
            </p>
          </Reveal>

          <ul className="mt-12 grid gap-8 md:grid-cols-2">
            {packages.map((pkg, i) => (
              <Reveal as="li" key={pkg.size} delay={i * 0.06}>
                <div className="border-t border-line pt-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl text-ink">
                      {pkg.size}
                    </h3>
                    <p className="font-display text-2xl text-accent">
                      from {pkg.startingAt}
                    </p>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {pkg.summary}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Process />

      <section className="container-page py-20 md:py-28">
        <Reveal>
          <p className="label-eyebrow">Before you ask</p>
          <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink md:text-4xl">
            The questions everyone has about price.
          </h2>
        </Reveal>

        <dl className="mt-14 grid gap-10 md:grid-cols-2 md:gap-x-14">
          {faqs.map((faq, i) => (
            <Reveal key={faq.q} delay={(i % 2) * 0.06}>
              <div className="border-t border-line pt-6">
                <dt className="font-display text-xl text-ink">{faq.q}</dt>
                <dd className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {faq.a}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>
      </section>

      <ConsultationCta />
    </>
  );
}
