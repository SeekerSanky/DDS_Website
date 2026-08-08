import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
// The footer lists every destination flat — grouping is a space constraint of
// the header bar, and the footer has no such constraint.
import {
  flatNavLinks,
  legalLinks,
  siteConfig,
  instagramUrl,
  PRIMARY_CTA,
} from "@/lib/site-config";
import { whatsappLink } from "@/lib/whatsapp";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Logo } from "@/components/ui/Logo";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-page py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            {/* Larger here than in the header — the footer is where the lockup
                has room to be read properly, wordmark included. Same plate as
                the header carries it on dark; see app/globals.css. */}
            <span className="logo-card">
              <Logo height={84} />
            </span>
            <p className="mt-5 max-w-xs text-sm text-ink-muted">
              {siteConfig.tagline}
            </p>

            <Link
              href={PRIMARY_CTA.href}
              className="mt-8 inline-block border-b border-accent-soft pb-1 label-caps text-ink transition-colors duration-200 hover:text-accent"
            >
              {PRIMARY_CTA.label}
            </Link>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="label-eyebrow">Explore</h2>
            <ul className="mt-5 space-y-3">
              {flatNavLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-muted transition-colors duration-200 hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ink-muted transition-colors duration-200 hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="label-eyebrow">Get in touch</h2>
            <ul className="mt-5 space-y-3.5">
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-3 text-sm text-ink-muted transition-colors duration-200 hover:text-ink"
                >
                  <WhatsAppIcon className="size-4" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-3 text-sm text-ink-muted transition-colors duration-200 hover:text-ink"
                >
                  <InstagramIcon className="size-4" />@
                  {siteConfig.social.instagram}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex min-h-11 items-center gap-3 text-sm text-ink-muted transition-colors duration-200 hover:text-ink"
                >
                  <Mail size={16} aria-hidden="true" />
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-ink-muted">
                <MapPin size={16} aria-hidden="true" />
                {siteConfig.city}, {siteConfig.state}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-line pt-8">
          <p className="text-xs text-ink-muted">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
