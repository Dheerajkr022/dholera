import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { POLICY_LINKS, SITE_CONFIG } from "@/data/site";
import { Footer } from "./Footer";

interface LegalPageLayoutProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  currentPath: string;
  children: React.ReactNode;
}

export function LegalPageLayout({
  eyebrow,
  title,
  subtitle,
  currentPath,
  children,
}: LegalPageLayoutProps) {
  return (
    <div className="min-h-screen bg-cream text-charcoal">
      {/* Compact solid editorial header for legal pages */}
      <header className="sticky top-0 z-40 border-b border-stone-border bg-cream/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-10">
          <Link
            href="/"
            className="flex items-center text-left"
            aria-label={`${SITE_CONFIG.brandName} — return home`}
          >
            <Image
              src="/images/saksham-realtors-logo.png"
              alt={SITE_CONFIG.brandName}
              width={242}
              height={88}
              className="h-9 w-auto object-contain invert sm:h-11"
            />
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-forest transition-colors hover:text-charcoal"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        {/* Title band */}
        <div className="border-b border-stone-border pb-10">
          <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-forest">
            <span className="inline-block h-px w-6 bg-forest" aria-hidden="true" />
            <span>{eyebrow}</span>
          </p>
          <h1 className="mt-4 font-serif text-3xl font-normal leading-tight text-charcoal sm:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            {subtitle}
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.14em] text-sand-dark">
            Last updated: {SITE_CONFIG.lastUpdated} · Draft template — have legal
            counsel review before launch
          </p>
        </div>

        {/* Two-column editorial layout */}
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          {/* Sidebar policy switcher */}
          <aside className="lg:col-span-3" aria-label="Policy pages">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
              Legal &amp; Policies
            </p>
            <nav className="mt-4 flex flex-col divide-y divide-stone-border/70 border-y border-stone-border">
              {POLICY_LINKS.map((link) => {
                const isActive = link.href === currentPath;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`py-3 text-sm transition-colors ${
                      isActive
                        ? "font-semibold text-forest"
                        : "text-charcoal-soft hover:text-forest"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </aside>

          {/* Main policy prose */}
          <article className="space-y-9 text-sm leading-relaxed text-charcoal-soft sm:text-[15px] lg:col-span-8 lg:col-start-5">
            {children}
          </article>
        </div>
      </main>

      <Footer />
    </div>
  );
}
