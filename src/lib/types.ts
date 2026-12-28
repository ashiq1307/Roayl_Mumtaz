export type CurrencyCode = "OMR" | "INR" | "USD";

export type EnquiryStatus =
  | "New"
  | "Contacted"
  | "In Progress"
  | "Converted"
  | "Closed";

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface TravelPackage {
  id: string;
  slug: string;
  title: string;
  destination: string;
  category: "Oman" | "Kerala" | "India" | "International" | "Pilgrimage" | "Holiday";
  duration: string;
  price: number | null;
  currency: CurrencyCode;
  summary: string;
  overview: string;
  image_url: string;
  inclusions: string[];
  exclusions: string[];
  itinerary: ItineraryDay[];
  is_featured: boolean;
  is_published: boolean;
  is_demo: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  region: "Oman" | "Kerala" | "India" | "International";
  tagline: string;
  description: string;
  image_url: string;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
}

export interface EnquiryRecord {
  id: string;
  full_name: string;
  phone: string;
  email: string | null;
  service: string;
  preferred_destination: string | null;
  travel_date: string | null;
  travellers: number;
  requirements: string | null;
  package_title: string | null;
  status: EnquiryStatus;
  internal_notes: string;
  created_at: string;
  updated_at?: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  imageUrl: string;
  whatsappLabel: string;
  enquiryService: string;
}

export interface MediaAsset {
  id: string;
  title: string;
  url: string;
  bucket_path?: string | null;
  category: string;
  created_at: string;
}
