"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/constants";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/packages", label: "Tour Packages" },
  { href: "/destinations", label: "Destinations" },
  { href: "/contact", label: "Contact Us" },
];

export function BrandLogo({ light = true }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-3 group">
      <div className="w-10 h-10 bg-white/95 border border-champagne/70 flex items-center justify-center p-1 overflow-hidden shrink-0">
        <img
          src="/logo.png"
          alt="Royal Mumtaz Tour & Travel Logo"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-editorial text-lg sm:text-xl font-semibold tracking-[0.14em] uppercase ${
            light ? "text-white" : "text-midnight"
          }`}
        >
          Royal Mumtaz
        </span>
        <span
          className={`text-[10px] tracking-[0.26em] uppercase ${
            light ? "text-champagne-light" : "text-royal/70"
          }`}
        >
          Tour &amp; Travel
        </span>
      </div>
    </Link>
  );
}

export function Navbar({ solidByDefault = false }: { solidByDefault?: boolean }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isSolid = solidByDefault || scrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isSolid
          ? "bg-midnight/95 backdrop-blur-md border-b border-white/10 py-3.5 shadow-lg"
          : "bg-gradient-to-b from-midnight/75 via-midnight/35 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        <BrandLogo light />

        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[12px] tracking-[0.16em] uppercase transition-colors duration-200 ${
                  active
                    ? "text-champagne font-medium"
                    : "text-white/85 hover:text-champagne"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-champagne text-champagne text-[11px] tracking-[0.18em] uppercase font-medium hover:bg-champagne hover:text-midnight transition-colors duration-300"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 text-white hover:text-champagne transition-colors"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-midnight border-t border-white/10 px-6 py-6">
          <nav className="flex flex-col gap-4" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`text-sm tracking-[0.14em] uppercase py-1.5 border-b border-white/5 ${
                    active ? "text-champagne" : "text-white/90"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-2 px-5 py-3 bg-champagne text-midnight text-xs tracking-[0.16em] uppercase font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              Enquire on WhatsApp ({BUSINESS.whatsappDisplay})
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
