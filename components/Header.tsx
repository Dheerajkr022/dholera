"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";
import { trackEvent } from "@/lib/analytics";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  const handleCtaClick = () => {
    setMobileOpen(false);
    trackEvent("hero_cta_click", { source: "header" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? "border-b border-stone-border bg-cream/95 text-charcoal backdrop-blur-sm"
          : "border-b border-white/15 bg-transparent text-white"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-20 lg:px-10">
        {/* Brand logo */}
        <a
          href="#top"
          className="flex shrink-0 items-center text-left focus-visible:outline-current"
          aria-label={`${SITE_CONFIG.brandName} — back to top`}
        >
          <Image
            src="/images/saksham-realtors-logo.png"
            alt={SITE_CONFIG.brandName}
            width={242}
            height={88}
            priority
            className={`h-9 w-auto object-contain transition-[filter] duration-300 sm:h-11 ${
              scrolled || mobileOpen ? "invert" : ""
            }`}
          />
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors ${
                scrolled
                  ? "text-charcoal-soft hover:text-forest"
                  : "text-white/90 hover:text-sand-light"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Tablet/Desktop CTA + Mobile menu button */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <a
            href="#lead-form"
            onClick={handleCtaClick}
            className={`hidden items-center gap-1.5 whitespace-nowrap px-4 py-2 text-xs font-semibold tracking-wide transition-colors sm:inline-flex sm:px-5 sm:py-2.5 sm:text-sm ${
              scrolled || mobileOpen
                ? "bg-forest text-cream hover:bg-forest-deep"
                : "bg-cream text-charcoal hover:bg-sand-light"
            }`}
          >
            <span>Get Plot Details</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center border transition-colors lg:hidden ${
              scrolled || mobileOpen
                ? "border-stone-border bg-white/70 text-charcoal hover:bg-cream-dark"
                : "border-white/35 bg-charcoal/25 text-white hover:bg-white/15"
            }`}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-stone-border bg-cream px-4 pb-6 pt-3 shadow-xl lg:hidden"
        >
          <div className="flex flex-col divide-y divide-stone-border/70">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-3.5 text-base font-medium text-charcoal transition-colors hover:text-forest"
              >
                <span>{link.label}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-muted"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>

          <a
            href="#lead-form"
            onClick={handleCtaClick}
            className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 bg-forest px-5 text-sm font-semibold text-cream transition-colors hover:bg-forest-deep"
          >
            <span>Get Plot Details</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}
