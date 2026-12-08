"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { animate } from "animejs";
import { ChevronRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/vision", label: "Vision" },
  { href: "/business", label: "Business" },
  { href: "/products", label: "Products" },
  { href: "/quality", label: "Quality" },
  { href: "/investors", label: "Investors" },
];

export function BrandLogo() {
  return (
    <span className="inline-flex items-center gap-3">
      <span className="inline-flex h-11 items-center justify-center overflow-hidden rounded-xl bg-white px-2.5 py-1 shadow-md ring-1 ring-[#A56CFF]/30">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/cure.jpeg"
          alt="Cure All Pharmaceutical Logo"
          className="h-9 w-auto object-contain"
        />
      </span>
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!headerRef.current) return;
    const anim = animate(headerRef.current, {
      opacity: [0, 1],
      translateY: [-14, 0],
      duration: 700,
      ease: "outCubic",
    });
    return () => {
      anim.revert();
    };
  }, []);

  function isActiveRoute(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-[#A56CFF]/20 bg-[#090211]/88 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A56CFF]"
          onClick={() => setMobileOpen(false)}
        >
          <BrandLogo />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-2 lg:flex"
        >
          {NAV_LINKS.map((item) => {
            const active = isActiveRoute(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative px-3.5 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                  active ? "text-white" : "text-[#C2B6DC] hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute bottom-0.5 left-3.5 right-3.5 h-[1.5px] origin-left bg-gradient-to-r from-[#A56CFF] to-[#67C6ED] transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact"
            className="two-tone-pill-btn inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em]"
          >
            Connect
            <ChevronRight className="h-3.5 w-3.5 text-[#67C6ED]" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#A56CFF]/30 bg-[#1C0835]/85 text-[#C2B6DC] hover:text-white lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#A56CFF]/20 bg-[#090211]/95 px-4 py-5 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => {
              const active = isActiveRoute(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3.5 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                    active
                      ? "bg-gradient-to-r from-[#A56CFF]/25 to-[#67C6ED]/20 text-white"
                      : "text-[#C2B6DC] hover:bg-[#1C0835] hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="two-tone-pill-btn mt-3 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em]"
            >
              Connect With CUREALL
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
