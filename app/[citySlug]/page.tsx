import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { ConsultationCta } from "@/components/sections/ConsultationCta";
import { Process } from "@/components/sections/Process";
import { Testimonials } from "@/components/sections/Testimonials";
import { ButtonLink } from "@/components/ui/Button";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { getCityLanding, getCityLandings } from "@/lib/city-landing";
import { featuredProjects } from "@/lib/content";
import { formatAddress, services, siteConfig, stats } from "@/lib/site-config";

/**
 * City landing pages — /interior-designers-in-<city>.
 *
 * A root-level dynamic segment with `dynamicParams = false`, so ONLY the
 * slugs returned by generateStaticParams exist; every other root path falls
 * through to 404 as normal. Static routes (/quote, /guides, …) take
 * precedence over this segment, so nothing here shadows them.
 *
 * The alternative — a folder per city — would mean the "one flag publishes a
 * city" property in lib/site-config.ts stops being true.
 */
export const dynamicParams = false;

type Params = { params: Promise<{ citySlug: string }> };

export function generateStaticParams() {
  return getCityLandings().map((c) => ({ citySlug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { citySlug } = await params;
  const landing = getCityLanding(citySlug);
  if (!landing) return {};

  return {
    title: landing.title,
    description: landing.intro.slice(0, 155),
    alternates: { canonical: `${siteConfig.url}/${landing.slug}` },
  };
}

export default async function CityLandingPage({ params }: Params) {
  const { citySlug } = await params;
  const landing = getCityLanding(citySlug);
  if (!landing) notFound();

  const { location } = landing;
  const cityProjects = featuredProjects
    .filter((p) => p.city === location.slug)
    .slice(0, 4);

  return (
    <>
      <PageHeader
        eyebrow={location.city}
        title={landing.title}
        intro={landing.intro}
      />

      <section className="container-page pb-20">
        <Reveal className="flex flex-col gap-3 sm:flex-row sm:gap-4">
          <ButtonLink href="/consultation" size="lg">
            Book a free consultation
          </ButtonLink>
          <ButtonLink href="/quote" size="lg" variant="outline">
            Estimate the cost
          </ButtonLink>
        </Reveal>

        <dl className="mt-16 grid grid-cols-2 gap-8 border-y border-line py-12 md:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.06}>
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block font-display text-4xl text-ink md:text-5xl">
                  {stat.value}
                </span>
                <span className="mt-2 block label-caps text-ink-muted">
                  {stat.label}
                </span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* Hand-written, city-specific argument. */}
      <section className="container-page pb-20 md:pb-28">
        <div className="grid gap-12 md:grid-cols-3 md:gap-10">
          {landing.sections.map((section, i) => (
            <Reveal key={section.heading} delay={i * 0.06}>
              <div className="border-t border-line pt-6">
                <h2 className="font-display text-2xl leading-snug text-ink">
                  {section.heading}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  {section.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {cityProjects.length > 0 && (
        <section className="border-t border-line py-20 md:py-28">
          <div className="container-page">
            <Reveal>
              <p className="label-eyebrow">Recent work</p>
              <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink md:text-4xl">
                Homes we have finished in {location.city}.
              </h2>
            </Reveal>

            <ul className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
              {cityProjects.map((project, i) => (
                <Reveal as="li" key={project.slug} delay={(i % 2) * 0.06}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="group block"
                  >
                    <div className="overflow-hidden">
                      <MediaFrame
                        src={project.image}
                        alt={project.image ? project.title : undefined}
                        ratio="3/2"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        caption={project.location}
                        className="transition-transform duration-700 ease-[var(--ease-calm)] group-hover:scale-[1.02]"
                      />
                    </div>
                    <h3 className="mt-6 font-display text-2xl text-ink transition-colors duration-200 group-hover:text-accent">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted">
                      {project.type} · {project.location}
                    </p>
                  </Link>
                </Reveal>
              ))}
            </ul>

            <Reveal className="mt-14">
              <ButtonLink href="/projects" variant="outline">
                See all projects
              </ButtonLink>
            </Reveal>
          </div>
        </section>
      )}

      <section className="border-t border-line py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <p className="label-eyebrow">What we do</p>
            <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink md:text-4xl">
              Everything under one roof.
            </h2>
          </Reveal>

          <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal as="li" key={service.slug} delay={(i % 3) * 0.06}>
                <div className="border-t border-line pt-5">
                  <h3 className="font-display text-xl text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {service.summary}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <Process />

      <Testimonials />

      {/* The local signal that matters most: a real address in this city. */}
      <section className="border-t border-line py-20 md:py-28">
        <div className="container-page grid gap-12 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-5">
            <p className="label-eyebrow">Visit us in {location.city}</p>
            <h2 className="mt-5 font-display text-3xl leading-tight text-ink md:text-4xl">
              {location.locality || location.city}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-ink-muted">
              {formatAddress(location)}
            </p>
            <p className="mt-3 text-sm text-ink-muted">
              {location.hours.display}
            </p>
            <div className="mt-8">
              <ButtonLink
                href={`/experience-centre/${location.slug}`}
                variant="outline"
              >
                Plan a visit
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.06} className="md:col-span-7">
            <MediaFrame
              ratio="3/2"
              sizes="(max-width: 768px) 100vw, 55vw"
              caption={`${location.city} experience centre`}
            />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line py-20 md:py-28">
        <div className="container-page">
          <Reveal>
            <p className="label-eyebrow">Questions</p>
            <h2 className="mt-5 max-w-2xl font-display text-3xl leading-tight text-ink md:text-4xl">
              Working with us in {location.city}.
            </h2>
          </Reveal>

          <dl className="mt-14 grid gap-10 md:grid-cols-2 md:gap-x-14">
            {landing.faqs.map((faq, i) => (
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
        </div>
      </section>

      <ConsultationCta />
    </>
  );
}
