"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Calculator, Landmark, RotateCcw } from "lucide-react";
import { SITE_CONFIG, formatINR } from "@/data/site";
import { SectionHeading } from "./SectionHeading";
import { trackEvent } from "@/lib/analytics";

const PRESET_SIZES = [180, 250, 300, 500, 1000] as const;

function formatLakhsOrCrores(amount: number): string {
  if (amount >= 10000000) {
    return `≈ ₹${(amount / 10000000).toFixed(2)} Cr`;
  }
  return `≈ ₹${(amount / 100000).toFixed(2)} Lakh`;
}

export function PlotOffer() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const defaultSize = SITE_CONFIG.offer.startingSizeSqYd;
  const defaultRate = SITE_CONFIG.offer.ratePerSqYdINR;
  const basicPrice = defaultSize * defaultRate;

  const [plotSize, setPlotSize] = useState<number>(defaultSize);
  const [ratePerSqYd, setRatePerSqYd] = useState<number>(defaultRate);

  const safeSize = Number.isFinite(plotSize) && plotSize > 0 ? plotSize : 0;
  const safeRate =
    Number.isFinite(ratePerSqYd) && ratePerSqYd > 0 ? ratePerSqYd : 0;

  const estimatedBaseCost = safeSize * safeRate;
  const areaSqFt = safeSize * 9;
  const areaSqM = safeSize * 0.836127;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          trackEvent("plot_offer_view", {}, { once: true });
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isDefault = plotSize === defaultSize && ratePerSqYd === defaultRate;

  return (
    <section
      id="plot-offer"
      ref={sectionRef}
      className="bg-forest py-20 text-cream lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Left: Offer & Transparent Calculation */}
          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Plot Details"
              title="Explore plot options in Dholera."
              description="Start with the plot size and location that suit your plans. Request the current availability, approved layout, complete cost sheet and legal documentation before making a decision."
              tone="dark"
            />

            <div className="mt-10 border-y border-white/20 py-7">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sand">
                    Starting Plot Size
                  </p>
                  <p className="mt-2 font-serif text-4xl text-white">
                    {defaultSize}{" "}
                    <span className="font-sans text-base font-normal text-cream/75">
                      sq. yd.
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-cream/65">
                    As supplied — confirm availability
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-sand">
                    Indicative Rate
                  </p>
                  <p className="mt-2 font-serif text-4xl text-white">
                    {formatINR(defaultRate)}
                    <span className="font-sans text-base font-normal text-cream/75">
                      {" "}
                      / sq. yd.
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-cream/65">
                    Confirm base vs. all-inclusive rate
                  </p>
                </div>
              </div>

              {/* Transparent arithmetic block */}
              <div className="mt-7 border-l-2 border-sand bg-forest-deep/80 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-sand-light">
                  Illustrative Basic Land Calculation
                </p>
                <p className="mt-2 font-serif text-2xl text-white sm:text-3xl">
                  {defaultSize} sq. yd. × {formatINR(defaultRate)} ={" "}
                  <span className="text-sand-light">{formatINR(basicPrice)}</span>
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-cream/75">
                  This is only a basic land-rate calculation. It does not
                  include taxes, registration, stamp duty, development charges,
                  maintenance, brokerage or other applicable costs unless
                  expressly confirmed in writing.
                </p>
              </div>
              {/* Loan assistance callout */}
              <div className="mt-5 flex items-start gap-3.5 border border-sand/40 bg-white/10 p-4">
                <Landmark
                  className="mt-0.5 h-5 w-5 shrink-0 text-sand-light"
                  aria-hidden="true"
                />
                <div className="text-xs leading-relaxed text-cream/90">
                  <p className="font-semibold text-white">
                    Interested, but managing funds? Loan assistance available.
                  </p>
                  <p className="mt-1 text-cream/75">
                    We also help connect eligible buyers with loan options for
                    selected plots. Final approval, interest rate and tenure are
                    subject to lender terms and parcel documentation.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#lead-form"
                onClick={() =>
                  trackEvent("hero_cta_click", { source: "plot_offer" })
                }
                className="inline-flex h-12 items-center gap-2 bg-cream px-6 text-sm font-semibold text-charcoal transition-colors hover:bg-sand-light"
              >
                <span>Request Availability &amp; Loan Info</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right: Interactive Plot Cost Calculator */}
          <div className="lg:col-span-6">
            <div className="border-t-2 border-sand bg-white p-6 text-charcoal shadow-xl sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-stone-border pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-forest">
                    Indicative Estimator
                  </p>
                  <h3 className="mt-1 font-serif text-2xl text-charcoal">
                    Plot Cost Calculator
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  {!isDefault && (
                    <button
                      type="button"
                      onClick={() => {
                        setPlotSize(defaultSize);
                        setRatePerSqYd(defaultRate);
                      }}
                      className="inline-flex h-8 items-center gap-1 border border-stone-border px-2.5 text-[11px] font-medium text-muted transition-colors hover:bg-cream hover:text-charcoal"
                      aria-label="Reset calculator to default values"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  )}
                  <Calculator
                    className="h-6 w-6 shrink-0 text-forest"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="mt-6 space-y-6">
                {/* Plot Size Controls */}
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor="calc-plot-size"
                      className="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal"
                    >
                      Plot Size (sq. yd.)
                    </label>
                    <input
                      id="calc-plot-size"
                      type="number"
                      min={10}
                      max={10000}
                      step={10}
                      value={plotSize}
                      onChange={(e) => setPlotSize(Number(e.target.value))}
                      className="h-10 w-28 border border-stone-border bg-cream/40 px-3 text-right text-sm font-semibold text-charcoal focus:border-forest focus:bg-white"
                    />
                  </div>

                  <input
                    type="range"
                    min={180}
                    max={1500}
                    step={10}
                    value={Math.min(Math.max(safeSize, 180), 1500)}
                    onChange={(e) => setPlotSize(Number(e.target.value))}
                    aria-label="Adjust plot size in square yards"
                    className="mt-3 h-1.5 w-full cursor-pointer appearance-none bg-cream-dark accent-forest"
                  />

                  <div className="mt-3 flex flex-wrap gap-2">
                    {PRESET_SIZES.map((size) => {
                      const active = plotSize === size;
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setPlotSize(size)}
                          className={`border px-3 py-1 text-xs font-medium transition-colors ${
                            active
                              ? "border-forest bg-forest text-cream"
                              : "border-stone-border bg-cream/50 text-charcoal-soft hover:border-forest/50"
                          }`}
                        >
                          {size} sq. yd.
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Rate Per Sq. Yd. */}
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <label
                      htmlFor="calc-rate"
                      className="text-xs font-semibold uppercase tracking-[0.12em] text-charcoal"
                    >
                      Rate per sq. yd. (₹)
                    </label>
                    <input
                      id="calc-rate"
                      type="number"
                      min={1000}
                      max={100000}
                      step={500}
                      value={ratePerSqYd}
                      onChange={(e) => setRatePerSqYd(Number(e.target.value))}
                      className="h-10 w-32 border border-stone-border bg-cream/40 px-3 text-right text-sm font-semibold text-charcoal focus:border-forest focus:bg-white"
                    />
                  </div>
                  <p className="mt-1.5 text-[11px] text-muted">
                    Default uses the supplied indicative rate of{" "}
                    {formatINR(defaultRate)} / sq. yd.
                  </p>
                </div>

                {/* Area Conversion Strip */}
                <div className="grid grid-cols-2 divide-x divide-stone-border border border-stone-border bg-cream/60 text-center">
                  <div className="px-3 py-3">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Area in Sq. Ft.
                    </p>
                    <p className="mt-1 font-serif text-lg text-charcoal">
                      {areaSqFt.toLocaleString("en-IN")} sq. ft.
                    </p>
                  </div>
                  <div className="px-3 py-3">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                      Area in Sq. M.
                    </p>
                    <p className="mt-1 font-serif text-lg text-charcoal">
                      {areaSqM.toLocaleString("en-IN", {
                        maximumFractionDigits: 1,
                      })}{" "}
                      sq. m.
                    </p>
                  </div>
                </div>

                {/* Result Band */}
                <div className="bg-cream-dark/80 p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-forest">
                      Estimated Basic Land Cost
                    </p>
                    <span className="text-xs font-medium text-muted">
                      {formatLakhsOrCrores(estimatedBaseCost)}
                    </span>
                  </div>
                  <p className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
                    {formatINR(estimatedBaseCost)}
                  </p>
                  <p className="mt-2 text-xs text-muted">
                    {safeSize.toLocaleString("en-IN")} sq. yd. ×{" "}
                    {formatINR(safeRate)} / sq. yd.
                  </p>
                </div>

                <a
                  href="#lead-form"
                  onClick={() =>
                    trackEvent("hero_cta_click", {
                      source: "plot_calculator",
                    })
                  }
                  className="inline-flex h-12 w-full items-center justify-center gap-2 bg-forest px-5 text-sm font-semibold text-cream transition-colors hover:bg-forest-deep"
                >
                  <span>Request Written Cost Sheet</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <p className="text-[11px] leading-relaxed text-muted">
                  Indicative estimate only. Excludes GST (if applicable), stamp
                  duty, registration, development charges, maintenance, or other
                  statutory fees. Always verify final pricing in writing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
