import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductUniverse } from "@/components/ProductUniverse";
import { CONTACT_DETAILS } from "@/data/pharma";

export const metadata: Metadata = {
  title: "Products",
  description: `Browse the 26-product pharmaceutical and nutraceutical catalogue from ${CONTACT_DETAILS.companyName} across 6 therapeutic categories.`,
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-20">
          <div className="h-96 animate-pulse rounded-3xl border border-[#A56CFF]/20 bg-[#140527]" />
        </div>
      }
    >
      <ProductUniverse />
    </Suspense>
  );
}
