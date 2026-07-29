"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

export function ProjectShowcaseGallery(props: {
  projectId: string;
  projectTitle: string;
  images: string[];
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const galleryImages = useMemo(() => props.images.filter(Boolean), [props.images]);
  const desktopImages = galleryImages.slice(0, 4);
  const hasMultipleImages = galleryImages.length > 1;

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      }
      if (event.key === "ArrowRight" && hasMultipleImages) {
        setActiveIndex((current) =>
          current === null ? current : (current + 1) % galleryImages.length,
        );
      }
      if (event.key === "ArrowLeft" && hasMultipleImages) {
        setActiveIndex((current) =>
          current === null ? current : (current - 1 + galleryImages.length) % galleryImages.length,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [activeIndex, galleryImages.length, hasMultipleImages]);

  return (
    <>
      <div className="grid gap-3 sm:hidden">
        <div className="flex items-center justify-between">
          <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
            Project Gallery
          </div>
          <div className="text-[10px] font-medium uppercase tracking-[0.16em] text-[rgba(26,26,26,0.58)]">
            Swipe
          </div>
        </div>

        <div className="-mx-5 overflow-x-auto px-5 pb-1 snap-x snap-mandatory [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex gap-3">
            {galleryImages.map((image, imageIndex) => (
              <button
                key={`${props.projectId}-mobile-slide-${imageIndex}`}
                type="button"
                onClick={() => setActiveIndex(imageIndex)}
                className="w-[calc(100vw-2.5rem)] max-w-none shrink-0 snap-center text-left"
              >
                <div className="relative overflow-hidden rounded-[28px] border border-[rgba(191,160,106,0.24)] bg-[rgba(27,58,45,0.08)] shadow-[0_24px_60px_-44px_rgba(27,58,45,0.35)]">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={image}
                      alt={`${props.projectTitle} — Al Khazna Carpentry, Abu Dhabi UAE, gallery view ${imageIndex + 1}`}
                      fill
                      className="object-cover transition-transform duration-500"
                      sizes="100vw"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(27,58,45,0.02),rgba(27,58,45,0.12))]" />
                  </div>

                  <div className="absolute bottom-3 left-3 rounded-full border border-[rgba(191,160,106,0.28)] bg-[rgba(27,58,45,0.72)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-bg)]">
                    {imageIndex + 1} / {galleryImages.length}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="hidden gap-3 sm:grid">
        <div className={`grid gap-3 ${desktopImages.length > 1 ? "lg:grid-cols-[minmax(0,0.68fr)_minmax(180px,0.32fr)]" : "grid-cols-1"}`}>
          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            className="group relative overflow-hidden rounded-[30px] border border-[rgba(191,160,106,0.26)] bg-[rgba(27,58,45,0.08)] text-left shadow-[0_24px_60px_-44px_rgba(27,58,45,0.32)]"
          >
            <div className="relative h-[300px] lg:h-[340px] xl:h-[380px]">
              <Image
                src={desktopImages[0]}
                alt={`${props.projectTitle} — Al Khazna Carpentry, Abu Dhabi UAE, primary view`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 560px"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(27,58,45,0.03),rgba(27,58,45,0.18))]" />
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-4">
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[rgba(244,240,232,0.78)]">
                    Primary View
                  </div>
                  <div className="pt-2 font-serif text-[1.05rem] font-semibold tracking-[-0.02em] text-[var(--color-bg)]">
                    {props.projectTitle}
                  </div>
                </div>
                <div className="rounded-full border border-[rgba(191,160,106,0.3)] bg-[rgba(27,58,45,0.7)] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-bg)] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  View
                </div>
              </div>
            </div>
          </button>

          {desktopImages.length > 1 ? (
            <div className="grid gap-3">
              {desktopImages.slice(1, 3).map((image, imageIndex) => (
                <button
                  key={`${props.projectId}-detail-${imageIndex + 1}`}
                  type="button"
                  onClick={() => setActiveIndex(imageIndex + 1)}
                  className="group relative overflow-hidden rounded-[22px] border border-[rgba(191,160,106,0.24)] bg-[rgba(27,58,45,0.08)] text-left"
                >
                  <div className="relative h-[144px] lg:h-[162px] xl:h-[184px]">
                    <Image
                      src={image}
                      alt={`${props.projectTitle} — Al Khazna Carpentry, Abu Dhabi UAE, detail view ${imageIndex + 2}`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      sizes="(max-width: 1024px) 40vw, 220px"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(27,58,45,0.02),rgba(27,58,45,0.16))]" />
                  </div>
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {desktopImages.length > 3 ? (
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,0.58fr)_minmax(0,0.42fr)]">
            <button
              type="button"
              onClick={() => setActiveIndex(3)}
              className="group relative overflow-hidden rounded-[22px] border border-[rgba(191,160,106,0.22)] bg-[rgba(27,58,45,0.06)] text-left"
            >
              <div className="relative h-[170px]">
                <Image
                  src={desktopImages[3]}
                  alt={`${props.projectTitle} — Al Khazna Carpentry, Abu Dhabi UAE, supporting view 4`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 420px"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(27,58,45,0.02),rgba(27,58,45,0.16))]" />
              </div>
            </button>

            <div className="flex items-center justify-between rounded-[22px] border border-[rgba(191,160,106,0.2)] bg-[rgba(27,58,45,0.04)] px-5 py-4">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                  Image Set
                </div>
                <div className="pt-2 font-serif text-[1.2rem] font-semibold tracking-[-0.03em] text-[var(--color-primary)]">
                  {galleryImages.length} views
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(0)}
                className="inline-flex items-center justify-center rounded-full border border-[rgba(191,160,106,0.34)] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-primary)] transition-colors hover:bg-[rgba(191,160,106,0.08)]"
              >
                Open Gallery
              </button>
            </div>
          </div>
        ) : null}
      </div>

      {activeIndex !== null ? (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[rgba(0,0,0,0.88)] p-4"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            aria-label="Close gallery"
            className="absolute right-4 top-4 z-30 rounded-full border border-white/20 bg-black/40 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white sm:right-5 sm:top-5"
            onClick={() => setActiveIndex(null)}
          >
            Close
          </button>

          {hasMultipleImages ? (
            <button
              type="button"
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-30 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/24 bg-black/50 text-white transition-colors hover:bg-black/70 sm:left-5"
              onClick={(event) => {
                event.stopPropagation();
                setActiveIndex((current) =>
                  current === null ? current : (current - 1 + galleryImages.length) % galleryImages.length,
                );
              }}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 6l-6 6 6 6" />
              </svg>
            </button>
          ) : null}

          <div className="relative z-10 h-[82vh] w-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
            <Image
              src={galleryImages[activeIndex]}
              alt={`${props.projectTitle} — Al Khazna Carpentry, Abu Dhabi UAE, full image ${activeIndex + 1}`}
              fill
              className="object-contain"
              sizes="100vw"
            />
            {hasMultipleImages ? (
              <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/18 bg-black/45 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white">
                {activeIndex + 1} / {galleryImages.length}
              </div>
            ) : null}
          </div>

          {hasMultipleImages ? (
            <button
              type="button"
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-30 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/24 bg-black/50 text-white transition-colors hover:bg-black/70 sm:right-5"
              onClick={(event) => {
                event.stopPropagation();
                setActiveIndex((current) =>
                  current === null ? current : (current + 1) % galleryImages.length,
                );
              }}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          ) : null}
        </div>
      ) : null}
    </>
  );
}
