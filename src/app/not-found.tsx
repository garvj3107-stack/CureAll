import Link from "next/link";
import { ArrowLeft, Pill } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-two-tone-canvas flex min-h-screen flex-col items-center justify-center px-4 pt-32 pb-24 text-center text-white">
      <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#A56CFF]/40 bg-[#1C0835] text-[#C59BFF]">
        <Pill className="h-7 w-7" />
      </span>
      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.22em] text-[#67C6ED]">
        404 · Page Not Found
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-white">
        We couldn&apos;t locate that product page
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#C2B6DC]">
        Return to the CUREALL PHARMACEUTICALS catalogue or view our contact
        details.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/products"
          className="two-tone-pill-btn inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider"
        >
          <ArrowLeft className="h-4 w-4 text-[#67C6ED]" />
          Browse Products
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center rounded-xl border border-[#A56CFF]/30 bg-[#1C0835] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#C2B6DC] hover:text-white"
        >
          Contact Details
        </Link>
      </div>
    </div>
  );
}
