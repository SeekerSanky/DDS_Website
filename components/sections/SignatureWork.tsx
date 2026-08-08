import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { featuredProjects } from "@/lib/content";

/**
 * The curated portfolio — primary, high-res, self-hosted.
 *
 * Kept deliberately separate from the Instagram strip further down the page:
 * social images are compressed and inconsistently lit, and letting them carry
 * the portfolio would undercut the craftsmanship this section exists to prove.
 */
export function SignatureWork() {
  return (
    <section className="container-page pb-24 md:pb-40">
      <Reveal className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="label-eyebrow">Selected work</p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.25rem)] text-ink">
            Recent homes
          </h2>
        </div>

        <Link
          href="/projects"
          className="group inline-flex min-h-11 items-center gap-2 border-b border-accent-soft pb-1 label-caps text-ink transition-colors duration-200 hover:text-accent"
        >
          All projects
          <ArrowUpRight
            size={15}
            aria-hidden="true"
            className="transition-transform duration-300 ease-[var(--ease-calm)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </Link>
      </Reveal>

      <ul className="mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2">
        {featuredProjects.map((project, i) => (
          <Reveal
            as="li"
            key={project.slug}
            delay={i * 0.06}
            // The first project spans both columns — an asymmetric rhythm that
            // reads as editorial rather than as a uniform catalogue grid.
            className={i === 0 ? "md:col-span-2" : undefined}
          >
            <Link href={`/projects/${project.slug}`} className="group block">
              <div className="overflow-hidden">
                <MediaFrame
                  src={project.image}
                  alt={project.image ? `${project.title}, ${project.location}` : undefined}
                  ratio={i === 0 ? "16/9" : "4/5"}
                  sizes={i === 0 ? "(max-width: 768px) 100vw, 80vw" : "(max-width: 768px) 100vw, 40vw"}
                  caption={project.title}
                  className="transition-transform duration-700 ease-[var(--ease-calm)] group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-6 flex items-start justify-between gap-6">
                <div>
                  <h3 className="font-display text-2xl text-ink md:text-3xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-ink-muted">
                    {project.summary}
                  </p>
                </div>

                <p className="shrink-0 pt-2 text-right font-body text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                  {project.location}
                  <span className="mt-1 block text-accent">
                    {project.type}
                  </span>
                </p>
              </div>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
