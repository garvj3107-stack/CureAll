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
      className="bg-two-tone-canvas relative overflow-hidden border-b border-white/[0.06] pt-36 pb-28 text-white sm:pt-44 sm:pb-36 lg:pt-48 lg:pb-44"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          ref={orbitOuterRef}
          className="absolute -right-28 top-1/2 h-[460px] w-[460px] -translate-y-1/2 rounded-full border border-dashed border-[#A774FF]/20"
        />
        <div
          ref={orbitInnerRef}
          className="absolute -right-10 top-1/2 h-[320px] w-[320px] -translate-y-1/2 rounded-full border border-[#72C4EC]/18"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="grid gap-16 lg:grid-cols-12 lg:items-center lg:gap-20">
          <div className="space-y-7 lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#72C4EC]">
              06 — Quality &amp; Trust
            </p>
            <h2 className="text-3xl font-medium tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
              Grounded in{" "}
              <span className="text-[#A774FF]">verified standards</span>.
            </h2>
            <p className="text-base leading-relaxed text-[#C8BDDF]/85 sm:text-lg">
              CUREALL PHARMACEUTICALS anchors every product presentation in
              documented pharmacopoeial quality, moisture-barrier blister and
              bottle integrity, and clear clinician guidance.
            </p>

            <div className="flex flex-wrap gap-3 pt-3">
              {PILLARS.map((pillar) => (
                <span
                  key={pillar}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold tracking-wider text-white"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-[#72C4EC]" />
                  {pillar}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7 lg:gap-8">
            {VERIFIED_REGULATORY_ITEMS.map((item) => (
              <div
                key={item.code}
                className="js-qt-card two-tone-card rounded-3xl p-8"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[#72C4EC]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{item.code}</span>
                </div>
                <h3 className="mt-4 text-lg font-medium text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.7] text-[#C8BDDF]/80">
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
