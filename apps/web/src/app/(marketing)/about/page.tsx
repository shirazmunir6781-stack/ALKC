import Image from "next/image";
import Link from "next/link";

import { JsonLd } from "@/components/seo/JsonLd";
import { AlkcLogoMark } from "@/components/brand/AlkcLogoMark";
import { AboutHeroSection } from "@/components/sections/AboutHeroSection";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { getSite } from "@/lib/data/repositories/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";

export const metadata = buildPageMetadata({
  title: "About Al Khazna Carpentry | 35+ Years in UAE",
  description:
    "The story behind Al Khazna Carpentry — operating across the UAE since 1990 from our 8,400 sq.ft Musaffah workshop. 18 craftsmen. 400+ projects. Government commissions.",
  pathname: "/about",
});

const galleryMoments = [
  {
    src: "/images/workshop/alkc-workshop-interior.webp",
    alt: "Al Khazna Carpentry workshop interior — Musaffah Abu Dhabi",
    title: "The Workshop Floor",
    note: "Where fabrication, fitting, and finishing come together.",
  },
  {
    src: "/images/workshop/alkc-wood-selection.webp",
    alt: "Al Khazna Carpentry wood selection area — Musaffah Abu Dhabi",
    title: "Material Selection",
    note: "Timber, tone, and finish are chosen with the room in mind.",
  },
  {
    src: "/images/projects/signature-meeting-table/cover.webp",
    alt: "Conference table Abu Dhabi — Al Khazna Carpentry",
    title: "Final Delivery",
    note: "Craft leaves the workshop only when the finish feels complete.",
  },
];

const founderFacts = [
  "35+ years shaping custom carpentry in Abu Dhabi",
  "Based in Musaffah, where workshop culture still matters",
  "Known for bespoke woodwork, fitted interiors, and careful finishing",
];

export default function AboutPage() {
  const site = getSite();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", pathname: "/" },
    { name: "About Us", pathname: "/about" },
  ]);
  const founderNote =
    site.owner.note === "Owner note to be provided."
      ? "For more than three decades, Nazir Ahmed has led ALKC with a workshop-first mindset: fewer promises, better making, and a finish that only leaves the studio when it feels resolved."
      : site.owner.note;

  return (
    <div className="bg-[var(--color-bg)]">
      <JsonLd data={breadcrumbSchema} />
      <AboutHeroSection />
      <main className="overflow-hidden">
        <section className="bg-[var(--color-bg)] px-5 py-10 sm:px-8 sm:py-12 lg:px-14 lg:py-14">
          <RevealOnScroll className="mx-auto grid max-w-[1320px] grid-cols-1 gap-5 lg:grid-cols-[minmax(280px,0.38fr)_minmax(0,0.62fr)] lg:items-stretch">
            <div className="overflow-hidden rounded-[28px] bg-[var(--color-primary)] p-6 text-[var(--color-bg)] sm:p-7 lg:p-8">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
                  Visit The Workshop
                </div>
                <h2 className="max-w-[12ch] pt-4 font-serif text-[clamp(1.75rem,3.6vw,2.6rem)] font-semibold leading-[1.04] tracking-[-0.04em] text-[var(--color-bg)]">
                  Find us in Musaffah.
                </h2>
                <p className="max-w-[24rem] pt-4 text-sm leading-6 text-[rgba(244,240,232,0.82)] sm:text-[15px] sm:leading-7">
                  Visit the ALKC workshop and storefront in Musaffah, Abu Dhabi. This is where materials are reviewed,
                  details are discussed, and projects begin with a conversation grounded in the space itself.
                </p>

                <div className="mt-7 space-y-4 border-t border-[rgba(191,160,106,0.28)] pt-5">
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                      Address
                    </div>
                    <div className="pt-2 text-sm leading-6 text-[rgba(244,240,232,0.84)]">
                      {site.location.addressLine}
                      <br />
                      {site.location.cityCountry}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                      Hours
                    </div>
                    <div className="pt-2 text-sm leading-6 text-[rgba(244,240,232,0.84)]">{site.contact.hours}</div>
                  </div>
                </div>

                <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Link
                    href={site.contact.mapsUrl}
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-[var(--radius-ui)] bg-[var(--color-accent)] px-4 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-primary)] transition-colors hover:bg-[#ccb27f]"
                  >
                    Open In Google Maps
                  </Link>
                  <Link
                    href={site.contact.whatsappUrl}
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-[var(--radius-ui)] border border-[rgba(191,160,106,0.42)] px-4 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-bg)] transition-colors hover:bg-[rgba(244,240,232,0.08)]"
                  >
                    WhatsApp The Workshop
                  </Link>
                </div>
              </div>
            </div>

            <div className="relative min-h-[260px] overflow-hidden rounded-[28px] bg-[rgba(27,58,45,0.08)] sm:min-h-[320px] lg:min-h-[100%]">
              <iframe
                title="ALKC business location on Google Maps"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3634.144707899896!2d54.50317538566412!3d24.376268908392156!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5e41268a93f225%3A0x6c3dcd15392d58a8!2sAl%20Khazna%20Carpentry!5e0!3m2!1sen!2s!4v1783022369292!5m2!1sen!2s"
                className="absolute inset-0 h-full w-full"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[rgba(191,160,106,0.22)]" />
            </div>
          </RevealOnScroll>
        </section>

        <section className="relative isolate overflow-hidden bg-[var(--color-primary)] px-5 py-14 text-[var(--color-bg)] sm:px-8 sm:py-16 lg:px-14 lg:py-20">
          <div className="pointer-events-none absolute right-[-8%] top-1/2 hidden w-[34vw] min-w-[240px] -translate-y-1/2 lg:block xl:right-[-4%] xl:w-[30vw]">
            <AlkcLogoMark className="h-auto w-full text-[rgba(244,240,232,0.05)]" />
          </div>

          <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-8 lg:grid-cols-[minmax(260px,0.34fr)_minmax(0,0.66fr)] lg:items-start">
            <RevealOnScroll className="lg:sticky lg:top-28">
              <div className="relative overflow-hidden rounded-[28px] border border-[rgba(191,160,106,0.28)]">
                <div className="relative h-[360px] bg-[linear-gradient(135deg,rgba(244,240,232,0.12),rgba(191,160,106,0.1))] sm:h-[420px] lg:h-[430px]">
                  <Image
                    src="/images/workshop/alkc-founder-portrait.webp"
                    alt="Nazir Ahmed — Founder, Al Khazna Carpentry Abu Dhabi"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 100vw, 34vw"
                  />
                </div>
              </div>
            </RevealOnScroll>

            <div className="space-y-8">
              <RevealOnScroll>
                <div className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)] sm:text-[10px]">
                  Founder Perspective
                </div>
                <h2 className="pt-3 font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-[var(--color-bg)]">
                  Nazir Ahmed
                </h2>
                <div className="pt-2 text-[11px] uppercase tracking-[0.12em] text-[rgba(244,240,232,0.72)] sm:text-xs">
                  Founder &amp; Master Craftsman
                </div>
              </RevealOnScroll>

              <RevealOnScroll className="grid gap-8 lg:grid-cols-[minmax(0,0.62fr)_minmax(0,0.38fr)]">
                <div>
                  <div className="font-serif text-[clamp(1.45rem,2.2vw,2rem)] leading-[1.18] tracking-[-0.025em] text-[var(--color-bg)]">
                    “The work should feel settled in the room, not added to it.”
                  </div>
                  <p className="max-w-[34rem] pt-5 text-sm leading-6 text-[rgba(244,240,232,0.82)] sm:text-[15px] sm:leading-7">
                    {founderNote}
                  </p>
                </div>

                <div className="border-t border-[rgba(191,160,106,0.34)] pt-6">
                  <div className="space-y-3 text-sm leading-6 text-[rgba(244,240,232,0.82)] sm:text-[15px]">
                    {founderFacts.map((fact) => (
                      <div key={fact} className="flex gap-3">
                        <span className="text-[var(--color-accent)]">-</span>
                        <span>{fact}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </section>

        <section className="bg-[var(--color-bg)] px-5 py-12 sm:px-8 sm:py-14 lg:px-14 lg:py-16">
          <div className="mx-auto max-w-[1240px]">
            <RevealOnScroll className="grid gap-6 lg:grid-cols-[minmax(220px,0.28fr)_minmax(0,0.72fr)] lg:items-center">
              <div className="max-w-[260px]">
                <div className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)] sm:text-[10px]">
                  The Hands Behind It
                </div>
                <h2 className="pt-4 font-serif text-[clamp(1.9rem,3.5vw,2.8rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-[var(--color-primary)]">
                  Craft, held in smaller moments.
                </h2>
                <div className="mt-5 h-px w-14 bg-[var(--color-accent)]" />
                <p className="max-w-[22rem] pt-5 text-sm leading-6 text-[var(--color-text)] sm:text-[15px] sm:leading-7">
                  A compact view into the workshop: material, making, and final finish, arranged as a quieter editorial strip.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {galleryMoments.map((moment, index) => (
                  <RevealOnScroll
                    key={moment.src}
                    className="group relative overflow-hidden rounded-[24px] border border-[rgba(191,160,106,0.24)] bg-[rgba(27,58,45,0.04)]"
                    delayMs={index * 100}
                  >
                    <div className="relative aspect-[4/3] sm:aspect-[3/4] lg:aspect-[4/5]">
                      <Image
                        src={moment.src}
                        alt={moment.alt}
                        fill
                        className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 24vw"
                      />
                    </div>
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(27,58,45,0.02),rgba(27,58,45,0.72))]" />
                    <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      <div className="absolute inset-3 rounded-[20px] border border-[rgba(191,160,106,0.38)]" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                      <div className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)] sm:text-[10px]">
                        {moment.title}
                      </div>
                      <div className="pt-1.5 max-w-[18rem] text-xs leading-5 text-[rgba(244,240,232,0.88)] sm:text-sm sm:leading-6">
                        {moment.note}
                      </div>
                    </div>
                  </RevealOnScroll>
                ))}
              </div>
            </RevealOnScroll>
          </div>
        </section>

        <section className="bg-[var(--color-bg)] px-5 py-14 sm:px-8 sm:py-16 lg:px-14 lg:py-20">
          <RevealOnScroll className="mx-auto grid max-w-[1320px] grid-cols-1 gap-8 border-t border-[rgba(191,160,106,0.28)] pt-8 lg:grid-cols-[minmax(0,0.62fr)_minmax(280px,0.38fr)] lg:items-end lg:gap-10 lg:pt-10">
            <div className="max-w-[42rem]">
              <div className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)] sm:text-[10px]">
                Continue The Story
              </div>
              <h2 className="pt-5 font-serif text-[clamp(2rem,4vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.045em] text-[var(--color-primary)]">
                Thirty years of craft.
                <span className="block italic text-[rgba(27,58,45,0.84)]">
                  One conversation to start yours.
                </span>
              </h2>
              <p className="max-w-[34rem] pt-5 text-sm leading-7 text-[var(--color-text)] sm:text-base sm:leading-8">
                Reach out on WhatsApp for a direct conversation, or browse recent{" "}
                <Link href="/projects" className="underline decoration-[rgba(191,160,106,0.5)] underline-offset-4">
                  projects
                </Link>{" "}
                and the{" "}
                <Link href="/gallery" className="underline decoration-[rgba(191,160,106,0.5)] underline-offset-4">
                  gallery
                </Link>{" "}
                first if you want to understand the level of finish before starting.
              </p>
            </div>

            <div className="grid gap-3 bg-[rgba(244,240,232,0.55)] p-4 sm:p-5">
              <Link
                href={site.contact.whatsappUrl}
                className="inline-flex min-h-11 w-full items-center justify-center rounded-[var(--radius-ui)] bg-[var(--color-primary)] px-5 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-accent)] transition-colors hover:bg-[color-mix(in_srgb,var(--color-primary)_92%,white)]"
              >
                WhatsApp Us Now
              </Link>
              <Link
                href="/projects"
                className="inline-flex min-h-11 w-full items-center justify-center rounded-[var(--radius-ui)] border border-[var(--color-accent)] bg-transparent px-5 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-primary)] transition-colors hover:bg-[rgba(191,160,106,0.08)]"
              >
                View Our Work
              </Link>
              <div className="pt-2 text-[11px] leading-5 text-[var(--color-text)]">
                Musaffah workshop. Abu Dhabi projects. Custom carpentry built to last.
              </div>
            </div>
          </RevealOnScroll>
        </section>
      </main>
    </div>
  );
}
