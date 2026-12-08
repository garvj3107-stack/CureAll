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
      className="bg-two-tone-canvas relative overflow-hidden border-b border-white/[0.06] pt-36 pb-28 text-white sm:pt-44 sm:pb-36 lg:pt-48 lg:pb-44"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-gradient-to-br from-[#A774FF]/14 to-[#72C4EC]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="grid gap-16 lg:grid-cols-12 lg:items-start lg:gap-24">
          <div className="space-y-6 lg:sticky lg:top-32 lg:col-span-5">
            <p className="js-about-header text-xs font-semibold uppercase tracking-[0.24em] text-[#72C4EC]">
              02 — About CUREALL
            </p>
            <h2 className="js-about-header text-3xl font-medium tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
              Built around patient comfort,{" "}
              <span className="text-[#A774FF]">practical care</span>, and trust.
            </h2>
            <p className="js-about-header pt-2 text-base leading-relaxed text-[#C8BDDF]/85 sm:text-lg">
              Core chapters shaping CUREALL PHARMACEUTICALS — from our CBD
              Belapur, Navi Mumbai office to clinicians and families.
            </p>
          </div>

          <div className="space-y-8 lg:col-span-7">
            {STORY_CHAPTERS.map((chapter) => (
              <article
                key={chapter.step}
                onMouseEnter={(e) => pulseBadge(e.currentTarget)}
                className="js-story-card two-tone-card group rounded-3xl p-8 transition hover:border-[#A774FF]/45 sm:p-10"
              >
                <div className="flex items-center gap-3.5">
                  <span className="js-chapter-badge inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#A774FF]/40 bg-[#A774FF]/15 tabular-nums text-xs font-bold text-[#D6CAF2]">
                    {chapter.step}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#72C4EC]">
                    {chapter.label}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-medium text-white sm:text-2xl">
                  {chapter.title}
                </h3>
                <p className="mt-4 text-sm leading-[1.75] text-[#C8BDDF]/85 sm:text-base sm:leading-[1.75]">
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
