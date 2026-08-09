# Design Dwellers Studio — Website

Luxury home interiors, Whitefield, Bengaluru.

The site has **one objective**: get visitors to book a free consultation, via the
form, WhatsApp, or Instagram. Design decisions that competed with that were cut.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind v4 · MDX · Zod ·
Resend · Behold.so

---

## Running it

```bash
npm install
cp .env.example .env.local   # then fill it in — see below
npm run dev                  # http://localhost:3000
```

```bash
npm run build      # production build
npm run start      # serve the production build
npx tsc --noEmit   # typecheck
npx eslint .       # lint
```

The site runs with **no environment variables at all** — the Instagram section
falls back to placeholder tiles and the form returns a friendly error pointing
at WhatsApp. Configure the variables below to switch each capability on.

---

## Environment variables

See `.env.example` for the full annotated list. In short:

| Variable | Required | Purpose |
|---|---|---|
| `RESEND_API_KEY`, `LEAD_FROM_EMAIL` | **Yes** | How consultation leads reach you |
| `LEAD_TO_EMAIL` | No | Defaults to `siteConfig.contact.email` |
| `NEXT_PUBLIC_META_PIXEL_ID` | No | Meta Pixel. Required before running Facebook/Instagram ads; leave blank locally |
| `BEHOLD_FEED_ID` | No | Live Instagram feed |
| `WHATSAPP_*` | No | WhatsApp alert when a lead arrives |

---

## Two things that will bite if forgotten

**1. Instagram needs a Business or Creator account.**
Meta permanently shut down the Basic Display API on 4 December 2024. No provider
— Behold or otherwise — can read a personal account. Convert the account first.

**2. The WhatsApp owner alert needs an approved template.**
Business-initiated WhatsApp messages must use a pre-approved template; free-form
text is rejected. Create a UTILITY template named `new_consultation_lead` with
four body variables (name, phone, locality, scope).

Email delivery is independent of this, so leads are never blocked waiting on
Meta's approval.

---

## Where things live

```
lib/site-config.ts           ← ALL brand, contact and address data, plus `locations`. Single source of truth.
lib/content.ts               ← Placeholder projects/process copy (a CMS replaces this later)
lib/lead-schema.ts           ← Lead validation — a discriminated union over all three sources
lib/consultation-schema.ts   ← The consultation form's own fields, reused by lead-schema
lib/quote.ts                 ← The estimator. Pure and unit-testable; anchored to published prices
lib/articles.ts              ← Indexes content/**/*.mdx. SERVER ONLY — imports node:fs
lib/article-types.ts         ← The pure half of the above, safe to import from client components
lib/city-landing.ts          ← Copy for the /[citySlug] SEO pages
lib/theme.ts                 ← Theme storage key + the blocking pre-hydration script
lib/instagram/provider.ts    ← THE SWAP POINT — change provider by editing this one file
lib/instagram/behold.ts      ← Behold implementation
lib/notify/email.ts          ← Resend lead delivery
lib/notify/whatsapp-alert.ts ← WhatsApp Cloud API owner alert (optional)
app/api/lead/route.ts        ← All lead intake. /api/consultation forwards here
app/globals.css              ← Design tokens, all contrast-verified
mdx-components.tsx           ← MANDATORY for App Router MDX; maps MDX onto the type scale
components/ui/MediaFrame.tsx ← Renders a photo, or a placeholder at the same exact ratio
```

`lib/articles.ts` imports `server-only` deliberately. It reads the filesystem,
and without that guard a client component importing one date helper from it
drags `node:fs` into the browser bundle and the build fails. Import from
`lib/article-types.ts` on the client instead.

### Swapping the Instagram provider

Every consumer imports `getRecentPosts` from `lib/instagram/provider.ts` and
nothing else. Moving to the direct Meta Graph API means rewriting that one file.
No call site changes.

---

## Adding real photography

`MediaFrame` renders a placeholder at the exact final aspect ratio, so adding a
photo is a one-line change with **zero layout impact**:

```tsx
<MediaFrame caption="Hero photograph" />                            // before
<MediaFrame src="/images/living-room-wide.jpg" alt="Living room, Whitefield" /> // after
```

In development each placeholder displays its required ratio and minimum
resolution in the corner. Those labels never ship to production.

Minimum resolutions: **3:2** 2400×1600 · **4:5** 1600×2000 · **16:9** 2560×1440 ·
**21:9** 2800×1200 · **1:1** 1600×1600.

---

## Design system

**Two themes, dark by default**, with a toggle in the header.

The dark theme is not an inversion of the light one. It is built from the
logo's own artwork — the deep teal blob and the gold monogram — so the dark
site is the brand's native register rather than a filter over the ivory one.

The rule that makes this work: **components never name a raw colour.** They use
semantic tokens (`bg`, `ink`, `accent`, `cta-*`, `panel-*`) which flip per
theme. Raw brand colours flip for nobody, and are used only where a value must
hold across both themes — over photography, or inside a brand mark.

| Token | Dark (default) | Notes |
|---|---|---|
| `--color-bg` | `#01212A` | The logo's own teal |
| `--color-ink` | `#FAF7F4` | 15.71:1 — AAA |
| `--color-ink-muted` | `#DBD6D0` | 11.61:1. Deliberately brighter than it looks like it needs to be — light-on-dark reads thinner than the same value on ivory |
| `--color-line` | `#1C3F4B` | Hairlines between content |
| `--color-line-strong` | `#5A8CA0` | 4.55:1. **Form control borders.** WCAG 1.4.11 wants 3:1 on anything bounding a control, which a content hairline never reaches |
| `--color-accent` | `#D4BC72` | 8.97:1 — AAA |
| `--color-cta-bg` / `-ink` | `#CAB061` / `#01212A` | 7.90:1. The logo's own pairing |

Light-theme overrides live under `:root[data-theme="light"]`. There is no
`prefers-color-scheme` block — it would mean maintaining the palette twice.
`lib/theme.ts` sets `data-theme` before first paint, so there is no flash.

Two constraints worth knowing before editing colour:

- On **light**, gold is decorative only (1.99:1 on ivory). Small accent text
  uses `--color-brass-deep`. On dark, gold clears AA, so that split disappears.
- The logo's crimson is deliberately **not** a token. Red reads as an error
  state in UI, so it stays inside the artwork.

### The logo

Four files, two cuts of the same artwork:

```
public/dds-logo.png   / dds-logo-dark.png   ← full lockup
public/dds-mark.png   / dds-mark-dark.png   ← house mark, used in the header
```

`components/ui/Logo.tsx` renders both variants and CSS shows one, keyed off
`data-theme`. The `-dark` files are a **derived** reversed cut, not artwork
from the designer — replacing them with a properly authored version is on the
list below.

The reason a second cut exists at all: the artwork's ink is `#07343B` against a
dark bar at `#01212A`, which is **1.25:1**. No blend mode rescues that, and the
logo must not be recoloured, so the alternative — an ivory panel behind the
mark on every dark page — was rejected as worse.

The header is permanently opaque in both themes. The mark sits on a known
background rather than on whatever part of a photograph happens to be behind it.

Type: **Cormorant Garamond** (display) · **Jost** (body) · **Playfair Display**
(brand wordmark), via `next/font`.

**Do not add a colour without measuring its contrast ratio first.**

---

## Deliberately not done

Each of these was considered and rejected:

- **Exit-intent pop-ups, countdown timers, discount banners** — measurably
  damage a premium brand.
- **Fabricated testimonials** — `testimonials` in `lib/content.ts` is empty on
  purpose. The section renders nothing until real, attributed quotes exist.
- **`aggregateRating` in the JSON-LD** — review schema without genuine reviews
  behind it is a manual-action risk.
- **Instagram as the main portfolio** — social images are compressed and
  inconsistently lit. Curated work leads; the live feed is secondary.
- **A customer login portal, franchise and designer-recruitment pages** — no
  such programmes were confirmed to exist.
- **A single-figure price on `/quote`** — the estimator returns a *range* and
  says so. False precision on a number a client will hold you to is a
  commercial liability, not a conversion win.

---

## Things that are built but switched off

These render correctly and are gated on real-world facts, not on code:

| What | Gate | To turn on |
|---|---|---|
| Hyderabad studio, and its city landing page | `published: false` in `siteConfig.locations` | Add the real address, phone and hours, then flip the flag. It is excluded from nav, sitemap and JSON-LD until then |
| Seed articles in `content/` | `draft: true` | Both content libraries render empty in production by design — the seeds are structure, not copy to ship |
| Video walkthroughs, video testimonials | `walkthroughVideos` / `testimonialVideos` are empty | Add YouTube IDs. Both sections render nothing while empty rather than showing a placeholder |
| `testimonials` in `lib/content.ts` | empty | Real, attributed quotes only |

---

## Before launch

- [ ] Professional photography (**the single highest-return item on this list**)
- [ ] A wider hero re-export, ~2800px — the current file is 1536×1024 and
      upscales on a large display. No code change substitutes for it
- [ ] Confirm the turnkey package prices in `siteConfig.packages` — **`/quote`
      is built on them**, so a stale figure there is a stale figure everywhere
- [ ] A properly authored reversed logo from the designer, replacing the
      derived `-dark` cuts
- [ ] Convert Instagram to a Business/Creator account, connect Behold
- [ ] Resend account with a **verified sending domain**
- [ ] Submit the WhatsApp template for approval
- [ ] Legal review of `/privacy`, `/terms` and `/disclaimer` — all three are
      drafts, and `/privacy` does not yet cover DPDP Act obligations
- [ ] Real content to replace `lib/content.ts` placeholders

---

## Known issue: the build directory

`next.config.ts` sets `distDir: ".next-build"`, and `tsconfig.json` /
`eslint.config.mjs` both carry exclusions for `node_modules.corrupt.*`.

None of that is a design decision. The volume this repo lives on has files that
cannot be read (`EILSEQ`) and a directory that reports itself empty but refuses
`rmdir` — so `.next/` and `node_modules.corrupt.48654/` can be neither used nor
deleted. Run Disk Utility First Aid, or move the project to the internal drive;
then delete both directories and revert all three config changes.
