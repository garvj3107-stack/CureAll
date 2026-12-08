"use client";

import { animate } from "animejs";
import { useEffect, useRef, useState } from "react";
import { MISSION_PRINCIPLES } from "@/data/pharma";
import { getGsap } from "@/lib/gsap";

export function VisionMission() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from(root.querySelectorAll(".js-vision-hero"), {
        opacity: 0,
        y: 32,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root,
          start: "top 75%",
          once: true,
        },
      });

      gsap.from(root.querySelectorAll(".js-mission-card"), {
        opacity: 0,
        y: 26,
        duration: 0.65,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: root.querySelector(".js-mission-grid"),
          start: "top 80%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  function handleSelect(idx: number, el: HTMLButtonElement) {
    setActiveIndex(idx);
    animate(el, {
      scale: [0.98, 1.015, 1],
      duration: 380,
      ease: "outBack",
    });
  }

  return (
    <section
      id="vision-mission"
      ref={sectionRef}
      className="bg-two-tone-canvas relative overflow-hidden border-b border-white/[0.06] pt-36 pb-28 text-white sm:pt-44 sm:pb-36 lg:pt-48 lg:pb-44"
    >
      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="max-w-4xl space-y-7">
          <p className="js-vision-hero text-xs font-semibold uppercase tracking-[0.24em] text-[#72C4EC]">
            03 — Our Vision
          </p>
          <h2 className="js-vision-hero text-4xl font-medium tracking-tight text-white sm:text-6xl lg:leading-[1.08]">
            &ldquo;Caring Today.{" "}
            <span className="text-[#A774FF]">Curing Tomorrow.</span>&rdquo;
          </h2>
          <p className="js-vision-hero max-w-3xl text-lg leading-relaxed text-[#C8BDDF]/85 sm:text-xl sm:leading-relaxed">
            Because{" "}
            <span className="font-medium text-white">Care Is Our Concern</span>,
            every formulation we bring forward is designed to help doctors
            prescribe with confidence and help patients recover with comfort.
          </p>
        </div>

        <div className="mt-24 border-t border-white/[0.08] pt-20">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#A774FF]">
                Our Mission Principles
              </p>
              <h3 className="mt-2 text-2xl font-medium text-white sm:text-3xl">
                Six Commitments Behind Every Product
              </h3>
            </div>
            <p className="text-xs text-[#C8BDDF]/70">
              Select a principle to highlight
            </p>
          </div>

          <div className="js-mission-grid mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {MISSION_PRINCIPLES.map((item, idx) => {
              const active = activeIndex === idx;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={(e) => handleSelect(idx, e.currentTarget)}
                  className={`js-mission-card rounded-3xl border p-8 text-left transition ${
                    active
                      ? "border-[#A774FF]/70 bg-white/[0.06] shadow-lg shadow-[#A774FF]/10"
                      : "border-white/[0.08] bg-white/[0.02] hover:border-white/25"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`tabular-nums text-xs font-semibold uppercase tracking-widest ${
                        active ? "text-[#72C4EC]" : "text-[#C8BDDF]/75"
                      }`}
                    >
                      {item.key}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        active
                          ? "bg-gradient-to-r from-[#A774FF] to-[#72C4EC]"
                          : "bg-white/20"
                      }`}
                    />
                  </div>
                  <h4 className="mt-5 text-lg font-medium text-white">
                    {item.title}
                  </h4>
                  <p className="mt-3 text-sm leading-[1.7] text-[#C8BDDF]/80">
                    {item.detail}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
