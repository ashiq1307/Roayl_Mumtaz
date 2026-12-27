import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Car,
  Compass,
  FileCheck2,
  Globe2,
  MessageCircle,
  Plane,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  BUSINESS,
  HERO_IMAGE,
  SERVICES,
  buildPackageWhatsAppUrl,
  buildWhatsAppUrl,
} from "@/lib/constants";
import {
  formatPackagePrice,
  getPublishedDestinations,
  getPublishedPackages,
} from "@/lib/data";
import { SiteShell } from "@/components/SiteShell";
import { Reveal } from "@/components/Reveal";

const SERVICE_ICONS = [
  Plane,
  FileCheck2,
  Building2,
  Compass,
  Car,
  Sparkles,
  ShieldCheck,
];

const WHY_CHOOSE_ITEMS = [
  {
    title: "Oman & Kerala Focus",
    description:
      "Dedicated travel assistance connecting travellers across Oman, Kerala, India, and international routes.",
  },
  {
    title: "Comprehensive Services",
    description:
      "Flights, visas, hotel reservations, tour packages, airport transfers, pilgrimage travel, and insurance in one place.",
  },
  {
    title: "Personalised Enquiries",
    description:
      "Direct communication via WhatsApp or our enquiry form so each journey is planned around your requirements.",
  },
  {
    title: "Accommodation & Transfers",
    description:
      "Coordinated hotel reservations, airport pick-up and drop-off, and Oman accommodation and food facility options on confirmation.",
  },
  {
    title: "Domestic & International",
    description:
      "Support for regional trips between Oman and India as well as wider international travel plans.",
  },
  {
    title: "Pilgrimage Travel Support",
    description:
      "Considerate assistance for Umrah travel arrangements, Hajj enquiries, and related pilgrimage coordination.",
  },
];

export default async function HomePage() {
  const [destinations, packages] = await Promise.all([
    getPublishedDestinations(),
    getPublishedPackages(),
  ]);

  const featuredPackages = packages.filter((p) => p.is_featured).slice(0, 3);
  const featuredDestinations = destinations.slice(0, 4);

  return (
    <SiteShell>
      {/* SECTION 2: Cinematic Full-Width Hero */}
      <section className="relative min-h-[92vh] flex items-center bg-midnight overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{ backgroundImage: `url(${HERO_IMAGE})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-midnight/90 via-midnight/70 to-midnight/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-transparent to-midnight/40" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 pt-28 pb-20 w-full">
          <div className="max-w-3xl">
            <div className="flex items-center gap-4 mb-6">
              <span className="gold-divider" />
              <span className="text-[11px] sm:text-xs tracking-[0.26em] uppercase text-champagne font-medium">
                {BUSINESS.tagline}
              </span>
            </div>

            <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[4.4rem] leading-[1.08] text-white font-medium tracking-tight">
              Your Journey Begins With{" "}
              <span className="text-champagne italic font-normal">
                Royal Mumtaz.
              </span>
            </h1>

            <p className="mt-7 text-base sm:text-lg text-white/80 leading-relaxed max-w-2xl font-light">
              Discover extraordinary destinations, seamless travel arrangements
              and unforgettable experiences across Oman, Kerala and beyond.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/packages"
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-champagne text-midnight text-xs tracking-[0.18em] uppercase font-semibold hover:bg-champagne-light transition-colors duration-300"
              >
                Explore Our Packages
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-4 border border-white/40 text-white text-xs tracking-[0.18em] uppercase font-medium hover:border-champagne hover:text-champagne transition-colors duration-300"
              >
                Plan Your Journey
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-4 text-champagne-light text-xs tracking-[0.16em] uppercase hover:text-white transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                {BUSINESS.whatsappDisplay}
              </a>
            </div>
          </div>
        </div>

        <div className="hidden md:flex absolute bottom-8 right-10 z-10 items-center gap-3 text-white/60 text-[10px] tracking-[0.25em] uppercase">
          <Globe2 className="w-3.5 h-3.5 text-champagne" />
          <span>Oman · Kerala · India · International</span>
        </div>
      </section>

      {/* SECTION 3: Introduction / About Royal Mumtaz */}
      <section className="py-24 lg:py-28 bg-ivory">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="gold-divider" />
                <span className="text-[11px] tracking-[0.24em] uppercase text-champagne font-medium">
                  About Royal Mumtaz
                </span>
              </div>
              <h2 className="font-editorial text-4xl sm:text-5xl text-midnight leading-[1.12]">
                Thoughtful Travel Planning, Tailored to Every Journey
              </h2>
              <p className="text-[15px] text-charcoal/80 leading-relaxed">
                <strong>Royal Mumtaz Tour &amp; Travel</strong> serves travellers
                in Oman, Kerala, and beyond with attentive travel assistance
                under one roof. Whether you are travelling between Oman and
                India, planning a family holiday, arranging a visa, or
                preparing for a sacred pilgrimage, our team helps coordinate
                every step clearly and comfortably.
              </p>
              <p className="text-[15px] text-charcoal/75 leading-relaxed">
                From flight reservations and hotel bookings to airport transfers
                and customised tour itineraries, we focus on straightforward
                communication and dependable support through WhatsApp and our
                online enquiry desk.
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-midnight font-semibold border-b border-champagne pb-1.5 hover:text-champagne transition-colors"
                >
                  Discover More About Us
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div className="bg-white border border-midnight/10 p-6 sm:p-7 space-y-2 h-full flex flex-col">
                  <Plane className="w-5 h-5 text-champagne" />
                  <h3 className="font-editorial text-2xl text-midnight">
                    Flights &amp; Visas
                  </h3>
                  <p className="text-xs text-charcoal/70 leading-relaxed">
                    Domestic &amp; international ticketing plus Oman, UAE, and
                    tourist visa assistance.
                  </p>
                </div>
                <div className="bg-midnight text-white border border-midnight p-6 sm:p-7 space-y-2 h-full flex flex-col">
                  <Building2 className="w-5 h-5 text-champagne" />
                  <h3 className="font-editorial text-2xl text-white">
                    Stays &amp; Transfers
                  </h3>
                  <p className="text-xs text-white/75 leading-relaxed">
                    Hotel reservations, airport pick-up &amp; drop-off, and Oman
                    accommodation highlights.
                  </p>
                </div>
                <div className="bg-white border border-midnight/10 p-6 sm:p-7 space-y-2 h-full flex flex-col">
                  <Compass className="w-5 h-5 text-champagne" />
                  <h3 className="font-editorial text-2xl text-midnight">
                    Holiday Planning
                  </h3>
                  <p className="text-xs text-charcoal/70 leading-relaxed">
                    Customised Oman, Kerala, India, and international tour
                    enquiries.
                  </p>
                </div>
                <div className="bg-white border border-midnight/10 p-6 sm:p-7 space-y-2 h-full flex flex-col">
                  <Sparkles className="w-5 h-5 text-champagne" />
                  <h3 className="font-editorial text-2xl text-midnight">
                    Umrah &amp; Hajj
                  </h3>
                  <p className="text-xs text-charcoal/70 leading-relaxed">
                    Considerate pilgrimage travel arrangements and ongoing
                    booking support.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 4: Our Services */}
      <section className="py-24 lg:py-28 bg-white border-y border-midnight/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="gold-divider" />
                <span className="text-[11px] tracking-[0.24em] uppercase text-champagne font-medium">
                  Our Services
                </span>
              </div>
              <h2 className="font-editorial text-4xl sm:text-5xl text-midnight leading-tight">
                Complete Travel Assistance Under One Roof
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-midnight font-semibold border-b border-champagne pb-1 hover:text-champagne transition-colors self-start md:self-auto"
            >
              View All Services
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES.map((service, index) => {
              const Icon = SERVICE_ICONS[index] || Compass;
              return (
                <Reveal key={service.id} delay={Math.min(index * 0.05, 0.3)}>
                  <article className="group h-full bg-ivory border border-midnight/10 flex flex-col overflow-hidden hover:border-champagne/70 transition-colors duration-300">
                    <div className="relative h-52 overflow-hidden bg-midnight">
                      <img
                        src={service.imageUrl}
                        alt={service.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-midnight/60 via-transparent to-transparent" />
                      <div className="absolute bottom-4 left-5 w-10 h-10 bg-midnight/85 border border-champagne/70 flex items-center justify-center text-champagne">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="p-7 flex-1 flex flex-col">
                      <h3 className="font-editorial text-2xl text-midnight">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm text-charcoal/75 leading-relaxed flex-1">
                        {service.shortDescription}
                      </p>
                      <div className="mt-6 pt-4 border-t border-midnight/10 flex items-center justify-between">
                        <Link
                          href={`/services#${service.slug}`}
                          className="inline-flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-midnight font-semibold hover:text-champagne transition-colors"
                        >
                          Learn More
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: Featured Destinations */}
      <section className="py-24 lg:py-28 bg-midnight text-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="gold-divider" />
                <span className="text-[11px] tracking-[0.24em] uppercase text-champagne font-medium">
                  Featured Destinations
                </span>
              </div>
              <h2 className="font-editorial text-4xl sm:text-5xl text-white leading-tight">
                Oman, Kerala, India &amp; Beyond
              </h2>
            </div>
            <Link
              href="/destinations"
              className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-champagne font-medium border-b border-champagne/60 pb-1 hover:text-white transition-colors self-start md:self-auto"
            >
              Explore All Destinations
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDestinations.map((dest, idx) => (
              <Reveal key={dest.id} delay={idx * 0.06}>
                <Link
                  href={`/packages?destination=${encodeURIComponent(dest.name)}`}
                  className="group relative block h-[400px] overflow-hidden border border-white/10"
                >
                  <img
                    src={dest.image_url}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight/95 via-midnight/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-[10px] tracking-[0.22em] uppercase text-champagne mb-1.5">
                      {dest.region}
                    </p>
                    <h3 className="font-editorial text-3xl text-white">
                      {dest.name}
                    </h3>
                    <p className="mt-2 text-xs text-white/75 line-clamp-2 leading-relaxed">
                      {dest.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] tracking-[0.16em] uppercase text-champagne group-hover:gap-2.5 transition-all">
                      Explore Destination
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: Featured Tour Packages */}
      <section className="py-24 lg:py-28 bg-ivory">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="gold-divider" />
                <span className="text-[11px] tracking-[0.24em] uppercase text-champagne font-medium">
                  Tour Packages
                </span>
              </div>
              <h2 className="font-editorial text-4xl sm:text-5xl text-midnight leading-tight">
                Sample Itineraries &amp; Custom Holidays
              </h2>
              <p className="mt-3 text-sm text-charcoal/70 leading-relaxed">
                Every itinerary can be tailored to your preferred dates, hotel
                category, and traveller count. Sample listings shown below are
                for demonstration until live packages are published by the team.
              </p>
            </div>
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-midnight font-semibold border-b border-champagne pb-1 hover:text-champagne transition-colors self-start md:self-auto"
            >
              View Package Catalogue
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {featuredPackages.map((pkg, idx) => (
              <Reveal key={pkg.id} delay={idx * 0.07}>
                <article className="group h-full bg-white border border-midnight/10 flex flex-col hover:border-champagne/70 transition-colors">
                  <div className="relative h-56 overflow-hidden bg-midnight">
                    <img
                      src={pkg.image_url}
                      alt={pkg.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="bg-midnight/90 text-champagne px-3 py-1 text-[10px] tracking-[0.18em] uppercase">
                        {pkg.destination}
                      </span>
                      {pkg.is_demo && (
                        <span className="bg-champagne text-midnight px-2.5 py-1 text-[10px] tracking-[0.14em] uppercase font-semibold">
                          Sample
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="p-7 flex-1 flex flex-col">
                    <p className="text-[11px] tracking-[0.14em] uppercase text-charcoal/60">
                      {pkg.duration}
                    </p>
                    <h3 className="font-editorial text-2xl text-midnight mt-2">
                      {pkg.title}
                    </h3>
                    <p className="mt-3 text-sm text-charcoal/75 leading-relaxed flex-1">
                      {pkg.summary}
                    </p>

                    <div className="mt-5 pt-4 border-t border-midnight/10">
                      <p className="text-[10px] tracking-[0.18em] uppercase text-charcoal/55">
                        Starting Price
                      </p>
                      <p className="font-editorial text-2xl text-midnight mt-0.5">
                        {formatPackagePrice(pkg.price, pkg.currency)}
                      </p>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <Link
                        href={`/packages/${pkg.slug}`}
                        className="inline-flex items-center justify-center px-4 py-2.5 border border-midnight/20 text-midnight text-[11px] tracking-[0.14em] uppercase font-medium hover:border-midnight transition-colors"
                      >
                        View Details
                      </Link>
                      <a
                        href={buildPackageWhatsAppUrl(pkg.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-midnight text-champagne text-[11px] tracking-[0.14em] uppercase font-medium hover:bg-royal transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        Enquire
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: Why Choose Royal Mumtaz? */}
      <section className="py-24 lg:py-28 bg-white border-t border-midnight/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="gold-divider" />
              <span className="text-[11px] tracking-[0.24em] uppercase text-champagne font-medium">
                Why Choose Us
              </span>
              <span className="gold-divider" />
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl text-midnight">
              Why Travel With Royal Mumtaz?
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="border-t border-champagne/60 pt-6">
                  <span className="font-editorial text-champagne text-lg">
                    0{idx + 1}
                  </span>
                  <h3 className="font-editorial text-2xl text-midnight mt-2">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm text-charcoal/75 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: Travel Enquiry CTA */}
      <section className="relative py-24 bg-royal text-white overflow-hidden">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_top_right,#c6a56b,transparent_55%)]" />
        <div className="relative max-w-4xl mx-auto px-6 sm:px-8 text-center">
          <Reveal className="space-y-6">
            <span className="text-[11px] tracking-[0.26em] uppercase text-champagne font-medium">
              Personal Travel Assistance
            </span>
            <h2 className="font-editorial text-4xl sm:text-6xl leading-tight">
              Let&apos;s Plan Your Next Journey.
            </h2>
            <p className="text-base text-white/80 max-w-2xl mx-auto leading-relaxed">
              Whether you&apos;re planning a holiday, arranging flights or
              seeking travel assistance, our team is ready to help.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-champagne text-midnight text-xs tracking-[0.18em] uppercase font-semibold hover:bg-champagne-light transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Contact Us on WhatsApp
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2.5 px-8 py-4 border border-white/35 text-white text-xs tracking-[0.18em] uppercase font-medium hover:border-champagne hover:text-champagne transition-colors"
              >
                Send an Enquiry
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteShell>
  );
}
