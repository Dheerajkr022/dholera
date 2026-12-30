import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

const EDITORIAL_POINTS = [
  {
    index: "01",
    title: "Planned industrial ecosystem",
    body: "Dholera is being developed with an industrial and investment-led vision, anchored by large-scale planning rather than ad-hoc expansion.",
  },
  {
    index: "02",
    title: "Regional connectivity",
    body: "Road, aviation, and proposed rail corridors form part of the wider story. Each project is clearly labelled below by its current development status.",
  },
  {
    index: "03",
    title: "Long-term urban planning",
    body: "The Dholera masterplan outlines utility and urban infrastructure intended to support future activity over a multi-year horizon.",
  },
];

export function WhyDholera() {
  return (
    <section
      id="why-dholera"
      className="border-b border-stone-border bg-cream py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Editorial copy column */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="The Bigger Picture"
              title="Why is Dholera getting attention?"
              description="Dholera is a planned industrial city in Gujarat. Its long-term vision brings together industrial development, urban infrastructure and regional connectivity."
            />

            <p className="mt-5 border-l-2 border-sand pl-4 text-sm leading-relaxed text-charcoal-soft">
              For a plot buyer, the important questions are practical: where is
              the land, what is the legal status, what infrastructure is
              actually available today, and what is the total written cost?
            </p>

            <a
              href="#location"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-forest underline decoration-forest/40 underline-offset-4 transition-colors hover:text-charcoal hover:decoration-charcoal"
            >
              <span>See Plot Locations</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Large authentic-style image + understated factual frame */}
          <div className="lg:col-span-7">
            <figure className="relative">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream-dark">
                <Image
                  src="/images/why-dholera.jpg"
                  alt="Illustrative wide planned concrete road corridor in Gujarat with landscaped medians and open surveyed plots"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                <span>
                  Illustrative wide-road infrastructure model — Gujarat regional
                  context.
                </span>
                <span className="uppercase tracking-[0.14em] text-sand-dark">
                  Verify on site
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Three distinct editorial points (no repetitive icon cards) */}
        <div className="mt-16 grid gap-10 border-t border-stone-border pt-12 md:grid-cols-3 md:gap-12">
          {EDITORIAL_POINTS.map((point) => (
            <div key={point.index} className="flex flex-col">
              <span className="font-serif text-3xl text-sand-dark">
                {point.index}
              </span>
              <h3 className="mt-3 font-serif text-2xl font-normal text-charcoal">
                {point.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">
                {point.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
