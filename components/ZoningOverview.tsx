import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface ZoneLegendItem {
  label: string;
  color: string;
  border?: boolean;
}

const ZONES: ZoneLegendItem[] = [
  { label: "Residential", color: "#FFF263", border: true },
  { label: "High Access Corridor", color: "#F39200" },
  { label: "City Centre", color: "#0018B8" },
  { label: "Industrial", color: "#6A3FA0" },
  { label: "Logistics", color: "#222222" },
  { label: "Knowledge and IT", color: "#EC62AE" },
  { label: "Recreation and Sports", color: "#8DC63F" },
  { label: "Entertainment", color: "#39A935" },
  { label: "Roads", color: "#D8CDB8", border: true },
  { label: "Strategic Infrastructures", color: "#636466" },
  { label: "Tourism - Resorts (CRZ III)", color: "#2E7D32" },
  { label: "Greenspace", color: "#8BC34A" },
  { label: "Village Buffer", color: "#43A047" },
  { label: "Existing Village Settlements", color: "#E57373" },
  { label: "Agriculture", color: "#1B9E0E" },
  { label: "Public Facility Zone", color: "#E60012" },
  { label: "Rivers, Canals and other Waterbodies", color: "#00E5FF", border: true },
  { label: "Solar Energy Park", color: "#F06262" },
  { label: "Land under CRZI", color: "#B2F5FF", border: true },
];

export function ZoningOverview() {
  return (
    <section
      id="zoning-overview"
      className="border-b border-stone-border bg-cream py-16 lg:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-forest">
            <span className="inline-block h-px w-6 bg-forest" aria-hidden="true" />
            <span>Dholera Zoning Overview</span>
            <span className="inline-block h-px w-6 bg-forest" aria-hidden="true" />
          </p>

          <h2 className="mt-4 font-serif text-3xl font-normal leading-tight text-charcoal sm:text-4xl lg:text-[42px]">
            Explore Projects Across Key Zones Of Dholera
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
            Understand how Dholera’s master plan organises residential,
            industrial, commercial, logistics and coastal zones. Always verify
            the exact zone of a plot from official TP / DP records.
          </p>
        </div>

        {/* Two-column Map + Static Legend */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-8">
          {/* Zoning Map Image */}
          <div className="flex justify-center lg:col-span-7">
            <div className="relative aspect-[9/10] w-full max-w-[460px]">
              <Image
                src="/images/dholera-zoning-map.png"
                alt="Indicative Dholera zoning overview map displaying residential, industrial, high access corridor, logistics, green space, solar park, and CRZ zones"
                fill
                sizes="(max-width: 1024px) 92vw, 460px"
                className="object-contain"
              />
            </div>
          </div>

          {/* Clean Static Color Legend */}
          <div className="lg:col-span-5">
            <ul className="grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-2 lg:grid-cols-1">
              {ZONES.map((zone) => (
                <li
                  key={zone.label}
                  className="flex items-center gap-3 text-sm text-charcoal-soft"
                >
                  <span
                    className={`h-3 w-3 shrink-0 rounded-[2px] ${
                      zone.border ? "border border-charcoal/25" : ""
                    }`}
                    style={{ backgroundColor: zone.color }}
                    aria-hidden="true"
                  />
                  <span>{zone.label}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-border pt-4">
              <p className="text-[11px] text-muted">
                Indicative zoning map — not to scale.
              </p>
              <a
                href="#lead-form"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest underline decoration-forest/35 underline-offset-4 hover:text-charcoal"
              >
                <span>Check plot zoning with our team</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
