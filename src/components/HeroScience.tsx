"use client";

import Link from "next/link";
import { animate, createTimeline, stagger, svg } from "animejs";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { MEDICINES, PRODUCT_WORLDS } from "@/data/pharma";
import { getGsap } from "@/lib/gsap";

const FLOATING_NODES = [
  { x: 14, y: 26, size: 8 },
  { x: 80, y: 20, size: 11 },
  { x: 68, y: 74, size: 7 },
  { x: 26, y: 78, size: 9 },
  { x: 88, y: 58, size: 6 },
];

export function HeroScience() {
  const sectionRef = useRef<HTMLElement>(null);
  const latticeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const tl = createTimeline({ defaults: { ease: "outExpo", duration: 900 } });
    tl.add(root.querySelectorAll(".js-hero-reveal"), {
      opacity: [0, 1],
      translateY: [28, 0],
      delay: stagger(110),
    });

    const wavePaths = root.querySelectorAll(".js-dna-wave");
    if (wavePaths.length > 0) {
      tl.add(
        svg.createDrawable(wavePaths),
        {
          draw: ["0 0", "0 1"],
          duration: 2000,
          delay: stagger(200),
          ease: "inOutSine",
        },
        220
      );
    }

    const particlesAnim = animate(root.querySelectorAll(".js-hero-particle"), {
      translateY: [0, -16],
      translateX: [0, 8],
      opacity: [0.25, 0.65],
      duration: 3800,
      delay: stagger(320),
      loop: true,
      alternate: true,
      ease: "inOutSine",
    });

    const { gsap } = getGsap();
    const gsapCtx = gsap.context(() => {
      if (latticeRef.current) {
        gsap.to(latticeRef.current, {
          yPercent: 16,
          scale: 1.04,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, root);

    return () => {
      tl.revert();
      particlesAnim.revert();
      gsapCtx.revert();
    };
  }, []);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (!latticeRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    animate(latticeRef.current, {
      translateX: nx * -12,
      duration: 600,
      ease: "outQuad",
    });
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="bg-two-tone-canvas relative isolate flex min-h-[calc(100vh-6rem)] items-center overflow-hidden text-white"
    >
      {/* Subtle open atmospheric geometry */}
      <div
        ref={latticeRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
      >
        <svg
          className="h-full w-full"
          viewBox="0 0 1200 720"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <path
            className="js-dna-wave"
            d="M 20 560 C 260 440, 440 650, 660 500 C 870 350, 1000 590, 1180 450"
            stroke="rgba(167,116,255,0.28)"
            strokeWidth="1.5"
          />
          <path
            className="js-dna-wave"
            d="M 10 610 C 240 690, 460 430, 680 560 C 890 690, 1020 420, 1180 510"
            stroke="rgba(114,196,236,0.22)"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {FLOATING_NODES.map((node, idx) => (
          <span
            key={idx}
            className="js-hero-particle absolute rounded-full bg-gradient-to-br from-[#A774FF]/35 to-[#72C4EC]/35 blur-[1px]"
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              width: node.size,
              height: node.size,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-6 py-28 sm:px-10 sm:py-36 lg:px-16 lg:py-44">
        <div className="max-w-5xl space-y-12">
          <h1 className="js-hero-reveal text-4xl font-medium tracking-[-0.02em] text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.15]">
            We bring{" "}
            <span className="text-[#A774FF]">patient-centered science</span> to
            build trusted formulations{" "}
            <span className="text-[#A774FF]">for everyday care</span>
          </h1>

          <p className="js-hero-reveal max-w-2xl text-base leading-relaxed text-[#C8bddf]/85 sm:text-xl sm:leading-relaxed">
            CUREALL PHARMACEUTICALS presents {MEDICINES.length} targeted
            formulations across {PRODUCT_WORLDS.length} therapeutic categories —
            from CBD Belapur, Navi Mumbai to clinicians and families.
          </p>

          <div className="js-hero-reveal flex flex-wrap items-center gap-6 pt-2">
            <Link
              href="/products"
              className="two-tone-pill-btn group inline-flex items-center gap-2.5 px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em]"
            >
              Explore Products
              <ArrowRight className="h-4 w-4 text-[#72C4EC] transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/75 transition hover:text-white"
            >
              About CUREALL
              <ArrowRight className="h-3.5 w-3.5 text-[#A774FF]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
