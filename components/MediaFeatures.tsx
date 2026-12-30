import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { VERIFIED_MEDIA_FEATURES } from "@/data/site";
import { SectionHeading } from "./SectionHeading";

/**
 * Per brief rule: "If there are no verified clippings, hide the section until
 * genuine material is supplied." Renders nothing when `VERIFIED_MEDIA_FEATURES`
 * is empty.
 */
export function MediaFeatures() {
  if (VERIFIED_MEDIA_FEATURES.length === 0) {
    return null;
  }

  return (
    <section
      id="media-features"
      className="border-b border-stone-border bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <SectionHeading
          eyebrow="In The News"
          title="Dholera in the headlines."
          description="Explore selected news coverage and official announcements related to Dholera’s development."
        />

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {VERIFIED_MEDIA_FEATURES.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col border-t-2 border-stone-border bg-cream p-5 transition-colors hover:border-forest"
            >
              {item.screenshotSrc && (
                <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden bg-cream-dark">
                  <Image
                    src={item.screenshotSrc}
                    alt={`${item.publication} article screenshot`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
              )}

              <div className="flex items-center justify-between text-xs text-muted">
                <span className="font-semibold uppercase tracking-[0.14em] text-forest">
                  {item.publication}
                </span>
                <span>{item.date}</span>
              </div>

              <h3 className="mt-3 font-serif text-xl leading-snug text-charcoal group-hover:text-forest">
                {item.headline}
              </h3>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                {item.excerpt}
              </p>

              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-charcoal">
                Read original article
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
