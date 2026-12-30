"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronDown, ExternalLink } from "lucide-react";
import { INFRASTRUCTURE_STORIES, type InfrastructureStory } from "@/data/site";
import { StatusBadge } from "./StatusBadge";

function SourceLink({
  story,
  tone = "light",
}: {
  story: InfrastructureStory;
  tone?: "light" | "dark";
}) {
  return (
    <a
      href={story.sourceUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1.5 text-xs font-medium underline underline-offset-4 transition-colors ${
        tone === "dark"
          ? "text-sand-light decoration-sand/40 hover:text-white"
          : "text-forest decoration-forest/35 hover:text-charcoal"
      }`}
    >
      <span>{story.sourceLabel}</span>
      <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
    </a>
  );
}

export function InfrastructureFeature() {
  const [openRowId, setOpenRowId] = useState<string | null>(
    INFRASTRUCTURE_STORIES.find((s) => s.layout === "compact-row")?.id ?? null
  );

  const expressway = INFRASTRUCTURE_STORIES[0];
  const airport = INFRASTRUCTURE_STORIES[1];
  const semiconductor = INFRASTRUCTURE_STORIES[2];
  const abcd = INFRASTRUCTURE_STORIES[3];
  const compactRows = INFRASTRUCTURE_STORIES.filter(
    (s) => s.layout === "compact-row"
  );

  return (
    <div className="bg-cream-dark/65 pb-20 lg:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* 01 — Lead full-width editorial split */}
        <article className="grid border-t border-stone-border bg-white lg:grid-cols-12">
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-dark lg:col-span-7 lg:aspect-auto lg:min-h-[420px]">
            {expressway.image && (
              <Image
                src={expressway.image}
                alt={expressway.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            )}
            <span className="absolute bottom-3 left-3 bg-charcoal/80 px-2.5 py-1 text-[11px] text-white/85">
              {expressway.imageCaption}
            </span>
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-serif text-xl text-sand-dark">
                  {expressway.code}
                </span>
                <StatusBadge status={expressway.status} />
              </div>

              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
                {expressway.name}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-normal leading-snug text-charcoal sm:text-3xl">
                {expressway.heading}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
                {expressway.summary}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-charcoal-soft">
                {expressway.regionalContext}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-border pt-4">
              <span className="text-xs text-muted">{expressway.statusDate}</span>
              <SourceLink story={expressway} />
            </div>
          </div>
        </article>

        {/* 02 & 04 — Alternating architectural split panels */}
        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          {[airport, abcd].map((story) => (
            <article
              key={story.id}
              className="flex flex-col border-t-2 border-forest/80 bg-cream"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-cream-dark">
                {story.image && (
                  <Image
                    src={story.image}
                    alt={story.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                )}
                <span className="absolute bottom-3 left-3 bg-charcoal/80 px-2.5 py-1 text-[11px] text-white/85">
                  {story.imageCaption}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-serif text-lg text-sand-dark">
                      {story.code}
                    </span>
                    <StatusBadge status={story.status} />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
                    {story.name}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-normal leading-snug text-charcoal">
                    {story.heading}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {story.summary}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-charcoal-soft">
                    {story.regionalContext}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-stone-border pt-4">
                  <span className="text-xs text-muted">{story.statusDate}</span>
                  <SourceLink story={story} />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* 03 — Deep forest editorial feature band */}
        <article className="mt-10 grid bg-forest text-cream lg:grid-cols-12">
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-12">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-serif text-xl text-sand">
                  {semiconductor.code}
                </span>
                <StatusBadge status={semiconductor.status} tone="dark" />
              </div>

              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-sand-light">
                {semiconductor.name}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-normal leading-snug text-white sm:text-3xl">
                {semiconductor.heading}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-cream/85 sm:text-[15px]">
                {semiconductor.summary}
              </p>
              <p className="mt-3 border-l border-sand/50 pl-3.5 text-xs leading-relaxed text-cream/70">
                {semiconductor.regionalContext}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
              <span className="text-xs text-cream/70">
                {semiconductor.statusDate}
              </span>
              <SourceLink story={semiconductor} tone="dark" />
            </div>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden bg-forest-deep lg:col-span-6 lg:aspect-auto lg:min-h-[380px]">
            {semiconductor.image && (
              <Image
                src={semiconductor.image}
                alt={semiconductor.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            )}
            <span className="absolute bottom-3 left-3 bg-charcoal/85 px-2.5 py-1 text-[11px] text-white/85">
              {semiconductor.imageCaption}
            </span>
          </div>
        </article>

        {/* 05–08 — Compact editorial index rows (accordion on mobile & clean expand on desktop) */}
        <div className="mt-14 border-t border-stone-border">
          <p className="py-5 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            Additional Regional Proposals &amp; Context Notes
          </p>

          <div className="divide-y divide-stone-border border-y border-stone-border">
            {compactRows.map((story) => {
              const isOpen = openRowId === story.id;
              return (
                <div key={story.id} className="bg-cream/60">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenRowId((prev) => (prev === story.id ? null : story.id))
                    }
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-4 py-5 text-left transition-colors hover:bg-white/70 sm:px-6"
                  >
                    <div className="flex flex-1 flex-wrap items-center gap-x-5 gap-y-2">
                      <span className="font-serif text-lg text-sand-dark">
                        {story.code}
                      </span>
                      <span className="font-serif text-xl text-charcoal sm:text-2xl">
                        {story.name}
                      </span>
                      <StatusBadge status={story.status} />
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-muted transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-forest" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-stone-border/70 bg-white px-4 py-6 sm:px-6 lg:pl-20">
                      <h4 className="font-serif text-xl text-charcoal">
                        {story.heading}
                      </h4>
                      <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted sm:text-[15px]">
                        {story.summary}
                      </p>
                      <p className="mt-2.5 max-w-3xl text-xs leading-relaxed text-charcoal-soft">
                        {story.regionalContext}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted">
                        <span>{story.statusDate}</span>
                        <SourceLink story={story} />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Section CTA */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-stone-border pt-8">
          <p className="max-w-xl text-sm text-charcoal-soft">
            Want the latest status notes alongside the exact plot location and
            cost sheet?
          </p>
          <a
            href="#lead-form"
            className="inline-flex h-12 items-center gap-2 bg-forest px-6 text-sm font-semibold text-cream transition-colors hover:bg-forest-deep"
          >
            <span>Get Plot Details</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
