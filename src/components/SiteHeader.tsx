"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { animate } from "animejs";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const LEFT_NAV_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/vision", label: "Vision" },
  { href: "/products", label: "Products" },
];

const RIGHT_NAV_LINKS = [
  { href: "/business", label: "Business" },
  { href: "/quality", label: "Quality" },
  { href: "/investors", label: "Investors" },
  { href: "/contact", label: "Contact" },
];

const ALL_NAV_LINKS = [...LEFT_NAV_LINKS, ...RIGHT_NAV_LINKS];

export function BrandLogo() {
  return (
    <span className="inline-flex items-center">
      <span className="inline-flex h-10 items-center justify-center overflow-hidden rounded-lg bg-white/95 px-2.5 py-1 shadow-sm transition hover:bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/cure.jpeg"
          alt="Cure All Pharmaceutical Logo"
          className="h-8 w-auto object-contain"
        />
      </span>
    </span>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!headerRef.current) return;
    const anim = animate(headerRef.current, {
      opacity: [0, 1],
      translateY: [-8, 0],
      duration: 650,
      ease: "outCubic",
    });

    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      anim.revert();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  function isActiveRoute(href: string) {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-[#0B0418]/55 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6 sm:px-10 lg:px-16">
        <div className="flex items-center gap-10 lg:gap-12">
          <Link
            href="/"
            className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A774FF]"
            onClick={() => setMobileOpen(false)}
          >
            <BrandLogo />
          </Link>

          <nav
            aria-label="Primary navigation left"
            className="hidden items-center gap-7 lg:flex"
          >
            {LEFT_NAV_LINKS.map((item) => {
              const active = isActiveRoute(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative py-2 text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                    active ? "text-white" : "text-white/80 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[1.5px] origin-left bg-gradient-to-r from-[#A774FF] to-[#72C4EC] transition-transform duration-300 ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>
        </div>

        <nav
          aria-label="Primary navigation right"
          className="hidden items-center gap-7 lg:flex"
        >
          {RIGHT_NAV_LINKS.map((item) => {
            const active = isActiveRoute(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative py-2 text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                  active ? "text-white" : "text-white/80 hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[1.5px] origin-left bg-gradient-to-r from-[#A774FF] to-[#72C4EC] transition-transform duration-300 ${
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white/85 hover:text-white lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="bg-[#0B0418]/85 px-6 py-6 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
            {ALL_NAV_LINKS.map((item) => {
              const active = isActiveRoute(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-4 py-3 text-xs font-medium uppercase tracking-[0.16em] transition ${
                    active
                      ? "bg-gradient-to-r from-[#A774FF]/25 to-[#72C4EC]/20 text-white"
                      : "text-white/80 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
