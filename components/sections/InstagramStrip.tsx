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

/**
 * Six, and the grid is 2-up then 3-up, because those are the only numbers that
 * work together.
 *
 * Behold's free plan caps a feed at six posts. Six into the previous 4-across
 * grid left two dead cells in the last row on every desktop view. Six divides
 * exactly by both 2 and 3, so every row is full at every breakpoint.
 *
 * Raising this beyond six needs a paid Behold plan AND a column count that
 * still divides it — 8 wants 2/4, 9 wants 3. Change both or not at all.
 */
const TILE_COUNT = 6;

export async function InstagramStrip() {
  const posts = await getRecentPosts(TILE_COUNT);

  return (
    <section className="border-t border-line py-20 md:py-28">
      <div className="container-page">
        <Reveal className="flex flex-wrap items-end justify-between gap-5">
          {/*
            The heading has to survive whatever gets posted next.

            "Work in progress" was a promise the feed does not keep — it is
            mostly finished rooms, walkthrough reels and the occasional client
            testimonial. "Recently completed" describes that, and stays true
            without anyone having to remember to curate for it.

            The eyebrow names the source, so a visitor knows before clicking
            that these tiles lead off-site.
          */}
          <div>
            <p className="label-eyebrow">On Instagram</p>
            <h2 className="mt-3 font-display text-3xl text-ink md:text-4xl">
              Recently completed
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

        <ul className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
          {posts.length > 0
            ? posts.map((post) => (
                <li key={post.id}>
                  <InstagramTile post={post} />
                </li>
              ))
            : // Fallback: quiet placeholder tiles at the same count and ratio, so
              // a recovering feed slots straight back in with no visual jump.
              Array.from({ length: TILE_COUNT }).map((_, i) => (
                <li key={i}>
                  <MediaFrame ratio="1/1" className="bg-surface" />
                </li>
              ))}
        </ul>
      </div>
    </section>
  );
}
