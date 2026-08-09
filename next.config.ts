import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /**
   * ⚠️  TEMPORARY WORKAROUND — LOCAL MACHINE ONLY.
   *
   * `.next/server/app/design-ideas/[slug]/page` on this disk reports as empty
   * yet `rmdir` returns ENOTEMPTY, so every build fails trying to clear it.
   * That is APFS metadata corruption on /dev/disk7s1, not a Next.js problem —
   * files elsewhere in node_modules were also unreadable with EILSEQ.
   *
   * Building into a fresh directory sidesteps the damaged one. Delete this
   * whole block after running Disk Utility → First Aid on the volume (or
   * moving the project to the internal drive), then remove the stale `.next`.
   *
   * Scoped to non-Vercel builds deliberately: Vercel's build pipeline expects
   * Next's default `.next` output, and a custom `distDir` is a known way to
   * get a deploy that builds cleanly and then serves nothing. The damaged
   * disk does not exist on their builders, so the workaround is not needed
   * there — and must not be applied there.
   */
  ...(process.env.VERCEL ? {} : { distDir: ".next-build" }),
  /**
   * `md`/`mdx` are added so the design-ideas and guides libraries can be
   * authored as content files. Note that articles live under `content/` and
   * are imported by route handlers rather than being routes themselves — the
   * extension is still required for the loader to pick them up.
   */
  pageExtensions: ["ts", "tsx", "js", "jsx", "md", "mdx"],
  images: {
    // AVIF first, WebP fallback. On a photography-led site over Indian mobile
    // networks this is the single largest performance lever available.
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      // Behold's image CDN
      { protocol: "https", hostname: "**.behold.so" },
      { protocol: "https", hostname: "behold.pictures" },
      { protocol: "https", hostname: "**.behold.pictures" },
      // Instagram / Meta CDNs, in case a provider returns original media URLs.
      // Note: these links expire, which is exactly why we never persist them.
      { protocol: "https", hostname: "**.cdninstagram.com" },
      { protocol: "https", hostname: "**.fbcdn.net" },
      // YouTube poster frames for the lazy video facade — see VideoFacade.tsx.
      // Only the thumbnail host; the player itself is never loaded from here.
      { protocol: "https", hostname: "i.ytimg.com" },
    ],
  },
};

const withMDX = createMDX();

export default withMDX(nextConfig);
