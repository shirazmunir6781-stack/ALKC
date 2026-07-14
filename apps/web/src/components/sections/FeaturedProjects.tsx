import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedProjects } from "@/lib/data/repositories/projects";

export function FeaturedProjects() {
  const projects = getFeaturedProjects().slice(0, 2);

  return (
    <section className="relative -my-px overflow-hidden bg-[var(--color-bg)]">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="rounded-[32px] bg-[linear-gradient(180deg,color-mix(in_srgb,white_92%,var(--color-bg)),color-mix(in_srgb,var(--color-bg)_97%,white))] p-5 shadow-[0_34px_100px_-62px_rgba(27,58,45,0.42)] sm:p-8 lg:p-10">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
            <div className="space-y-6 lg:sticky lg:top-24">
              <SectionHeading
                eyebrow="Projects"
                title="Selected work from homes, majlis, and commercial spaces"
                description="A small selection of ALKC projects across Abu Dhabi, from entrance doors and pergolas to TV walls and signature meeting tables, presented in the same calm, premium language as the rest of the site."
              />

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <div className="rounded-[24px] border border-[color-mix(in_srgb,var(--color-accent)_26%,transparent)] bg-[color-mix(in_srgb,var(--color-bg)_82%,white)] p-5">
                  <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-primary)]">
                    Project Mix
                  </div>
                  <p className="pt-3 text-sm leading-7 text-[color-mix(in_srgb,var(--color-text)_80%,transparent)]">
                    Current featured work includes entrance doors, pergolas, TV wall joinery, and signature meeting
                    tables for homes, majlis settings, and commercial interiors in Abu Dhabi.
                  </p>
                </div>

                <div className="rounded-[24px] border border-[color-mix(in_srgb,var(--color-accent)_26%,transparent)] bg-[color-mix(in_srgb,var(--color-bg)_82%,white)] p-5">
                  <div className="text-3xl font-serif font-semibold tracking-tight text-[var(--color-primary)]">
                    {projects.length}
                  </div>
                  <div className="pt-2 text-xs font-semibold tracking-[0.18em] uppercase text-[color-mix(in_srgb,var(--color-primary)_72%,transparent)]">
                    Featured Builds
                  </div>
                  <p className="pt-3 text-sm leading-7 text-[color-mix(in_srgb,var(--color-text)_78%,transparent)]">
                    These {projects.length} featured cards are pulled from the same shared project data as the main
                    projects page, so locations, titles, and summaries stay aligned across the site.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-6 xl:grid-cols-2 xl:items-start">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
