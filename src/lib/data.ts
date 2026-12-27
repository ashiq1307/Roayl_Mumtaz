import {
  DEFAULT_DESTINATIONS,
  DEMO_PACKAGES,
} from "./constants";
import { createServerSupabaseClient } from "./supabase/server";
import type { Destination, TravelPackage } from "./types";

export async function getPublishedDestinations(): Promise<Destination[]> {
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) return DEFAULT_DESTINATIONS;

    const { data, error } = await supabase
      .from("destinations")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return DEFAULT_DESTINATIONS;
    }
    return data as Destination[];
  } catch {
    return DEFAULT_DESTINATIONS;
  }
}

export async function getPublishedPackages(): Promise<TravelPackage[]> {
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) return DEMO_PACKAGES;

    const { data, error } = await supabase
      .from("packages")
      .select("*")
      .eq("is_published", true)
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) {
      return DEMO_PACKAGES;
    }
    return data as TravelPackage[];
  } catch {
    return DEMO_PACKAGES;
  }
}

export async function getPackageBySlug(
  slug: string
): Promise<TravelPackage | null> {
  const packages = await getPublishedPackages();
  return packages.find((pkg) => pkg.slug === slug) ?? null;
}

export function formatPackagePrice(
  price: number | null,
  currency: string
): string {
  if (price === null || price === undefined || Number.isNaN(Number(price))) {
    return "Price on Enquiry";
  }
  const num = Number(price);
  if (currency === "INR") {
    return `INR ${num.toLocaleString("en-IN")}`;
  }
  if (currency === "OMR") {
    return `OMR ${num.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 3 })}`;
  }
  return `${currency} ${num.toLocaleString("en-US")}`;
}
