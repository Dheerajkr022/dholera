import Image from "next/image";
import {
  Plane,
  Route,
  Cpu,
  TrainFront,
  Sun,
  Building2,
  Check,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";

interface DevelopmentCard {
  index: string;
  title: string;
  status: string;
  image: string;
  imageAlt: string;
  imageTag: string;
  points: string[];
  Icon: LucideIcon;
}

const DEVELOPMENTS: DevelopmentCard[] = [
  {
    index: "01",
    title: "Dholera International Airport",
    status: "Under construction",
    image: "/images/infra-airport.jpg",
    imageAlt:
      "Illustrative greenfield regional airport terminal and runway in arid plains",
    imageTag: "Illustrative visual",
    Icon: Plane,
    points: [
      "Greenfield airport planned near Navagam for passenger & cargo demand",
      "Designed with expansion capacity for future aviation growth",
      "Verify latest AAI / DGCA updates for official commissioning status",
    ],
  },
  {
    index: "02",
    title: "Ahmedabad–Dholera Expressway",
    status: "Under construction",
    image: "/images/gallery/dholera-69.jpg",
    imageAlt:
      "Wide planned arterial road corridor and junction in Dholera",
    imageTag: "dholera.gujarat.gov.in",
    Icon: Route,
    points: [
      "Access-controlled multi-lane corridor linking Ahmedabad and Dholera",
      "Intended to strengthen regional road access and freight movement",
      "Confirm section-wise opening status via official NHAI updates",
    ],
  },
  {
    index: "03",
    title: "Semiconductor Ecosystem",
    status: "Approved / in development",
    image: "/images/infra-semiconductor.jpg",
    imageAlt:
      "Illustrative cleanroom semiconductor manufacturing campus exterior",
    imageTag: "Illustrative visual",
    Icon: Cpu,
    points: [
      "Large-scale semiconductor manufacturing is a major focus in Dholera",
      "Supporting electronics and allied supply-chain interest in the region",
      "Context only — no corporate affiliation or endorsement implied",
    ],
  },
  {
    index: "04",
    title: "Freight & Rail Connectivity",
    status: "Approved / proposed",
    image: "/images/hero-dholera.jpg",
    imageAlt:
      "Illustrative aerial view of regional transport corridor crossing Gujarat plains",
    imageTag: "Illustrative visual",
    Icon: TrainFront,
    points: [
      "Rail linkage under the Ahmedabad (Sarkhej)–Dholera corridor plan",
      "Planned freight access aligned with broader western industrial routes",
      "Check Ministry of Railways releases for approved alignment & timelines",
    ],
  },
  {
    index: "05",
    title: "Renewable Energy Hub",
    status: "In development",
    image: "/images/gallery/dholera-73.jpg",
    imageAlt: "Aerial view of utility-scale solar arrays in Dholera region",
    imageTag: "dholera.gujarat.gov.in",
    Icon: Sun,
    points: [
      "Large contiguous land parcels planned for utility-scale solar parks",
      "Clean energy generation aimed at supporting industrial & urban loads",
      "Confirm commissioned capacity from official energy portal updates",
    ],
  },
  {
    index: "06",
    title: "Industrial & Smart Utilities",
    status: "Phased rollout",
    image: "/images/gallery/dholera-105.jpg",
    imageAlt:
      "High-voltage electrical substation and smart roads in Dholera Activation Area",
    imageTag: "dholera.gujarat.gov.in",
    Icon: Building2,
    points: [
      "Zoned framework for electronics, manufacturing and allied industries",
      "Planned power, water, WTP/STP/CETP and underground ICT utility corridors",
      "Central monitoring through ABCD & CIOC systems (verify active services)",
    ],
  },
];

export function OngoingDevelopments() {
  return (
    <section
      id="ongoing-developments"
      className="relative overflow-hidden bg-forest-deep py-20 text-white lg:py-28"
    >
      {/* Subtle dark architectural backdrop */}
      <div className="absolute inset-0 opacity-15" aria-hidden="true">
        <Image
          src="/images/hero-dholera.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div
        className="absolute inset-0 bg-gradient-to-b from-forest-deep/95 via-forest-deep/90 to-charcoal"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-sand">
            <span className="inline-block h-px w-6 bg-sand" aria-hidden="true" />
            <span>Ongoing Developments</span>
            <span className="inline-block h-px w-6 bg-sand" aria-hidden="true" />
          </p>

          <h2 className="mt-4 font-serif text-3xl font-normal leading-tight text-white sm:text-4xl lg:text-5xl">
            What’s Taking Shape In Dholera?
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-cream/80 sm:text-base">
            Key infrastructure and industrial developments shaping the Dholera
            story. Verify current project stages and timelines against official
            sources before making a decision.
          </p>
        </div>

        {/* Upgraded 3 x 2 editorial image-led cards */}
        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {DEVELOPMENTS.map(
            ({ index, title, status, image, imageAlt, imageTag, points, Icon }) => (
              <article
                key={title}
                className="group flex flex-col overflow-hidden border border-white/15 bg-cream text-charcoal shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-sand/70"
              >
                {/* Media Header with aligned badge & number */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-charcoal">
                  <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-charcoal/25"
                    aria-hidden="true"
                  />

                  <span className="absolute left-4 top-3.5 font-serif text-lg tracking-wide text-sand-light">
                    {index}
                  </span>

                  <span className="absolute right-3.5 top-3.5 border border-sand/50 bg-charcoal/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-sand-light backdrop-blur-sm">
                    {status}
                  </span>

                  <span className="absolute bottom-3 left-4 text-[10px] tracking-wide text-white/75">
                    {imageTag}
                  </span>
                </div>

                {/* Aligned Editorial Card Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start gap-3.5">
                    <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-stone-border bg-white text-forest transition-colors duration-300 group-hover:border-forest group-hover:bg-forest group-hover:text-cream">
                      <Icon className="h-5 w-5 stroke-[1.6]" aria-hidden="true" />
                    </span>
                    <h3 className="font-serif text-[22px] font-normal leading-snug text-charcoal lg:min-h-[60px]">
                      {title}
                    </h3>
                  </div>

                  <ul className="mt-4 flex-1 space-y-2.5 border-t border-stone-border pt-4 text-[13.5px] leading-relaxed text-charcoal-soft">
                    {points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest"
                          aria-hidden="true"
                        >
                          <Check className="h-2.5 w-2.5 stroke-[2.5]" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          )}
        </div>

        {/* Bottom CTA strip */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-8">
          <p className="max-w-xl text-sm text-cream/75">
            Want current location details, plot availability and written cost
            sheets alongside official update notes?
          </p>
          <a
            href="#lead-form"
            className="inline-flex h-11 items-center gap-2 bg-cream px-6 text-sm font-semibold text-charcoal transition-colors hover:bg-sand-light"
          >
            <span>Get Plot Details</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
