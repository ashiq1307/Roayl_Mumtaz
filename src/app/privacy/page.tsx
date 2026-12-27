import type { Metadata } from "next";
import { BUSINESS } from "@/lib/constants";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy for ${BUSINESS.name}.`,
};

export default function PrivacyPage() {
  return (
    <SiteShell solidNavbar>
      <section className="pt-32 pb-20 bg-ivory">
        <div className="max-w-3xl mx-auto px-6 sm:px-8 space-y-6">
          <h1 className="font-editorial text-4xl sm:text-5xl text-midnight">
            Privacy Policy
          </h1>
          <p className="text-sm text-charcoal/80 leading-relaxed">
            {BUSINESS.name} respects your privacy. Information submitted through
            our website enquiry forms (such as your name, phone/WhatsApp
            number, email address, preferred destination, travel date, and
            requirements) is used solely to respond to your travel enquiry and
            coordinate requested services.
          </p>
          <p className="text-sm text-charcoal/80 leading-relaxed">
            When you click a WhatsApp link on our website, you will be directed
            to WhatsApp, which operates under its own privacy terms.
          </p>
          <p className="text-sm text-charcoal/80 leading-relaxed">
            For questions about your submitted enquiry details, please contact
            us via WhatsApp at {BUSINESS.whatsappDisplay}.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
