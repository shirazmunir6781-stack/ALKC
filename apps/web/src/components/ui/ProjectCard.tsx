import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";

export function ProjectCard({ project }: { project: Project }) {
  const supportingImages = project.images.filter((image) => image !== project.coverImage).slice(0, 2);

  return (
    <Link
      href="/projects"
      className="group flex h-full flex-col rounded-[28px] border border-[color-mix(in_srgb,var(--color-accent)_30%,transparent)] bg-[linear-gradient(180deg,color-mix(in_srgb,white_92%,var(--color-bg)),color-mix(in_srgb,var(--color-bg)_96%,white))] p-4 shadow-[0_24px_70px_-48px_rgba(27,58,45,0.45)] transition-transform duration-300 hover:-translate-y-1 sm:p-5"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[color-mix(in_srgb,var(--color-primary)_72%,transparent)]">
          Featured Project
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-[22px] bg-[color-mix(in_srgb,var(--color-primary)_8%,white)]">
          <Image
            src={project.coverImage}
            alt={`${project.title} — Al Khazna Carpentry, Abu Dhabi UAE, featured view`}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            sizes="(max-width: 640px) 88vw, (max-width: 1024px) 40vw, 20vw"
          />
        </div>
        {supportingImages.map((image, imageIndex) => (
          <div
            key={`${project.id}-support-${imageIndex}`}
            className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-[color-mix(in_srgb,var(--color-primary)_8%,white)]"
          >
            <Image
              src={image}
              alt={`${project.title} — Al Khazna Carpentry, Abu Dhabi UAE, view ${imageIndex + 2}`}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              sizes="(max-width: 640px) 44vw, (max-width: 1024px) 20vw, 10vw"
            />
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-1 flex-col">
        <div className="flex items-center gap-3 border-b border-[color-mix(in_srgb,var(--color-accent)_20%,transparent)] pb-3">
          <div className="h-9 w-px bg-[color-mix(in_srgb,var(--color-accent)_72%,transparent)]" />
          <div>
            <div className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[var(--color-accent)]">
              Location
            </div>
            <div className="pt-1 font-serif text-[1.02rem] font-semibold leading-6 tracking-[-0.02em] text-[color-mix(in_srgb,var(--color-primary)_88%,transparent)]">
              {project.location}
            </div>
          </div>
        </div>

        <div className="pt-3 font-serif text-xl font-semibold tracking-tight text-[var(--color-primary)] sm:text-[1.65rem]">
          {project.title}
        </div>

        <div className="pt-3 text-sm leading-7 text-[color-mix(in_srgb,var(--color-text)_82%,transparent)]">
          {project.summary}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[color-mix(in_srgb,var(--color-accent)_22%,transparent)] pt-4">
          <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[color-mix(in_srgb,var(--color-primary)_72%,transparent)]">
            Project Gallery
          </div>
          <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-primary)] opacity-85 group-hover:opacity-100">
            View project
          </div>
        </div>
      </div>
    </Link>
  );
}
