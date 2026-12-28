"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import {
  ENQUIRY_SERVICES,
  buildWhatsAppUrl,
} from "@/lib/constants";

interface EnquiryFormProps {
  defaultService?: string;
  defaultDestination?: string;
  packageTitle?: string;
  compact?: boolean;
}

const SERVICE_ALIAS_MAP: Record<string, (typeof ENQUIRY_SERVICES)[number]> = {
  "Flight Ticketing": "Flight Booking",
  "Visa Assistance": "Oman Visa",
  "Hotel Reservations": "Hotel Booking",
  "Tour Packages": "Oman Tour",
  "Airport Transfers": "Airport Transfer",
  "Umrah & Hajj Travel": "Umrah",
};

function resolveInitialService(
  value: string
): (typeof ENQUIRY_SERVICES)[number] {
  if (
    ENQUIRY_SERVICES.includes(value as (typeof ENQUIRY_SERVICES)[number])
  ) {
    return value as (typeof ENQUIRY_SERVICES)[number];
  }
  return SERVICE_ALIAS_MAP[value] || "Oman Tour";
}

export function EnquiryForm({
  defaultService = "Oman Tour",
  defaultDestination = "",
  packageTitle = "",
  compact = false,
}: EnquiryFormProps) {
  const initialService = resolveInitialService(defaultService);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(initialService);
  const [destination, setDestination] = useState(defaultDestination);
  const [travelDate, setTravelDate] = useState("");
  const [travellers, setTravellers] = useState("2");
  const [requirements, setRequirements] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [wasStored, setWasStored] = useState(true);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName,
          phone,
          email,
          service,
          preferred_destination: destination,
          travel_date: travelDate,
          travellers: Number(travellers) || 1,
          requirements,
          package_title: packageTitle,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(
          data?.error ||
            "Please review your details and try submitting the enquiry again."
        );
        return;
      }

      setWasStored(Boolean(data?.stored));
      setSubmitted(true);
    } catch {
      setError(
        "Unable to submit right now. Please try again or reach us directly on WhatsApp."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    const whatsappFollowUp = buildWhatsAppUrl(
      `Hello Royal Mumtaz Tour & Travel, I would like to enquire about ${service}${
        packageTitle ? ` (${packageTitle})` : ""
      }.\nName: ${fullName}\nPhone: ${phone}${
        destination ? `\nDestination: ${destination}` : ""
      }${travelDate ? `\nTravel Date: ${travelDate}` : ""}\nTravellers: ${travellers}${
        requirements ? `\nNotes: ${requirements}` : ""
      }`
    );

    return (
      <div className="bg-white border border-champagne/40 p-8 sm:p-10 text-center space-y-5">
        <CheckCircle2 className="w-10 h-10 text-champagne mx-auto" />
        <h3 className="font-editorial text-3xl text-midnight">
          {wasStored ? "Thank You for Your Enquiry" : "Enquiry Ready to Send"}
        </h3>
        <p className="text-sm text-charcoal/75 max-w-md mx-auto leading-relaxed">
          {wasStored
            ? "We have received your request. For a faster response, you may also continue the conversation with our team on WhatsApp."
            : "Your enquiry details are validated and formatted. Please tap below to send them directly to our travel desk on WhatsApp for an immediate response."}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href={whatsappFollowUp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-midnight text-champagne text-xs tracking-[0.16em] uppercase font-medium hover:bg-royal transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            {wasStored ? "Continue on WhatsApp" : "Send via WhatsApp"}
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setFullName("");
              setPhone("");
              setEmail("");
              setRequirements("");
            }}
            className="px-6 py-3 border border-midnight/20 text-midnight text-xs tracking-[0.16em] uppercase hover:border-midnight transition-colors"
          >
            Send Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  const inputClass =
    "w-full bg-white border border-midnight/15 px-4 py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none focus:border-champagne transition-colors";
  const labelClass =
    "block text-[11px] tracking-[0.16em] uppercase text-midnight/80 font-medium mb-2";

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white border border-midnight/10 ${
        compact ? "p-6 sm:p-7" : "p-7 sm:p-10"
      } space-y-5`}
    >
      {packageTitle && (
        <div className="pb-3 border-b border-champagne/30">
          <p className="text-[10px] tracking-[0.2em] uppercase text-champagne font-medium">
            Package Enquiry
          </p>
          <p className="font-editorial text-2xl text-midnight mt-0.5">
            {packageTitle}
          </p>
        </div>
      )}

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 text-sm">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="full_name" className={labelClass}>
            Full Name *
          </label>
          <input
            id="full_name"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone / WhatsApp Number *
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+968 ... or +91 ..."
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="service" className={labelClass}>
          Quick Select Service *
        </label>
        <div className="flex flex-wrap gap-2 mb-3">
          {[
            "Flight Booking",
            "Oman Visa",
            "UAE Visa",
            "Oman Tour",
            "Kerala Tour",
            "Umrah",
          ].map((quick) => (
            <button
              key={quick}
              type="button"
              onClick={() => setService(quick as (typeof ENQUIRY_SERVICES)[number])}
              className={`px-3 py-1.5 text-[11px] tracking-[0.12em] uppercase transition-all active:scale-95 ${
                service === quick
                  ? "bg-midnight text-champagne font-medium"
                  : "bg-ivory border border-midnight/15 text-charcoal/80 hover:border-champagne"
              }`}
            >
              {quick}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className={labelClass}>
            Email Address (Optional)
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="service" className={labelClass}>
            Service Interested In *
          </label>
          <select
            id="service"
            required
            value={service}
            onChange={(e) =>
              setService(e.target.value as (typeof ENQUIRY_SERVICES)[number])
            }
            className={inputClass}
          >
            {ENQUIRY_SERVICES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="sm:col-span-1">
          <label htmlFor="destination" className={labelClass}>
            Preferred Destination
          </label>
          <input
            id="destination"
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="e.g. Oman, Kerala"
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="travel_date" className={labelClass}>
            Travel Date
          </label>
          <input
            id="travel_date"
            type="date"
            value={travelDate}
            onChange={(e) => setTravelDate(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="sm:col-span-1">
          <label htmlFor="travellers" className={labelClass}>
            Travellers
          </label>
          <input
            id="travellers"
            type="number"
            min={1}
            max={100}
            value={travellers}
            onChange={(e) => setTravellers(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="requirements" className={labelClass}>
          Additional Requirements
        </label>
        <textarea
          id="requirements"
          rows={compact ? 3 : 4}
          value={requirements}
          onChange={(e) => setRequirements(e.target.value)}
          placeholder="Share any preferred travel dates, hotel category, airport transfer, or visa details..."
          className={inputClass}
        />
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-midnight text-white text-xs tracking-[0.18em] uppercase font-medium hover:bg-royal disabled:opacity-60 transition-colors"
        >
          {submitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="w-3.5 h-3.5 text-champagne" />
              Submit Enquiry
            </>
          )}
        </button>

        <a
          href={buildWhatsAppUrl(
            `Hello Royal Mumtaz Tour & Travel, I would like to enquire about ${service}${
              packageTitle ? ` (${packageTitle})` : ""
            }.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-champagne text-midnight text-xs tracking-[0.16em] uppercase font-medium hover:bg-champagne/10 transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-champagne" />
          WhatsApp Instead
        </a>
      </div>
    </form>
  );
}
