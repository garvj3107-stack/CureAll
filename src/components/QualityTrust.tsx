"use client";

import { animate } from "animejs";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { useEffect, useRef } from "react";
import { VERIFIED_REGULATORY_ITEMS } from "@/data/pharma";
import { getGsap } from "@/lib/gsap";

const PILLARS = ["QUALITY", "SAFETY", "CONSISTENCY", "RELIABILITY"];

export function QualityTrust() {
  const sectionRef = useRef<HTMLElement>(null);
  const orbitOuterRef = useRef<HTMLDivElement>(null);
  const orbitInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const anims: ReturnType<typeof animate>[] = [];
    if (orbitOuterRef.current) {
      anims.push(
        animate(orbitOuterRef.current, {
          rotate: 360,
          duration: 44000,
          loop: true,
          ease: "linear",
        })
      );
    }
    if (orbitInnerRef.current) {
      anims.push(
        animate(orbitInnerRef.current, {
          rotate: -360,
          duration: 32000,
          loop: true,
          ease: "linear",
        })
      );
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from(root.querySelectorAll(".js-qt-card"), {
        opacity: 0,
        y: 28,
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

    return () => {
      anims.forEach((a) => a.revert());
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="quality-trust"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[#A56CFF]/20 bg-[#090211] py-20 text-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          ref={orbitOuterRef}
          className="absolute -right-28 top-1/2 h-[460px] w-[460px] -translate-y-1/2 rounded-full border border-dashed border-[#A56CFF]/28"
        />
        <div
          ref={orbitInnerRef}
          className="absolute -right-10 top-1/2 h-[320px] w-[320px] -translate-y-1/2 rounded-full border border-[#67C6ED]/24"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#67C6ED]">
              06 — Quality &amp; Trust
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Grounded in{" "}
              <span className="two-tone-gradient-text">verified standards</span>.
            </h2>
            <p className="text-sm leading-relaxed text-[#C2B6DC] sm:text-base">
              CUREALL PHARMACEUTICALS anchors every product presentation in
              documented pharmacopoeial quality, moisture-barrier blister and
              bottle integrity, and clear clinician guidance.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              {PILLARS.map((pillar) => (
                <span
                  key={pillar}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#A56CFF]/40 bg-gradient-to-r from-[#A56CFF]/18 to-[#67C6ED]/15 px-3.5 py-1.5 text-xs font-bold tracking-wider text-white"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#67C6ED]" />
                  {pillar}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {VERIFIED_REGULATORY_ITEMS.map((item) => (
              <div
                key={item.code}
                className="js-qt-card two-tone-card rounded-3xl p-6"
              >
                <div className="flex items-center gap-2 text-xs font-bold text-[#67C6ED]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{item.code}</span>
                </div>
                <h3 className="mt-2.5 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C2B6DC]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
