"use client";

import Image from "next/image";
import { MapPin, ArrowUpRight } from "lucide-react";
import { MICRO_MARKETS } from "@/data/site";
import { SectionHeading } from "./SectionHeading";
import { trackEvent } from "@/lib/analytics";

export function LocationFocus() {
  const focusAreas = MICRO_MARKETS.filter((m) => m.focus);
  const otherNames = MICRO_MARKETS.filter((m) => !m.focus);

  return (
    <section
      id="location"
      className="border-b border-stone-border bg-cream py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Micro-Market Focus"
            title="Explore the locations around your Dholera plans."
            description="Looking at a plot? Start with the exact village, project boundary and route to the site. Our team can share the verified location pin, layout and available plot details for the focus areas."
          />

          <a
            href="#lead-form"
            onClick={() =>
              trackEvent("location_cta_click", { source: "location_focus" })
            }
            className="inline-flex h-12 shrink-0 items-center gap-2 border border-forest bg-transparent px-6 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-cream"
          >
            <span>Request Location Pin</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Two Focus Localities: Adhelai & Pipli */}
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {focusAreas.map((area, index) => (
            <article
              key={area.name}
              className="flex flex-col border-t-2 border-forest bg-white"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-cream-dark">
                <Image
                  src={
                    index === 0
                      ? "/images/site-plots.jpg"
                      : "/images/why-dholera.jpg"
                  }
                  alt={`Illustrative site visual representing ${area.name} focus locality`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 bg-forest px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-cream">
                  <MapPin className="h-3 w-3" aria-hidden="true" />
                  Focus Locality
                </span>
                <span className="absolute bottom-3 left-3 bg-charcoal/80 px-2.5 py-1 text-[11px] text-white/85">
                  Illustrative — request actual {area.name} site photos
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <h3 className="font-serif text-3xl font-normal text-charcoal">
                    {area.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                    {area.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-stone-border pt-4">
                  <span className="text-xs text-muted">
                    Distance &amp; route verified on request
                  </span>
                  <a
                    href="#lead-form"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-forest underline underline-offset-4 hover:text-charcoal"
                  >
                    Enquire for {area.name}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Other supplied project / locality names — clearly separated */}
        <div className="mt-14 border-t border-stone-border pt-10">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
              Other Referenced Names (Confirm Classification &amp; Spelling)
            </p>
            <p className="mt-2 text-sm leading-relaxed text-charcoal-soft">
              The names below may refer to separate private projects, villages,
              or nearby localities. Do not assume ownership, approval, or
              affiliation with this advertiser without written confirmation.
            </p>
          </div>

          <div className="mt-6 grid gap-px border border-stone-border bg-stone-border sm:grid-cols-2 lg:grid-cols-5">
            {otherNames.map((item) => (
              <div key={item.name} className="bg-cream p-5">
                <p className="font-serif text-xl text-charcoal">{item.name}</p>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-sand-dark">
                  To verify
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-muted">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
