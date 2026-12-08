"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { animate } from "animejs";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Pill,
  RotateCcw,
  Search,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  MEDICINES,
  PRODUCT_WORLDS,
  PRODUCT_WORLD_MAP,
} from "@/data/pharma";
import { getGsap } from "@/lib/gsap";
import type { DosageForm, ProductWorldId, RxStatus } from "@/types/pharma";
import { RxBadge } from "@/components/StatusBadge";

const DOSAGE_FORMS: DosageForm[] = [
  "Tablet",
  "Dispersible Tablet",
  "Capsule",
  "Oral Syrup",
  "Oral Suspension",
  "Softgel Capsule",
  "Topical Gel",
  "Injectable Suspension",
];

const RX_STATUSES: RxStatus[] = ["Rx Only", "Nutraceutical", "OTC"];

function isValidWorld(value: string | null): value is ProductWorldId {
  return PRODUCT_WORLDS.some((w) => w.id === value);
}

export function ProductUniverse() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const worldParam = searchParams.get("world");
  const selectedWorld: ProductWorldId | "all" = isValidWorld(worldParam)
    ? worldParam
    : "all";

  const [query, setQuery] = useState("");
  const [selectedForm, setSelectedForm] = useState<DosageForm | "all">("all");
  const [selectedRx, setSelectedRx] = useState<RxStatus | "all">("all");
  const sectionRef = useRef<HTMLElement>(null);
  const journeyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.from(root.querySelectorAll(".js-pu-header"), {
        opacity: 0,
        y: 26,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root,
          start: "top 80%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  function setSelectedWorld(world: ProductWorldId | "all") {
    const basePath = pathname === "/products" ? "/products" : "/";
    const hashSuffix = pathname === "/products" ? "" : "#product-universe";
    router.replace(
      world === "all"
        ? `${basePath}${hashSuffix}`
        : `${basePath}?world=${world}${hashSuffix}`,
      { scroll: false }
    );
  }

  const filteredMedicines = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return MEDICINES.filter((med) => {
      if (selectedWorld !== "all" && med.worldId !== selectedWorld) {
        return false;
      }
      if (selectedForm !== "all" && med.dosageForm !== selectedForm) {
        return false;
      }
      if (selectedRx !== "all" && med.rxStatus !== selectedRx) {
        return false;
      }
      if (!normalized) return true;

      return (
        med.brandName.toLowerCase().includes(normalized) ||
        med.composition.toLowerCase().includes(normalized) ||
        med.therapeuticCategory.toLowerCase().includes(normalized) ||
        med.summary.toLowerCase().includes(normalized) ||
        med.keyIngredients.some((i) => i.toLowerCase().includes(normalized)) ||
        med.indications.some((i) => i.toLowerCase().includes(normalized))
      );
    });
  }, [query, selectedWorld, selectedForm, selectedRx]);

  const hasActiveFilters =
    query.trim() !== "" ||
    selectedWorld !== "all" ||
    selectedForm !== "all" ||
    selectedRx !== "all";

  function resetFilters() {
    setQuery("");
    setSelectedForm("all");
    setSelectedRx("all");
    if (selectedWorld !== "all") {
      setSelectedWorld("all");
    }
  }

  function scrollJourney(direction: "left" | "right") {
    if (!journeyRef.current) return;
    journeyRef.current.scrollBy({
      left: direction === "left" ? -340 : 340,
      behavior: "smooth",
    });
  }

  function handleCardEnter(el: HTMLElement) {
    animate(el, {
      translateY: -6,
      duration: 280,
      ease: "outCubic",
    });
  }

  function handleCardLeave(el: HTMLElement) {
    animate(el, {
      translateY: 0,
      duration: 320,
      ease: "outCubic",
    });
  }

  return (
    <section
      id="product-universe"
      ref={sectionRef}
      className="relative border-b border-[#A56CFF]/20 bg-[#140527] py-20 text-white sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_15%,rgba(165,108,255,0.18),transparent_48%),radial-gradient(circle_at_80%_75%,rgba(103,198,237,0.14),transparent_48%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="js-pu-header max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#67C6ED]">
              05 — The Product Catalogue
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Explore{" "}
              <span className="two-tone-gradient-text">
                Therapeutic Categories
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-[#C2B6DC] sm:text-base">
              Six specialized therapeutic categories featuring official CureAll
              product packs and clinical documentation.
            </p>
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={() => scrollJourney("left")}
              aria-label="Scroll categories left"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#A56CFF]/30 bg-[#1C0835] text-[#C2B6DC] transition hover:border-[#67C6ED] hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollJourney("right")}
              aria-label="Scroll categories right"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#A56CFF]/30 bg-[#1C0835] text-[#C2B6DC] transition hover:border-[#67C6ED] hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={journeyRef}
          className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3"
        >
          {PRODUCT_WORLDS.map((world) => {
            const active = selectedWorld === world.id;
            return (
              <button
                key={world.id}
                type="button"
                onClick={() => setSelectedWorld(active ? "all" : world.id)}
                className={`min-w-[260px] max-w-[290px] shrink-0 snap-start rounded-3xl border bg-gradient-to-br p-5 text-left transition hover:-translate-y-1 sm:min-w-[280px] ${
                  active
                    ? "border-[#67C6ED] from-[#A56CFF]/25 via-[#1C0835] to-[#67C6ED]/20 shadow-lg ring-2 ring-[#67C6ED]/30"
                    : "border-[#A56CFF]/25 from-[#1C0835]/90 to-[#090211]/95 hover:border-[#67C6ED]/60"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-[#A56CFF] to-[#67C6ED]" />
                  <span className="tabular-nums text-xs font-semibold text-[#C2B6DC]">
                    {world.productCount} products
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">
                  {world.name}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#C2B6DC]/85">
                  {world.subtitle}
                </p>
                <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#9CE6F8]">
                  {active ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Active Category
                    </>
                  ) : (
                    <>
                      Filter Category
                      <ArrowRight className="h-3.5 w-3.5" />
                    </>
                  )}
                </p>
              </button>
            );
          })}
        </div>

        <div className="two-tone-card mt-8 rounded-3xl p-5 sm:p-6">
          <div className="grid gap-4 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <label
                htmlFor="universe-search"
                className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C9B9F2]"
              >
                Search Formulations
              </label>
              <div className="relative mt-1.5">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C2B6DC]/55" />
                <input
                  id="universe-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search brand (Allcort-6, Pandif-DSR, Cyponest), salt, or indication..."
                  className="w-full rounded-xl border border-[#A56CFF]/25 bg-[#090211]/85 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-[#C2B6DC]/45 focus:border-[#67C6ED] focus:outline-none focus:ring-2 focus:ring-[#67C6ED]/25"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              <div>
                <label
                  htmlFor="universe-form"
                  className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C9B9F2]"
                >
                  Dosage Form
                </label>
                <select
                  id="universe-form"
                  value={selectedForm}
                  onChange={(e) =>
                    setSelectedForm(e.target.value as DosageForm | "all")
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#A56CFF]/25 bg-[#090211]/85 px-3 py-2.5 text-sm text-white focus:border-[#67C6ED] focus:outline-none focus:ring-2 focus:ring-[#67C6ED]/25"
                >
                  <option value="all">All Dosage Forms</option>
                  {DOSAGE_FORMS.map((form) => (
                    <option key={form} value={form}>
                      {form}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="universe-rx"
                  className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C9B9F2]"
                >
                  Classification
                </label>
                <select
                  id="universe-rx"
                  value={selectedRx}
                  onChange={(e) =>
                    setSelectedRx(e.target.value as RxStatus | "all")
                  }
                  className="mt-1.5 w-full rounded-xl border border-[#A56CFF]/25 bg-[#090211]/85 px-3 py-2.5 text-sm text-white focus:border-[#67C6ED] focus:outline-none focus:ring-2 focus:ring-[#67C6ED]/25"
                >
                  <option value="all">All Classifications</option>
                  {RX_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#A56CFF]/20 pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedWorld("all")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                  selectedWorld === "all"
                    ? "bg-gradient-to-r from-[#A56CFF] to-[#67C6ED] text-white shadow-sm"
                    : "border border-[#A56CFF]/25 bg-[#090211]/65 text-[#C2B6DC] hover:text-white"
                }`}
              >
                All Categories ({MEDICINES.length})
              </button>
              {PRODUCT_WORLDS.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setSelectedWorld(w.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    selectedWorld === w.id
                      ? "bg-gradient-to-r from-[#A56CFF] to-[#67C6ED] text-white shadow-sm"
                      : "border border-[#A56CFF]/25 bg-[#090211]/65 text-[#C2B6DC] hover:text-white"
                  }`}
                >
                  {w.shortLabel}
                </button>
              ))}
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#A56CFF]/30 bg-[#090211]/75 px-3 py-1.5 text-xs font-semibold text-[#C2B6DC] hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between text-sm text-[#C2B6DC]">
          <p>
            Showing{" "}
            <span className="tabular-nums font-semibold text-[#9CE6F8]">
              {filteredMedicines.length}
            </span>{" "}
            of {MEDICINES.length} formulations
          </p>
        </div>

        {filteredMedicines.length === 0 ? (
          <div className="two-tone-card mt-8 rounded-3xl p-12 text-center">
            <Pill className="mx-auto h-9 w-9 text-[#A56CFF]" />
            <h3 className="mt-3 text-base font-semibold text-white">
              No products matched your current filter
            </h3>
            <button
              type="button"
              onClick={resetFilters}
              className="two-tone-pill-btn mt-4 inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider"
            >
              Show All {MEDICINES.length} Products
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredMedicines.map((med) => {
              const world = PRODUCT_WORLD_MAP[med.worldId];
              return (
                <article
                  key={med.slug}
                  onMouseEnter={(e) => handleCardEnter(e.currentTarget)}
                  onMouseLeave={(e) => handleCardLeave(e.currentTarget)}
                  className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#A56CFF]/25 bg-[#1C0835]/90 shadow-xl transition-colors hover:border-[#67C6ED]/65"
                >
                  <div>
                    <Link
                      href={`/products/${med.slug}`}
                      className="relative block bg-gradient-to-br from-[#A56CFF]/20 via-[#1C0835] to-[#67C6ED]/15 p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center rounded-full border border-[#A56CFF]/40 bg-[#090211]/60 px-2.5 py-0.5 text-[11px] font-semibold text-[#C9B9F2]">
                          {world.shortLabel}
                        </span>
                        <RxBadge status={med.rxStatus} />
                      </div>

                      <div className="mt-4 flex h-44 items-center justify-center rounded-2xl bg-white p-3 shadow-md">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={med.imageUrl}
                          alt={med.imageAlt}
                          loading="lazy"
                          className="max-h-36 w-auto rounded-lg object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    </Link>

                    <div className="p-6 pb-4">
                      <h3 className="text-xl font-semibold text-white">
                        <Link
                          href={`/products/${med.slug}`}
                          className="hover:text-[#9CE6F8]"
                        >
                          {med.brandName}
                        </Link>
                      </h3>
                      <p className="mt-1 line-clamp-2 text-xs font-medium text-[#C9B9F2]">
                        {med.composition}
                      </p>
                      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#C2B6DC]">
                        {med.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <div className="flex items-center justify-between border-t border-[#A56CFF]/20 pt-4 text-xs text-[#C2B6DC]">
                      <span className="font-medium text-white">
                        {med.dosageForm}
                      </span>
                      <span className="tabular-nums text-[#C9B9F2]">
                        {med.packSize}
                      </span>
                    </div>
                    <Link
                      href={`/products/${med.slug}`}
                      className="two-tone-pill-btn mt-3 inline-flex w-full items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em]"
                    >
                      View Product Details
                      <ArrowRight className="h-3.5 w-3.5 text-[#67C6ED]" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
