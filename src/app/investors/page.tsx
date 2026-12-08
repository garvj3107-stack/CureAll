import type { Metadata } from "next";
import { InvestorSection } from "@/components/InvestorSection";
import { CONTACT_DETAILS } from "@/data/pharma";

export const metadata: Metadata = {
  title: "Investors & Partnerships",
  description: `Portfolio overview, commercial direction, and distributor opportunities with ${CONTACT_DETAILS.companyName}.`,
};

export default function InvestorsPage() {
  return <InvestorSection />;
}
