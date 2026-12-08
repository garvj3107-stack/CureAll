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
      className="bg-two-tone-canvas relative border-b border-white/[0.06] pt-36 pb-28 text-white sm:pt-44 sm:pb-36 lg:pt-48 lg:pb-44"
    >
      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="js-pu-header max-w-3xl space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#72C4EC]">
              05 — The Product Catalogue
            </p>
            <h2 className="text-3xl font-medium tracking-tight text-white sm:text-5xl">
              Explore{" "}
              <span className="text-[#A774FF]">Therapeutic Categories</span>
            </h2>
            <p className="text-base leading-relaxed text-[#C8BDDF]/85 sm:text-lg">
              Six specialized therapeutic categories featuring official CureAll
              product packs and clinical documentation.
            </p>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={() => scrollJourney("left")}
              aria-label="Scroll categories left"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#C8BDDF] transition hover:border-[#A774FF] hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollJourney("right")}
              aria-label="Scroll categories right"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#C8BDDF] transition hover:border-[#A774FF] hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={journeyRef}
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {PRODUCT_WORLDS.map((world) => {
            const active = selectedWorld === world.id;
            return (
              <button
                key={world.id}
                type="button"
                onClick={() => setSelectedWorld(active ? "all" : world.id)}
                className={`min-w-[280px] max-w-[300px] shrink-0 snap-start rounded-3xl border p-7 text-left transition hover:-translate-y-1 sm:min-w-[295px] ${
                  active
                    ? "border-[#72C4EC]/75 bg-white/[0.08] shadow-lg ring-1 ring-[#72C4EC]/30"
                    : "border-white/[0.09] bg-white/[0.025] hover:border-white/25"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-[#A774FF] to-[#72C4EC]" />
                  <span className="tabular-nums text-xs font-medium text-[#C8BDDF]/75">
                    {world.productCount} products
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-medium text-white">
                  {world.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#C8BDDF]/80">
                  {world.subtitle}
                </p>
                <p className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#72C4EC]">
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

        <div className="two-tone-card mt-12 rounded-3xl p-7 sm:p-9">
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <label
                htmlFor="universe-search"
                className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D6CAF2]"
              >
                Search Formulations
              </label>
              <div className="relative mt-2.5">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#C8BDDF]/50" />
                <input
                  id="universe-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search brand (Allcort-6, Pandif-DSR, Cyponest), salt, or indication..."
                  className="w-full rounded-xl border border-white/15 bg-[#0B0418]/80 py-3 pl-11 pr-4 text-sm text-white placeholder:text-[#C8BDDF]/45 focus:border-[#72C4EC] focus:outline-none focus:ring-2 focus:ring-[#72C4EC]/20"
                />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-6">
              <div>
                <label
                  htmlFor="universe-form"
                  className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D6CAF2]"
                >
                  Dosage Form
                </label>
                <select
                  id="universe-form"
                  value={selectedForm}
                  onChange={(e) =>
                    setSelectedForm(e.target.value as DosageForm | "all")
                  }
                  className="mt-2.5 w-full rounded-xl border border-white/15 bg-[#0B0418]/80 px-3.5 py-3 text-sm text-white focus:border-[#72C4EC] focus:outline-none focus:ring-2 focus:ring-[#72C4EC]/20"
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
                  className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D6CAF2]"
                >
                  Classification
                </label>
                <select
                  id="universe-rx"
                  value={selectedRx}
                  onChange={(e) =>
                    setSelectedRx(e.target.value as RxStatus | "all")
                  }
                  className="mt-2.5 w-full rounded-xl border border-white/15 bg-[#0B0418]/80 px-3.5 py-3 text-sm text-white focus:border-[#72C4EC] focus:outline-none focus:ring-2 focus:ring-[#72C4EC]/20"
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

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedWorld("all")}
                className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                  selectedWorld === "all"
                    ? "bg-gradient-to-r from-[#A774FF] to-[#72C4EC] text-white shadow-sm"
                    : "border border-white/15 bg-white/[0.03] text-[#C8BDDF] hover:text-white"
                }`}
              >
                All Categories ({MEDICINES.length})
              </button>
              {PRODUCT_WORLDS.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setSelectedWorld(w.id)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                    selectedWorld === w.id
                      ? "bg-gradient-to-r from-[#A774FF] to-[#72C4EC] text-white shadow-sm"
                      : "border border-white/15 bg-white/[0.03] text-[#C8BDDF] hover:text-white"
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
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-[#C8BDDF] hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            )}
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between text-sm text-[#C8BDDF]/85">
          <p>
            Showing{" "}
            <span className="tabular-nums font-semibold text-[#72C4EC]">
              {filteredMedicines.length}
            </span>{" "}
            of {MEDICINES.length} formulations
          </p>
        </div>

        {filteredMedicines.length === 0 ? (
          <div className="two-tone-card mt-10 rounded-3xl p-16 text-center">
            <Pill className="mx-auto h-10 w-10 text-[#A774FF]" />
            <h3 className="mt-4 text-lg font-medium text-white">
              No products matched your current filter
            </h3>
            <button
              type="button"
              onClick={resetFilters}
              className="two-tone-pill-btn mt-6 inline-flex items-center gap-1.5 px-6 py-3 text-xs font-semibold uppercase tracking-wider"
            >
              Show All {MEDICINES.length} Products
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {filteredMedicines.map((med) => {
              const world = PRODUCT_WORLD_MAP[med.worldId];
              return (
                <article
                  key={med.slug}
                  onMouseEnter={(e) => handleCardEnter(e.currentTarget)}
                  onMouseLeave={(e) => handleCardLeave(e.currentTarget)}
                  className="two-tone-card group flex flex-col justify-between overflow-hidden rounded-3xl shadow-xl transition-colors hover:border-[#A774FF]/55"
                >
                  <div>
                    <Link href={`/products/${med.slug}`} className="block p-6">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-[#D6CAF2]">
                          {world.shortLabel}
                        </span>
                        <RxBadge status={med.rxStatus} />
                      </div>

                      <div className="mt-5 flex h-48 items-center justify-center rounded-2xl bg-white p-4 shadow-sm">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={med.imageUrl}
                          alt={med.imageAlt}
                          loading="lazy"
                          className="max-h-40 w-auto rounded-lg object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                    </Link>

                    <div className="px-7 pb-5">
                      <h3 className="text-xl font-medium text-white">
                        <Link
                          href={`/products/${med.slug}`}
                          className="hover:text-[#72C4EC]"
                        >
                          {med.brandName}
                        </Link>
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs font-medium text-[#A774FF]">
                        {med.composition}
                      </p>
                      <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-[#C8BDDF]/80">
                        {med.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-7 pb-7 pt-2">
                    <div className="flex items-center justify-between border-t border-white/[0.08] pt-5 text-xs text-[#C8BDDF]/80">
                      <span className="font-medium text-white">
                        {med.dosageForm}
                      </span>
                      <span className="tabular-nums text-[#C8BDDF]">
                        {med.packSize}
                      </span>
                    </div>
                    <Link
                      href={`/products/${med.slug}`}
                      className="two-tone-pill-btn mt-4 inline-flex w-full items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em]"
                    >
                      View Product Details
                      <ArrowRight className="h-3.5 w-3.5 text-[#72C4EC]" />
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
