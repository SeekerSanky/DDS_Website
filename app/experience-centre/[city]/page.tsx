import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { LocationDetail } from "@/components/locations/LocationDetail";
import { ConsultationCta } from "@/components/sections/ConsultationCta";
import { formatAddress, getLocation, locations, siteConfig } from "@/lib/site-config";

type Params = { params: Promise<{ city: string }> };

/**
 * Every location gets a page, published or not, so an unpublished studio can
 * be reviewed at its real URL before launch. Nothing links to it and it is
 * excluded from the sitemap and schema — see `published` in lib/site-config.ts.
 */
export function generateStaticParams() {
  return locations.map((l) => ({ city: l.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { city } = await params;
  const location = getLocation(city);
  if (!location) return {};

  return {
    title: `Experience Centre — ${location.city}`,
    description: `Visit the ${siteConfig.name} experience centre in ${location.city}. ${location.hours.display}.`,
    // An unconfirmed studio must not be indexed, however it is reached.
    ...(!location.published && { robots: { index: false, follow: false } }),
  };
}

export default async function LocationPage({ params }: Params) {
  const { city } = await params;
  const location = getLocation(city);
  if (!location) notFound();

  const address = formatAddress(location);

  return (
    <>
      <PageHeader
        eyebrow={location.isHeadOffice ? "Head office" : "Experience Centre"}
        title={`Our ${location.city} studio.`}
        intro={
          address
            ? "Bring your floor plan. See the materials, open the hardware, and ask the awkward questions in person."
            : "This studio is opening soon — details will be confirmed here shortly."
        }
      />

      <LocationDetail location={location} />

      <ConsultationCta />
    </>
  );
}
