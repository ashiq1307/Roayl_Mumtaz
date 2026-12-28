import type { Metadata } from "next";
import Link from "next/link";
import { Check, MessageCircle } from "lucide-react";
import { BUSINESS, SERVICES, buildServiceWhatsAppUrl } from "@/lib/constants";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Flight ticketing, Oman & UAE visa assistance, hotel reservations, tour packages, airport transfers, Umrah & Hajj travel assistance, and travel insurance.",
};

export default function ServicesPage() {
  return (
    <SiteShell solidNavbar>
      <section className="pt-32 pb-20 bg-midnight text-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-3">
              <span className="gold-divider" />
              <span className="text-[11px] tracking-[0.24em] uppercase text-champagne font-medium">
                Travel Services
              </span>
            </div>
            <h1 className="font-editorial text-4xl sm:text-6xl leading-tight">
              Our Services
            </h1>
            <p className="text-base text-white/80 leading-relaxed">
              Practical, attentive travel support for Oman, Kerala, India, and
              international journeys.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 space-y-16">
          {SERVICES.map((service, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                key={service.id}
                id={service.slug}
                className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white border border-midnight/10 overflow-hidden"
              >
                <div
                  className={`lg:col-span-5 h-72 lg:h-full min-h-[300px] ${
                    reversed ? "lg:order-2" : ""
                  }`}
                >
                  <img
                    src={service.imageUrl}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div
                  className={`lg:col-span-7 p-8 sm:p-10 lg:p-12 space-y-5 ${
                    reversed ? "lg:order-1" : ""
                  }`}
                >
                  <span className="text-[11px] tracking-[0.22em] uppercase text-champagne font-medium">
                    Service 0{index + 1}
                  </span>
                  <h2 className="font-editorial text-3xl sm:text-4xl text-midnight">
                    {service.title}
                  </h2>
                  <p className="text-[15px] text-charcoal/80 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-charcoal/80"
                      >
                        <Check className="w-4 h-4 text-champagne shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4 flex flex-wrap gap-3">
                    <a
                      href={buildServiceWhatsAppUrl(service.whatsappLabel)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-midnight text-champagne text-xs tracking-[0.16em] uppercase font-medium hover:bg-royal transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Enquire on WhatsApp
                    </a>
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.enquiryService)}`}
                      className="inline-flex items-center justify-center px-6 py-3 border border-midnight/20 text-midnight text-xs tracking-[0.16em] uppercase font-medium hover:border-midnight transition-colors"
                    >
                      Enquiry Form
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
          <div className="bg-white border border-champagne/40 p-8 sm:p-10 space-y-3">
            <p className="text-[11px] tracking-[0.22em] uppercase text-champagne font-medium">
              Important Information
            </p>
            <p className="text-sm text-charcoal/80 leading-relaxed">
              <strong>Oman Services Highlight:</strong> Airport pick-up &amp;
              drop-off, accommodation and food facilities are available (subject
              to confirmation of exact arrangements).
            </p>
            <p className="text-sm text-charcoal/75 leading-relaxed">
              <strong>Visa Assistance Notice:</strong> {BUSINESS.visaDisclaimer}
            </p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
