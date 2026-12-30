"use client";

import { ArrowUpRight, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { trackEvent } from "@/lib/analytics";

export function FinalCTA() {
  return (
    <section className="bg-charcoal py-20 text-cream lg:py-24">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-10">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sand">
          Next Step
        </p>
        <h2 className="mt-4 font-serif text-3xl font-normal leading-[1.12] text-white sm:text-5xl">
          Make an informed decision about your Dholera plot.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-cream/75">
          Get the exact location, current availability, layout and complete cost
          details before you take the next step.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#lead-form"
            onClick={() =>
              trackEvent("hero_cta_click", { source: "final_cta" })
            }
            className="inline-flex h-12 items-center gap-2 bg-cream px-7 text-sm font-semibold text-charcoal transition-colors hover:bg-sand-light"
          >
            <span>Get Plot Details</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          {SITE_CONFIG.verifiedPhone && (
            <a
              href={`tel:${SITE_CONFIG.verifiedPhone}`}
              onClick={() =>
                trackEvent("phone_click", { source: "final_cta" })
              }
              className="inline-flex h-12 items-center gap-2 border border-white/30 px-6 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call the Sales Team</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
