"use client";

import { useEffect, useRef, useState } from "react";
import {
  Building2,
  Scale,
  PlugZap,
  Users,
  Briefcase,
  Globe2,
  Trees,
  Cpu,
  Leaf,
  FileCheck2,
  ShieldCheck,
  GitBranch,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";

interface PillarItem {
  title: string;
  description: string;
  Icon: LucideIcon;
}

const PILLARS: PillarItem[] = [
  {
    title: "Worldclass Infrastructure",
    description:
      "Master-planned roads, utilities and trunk infrastructure envisaged for Dholera.",
    Icon: Building2,
  },
  {
    title: "Ease of Governance",
    description:
      "Planned single-point administrative framework supporting development coordination.",
    Icon: Scale,
  },
  {
    title: "Plug & Play",
    description:
      "Utility-ready industrial zoning vision designed to simplify future setup.",
    Icon: PlugZap,
  },
  {
    title: "Social Infrastructure",
    description:
      "Schools, healthcare, civic spaces and community facilities outlined in the regional plan.",
    Icon: Users,
  },
  {
    title: "Ease of Business",
    description:
      "Industrial policy focus aimed at attracting long-term manufacturing and enterprise.",
    Icon: Briefcase,
  },
  {
    title: "External Connectivity",
    description:
      "Expressway, planned international airport and proposed rail links connecting Gujarat.",
    Icon: Globe2,
  },
  {
    title: "Live, Work and Play",
    description:
      "Mixed-use urban planning combining residential, industrial and green corridors.",
    Icon: Trees,
  },
  {
    title: "Technology",
    description:
      "Smart-city systems and ICT-enabled utility monitoring planned across activation zones.",
    Icon: Cpu,
  },
  {
    title: "Sustainability",
    description:
      "Resource-conscious drainage, water recycling and renewable energy goals in the masterplan.",
    Icon: Leaf,
  },
  {
    title: "Fast Track Approvals",
    description:
      "Streamlined regulatory processes intended for eligible Dholera developments (verify per parcel).",
    Icon: FileCheck2,
  },
  {
    title: "Security",
    description:
      "Planned city-level monitoring and urban safety infrastructure for future residents.",
    Icon: ShieldCheck,
  },
  {
    title: "Internal Connectivity",
    description:
      "Wide arterial grid and multimodal transport corridors envisaged inside Dholera.",
    Icon: GitBranch,
  },
];

export function WhatSetsUsApart() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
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
      id="what-sets-us-apart"
      ref={sectionRef}
      className="border-b border-stone-border bg-white py-12 sm:py-16 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="Dholera Vision"
          title="What Sets Us Apart..."
          description="Twelve planning pillars commonly associated with Dholera’s long-term urban and industrial blueprint. Verify current parcel-level delivery status directly."
          align="center"
        />

        <div className="mt-8 grid grid-cols-3 gap-x-3 gap-y-6 sm:mt-12 sm:grid-cols-4 sm:gap-x-5 sm:gap-y-8 lg:mt-14 lg:grid-cols-6 lg:gap-x-5 lg:gap-y-12">
          {PILLARS.map(({ title, description, Icon }, idx) => (
            <div
              key={title}
              style={{
                transitionDelay: inView ? `${idx * 50}ms` : "0ms",
              }}
              className={`group flex flex-col items-center text-center transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                inView
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0"
              }`}
            >
              <div
                style={{
                  animationDelay: `${idx * 220}ms`,
                }}
                className="icon-float flex h-14 w-14 items-center justify-center rounded-xl border border-stone-border bg-cream/60 text-forest shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-forest group-hover:bg-forest group-hover:text-cream group-hover:shadow-md sm:h-20 sm:w-20 sm:rounded-2xl lg:h-28 lg:w-28"
                title={description}
              >
                <Icon
                  className="h-6 w-6 stroke-[1.5] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 sm:h-8 sm:w-8 lg:h-10 lg:w-10"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-2.5 max-w-[110px] text-[11px] font-semibold leading-snug text-charcoal transition-colors duration-200 group-hover:text-forest sm:mt-3 sm:max-w-[130px] sm:text-xs lg:mt-4 lg:max-w-[140px] lg:text-[15px]">
                {title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
