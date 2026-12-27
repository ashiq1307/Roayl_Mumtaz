"use client";

import { useState } from "react";
import { MessageCircle, Phone, Send } from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/lib/constants";
import { QuickEnquiryModal } from "./QuickEnquiryModal";

export function MobileActionBar() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-midnight/95 backdrop-blur-md border-t border-champagne/30 grid grid-cols-3 divide-x divide-white/10">
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center py-2.5 gap-1 text-champagne active:bg-white/5"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="text-[10px] tracking-[0.14em] uppercase font-medium">
            WhatsApp
          </span>
        </a>
        <a
          href={BUSINESS.phoneOmanPrimaryHref}
          className="flex flex-col items-center justify-center py-2.5 gap-1 text-white/90 active:bg-white/5"
        >
          <Phone className="w-4 h-4 text-champagne" />
          <span className="text-[10px] tracking-[0.14em] uppercase font-medium">
            Call Us
          </span>
        </a>
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="flex flex-col items-center justify-center py-2.5 gap-1 text-white/90 active:bg-white/5"
        >
          <Send className="w-4 h-4 text-champagne" />
          <span className="text-[10px] tracking-[0.14em] uppercase font-medium">
            Enquire
          </span>
        </button>
      </div>

      <QuickEnquiryModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
