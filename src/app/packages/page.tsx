import type { Metadata } from "next";
import { getPublishedPackages } from "@/lib/data";
import { SiteShell } from "@/components/SiteShell";
import { PackageCatalogue } from "@/components/PackageCatalogue";

export const metadata: Metadata = {
  title: "Tour Packages",
  description:
    "Browse Oman, Kerala, India, international, and pilgrimage tour package outlines from Royal Mumtaz Tour & Travel.",
};

export default async function PackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ destination?: string }>;
}) {
  const params = await searchParams;
  const packages = await getPublishedPackages();

  return (
    <SiteShell solidNavbar>
      <section className="pt-32 pb-20 bg-midnight text-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-3">
              <span className="gold-divider" />
              <span className="text-[11px] tracking-[0.24em] uppercase text-champagne font-medium">
                Tour Packages
              </span>
            </div>
            <h1 className="font-editorial text-4xl sm:text-6xl leading-tight">
              Explore Tour Packages
            </h1>
            <p className="text-base text-white/80 leading-relaxed">
              Listings marked as <strong>Sample</strong> are demonstration
              outlines only — final itineraries, accommodation, and pricing are
              confirmed individually upon enquiry.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-ivory">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <PackageCatalogue
            packages={packages}
            initialDestination={params.destination || ""}
          />
        </div>
      </section>
    </SiteShell>
  );
}
