import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { getPublishedDestinations } from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/constants";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "Explore Oman, Kerala, India, and international destinations with Royal Mumtaz Tour & Travel.",
};

export default async function DestinationsPage() {
  const destinations = await getPublishedDestinations();

  return (
    <SiteShell solidNavbar>
      <section className="pt-32 pb-20 bg-midnight text-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-3">
              <span className="gold-divider" />
              <span className="text-[11px] tracking-[0.24em] uppercase text-champagne font-medium">
                Destinations
              </span>
            </div>
            <h1 className="font-editorial text-4xl sm:text-6xl leading-tight">
              Where Would You Like to Go?
            </h1>
            <p className="text-base text-white/80 leading-relaxed">
              We coordinate travel enquiries across Oman, Kerala, other regions
              of India, and international destinations. Availability and quotes
              are confirmed directly upon enquiry.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {destinations.map((dest) => (
            <article
              key={dest.id}
              className="group bg-white border border-midnight/10 overflow-hidden flex flex-col"
            >
              <div className="relative h-72 overflow-hidden bg-midnight">
                <img
                  src={dest.image_url}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <span className="absolute top-4 left-4 bg-midnight/90 text-champagne px-3 py-1 text-[10px] tracking-[0.18em] uppercase">
                  {dest.region}
                </span>
              </div>
              <div className="p-8 flex-1 flex flex-col space-y-4">
                <p className="text-[11px] tracking-[0.18em] uppercase text-champagne font-medium">
                  {dest.tagline}
                </p>
                <h2 className="font-editorial text-4xl text-midnight">
                  {dest.name}
                </h2>
                <p className="text-sm text-charcoal/75 leading-relaxed flex-1">
                  {dest.description}
                </p>
                <div className="pt-4 flex flex-wrap gap-3">
                  <Link
                    href={
                      dest.region === "India"
                        ? "/contact?service=India%20Tour"
                        : dest.region === "International"
                          ? "/contact?service=International%20Tour"
                          : `/packages?destination=${encodeURIComponent(dest.name)}`
                    }
                    className="inline-flex items-center gap-2 px-5 py-3 border border-midnight/20 text-midnight text-xs tracking-[0.16em] uppercase font-medium hover:border-midnight transition-colors"
                  >
                    {dest.region === "India" || dest.region === "International"
                      ? "Contact Us"
                      : "Explore Packages"}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello Royal Mumtaz Tour & Travel, I am interested in travelling to ${dest.name}. Could you please share available options?`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-midnight text-champagne text-xs tracking-[0.16em] uppercase font-medium hover:bg-royal transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Enquire Now
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
