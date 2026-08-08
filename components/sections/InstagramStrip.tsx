import { getRecentPosts } from "@/lib/instagram/provider";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Reveal } from "@/components/ui/Reveal";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { InstagramTile } from "./InstagramTile";
import { instagramUrl, siteConfig } from "@/lib/site-config";

/**
 * Live Instagram feed — a server component, so the feed ID never ships to the
 * browser.
 *
 * Deliberately secondary to Signature Work: quieter type, a uniform square
 * grid, never full-bleed. Instagram images are compressed and inconsistently
 * lit; giving them the same visual weight as curated photography would drag
 * the whole page down.
 *
 * If the feed is empty — unset ID, provider outage, schema change — the
 * section still renders with placeholder tiles rather than collapsing into a
 * hole in the page.
 */
export async function InstagramStrip() {
  const posts = await getRecentPosts(8);

  return (
    <section className="border-t border-line py-20 md:py-28">
      <div className="container-page">
        <Reveal className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="label-eyebrow">From the studio</p>
            <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">
              Work in progress
            </h2>
          </div>

          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2.5 border-b border-accent-soft pb-1 label-caps text-ink transition-colors duration-200 hover:text-accent"
          >
            <InstagramIcon className="size-4" />@{siteConfig.social.instagram}
          </a>
        </Reveal>

        <ul className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
          {posts.length > 0
            ? posts.map((post) => (
                <li key={post.id}>
                  <InstagramTile post={post} />
                </li>
              ))
            : // Fallback: eight quiet placeholder tiles. The layout is identical,
              // so a recovering feed slots straight back in with no visual jump.
              Array.from({ length: 8 }).map((_, i) => (
                <li key={i}>
                  <MediaFrame ratio="1/1" className="bg-surface" />
                </li>
              ))}
        </ul>
      </div>
    </section>
  );
}
