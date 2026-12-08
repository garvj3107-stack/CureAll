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
      className="border-b border-[#A56CFF]/20 bg-[#140527] py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="js-inv-item space-y-5 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#67C6ED]">
              07 — Investor &amp; Business Overview
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              The Company Behind{" "}
              <span className="two-tone-gradient-text">the Products.</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#C2B6DC] sm:text-base">
              Designed for partners and prospective stakeholders seeking a clear
              view of CUREALL PHARMACEUTICALS&apos; product base, therapeutic
              diversity, and commercial focus.
            </p>

            <div className="two-tone-card grid grid-cols-3 gap-3 rounded-2xl p-5">
              <div>
                <p className="tabular-nums text-2xl font-bold text-[#9CE6F8]">
                  {MEDICINES.length}
                </p>
                <p className="text-[11px] font-medium text-[#C2B6DC]">
                  Catalog Products
                </p>
              </div>
              <div>
                <p className="tabular-nums text-2xl font-bold text-[#C59BFF]">
                  {PRODUCT_WORLDS.length}
                </p>
                <p className="text-[11px] font-medium text-[#C2B6DC]">
                  Care Verticals
                </p>
              </div>
              <div>
                <p className="tabular-nums text-2xl font-bold text-white">8</p>
                <p className="text-[11px] font-medium text-[#C2B6DC]">
                  Dosage Forms
                </p>
              </div>
            </div>

            <div className="pt-1">
              <Link
                href="/contact?enquiry=Investor%20%2F%20Partnership%20Enquiry"
                className="two-tone-pill-btn inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em]"
              >
                Partner &amp; Investor Enquiries
                <ArrowRight className="h-4 w-4 text-[#67C6ED]" />
              </Link>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {INVESTOR_PILLARS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="js-inv-item two-tone-card rounded-3xl p-6 transition hover:border-[#67C6ED]/50"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#A56CFF]/35 bg-gradient-to-br from-[#A56CFF]/20 to-[#67C6ED]/15 text-[#9CE6F8]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#C2B6DC]">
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
