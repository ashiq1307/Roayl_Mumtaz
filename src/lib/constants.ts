import type { Destination, ServiceItem, TravelPackage } from "./types";

export const BUSINESS = {
  name: "Royal Mumtaz Tour & Travel",
  shortName: "Royal Mumtaz",
  tagline: "Your Trusted Travel Partner in Oman, Kerala & Beyond.",
  email: "royalmumtaz79@gmail.com",
  phoneOmanPrimary: "+968 9178 1413",
  phoneOmanPrimaryHref: "tel:+96891781413",
  whatsappNumber: "96877026393",
  whatsappDisplay: "+968 7702 6393",
  whatsappBaseUrl: "https://wa.me/96877026393",
  googleFormUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSdWT6vKD1sCMdxXX78MJmxT9d7c--BtOSfPOcfyFM09M7ie4w/viewform?usp=header",
  omanOffice: {
    title: "Oman Office",
    addressLines: [
      "Near Nesto, Opp. Vegme Restaurant",
      "Dauhat Al Adab Street 133, Al Khuwair",
    ],
    phones: ["+968 77026393 / 91781413"],
  },
  keralaOffice: {
    title: "Kerala Office",
    addressLines: ["Kaithappoyil Bridge, Kaithapoyil", "Kerala – 673586, India"],
  },
  visaDisclaimer:
    "Visa decisions are made by the relevant authorities. Royal Mumtaz Tour & Travel provides application assistance and documentation support and does not guarantee visa approval.",
  defaultWhatsappMessage:
    "Hello Royal Mumtaz Tour & Travel, I am interested in your travel services. Could you please share more information?",
  primaryMarkets: ["Oman", "Kerala, India", "International"],
} as const;

export function buildWhatsAppUrl(message?: string): string {
  const text = message || BUSINESS.defaultWhatsappMessage;
  return `${BUSINESS.whatsappBaseUrl}?text=${encodeURIComponent(text)}`;
}

export function buildPackageWhatsAppUrl(packageTitle: string): string {
  return buildWhatsAppUrl(
    `Hello Royal Mumtaz Tour & Travel, I am interested in the "${packageTitle}" package. Could you please share more details and availability?`
  );
}

export function buildServiceWhatsAppUrl(serviceTitle: string): string {
  return buildWhatsAppUrl(
    `Hello Royal Mumtaz Tour & Travel, I would like to enquire about ${serviceTitle}. Could you please assist me?`
  );
}

export const ENQUIRY_SERVICES = [
  "Flight Booking",
  "Oman Visa",
  "UAE Visa",
  "Tourist Visa",
  "Hotel Booking",
  "Oman Tour",
  "Kerala Tour",
  "India Tour",
  "International Tour",
  "Airport Transfer",
  "Umrah",
  "Hajj",
  "Travel Insurance",
  "Other",
] as const;

export const ENQUIRY_STATUSES = [
  "New",
  "Contacted",
  "In Progress",
  "Converted",
  "Closed",
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "flight-ticketing",
    slug: "flight-ticketing",
    title: "Flight Ticketing",
    shortDescription:
      "Domestic and international flight reservations with attentive booking support across Oman, India, and worldwide routes.",
    description:
      "We assist travellers with domestic and international flight bookings, helping coordinate schedules, routes, and reservation requirements for individuals, families, and group journeys.",
    highlights: [
      "Domestic flight bookings",
      "International flight bookings",
      "Flight reservation assistance",
      "Travel-related booking support",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
    whatsappLabel: "Flight Ticketing",
    enquiryService: "Flight Booking",
  },
  {
    id: "visa-assistance",
    slug: "visa-assistance",
    title: "Visa Assistance",
    shortDescription:
      "Guidance and application support for Oman visas, UAE visas, tourist visas, and visa change services.",
    description:
      "Navigating travel documentation is made straightforward with our dedicated visa assistance services. We support enquiries for Oman, UAE, and tourist visas as well as visa change arrangements where offered.",
    highlights: [
      "Oman visa assistance",
      "UAE visa assistance",
      "Tourist visa services",
      "Visa change services",
      "Additional visa assistance where offered",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1200&q=80",
    whatsappLabel: "Visa Assistance",
    enquiryService: "Oman Visa",
  },
  {
    id: "hotel-reservations",
    slug: "hotel-reservations",
    title: "Hotel Reservations",
    shortDescription:
      "Comfortable hotel bookings and accommodation arrangements tailored to your travel plans and preferences.",
    description:
      "From short city stays to extended holidays, we help arrange hotel bookings and holiday accommodation across Oman, India, and international destinations.",
    highlights: [
      "Hotel booking assistance",
      "Accommodation arrangements",
      "Holiday accommodation",
      "Oman accommodation & food facility coordination (on confirmation)",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    whatsappLabel: "Hotel Reservations",
    enquiryService: "Hotel Booking",
  },
  {
    id: "tour-packages",
    slug: "tour-packages",
    title: "Tour Packages",
    shortDescription:
      "Thoughtfully planned holiday packages for Oman, Kerala, India, and international destinations.",
    description:
      "Explore Oman, Kerala, other regions of India, and international destinations with customised travel arrangements designed around your schedule, group size, and interests.",
    highlights: [
      "Oman holiday packages",
      "Kerala tour packages",
      "India tour packages",
      "International holiday packages",
      "Customised travel arrangements",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    whatsappLabel: "Tour Packages",
    enquiryService: "Oman Tour",
  },
  {
    id: "airport-transfers",
    slug: "airport-transfers",
    title: "Airport Transfers",
    shortDescription:
      "Dependable airport pick-up, drop-off, and ground transportation arrangements in Oman.",
    description:
      "Ensure a smooth start and finish to every journey with coordinated airport pick-up, drop-off, and local transportation arrangements across Oman.",
    highlights: [
      "Airport pick-up",
      "Airport drop-off",
      "Transportation arrangements",
      "Oman airport transportation services",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80",
    whatsappLabel: "Airport Transfers",
    enquiryService: "Airport Transfer",
  },
  {
    id: "umrah-hajj",
    slug: "umrah-hajj",
    title: "Umrah & Hajj",
    shortDescription:
      "Considerate Umrah travel arrangements, Hajj travel assistance, and pilgrimage coordination.",
    description:
      "We assist pilgrims with respectful and organised Umrah travel arrangements, Hajj travel assistance, and related pilgrimage travel support.",
    highlights: [
      "Umrah travel arrangements",
      "Hajj travel assistance",
      "Related pilgrimage travel services",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1200&q=80",
    whatsappLabel: "Umrah & Hajj Travel",
    enquiryService: "Umrah",
  },
  {
    id: "travel-insurance",
    slug: "travel-insurance",
    title: "Travel Insurance",
    shortDescription:
      "Worldwide Coverage Available | USA & Canada Coverage Included · Competitive Premium Rates | Fast Policy Issuance.",
    description:
      "Prepare confidently for your domestic or international trip with travel insurance assistance — Worldwide Coverage Available, USA & Canada Coverage Included, Competitive Premium Rates, and Fast Policy Issuance.",
    highlights: [
      "Worldwide Coverage Available",
      "USA & Canada Coverage Included",
      "Competitive Premium Rates",
      "Fast Policy Issuance",
    ],
    imageUrl:
      "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80",
    whatsappLabel: "Travel Insurance",
    enquiryService: "Travel Insurance",
  },
];

export const DEFAULT_DESTINATIONS: Destination[] = [
  {
    id: "dest-oman",
    slug: "oman",
    name: "Oman",
    region: "Oman",
    tagline: "Timeless Arabian Heritage & Coastal Serenity",
    description:
      "Discover the Sultanate of Oman — from grand architecture and mountain landscapes to serene coastlines and warm hospitality.",
    image_url:
      "https://images.unsplash.com/photo-1578895101408-1a36b834405b?auto=format&fit=crop&w=1400&q=80",
    is_featured: true,
    is_published: true,
    sort_order: 1,
  },
  {
    id: "dest-kerala",
    slug: "kerala",
    name: "Kerala",
    region: "Kerala",
    tagline: "Tranquil Backwaters & Lush Hill Retreats",
    description:
      "Experience the calm beauty of Kerala — emerald backwaters, tea-covered hills, cultural heritage, and coastal escapes.",
    image_url:
      "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=1400&q=80",
    is_featured: true,
    is_published: true,
    sort_order: 2,
  },
  {
    id: "dest-india",
    slug: "india",
    name: "India",
    region: "India",
    tagline: "Vibrant Culture, Heritage & Diverse Landscapes",
    description:
      "Journey across India's remarkable regions with customised travel arrangements suited for families, couples, and groups.",
    image_url:
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1400&q=80",
    is_featured: true,
    is_published: true,
    sort_order: 3,
  },
  {
    id: "dest-international",
    slug: "international",
    name: "International",
    region: "International",
    tagline: "Curated Journeys Beyond Borders",
    description:
      "From Gulf city escapes to global holiday destinations, let our team coordinate flights, visas, hotels, and itineraries.",
    image_url:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1400&q=80",
    is_featured: true,
    is_published: true,
    sort_order: 4,
  },
];

// Clearly labelled demonstration packages kept separate from verified pricing.
// Business owner can replace, edit, or delete these in the Admin Dashboard.
export const DEMO_PACKAGES: TravelPackage[] = [
  {
    id: "demo-oman-discovery",
    slug: "sample-oman-discovery-itinerary",
    title: "Oman Discovery Escape",
    destination: "Oman",
    category: "Oman",
    duration: "Sample Itinerary · 4 Days / 3 Nights",
    price: null,
    currency: "OMR",
    summary:
      "An illustrative holiday outline showcasing Oman travel planning, hotel coordination, and airport transfer arrangements.",
    overview:
      "This is a demonstration package listing to showcase how Oman holiday packages appear on the website. Final itineraries, accommodation options, food facilities, and pricing are confirmed individually upon enquiry.",
    image_url: "/oman-discovery.jpg",
    inclusions: [
      "Enquiry-based itinerary planning",
      "Hotel reservation assistance",
      "Airport pick-up & drop-off coordination",
      "Optional food facility coordination (on confirmation)",
    ],
    exclusions: [
      "Final pricing confirmed on enquiry",
      "Personal expenses not listed in confirmed quote",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival & Airport Transfer",
        description: "Arrival assistance and transfer to your selected accommodation.",
      },
      {
        day: 2,
        title: "City Highlights & Heritage",
        description: "Customised day plan exploring key cultural and coastal sights.",
      },
      {
        day: 3,
        title: "Scenic Excursion",
        description: "Flexible excursion day arranged to match your group's preferences.",
      },
      {
        day: 4,
        title: "Departure Transfer",
        description: "Check-out and coordinated airport drop-off.",
      },
    ],
    is_featured: true,
    is_published: true,
    is_demo: true,
  },
  {
    id: "demo-kerala-backwaters",
    slug: "sample-kerala-backwaters-retreat",
    title: "Kerala Backwaters & Hills Retreat",
    destination: "Kerala, India",
    category: "Kerala",
    duration: "Sample Itinerary · 5 Days / 4 Nights",
    price: null,
    currency: "INR",
    summary:
      "A demonstration outline for a calm Kerala getaway combining scenic hills, backwater experiences, and tailored accommodation.",
    overview:
      "This is a demonstration package listing to illustrate Kerala tour enquiries. Actual travel dates, hotel categories, flight ticketing, and pricing are customised and shared directly by our team.",
    image_url:
      "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1400&q=80",
    inclusions: [
      "Customised travel route planning",
      "Accommodation booking assistance",
      "Local transfer coordination",
      "Optional flight ticketing support",
    ],
    exclusions: [
      "Final pricing confirmed on enquiry",
      "Personal expenses and optional activities",
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival in Kerala",
        description: "Airport pick-up and transfer to your hotel.",
      },
      {
        day: 2,
        title: "Hill Station Experience",
        description: "Scenic drive and leisure time amidst misty landscapes.",
      },
      {
        day: 3,
        title: "Backwaters Leisure",
        description: "Relaxing backwater stay tailored to your preference.",
      },
      {
        day: 4,
        title: "Culture & Local Exploration",
        description: "Explore regional heritage, markets, and cuisine.",
      },
      {
        day: 5,
        title: "Departure",
        description: "Transfer to the airport for your onward journey.",
      },
    ],
    is_featured: true,
    is_published: true,
    is_demo: true,
  },
  {
    id: "demo-umrah-pilgrimage",
    slug: "sample-umrah-travel-assistance",
    title: "Umrah Travel Assistance",
    destination: "Saudi Arabia (Pilgrimage)",
    category: "Pilgrimage",
    duration: "Flexible Duration · Customised",
    price: null,
    currency: "OMR",
    summary:
      "A sample listing for personalised Umrah travel planning including flight, accommodation, and visa enquiry support.",
    overview:
      "This demonstration listing outlines how pilgrimage travel enquiries are presented. All Umrah and Hajj travel arrangements are confirmed directly with Royal Mumtaz Tour & Travel based on current availability and official requirements.",
    image_url:
      "https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?auto=format&fit=crop&w=1400&q=80",
    inclusions: [
      "Umrah travel enquiry coordination",
      "Flight reservation assistance",
      "Accommodation arrangement support",
      "Visa guidance where applicable",
    ],
    exclusions: [
      "Final package cost confirmed on enquiry",
      "Items not specified in confirmed booking summary",
    ],
    itinerary: [
      {
        day: 1,
        title: "Consultation & Travel Planning",
        description: "Share preferred travel dates, departure city, and traveller count.",
      },
      {
        day: 2,
        title: "Flight & Accommodation Confirmation",
        description: "Review customised options coordinated by our team.",
      },
    ],
    is_featured: true,
    is_published: true,
    is_demo: true,
  },
];

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1920&q=85";
