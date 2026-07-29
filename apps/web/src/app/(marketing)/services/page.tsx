import Image from "next/image";
import Link from "next/link";

import { AlkcLogoMark } from "@/components/brand/AlkcLogoMark";
import { JsonLd } from "@/components/seo/JsonLd";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { getServices } from "@/lib/data/repositories/services";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema, buildServiceSchemas } from "@/lib/seo/schema";

export const metadata = buildPageMetadata({
  title: "Carpentry Services UAE | Al Khazna Custom Woodwork",
  description:
    "Full carpentry services across the UAE — wooden doors, pergolas, kitchen cabinets, wardrobes, TV walls, majlis, wall cladding, office furniture & conference tables. Based in Abu Dhabi.",
  pathname: "/services",
});

const serviceDetails = {
  "wooden-doors": {
    eyebrow: "Entry & Threshold",
    statement: "Doors that feel considered before they ever open.",
    notes: ["Solid timber presence", "Balanced detailing", "Built for daily use"],
    imagePosition: "center 46%",
  },
  pergolas: {
    eyebrow: "Outdoor Living",
    statement: "Shade structures shaped for climate, proportion, and endurance.",
    notes: ["Sun-aware planning", "Clean structural rhythm", "Outdoor-ready finishes"],
    imagePosition: "center 54%",
  },
  cabinets: {
    eyebrow: "Interior Storage",
    statement: "Cabinetry resolved around layout, use, and finish quality.",
    notes: ["Efficient interior planning", "Refined joins", "Premium finish control"],
    imagePosition: "center 78%",
  },
  wardrobes: {
    eyebrow: "Fitted Joinery",
    statement: "Wardrobes tailored to how the room is used every day.",
    notes: ["Built-in precision", "Storage-first planning", "Quiet visual order"],
    imagePosition: "center 38%",
  },
  "tv-walls": {
    eyebrow: "Statement Joinery",
    statement: "TV walls that hold technology without letting it dominate the room.",
    notes: ["Integrated storage", "Material contrast", "Clean sightlines"],
    imagePosition: "center 56%",
  },
  majlis: {
    eyebrow: "Hospitality Craft",
    statement: "Majlis woodwork built for comfort, scale, and presence.",
    notes: ["Room-led composition", "Tailored seating surrounds", "Elevated detailing"],
    imagePosition: "center 80%",
  },
  "wall-cladding": {
    eyebrow: "Surface & Atmosphere",
    statement: "Cladding that adds warmth, rhythm, and architectural depth.",
    notes: ["Textural continuity", "Large-surface precision", "Calm material character"],
    imagePosition: "center 48%",
  },
  "meeting-tables": {
    eyebrow: "Boardroom Signatures",
    statement: "Meeting tables designed to anchor conversation with weight and clarity.",
    notes: ["Large-format composition", "Premium edge detailing", "Built for presence"],
    imagePosition: "center 52%",
  },
  "office-furniture": {
    eyebrow: "Commercial Interiors",
    statement: "Office furniture planned around workflow, presence, and long-term daily use.",
    notes: ["Executive room detailing", "Reception-ready finishes", "Commercial durability"],
    imagePosition: "center 50%",
  },
} as const;

export default async function ServicesPage() {
  const services = await getServices();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", pathname: "/" },
    { name: "Services", pathname: "/services" },
  ]);
  const serviceSchemas = buildServiceSchemas(services);

  return (
    <div className="bg-[var(--color-bg)]">
      <JsonLd data={[breadcrumbSchema, ...serviceSchemas]} />
      <section className="relative isolate overflow-hidden border-b border-[rgba(191,160,106,0.18)] px-5 py-10 sm:px-8 sm:py-14 lg:px-14 lg:py-16">
        <RevealOnScroll className="mx-auto grid max-w-[1320px] grid-cols-1 gap-7 lg:grid-cols-[minmax(0,0.5fr)_minmax(0,0.5fr)] lg:items-end lg:gap-10">
          <div className="max-w-[44rem]">
            <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
              Services
            </div>
            <h1 className="pt-5 font-serif text-[clamp(2.55rem,6vw,4.9rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-[var(--color-primary)]">
              Custom Woodwork Built for Your Space, Abu Dhabi.
            </h1>
            <p className="max-w-[35rem] pt-5 text-sm leading-7 text-[var(--color-text)] sm:text-[15px] sm:leading-7">
              Every ALKC service begins the same way: with the space, the use, and the finish standard it needs to
              meet. The language stays consistent with the About page, but the page rhythm is slower, more architectural,
              and shaped around each category with its own presence across the UAE, from Abu Dhabi homes to carpentry
              Dubai and carpentry Sharjah commissions.
            </p>

            <div className="mt-7 h-px w-[120px] bg-[var(--color-accent)]" />
            <div className="flex flex-col gap-3 pt-8 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-ui)] bg-[var(--color-primary)] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-accent)] transition-colors hover:bg-[rgba(27,58,45,0.92)]"
              >
                Get In Touch
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-ui)] border border-[rgba(191,160,106,0.52)] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-primary)] transition-colors hover:bg-[rgba(191,160,106,0.1)]"
              >
                Request A Quote
              </Link>
            </div>
            <p className="max-w-[35rem] pt-4 text-sm leading-7 text-[rgba(26,26,26,0.72)] sm:text-[15px] sm:leading-7">
              If you want to review finished examples before enquiring,{" "}
              <Link href="/gallery" className="underline decoration-[rgba(191,160,106,0.5)] underline-offset-4">
                view our gallery
              </Link>{" "}
              to see completed joinery UAE work across villas, offices, and majlis spaces.
            </p>
          </div>

          <div className="hidden gap-4 sm:grid sm:grid-cols-[minmax(0,1fr)_180px] sm:items-end lg:gap-5">
            <div className="relative overflow-hidden rounded-[28px] border border-[rgba(191,160,106,0.24)] bg-[rgba(27,58,45,0.08)]">
              <div className="relative h-[320px] sm:h-[390px] lg:h-[500px]">
                <Image
                  src="/images/services/meeting-tables/cover.webp"
                  alt="Meeting Tables by Al Khazna Carpentry, Musaffah Abu Dhabi"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 70vw, 42vw"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(27,58,45,0.02),rgba(27,58,45,0.4))]" />
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
                  <div className="max-w-[20rem] text-[10px] font-semibold uppercase tracking-[0.22em] text-[rgba(244,240,232,0.75)]">
                    Editorial service overview
                  </div>
                  <div className="pt-3 font-serif text-[clamp(1.85rem,3.4vw,2.8rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-[var(--color-bg)]">
                    Craft categories, each with its own visual rhythm.
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[24px] border border-[rgba(191,160,106,0.24)] bg-[rgba(27,58,45,0.04)] p-5 sm:p-6">
                <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                  How We Work
                </div>
                <div className="pt-4 text-sm leading-7 text-[var(--color-text)]">
                  Materials, proportions, and finish are discussed before fabrication begins.
                </div>
              </div>
              <div className="rounded-[24px] border border-[rgba(191,160,106,0.24)] bg-[var(--color-primary)] p-5 text-[var(--color-bg)] sm:p-6">
                <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                  Scope
                </div>
                <div className="pt-4 font-serif text-[1.7rem] leading-[1.05] tracking-[-0.04em]">
                  Doors, pergolas, wardrobes, majlis, cladding, and more.
                </div>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      <section className="relative isolate overflow-hidden bg-[var(--color-primary)] px-5 py-12 text-[var(--color-bg)] sm:px-8 sm:py-14 lg:px-14 lg:py-16">
        <div className="pointer-events-none absolute left-[-10%] top-1/2 hidden w-[32vw] min-w-[220px] -translate-y-1/2 lg:block">
          <AlkcLogoMark className="h-auto w-full text-[rgba(244,240,232,0.05)]" />
        </div>

        <RevealOnScroll className="mx-auto grid max-w-[1320px] grid-cols-1 gap-8 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:items-end">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
              The Standard
            </div>
            <h2 className="max-w-[12ch] pt-4 font-serif text-[clamp(2rem,4vw,3.3rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[var(--color-bg)]">
              Our Standard Across Every Carpentry Service in the UAE.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              "Workshop-first planning, not template-first selling.",
              "Measured detailing that responds to use, scale, and finish.",
              "Installation-ready work that feels resolved in the room.",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[24px] border border-[rgba(191,160,106,0.26)] bg-[rgba(244,240,232,0.04)] p-5 text-sm leading-7 text-[rgba(244,240,232,0.84)]"
              >
                {item}
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </section>

      <div>
        {services.map((service, index) => {
          const detail = serviceDetails[service.slug];
          const isReversed = index % 2 === 1;
          const sectionTone =
            index % 2 === 0 ? "bg-[var(--color-bg)]" : "bg-[rgba(27,58,45,0.035)]";

          return (
            <section
              key={service.slug}
              id={service.slug}
              className={`relative overflow-hidden border-b border-[rgba(191,160,106,0.14)] px-5 py-10 sm:px-8 sm:py-12 lg:px-14 lg:py-14 ${sectionTone}`}
            >
              <RevealOnScroll
                className={`mx-auto grid max-w-[1320px] grid-cols-1 gap-7 lg:gap-10 ${isReversed ? "lg:grid-cols-[minmax(0,0.5fr)_minmax(320px,0.5fr)]" : "lg:grid-cols-[minmax(320px,0.5fr)_minmax(0,0.5fr)]"} lg:items-center`}
              >
                <div className={isReversed ? "lg:order-2" : ""}>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
                    {detail.eyebrow}
                  </div>
                  <h2 className="max-w-[12ch] pt-3 font-serif text-[clamp(1.8rem,3.5vw,3rem)] font-semibold leading-[1] tracking-[-0.045em] text-[var(--color-primary)]">
                    {service.title}
                  </h2>
                  <p className="max-w-[28rem] pt-3 font-serif text-[1.05rem] italic leading-6 text-[rgba(27,58,45,0.78)] sm:text-[1.15rem] sm:leading-7">
                    {detail.statement}
                  </p>
                  <p className="max-w-[31rem] pt-4 text-sm leading-7 text-[var(--color-text)] sm:text-[15px] sm:leading-7">
                    {service.shortDescription} Each solution is developed to feel proportionate to the room, clear in
                    use, and strong in finish from fabrication through installation.
                  </p>

                  <div className="flex flex-col gap-3 pt-6 sm:flex-row">
                    <Link
                      href="/contact"
                      className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-ui)] bg-[var(--color-primary)] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-accent)] transition-colors hover:bg-[rgba(27,58,45,0.92)]"
                    >
                      Discuss This Service
                    </Link>
                    <Link
                      href="/contact"
                      className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-ui)] border border-[rgba(191,160,106,0.48)] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-primary)] transition-colors hover:bg-[rgba(191,160,106,0.1)]"
                    >
                      Request Quote
                    </Link>
                  </div>
                </div>

                <div className={`${isReversed ? "lg:order-1" : ""} w-full`}>
                  <div className="relative w-full overflow-hidden rounded-[28px] border border-[rgba(191,160,106,0.24)] bg-[rgba(27,58,45,0.08)] shadow-[0_24px_60px_-44px_rgba(27,58,45,0.35)]">
                    <div className="relative h-[260px] w-full sm:h-[320px] lg:h-[380px] xl:h-[420px]">
                      <Image
                        src={service.heroImage}
                        alt={service.seoDescription}
                        fill
                        className="object-cover"
                        style={{ objectPosition: detail.imagePosition }}
                        sizes="(max-width: 1024px) 100vw, 480px"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(27,58,45,0.04),rgba(27,58,45,0.16))]" />
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            </section>
          );
        })}
      </div>

      <section className="px-5 py-14 sm:px-8 sm:py-16 lg:px-14 lg:py-20">
        <RevealOnScroll className="mx-auto max-w-[1320px] border-t border-[rgba(191,160,106,0.22)] pt-10 lg:pt-14">
          <div className="relative w-full overflow-hidden rounded-[30px] border border-[rgba(191,160,106,0.26)] bg-[linear-gradient(180deg,rgba(27,58,45,0.04),rgba(27,58,45,0.075))] px-6 py-10 text-center shadow-[0_32px_100px_-58px_rgba(27,58,45,0.34)] sm:px-8 sm:py-12 lg:px-12 lg:py-14">
            <div className="relative mx-auto max-w-[42rem]">
              <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
                Continue The Project
              </div>
              <div className="mx-auto mt-5 h-px w-16 bg-[var(--color-accent)]" />
              <h2 className="mx-auto max-w-[13ch] pt-5 font-serif text-[clamp(2.1rem,4.4vw,4rem)] font-semibold leading-[0.98] tracking-[-0.05em] text-[var(--color-primary)]">
                Let the next conversation shape the right build.
              </h2>
              <p className="mx-auto max-w-[34rem] pt-5 text-sm leading-7 text-[var(--color-text)] sm:text-base sm:leading-8">
                Send your dimensions, references, or room photos and we will guide you toward the service, finish, and
                detailing that best fits the space.
              </p>

              <div className="mx-auto mt-8 grid w-full max-w-[30rem] gap-3 sm:grid-cols-2">
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-[var(--radius-ui)] bg-[var(--color-primary)] px-5 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-accent)] transition-colors hover:bg-[rgba(27,58,45,0.92)]"
                >
                  Contact Our Team
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-[var(--radius-ui)] border border-[rgba(191,160,106,0.48)] bg-[rgba(244,240,232,0.55)] px-5 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-primary)] transition-colors hover:bg-[rgba(191,160,106,0.12)]"
                >
                  Request A Quote
                </Link>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      <section className="px-5 pb-10 sm:px-8 sm:pb-12 lg:px-14 lg:pb-14">
        <div className="mx-auto max-w-[880px] text-center text-[13px] leading-6 text-[#6B6B6B]">
          Al Khazna Carpentry provides custom woodwork and carpentry services across all UAE emirates including Abu
          Dhabi, Dubai, Sharjah, Ajman, Ras Al Khaimah, Fujairah, and Al Ain. All work is designed, fabricated, and
          installed by our team from our Musaffah workshop.
        </div>
      </section>
    </div>
  );
}
