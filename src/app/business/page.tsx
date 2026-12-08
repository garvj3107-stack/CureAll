import type { Metadata } from "next";
import { BusinessAreas } from "@/components/BusinessAreas";
import { CONTACT_DETAILS } from "@/data/pharma";

export const metadata: Metadata = {
  title: "Business Areas",
  description: `Operational pillars and commercial focus of ${CONTACT_DETAILS.companyName} across pharmaceuticals, paediatric care, nutraceuticals, and distribution.`,
};

export default function BusinessPage() {
  return <BusinessAreas />;
}
