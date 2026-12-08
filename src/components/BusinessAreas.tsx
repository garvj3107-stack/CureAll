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
      className="bg-two-tone-canvas relative overflow-hidden border-b border-white/[0.06] pt-36 pb-28 text-white sm:pt-44 sm:pb-36 lg:pt-48 lg:pb-44"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-16 h-96 w-96 rounded-full bg-gradient-to-br from-[#A774FF]/14 to-[#72C4EC]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="js-ba-scroll max-w-2xl space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#72C4EC]">
            04 — What We Do
          </p>
          <h2 className="text-3xl font-medium tracking-tight text-white sm:text-5xl">
            Business <span className="text-[#A774FF]">Areas</span>
          </h2>
          <p className="text-base leading-relaxed text-[#C8BDDF]/85 sm:text-lg">
            Select an operational pillar to explore how CUREALL
            PHARMACEUTICALS connects science with patients and partners.
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="js-ba-scroll space-y-4 lg:col-span-5">
            {BUSINESS_AREAS.map((area, index) => {
              const active = area.id === current.id;
              const Icon = AREA_ICONS[area.id] ?? FlaskConical;
              return (
                <button
                  key={area.id}
                  type="button"
                  onClick={() => handleSelectArea(area.id)}
                  className={`group flex w-full items-center justify-between rounded-2xl border p-5 text-left transition ${
                    active
                      ? "border-[#A774FF]/65 bg-white/[0.06] shadow-lg shadow-[#A774FF]/10"
                      : "border-white/[0.08] bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.04]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition ${
                        active
                          ? "bg-gradient-to-br from-[#A774FF] to-[#72C4EC] text-white"
                          : "bg-white/[0.05] text-[#C8BDDF] group-hover:text-[#72C4EC]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <span className="tabular-nums text-[10px] font-semibold text-[#C8BDDF]/55">
                        0{index + 1}
                      </span>
                      <p className="text-sm font-medium tracking-wide text-white">
                        {area.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#C8BDDF]/75">
                        {area.actionLabel}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      active
                        ? "translate-x-0.5 text-[#72C4EC]"
                        : "text-white/35 group-hover:translate-x-0.5 group-hover:text-[#A774FF]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="js-ba-scroll lg:col-span-7">
            <div
              ref={panelRef}
              className="two-tone-card flex h-full flex-col justify-between rounded-3xl p-8 shadow-2xl sm:p-12"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-6">
                  <div className="inline-flex items-center gap-3.5">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#A774FF]/35 bg-[#A774FF]/15 text-[#72C4EC]">
                      <CurrentIcon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#72C4EC]">
                      {current.title}
                    </span>
                  </div>
                  <span className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1 text-xs font-medium text-[#C8BDDF]">
                    Active Focus
                  </span>
                </div>

                <h3 className="mt-8 text-2xl font-medium text-white sm:text-3xl">
                  {current.actionLabel}
                </h3>
                <p className="mt-4 text-sm leading-[1.75] text-[#C8BDDF]/85 sm:text-base sm:leading-[1.75]">
                  {current.summary}
                </p>

                <ul className="mt-8 space-y-3.5">
                  {current.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3.5 rounded-2xl border border-white/[0.07] bg-white/[0.025] px-5 py-4 text-sm text-[#C8BDDF]/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#72C4EC]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-white/[0.08] pt-6">
                <span className="text-xs text-[#C8BDDF]/70">
                  Explore products &amp; trade opportunities
                </span>
                <Link
                  href={current.targetHref}
                  className="two-tone-pill-btn inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  Open Page
                  <ArrowRight className="h-4 w-4 text-[#72C4EC]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
