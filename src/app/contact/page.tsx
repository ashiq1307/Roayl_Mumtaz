import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/constants";
import { SiteShell } from "@/components/SiteShell";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Royal Mumtaz Tour & Travel — Oman Office (Near Nesto, Opp. Vegme Restaurant, Dauhat Al Adab Street 133, Al Khuwair) and Kerala Office (Kaithapoyil, 673586). Ph: +968 77026393 / 91781413, or email royalmumtaz79@gmail.com.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;

  return (
    <SiteShell solidNavbar>
      <section className="pt-32 pb-20 bg-midnight text-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-3xl space-y-5">
            <div className="flex items-center gap-3">
              <span className="gold-divider" />
              <span className="text-[11px] tracking-[0.24em] uppercase text-champagne font-medium">
                Contact Us
              </span>
            </div>
            <h1 className="font-editorial text-4xl sm:text-6xl leading-tight">
              Let&apos;s Plan Your Next Journey.
            </h1>
            <p className="text-base text-white/80 leading-relaxed">
              Have a question about flights, visas, hotels, tours or holiday
              packages? Get in touch with Royal Mumtaz Tour &amp; Travel. Our
              team will be happy to assist you.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-midnight text-white p-8 sm:p-10 space-y-6">
              <h2 className="font-editorial text-3xl text-white">
                Direct Contact Desk
              </h2>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-champagne">
                    WhatsApp
                  </p>
                  <p className="font-editorial text-3xl text-white mt-0.5">
                    {BUSINESS.whatsappDisplay}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-champagne">
                    Oman Call Line
                  </p>
                  <a
                    href={BUSINESS.phoneOmanPrimaryHref}
                    className="inline-flex items-center gap-2 font-editorial text-2xl text-white hover:text-champagne transition-colors mt-0.5"
                  >
                    <Phone className="w-4 h-4 text-champagne" />
                    {BUSINESS.phoneOmanPrimary}
                  </a>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.2em] uppercase text-champagne">
                    Email
                  </p>
                  <a
                    href={`mailto:${BUSINESS.email}`}
                    className="inline-flex items-center gap-2 text-white/90 hover:text-champagne transition-colors mt-1"
                  >
                    <Mail className="w-4 h-4 text-champagne" />
                    {BUSINESS.email}
                  </a>
                </div>
              </div>
              <div className="pt-2 space-y-3">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-champagne text-midnight text-xs tracking-[0.18em] uppercase font-semibold hover:bg-champagne-light transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
                <a
                  href={BUSINESS.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 border border-white/25 text-white text-xs tracking-[0.16em] uppercase hover:border-champagne hover:text-champagne transition-colors"
                >
                  Open Google Enquiry Form
                </a>
              </div>
            </div>

            <div className="bg-white border border-midnight/10 p-8 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-champagne shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs tracking-[0.18em] uppercase text-midnight font-semibold">
                    {BUSINESS.omanOffice.title}
                  </h3>
                  {BUSINESS.omanOffice.addressLines.map((line) => (
                    <p key={line} className="text-sm text-charcoal/80 mt-1">
                      {line}
                    </p>
                  ))}
                  <p className="text-xs text-charcoal/65 mt-2">
                    Ph: {BUSINESS.omanOffice.phones.join(" / ")}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-midnight/10 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-champagne shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-xs tracking-[0.18em] uppercase text-midnight font-semibold">
                    {BUSINESS.keralaOffice.title}
                  </h3>
                  {BUSINESS.keralaOffice.addressLines.map((line) => (
                    <p key={line} className="text-sm text-charcoal/80 mt-1">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <EnquiryForm defaultService={params.service || "Oman Tour"} />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
