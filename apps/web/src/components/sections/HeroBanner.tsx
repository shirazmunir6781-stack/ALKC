"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AlkcLogoMark } from "@/components/brand/AlkcLogoMark";

type HeroSlide = {
  src: string;
  alt: string;
  eyebrow: string;
  supportingText: string;
};

export function HeroBanner(props: {
  locationLabel: string;
  tagline: string;
  slides: HeroSlide[];
  stats: { value: string; label: string }[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [textBlockMinHeight, setTextBlockMinHeight] = useState(0);
  const slideContentRefs = useRef<Array<HTMLDivElement | null>>([]);
  const officialStats = props.stats.length
    ? props.stats
    : [
        { value: "35+", label: "Years Since 1990" },
        { value: "400+", label: "Projects" },
        { value: "18", label: "Expert Craftsmen" },
        { value: "8,400", label: "Sq.ft Workshop" },
      ];

  const safeSlides = useMemo(() => props.slides.filter((slide) => Boolean(slide.src)), [props.slides]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncReducedMotion = () => {
      const reduceMotion = mediaQuery.matches;

      setPrefersReducedMotion(reduceMotion);

      if (reduceMotion) {
        setActiveIndex(0);
      }
    };

    syncReducedMotion();
    mediaQuery.addEventListener("change", syncReducedMotion);

    return () => mediaQuery.removeEventListener("change", syncReducedMotion);
  }, []);

  useEffect(() => {
    if (safeSlides.length <= 1 || isPaused || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((currentIndex) => (currentIndex + 1) % safeSlides.length);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion, safeSlides.length]);

  useLayoutEffect(() => {
    if (!safeSlides.length) {
      return;
    }

    const measureTextBlock = () => {
      const maxHeight = slideContentRefs.current.reduce((largestHeight, node) => {
        if (!node) {
          return largestHeight;
        }

        return Math.max(largestHeight, node.scrollHeight);
      }, 0);

      if (maxHeight > 0) {
        setTextBlockMinHeight(maxHeight);
      }
    };

    measureTextBlock();
    window.addEventListener("resize", measureTextBlock);

    return () => window.removeEventListener("resize", measureTextBlock);
  }, [safeSlides, props.tagline]);

  return (
    <section
      className="relative isolate w-full overflow-hidden bg-black"
      aria-label="Al Khazna Carpentry — Featured Work Slideshow"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="absolute inset-0">
        {safeSlides.map((slide, index) => (
          <div
            key={slide.src}
            aria-hidden={index !== activeIndex}
            className={[
              "absolute inset-0 z-0 bg-center bg-cover bg-no-repeat will-change-transform will-change-opacity",
              index === activeIndex ? "scale-100 opacity-[0.74] sm:opacity-[0.8]" : "scale-[1.01] opacity-0",
            ].join(" ")}
            style={
              prefersReducedMotion
                ? { backgroundImage: `url(${slide.src})` }
                : {
                    backgroundImage: `url(${slide.src})`,
                    transition:
                      "opacity 3200ms cubic-bezier(0.16,1,0.3,1), transform 3200ms cubic-bezier(0.16,1,0.3,1)",
                  }
            }
          />
        ))}
        <div className="absolute inset-0 z-10 bg-[linear-gradient(180deg,rgba(0,0,0,0.18),rgba(0,0,0,0.38))] sm:bg-[linear-gradient(180deg,rgba(0,0,0,0.22),rgba(0,0,0,0.42))]" />
        <div className="absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(0,0,0,0.24),rgba(0,0,0,0.08),rgba(0,0,0,0.14))] sm:bg-[linear-gradient(90deg,rgba(0,0,0,0.3),rgba(0,0,0,0.1),rgba(0,0,0,0.16))]" />
      </div>

      <div className="relative z-20 min-h-[580px] px-4 py-16 sm:min-h-[660px] sm:px-6 sm:py-20 lg:py-24">
        <div className="mx-auto flex min-h-[448px] w-full max-w-6xl flex-col justify-between gap-10">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/14 bg-black/10 px-4 py-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-white/86 backdrop-blur-sm sm:text-xs sm:text-white/92">
              {props.locationLabel}
              <span className="h-3 w-px bg-white/35" />
              Custom Carpentry
            </div>

            <div className="space-y-4">
              <div className="relative" style={{ minHeight: textBlockMinHeight ? `${textBlockMinHeight}px` : undefined }}>
                {safeSlides.map((slide, index) => {
                  const isActive = index === activeIndex;

                  return (
                    <div
                      key={`${slide.src}-content`}
                      ref={(node) => {
                        slideContentRefs.current[index] = node;
                      }}
                      aria-hidden={!isActive}
                      className={[
                        "space-y-4 will-change-opacity",
                        isActive ? "relative z-10" : "pointer-events-none absolute inset-0 z-0",
                        isActive ? "opacity-100" : "opacity-0",
                      ].join(" ")}
                      style={
                        prefersReducedMotion
                          ? undefined
                          : { transition: "opacity 2400ms cubic-bezier(0.16,1,0.3,1)" }
                      }
                    >
                      <div
                        className={[
                          "text-[11px] font-semibold tracking-[0.2em] uppercase text-[color-mix(in_srgb,white_76%,var(--color-accent))] sm:text-xs sm:text-[color-mix(in_srgb,white_88%,var(--color-accent))]",
                          isActive
                            ? prefersReducedMotion
                              ? "translate-y-0 opacity-100 blur-0"
                              : "translate-y-0 opacity-100 blur-0"
                            : "translate-y-[4px] opacity-0 blur-[2px]",
                        ].join(" ")}
                        style={
                          prefersReducedMotion
                            ? undefined
                            : {
                                transition:
                                  "opacity 2200ms cubic-bezier(0.16,1,0.3,1), transform 2200ms cubic-bezier(0.16,1,0.3,1), filter 2200ms cubic-bezier(0.16,1,0.3,1)",
                                transitionDelay: isActive ? "0ms" : "0ms",
                              }
                        }
                      >
                        {slide.eyebrow}
                      </div>
                      <h1
                        className={[
                          "max-w-3xl font-serif text-[clamp(2.5rem,9vw,3.5rem)] font-semibold leading-[1.02] tracking-tight text-white/92 sm:text-5xl sm:text-white lg:text-6xl",
                          isActive
                            ? prefersReducedMotion
                              ? "translate-y-0 opacity-100 blur-0"
                              : "translate-y-0 opacity-100 blur-0"
                            : "translate-y-[4px] opacity-0 blur-[2px]",
                        ].join(" ")}
                        style={
                          prefersReducedMotion
                            ? undefined
                            : {
                                transition:
                                  "opacity 2200ms cubic-bezier(0.16,1,0.3,1), transform 2200ms cubic-bezier(0.16,1,0.3,1), filter 2200ms cubic-bezier(0.16,1,0.3,1)",
                                transitionDelay: isActive ? "260ms" : "0ms",
                              }
                        }
                      >
                        {props.tagline}
                      </h1>
                      <p
                        className={[
                          "max-w-2xl text-[15px] leading-7 text-white/78 sm:text-lg sm:text-white/88",
                          isActive
                            ? prefersReducedMotion
                              ? "translate-y-0 opacity-100 blur-0"
                              : "translate-y-0 opacity-100 blur-0"
                            : "translate-y-[4px] opacity-0 blur-[2px]",
                        ].join(" ")}
                        style={
                          prefersReducedMotion
                            ? undefined
                            : {
                                transition:
                                  "opacity 2200ms cubic-bezier(0.16,1,0.3,1), transform 2200ms cubic-bezier(0.16,1,0.3,1), filter 2200ms cubic-bezier(0.16,1,0.3,1)",
                                transitionDelay: isActive ? "520ms" : "0ms",
                              }
                        }
                      >
                        {slide.supportingText}
                      </p>
                    </div>
                  );
                })}
              </div>

              <p className="mx-auto max-w-3xl text-center text-[13px] leading-6 text-[#D6D1C9] lg:mx-0 lg:text-left">
                Based in Musaffah, Abu Dhabi — delivering custom woodwork across Abu Dhabi, Dubai, Sharjah, Al Ain,
                Ajman, Ras Al Khaimah, Fujairah, and all emirates since 1990.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-xl space-y-6">
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center justify-center rounded-[var(--radius-ui)] bg-[var(--color-bg)] px-5 text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-primary)] transition-colors hover:bg-white"
                >
                  Request a Quote
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex h-12 items-center justify-center rounded-[var(--radius-ui)] border border-white/28 bg-white/10 px-5 text-xs font-semibold tracking-[0.18em] uppercase text-white backdrop-blur-sm transition-colors hover:bg-white/16"
                >
                  View Projects
                </Link>
              </div>

              <div className="relative max-w-md">
                <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 w-[92%] -translate-x-1/2 -translate-y-1/2 sm:hidden">
                  <AlkcLogoMark className="h-auto w-full text-[rgba(244,240,232,0.07)]" />
                </div>
                <div className="relative grid grid-cols-2 gap-4">
                  {officialStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-[calc(var(--radius-ui)+4px)] border border-white/16 bg-black/18 p-4 shadow-[0_22px_60px_-28px_rgba(0,0,0,0.65)] backdrop-blur-sm"
                    >
                      <div className="font-serif text-2xl font-semibold text-white">{stat.value}</div>
                      <div className="pt-1 text-xs font-semibold tracking-[0.18em] uppercase text-white/78">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {safeSlides.length > 1 ? (
        <div className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-3">
          {safeSlides.map((slide, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={`${slide.src}-dot`}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                aria-pressed={isActive}
                disabled={prefersReducedMotion}
                className={[
                  "rounded-full transition-all duration-300 ease-out",
                  prefersReducedMotion ? "cursor-default" : "cursor-pointer",
                  isActive ? "h-2 w-2 bg-[#BFA06A]" : "h-1.5 w-1.5 bg-[#BFA06A]/30 hover:bg-[#BFA06A]/50",
                ].join(" ")}
                onClick={() => {
                  if (!prefersReducedMotion) {
                    setActiveIndex(index);
                  }
                }}
              />
            );
          })}
        </div>
      ) : null}
    </section>
  );
}
