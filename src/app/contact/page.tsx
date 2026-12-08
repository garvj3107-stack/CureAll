import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactSection } from "@/components/ContactSection";
import { CONTACT_DETAILS } from "@/data/pharma";

export const metadata: Metadata = {
  title: "Contact",
  description: `Connect with ${CONTACT_DETAILS.companyName} for business, product, and investor enquiries.`,
};

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="h-96 animate-pulse rounded-3xl border border-[#A56CFF]/20 bg-[#140527]" />
        </div>
      }
    >
      <ContactSection />
    </Suspense>
  );
}
