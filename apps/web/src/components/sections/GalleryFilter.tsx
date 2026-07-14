"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

import type { GalleryCategory, GalleryImage } from "@/content/gallery";

export function GalleryFilter(props: { categories: GalleryCategory[]; images: GalleryImage[] }) {
  const [active, setActive] = useState<GalleryCategory["slug"]>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const labels = useMemo(
    () => Object.fromEntries(props.categories.map((category) => [category.slug, category.label])),
    [props.categories],
  );

  const filtered = useMemo(() => {
    if (active === "all") return props.images;
    return props.images.filter((img) => img.category === active);
  }, [active, props.images]);

  const activeImage = activeIndex === null ? null : filtered[activeIndex] ?? null;

  useEffect(() => {
    if (!activeImage) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }
      if (event.key === "ArrowRight" && filtered.length > 1) {
        setActiveIndex((current) => (current === null ? current : (current + 1) % filtered.length));
      }
      if (event.key === "ArrowLeft" && filtered.length > 1) {
        setActiveIndex((current) => (current === null ? current : (current - 1 + filtered.length) % filtered.length));
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeImage, filtered.length]);

  return (
    <div className="mx-auto mt-8 max-w-[1320px]">
      <div className="overflow-x-auto pb-2">
        <div className="flex min-w-max gap-2">
          {props.categories.map((category) => {
            const isActive = category.slug === active;
            return (
              <button
                key={category.slug}
                type="button"
                onClick={() => {
                  setActive(category.slug);
                  setActiveIndex(null);
                }}
                className={[
                  "min-h-10 rounded-full px-4 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors",
                  isActive
                    ? "bg-[var(--color-primary)] text-[var(--color-bg)]"
                    : "border border-[rgba(191,160,106,0.32)] bg-[rgba(244,240,232,0.72)] text-[var(--color-primary)] hover:bg-[rgba(191,160,106,0.1)]",
                ].join(" ")}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-5 border-b border-[rgba(191,160,106,0.16)] pb-5">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            {active === "all" ? "All Work" : labels[active]}
          </div>
          <div className="pt-2 font-serif text-[clamp(1.6rem,3vw,2.4rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-[var(--color-primary)]">
            {filtered.length} image{filtered.length === 1 ? "" : "s"}
          </div>
        </div>
      </div>

      <div className="pt-4 text-center text-xs leading-6 text-[#6B6B6B]">
        All photographs show real completed projects by Al Khazna Carpentry — Musaffah, Abu Dhabi.
      </div>

      {filtered.length > 0 ? (
        <div className="mt-6 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {filtered.map((img, index) => (
            <article
              key={img.id}
              className="group mb-4 break-inside-avoid overflow-hidden rounded-[24px] border border-[rgba(191,160,106,0.22)] bg-[rgba(27,58,45,0.04)] shadow-[0_22px_60px_-54px_rgba(27,58,45,0.42)]"
            >
              <div className="overflow-hidden rounded-[18px] bg-[rgba(244,240,232,0.78)] p-2.5">
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="block w-full"
                  aria-label={`Open image viewer for ${img.alt}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={1200}
                    height={900}
                    className="block h-auto w-full rounded-[16px] transition-transform duration-500 group-hover:scale-[1.015]"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-[24px] border border-[rgba(191,160,106,0.24)] bg-[rgba(27,58,45,0.04)] px-5 py-8 text-sm leading-7 text-[var(--color-text)]">
          No images available for this category yet.
        </div>
      )}

      {activeImage ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[rgba(26,26,26,0.86)] p-4 sm:p-6"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-6xl overflow-hidden rounded-[28px] border border-[rgba(191,160,106,0.24)] bg-[rgba(244,240,232,0.06)] p-3 sm:p-4"
            onClick={(event) => event.stopPropagation()}
          >
            {filtered.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((current) => (current === null ? current : (current - 1 + filtered.length) % filtered.length))
                  }
                  className="absolute left-3 top-1/2 z-10 inline-flex h-10 min-w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(191,160,106,0.36)] bg-[rgba(27,58,45,0.42)] px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-bg)] transition-colors hover:bg-[rgba(27,58,45,0.58)]"
                  aria-label="Previous image"
                >
                  &#8592;
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((current) => (current === null ? current : (current + 1) % filtered.length))
                  }
                  className="absolute right-3 top-1/2 z-10 inline-flex h-10 min-w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[rgba(191,160,106,0.36)] bg-[rgba(27,58,45,0.42)] px-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-bg)] transition-colors hover:bg-[rgba(27,58,45,0.58)]"
                  aria-label="Next image"
                >
                  &#8594;
                </button>
              </>
            ) : null}

            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(191,160,106,0.36)] bg-[rgba(27,58,45,0.42)] text-xl leading-none text-[var(--color-bg)] transition-colors hover:bg-[rgba(27,58,45,0.58)]"
              aria-label="Close image viewer"
            >
              ×
            </button>

            <Image
              src={activeImage.src}
              alt={activeImage.alt}
              width={1600}
              height={1200}
              className="max-h-[82vh] w-full rounded-[22px] object-contain"
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
