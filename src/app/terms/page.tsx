import type { Metadata } from "next";
import { BUSINESS } from "@/lib/constants";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and conditions for ${BUSINESS.name}.`,
};

export default function TermsPage() {
  return (
    <SiteShell solidNavbar>
      <section className="pt-32 pb-20 bg-ivory">
        <div className="max-w-3xl mx-auto px-6 sm:px-8 space-y-6">
          <h1 className="font-editorial text-4xl sm:text-5xl text-midnight">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-charcoal/80 leading-relaxed">
            All travel enquiries submitted through this website are subject to
            availability and confirmation by {BUSINESS.name}. Sample or
            demonstration package listings are shown for illustrative purposes
            only and do not constitute a binding offer or fixed quotation.
          </p>
          <p className="text-sm text-charcoal/80 leading-relaxed">
            Final pricing, flight schedules, visa processing requirements,
            accommodation details, and cancellation terms are communicated and
            confirmed directly prior to booking.
          </p>
          <p className="text-sm text-charcoal/80 leading-relaxed">
            For clarifications regarding any travel service, please contact us
            on WhatsApp at {BUSINESS.whatsappDisplay}.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
