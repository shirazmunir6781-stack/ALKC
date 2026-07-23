import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedProjects } from "@/lib/data/repositories/projects";

export async function FeaturedProjects() {
  const projects = (await getFeaturedProjects()).slice(0, 2);

  return (
    <section className="relative -my-px overflow-hidden bg-[var(--color-bg)]">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="rounded-[32px] bg-[linear-gradient(180deg,color-mix(in_srgb,var(--color-bg)_94%,white),var(--color-bg))] p-5 sm:p-7 lg:p-8">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
            <div className="space-y-6 lg:sticky lg:top-24">
              <SectionHeading
                eyebrow="Projects"
                title="Selected work from embassy and villa commissions"
                description="Featured ALKC commissions spanning international government furniture for the UAE Embassy in Washington DC and full villa joinery and fit-out in Abu Dhabi."
              />

              <div className="rounded-[24px] border border-[color-mix(in_srgb,var(--color-accent)_26%,transparent)] bg-[color-mix(in_srgb,var(--color-bg)_82%,white)] p-5">
                <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-primary)]">
                  Project Mix
                </div>
                <p className="pt-3 text-sm leading-7 text-[color-mix(in_srgb,var(--color-text)_80%,transparent)]">
                  Current featured work includes the UAE Embassy commission in Washington DC and Villa Qais Musa
                  Sultan Al Junaibi in Abu Dhabi.
                </p>
              </div>
            </div>

            <div className="grid gap-6 xl:grid-cols-2 xl:items-stretch">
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
