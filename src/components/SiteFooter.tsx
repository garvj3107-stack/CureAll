import Link from "next/link";
import { BrandLogo } from "@/components/SiteHeader";
import { CONTACT_DETAILS } from "@/data/pharma";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#A56CFF]/20 bg-[#090211] text-[#C2B6DC]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <BrandLogo />
            </Link>
            <p className="text-sm font-semibold tracking-wide text-[#9CE6F8]">
              {CONTACT_DETAILS.companyName}
            </p>
            <p className="text-sm leading-relaxed text-[#C2B6DC]/80">
              {CONTACT_DETAILS.tagline}. Informational digital product catalogue
              and corporate showcase.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#C2B6DC]/85">
              <li>
                <Link href="/about" className="hover:text-[#67C6ED]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/vision" className="hover:text-[#67C6ED]">
                  Vision &amp; Mission
                </Link>
              </li>
              <li>
                <Link href="/business" className="hover:text-[#67C6ED]">
                  Business Areas
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#67C6ED]">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/quality" className="hover:text-[#67C6ED]">
                  Quality &amp; Trust
                </Link>
              </li>
              <li>
                <Link href="/investors" className="hover:text-[#67C6ED]">
                  Investors
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#67C6ED]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Legal &amp; Compliance
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#C2B6DC]/85">
              <li>
                <Link href="/legal#privacy" className="hover:text-[#C59BFF]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/legal#terms" className="hover:text-[#C59BFF]">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/legal#disclaimer" className="hover:text-[#C59BFF]">
                  Medical Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Corporate Office
            </h3>
            <div className="mt-4 space-y-2 text-sm leading-relaxed text-[#C2B6DC]/85">
              <p>{CONTACT_DETAILS.officeAddressLine1}</p>
              <p>{CONTACT_DETAILS.officeAddressLine2}</p>
              <p>{CONTACT_DETAILS.cityStatePin}</p>
              <p className="pt-1 text-xs text-[#67C6ED]">
                {CONTACT_DETAILS.websites.join(" · ")}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#A56CFF]/20 pt-6 text-xs text-[#C2B6DC]/65 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {CONTACT_DETAILS.companyName}. All rights reserved.</p>
          <p className="max-w-2xl">
            Medical Disclaimer: Content on this platform is for informational
            reference only and does not constitute medical advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
