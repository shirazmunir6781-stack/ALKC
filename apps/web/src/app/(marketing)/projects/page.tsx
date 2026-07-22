import Image from "next/image";
import Link from "next/link";

import { JsonLd } from "@/components/seo/JsonLd";
import { ProjectShowcaseGallery } from "@/components/sections/ProjectShowcaseGallery";
import { documentedProjectGroups } from "@/content/documentedProjects";
import { getFeaturedProjects } from "@/lib/data/repositories/projects";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema, buildProjectImageObjectSchemas } from "@/lib/seo/schema";

export const metadata = buildPageMetadata({
  title: "Carpentry Projects UAE | Al Khazna Carpentry",
  description:
    "77+ documented projects across the UAE — from Abu Dhabi villas to the UAE Embassy in Washington DC. Al Khazna Carpentry, trusted since 1990.",
  pathname: "/projects",
});

export default async function ProjectsPage() {
  const prominentProjects = await getFeaturedProjects();
  const embassyProject = prominentProjects[0];
  const documentedProjectCount = documentedProjectGroups.reduce((total, group) => total + group.entries.length, 0);
  const documentedRows = documentedProjectGroups.flatMap((group) =>
    group.entries.map((entry) => {
      const clientLine =
        entry.details?.find((detail) => detail.startsWith("Client:")) ??
        entry.details?.find((detail) => detail.startsWith("Contractor:")) ??
        entry.details?.find((detail) => detail.startsWith("Consultant:")) ??
        "Documented record";

      return {
        title: entry.title,
        location: entry.location ?? "Abu Dhabi, UAE",
        client: clientLine.replace(/^(Client|Contractor|Consultant):\s*/, ""),
        year: group.period,
      };
    }),
  );
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", pathname: "/" },
    { name: "Projects", pathname: "/projects" },
  ]);
  const embassyImageSchemas = embassyProject ? buildProjectImageObjectSchemas(embassyProject) : [];

  return (
    <div className="bg-[var(--color-bg)]">
      <JsonLd data={[breadcrumbSchema, ...embassyImageSchemas]} />
      <section className="border-b border-[rgba(191,160,106,0.18)] px-5 py-10 sm:px-8 sm:py-14 lg:px-14 lg:py-16">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-7 lg:grid-cols-2 lg:items-end lg:gap-10">
          <div className="max-w-[44rem]">
            <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
              CARPENTRY PROJECTS — ABU DHABI, UAE
            </div>
            <h1 className="pt-5 font-serif text-[clamp(2.55rem,6vw,4.9rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-[var(--color-primary)]">
              Documented work,
              <span className="block italic text-[rgba(27,58,45,0.82)]">from local villas to the UAE Embassy.</span>
            </h1>
            <p className="max-w-[36rem] pt-5 text-sm leading-7 text-[var(--color-text)] sm:text-[15px] sm:leading-7">
              This archive starts with ALKC&apos;s most prominent documented commissions, then continues into a complete
              chronological record of 77 documented projects spanning from 1990 to the present day, including villa
              carpentry UAE and office furniture UAE commissions completed from Musaffah to Al Ain.
            </p>
            <p className="max-w-[36rem] pt-3 text-sm leading-7 text-[rgba(26,26,26,0.72)] sm:text-[15px] sm:leading-7">
              You can also{" "}
              <Link href="/gallery" className="underline decoration-[rgba(191,160,106,0.5)] underline-offset-4">
                Browse Gallery
              </Link>{" "}
              images if you want to compare finish quality across completed work.
            </p>

            <div className="mt-7 h-px w-[120px] bg-[var(--color-accent)]" />

            <div className="flex flex-col gap-3 pt-8 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-ui)] bg-[var(--color-primary)] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-accent)] transition-colors hover:bg-[rgba(27,58,45,0.92)]"
              >
                Discuss Your Project
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-ui)] border border-[rgba(191,160,106,0.52)] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-primary)] transition-colors hover:bg-[rgba(191,160,106,0.1)]"
              >
                Request A Quote
              </Link>
            </div>
          </div>

          <div className="hidden gap-4 sm:grid sm:grid-cols-[minmax(0,1fr)_180px] sm:items-end lg:gap-5">
            <div className="relative overflow-hidden rounded-[28px] border border-[rgba(191,160,106,0.24)] bg-[rgba(27,58,45,0.08)]">
              <div className="relative h-[320px] sm:h-[390px] lg:h-[500px]">
                <Image
                  src={prominentProjects[0]?.coverImage ?? "/images/projects/uae-embassy/cover.png"}
                  alt={`${prominentProjects[0]?.title ?? "UAE Embassy — Washington DC, USA"} — Al Khazna Carpentry, Abu Dhabi UAE`}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 70vw, 42vw"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(27,58,45,0.02),rgba(27,58,45,0.4))]" />
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[24px] border border-[rgba(191,160,106,0.24)] bg-[rgba(27,58,45,0.04)] p-5 sm:p-6">
                <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                  Documented Projects
                </div>
                <div className="pt-4 font-serif text-[1.7rem] leading-[1.05] tracking-[-0.04em] text-[var(--color-primary)]">
                  {documentedProjectCount}
                </div>
              </div>
              <div className="rounded-[24px] border border-[rgba(191,160,106,0.24)] bg-[var(--color-primary)] p-5 text-[var(--color-bg)] sm:p-6">
                <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                  Experience
                </div>
                <div className="pt-4 font-serif text-[1.7rem] leading-[1.05] tracking-[-0.04em]">
                  35+ years since 1990
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[rgba(191,160,106,0.18)] bg-[var(--color-primary)] px-5 py-8 sm:px-8 sm:py-10 lg:px-14 lg:py-12">
        <div className="mx-auto max-w-[1320px]">
          <div className="max-w-[44rem]">
            <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
              Prominent Projects
            </div>
            <h2 className="pt-4 font-serif text-[clamp(1.9rem,3.6vw,3.1rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[var(--color-bg)]">
              The most visible documented commissions come first.
            </h2>
          </div>
        </div>
      </section>

      <div>
        {prominentProjects.map((project, index) => {
          const galleryImages = [project.coverImage, ...project.images];
          const isReversed = index % 2 === 1;
          const sectionTone = index % 2 === 0 ? "bg-[var(--color-bg)]" : "bg-[rgba(27,58,45,0.035)]";

          return (
            <section
              key={project.id}
              className={`relative overflow-hidden border-b border-[rgba(191,160,106,0.14)] px-5 py-8 sm:px-8 sm:py-10 lg:px-14 lg:py-11 ${sectionTone}`}
            >
              <div
                className={`mx-auto grid max-w-[1320px] grid-cols-1 gap-6 lg:gap-8 ${isReversed ? "lg:grid-cols-[minmax(0,0.48fr)_minmax(320px,0.52fr)]" : "lg:grid-cols-[minmax(320px,0.52fr)_minmax(0,0.48fr)]"} lg:items-center`}
              >
                <div className={isReversed ? "lg:order-2" : ""}>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
                    {index === 0 ? "Most Prestigious Project" : "Documented Featured Project"}
                  </div>
                  <h2 className="max-w-[15ch] pt-3 font-serif text-[clamp(1.6rem,3vw,2.55rem)] font-semibold leading-[1] tracking-[-0.045em] text-[var(--color-primary)]">
                    {project.title}
                  </h2>
                  <p className="max-w-[33rem] pt-3 text-sm leading-6 text-[var(--color-text)] sm:text-[15px] sm:leading-7">
                    {project.summary}
                  </p>

                  {project.note ? (
                    <div className="mt-5 inline-flex rounded-full border border-[rgba(191,160,106,0.32)] bg-[rgba(191,160,106,0.08)] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-primary)]">
                      {project.note}
                    </div>
                  ) : null}

                  <div className="pt-5">
                    <Link
                      href="/contact"
                      className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-ui)] border border-[rgba(191,160,106,0.48)] px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-primary)] transition-colors hover:bg-[rgba(191,160,106,0.1)]"
                    >
                      Request Similar Work
                    </Link>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[rgba(191,160,106,0.18)] pt-4 sm:grid-cols-2 xl:grid-cols-4">
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                        Client
                      </div>
                      <div className="pt-2 text-sm leading-6 text-[rgba(26,26,26,0.82)]">
                        {project.client ?? "Documented client record"}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                        Type
                      </div>
                      <div className="pt-2 text-sm leading-6 text-[rgba(26,26,26,0.82)]">{project.type}</div>
                    </div>
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                        Scope / Consultant
                      </div>
                      <div className="pt-2 text-sm leading-6 text-[rgba(26,26,26,0.82)]">
                        {project.scope ?? project.consultant ?? project.contractor ?? project.finish}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                        Location
                      </div>
                      <div className="pt-2 text-sm leading-6 text-[rgba(26,26,26,0.82)]">{project.location}</div>
                    </div>
                  </div>
                </div>

                <div className={`${isReversed ? "lg:order-1" : ""} w-full lg:justify-self-end`}>
                  <ProjectShowcaseGallery
                    projectId={project.id}
                    projectTitle={project.title}
                    images={galleryImages}
                  />
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <section className="border-b border-[rgba(191,160,106,0.18)] bg-[var(--color-primary)] px-5 py-8 sm:px-8 sm:py-10 lg:px-14 lg:py-12">
        <div className="mx-auto max-w-[1320px]">
          <div className="max-w-[48rem]">
            <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
              Additional Documented Projects
            </div>
            <h2 className="pt-4 font-serif text-[clamp(1.9rem,3.6vw,3.1rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[var(--color-bg)]">
              Additional Documented Projects
            </h2>
            <p className="pt-4 text-sm leading-7 text-[rgba(244,240,232,0.84)] sm:text-base sm:leading-8">
              77 Documented Projects — 1990 to Present
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 py-10 sm:px-8 sm:py-12 lg:px-14 lg:py-16">
        <div className="mx-auto max-w-[1320px]">
          <p className="pb-5 text-sm leading-7 text-[rgba(26,26,26,0.72)] sm:text-[15px] sm:leading-7">
            All projects listed below were completed by Al Khazna Carpentry&apos;s team of craftsmen in Abu Dhabi and
            the UAE between 1990 and 2026.
          </p>
          <div className="overflow-hidden rounded-[28px] border border-[rgba(191,160,106,0.22)]">
            <div className="hidden grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)_minmax(0,1fr)_180px] gap-6 bg-[rgba(27,58,45,0.06)] px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--color-primary)] md:grid">
              <div>Project Name</div>
              <div>Location</div>
              <div>Client</div>
              <div>Year</div>
            </div>

            <div>
              {documentedRows.map((row, index) => (
                <div
                  key={`${row.year}-${row.title}`}
                  className={`grid gap-3 border-t border-[rgba(191,160,106,0.14)] px-5 py-4 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)_minmax(0,1fr)_180px] md:gap-6 md:px-6 ${index % 2 === 0 ? "bg-white/60" : "bg-[rgba(27,58,45,0.02)]"}`}
                >
                  <div>
                    <div className="font-serif text-[1.02rem] font-semibold tracking-[-0.02em] text-[var(--color-primary)]">
                      {row.title}
                    </div>
                  </div>
                  <div className="text-sm leading-6 text-[rgba(26,26,26,0.74)]">{row.location}</div>
                  <div className="text-sm leading-6 text-[rgba(26,26,26,0.74)]">{row.client}</div>
                  <div className="text-sm leading-6 text-[rgba(26,26,26,0.82)]">{row.year}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
