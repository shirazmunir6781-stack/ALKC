"use client";

import { useEffect, useState } from "react";
import type { Testimonial } from "@/content/testimonials";

export function TestimonialSlider({ testimonials }: { testimonials: Testimonial[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeTestimonial = testimonials[activeIndex];

  useEffect(() => {
    if (testimonials.length <= 1) {
      return;
    }

    const timeout = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 5000);

    return () => window.clearTimeout(timeout);
  }, [activeIndex, testimonials.length]);

  if (!activeTestimonial) {
    return null;
  }

  const goToSlide = (index: number) => {
    setActiveIndex(index);
  };

  const goToPrevious = () => {
    setActiveIndex((current) => (current - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setActiveIndex((current) => (current + 1) % testimonials.length);
  };

  return (
    <div className="relative overflow-hidden rounded-[30px] border border-[color-mix(in_srgb,var(--color-accent)_24%,white)] bg-[linear-gradient(145deg,color-mix(in_srgb,white_94%,var(--color-bg)),color-mix(in_srgb,var(--color-bg)_92%,white))] p-6 shadow-[0_30px_90px_-55px_rgba(27,58,45,0.5)] sm:p-8">
      <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(196,160,90,0.22),transparent_70%)]" />
      <div className="pointer-events-none absolute -left-12 bottom-0 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(27,58,45,0.12),transparent_70%)]" />

      <div className="relative flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[color-mix(in_srgb,var(--color-primary)_75%,transparent)]">
            Client Voice
          </div>
          <div className="pt-3 text-xs font-semibold tracking-[0.18em] uppercase text-[color-mix(in_srgb,var(--color-text)_62%,transparent)]">
            {activeTestimonial.context}
          </div>
        </div>

        <div className="text-sm tracking-[0.22em] text-[color-mix(in_srgb,var(--color-accent)_88%,black)]">
          {"★★★★★"}
        </div>
      </div>

      <div className="relative pt-8">
        <div className="font-serif text-6xl leading-none text-[color-mix(in_srgb,var(--color-accent)_72%,transparent)] sm:text-7xl">
          &ldquo;
        </div>
        <blockquote className="-mt-3 max-w-3xl font-serif text-2xl leading-[1.5] tracking-tight text-[var(--color-primary)] sm:text-[2rem]">
          {activeTestimonial.quote}
        </blockquote>
        <div className="pt-8 text-xs font-semibold tracking-[0.18em] uppercase text-[color-mix(in_srgb,var(--color-text)_72%,transparent)]">
          {activeTestimonial.name}
        </div>
      </div>

      <div className="relative mt-8 flex flex-col gap-4 border-t border-[color-mix(in_srgb,var(--color-accent)_18%,transparent)] pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goToPrevious}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--color-accent)_28%,transparent)] bg-[color-mix(in_srgb,var(--color-bg)_84%,white)] text-lg text-[var(--color-primary)] transition-colors hover:bg-[color-mix(in_srgb,var(--color-primary)_8%,white)]"
            aria-label="Previous testimonial"
          >
            ←
          </button>
          <button
            type="button"
            onClick={goToNext}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--color-accent)_28%,transparent)] bg-[color-mix(in_srgb,var(--color-bg)_84%,white)] text-lg text-[var(--color-primary)] transition-colors hover:bg-[color-mix(in_srgb,var(--color-primary)_8%,white)]"
            aria-label="Next testimonial"
          >
            →
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.id}
              type="button"
              onClick={() => goToSlide(index)}
              className={`inline-flex h-6 items-center justify-center rounded-full transition-all ${
                index === activeIndex ? "w-10" : "w-6"
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            >
              <span
                className={`block rounded-full transition-all ${
                  index === activeIndex
                    ? "h-2.5 w-10 bg-[var(--color-primary)]"
                    : "h-2.5 w-2.5 bg-[color-mix(in_srgb,var(--color-accent)_34%,transparent)] hover:bg-[color-mix(in_srgb,var(--color-primary)_30%,transparent)]"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
