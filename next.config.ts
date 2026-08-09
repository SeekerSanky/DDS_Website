import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /*
   * NOTE: no `distDir` here, deliberately.
   *
   * This project briefly built into `.next-build` to dodge APFS corruption on
   * the dev machine, where rmdir on .next/server/app/design-ideas/[slug]/page
   * returned ENOTEMPTY and failed every build. The damaged directory has since
   * been renamed out of the way, so the default output works again.
   *
   * Do not reintroduce a custom distDir. Vercel's pipeline is built around
   * Next's default output, and a non-standard one produced deployments that
   * built successfully, reported every route in the log, and then served a
   * bare 404 on every path — the hardest class of deploy bug to diagnose,
   * because nothing anywhere reports an error.
   */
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
