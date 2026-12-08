"use client";

import Link from "next/link";
import { animate } from "animejs";
import {
  ArrowRight,
  Baby,
  Bone,
  CheckCircle2,
  FlaskConical,
  Handshake,
  Truck,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BUSINESS_AREAS } from "@/data/pharma";
import { getGsap } from "@/lib/gsap";

const AREA_ICONS: Record<string, typeof FlaskConical> = {
  pharmaceuticals: FlaskConical,
  "child-maternal": Baby,
  nutraceuticals: Bone,
  distribution: Truck,
  partnerships: Handshake,
};

export function BusinessAreas() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [selectedId, setSelectedId] = useState(BUSINESS_AREAS[0].id);

  const current =
    BUSINESS_AREAS.find((a) => a.id === selectedId) ?? BUSINESS_AREAS[0];
  const CurrentIcon = AREA_ICONS[current.id] ?? FlaskConical;

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from(root.querySelectorAll(".js-ba-scroll"), {
        opacity: 0,
        y: 30,
        duration: 0.75,
        stagger: 0.1,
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

  function handleSelectArea(id: string) {
    setSelectedId(id);
    if (panelRef.current) {
      animate(panelRef.current, {
        opacity: [0.35, 1],
        translateY: [12, 0],
        scale: [0.985, 1],
        duration: 420,
        ease: "outCubic",
      });
    }
  }

  return (
    <section
      id="business-areas"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[#A56CFF]/20 bg-[#090211] py-20 text-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-10 h-96 w-96 rounded-full bg-gradient-to-br from-[#A56CFF]/15 to-[#67C6ED]/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="js-ba-scroll max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#67C6ED]">
            04 — What We Do
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Business{" "}
            <span className="two-tone-gradient-text">Areas</span>
          </h2>
          <p className="text-sm leading-relaxed text-[#C2B6DC] sm:text-base">
            Select an operational pillar to explore how CUREALL
            PHARMACEUTICALS connects science with patients and partners.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="js-ba-scroll space-y-2.5 lg:col-span-5">
            {BUSINESS_AREAS.map((area, index) => {
              const active = area.id === current.id;
              const Icon = AREA_ICONS[area.id] ?? FlaskConical;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => handleSelectArea(area.id)}
                  className={`group flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${
                    active
                      ? "border-[#67C6ED]/65 bg-gradient-to-r from-[#1C0835] to-[#121636] shadow-lg shadow-[#A56CFF]/15"
                      : "border-[#A56CFF]/20 bg-[#140527]/70 hover:border-[#A56CFF]/45 hover:bg-[#1C0835]/75"
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-xl transition ${
                        active
                          ? "bg-gradient-to-br from-[#A56CFF] to-[#67C6ED] text-white"
                          : "bg-[#090211] text-[#C2B6DC] group-hover:text-[#67C6ED]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="tabular-nums text-[10px] font-bold text-[#C9B9F2]/60">
                        0{index + 1}
                      </span>
                      <p className="text-sm font-semibold tracking-wide text-white">
                        {area.title}
                      </p>
                      <p className="text-xs text-[#C2B6DC]/80">
                        {area.actionLabel}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      active
                        ? "translate-x-0.5 text-[#67C6ED]"
                        : "text-[#C2B6DC]/50 group-hover:translate-x-0.5 group-hover:text-[#C59BFF]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="js-ba-scroll lg:col-span-7">
            <div
              ref={panelRef}
              className="two-tone-card flex h-full flex-col justify-between rounded-3xl p-7 shadow-2xl sm:p-10"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#A56CFF]/20 pb-5">
                  <div className="inline-flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#A56CFF]/40 bg-gradient-to-br from-[#A56CFF]/25 to-[#67C6ED]/20 text-[#9CE6F8]">
                      <CurrentIcon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#67C6ED]">
                      {current.title}
                    </span>
                  </div>
                  <span className="rounded-full border border-[#A56CFF]/30 bg-[#090211]/65 px-3 py-1 text-xs font-medium text-[#C9B9F2]">
                    Active Focus
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-semibold text-white sm:text-3xl">
                  {current.actionLabel}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#C2B6DC] sm:text-base">
                  {current.summary}
                </p>

                <ul className="mt-6 space-y-3">
                  {current.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 rounded-2xl border border-[#A56CFF]/18 bg-[#090211]/60 px-4 py-3 text-sm text-[#C2B6DC]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#67C6ED]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-[#A56CFF]/20 pt-5">
                <span className="text-xs text-[#C2B6DC]/75">
                  Explore products &amp; trade opportunities
                </span>
                <Link
                  href={current.targetHref}
                  className="two-tone-pill-btn inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em]"
                >
                  Open Page
                  <ArrowRight className="h-4 w-4 text-[#67C6ED]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
