"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Testimonial } from "@/content/testimonials";

const AUTO_MS = 6500;
const SWIPE_THRESHOLD = 48;

function ArrowIcon(props: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8">
      {props.direction === "left" ? (
        <>
          <path d="M14.5 5.5 8 12l6.5 6.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M8.5 12H20" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path d="M9.5 5.5 16 12l-6.5 6.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M4 12h11.5" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

export function TestimonialSlider({ testimonials }: { testimonials: Testimonial[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const pointerIdRef = useRef<number | null>(null);
  const startXRef = useRef(0);
  const dragOffsetRef = useRef(0);

  const count = testimonials.length;
  const active = testimonials[activeIndex];

  const goTo = useCallback(
    (index: number) => {
      if (count <= 0) return;
      setActiveIndex(((index % count) + count) % count);
    },
    [count],
  );

  const goNext = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const goPrev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    if (count <= 1 || paused || isDragging) return;
    const timer = window.setTimeout(goNext, AUTO_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, count, paused, isDragging, goNext]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev]);

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (count <= 1) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;

    pointerIdRef.current = event.pointerId;
    startXRef.current = event.clientX;
    dragOffsetRef.current = 0;
    setIsDragging(true);
    setPaused(true);
    setDragOffset(0);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (pointerIdRef.current !== event.pointerId) return;
    const delta = event.clientX - startXRef.current;
    dragOffsetRef.current = delta;
    setDragOffset(delta);
  }

  function endDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (pointerIdRef.current !== event.pointerId) return;

    const delta = dragOffsetRef.current;
    pointerIdRef.current = null;
    setIsDragging(false);
    setDragOffset(0);

    try {
      event.currentTarget.releasePointerCapture(event.pointerId);
    } catch {
      // ignore
    }

    if (Math.abs(delta) >= SWIPE_THRESHOLD) {
      if (delta < 0) goNext();
      else goPrev();
    }

    window.setTimeout(() => setPaused(false), 400);
  }

  if (!active || count === 0) return null;

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        if (!isDragging) setPaused(false);
      }}
    >
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Client testimonials"
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="relative touch-pan-y select-none overflow-hidden rounded-[calc(var(--radius-ui)+14px)] border border-[color-mix(in_srgb,var(--color-accent)_32%,white)] bg-white shadow-[0_28px_80px_-52px_rgba(27,58,45,0.38)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
        style={{ cursor: isDragging ? "grabbing" : "grab" }}
      >
        <div className="pointer-events-none absolute right-5 top-5 z-10 flex items-center gap-2 sm:right-6 sm:top-6">
          <button
            type="button"
            onClick={goPrev}
            onPointerDown={(event) => event.stopPropagation()}
            className="pointer-events-auto inline-flex min-h-10 items-center justify-center gap-2 rounded-[var(--radius-ui)] border border-[rgba(191,160,106,0.42)] bg-[color-mix(in_srgb,var(--color-bg)_82%,white)] px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-primary)] transition-colors hover:bg-[rgba(191,160,106,0.1)]"
            aria-label="Previous review"
          >
            <ArrowIcon direction="left" />
          </button>
          <button
            type="button"
            onClick={goNext}
            onPointerDown={(event) => event.stopPropagation()}
            className="pointer-events-auto inline-flex min-h-10 items-center justify-center gap-2 rounded-[var(--radius-ui)] bg-[var(--color-primary)] px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-accent)] transition-colors hover:bg-[rgba(27,58,45,0.92)]"
            aria-label="Next review"
          >
            <ArrowIcon direction="right" />
          </button>
        </div>

        <div
          className="flex"
          style={{
            transform: `translate3d(calc(${-activeIndex * 100}% + ${dragOffset}px), 0, 0)`,
            transition: isDragging ? "none" : "transform 520ms cubic-bezier(0.22, 1, 0.36, 1)",
            willChange: "transform",
          }}
        >
          {testimonials.map((item, index) => (
            <article
              key={item.id}
              aria-hidden={index !== activeIndex}
              className="flex w-full shrink-0 flex-col justify-between gap-8 p-7 sm:p-8 lg:min-h-[320px] lg:p-10"
            >
              <div className="space-y-5 pr-24 sm:pr-28">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-primary)]">
                    {item.context}
                  </div>
                </div>

                <div
                  className="text-base tracking-[0.18em] text-[color-mix(in_srgb,var(--color-accent)_88%,black)] sm:text-lg"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {"\u2605".repeat(item.rating)}
                </div>

                <blockquote className="font-serif text-[1.45rem] leading-[1.45] tracking-tight text-[var(--color-primary)] sm:text-[1.75rem] sm:leading-[1.4]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>

                <div className="h-px w-16 bg-[color-mix(in_srgb,var(--color-accent)_60%,transparent)]" />
              </div>

              <div className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[color-mix(in_srgb,var(--color-primary)_78%,transparent)]">
                {item.name}
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-5 flex justify-center pt-2">
        <div className="flex items-center gap-1.5" role="tablist" aria-label="Choose review">
          {testimonials.map((item, index) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              onClick={() => goTo(index)}
              className={[
                "h-2 rounded-full transition-all duration-300",
                index === activeIndex
                  ? "w-8 bg-[var(--color-primary)]"
                  : "w-2 bg-[color-mix(in_srgb,var(--color-accent)_40%,transparent)] hover:bg-[color-mix(in_srgb,var(--color-primary)_35%,transparent)]",
              ].join(" ")}
              aria-label={`Show review ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
