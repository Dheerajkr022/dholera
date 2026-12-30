"use client";

import { ArrowUpRight, Compass } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { trackEvent } from "@/lib/analytics";

export function ConnectivityMap() {
  return (
    <section
      id="connectivity"
      className="border-b border-stone-border bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Editorial copy & legend */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Regional Orientation"
              title="Understand how Dholera connects to the region."
              description="Explore Dholera’s regional access through the road, aviation and rail corridors planned or being developed around Dholera. No unverified travel times are promised here."
            />

            {/* Corridor legend */}
            <div className="mt-8 border-t border-stone-border pt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                Map Corridor Legend
              </p>
              <ul className="mt-4 space-y-3 text-sm text-charcoal-soft">
                <li className="flex items-center gap-3">
                  <span
                    className="inline-block h-0.5 w-8 bg-charcoal"
                    aria-hidden="true"
                  />
                  <span>Existing regional road network (verify route)</span>
                </li>
                <li className="flex items-center gap-3">
                  <span
                    className="inline-block h-0.5 w-8 border-t-2 border-dashed border-forest"
                    aria-hidden="true"
                  />
                  <span>Ahmedabad–Dholera Expressway (under construction)</span>
                </li>
                <li className="flex items-center gap-3">
                  <span
                    className="inline-block h-0.5 w-8 border-t-2 border-dotted border-sand-dark"
                    aria-hidden="true"
                  />
                  <span>Proposed / approved rail &amp; future corridors</span>
                </li>
                <li className="flex items-center gap-3">
                  <span
                    className="inline-block h-3 w-3 rounded-full border-2 border-forest bg-sand"
                    aria-hidden="true"
                  />
                  <span>Focus localities (Adhelai &amp; Pipli)</span>
                </li>
              </ul>
            </div>

            <a
              href="#lead-form"
              onClick={() =>
                trackEvent("location_cta_click", { source: "connectivity_map" })
              }
              className="mt-8 inline-flex h-12 items-center gap-2 bg-forest px-6 text-sm font-semibold text-cream transition-colors hover:bg-forest-deep"
            >
              <span>Get the Exact Location</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Clean architectural schematic map */}
          <div className="lg:col-span-7">
            <div className="border border-stone-border bg-cream p-4 sm:p-6">
              <div className="mb-3 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-muted">
                <span>Schematic Orientation · Map Not To Scale</span>
                <span className="inline-flex items-center gap-1 font-semibold text-charcoal">
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />N
                </span>
              </div>

              <svg
                viewBox="0 0 640 420"
                className="h-auto w-full border border-stone-border/70 bg-[#F9F7F1]"
                role="img"
                aria-label="Schematic regional orientation map showing Ahmedabad, Sarkhej, Dholera, Pipli, Adhelai, Bhavnagar direction, and Gulf of Khambhat coast"
              >
                {/* Subtle survey grid */}
                <g stroke="#E6DFD2" strokeWidth="1">
                  <line x1="0" y1="84" x2="640" y2="84" />
                  <line x1="0" y1="168" x2="640" y2="168" />
                  <line x1="0" y1="252" x2="640" y2="252" />
                  <line x1="0" y1="336" x2="640" y2="336" />
                  <line x1="128" y1="0" x2="128" y2="420" />
                  <line x1="256" y1="0" x2="256" y2="420" />
                  <line x1="384" y1="0" x2="384" y2="420" />
                  <line x1="512" y1="0" x2="512" y2="420" />
                </g>

                {/* Stylized Gulf of Khambhat water boundary */}
                <path
                  d="M475,420 C490,340 535,280 570,220 C595,175 615,155 640,145 L640,420 Z"
                  fill="#DFE7E4"
                  stroke="#B6C6C0"
                  strokeWidth="1.5"
                />
                <text
                  x="555"
                  y="340"
                  fill="#587067"
                  fontSize="11"
                  letterSpacing="1.6"
                  textAnchor="middle"
                  className="font-sans uppercase"
                >
                  Gulf of
                </text>
                <text
                  x="555"
                  y="356"
                  fill="#587067"
                  fontSize="11"
                  letterSpacing="1.6"
                  textAnchor="middle"
                  className="font-sans uppercase"
                >
                  Khambhat
                </text>

                {/* Dholera SIR indicative region boundary */}
                <polygon
                  points="325,215 445,205 470,295 360,330 295,285"
                  fill="#243D35"
                  fillOpacity="0.09"
                  stroke="#243D35"
                  strokeWidth="1.5"
                  strokeDasharray="6 4"
                />
                <text
                  x="390"
                  y="272"
                  fill="#243D35"
                  fontSize="12"
                  fontWeight="600"
                  letterSpacing="1.4"
                  textAnchor="middle"
                >
                  DHOLERA
                </text>

                {/* Existing regional road corridor (West/South toward Bhavnagar & NH) */}
                <path
                  d="M115,345 Q235,320 330,290 T390,235 Q350,150 280,68"
                  fill="none"
                  stroke="#202321"
                  strokeWidth="2.2"
                />

                {/* Ahmedabad–Dholera Expressway (under construction) */}
                <path
                  d="M280,68 Q340,145 385,220 L405,285"
                  fill="none"
                  stroke="#243D35"
                  strokeWidth="3"
                  strokeDasharray="9 6"
                />

                {/* Proposed semi high-speed rail corridor */}
                <path
                  d="M262,84 Q305,155 348,228 L372,290"
                  fill="none"
                  stroke="#8D7D61"
                  strokeWidth="2.2"
                  strokeDasharray="2 6"
                />

                {/* Nodes */}
                {/* Ahmedabad */}
                <g transform="translate(280, 68)">
                  <circle r="7" fill="#202321" />
                  <text
                    x="14"
                    y="4"
                    fill="#202321"
                    fontSize="13"
                    fontWeight="600"
                  >
                    Ahmedabad
                  </text>
                  <text x="14" y="18" fill="#5C625E" fontSize="10">
                    North gateway
                  </text>
                </g>

                {/* Airport node */}
                <g transform="translate(425, 168)">
                  <rect
                    x="-6"
                    y="-6"
                    width="12"
                    height="12"
                    fill="#FFFFFF"
                    stroke="#243D35"
                    strokeWidth="2"
                  />
                  <text
                    x="14"
                    y="3"
                    fill="#202321"
                    fontSize="11"
                    fontWeight="600"
                  >
                    Dholera Int. Airport
                  </text>
                  <text x="14" y="16" fill="#5C625E" fontSize="9.5">
                    (Verify status)
                  </text>
                </g>

                {/* Pipli focus locality */}
                <g transform="translate(362, 224)">
                  <circle r="6" fill="#C7B89B" stroke="#243D35" strokeWidth="2.2" />
                  <text
                    x="-12"
                    y="-10"
                    fill="#243D35"
                    fontSize="11.5"
                    fontWeight="700"
                    textAnchor="end"
                  >
                    Pipli (Focus)
                  </text>
                </g>

                {/* Adhelai focus locality */}
                <g transform="translate(328, 305)">
                  <circle r="6" fill="#C7B89B" stroke="#243D35" strokeWidth="2.2" />
                  <text
                    x="-12"
                    y="16"
                    fill="#243D35"
                    fontSize="11.5"
                    fontWeight="700"
                    textAnchor="end"
                  >
                    Adhelai (Focus)
                  </text>
                </g>

                {/* Bhavnagar direction */}
                <g transform="translate(115, 345)">
                  <circle r="5" fill="#202321" />
                  <text
                    x="0"
                    y="20"
                    fill="#202321"
                    fontSize="11.5"
                    fontWeight="600"
                    textAnchor="middle"
                  >
                    Toward Bhavnagar
                  </text>
                </g>
              </svg>

              <p className="mt-3 text-xs leading-relaxed text-muted">
                Schematic illustration only — not an official survey map or
                route plan. Request a verified GPS pin and official Gujarat
                Dholera portal reference before visiting any site.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
