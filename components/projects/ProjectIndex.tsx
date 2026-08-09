"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import {
  filterProjects,
  groupByProperty,
  type Project,
  type ProjectTier,
  projectTiers,
} from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Filterable project index.
 *
 * Client-side over the full, already-rendered list: this is tens of projects,
 * not thousands, so routing per filter combination would cost a round trip
 * and gain nothing. The unfiltered grid is server-rendered first, which is
 * what crawlers and no-JS visitors get.
 *
 * The city filter only appears when there is genuinely more than one city in
 * the data — a filter with a single option is noise.
 */

type CityOption = { slug: string; label: string };

function FilterRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <p className="label-eyebrow">{label}</p>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label={label}>
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              aria-pressed={selected}
              className={cn(
                "min-h-11 cursor-pointer rounded-xs border px-5 py-2.5",
                "label-caps",
                "transition-colors duration-200",
                selected
                  ? "border-cta-bg bg-cta-bg text-cta-ink"
                  : "border-line-strong text-ink hover:border-ink/60",
              )}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ProjectIndex({
  projects,
  types,
  cities,
}: {
  projects: Project[];
  types: string[];
  cities: CityOption[];
}) {
  const [tier, setTier] = useState<ProjectTier | "all">("all");
  const [type, setType] = useState<string>("all");
  const [city, setCity] = useState<string>("all");
  const [grouped, setGrouped] = useState(false);

  const visible = useMemo(
    () => filterProjects(projects, { tier, type, city }),
    [projects, tier, type, city],
  );

  const groups = useMemo(() => groupByProperty(visible), [visible]);
  const hasProperties = groups.size > 0;

  /**
   * Grouping is only honoured while the current results actually have
   * properties to group by.
   *
   * `grouped` is deliberately NOT reset when that stops being true. Without
   * this guard: group the list, then filter down to projects that carry no
   * `property` — `hasProperties` goes false, the toggle unmounts, but the
   * state stays true, so the grouped branch maps an empty Map and renders
   * nothing at all while the count above still reads "3 projects". The
   * visitor sees an empty page with no control left to undo it.
   */
  const showGrouped = grouped && hasProperties;

  /**
   * groupByProperty() skips any project without a `property`, so grouping can
   * show fewer projects than the count promises. Surfacing the difference is
   * honest; silently dropping work from a portfolio is not.
   */
  const groupedCount = [...groups.values()].reduce(
    (total, items) => total + items.length,
    0,
  );
  const ungroupedCount = visible.length - groupedCount;

  function reset() {
    setTier("all");
    setType("all");
    setCity("all");
  }

  const filtered = tier !== "all" || type !== "all" || city !== "all";

  return (
    <>
      <div className="grid gap-8 border-b border-line pb-10 md:grid-cols-2 lg:grid-cols-3">
        <FilterRow
          label="Investment"
          value={tier}
          onChange={(v) => setTier(v as ProjectTier | "all")}
          options={[
            { value: "all", label: "All" },
            ...projectTiers.map((t) => ({ value: t.id, label: t.label })),
          ]}
        />

        <FilterRow
          label="Home type"
          value={type}
          onChange={setType}
          options={[
            { value: "all", label: "All" },
            ...types.map((t) => ({ value: t, label: t })),
          ]}
        />

        {cities.length > 1 && (
          <FilterRow
            label="City"
            value={city}
            onChange={setCity}
            options={[
              { value: "all", label: "All" },
              ...cities.map((c) => ({ value: c.slug, label: c.label })),
            ]}
          />
        )}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-ink-muted" aria-live="polite">
          {visible.length} {visible.length === 1 ? "project" : "projects"}
          {filtered && (
            <button
              type="button"
              onClick={reset}
              className="ml-4 cursor-pointer border-b border-accent-soft pb-0.5 label-caps text-ink transition-colors hover:text-accent"
            >
              Clear filters
            </button>
          )}
        </p>

        {hasProperties && (
          <button
            type="button"
            onClick={() => setGrouped((g) => !g)}
            aria-pressed={showGrouped}
            className="min-h-11 cursor-pointer border-b border-accent-soft pb-0.5 label-caps text-ink transition-colors hover:text-accent"
          >
            {showGrouped ? "Show all projects" : "Group by property"}
          </button>
        )}
      </div>

      {visible.length === 0 ? (
        <p className="py-20 text-sm text-ink-muted">
          No projects match that combination yet.{" "}
          <button
            type="button"
            onClick={reset}
            className="cursor-pointer border-b border-accent-soft pb-0.5 text-ink hover:text-accent"
          >
            Clear the filters
          </button>{" "}
          to see everything.
        </p>
      ) : showGrouped ? (
        <div className="mt-12 space-y-20">
          {[...groups.entries()].map(([property, items]) => (
            <section key={property}>
              <h2 className="font-display text-2xl text-ink md:text-3xl">
                {property}
              </h2>
              {/* The property name is the h2, so titles beneath it are h3. */}
              <ProjectGrid projects={items} headingLevel="h3" />
            </section>
          ))}

          {ungroupedCount > 0 && (
            <p className="text-sm text-ink-muted">
              {ungroupedCount}{" "}
              {ungroupedCount === 1 ? "project is" : "projects are"} not part of
              a named property and {ungroupedCount === 1 ? "is" : "are"} hidden
              while grouping.{" "}
              <button
                type="button"
                onClick={() => setGrouped(false)}
                className="cursor-pointer border-b border-accent-soft pb-0.5 text-ink hover:text-accent"
              >
                Show all projects
              </button>
              .
            </p>
          )}
        </div>
      ) : (
        /* Nothing sits between these titles and the page h1, so they are h2. */
        <ProjectGrid projects={visible} headingLevel="h2" />
      )}
    </>
  );
}

/**
 * `headingLevel` is required rather than defaulted, because the correct level
 * depends entirely on what the grid is nested under — and a silent default is
 * how the ungrouped view ended up emitting h1 → h3, skipping a level on the
 * page every visitor actually sees.
 */
function ProjectGrid({
  projects,
  headingLevel: Heading,
}: {
  projects: Project[];
  headingLevel: "h2" | "h3";
}) {
  return (
    <ul className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2">
      {projects.map((project, i) => (
        <Reveal as="li" key={project.slug} delay={(i % 2) * 0.06}>
          <Link href={`/projects/${project.slug}`} className="group block">
            <div className="overflow-hidden">
              <MediaFrame
                src={project.image}
                alt={
                  project.image
                    ? `${project.title}, ${project.location}`
                    : undefined
                }
                ratio="4/5"
                sizes="(max-width: 768px) 100vw, 45vw"
                caption={project.title}
                className="transition-transform duration-700 ease-[var(--ease-calm)] group-hover:scale-[1.03]"
              />
            </div>

            <div className="mt-6 flex items-start justify-between gap-6">
              <div>
                <Heading className="font-display text-2xl text-ink md:text-3xl">
                  {project.title}
                </Heading>
                <p className="mt-2 max-w-sm text-sm text-ink-muted">
                  {project.summary}
                </p>
              </div>
              <p className="shrink-0 pt-2 text-right label-caps text-[11px] text-ink-muted">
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
  );
}
