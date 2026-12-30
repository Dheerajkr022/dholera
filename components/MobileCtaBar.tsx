"use client";

import { Phone, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { trackEvent } from "@/lib/analytics";

export function MobileCtaBar() {
  const hasPhone = Boolean(SITE_CONFIG.verifiedPhone);

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-border bg-cream/95 px-3 py-2.5 backdrop-blur-sm md:hidden"
      role="region"
      aria-label="Quick enquiry actions"
    >
      <div className={`grid gap-2 ${hasPhone ? "grid-cols-2" : "grid-cols-1"}`}>
        {hasPhone && (
          <a
            href={`tel:${SITE_CONFIG.verifiedPhone}`}
            onClick={() => trackEvent("phone_click", { source: "mobile_bar" })}
            className="inline-flex h-11 items-center justify-center gap-2 border border-forest bg-white text-sm font-semibold text-forest transition-colors hover:bg-cream-dark"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call Advisor</span>
          </a>
        )}
        <a
          href="#lead-form"
          onClick={() =>
            trackEvent("hero_cta_click", { source: "mobile_sticky_bar" })
          }
          className="inline-flex h-11 items-center justify-center gap-2 bg-forest px-4 text-sm font-semibold text-cream transition-colors hover:bg-forest-deep"
        >
          <span>Get Plot Details</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
