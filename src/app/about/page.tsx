import type { Metadata } from "next";
import { AboutStory } from "@/components/AboutStory";
import { CONTACT_DETAILS } from "@/data/pharma";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${CONTACT_DETAILS.companyName}, our patient-centered purpose, therapeutic expertise, and corporate foundation in Navi Mumbai.`,
};

export default function AboutPage() {
  return <AboutStory />;
}
