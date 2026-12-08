"use client";

import Link from "next/link";
import { ArrowRight, Briefcase, Layers, ShieldCheck, TrendingUp } from "lucide-react";
import { useEffect, useRef } from "react";
import { MEDICINES, PRODUCT_WORLDS } from "@/data/pharma";
import { getGsap } from "@/lib/gsap";

const INVESTOR_PILLARS = [
  {
    icon: Layers,
    title: "Multi-Segment Portfolio",
    body: "26 formulations across 6 therapeutic categories—covering paediatric care, respiratory & allergy, digestive care, vitamins & bone health, pain/topicals, and systemic anti-infectives.",
  },
  {
    icon: ShieldCheck,
    title: "Quality-Led Positioning",
    body: "Formulated to IP, BP, and USP specifications with WHO-GMP certified and DCGI-approved product documentation where specified.",
  },
  {
    icon: TrendingUp,
    title: "Compliance & Growth Direction",
    body: "Focus on monthly adherence packs (Rosacure-R, Movicure-LC), sugar-free paediatric syrups (Cyponest, Vitofine-Z), and dual-release formats (CX-CURE CL 200, Pandif-DSR).",
  },
  {
    icon: Briefcase,
    title: "Distributor & Partner Opportunities",
    body: "Direct commercial engagement for regional stockists, pharmacy networks, and institutional healthcare procurement.",
  },
];

export function InvestorSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from(root.querySelectorAll(".js-inv-item"), {
        opacity: 0,
        y: 26,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root,
          start: "top 78%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="investor-info"
      ref={sectionRef}
      className="bg-two-tone-canvas border-b border-white/[0.06] pt-36 pb-28 text-white sm:pt-44 sm:pb-36 lg:pt-48 lg:pb-44"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="grid gap-16 lg:grid-cols-12 lg:items-start lg:gap-20">
          <div className="js-inv-item space-y-7 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#72C4EC]">
              07 — Investor &amp; Business Overview
            </p>
            <h2 className="text-3xl font-medium tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
              The Company Behind{" "}
              <span className="text-[#A774FF]">the Products.</span>
            </h2>
            <p className="text-base leading-relaxed text-[#C8BDDF]/85 sm:text-lg">
              Designed for partners and prospective stakeholders seeking a clear
              view of CUREALL PHARMACEUTICALS&apos; product base, therapeutic
              diversity, and commercial focus.
            </p>

            <div className="two-tone-card grid grid-cols-3 gap-4 rounded-2xl p-6">
              <div>
                <p className="tabular-nums text-2xl font-semibold text-[#72C4EC]">
                  {MEDICINES.length}
                </p>
                <p className="mt-1 text-[11px] font-medium text-[#C8BDDF]/80">
                  Catalog Products
                </p>
              </div>
              <div>
                <p className="tabular-nums text-2xl font-semibold text-[#A774FF]">
                  {PRODUCT_WORLDS.length}
                </p>
                <p className="mt-1 text-[11px] font-medium text-[#C8BDDF]/80">
                  Care Verticals
                </p>
              </div>
              <div>
                <p className="tabular-nums text-2xl font-semibold text-white">
                  8
                </p>
                <p className="mt-1 text-[11px] font-medium text-[#C8BDDF]/80">
                  Dosage Forms
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/contact?enquiry=Investor%20%2F%20Partnership%20Enquiry"
                className="two-tone-pill-btn inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em]"
              >
                Partner &amp; Investor Enquiries
                <ArrowRight className="h-4 w-4 text-[#72C4EC]" />
              </Link>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7 lg:gap-8">
            {INVESTOR_PILLARS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="js-inv-item two-tone-card rounded-3xl p-8 transition hover:border-[#A774FF]/45"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#A774FF]/30 bg-[#A774FF]/15 text-[#72C4EC]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-lg font-medium text-white">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-[1.7] text-[#C8BDDF]/80">
                    {card.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
