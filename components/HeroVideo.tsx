"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, Pause, Play, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { trackEvent } from "@/lib/analytics";
import { HeroLeadForm } from "./HeroLeadForm";

export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hasVideoError, setHasVideoError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);

  const hasConfiguredVideo = Boolean(
    SITE_CONFIG.heroVideo.desktopSrc || SITE_CONFIG.heroVideo.mobileSrc
  );

  useEffect(() => {
    if (!hasConfiguredVideo) return;
    // Respect reduced motion & avoid auto-loading large videos on slow connections
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktop = window.innerWidth >= 768;
    if (!prefersReduced && (isDesktop || Boolean(SITE_CONFIG.heroVideo.mobileSrc))) {
      setShouldLoadVideo(true);
    }
  }, [hasConfiguredVideo]);

  const togglePlayback = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => setHasVideoError(true));
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[92svh] w-full flex-col justify-center overflow-hidden bg-forest-deep text-white lg:min-h-[94svh]"
    >
      {/* Background media: real licensed video if supplied, else high-resolution poster */}
      <div className="absolute inset-0">
        <Image
          src={SITE_CONFIG.heroVideo.posterSrc}
          alt={SITE_CONFIG.heroVideo.posterAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {shouldLoadVideo && !hasVideoError && (
          <video
            ref={videoRef}
            autoPlay
            muted
            loop
            playsInline
            poster={SITE_CONFIG.heroVideo.posterSrc}
            onPlay={() =>
              trackEvent("hero_video_play", { source: "hero" }, { once: true })
            }
            onError={() => setHasVideoError(true)}
            className="absolute inset-0 h-full w-full object-cover"
          >
            {SITE_CONFIG.heroVideo.desktopSrc && (
              <source
                src={SITE_CONFIG.heroVideo.desktopSrc}
                type="video/mp4"
                media="(min-width: 768px)"
              />
            )}
            {SITE_CONFIG.heroVideo.mobileSrc && (
              <source
                src={SITE_CONFIG.heroVideo.mobileSrc}
                type="video/mp4"
              />
            )}
          </video>
        )}

        {/* Editorial dark scrim for crisp contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/45 to-charcoal/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-charcoal/65 via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Foreground HTML content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 pt-28 sm:px-6 sm:pb-14 lg:px-10 lg:pb-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-7">
            <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-sand-light">
              <span className="inline-block h-px w-8 bg-sand" aria-hidden="true" />
              Dholera · Gujarat
            </p>

            <h1 className="font-serif text-4xl font-normal leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[60px]">
              A closer look at the future taking shape in Dholera.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              Explore plot opportunities in the Dholera region, understand the
              infrastructure story clearly, and request exact details about
              available locations, plot sizes and pricing.
            </p>

            {/* Secondary anchor & optional phone */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#why-dholera"
                className="inline-flex h-11 items-center gap-2 border border-white/40 px-5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <span>Explore Dholera</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>

              {SITE_CONFIG.verifiedPhone && (
                <a
                  href={`tel:${SITE_CONFIG.verifiedPhone}`}
                  onClick={() =>
                    trackEvent("phone_click", { source: "hero" })
                  }
                  className="inline-flex h-11 items-center gap-2 px-1 text-sm font-medium text-sand-light underline underline-offset-4 hover:text-white"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Talk to an Advisor</span>
                </a>
              )}
            </div>

            <p className="mt-4 text-xs tracking-wide text-white/70">
              Get the location, layout, availability and cost details before you
              decide.
            </p>
          </div>

          {/* Inline hero lead capture form + compact offer strip */}
          <div className="lg:col-span-5">
            <HeroLeadForm />
          </div>
        </div>

        {/* Media attribution & video toggle */}
        <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-4 text-[11px] text-white/65">
          <span>
            {SITE_CONFIG.heroVideo.isIllustrative
              ? "Illustrative aerial visual — replace with licensed Dholera footage before launch."
              : "Licensed Dholera regional footage."}
          </span>

          {shouldLoadVideo && !hasVideoError && (
            <button
              type="button"
              onClick={togglePlayback}
              className="inline-flex items-center gap-1.5 text-white/80 hover:text-white"
              aria-label={isPlaying ? "Pause background video" : "Play background video"}
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Play</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
