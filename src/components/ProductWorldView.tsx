"use client";

import Link from "next/link";
import { animate, stagger } from "animejs";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  FlaskConical,
  MessageSquarePlus,
  Package,
  ShieldAlert,
  ThermometerSnowflake,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { getGsap } from "@/lib/gsap";
import type { Medicine, ProductWorldMeta } from "@/types/pharma";
import { RxBadge } from "@/components/StatusBadge";

interface ProductWorldViewProps {
  medicine: Medicine;
  world: ProductWorldMeta;
  prevMedicine: Medicine;
  nextMedicine: Medicine;
  similarMedicines: Medicine[];
}

function NurseryAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -right-16 -top-20 h-80 w-80 rounded-full bg-[#A56CFF]/20 blur-3xl" />
      <div className="absolute -left-16 bottom-10 h-72 w-72 rounded-full bg-[#67C6ED]/15 blur-3xl" />

      <svg
        viewBox="0 0 180 80"
        className="js-nursery-cloud-a absolute left-[4%] top-8 h-16 w-36 text-[#A56CFF]/20"
        fill="currentColor"
      >
        <path d="M36 62h106a20 20 0 0 0 4-39.6A28 28 0 0 0 92 16a24 24 0 0 0-43 9A18 18 0 0 0 36 62z" />
      </svg>

      <svg
        viewBox="0 0 180 80"
        className="js-nursery-cloud-b absolute right-[10%] top-20 h-14 w-32 text-[#67C6ED]/20"
        fill="currentColor"
      >
        <path d="M36 62h106a20 20 0 0 0 4-39.6A28 28 0 0 0 92 16a24 24 0 0 0-43 9A18 18 0 0 0 36 62z" />
      </svg>

      <svg
        viewBox="0 0 160 170"
        className="js-nursery-mobile absolute right-[4%] top-0 hidden h-44 w-40 md:block"
        style={{ transformOrigin: "80px 0px" }}
        fill="none"
      >
        <line x1="80" y1="0" x2="80" y2="34" stroke="#A56CFF" strokeOpacity="0.45" strokeWidth="1.5" />
        <path
          d="M34 38 Q80 28 126 38"
          stroke="#67C6ED"
          strokeOpacity="0.5"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line x1="40" y1="38" x2="40" y2="86" stroke="#A56CFF" strokeOpacity="0.4" strokeWidth="1.2" />
        <line x1="80" y1="33" x2="80" y2="108" stroke="#67C6ED" strokeOpacity="0.4" strokeWidth="1.2" />
        <line x1="120" y1="38" x2="120" y2="78" stroke="#A56CFF" strokeOpacity="0.4" strokeWidth="1.2" />
        <circle cx="40" cy="96" r="10" fill="#A56CFF" fillOpacity="0.35" />
        <circle cx="80" cy="118" r="12" fill="#67C6ED" fillOpacity="0.35" />
        <circle cx="120" cy="90" r="9" fill="#C59BFF" fillOpacity="0.35" />
      </svg>

      {[
        { left: "14%", top: "48%", size: 12 },
        { left: "82%", top: "62%", size: 10 },
        { left: "48%", top: "14%", size: 9 },
      ].map((b, i) => (
        <span
          key={i}
          className="js-nursery-bubble absolute rounded-full bg-gradient-to-br from-[#A56CFF]/50 to-[#67C6ED]/50"
          style={{
            left: b.left,
            top: b.top,
            width: b.size,
            height: b.size,
          }}
        />
      ))}
    </div>
  );
}

function RespiratoryAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="js-breath-ring absolute right-[8%] top-12 h-72 w-72 rounded-full border border-[#67C6ED]/35 bg-[#67C6ED]/10" />
      <div className="js-breath-ring-inner absolute right-[11%] top-16 h-56 w-56 rounded-full border border-[#A56CFF]/35 bg-[#A56CFF]/10" />
    </div>
  );
}

function DigestiveAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -right-24 top-0 h-80 w-80 rounded-full bg-[#A56CFF]/20 blur-3xl" />
      <div className="absolute -left-16 bottom-0 h-72 w-72 rounded-full bg-[#67C6ED]/15 blur-3xl" />
      <svg
        viewBox="0 0 120 120"
        className="js-botanical-leaf absolute right-[8%] top-12 h-28 w-28 text-[#67C6ED]/25"
        fill="currentColor"
      >
        <path d="M60 12 C90 25, 102 65, 60 105 C18 65, 30 25, 60 12 Z" />
      </svg>
    </div>
  );
}

function NutritionAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -top-24 right-[6%] h-96 w-96 rounded-full bg-[#A56CFF]/22 blur-3xl" />
      <div className="js-solar-ring absolute right-[10%] top-10 h-44 w-44 rounded-full border-2 border-dashed border-[#67C6ED]/35" />
    </div>
  );
}

function TopicalAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-[#67C6ED]/18 blur-3xl" />
      {[0, 1, 2].map((ring) => (
        <div
          key={ring}
          className="js-topical-ripple absolute right-[12%] top-20 h-48 w-48 rounded-full border border-[#67C6ED]/30"
        />
      ))}
    </div>
  );
}

function ScientificAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(165,108,255,0.28),transparent_50%),radial-gradient(circle_at_15%_80%,rgba(103,198,237,0.2),transparent_50%)]" />
      <svg
        viewBox="0 0 400 300"
        className="js-sci-hex absolute right-4 top-6 h-64 w-80 text-[#C59BFF]/25"
        fill="none"
      >
        <polygon
          points="150,40 210,75 210,145 150,180 90,145 90,75"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <polygon
          points="270,110 330,145 330,215 270,250 210,215 210,145"
          stroke="currentColor"
          strokeWidth="1.6"
        />
      </svg>
    </div>
  );
}

export function ProductWorldView({
  medicine,
  world,
  prevMedicine,
  nextMedicine,
  similarMedicines,
}: ProductWorldViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageImageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const anims: Array<{ revert: () => void }> = [];

    anims.push(
      animate(root.querySelectorAll(".js-world-hero-enter"), {
        opacity: [0, 1],
        translateY: [22, 0],
        duration: 750,
        delay: stagger(70),
        ease: "outExpo",
      })
    );

    if (medicine.worldId === "nursery") {
      anims.push(
        animate(root.querySelectorAll(".js-nursery-cloud-a"), {
          translateX: [0, 28],
          duration: 7500,
          loop: true,
          alternate: true,
          ease: "inOutSine",
        }),
        animate(root.querySelectorAll(".js-nursery-cloud-b"), {
          translateX: [0, -26],
          duration: 8500,
          loop: true,
          alternate: true,
          ease: "inOutSine",
        }),
        animate(root.querySelectorAll(".js-nursery-mobile"), {
          rotate: [-3.5, 3.5],
          duration: 3200,
          loop: true,
          alternate: true,
          ease: "inOutSine",
        }),
        animate(root.querySelectorAll(".js-nursery-bubble"), {
          translateY: [0, -16],
          scale: [1, 1.25],
          duration: 2600,
          delay: stagger(350),
          loop: true,
          alternate: true,
          ease: "inOutSine",
        })
      );
    } else if (medicine.worldId === "respiratory") {
      anims.push(
        animate(root.querySelectorAll(".js-breath-ring"), {
          scale: [1, 1.15],
          opacity: [0.45, 0.8],
          duration: 3000,
          loop: true,
          alternate: true,
          ease: "inOutSine",
        }),
        animate(root.querySelectorAll(".js-breath-ring-inner"), {
          scale: [1.08, 0.94],
          duration: 3000,
          loop: true,
          alternate: true,
          ease: "inOutSine",
        })
      );
    } else if (medicine.worldId === "digestive") {
      anims.push(
        animate(root.querySelectorAll(".js-botanical-leaf"), {
          rotate: [-6, 6],
          duration: 4200,
          loop: true,
          alternate: true,
          ease: "inOutSine",
        })
      );
    } else if (medicine.worldId === "nutrition") {
      anims.push(
        animate(root.querySelectorAll(".js-solar-ring"), {
          rotate: 360,
          duration: 36000,
          loop: true,
          ease: "linear",
        })
      );
    } else if (medicine.worldId === "topical") {
      anims.push(
        animate(root.querySelectorAll(".js-topical-ripple"), {
          scale: [0.8, 1.65],
          opacity: [0.55, 0],
          duration: 3800,
          delay: stagger(900),
          loop: true,
          ease: "outSine",
        })
      );
    } else if (medicine.worldId === "scientific") {
      anims.push(
        animate(root.querySelectorAll(".js-sci-hex"), {
          translateY: [0, -12],
          duration: 4500,
          loop: true,
          alternate: true,
          ease: "inOutSine",
        })
      );
    }

    const { gsap } = getGsap();
    const gsapCtx = gsap.context(() => {
      if (stageImageRef.current) {
        gsap.to(stageImageRef.current, {
          y: 36,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "45% top",
            scrub: true,
          },
        });
      }

      gsap.from(root.querySelectorAll(".js-detail-panel"), {
        opacity: 0,
        y: 26,
        duration: 0.65,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: root.querySelector(".js-detail-grid"),
          start: "top 85%",
          once: true,
        },
      });
    }, root);

    return () => {
      anims.forEach((a) => a.revert());
      gsapCtx.revert();
    };
  }, [medicine.worldId, medicine.slug]);

  return (
    <div ref={containerRef} className="bg-two-tone-canvas min-h-screen text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#C2B6DC]"
          >
            <Link href="/" className="hover:text-[#9CE6F8]">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-[#9CE6F8]">
              Products
            </Link>
            <span>/</span>
            <Link
              href={`/products?world=${world.id}`}
              className="hover:text-[#9CE6F8]"
            >
              {world.name}
            </Link>
            <span>/</span>
            <span className="font-semibold text-white">
              {medicine.brandName}
            </span>
          </nav>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#A56CFF]/30 bg-[#1C0835] px-3.5 py-1.5 text-xs font-semibold text-[#C9B9F2] transition hover:border-[#67C6ED] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Categories
          </Link>
        </div>

        <section className="two-tone-card relative mt-6 overflow-hidden rounded-3xl border-[#A56CFF]/30 p-6 shadow-xl sm:p-10">
          {medicine.worldId === "nursery" && <NurseryAtmosphere />}
          {medicine.worldId === "respiratory" && <RespiratoryAtmosphere />}
          {medicine.worldId === "digestive" && <DigestiveAtmosphere />}
          {medicine.worldId === "nutrition" && <NutritionAtmosphere />}
          {medicine.worldId === "topical" && <TopicalAtmosphere />}
          {medicine.worldId === "scientific" && <ScientificAtmosphere />}

          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-7">
              <div className="js-world-hero-enter flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center rounded-full border border-[#A56CFF]/40 bg-gradient-to-r from-[#A56CFF]/20 to-[#67C6ED]/20 px-3 py-1 text-xs font-semibold text-[#D8C2FF]">
                  {world.name}
                </span>
                <RxBadge status={medicine.rxStatus} />
                <span className="text-xs font-medium text-[#C2B6DC]">
                  {medicine.therapeuticCategory}
                </span>
              </div>

              <h1 className="js-world-hero-enter text-3xl font-bold tracking-tight text-white sm:text-5xl">
                {medicine.brandName}
              </h1>

              <p className="js-world-hero-enter text-base font-semibold text-[#9CE6F8] sm:text-lg">
                {medicine.composition}
              </p>

              <p className="js-world-hero-enter text-xs font-medium text-[#C59BFF]">
                {medicine.tagline}
              </p>

              <p className="js-world-hero-enter max-w-2xl text-sm leading-relaxed text-[#C2B6DC] sm:text-base">
                {medicine.summary}
              </p>

              <div className="js-world-hero-enter grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#A56CFF]/20 bg-[#090211]/70 p-3.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#C2B6DC]/70">
                    Strength
                  </p>
                  <p className="mt-1 text-xs font-semibold text-white sm:text-sm">
                    {medicine.strength}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#A56CFF]/20 bg-[#090211]/70 p-3.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#C2B6DC]/70">
                    Dosage Form
                  </p>
                  <p className="mt-1 text-xs font-semibold text-white sm:text-sm">
                    {medicine.dosageForm}
                  </p>
                </div>
                <div className="col-span-2 rounded-2xl border border-[#A56CFF]/20 bg-[#090211]/70 p-3.5 sm:col-span-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#C2B6DC]/70">
                    Pack Size
                  </p>
                  <p className="mt-1 tabular-nums text-xs font-semibold text-white sm:text-sm">
                    {medicine.packSize}
                  </p>
                </div>
              </div>

              <div className="js-world-hero-enter pt-2">
                <Link
                  href={`/contact?product=${encodeURIComponent(medicine.brandName)}`}
                  className="two-tone-pill-btn inline-flex items-center gap-2 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.12em]"
                >
                  <MessageSquarePlus className="h-4 w-4 text-[#67C6ED]" />
                  Enquire About This Product
                </Link>
              </div>
            </div>

            <div ref={stageImageRef} className="js-world-hero-enter lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-[#A56CFF]/30 bg-white p-6 text-[#090211] shadow-2xl">
                <div className="flex items-center justify-between border-b border-[#090211]/10 pb-3 text-[11px] font-semibold text-[#090211]/70">
                  <span className="inline-flex items-center gap-1.5">
                    <Package className="h-3.5 w-3.5 text-[#A56CFF]" />
                    Official CureAll Product Visual
                  </span>
                  <span className="tabular-nums">{medicine.productCode}</span>
                </div>
                <div className="mt-4 flex h-64 items-center justify-center rounded-2xl bg-[#090211]/[0.03] p-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={medicine.imageUrl}
                    alt={medicine.imageAlt}
                    className="max-h-56 w-auto rounded-xl object-contain"
                  />
                </div>
                <p className="mt-3 text-center text-[11px] text-[#090211]/70">
                  {medicine.imageAlt}
                </p>
              </div>
            </div>
          </div>
        </section>

        {medicine.boxedWarning && (
          <div
            role="note"
            className="mt-6 rounded-2xl border border-[#67C6ED]/45 bg-gradient-to-r from-[#A56CFF]/18 via-[#1C0835] to-[#67C6ED]/15 p-5 text-white shadow-sm"
          >
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#67C6ED]" />
              <div className="space-y-1 text-sm leading-relaxed">
                <p className="font-semibold text-[#9CE6F8]">
                  Important Safety &amp; Administration Directive
                </p>
                <p className="text-[#C2B6DC]">{medicine.boxedWarning}</p>
              </div>
            </div>
          </div>
        )}

        <div className="js-detail-grid mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            <section className="js-detail-panel two-tone-card rounded-3xl p-6 shadow-xl">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
                <FlaskConical className="h-5 w-5 text-[#67C6ED]" />
                Active Ingredients &amp; Composition
              </h2>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {medicine.keyIngredients.map((ingredient) => (
                  <li
                    key={ingredient}
                    className="rounded-2xl border border-[#A56CFF]/20 bg-[#090211]/65 px-4 py-3 text-sm font-medium text-[#C2B6DC]"
                  >
                    {ingredient}
                  </li>
                ))}
              </ul>
            </section>

            <section className="js-detail-panel two-tone-card rounded-3xl p-6 shadow-xl">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
                <ClipboardList className="h-5 w-5 text-[#C59BFF]" />
                Official Indications / Uses
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {medicine.indications.map((indication) => (
                  <span
                    key={indication}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#67C6ED]/35 bg-[#67C6ED]/12 px-3.5 py-1.5 text-xs font-semibold text-[#9CE6F8]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {indication}
                  </span>
                ))}
              </div>
            </section>

            <div className="grid gap-6 sm:grid-cols-2">
              <section className="js-detail-panel two-tone-card rounded-3xl p-6 shadow-xl">
                <h2 className="text-base font-semibold text-white">
                  Clinical Pharmacology
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#C2B6DC]">
                  {medicine.mechanismOfAction}
                </p>
              </section>

              <section className="js-detail-panel two-tone-card rounded-3xl p-6 shadow-xl">
                <h2 className="text-base font-semibold text-white">
                  Dosage Guidance
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#C2B6DC]">
                  {medicine.dosingSummary}
                </p>
              </section>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <section className="js-detail-panel two-tone-card rounded-3xl p-6 shadow-xl">
                <h2 className="text-base font-semibold text-white">
                  Formulation Highlights
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm text-[#C2B6DC]">
                  {medicine.keyHighlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#67C6ED]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="js-detail-panel two-tone-card rounded-3xl p-6 shadow-xl">
                <h2 className="text-base font-semibold text-white">
                  Precautions &amp; Contraindications
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm text-[#C2B6DC]">
                  {medicine.contraindications.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#C59BFF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="js-detail-panel two-tone-card rounded-3xl p-6 shadow-xl">
              <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white">
                <ThermometerSnowflake className="h-4 w-4 text-[#67C6ED]" />
                Storage Information
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#C2B6DC]">
                {medicine.storage}
              </p>
            </div>

            <div className="js-detail-panel two-tone-card rounded-3xl p-6 shadow-xl">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                Similar Products
              </h3>
              <ul className="mt-4 space-y-3">
                {similarMedicines.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/products/${item.slug}`}
                      className="group flex items-center gap-3 rounded-2xl border border-[#A56CFF]/20 bg-[#090211]/65 p-3 transition hover:border-[#67C6ED]/60"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.imageUrl}
                        alt={item.imageAlt}
                        className="h-12 w-12 shrink-0 rounded-xl bg-white object-contain p-1"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-white">
                          {item.brandName}
                        </p>
                        <p className="truncate text-xs text-[#C2B6DC]/80">
                          {item.dosageForm} · {item.packSize}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#C2B6DC]/60 group-hover:text-[#67C6ED]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        <div className="mt-10 grid gap-4 border-t border-[#A56CFF]/20 pt-8 sm:grid-cols-2">
          <Link
            href={`/products/${prevMedicine.slug}`}
            className="two-tone-card group flex items-center justify-between rounded-2xl p-5 transition hover:border-[#67C6ED]/60"
          >
            <div className="flex items-center gap-3">
              <ArrowLeft className="h-5 w-5 text-[#C2B6DC]/70 transition group-hover:-translate-x-1 group-hover:text-[#67C6ED]" />
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#C2B6DC]/70">
                  Previous Product
                </p>
                <p className="text-base font-semibold text-white">
                  {prevMedicine.brandName}
                </p>
              </div>
            </div>
          </Link>

          <Link
            href={`/products/${nextMedicine.slug}`}
            className="two-tone-card group flex items-center justify-between rounded-2xl p-5 text-right transition hover:border-[#67C6ED]/60"
          >
            <div className="ml-auto flex items-center gap-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wider text-[#C2B6DC]/70">
                  Next Product
                </p>
                <p className="text-base font-semibold text-white">
                  {nextMedicine.brandName}
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-[#C2B6DC]/70 transition group-hover:translate-x-1 group-hover:text-[#67C6ED]" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
