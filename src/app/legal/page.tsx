import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldAlert } from "lucide-react";
import { CONTACT_DETAILS } from "@/data/pharma";

export const metadata: Metadata = {
  title: "Legal, Privacy & Medical Disclaimer",
  description:
    "Privacy Policy, Terms & Conditions, and Medical Disclaimer for CUREALL PHARMACEUTICALS.",
};

export default function LegalPage() {
  return (
    <div className="bg-two-tone-canvas min-h-screen px-4 py-14 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#67C6ED] hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Home
        </Link>

        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Legal &amp; Medical{" "}
          <span className="two-tone-gradient-text">Disclaimer</span>
        </h1>
        <p className="mt-2 text-sm text-[#C2B6DC]">
          09 — Legal / Regulatory Notice for {CONTACT_DETAILS.companyName}
        </p>

        <div className="mt-8 space-y-6">
          <section
            id="disclaimer"
            className="two-tone-card rounded-3xl border-[#67C6ED]/40 p-6 sm:p-8"
          >
            <div className="flex items-center gap-2 text-base font-semibold text-[#9CE6F8]">
              <ShieldAlert className="h-5 w-5 text-[#67C6ED]" />
              Medical Disclaimer
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[#C2B6DC]">
              This website is an informational digital catalogue and company
              presentation platform for {CONTACT_DETAILS.companyName}. It is not
              an e-commerce storefront and does not provide medical advice,
              diagnosis, or treatment recommendations. Prescription products
              displayed on this website should only be used under the
              supervision of a Registered Medical Practitioner.
            </p>
          </section>

          <section id="privacy" className="two-tone-card rounded-3xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white">Privacy Policy</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C2B6DC]">
              Any contact details entered into the enquiry form on this site are
              used solely to organize your business, product, or partnership
              enquiry with {CONTACT_DETAILS.companyName}. No automated tracking
              or third-party advertising profiles are collected by this
              platform.
            </p>
          </section>

          <section id="terms" className="two-tone-card rounded-3xl p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white">
              Terms &amp; Conditions
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#C2B6DC]">
              Product compositions, pack presentations, indications, and storage
              directives are presented from supplied {CONTACT_DETAILS.companyName}{" "}
              brochures for reference by healthcare professionals, investors, and
              distribution partners. Always verify the latest physical product
              label before dispensing or administration.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
