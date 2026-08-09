import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost, Playfair_Display } from "next/font/google";
import { siteConfig } from "@/lib/site-config";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { StickyMobileBar } from "@/components/cta/StickyMobileBar";
import { WhatsAppFloat } from "@/components/cta/WhatsAppFloat";
import { LocalBusinessSchema } from "@/components/seo/LocalBusinessSchema";
import { AttributionCapture } from "@/components/analytics/AttributionCapture";
import { MetaPixel } from "@/components/analytics/MetaPixel";
import { THEME_SCRIPT } from "@/lib/theme";
import "./globals.css";

/**
 * Fonts are self-hosted by next/font — no render-blocking request to
 * Google, no layout shift, Latin subset only.
 */
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

/**
 * Navigation only — see `--font-menu` in app/globals.css.
 *
 * 500 and 600 are the weights carried, not 400. Playfair is a high-contrast
 * display face: its hairlines are drawn to be seen large, and at the 13px the
 * nav runs at, 400 thins out to nearly nothing on the dark theme. The heavier
 * cut keeps the stroke.
 */
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  /**
   * `./` resolves against the CURRENT route, not metadataBase, so one
   * declaration here gives every page its own canonical. Without it, every ad
   * click arriving as `?fbclid=…` is a separate indexable URL.
   */
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: siteConfig.name,
    url: "./",
    /**
     * ⚠️  Do NOT set `title`/`description` here.
     *
     * Metadata merges shallowly and `openGraph` is overwritten wholesale by
     * the last segment that defines it — so a value set at this level is
     * inherited by every page that does not declare its own `openGraph`,
     * which is all of them. Setting them here made every route share the
     * homepage's share preview: an ad to /quote previewed as the generic
     * site. Left absent, Next fills og:title and og:description from each
     * page's own `title` and `description`.
     */
  },
  twitter: {
    card: "summary_large_image",
    // Same reasoning as openGraph above — inherited titles break per-page cards.
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  // One entry per theme, so the browser chrome (mobile address bar, PWA
  // surround) matches the palette instead of staying ivory behind a dark page.
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#01212a" },
    { media: "(prefers-color-scheme: light)", color: "#faf7f4" },
  ],
  // Zoom is deliberately NOT disabled — restricting it is an accessibility failure.
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: the theme script below mutates `data-theme` on
    // this element before React hydrates, so the server and client markup
    // legitimately differ here. It is scoped to <html> only.
    <html
      lang="en-IN"
      className={`${cormorant.variable} ${jost.variable} ${playfair.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Safety net: if JS never loads, reveal-animated content must not stay invisible. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1 !important;transform:none !important;}`}</style>
        </noscript>
      </head>
      <body className="min-h-dvh antialiased">
        {/*
          Theme bootstrap — FIRST child of <body>, deliberately.

          As the first thing in the body it is parsed and executed
          synchronously, before any markup below it is painted, so the theme is
          already correct on the very first frame. That is the guarantee this
          needs, and it is why it is a raw inline <script> rather than
          `next/script`: `beforeInteractive` runs after first paint, which
          would put the flash back.

          See lib/theme.ts for the resolution order.
        */}
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-sm focus:bg-ink focus:px-4 focus:py-3 focus:text-bg"
        >
          Skip to content
        </a>

        <SiteHeader />

        {/* Bottom padding on mobile clears the fixed conversion bar */}
        <main id="main" className="pb-20 md:pb-0">
          {children}
        </main>

        <SiteFooter />
        <WhatsAppFloat />
        <StickyMobileBar />
        <LocalBusinessSchema />
        <AttributionCapture />
        <MetaPixel />
      </body>
    </html>
  );
}
