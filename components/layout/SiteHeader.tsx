"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import {
  instagramUrl,
  isNavGroup,
  navLinks,
  type NavGroup,
  PRIMARY_CTA,
  siteConfig,
} from "@/lib/site-config";
import { WhatsAppCtaLink } from "@/components/cta/WhatsAppCtaLink";
import {
  FacebookIcon,
  InstagramIcon,
  YouTubeIcon,
} from "@/components/ui/BrandIcons";
import { LogoMark } from "@/components/ui/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

/**
 * Nav links sit at FULL ink, not muted.
 *
 * Muted grey is right for supporting copy and wrong for primary navigation:
 * these are the main routes through the site, and greying them made the whole
 * bar read as disabled. Hover moves to the accent instead, so there is still
 * somewhere for the state to go.
 */
const navLinkClass =
  "label-menu text-ink transition-colors duration-200 hover:text-accent";

/**
 * The utility strip's social row.
 *
 * WhatsApp is deliberately absent: it is a conversion path, not a profile, and
 * it already has the floating button and the sticky mobile bar. Putting it in
 * a row of profile links would bury the one action people actually take.
 */
const socialLinks = [
  { href: instagramUrl, label: "Instagram", Icon: InstagramIcon },
  { href: siteConfig.social.facebook, label: "Facebook", Icon: FacebookIcon },
  { href: siteConfig.social.youtube, label: "YouTube", Icon: YouTubeIcon },
] as const;

/**
 * Desktop dropdown for a nav group.
 *
 * Opens on hover AND on click/focus. Hover alone would make the group
 * unreachable by keyboard and unusable on a touch-capable laptop; click alone
 * would feel sluggish against a pointer. Escape closes it and returns focus
 * to the trigger.
 *
 * The panel is padded above rather than gapped, so the pointer can travel from
 * trigger to panel without crossing dead space and dismissing the menu.
 */
function NavDropdown({ group }: { group: NavGroup }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    // Any click outside dismisses — including on another dropdown's trigger.
    function onPointerDown(e: PointerEvent) {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    }

    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      // Closes when focus leaves the group entirely, so tabbing past it tidies up.
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={cn(navLinkClass, "flex cursor-pointer items-center gap-1.5")}
      >
        {group.label}
        <ChevronDown
          aria-hidden="true"
          className={cn(
            "size-3 transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>

      <div
        hidden={!open}
        className="absolute top-full left-1/2 z-10 -translate-x-1/2 pt-4"
      >
        <ul className="min-w-60 border border-line bg-bg py-2 shadow-sm shadow-ink/5">
          {group.items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block px-6 py-3.5 font-menu text-base text-ink transition-colors duration-200 hover:bg-surface hover:text-accent"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Drives the drop shadow only — the CTA this used to reveal now lives
  // permanently in the utility strip.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock background scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Escape closes the menu.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // The bar is always opaque — never transparent over the hero — so the mark
  // and the nav sit on a known background rather than on whatever part of a
  // photograph happens to be behind them.
  //
  // The shadow appears on scroll instead, so there is still a sense of the
  // page moving beneath a fixed bar.
  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/95 backdrop-blur-sm",
        "transition-shadow duration-500 ease-[var(--ease-calm)]",
        scrolled && "shadow-sm shadow-ink/5",
      )}
    >
      {/*
        UTILITY STRIP.

        Everything a visitor who has already decided needs: how to call, where
        to find you socially, and the booking button — held above the nav so it
        is permanently reachable without competing with it.

        Hidden below `md`. On a phone the sticky bottom bar already carries the
        call and the CTA, and repeating them here would eat a third of a small
        screen before any content appears.
      */}
      <div className="hidden border-b border-line bg-surface md:block">
        <div className="flex h-10 items-center gap-6 pr-10 pl-10 lg:pr-16 lg:pl-16">
          <a
            href={`tel:${siteConfig.contact.phone}`}
            className="text-xs text-ink transition-colors duration-200 hover:text-accent"
          >
            {siteConfig.contact.phoneDisplay}
          </a>

          <span aria-hidden="true" className="text-xs text-ink-muted">
            ·
          </span>

          <span className="hidden text-xs text-ink-muted lg:inline">
            {siteConfig.hours.display}
          </span>

          <div className="ml-auto flex items-center gap-1">
            {socialLinks.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                title={label}
                className="flex size-9 items-center justify-center text-ink-muted transition-colors duration-200 hover:text-accent"
              >
                <Icon className="size-4" />
              </a>
            ))}

            {/* WhatsApp rather than the consultation form: from the header
                the fastest path is a conversation already in progress, not a
                five-field form. The form is still the CTA everywhere else. */}
            <WhatsAppCtaLink
              source="header_utility"
              label={PRIMARY_CTA.label}
              variant="primary"
              size="md"
              className="ml-4"
            />
          </div>
        </div>
      </div>

      {/*
        MAIN BAR — brand left, navigation right.

        NOT `container-page`. The container's left padding scales 24 → 40 →
        64px, which put the mark well inside the hero photograph's left edge —
        the two never lined up. This row is full-bleed instead: the brand
        starts at x=0, exactly where the hero image starts, so the page has one
        left edge rather than two. Padding survives on the right only.

        The nav is pushed right by `ml-auto` rather than sitting beside the
        brand, which is what was crowding it.
      */}
      <div className="flex h-24 items-center gap-10 pr-6 md:h-26 md:pr-10 lg:pr-16">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-4 md:gap-5"
          aria-label={`${siteConfig.name} — home`}
          onClick={() => setMenuOpen(false)}
        >
          {/*
            The HOUSE MARK only. The full artwork carries its own
            "DESIGN DWELLERS STUDIO", so pairing it with the name below would
            print the name twice. Set as live text instead, the name stays
            sharp at any size — which a rasterised wordmark cannot.

            No panel behind it in either theme: the artwork would vanish on the
            dark bar (1.25:1), so Logo.tsx ships a reversed cut for dark rather
            than an ivory rectangle behind the original.
          */}
          <LogoMark height={54} priority className="md:hidden" />
          <LogoMark height={72} priority className="hidden md:block" />

          {/* Title-case serif name over small-caps sans "STUDIO" — see
              `brand-wordmark` in app/globals.css for why the case differs
              from the nav's. */}
          <span className="brand-wordmark text-ink">
            <span className="block">Design Dwellers</span>
            <span className="brand-wordmark-sub mt-1 block">Studio</span>
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="ml-auto hidden items-center gap-8 md:flex lg:gap-10"
        >
          {navLinks.map((entry) =>
            isNavGroup(entry) ? (
              <NavDropdown key={entry.label} group={entry} />
            ) : (
              <Link key={entry.href} href={entry.href} className={navLinkClass}>
                {entry.label}
              </Link>
            ),
          )}
        </nav>

        {/*
          The scroll-triggered CTA that used to live here is gone: the utility
          strip above now carries the booking button permanently, and two of
          the same button in one header is just noise.

          A preference control, not a destination — so the toggle sits last and
          never competes with the nav.
        */}
        <ThemeToggle className="-mr-2 ml-6 hidden md:flex" />

        {/* On mobile the toggle sits outside the drawer: changing theme is a
            one-tap decision and should not require opening a menu first. */}
        <div className="ml-auto flex items-center gap-1 md:hidden">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="-mr-3 flex size-11 cursor-pointer items-center justify-center text-ink"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu. The CTA is omitted here — the sticky bottom bar already
          carries it, and repeating it would just add noise. */}
      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="border-t border-line bg-bg md:hidden"
      >
        {/* Sectioned rather than a flat list: on a phone the grouping is what
            keeps eleven destinations scannable. Groups are shown expanded —
            an accordion here would hide the very thing the visitor opened
            the menu to find. */}
        <nav aria-label="Mobile" className="container-page flex flex-col py-6">
          {navLinks.map((entry) =>
            isNavGroup(entry) ? (
              <div key={entry.label} className="border-b border-line/60 py-4">
                <p className="label-eyebrow">{entry.label}</p>
                <div className="mt-3 flex flex-col gap-3">
                  {entry.items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="font-menu text-2xl font-medium text-ink"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={entry.href}
                href={entry.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-line/60 py-4 font-menu text-2xl font-medium text-ink"
              >
                {entry.label}
              </Link>
            ),
          )}
        </nav>
      </div>
    </header>
  );
}
