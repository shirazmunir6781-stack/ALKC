import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/content/services";

export function ServiceCard({ service }: { service: Service }) {
  const previewImage = service.previewImage ?? service.heroImage;
  const imagePositionClass = service.slug === "pergolas" ? "object-top" : "object-center";

  return (
    <Link
      href={`/services#${service.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-ui)+14px)] border border-[color-mix(in_srgb,var(--color-accent)_30%,white)] bg-[color-mix(in_srgb,white_94%,var(--color-bg))] shadow-[0_30px_90px_-48px_rgba(27,58,45,0.4)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_34px_96px_-44px_rgba(27,58,45,0.46)]"
    >
      <div className="relative overflow-hidden">
        <div className="absolute inset-x-0 bottom-0 z-10 bg-[linear-gradient(180deg,transparent,rgba(0,0,0,0.66))] p-5">
          <div className="font-serif text-[1.65rem] font-semibold tracking-tight text-white sm:text-3xl">{service.title}</div>
        </div>
        <div className="relative aspect-[4/5] w-full min-h-[360px]">
          <Image
            src={previewImage}
            alt={service.seoDescription}
            fill
            className={`object-cover ${imagePositionClass} transition-transform duration-500 group-hover:scale-[1.04]`}
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-8 p-7 sm:p-8">
        <div className="space-y-4">
          <div className="text-base leading-8 text-[color-mix(in_srgb,var(--color-text)_80%,transparent)]">
            {service.shortDescription}
          </div>
          <div className="h-px w-16 bg-[color-mix(in_srgb,var(--color-accent)_60%,transparent)]" />
        </div>

        <div className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[color-mix(in_srgb,var(--color-primary)_78%,transparent)]">
          Explore Services
        </div>
      </div>
    </Link>
  );
}
