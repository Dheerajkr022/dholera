"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Cpu,
  Database,
  Plane,
  Route,
  TrainFront,
  Building2,
  Factory,
  Waves,
  type LucideIcon,
} from "lucide-react";
import type { ProjectStatus } from "@/data/site";
import { StatusBadge } from "./StatusBadge";

interface InfrastructureProject {
  id: string;
  label: string;
  title: string;
  status: ProjectStatus;
  summary: string;
  highlights: string[];
  verifyNote: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  Icon: LucideIcon;
}

const INFRASTRUCTURE_PROJECTS: InfrastructureProject[] = [
  {
    id: "tata-semiconductor",
    label: "Tata Fab",
    title: "Tata Semiconductor Plant",
    status: "Approved / in development",
    summary:
      "Semiconductor fabrication is a landmark industrial development associated with Dholera’s growth story, anchoring broader electronics and allied manufacturing interest in the region.",
    highlights: [
      "Large-scale semiconductor manufacturing ecosystem planned within Dholera’s industrial zone",
      "Expected to strengthen regional supply-chain, logistics and technical workforce demand over time",
      "Referenced purely for regional context — no corporate sponsorship or endorsement implied",
    ],
    verifyNote:
      "Review the latest official project announcements and construction updates to confirm current phase and timelines.",
    image: "/images/infra-semiconductor.jpg",
    imageAlt:
      "Illustrative industrial semiconductor manufacturing campus exterior",
    imageCaption: "Illustrative semiconductor facility visual — not the specific plant site.",
    Icon: Cpu,
  },
  {
    id: "adani-data-centre",
    label: "Adani Data",
    title: "Adani Data Centre",
    status: "Announced — status to be verified",
    summary:
      "Data-centre capacity and digital infrastructure have been discussed as part of the wider investment outlook around Dholera. Confirm exact developer involvement, land parcel and project status from primary sources.",
    highlights: [
      "Digital and cloud-infrastructure interest linked to Dholera’s long-term utility planning",
      "Planned high-capacity power and fibre connectivity underpin data-centre feasibility",
      "Referenced as context only — no partnership or endorsement with any corporate group is implied",
    ],
    verifyNote:
      "Verify the exact project name, location, capacity and execution status from official announcements before relying on it.",
    image: "/images/gallery/dholera-68.jpg",
    imageAlt:
      "Digital command and operations infrastructure inside Dholera",
    imageCaption: "Dholera operations & digital context.",
    Icon: Database,
  },
  {
    id: "dholera-airport",
    label: "Airport",
    title: "Dholera International Airport",
    status: "Under construction",
    summary:
      "A greenfield international airport under development near Navagam, planned to support future passenger and air-cargo connectivity for Dholera and central Gujarat.",
    highlights: [
      "Planned greenfield aviation facility designed with phased expansion capacity",
      "Intended to complement industrial logistics and regional business connectivity",
      "Check official AAI / DGCA releases before treating the airport as operational",
    ],
    verifyNote:
      "Confirm the latest commissioning date and operational status directly from official aviation authorities.",
    image: "/images/infra-airport.jpg",
    imageAlt:
      "Illustrative greenfield international airport terminal and runway in arid plains",
    imageCaption: "Illustrative aviation visual — verify official construction status.",
    Icon: Plane,
  },
  {
    id: "ahmedabad-expressway",
    label: "Expressway",
    title: "Ahmedabad–Dholera Expressway",
    status: "Under construction",
    summary:
      "A multi-lane, access-controlled highway corridor designed to strengthen road connectivity between Ahmedabad and Dholera for commuters and freight traffic.",
    highlights: [
      "Dedicated regional corridor linking Ahmedabad directly toward Dholera",
      "Intended to improve access for industry, logistics and site visitors",
      "Verify section-wise completion rather than relying on unconfirmed travel-time claims",
    ],
    verifyNote:
      "Check the latest National Highways Authority (NHAI) status for current open stretches and remaining works.",
    image: "/images/gallery/dholera-69.jpg",
    imageAlt:
      "Wide planned arterial road corridor and junction in Dholera",
    imageCaption: "Dholera road corridor context.",
    Icon: Route,
  },
  {
    id: "semi-high-speed-rail",
    label: "Rail Link",
    title: "Semi High-Speed Rail Corridor",
    status: "Approved / in development",
    summary:
      "The Ahmedabad (Sarkhej)–Dholera Semi High-Speed Double Line project forms part of the wider rail connectivity plan linking Dholera to Gujarat’s rail network.",
    highlights: [
      "Official railway project documentation issued for the Sarkhej–Dholera corridor",
      "Planned to complement road and freight access across the region",
      "Verify exact station alignment and execution schedule from Ministry of Railways releases",
    ],
    verifyNote:
      "Do not present proposed rail links as operational services until officially commissioned.",
    image: "/images/hero-dholera.jpg",
    imageAlt:
      "Illustrative aerial view of wide transport corridor crossing Gujarat plains",
    imageCaption: "Illustrative regional corridor visual — not a dated progress photo.",
    Icon: TrainFront,
  },
  {
    id: "abcd-building",
    label: "ABCD Bldg",
    title: "ABCD Building",
    status: "Operational",
    summary:
      "The Administrative and Business Centre for Dholera (ABCD) serves as a key administrative hub and houses the City Integrated Operations Centre (CIOC) associated with Dholera’s development.",
    highlights: [
      "Primary civic and administrative building within Dholera’s Activation Area",
      "Houses coordination and smart-city monitoring systems (CIOC)",
      "Confirm currently active public offices or investor desks before visiting",
    ],
    verifyNote:
      "Verify office timings and available services directly through the official Dholera portal.",
    image: "/images/gallery/dholera-103.jpg",
    imageAlt:
      "Aerial photograph of the Administrative and Business Centre for Dholera (ABCD) building",
    imageCaption: "ABCD Building, Dholera.",
    Icon: Building2,
  },
  {
    id: "airbus-facility",
    label: "Airbus",
    title: "Airbus Manufacturing Facility",
    status: "Announced — status to be verified",
    summary:
      "Aerospace manufacturing in Gujarat is frequently discussed alongside Dholera’s industrial outlook. Buyers should verify whether any specific Airbus facility is located inside Dholera or elsewhere in Gujarat.",
    highlights: [
      "Public commentary often groups broader Gujarat aerospace projects with Dholera",
      "Confirm exact company, facility name, city and parcel location from a primary source",
      "No Airbus partnership, sponsorship or Dholera-sited plant is claimed here",
    ],
    verifyNote:
      "Always distinguish Gujarat-wide aerospace announcements from facilities physically located in Dholera.",
    image: "/images/gallery/dholera-105.jpg",
    imageAlt:
      "Industrial substation and planned roads in Dholera Activation Area",
    imageCaption: "Dholera industrial area context.",
    Icon: Factory,
  },
  {
    id: "kalpasar-dam",
    label: "Kalpasar",
    title: "Kalpasar Dam / Sea Link",
    status: "Proposed / planned",
    summary:
      "The Kalpasar Project is a long-term coastal infrastructure concept across the Gulf of Khambhat, periodically discussed for potential regional connectivity and water-resource relevance.",
    highlights: [
      "Conceptual long-term coastal dam and road-link proposal in Gujarat",
      "Subject to statutory, environmental and technical clearances before execution",
      "Evaluate plot purchases on verified current access rather than long-horizon proposals",
    ],
    verifyNote:
      "Treat Kalpasar strictly as a proposed long-term concept until official construction notifications are issued.",
    image: "/images/gallery/dholera-73.jpg",
    imageAlt:
      "Aerial view of solar energy arrays and open coastal plains in Dholera region",
    imageCaption: "Dholera regional landscape.",
    Icon: Waves,
  },
];

export function ActivationInfrastructure() {
  const [activeId, setActiveId] = useState<string>(
    INFRASTRUCTURE_PROJECTS[0].id
  );
  const current =
    INFRASTRUCTURE_PROJECTS.find((item) => item.id === activeId) ??
    INFRASTRUCTURE_PROJECTS[0];
  const ActiveIcon = current.Icon;

  return (
    <div className="bg-cream-dark/65 pb-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="border-t-2 border-forest bg-white shadow-sm">
          {/* Header strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-border px-5 py-4 sm:px-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">
                Key Projects &amp; Proposals
              </p>
              <h3 className="mt-0.5 font-serif text-xl text-charcoal sm:text-2xl">
                Major Infrastructure Shaping Dholera
              </h3>
            </div>
          </div>

          {/* 8-project interactive tabs */}
          <div
            role="tablist"
            aria-label="Key Dholera infrastructure projects"
            className="grid grid-cols-2 border-b border-stone-border sm:grid-cols-4 lg:grid-cols-8"
          >
            {INFRASTRUCTURE_PROJECTS.map(({ id, label, Icon }) => {
              const isActive = id === activeId;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(id)}
                  className={`flex flex-col items-center justify-center gap-1.5 border-b-2 px-2 py-3.5 text-center transition-colors ${
                    isActive
                      ? "border-forest bg-cream/80 text-forest"
                      : "border-transparent text-muted hover:bg-cream/40 hover:text-charcoal"
                  }`}
                >
                  <Icon className="h-4 w-4 stroke-[1.7]" aria-hidden="true" />
                  <span className="text-[11px] font-semibold leading-tight tracking-wide">
                    {label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active project panel */}
          <div className="grid lg:grid-cols-12" role="tabpanel">
            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center border border-stone-border bg-cream text-forest">
                    <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <StatusBadge status={current.status} />
                </div>

                <h4 className="mt-5 font-serif text-2xl font-normal leading-snug text-charcoal sm:text-3xl">
                  {current.title}
                </h4>

                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                  {current.summary}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-stone-border/80 pt-5 text-sm text-charcoal-soft">
                  {current.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-forest"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-stone-border/60 pt-4">
                <p className="border-l-2 border-sand pl-3.5 text-xs leading-relaxed text-muted">
                  {current.verifyNote}
                </p>
              </div>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-dark lg:col-span-6 lg:aspect-auto lg:min-h-[400px]">
              <Image
                src={current.image}
                alt={current.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <span className="absolute bottom-3 left-3 bg-charcoal/80 px-2.5 py-1 text-[11px] text-white/85">
                {current.imageCaption}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
