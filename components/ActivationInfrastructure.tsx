"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Route,
  Droplets,
  Zap,
  Radio,
  Factory,
  Plane,
  ExternalLink,
  type LucideIcon,
} from "lucide-react";
import type { ProjectStatus } from "@/data/site";
import { StatusBadge } from "./StatusBadge";

interface TrunkSystem {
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

const TRUNK_SYSTEMS: TrunkSystem[] = [
  {
    id: "roads",
    label: "Roads & Utilities",
    title: "Internal Road Grid & Underground Utility Ducts",
    status: "Operational",
    summary:
      "Dholera’s Activation Area follows an infrastructure-first layout with wide multi-modal roads paired with dedicated subterranean utility corridors so services can be maintained without repeated road excavation.",
    highlights: [
      "Multi-width arterial and internal road hierarchy with footpaths and cycle-track planning",
      "Parallel underground utility ducts housing power, telecom, gas and water lines",
      "Designed to support future heavy industrial freight and urban traffic movement",
    ],
    verifyNote:
      "Confirm current completed road stretches and parcel frontage access during a site visit.",
    image: "/images/gallery/dholera-69.jpg",
    imageAlt:
      "Wide planned internal road junction with transmission towers in Dholera",
    imageCaption: "Dholera Activation Area road junction — source: dholera.gujarat.gov.in",
    Icon: Route,
  },
  {
    id: "water",
    label: "Water & STP",
    title: "Potable Water, Sewage Treatment & Stormwater Drainage",
    status: "Approved / in development",
    summary:
      "Separate trunk networks are planned for potable water supply, domestic wastewater treatment and stormwater flood-control drainage across the initial Activation Area.",
    highlights: [
      "Water Treatment Plant (WTP) with Master & Elevated Balancing Reservoirs",
      "Sewage Treatment Plant (STP) designed to recycle treated water for non-potable reuse",
      "Lined stormwater drainage and river-training / bunding measures for runoff management",
    ],
    verifyNote:
      "Check latest official DICDL / DSIRDA updates for commissioned capacity and connection availability.",
    image: "/images/gallery/dholera-74.jpg",
    imageAlt: "Aerial view of water treatment facility alongside canal road in Dholera",
    imageCaption: "Dholera water treatment facility — source: dholera.gujarat.gov.in",
    Icon: Droplets,
  },
  {
    id: "power",
    label: "Power & Energy",
    title: "Substation Network & Smart-Grid Distribution",
    status: "Approved / in development",
    summary:
      "High-capacity power transmission and underground distribution are structured to support industrial manufacturing, commercial zones and urban demand within Dholera.",
    highlights: [
      "Dedicated high-voltage substations and grid coordination within the Activation Area",
      "Underground cable routing integrated with road-side utility corridors",
      "Broader regional planning aligned with large-scale renewable and solar energy zones",
    ],
    verifyNote:
      "Verify feeder availability, sanctioned load timelines and utility provider terms directly.",
    image: "/images/gallery/dholera-105.jpg",
    imageAlt:
      "High-voltage electrical substation and wide internal roads in Dholera",
    imageCaption: "Dholera substation infrastructure — source: dholera.gujarat.gov.in",
    Icon: Zap,
  },
  {
    id: "ict",
    label: "ICT & CIOC",
    title: "Optical Fibre Network & City Command Centre (ABCD)",
    status: "Operational",
    summary:
      "Digital infrastructure forms the backbone of the smart-city framework, anchored by the Administrative and Business Centre for Dholera (ABCD) and integrated monitoring systems.",
    highlights: [
      "Dedicated underground ICT and optical fibre conduits across planned corridors",
      "City Integrated Operations Centre (CIOC) framework for utility & safety monitoring",
      "SCADA / IoT-enabled urban service coordination planned inside activation zones",
    ],
    verifyNote:
      "Confirm which public offices and digital monitoring services are currently active at ABCD.",
    image: "/images/gallery/dholera-68.jpg",
    imageAlt:
      "City Integrated Operations Centre (CIOC) command room in Dholera",
    imageCaption: "Dholera CIOC command centre — source: dholera.gujarat.gov.in",
    Icon: Radio,
  },
  {
    id: "cetp",
    label: "CETP (Industrial)",
    title: "Common Effluent Treatment Plant",
    status: "Approved / in development",
    summary:
      "Dedicated industrial liquid-waste processing is incorporated into Dholera’s industrial zone blueprint to help incoming manufacturing units meet environmental compliance norms.",
    highlights: [
      "Centralised industrial effluent collection separate from domestic sewage",
      "Scalable modular design aligned with phased industrial occupancy",
      "Environmental discharge monitoring framework supporting cleaner manufacturing",
    ],
    verifyNote:
      "Verify current commissioned MLD capacity and industry-specific discharge norms officially.",
    image: "/images/gallery/dholera-66.jpg",
    imageAlt: "Aerial view of effluent and water treatment plant in Dholera",
    imageCaption: "Dholera treatment plant — source: dholera.gujarat.gov.in",
    Icon: Factory,
  },
  {
    id: "connectivity",
    label: "External Links",
    title: "Expressway, Aviation & Proposed Rail Corridors",
    status: "Under construction",
    summary:
      "Regional access to Dholera combines road, greenfield aviation and rail connectivity projects at different stages of execution.",
    highlights: [
      "Ahmedabad–Dholera Expressway corridor (verify section-wise opening status)",
      "Dholera International Airport greenfield project (verify AAI commissioning status)",
      "Ahmedabad (Sarkhej)–Dholera Semi High-Speed Rail project (verify execution schedule)",
    ],
    verifyNote:
      "Do not treat planned or under-construction external corridors as operational until officially notified.",
    image: "/images/infra-airport.jpg",
    imageAlt:
      "Illustrative greenfield airport terminal and apron in arid plains",
    imageCaption: "Illustrative aviation corridor visual — verify official status.",
    Icon: Plane,
  },
];

export function ActivationInfrastructure() {
  const [activeId, setActiveId] = useState<string>(TRUNK_SYSTEMS[0].id);
  const current =
    TRUNK_SYSTEMS.find((item) => item.id === activeId) ?? TRUNK_SYSTEMS[0];
  const ActiveIcon = current.Icon;

  return (
    <div className="bg-cream-dark/65 pb-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="border-t-2 border-forest bg-white">
          {/* Header strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-stone-border px-5 py-4 sm:px-8">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">
                Activation Area Framework
              </p>
              <h3 className="mt-0.5 font-serif text-xl text-charcoal sm:text-2xl">
                Core Smart-City Trunk Infrastructure
              </h3>
            </div>

            <a
              href="https://dholera.gujarat.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest underline decoration-forest/35 underline-offset-4 hover:text-charcoal"
            >
              <span>Official portal: dholera.gujarat.gov.in</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* 6-pillar interactive tabs */}
          <div
            role="tablist"
            aria-label="Dholera Activation Area infrastructure categories"
            className="grid grid-cols-2 border-b border-stone-border sm:grid-cols-3 lg:grid-cols-6"
          >
            {TRUNK_SYSTEMS.map(({ id, label, Icon }) => {
              const isActive = id === activeId;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(id)}
                  className={`flex flex-col items-center justify-center gap-2 border-b-2 px-3 py-4 text-center transition-colors ${
                    isActive
                      ? "border-forest bg-cream/70 text-forest"
                      : "border-transparent text-muted hover:bg-cream/40 hover:text-charcoal"
                  }`}
                >
                  <Icon className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                  <span className="text-xs font-semibold tracking-wide">
                    {label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active pillar content */}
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

              <p className="mt-6 border-l-2 border-sand pl-3.5 text-xs leading-relaxed text-muted">
                {current.verifyNote}
              </p>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-dark lg:col-span-6 lg:aspect-auto lg:min-h-[380px]">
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
