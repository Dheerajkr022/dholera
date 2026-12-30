"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/site";

export function Gallery() {
  const total = GALLERY_ITEMS.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  // Smooth auto-advance (pauses on hover, lightbox, or reduced motion)
  useEffect(() => {
    if (isPaused || selectedItem || total <= 1) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(nextSlide, 4800);
    return () => window.clearInterval(timer);
  }, [isPaused, selectedItem, total, nextSlide]);

  // Keyboard navigation for lightbox & carousel
  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedItem]);

  const currentItem = GALLERY_ITEMS[activeIndex];

  // Shortest circular offset so cards glide smoothly left/right
  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="gallery"
      className="border-b border-stone-border bg-cream py-20 lg:py-28"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Always-visible centered Gallery title */}
      <div className="relative z-20 mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-forest">
          <span className="inline-block h-px w-6 bg-forest" aria-hidden="true" />
          <span>Dholera</span>
          <span className="inline-block h-px w-6 bg-forest" aria-hidden="true" />
        </p>
        <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-charcoal sm:text-5xl">
          Gallery
        </h2>
      </div>

      {/* Smooth animated depth-stage carousel */}
      <div className="relative mx-auto mt-12 max-w-[1440px] overflow-hidden px-4 sm:px-6 lg:px-10">
        <div className="relative h-[260px] w-full sm:h-[340px] md:h-[380px] lg:h-[430px]">
          {GALLERY_ITEMS.map((item, idx) => {
            const offset = getOffset(idx);
            const isActive = offset === 0;
            const isVisible = Math.abs(offset) <= 2;

            // Smooth horizontal translation + depth scale
            const translateX = offset * 62; // percentage of card width
            const scale = isActive ? 1 : Math.abs(offset) === 1 ? 0.86 : 0.74;
            const opacity = isActive ? 1 : Math.abs(offset) === 1 ? 0.58 : 0;
            const zIndex = isActive ? 20 : Math.abs(offset) === 1 ? 10 : 0;

            return (
              <div
                key={item.id}
                aria-hidden={!isVisible}
                style={{
                  transform: `translate(-50%, -50%) translateX(${translateX}%) scale(${scale})`,
                  opacity,
                  zIndex,
                }}
                className="pointer-events-auto absolute left-1/2 top-1/2 w-[92%] max-w-[720px] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[76%] md:w-[60%] lg:w-[52%]"
              >
                <button
                  type="button"
                  onClick={() => {
                    if (isActive) {
                      setSelectedItem(item);
                    } else {
                      setActiveIndex(idx);
                    }
                  }}
                  tabIndex={Math.abs(offset) <= 1 ? 0 : -1}
                  aria-label={
                    isActive
                      ? `Open full image: ${item.caption}`
                      : `View slide: ${item.caption}`
                  }
                  className={`group relative block aspect-[16/10] w-full overflow-hidden border bg-cream-dark text-left shadow-xl focus-visible:outline-forest ${
                    isActive ? "border-sand/80" : "border-stone-border"
                  }`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 92vw, 56vw"
                    className={`object-cover transition-transform duration-700 ease-out ${
                      isActive ? "group-hover:scale-[1.03]" : ""
                    }`}
                  />

                  {/* Subtle bottom scrim & label on active slide */}
                  <div
                    className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-transparent p-4 pt-12 transition-opacity duration-500 sm:p-5 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                    aria-hidden="true"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-sand-light">
                      {item.category}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-white sm:text-base">
                      {item.caption}
                    </p>
                  </div>

                  {isActive && (
                    <span
                      className="absolute right-3.5 top-3.5 inline-flex h-9 w-9 items-center justify-center bg-charcoal/75 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                      aria-hidden="true"
                    >
                      <Expand className="h-4 w-4" />
                    </span>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Prev / Next arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous gallery image"
          className="absolute left-3 top-1/2 z-30 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-stone-border bg-white/95 text-charcoal shadow-md transition-colors hover:border-forest hover:bg-forest hover:text-cream sm:left-6"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next gallery image"
          className="absolute right-3 top-1/2 z-30 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-stone-border bg-white/95 text-charcoal shadow-md transition-colors hover:border-forest hover:bg-forest hover:text-cream sm:right-6"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Caption & animated pagination indicator */}
      <div className="mx-auto mt-6 flex max-w-2xl flex-col items-center gap-4 px-4 text-center">
        <p className="text-xs text-muted">
          <span className="font-semibold text-charcoal">
            {currentItem.caption}
          </span>{" "}
          · {currentItem.locationNote} ({activeIndex + 1} / {total})
        </p>

        <div
          className="flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Select gallery slide"
        >
          {GALLERY_ITEMS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Slide ${idx + 1}: ${item.caption}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-8 bg-forest"
                    : "w-2.5 bg-stone-border hover:bg-sand-dark"
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          className="lightbox-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.caption}
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-charcoal p-3 sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-4 px-1">
              <div className="text-sm text-white">
                <span className="font-medium">{selectedItem.caption}</span>
                <span className="ml-3 text-xs text-sand-light">
                  {selectedItem.locationNote}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="inline-flex h-9 w-9 items-center justify-center border border-white/25 text-white hover:bg-white/10"
                aria-label="Close lightbox"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
              <Image
                src={selectedItem.src}
                alt={selectedItem.alt}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
