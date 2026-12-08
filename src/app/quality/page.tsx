import type { Metadata } from "next";
import { QualityTrust } from "@/components/QualityTrust";
import { CONTACT_DETAILS } from "@/data/pharma";

export const metadata: Metadata = {
  title: "Quality & Trust",
  description: `Pharmacopoeial quality standards, WHO-GMP and DCGI documentation, and packaging integrity at ${CONTACT_DETAILS.companyName}.`,
};

export default function QualityPage() {
  return <QualityTrust />;
}
