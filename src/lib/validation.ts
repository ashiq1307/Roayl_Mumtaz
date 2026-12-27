import { z } from "zod";
import { ENQUIRY_SERVICES, ENQUIRY_STATUSES } from "./constants";

export const enquirySchema = z.object({
  full_name: z.string().trim().min(2, "Please enter your full name.").max(120),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone or WhatsApp number.")
    .max(30),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  service: z.enum(ENQUIRY_SERVICES, {
    errorMap: () => ({ message: "Please select a service." }),
  }),
  preferred_destination: z.string().trim().max(120).optional().or(z.literal("")),
  travel_date: z.string().trim().max(40).optional().or(z.literal("")),
  travellers: z.coerce
    .number()
    .int()
    .min(1, "At least 1 traveller is required.")
    .max(100, "Maximum 100 travellers per enquiry.")
    .default(1),
  requirements: z.string().trim().max(2000).optional().or(z.literal("")),
  package_title: z.string().trim().max(200).optional().or(z.literal("")),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;

export const enquiryStatusUpdateSchema = z.object({
  status: z.enum(ENQUIRY_STATUSES),
  internal_notes: z.string().max(3000).optional(),
});

export const packageSchema = z.object({
  title: z.string().trim().min(2).max(160),
  slug: z.string().trim().min(2).max(160),
  destination: z.string().trim().min(2).max(120),
  category: z.enum([
    "Oman",
    "Kerala",
    "India",
    "International",
    "Pilgrimage",
    "Holiday",
  ]),
  duration: z.string().trim().min(2).max(120),
  price: z.coerce.number().nonnegative().nullable().optional(),
  currency: z.enum(["OMR", "INR", "USD"]).default("OMR"),
  summary: z.string().trim().max(500).default(""),
  overview: z.string().trim().max(4000).default(""),
  image_url: z.string().trim().url().or(z.literal("")),
  inclusions: z.array(z.string().trim().min(1)).default([]),
  exclusions: z.array(z.string().trim().min(1)).default([]),
  is_featured: z.boolean().default(false),
  is_published: z.boolean().default(true),
  is_demo: z.boolean().default(false),
});

export const destinationSchema = z.object({
  name: z.string().trim().min(2).max(100),
  slug: z.string().trim().min(2).max(100),
  region: z.enum(["Oman", "Kerala", "India", "International"]),
  tagline: z.string().trim().max(180).default(""),
  description: z.string().trim().max(2000).default(""),
  image_url: z.string().trim().url().or(z.literal("")),
  is_featured: z.boolean().default(false),
  is_published: z.boolean().default(true),
  sort_order: z.coerce.number().int().default(0),
});
