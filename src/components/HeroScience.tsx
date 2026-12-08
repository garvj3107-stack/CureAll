"use client";

import Link from "next/link";
import { animate, createTimeline, stagger, svg } from "animejs";
import { ArrowRight, Compass } from "lucide-react";
import { useEffect, useRef } from "react";
import { MEDICINES, PRODUCT_WORLDS } from "@/data/pharma";
import { getGsap } from "@/lib/gsap";

const FLOATING_NODES = [
  { x: 16, y: 24, size: 10 },
  { x: 78, y: 16, size: 14 },
  { x: 64, y: 72, size: 9 },
  { x: 28, y: 76, size: 12 },
  { x: 88, y: 54, size: 8 },
  { x: 48, y: 34, size: 16 },
];

export function HeroScience() {
  const sectionRef = useRef<HTMLElement>(null);
  const latticeRef = useRef<HTMLDivElement>(null);
  const orbitalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const tl = createTimeline({ defaults: { ease: "outExpo", duration: 850 } });
    tl.add(root.querySelectorAll(".js-hero-reveal"), {
      opacity: [0, 1],
      translateY: [28, 0],
      delay: stagger(90),
    });

    const wavePaths = root.querySelectorAll(".js-dna-wave");
    if (wavePaths.length > 0) {
      tl.add(
        svg.createDrawable(wavePaths),
        {
          draw: ["0 0", "0 1"],
          duration: 1800,
          delay: stagger(180),
          ease: "inOutSine",
        },
        200
      );
    }

    const particlesAnim = animate(root.querySelectorAll(".js-hero-particle"), {
      translateY: [0, -18],
      translateX: [0, 10],
      scale: [1, 1.25],
      opacity: [0.35, 0.85],
      duration: 3200,
      delay: stagger(240),
      loop: true,
      alternate: true,
      ease: "inOutSine",
    });

    const counters = root.querySelectorAll<HTMLElement>(".js-hero-count");
    const counterAnims = Array.from(counters).map((el) => {
      const targetVal = Number(el.dataset.target ?? "0");
      const obj = { val: 0 };
      return animate(obj, {
        val: targetVal,
        duration: 1300,
        ease: "outCubic",
        onUpdate: () => {
          el.textContent = String(Math.round(obj.val));
        },
      });
    });

    const { gsap } = getGsap();
    const gsapCtx = gsap.context(() => {
      if (latticeRef.current) {
        gsap.to(latticeRef.current, {
          yPercent: 18,
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
      if (orbitalRef.current) {
        gsap.to(orbitalRef.current, {
          y: -46,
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
      counterAnims.forEach((a) => a.revert());
      gsapCtx.revert();
    };
  }, []);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    if (!latticeRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    animate(latticeRef.current, {
      translateX: nx * -16,
      duration: 500,
      ease: "outQuad",
    });
    if (orbitalRef.current) {
      animate(orbitalRef.current, {
        translateX: nx * 10,
        rotateY: nx * 2.5,
        rotateX: ny * -2,
        duration: 550,
        ease: "outQuad",
      });
    }
  }

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="bg-two-tone-canvas relative isolate overflow-hidden border-b border-[#A56CFF]/20 text-white"
    >
      <div
        ref={latticeRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-80"
      >
        <svg
          className="h-full w-full"
          viewBox="0 0 1200 720"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <circle
            cx="910"
            cy="330"
            r="265"
            stroke="rgba(165,108,255,0.18)"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <circle
            cx="910"
            cy="330"
            r="185"
            stroke="rgba(103,198,237,0.2)"
            strokeWidth="1"
          />
          <circle
            cx="910"
            cy="330"
            r="105"
            stroke="rgba(165,108,255,0.24)"
            strokeWidth="1.2"
          />

          <g stroke="rgba(197,155,255,0.2)" strokeWidth="1.3">
            <polygon points="845,220 905,185 965,220 965,290 905,325 845,290" />
            <polygon points="965,290 1025,255 1085,290 1085,360 1025,395 965,360" />
            <polygon points="785,325 845,290 905,325 905,395 845,430 785,395" />
            <line x1="905" y1="185" x2="905" y2="115" />
            <line x1="1085" y1="290" x2="1145" y2="255" />
          </g>

          <path
            className="js-dna-wave"
            d="M 40 560 C 260 440, 430 650, 640 500 C 850 350, 980 590, 1180 450"
            stroke="rgba(165,108,255,0.36)"
            strokeWidth="1.7"
          />
          <path
            className="js-dna-wave"
            d="M 30 600 C 250 680, 450 420, 660 560 C 870 700, 1000 410, 1180 510"
            stroke="rgba(103,198,237,0.3)"
            strokeWidth="1.4"
          />
        </svg>
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {FLOATING_NODES.map((node, idx) => (
          <span
            key={idx}
            className="js-hero-particle absolute rounded-full bg-gradient-to-br from-[#A56CFF]/50 to-[#67C6ED]/50 blur-[1px]"
            style={{
              left: `${node.x}%`,
              top: `${node.y}%`,
              width: node.size,
              height: node.size,
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-28">
        <div className="space-y-7 lg:col-span-7">
          <div className="js-hero-reveal inline-flex items-center gap-2.5 rounded-full border border-[#A56CFF]/30 bg-[#1C0835]/85 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-[#C9B9F2] backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#A56CFF] to-[#67C6ED]" />
            CUREALL PHARMACEUTICALS · CARE · COMMITMENT · CURE
          </div>

          <h1 className="js-hero-reveal text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.03]">
            Healthcare,{" "}
            <span className="two-tone-gradient-text">
              Thoughtfully Delivered.
            </span>
          </h1>

          <p className="js-hero-reveal max-w-2xl text-base leading-relaxed text-[#C2B6DC] sm:text-xl">
            <span className="font-medium text-white">
              Better Health Begins With Better Care.
            </span>{" "}
            Explore{" "}
            <span className="text-[#9CE6F8]">
              {MEDICINES.length} targeted formulations
            </span>{" "}
            spanning paediatric care, respiratory relief, digestive support,
            bone &amp; joint nutrition, and systemic anti-infectives.
          </p>

          <div className="js-hero-reveal flex flex-wrap items-center gap-4 pt-1">
            <Link
              href="/products"
              className="two-tone-pill-btn group inline-flex items-center gap-2.5 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em]"
            >
              Explore Our Products
              <ArrowRight className="h-4 w-4 text-[#67C6ED] transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-xl border border-[#A56CFF]/25 bg-[#1C0835]/65 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#C2B6DC] backdrop-blur-md transition hover:border-[#67C6ED]/60 hover:text-white"
            >
              <Compass className="h-4 w-4 text-[#C59BFF]" />
              Discover CUREALL
            </Link>
          </div>

          <div className="js-hero-reveal grid grid-cols-3 gap-6 border-t border-[#A56CFF]/20 pt-7 sm:max-w-lg">
            <div>
              <p
                className="js-hero-count tabular-nums text-3xl font-bold text-[#9CE6F8]"
                data-target={MEDICINES.length}
              >
                {MEDICINES.length}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wider text-[#C2B6DC]/80">
                Formulations
              </p>
            </div>
            <div>
              <p
                className="js-hero-count tabular-nums text-3xl font-bold text-[#C59BFF]"
                data-target={PRODUCT_WORLDS.length}
              >
                {PRODUCT_WORLDS.length}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wider text-[#C2B6DC]/80">
                Care Categories
              </p>
            </div>
            <div>
              <p
                className="js-hero-count tabular-nums text-3xl font-bold text-white"
                data-target={8}
              >
                8
              </p>
              <p className="mt-1 text-xs uppercase tracking-wider text-[#C2B6DC]/80">
                Dosage Forms
              </p>
            </div>
          </div>
        </div>

        <div ref={orbitalRef} className="js-hero-reveal lg:col-span-5">
          <div className="two-tone-card rounded-3xl p-6 shadow-2xl sm:p-7">
            <div className="flex items-center justify-between border-b border-[#A56CFF]/20 pb-4">
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#C9B9F2]">
                Trust · Science · Humanity
              </span>
              <span className="rounded-full border border-[#67C6ED]/35 bg-gradient-to-r from-[#A56CFF]/20 to-[#67C6ED]/20 px-3 py-1 text-[11px] font-semibold text-[#9CE6F8]">
                6 Categories
              </span>
            </div>

            <div className="mt-5 space-y-2.5">
              {PRODUCT_WORLDS.map((world, i) => (
                <Link
                  key={world.id}
                  href={`/products?world=${world.id}`}
                  className="group flex items-center justify-between rounded-2xl border border-[#A56CFF]/15 bg-[#090211]/65 px-4 py-3 transition hover:border-[#67C6ED]/55 hover:bg-gradient-to-r hover:from-[#1C0835] hover:to-[#111535]"
                >
                  <div className="flex items-center gap-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-[#A56CFF] to-[#67C6ED] transition-transform group-hover:scale-125" />
                    <div>
                      <p className="text-sm font-medium text-white group-hover:text-[#9CE6F8]">
                        {world.name}
                      </p>
                      <p className="text-[11px] text-[#C2B6DC]/75">
                        {world.shortLabel} · {world.productCount} products
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 tabular-nums text-xs text-[#C2B6DC]/60 transition-colors group-hover:text-[#67C6ED]">
                    0{i + 1}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
