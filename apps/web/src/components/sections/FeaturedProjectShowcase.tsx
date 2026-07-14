"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import { AlkcLogoMark } from "@/components/brand/AlkcLogoMark";
import type { Project } from "@/content/projects";

export function FeaturedProjectShowcase(props: {
  projects: Project[];
  whatsappUrl: string;
}) {
  const [activeImage, setActiveImage] = useState<{ src: string; alt: string } | null>(null);
  const projects = useMemo(() => props.projects.slice(0, 8), [props.projects]);

  return (
    <>
      <section className="bg-[var(--color-bg)]">
        {projects.map((project, index) => {
          const heroImage = project.coverImage;
          const detailImages = project.images.length > 0 ? project.images : [project.coverImage];
          const previousProject = projects[(index - 1 + projects.length) % projects.length];
          const nextProject = projects[(index + 1) % projects.length];
          const isFeatured = project.featured;

          return (
            <article
              id={project.id}
              key={project.id}
              className={[
                "bg-[var(--color-bg)]",
                isFeatured ? "lg:border lg:border-[#BFA06A]" : "",
              ].join(" ")}
            >
              <div className="relative h-[50vh] min-h-[360px] sm:min-h-[420px] lg:h-[65vh] lg:min-h-[620px]">
                <Image
                  src={heroImage}
                  alt={`${project.title} — Al Khazna Carpentry, Abu Dhabi UAE, hero image`}
                  fill
                  priority={index === 0}
                  className="object-cover"
                  sizes="100vw"
                />

                <div className="absolute inset-x-0 bottom-0 h-[35%] bg-[linear-gradient(180deg,rgba(27,58,45,0),rgba(27,58,45,0.94)_58%,#1B3A2D_100%)]" />

                <div className="absolute inset-x-0 bottom-0 z-10 px-5 pb-8 sm:px-8 sm:pb-10 lg:px-14 lg:pb-12">
                  <div className="mx-auto flex max-w-[1320px] items-end justify-between gap-6">
                    <div className="max-w-[48rem]">
                      <div className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-[#BFA06A]">
                        {project.note ? "MOST PRESTIGIOUS PROJECT" : "DOCUMENTED FEATURED PROJECT"}
                      </div>
                      <h2 className="pt-3 font-serif text-[28px] font-bold leading-[1.2] text-[#F4F0E8] sm:text-[34px] lg:text-[42px]">
                        {project.title}
                      </h2>
                    </div>

                    <div className="hidden pb-1 text-right font-sans text-[10px] tracking-[0.2em] text-[rgba(191,160,106,0.7)] lg:block">
                      Est. 1990 · Al Khazna Carpentry
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#1B3A2D]">
                <div className="mx-auto grid max-w-[1320px] grid-cols-1 lg:grid-cols-[minmax(0,0.58fr)_minmax(0,0.42fr)]">
                  <div className="px-8 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-12">
                    <div className="h-px w-[50px] bg-[#BFA06A]" />
                    <p className="pt-8 font-sans text-[15px] leading-[1.9] text-[rgba(244,240,232,0.9)]">
                      {project.id === "uae-embassy-washington-dc"
                        ? "ALKC's most prestigious documented commission — custom mahogany wooden furniture produced to international government standards for the UAE Embassy in Washington DC. Commissioned directly by the Ministry of Foreign Affairs, Abu Dhabi."
                        : project.summary}
                    </p>
                    <Link
                      href={props.whatsappUrl}
                      className="mt-8 inline-flex items-center justify-center border border-[#BFA06A] bg-transparent px-[22px] py-[10px] font-sans text-[11px] font-semibold uppercase tracking-[0.1em] text-[#BFA06A] transition-colors hover:bg-[rgba(191,160,106,0.08)]"
                    >
                      Request Similar Work
                    </Link>
                  </div>

                  <div className="border-l border-[rgba(191,160,106,0.32)] bg-[rgba(27,58,45,0.85)] px-8 py-8 sm:px-10 sm:py-10 lg:px-12 lg:py-12">
                    {[
                      {
                        label: "CLIENT",
                        value:
                          project.id === "uae-embassy-washington-dc"
                            ? "Ministry of Foreign Affairs\nAbu Dhabi, UAE"
                            : project.client ?? "Documented client record",
                      },
                      {
                        label: "TYPE",
                        value: project.type ?? "Documented project commission",
                      },
                      {
                        label: "SCOPE",
                        value:
                          project.id === "uae-embassy-washington-dc"
                            ? "Custom mahogany furniture —\noffice tables, meeting tables,\ncupboards, PU lacquer finish"
                            : project.scope ?? project.finish,
                      },
                      {
                        label: "LOCATION",
                        value: project.location,
                      },
                    ].map((item, itemIndex) => (
                      <div
                        key={`${project.id}-${item.label}`}
                        className={itemIndex === 0 ? "" : "border-t border-[rgba(191,160,106,0.25)] pt-6"}
                      >
                        <div className="mb-1 font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-[#BFA06A]">
                          {item.label}
                        </div>
                        <div className="whitespace-pre-line font-sans text-[14px] leading-[1.6] text-[#F4F0E8]">
                          {item.value}
                        </div>
                        {itemIndex < 3 ? <div className="pt-6" /> : null}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="h-px w-full bg-[rgba(191,160,106,0.2)]" />
              </div>

              <div className="bg-[#F4F0E8]">
                <div className="-mx-0 flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden lg:block lg:overflow-visible">
                  <div className="flex min-w-full lg:grid lg:auto-cols-fr lg:grid-flow-col">
                    {detailImages.map((image, imageIndex) => (
                      <button
                        key={`${project.id}-detail-${imageIndex}`}
                        type="button"
                        onClick={() =>
                          setActiveImage({
                            src: image,
                            alt: `${project.title} — Al Khazna Carpentry, Abu Dhabi UAE, detail image ${imageIndex + 1}`,
                          })
                        }
                        className="group relative h-[320px] w-[80vw] shrink-0 snap-center overflow-hidden lg:w-auto"
                      >
                        <Image
                          src={image}
                          alt={`${project.title} — Al Khazna Carpentry, Abu Dhabi UAE, detail image ${imageIndex + 1}`}
                          fill
                          className="object-cover"
                          sizes="(max-width: 1024px) 80vw, 33vw"
                        />
                        <div className="absolute inset-0 bg-[rgba(27,58,45,0)] transition-colors duration-200 group-hover:bg-[rgba(27,58,45,0.5)]" />
                        <div className="absolute inset-0 flex items-center justify-center font-sans text-[16px] font-semibold text-[#BFA06A] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                          +
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="py-4 text-center font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#BFA06A]">
                  TAP ANY IMAGE TO VIEW FULL SIZE
                </div>

                <div className="relative grid grid-cols-1 gap-6 bg-[#1B3A2D] px-5 py-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_180px_minmax(0,1fr)] lg:px-14">
                  <Link href={`#${previousProject.id}`} className="group relative z-10 text-left">
                    <div className="font-sans text-[13px] font-semibold text-[#BFA06A]">← Previous Project</div>
                    <div className="pt-1 font-sans text-[12px] leading-6 text-[#F4F0E8] lg:text-[13px]">
                      {previousProject.title}
                    </div>
                    <div className="mt-2 h-px w-0 bg-[#BFA06A] transition-all duration-200 group-hover:w-[120px]" />
                  </Link>

                  <div className="pointer-events-none absolute left-1/2 top-1/2 hidden w-[140px] -translate-x-1/2 -translate-y-1/2 text-[rgba(244,240,232,0.08)] lg:block">
                    <AlkcLogoMark className="h-auto w-full" />
                  </div>

                  <Link href={`#${nextProject.id}`} className="group relative z-10 text-left lg:text-right">
                    <div className="font-sans text-[13px] font-semibold text-[#BFA06A]">Next Project →</div>
                    <div className="pt-1 font-sans text-[12px] leading-6 text-[#F4F0E8] lg:text-[13px]">
                      {nextProject.title}
                    </div>
                    <div className="mt-2 h-px w-0 bg-[#BFA06A] transition-all duration-200 group-hover:w-[120px] lg:ml-auto" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {activeImage ? (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[rgba(0,0,0,0.86)] p-4"
          onClick={() => setActiveImage(null)}
        >
          <button
            type="button"
            aria-label="Close image"
            className="absolute right-5 top-5 font-sans text-sm uppercase tracking-[0.18em] text-[#F4F0E8]"
            onClick={() => setActiveImage(null)}
          >
            Close
          </button>
          <div className="relative h-[80vh] w-full max-w-6xl">
            <Image src={activeImage.src} alt={activeImage.alt} fill className="object-contain" sizes="100vw" />
          </div>
        </div>
      ) : null}
    </>
  );
}
