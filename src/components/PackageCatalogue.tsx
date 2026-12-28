"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { MessageCircle, Search } from "lucide-react";
import type { TravelPackage } from "@/lib/types";
import { buildPackageWhatsAppUrl } from "@/lib/constants";

function formatPrice(price: number | null, currency: string) {
  if (price === null || price === undefined || Number.isNaN(Number(price))) {
    return "Price on Enquiry";
  }
  const num = Number(price);
  if (currency === "INR") return `INR ${num.toLocaleString("en-IN")}`;
  if (currency === "OMR") {
    return `OMR ${num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 3 })}`;
  }
  return `${currency} ${num.toLocaleString("en-US")}`;
}

const CATEGORIES = ["All", "Oman", "Kerala", "Pilgrimage"];

export function PackageCatalogue({
  packages,
  initialDestination = "",
}: {
  packages: TravelPackage[];
  initialDestination?: string;
}) {
  const [search, setSearch] = useState(initialDestination);
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return packages.filter((pkg) => {
      const matchesCat = category === "All" || pkg.category === category;
      const matchesSearch =
        !q ||
        pkg.title.toLowerCase().includes(q) ||
        pkg.destination.toLowerCase().includes(q) ||
        pkg.summary.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [packages, search, category]);

  return (
    <div className="space-y-10">
      {/* Controls */}
      <div className="bg-white border border-midnight/10 p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-charcoal/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by destination or package..."
            className="w-full pl-10 pr-4 py-2.5 border border-midnight/15 text-sm focus:outline-none focus:border-champagne"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                if (
                  cat !== "All" &&
                  ["oman", "kerala", "india", "international"].includes(
                    search.trim().toLowerCase()
                  ) &&
                  search.trim().toLowerCase() !== cat.toLowerCase()
                ) {
                  setSearch("");
                }
              }}
              className={`px-4 py-2 text-[11px] tracking-[0.16em] uppercase transition-colors ${
                category === cat
                  ? "bg-midnight text-champagne font-medium"
                  : "border border-midnight/15 text-charcoal/75 hover:border-champagne hover:text-midnight"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-midnight/10 p-12 text-center space-y-4">
          <h3 className="font-editorial text-3xl text-midnight">
            No matching packages found
          </h3>
          <p className="text-sm text-charcoal/70 max-w-md mx-auto">
            Try clearing your search filter, or contact us directly on WhatsApp
            for a customised itinerary.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setCategory("All");
            }}
            className="px-6 py-2.5 border border-midnight text-midnight text-xs tracking-[0.16em] uppercase hover:bg-midnight hover:text-white transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((pkg) => (
            <article
              key={pkg.id}
              className="group bg-white border border-midnight/10 flex flex-col hover:border-champagne/70 transition-colors"
            >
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

                {pkg.inclusions.length > 0 && (
                  <ul className="mt-4 space-y-1 text-xs text-charcoal/70 border-t border-midnight/10 pt-3">
                    {pkg.inclusions.slice(0, 3).map((inc) => (
                      <li key={inc}>• {inc}</li>
                    ))}
                  </ul>
                )}

                <div className="mt-5 pt-4 border-t border-midnight/10">
                  <p className="text-[10px] tracking-[0.18em] uppercase text-charcoal/55">
                    Starting Price
                  </p>
                  <p className="font-editorial text-2xl text-midnight mt-0.5">
                    {formatPrice(pkg.price, pkg.currency)}
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <Link
                    href={`/packages/${pkg.slug}`}
                    className="inline-flex items-center justify-center px-4 py-2.5 border border-midnight/20 text-midnight text-[11px] tracking-[0.14em] uppercase font-medium hover:border-midnight transition-colors"
                  >
                    Details
                  </Link>
                  <a
                    href={buildPackageWhatsAppUrl(pkg.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-midnight text-champagne text-[11px] tracking-[0.14em] uppercase font-medium hover:bg-royal transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
