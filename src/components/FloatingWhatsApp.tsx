"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/constants";

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Royal Mumtaz Tour & Travel on WhatsApp"
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-2.5 bg-midnight border border-champagne text-champagne px-4 py-3 shadow-xl hover:bg-champagne hover:text-midnight transition-all duration-300"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline text-[11px] tracking-[0.16em] uppercase font-medium">
        WhatsApp
      </span>
    </a>
  );
}
