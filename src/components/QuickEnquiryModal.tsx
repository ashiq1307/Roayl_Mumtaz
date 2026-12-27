"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { EnquiryForm } from "./EnquiryForm";

export function QuickEnquiryModal({
  open,
  onClose,
  defaultService = "Oman Tour",
  packageTitle = "",
}: {
  open: boolean;
  onClose: () => void;
  defaultService?: string;
  packageTitle?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-midnight/75 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-ivory border border-champagne/40 shadow-2xl"
          >
            <div className="sticky top-0 z-10 bg-midnight text-white px-6 py-4 flex items-center justify-between border-b border-champagne/25">
              <div>
                <p className="text-[10px] tracking-[0.22em] uppercase text-champagne">
                  Royal Mumtaz Tour &amp; Travel
                </p>
                <h2 className="font-editorial text-2xl text-white">
                  Quick Travel Enquiry
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close enquiry modal"
                className="p-2 text-white/75 hover:text-champagne transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 sm:p-6">
              <EnquiryForm
                compact
                defaultService={defaultService}
                packageTitle={packageTitle}
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
