import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, MessageCircle, X } from "lucide-react";
import { buildPackageWhatsAppUrl } from "@/lib/constants";
import { formatPackagePrice, getPackageBySlug } from "@/lib/data";
import { SiteShell } from "@/components/SiteShell";
import { EnquiryForm } from "@/components/EnquiryForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = await getPackageBySlug(slug);
  if (!pkg) {
    return { title: "Package Not Found" };
  }
  return {
    title: pkg.title,
    description: pkg.summary,
  };
}

export default async function PackageDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = await getPackageBySlug(slug);
  if (!pkg) {
    notFound();
  }

  return (
    <SiteShell solidNavbar>
      <section className="pt-28 bg-midnight text-white">
        <div className="relative h-[420px] sm:h-[480px] overflow-hidden">
          <img
            src={pkg.image_url}
            alt={pkg.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/50 to-midnight/20" />
          <div className="absolute inset-0 flex items-end">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 pb-12 w-full">
              <Link
                href="/packages"
                className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-champagne hover:text-white mb-5 transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Packages
              </Link>
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="bg-midnight/90 border border-champagne/60 text-champagne px-3 py-1 text-[10px] tracking-[0.18em] uppercase">
                  {pkg.destination}
                </span>
                {pkg.is_demo && (
                  <span className="bg-champagne text-midnight px-3 py-1 text-[10px] tracking-[0.16em] uppercase font-semibold">
                    Sample Demonstration Package
                  </span>
                )}
              </div>
              <h1 className="font-editorial text-4xl sm:text-6xl text-white">
                {pkg.title}
              </h1>
              <p className="mt-3 text-sm tracking-[0.12em] uppercase text-white/75">
                {pkg.duration}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-ivory">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-12">
            <div className="bg-white border border-midnight/10 p-8 space-y-4">
              <h2 className="font-editorial text-3xl text-midnight">
                Package Overview
              </h2>
              <p className="text-[15px] text-charcoal/80 leading-relaxed">
                {pkg.overview || pkg.summary}
              </p>
            </div>

            {pkg.itinerary && pkg.itinerary.length > 0 && (
              <div className="bg-white border border-midnight/10 p-8 space-y-6">
                <h2 className="font-editorial text-3xl text-midnight">
                  Itinerary Outline
                </h2>
                <div className="space-y-5">
                  {pkg.itinerary.map((step) => (
                    <div
                      key={step.day}
                      className="flex gap-5 pb-5 border-b border-midnight/10 last:border-0 last:pb-0"
                    >
                      <div className="w-16 shrink-0">
                        <span className="text-[10px] tracking-[0.2em] uppercase text-champagne font-semibold block">
                          Day
                        </span>
                        <span className="font-editorial text-3xl text-midnight">
                          0{step.day}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-editorial text-2xl text-midnight">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-charcoal/75 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white border border-midnight/10 p-7 space-y-4">
                <h3 className="font-editorial text-2xl text-midnight">
                  Inclusions
                </h3>
                <ul className="space-y-2.5 text-sm text-charcoal/80">
                  {pkg.inclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-champagne shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-midnight/10 p-7 space-y-4">
                <h3 className="font-editorial text-2xl text-midnight">
                  Exclusions
                </h3>
                <ul className="space-y-2.5 text-sm text-charcoal/80">
                  {pkg.exclusions.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <X className="w-4 h-4 text-charcoal/45 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-midnight text-white p-8 space-y-5">
              <div>
                <p className="text-[10px] tracking-[0.2em] uppercase text-champagne">
                  Starting Price
                </p>
                <p className="font-editorial text-4xl text-white mt-1">
                  {formatPackagePrice(pkg.price, pkg.currency)}
                </p>
                {pkg.is_demo && (
                  <p className="text-xs text-white/65 mt-2">
                    Final quotes are confirmed directly by Royal Mumtaz Tour
                    &amp; Travel upon enquiry.
                  </p>
                )}
              </div>
              <a
                href={buildPackageWhatsAppUrl(pkg.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-champagne text-midnight text-xs tracking-[0.18em] uppercase font-semibold hover:bg-champagne-light transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Enquire on WhatsApp
              </a>
            </div>

            <EnquiryForm
              compact
              packageTitle={pkg.title}
              defaultDestination={pkg.destination}
              defaultService={
                pkg.category === "Oman"
                  ? "Oman Tour"
                  : pkg.category === "Kerala"
                    ? "Kerala Tour"
                    : pkg.category === "India"
                      ? "India Tour"
                      : pkg.category === "Pilgrimage"
                        ? "Umrah"
                        : "International Tour"
              }
            />
          </aside>
        </div>
      </section>
    </SiteShell>
  );
}
