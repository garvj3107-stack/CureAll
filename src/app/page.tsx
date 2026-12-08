import { Suspense } from "react";
import { AboutStory } from "@/components/AboutStory";
import { BusinessAreas } from "@/components/BusinessAreas";
import { ContactSection } from "@/components/ContactSection";
import { HeroScience } from "@/components/HeroScience";
import { InvestorSection } from "@/components/InvestorSection";
import { ProductUniverse } from "@/components/ProductUniverse";
import { QualityTrust } from "@/components/QualityTrust";
import { VisionMission } from "@/components/VisionMission";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroScience />

      <AboutStory />

      <VisionMission />

      <BusinessAreas />

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-20">
            <div className="h-96 animate-pulse rounded-3xl border border-[#A56CFF]/20 bg-[#140527]" />
          </div>
        }
      >
        <ProductUniverse />
      </Suspense>

      <QualityTrust />

      <InvestorSection />

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-20">
            <div className="h-80 animate-pulse rounded-3xl border border-[#A56CFF]/20 bg-[#140527]" />
          </div>
        }
      >
        <ContactSection />
      </Suspense>
    </div>
  );
}
