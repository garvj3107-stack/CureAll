import Link from "next/link";
import { BrandLogo } from "@/components/SiteHeader";
import { CONTACT_DETAILS } from "@/data/pharma";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#0B0418] text-[#C8BDDF]/85">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-24 lg:px-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-14">
          <div className="space-y-5">
            <Link href="/" className="inline-block">
              <BrandLogo />
            </Link>
            <p className="text-sm font-semibold tracking-wide text-[#72C4EC]">
              {CONTACT_DETAILS.companyName}
            </p>
            <p className="text-sm leading-relaxed text-[#C8BDDF]/75">
              {CONTACT_DETAILS.tagline}. Informational digital product catalogue
              and corporate showcase.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#C8BDDF]/80">
              <li>
                <Link href="/about" className="hover:text-[#72C4EC]">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/vision" className="hover:text-[#72C4EC]">
                  Vision &amp; Mission
                </Link>
              </li>
              <li>
                <Link href="/business" className="hover:text-[#72C4EC]">
                  Business Areas
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#72C4EC]">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/quality" className="hover:text-[#72C4EC]">
                  Quality &amp; Trust
                </Link>
              </li>
              <li>
                <Link href="/investors" className="hover:text-[#72C4EC]">
                  Investors
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#72C4EC]">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Legal &amp; Compliance
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#C8BDDF]/80">
              <li>
                <Link href="/legal#privacy" className="hover:text-[#A774FF]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/legal#terms" className="hover:text-[#A774FF]">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/legal#disclaimer" className="hover:text-[#A774FF]">
                  Medical Disclaimer
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">
              Corporate Office
            </h3>
            <div className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#C8BDDF]/80">
              <p>{CONTACT_DETAILS.officeAddressLine1}</p>
              <p>{CONTACT_DETAILS.officeAddressLine2}</p>
              <p>{CONTACT_DETAILS.cityStatePin}</p>
              <p className="pt-2 text-xs text-[#72C4EC]">
                {CONTACT_DETAILS.websites.join(" · ")}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/[0.06] pt-8 text-xs text-[#C8BDDF]/60 sm:flex-row sm:items-center sm:justify-between">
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
