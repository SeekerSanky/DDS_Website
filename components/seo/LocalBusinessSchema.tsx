import {
  instagramUrl,
  publishedLocations,
  siteConfig,
  type StudioLocation,
} from "@/lib/site-config";

/**
 * LocalBusiness structured data.
 *
 * "Interior designers in Bangalore" is a high-intent local query, and this is
 * what lets Google associate the site with a real address, hours and service
 * area rather than treating it as a generic page.
 *
 * With more than one studio this emits an `@graph`: one branch node per
 * PUBLISHED location, each pointing back at the head office via `parentOrganization`.
 * That is the shape Google expects for a multi-location business — a single
 * node listing several addresses is ambiguous and tends to be ignored.
 *
 * Unpublished locations are excluded entirely. See `StudioLocation.published`
 * in lib/site-config.ts: a studio without a confirmed address must never reach
 * structured data, where a wrong address propagates into Maps and the
 * knowledge panel.
 *
 * NOTE: there is deliberately no `aggregateRating` here. Review schema without
 * genuine, verifiable reviews behind it is a manual-action risk, not a
 * shortcut. Add it only once real reviews exist and are displayed on the page.
 */

const HQ_ID = `${siteConfig.url}/#business`;

function locationNode(location: StudioLocation) {
  const isHq = location.isHeadOffice;

  return {
    "@type": "HomeAndConstructionBusiness",
    "@id": isHq ? HQ_ID : `${siteConfig.url}/#studio-${location.slug}`,
    name: isHq
      ? siteConfig.legal.registeredName
      : `${siteConfig.name} — ${location.city}`,
    ...(isHq && { alternateName: siteConfig.name }),
    ...(isHq && { description: siteConfig.description }),
    ...(isHq && { foundingDate: String(siteConfig.legal.foundedYear) }),
    ...(isHq
      ? { url: siteConfig.url }
      : {
          url: `${siteConfig.url}/experience-centre/${location.slug}`,
          parentOrganization: { "@id": HQ_ID },
        }),
    telephone: location.phone,
    email: siteConfig.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: [location.address.street, location.address.locality]
        .filter(Boolean)
        .join(", "),
      addressLocality: location.address.city,
      addressRegion: location.address.region,
      postalCode: location.address.postalCode,
      addressCountry: location.address.country,
    },
    // Omitted rather than guessed when a studio has no surveyed coordinates.
    ...(location.geo && {
      geo: {
        "@type": "GeoCoordinates",
        latitude: location.geo.latitude,
        longitude: location.geo.longitude,
      },
    }),
    ...(location.mapUrl && { hasMap: location.mapUrl }),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [...location.hours.days],
        opens: location.hours.opens,
        closes: location.hours.closes,
      },
    ],
    areaServed: { "@type": "City", name: location.city },
    knowsLanguage: [...siteConfig.languages],
    sameAs: [
      instagramUrl,
      siteConfig.social.facebook,
      siteConfig.social.youtube,
    ],
    slogan: siteConfig.tagline,
  };
}

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": publishedLocations.map(locationNode),
  };

  return (
    <script
      type="application/ld+json"
      // Values come from our own config, not user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
