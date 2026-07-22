import Image from "next/image";
import Link from "next/link";

import { JsonLd } from "@/components/seo/JsonLd";
import { GalleryFilter } from "@/components/sections/GalleryFilter";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { getGalleryCategories, getGalleryImages } from "@/lib/data/repositories/gallery";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";

export const metadata = buildPageMetadata({
  title: "Carpentry Work Gallery UAE | Al Khazna Carpentry",
  description:
    "Real completed projects by Al Khazna Carpentry across the UAE. Custom doors, pergolas, kitchens, wardrobes, majlis, wall cladding & more.",
  pathname: "/gallery",
});

export default async function GalleryPage() {
  const categories = getGalleryCategories();
  const images = await getGalleryImages();
  const heroImage = images[0];
  const supportingImage = images[1];
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", pathname: "/" },
    { name: "Gallery", pathname: "/gallery" },
  ]);

  return (
    <div className="bg-[var(--color-bg)]">
      <JsonLd data={breadcrumbSchema} />
      <section className="relative isolate overflow-hidden border-b border-[rgba(191,160,106,0.18)] px-5 py-10 sm:px-8 sm:py-14 lg:px-14 lg:py-16">
        <RevealOnScroll className="mx-auto grid max-w-[1320px] grid-cols-1 gap-7 lg:grid-cols-[minmax(0,0.54fr)_minmax(0,0.46fr)] lg:items-center lg:gap-10">
          <div className="hidden gap-4 sm:grid sm:grid-cols-[minmax(0,1fr)_180px] sm:items-end lg:gap-5">
            <div className="relative overflow-hidden rounded-[28px] border border-[rgba(191,160,106,0.24)] bg-[rgba(27,58,45,0.08)]">
              <div className="relative h-[300px] sm:h-[380px] lg:h-[480px]">
                <Image
                  src={heroImage?.src ?? "/images/gallery/wooden-doors/01.webp"}
                  alt={heroImage?.alt ?? "Custom wooden door by Al Khazna Carpentry Abu Dhabi 1"}
                  fill
                  priority
                  className="rounded-[28px] object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 68vw, 44vw"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(27,58,45,0.03),rgba(27,58,45,0.34))]" />
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <div className="max-w-[20rem] text-[10px] font-semibold uppercase tracking-[0.22em] text-[rgba(244,240,232,0.78)]">
                    Material, finish, and room context
                  </div>
                  <div className="pt-3 font-serif text-[clamp(1.8rem,3.3vw,2.7rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-[var(--color-bg)]">
                    A quieter way to browse the work.
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="relative overflow-hidden rounded-[24px] border border-[rgba(191,160,106,0.24)] bg-[rgba(27,58,45,0.08)]">
                <div className="relative h-[160px] sm:h-[190px] lg:h-[212px]">
                  <Image
                    src={supportingImage?.src ?? heroImage?.src ?? "/images/gallery/wooden-doors/02.webp"}
                    alt={supportingImage?.alt ?? heroImage?.alt ?? "Custom wooden door by Al Khazna Carpentry Abu Dhabi 2"}
                    fill
                    className="rounded-[24px] object-cover"
                    sizes="(max-width: 640px) 100vw, 180px"
                  />
                </div>
              </div>
              <div className="rounded-[24px] border border-[rgba(191,160,106,0.24)] bg-[var(--color-primary)] p-5 text-[var(--color-bg)] sm:p-6">
                <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                  Archive
                </div>
                <div className="pt-4 font-serif text-[1.65rem] leading-[1.05] tracking-[-0.04em]">
                  {images.length} images across {categories.length - 1} categories.
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-[42rem] lg:justify-self-end">
            <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
              Gallery
            </div>
            <h1 className="pt-5 font-serif text-[clamp(2.45rem,5.6vw,4.7rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-[var(--color-primary)]">
              Our Carpentry Work in Abu Dhabi —
              <span className="block italic text-[rgba(27,58,45,0.82)]">Browse the Gallery.</span>
            </h1>
            <p className="max-w-[33rem] pt-5 text-sm leading-7 text-[var(--color-text)] sm:text-[15px] sm:leading-7">
              The gallery keeps the same tone as the services and projects pages, but with a more image-led rhythm. It
              stays minimal, lets the work breathe, and keeps each image visible without forcing it into a crop that
              does not suit the piece.
            </p>
            <p className="max-w-[33rem] pt-3 text-sm leading-7 text-[var(--color-text)] sm:text-[15px] sm:leading-7">
              Featuring custom woodwork completed across Abu Dhabi, Musaffah, Khalifa City, Muhammad Bin Zayed City,
              and the wider UAE, with installations extending into carpentry Ajman and carpentry Ras Al Khaimah
              enquiries as well.
            </p>
            <div className="mt-7 h-px w-[120px] bg-[var(--color-accent)]" />
            <div className="flex flex-col gap-3 pt-8 sm:flex-row">
              <Link
                href="/projects"
                className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-ui)] bg-[var(--color-primary)] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-accent)] transition-colors hover:bg-[rgba(27,58,45,0.92)]"
              >
                View Projects
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-ui)] border border-[rgba(191,160,106,0.52)] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-primary)] transition-colors hover:bg-[rgba(191,160,106,0.1)]"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      <div className="px-5 py-10 sm:px-8 sm:py-12 lg:px-14 lg:py-14">
        <GalleryFilter categories={categories} images={images} />
      </div>
    </div>
  );
}
