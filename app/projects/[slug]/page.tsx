import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { ConsultationCta } from "@/components/sections/ConsultationCta";
import { featuredProjects, projectTiers } from "@/lib/content";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return featuredProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = featuredProjects.find((p) => p.slug === slug);
  if (!project) return {};

  return {
    title: project.title,
    description: `${project.summary} A ${project.type.toLowerCase()} in ${project.location}.`,
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = featuredProjects.find((p) => p.slug === slug);
  if (!project) notFound();

  // Only facts we actually hold. An empty row reads as missing information;
  // a shorter list reads as a considered one.
  const facts: [string, string][] = [
    ["Location", project.location],
    ["Type", project.type],
    ...(project.property
      ? ([["Property", project.property]] as [string, string][])
      : []),
    ...(project.area ? ([["Carpet area", project.area]] as [string, string][]) : []),
    [
      "Scope",
      projectTiers.find((t) => t.id === project.tier)?.label ?? project.tier,
    ],
  ];

  // Fixed three-slot gallery: a 4:5 pair, then a 16:9 band. The shape is
  // constant so the page reads the same whether or not every slot is filled.
  const gallery = (
    [
      ["4/5", "(max-width: 640px) 100vw, 45vw", "Detail"],
      ["4/5", "(max-width: 640px) 100vw, 45vw", "Detail"],
      ["16/9", "100vw", "Wide view"],
    ] as const
  ).map(
    ([ratio, sizes, caption], i) =>
      [project.gallery?.[i], ratio, sizes, caption] as const,
  );

  return (
    <>
      <PageHeader
        eyebrow={`${project.location} · ${project.type}`}
        title={project.title}
        intro={project.summary}
      />

      <section className="container-page pb-20">
        <Reveal>
          <MediaFrame
            src={project.image}
            alt={project.image ? `${project.title}, ${project.location}` : undefined}
            ratio="16/9"
            sizes="100vw"
            caption={`${project.title} — hero`}
          />
        </Reveal>

        <dl className="mt-14 grid gap-8 border-y border-line py-10 sm:grid-cols-3">
          {facts.map(([term, value]) => (
            <div key={term}>
              <dt className="label-eyebrow">{term}</dt>
              <dd className="mt-2 font-display text-xl text-ink">{value}</dd>
            </div>
          ))}
        </dl>

        {/* Detail gallery. Any slot the project has no image for falls back to
            a placeholder frame, so the layout holds either way. */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2">
          {gallery.map(([src, ratio, sizes, caption], i) => (
            <Reveal
              key={i}
              delay={i * 0.06}
              className={ratio === "16/9" ? "sm:col-span-2" : undefined}
            >
              <MediaFrame
                src={src}
                alt={src ? `${project.title} — ${caption.toLowerCase()}` : undefined}
                ratio={ratio}
                sizes={sizes}
                caption={caption}
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Context is passed through, so a WhatsApp enquiry from this page arrives
          already naming the project that prompted it. */}
      <ConsultationCta context={`the ${project.title} project`} />
    </>
  );
}
