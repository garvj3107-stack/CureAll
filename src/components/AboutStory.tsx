"use client";

import { animate } from "animejs";
import { useEffect, useRef } from "react";
import { STORY_CHAPTERS } from "@/data/pharma";
import { getGsap } from "@/lib/gsap";

export function AboutStory() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from(root.querySelectorAll(".js-about-header"), {
        opacity: 0,
        y: 28,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root,
          start: "top 78%",
          once: true,
        },
      });

      root.querySelectorAll<HTMLElement>(".js-story-card").forEach((card) => {
        gsap.from(card, {
          opacity: 0,
          y: 36,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 84%",
            once: true,
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, []);

  function pulseBadge(target: HTMLElement) {
    const badge = target.querySelector(".js-chapter-badge");
    if (!badge) return;
    animate(badge, {
      scale: [1, 1.15, 1],
      duration: 420,
      ease: "outBack",
    });
  }

  return (
    <section
      id="about-cureall"
      ref={sectionRef}
      className="relative overflow-hidden border-b border-[#A56CFF]/20 bg-[#090211] py-20 text-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-gradient-to-br from-[#A56CFF]/15 to-[#67C6ED]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-5 lg:sticky lg:top-28 lg:col-span-5">
            <p className="js-about-header text-xs font-semibold uppercase tracking-[0.22em] text-[#67C6ED]">
              02 — About CUREALL
            </p>
            <h2 className="js-about-header text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:leading-[1.08]">
              Built around patient comfort,{" "}
              <span className="two-tone-gradient-text">practical care</span>,
              and trust.
            </h2>
            <p className="js-about-header text-sm leading-relaxed text-[#C2B6DC] sm:text-base">
              Core chapters shaping CUREALL PHARMACEUTICALS—from our CBD
              Belapur, Navi Mumbai office to clinicians and families.
            </p>
          </div>

          <div className="space-y-6 lg:col-span-7">
            {STORY_CHAPTERS.map((chapter) => (
              <article
                key={chapter.step}
                onMouseEnter={(e) => pulseBadge(e.currentTarget)}
                className="js-story-card two-tone-card group rounded-3xl p-6 transition hover:border-[#67C6ED]/50 sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="js-chapter-badge inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#A56CFF]/50 bg-gradient-to-br from-[#A56CFF]/25 to-[#67C6ED]/20 tabular-nums text-xs font-bold text-[#9CE6F8]">
                    {chapter.step}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#67C6ED]">
                    {chapter.label}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-white sm:text-2xl">
                  {chapter.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#C2B6DC] sm:text-base">
                  {chapter.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
