import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { BUSINESS, SERVICES, buildWhatsAppUrl } from "@/lib/constants";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Royal Mumtaz Tour & Travel — your travel partner in Oman, Kerala and beyond.",
};

export default function AboutPage() {
  return (
    <SiteShell solidNavbar>
      <section className="pt-32 pb-20 bg-midnight text-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-3">
              <span className="gold-divider" />
              <span className="text-[11px] tracking-[0.24em] uppercase text-champagne font-medium">
                About Us
              </span>
            </div>
            <h1 className="font-editorial text-4xl sm:text-6xl leading-tight">
              {BUSINESS.name}
            </h1>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              {BUSINESS.tagline}
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-editorial text-3xl sm:text-4xl text-midnight">
              Dedicated Travel Support Across Oman, Kerala &amp; International
              Routes
            </h2>
            <p className="text-[15px] text-charcoal/80 leading-relaxed">
              Royal Mumtaz Tour &amp; Travel assists individuals, families, and
              groups with domestic and international travel needs. Our primary
              focus connects travellers in Oman and Kerala, India, while
              supporting wider holiday and pilgrimage journeys.
            </p>
            <p className="text-[15px] text-charcoal/80 leading-relaxed">
              We coordinate travel services under one roof — including flight
              ticketing, Oman and UAE visa assistance, hotel reservations, tour
              packages, airport transfers, Umrah and Hajj travel arrangements,
              and travel insurance assistance. We also highlight Oman
              accommodation and food facilities subject to confirmation of
              exact arrangements.
            </p>
            <p className="text-[15px] text-charcoal/80 leading-relaxed">
              Every enquiry is handled directly through WhatsApp or our website
              enquiry form, allowing us to share accurate options based on your
              preferred travel dates, route, and budget.
            </p>

            <div className="pt-4 flex flex-wrap gap-4">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-midnight text-champagne text-xs tracking-[0.16em] uppercase font-medium hover:bg-royal transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-midnight/25 text-midnight text-xs tracking-[0.16em] uppercase font-medium hover:border-midnight transition-colors"
              >
                Send an Enquiry
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-midnight/10 p-8 space-y-5">
            <h3 className="font-editorial text-2xl text-midnight">
              Services We Coordinate
            </h3>
            <ul className="space-y-3 text-sm text-charcoal/80">
              {SERVICES.map((s) => (
                <li
                  key={s.id}
                  className="flex items-center justify-between pb-2.5 border-b border-midnight/5 last:border-0"
                >
                  <span>{s.title}</span>
                  <Link
                    href={`/services#${s.slug}`}
                    className="text-[11px] tracking-[0.14em] uppercase text-champagne hover:text-midnight"
                  >
                    View
                  </Link>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-midnight/10">
              <p className="text-[11px] tracking-[0.18em] uppercase text-charcoal/55">
                WhatsApp Contact
              </p>
              <p className="font-editorial text-2xl text-midnight mt-1">
                {BUSINESS.whatsappDisplay}
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
