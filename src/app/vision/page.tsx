import type { Metadata } from "next";
import { VisionMission } from "@/components/VisionMission";
import { CONTACT_DETAILS } from "@/data/pharma";

export const metadata: Metadata = {
  title: "Vision & Mission",
  description: `Explore the vision and six mission principles guiding ${CONTACT_DETAILS.companyName}.`,
};

export default function VisionPage() {
  return <VisionMission />;
}
