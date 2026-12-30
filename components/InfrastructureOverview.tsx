"use client";

import { useEffect, useRef } from "react";
import { SectionHeading } from "./SectionHeading";
import { StatusBadge } from "./StatusBadge";
import type { ProjectStatus } from "@/data/site";
import { trackEvent } from "@/lib/analytics";

const STATUS_LEGEND: Array<{ status: ProjectStatus; note: string }> = [
  { status: "Operational", note: "Confirm current active services" },
  { status: "Under construction", note: "Check latest official progress" },
  { status: "Approved / in development", note: "Documented approval; verify timeline" },
  { status: "Proposed / planned", note: "Early-stage / long-term concept" },
  { status: "Announced — status to be verified", note: "Verify from primary source" },
];

export function InfrastructureOverview() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          trackEvent("infrastructure_section_view", {}, { once: true });
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="infrastructure"
      ref={sectionRef}
      className="bg-cream-dark/65 pt-20 pb-12 lg:pt-28 lg:pb-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Connectivity · Industry · City Infrastructure"
              title="Infrastructure shaping the Dholera story."
              description="Dholera’s development is often discussed through a group of major infrastructure and industrial projects. Project status and timelines should always be checked against the latest official updates before making a decision."
            />
          </div>

          <div className="lg:col-span-5">
            <div className="border-t border-stone-border pt-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                Status Key — Do not treat all projects as operational
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {STATUS_LEGEND.map((item) => (
                  <StatusBadge key={item.status} status={item.status} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
