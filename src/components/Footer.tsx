import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone, ArrowUpRight } from "lucide-react";
import { BUSINESS, SERVICES, buildWhatsAppUrl } from "@/lib/constants";
import { BrandLogo } from "./Navbar";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-midnight text-white border-t border-champagne/25 mt-auto">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo light />
            <p className="text-sm leading-relaxed text-white/70 max-w-sm">
              {BUSINESS.tagline} Thoughtful flight ticketing, visa assistance,
              hotel reservations, holiday packages, airport transfers, and
              pilgrimage travel support.
            </p>
            <div className="pt-2 space-y-2 text-sm text-white/75">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-champagne hover:text-champagne-light transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp: {BUSINESS.whatsappDisplay}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={BUSINESS.phoneOmanPrimaryHref}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-champagne shrink-0" />
                <span>{BUSINESS.phoneOmanPrimary}</span>
              </a>
              <a
                href={`mailto:${BUSINESS.email}`}
                className="flex items-center gap-2.5 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-champagne shrink-0" />
                <span>{BUSINESS.email}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] tracking-[0.22em] uppercase text-champagne font-medium">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-white transition-colors">
                  Tour Packages
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="hover:text-white transition-colors">
                  Destinations
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] tracking-[0.22em] uppercase text-champagne font-medium">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm text-white/75">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-[11px] tracking-[0.22em] uppercase text-champagne font-medium">
              Our Offices
            </h3>
            <div className="space-y-4 text-sm text-white/75">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-champagne shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium text-xs tracking-[0.12em] uppercase">
                    {BUSINESS.omanOffice.title}
                  </p>
                  {BUSINESS.omanOffice.addressLines.map((line) => (
                    <p key={line} className="text-xs text-white/70 mt-0.5">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-champagne shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium text-xs tracking-[0.12em] uppercase">
                    {BUSINESS.keralaOffice.title}
                  </p>
                  {BUSINESS.keralaOffice.addressLines.map((line) => (
                    <p key={line} className="text-xs text-white/70 mt-0.5">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-champagne text-midnight text-xs tracking-[0.16em] uppercase font-semibold hover:bg-champagne-light transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-white/25 text-white text-xs tracking-[0.16em] uppercase font-medium hover:border-champagne hover:text-champagne transition-colors"
              >
                Send an Enquiry
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>
            &copy; {currentYear} {BUSINESS.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
