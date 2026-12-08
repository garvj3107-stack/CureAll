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
      className="relative overflow-hidden border-b border-[#A56CFF]/20 bg-[#140527] py-20 text-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_18%,rgba(165,108,255,0.22),transparent_48%),radial-gradient(circle_at_15%_82%,rgba(103,198,237,0.16),transparent_48%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl space-y-5">
          <p className="js-vision-hero text-xs font-semibold uppercase tracking-[0.24em] text-[#67C6ED]">
            03 — Our Vision
          </p>
          <h2 className="js-vision-hero text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:leading-[1.04]">
            &ldquo;Caring Today.{" "}
            <span className="two-tone-gradient-text">
              Curing Tomorrow.
            </span>
            &rdquo;
          </h2>
          <p className="js-vision-hero max-w-3xl text-lg leading-relaxed text-[#C2B6DC] sm:text-xl">
            Because{" "}
            <span className="font-medium text-[#9CE6F8]">
              Care Is Our Concern
            </span>
            , every formulation we bring forward is designed to help doctors
            prescribe with confidence and help patients recover with comfort.
          </p>
        </div>

        <div className="mt-16 border-t border-[#A56CFF]/20 pt-14">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#C59BFF]">
                Our Mission Principles
              </p>
              <h3 className="mt-1 text-2xl font-semibold text-white sm:text-3xl">
                Six Commitments Behind Every Product
              </h3>
            </div>
            <p className="text-xs text-[#C2B6DC]/75">
              Select a principle to highlight
            </p>
          </div>

          <div className="js-mission-grid mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MISSION_PRINCIPLES.map((item, idx) => {
              const active = activeIndex === idx;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={(e) => handleSelect(idx, e.currentTarget)}
                  className={`js-mission-card rounded-2xl border p-6 text-left transition ${
                    active
                      ? "border-[#67C6ED]/70 bg-gradient-to-br from-[#1C0835] to-[#121636] shadow-lg shadow-[#A56CFF]/20"
                      : "border-[#A56CFF]/20 bg-[#090211]/65 hover:border-[#A56CFF]/50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`tabular-nums text-xs font-bold uppercase tracking-widest ${
                        active ? "text-[#67C6ED]" : "text-[#C9B9F2]"
                      }`}
                    >
                      {item.key}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        active
                          ? "bg-gradient-to-r from-[#A56CFF] to-[#67C6ED]"
                          : "bg-[#6D5A92]"
                      }`}
                    />
                  </div>
                  <h4 className="mt-3 text-lg font-semibold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#C2B6DC]">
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
