import Image from "next/image";
import Link from "next/link";

import { JsonLd } from "@/components/seo/JsonLd";
import { QuoteRequestForm } from "@/components/sections/QuoteRequestForm";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { getSite } from "@/lib/data/repositories/site";
import { getServices } from "@/lib/data/repositories/services";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";

export const metadata = buildPageMetadata({
  title: "Contact Al Khazna Carpentry | Free Quote UAE",
  description:
    "Get a free carpentry quote anywhere in the UAE. Call, WhatsApp, or fill out our form. Al Khazna Carpentry — Musaffah, Abu Dhabi. Serving all emirates.",
  pathname: "/contact",
});

export default async function ContactPage() {
  const site = getSite();
  const services = await getServices();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", pathname: "/" },
    { name: "Contact", pathname: "/contact" },
  ]);

  return (
    <div className="bg-[var(--color-bg)] px-5 py-10 sm:px-8 sm:py-12 lg:px-14 lg:py-14">
      <JsonLd data={breadcrumbSchema} />
      <RevealOnScroll className="mx-auto grid max-w-[1320px] grid-cols-1 gap-7 lg:grid-cols-[minmax(280px,0.38fr)_minmax(0,0.62fr)] lg:gap-8">
        <div className="flex flex-col gap-5 lg:pr-6">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
              Contact
            </div>
            <h1 className="pt-4 font-serif text-[clamp(2rem,4.3vw,3.8rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[var(--color-primary)]">
              Start Your Carpentry Project in Abu Dhabi.
            </h1>
            <p className="max-w-[27rem] pt-3 text-sm leading-7 text-[var(--color-text)] sm:text-[15px] sm:leading-7">
              Send your dimensions, references, or room photos. We will come back with clear next steps and the right
              service direction without making the page feel heavier than it needs to.
            </p>
          </div>

          <div className="h-px w-16 bg-[var(--color-accent)]" />

          <div className="grid gap-4">
            <div className="rounded-[24px] border border-[rgba(191,160,106,0.26)] bg-[rgba(27,58,45,0.04)] px-5 py-4">
              <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Phone
              </div>
              <div className="pt-2 space-y-1 text-sm font-semibold text-[rgba(26,26,26,0.84)]">
                {site.contact.phones.map((p) => (
                  <div key={p}>{p}</div>
                ))}
              </div>
            </div>

            <div className="rounded-[24px] border border-[rgba(191,160,106,0.26)] bg-[rgba(27,58,45,0.04)] px-5 py-4">
              <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Email
              </div>
              <div className="pt-2 text-sm font-semibold text-[rgba(26,26,26,0.84)]">{site.contact.email}</div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="rounded-[24px] border border-[rgba(191,160,106,0.26)] bg-[rgba(27,58,45,0.04)] px-5 py-4">
                <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                  Hours
                </div>
                <div className="pt-2 text-sm font-semibold text-[rgba(26,26,26,0.84)]">{site.contact.hours}</div>
              </div>
              <div className="rounded-[24px] border border-[rgba(191,160,106,0.26)] bg-[rgba(27,58,45,0.04)] px-5 py-4">
                <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                  Location
                </div>
                <div className="pt-2 text-sm font-semibold text-[rgba(26,26,26,0.84)]">
                  {site.location.addressLine}
                  <br />
                  {site.location.cityCountry}
                </div>
                <div className="pt-3 text-xs leading-6 text-[rgba(26,26,26,0.72)]">
                  Centrally located in Musaffah Industrial Area, M-9, Abu Dhabi — accessible from the Musaffah Bridge
                  and Sheikh Zayed Bin Hamdan Al Nahyan Street.
                </div>
              </div>
            </div>
          </div>

          <div className="text-sm leading-7 text-[rgba(26,26,26,0.76)] sm:text-[15px]">
            We deliver and install across all UAE emirates. Whether your project is in Abu Dhabi, Dubai, Sharjah, or
            beyond — our team travels to site for measurement, delivery, and installation.
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <Link
              href={site.contact.whatsappUrl}
              className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-ui)] bg-[var(--color-primary)] px-5 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)] transition-colors hover:bg-[rgba(27,58,45,0.92)]"
            >
              WhatsApp Us
            </Link>
            <Link
              href={site.contact.mapsUrl}
              className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-ui)] border border-[rgba(191,160,106,0.48)] bg-[rgba(244,240,232,0.65)] px-5 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-primary)] transition-colors hover:bg-[rgba(191,160,106,0.1)]"
            >
              Open In Maps
            </Link>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-primary)]">
            <Link href="/services" className="transition-colors hover:text-[var(--color-accent)]">
              View our services
            </Link>
            <Link href="/gallery" className="transition-colors hover:text-[var(--color-accent)]">
              See our work
            </Link>
            <Link href="/faq" className="transition-colors hover:text-[var(--color-accent)]">
              Read our FAQ
            </Link>
          </div>
        </div>

        <div className="rounded-[30px] border border-[rgba(191,160,106,0.28)] bg-[linear-gradient(180deg,rgba(255,255,255,0.44),rgba(244,240,232,0.72))] px-6 py-6 sm:px-8 sm:py-7">
          <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
            Quote Form
          </div>
          <h2 className="pt-3 font-serif text-[clamp(1.8rem,3.4vw,2.7rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-[var(--color-primary)]">
            Share the project details.
          </h2>
          <p className="max-w-[34rem] pt-3 text-sm leading-7 text-[rgba(26,26,26,0.8)]">
            Keep it simple: dimensions, finish preference, service type, and optional photos.
          </p>
          <QuoteRequestForm services={services.map((s) => ({ slug: s.slug, title: s.title }))} />
        </div>
      </RevealOnScroll>

      <RevealOnScroll className="mx-auto mt-8 grid max-w-[1320px] grid-cols-1 gap-5 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:items-stretch">
        <div className="overflow-hidden rounded-[28px] border border-[rgba(191,160,106,0.26)] bg-[rgba(27,58,45,0.04)]">
          <div className="relative h-[220px] sm:h-[260px] lg:h-full lg:min-h-[300px]">
            <Image
              src="/images/workshop/alkc-musaffah-carpentry-storefront.webp"
              alt="Al Khazna Carpentry workshop storefront — Musaffah Abu Dhabi"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(27,58,45,0.04),rgba(27,58,45,0.36))]" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
              <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[rgba(244,240,232,0.72)]">
                Musaffah Workshop
              </div>
              <div className="pt-3 font-serif text-[clamp(1.5rem,3vw,2.3rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-[var(--color-bg)]">
                Visit our Musaffah workshop in Abu Dhabi if you want to review materials and finishes in person.
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-[28px] border border-[rgba(191,160,106,0.26)] bg-[rgba(27,58,45,0.04)]">
          <iframe
            title="ALKC business location on Google Maps"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3634.144707899896!2d54.50317538566412!3d24.376268908392156!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5e41268a93f225%3A0x6c3dcd15392d58a8!2sAl%20Khazna%20Carpentry!5e0!3m2!1sen!2s!4v1783022369292!5m2!1sen!2s"
            className="h-[300px] w-full sm:h-[320px] lg:h-full lg:min-h-[300px]"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </RevealOnScroll>
    </div>
  );
}
