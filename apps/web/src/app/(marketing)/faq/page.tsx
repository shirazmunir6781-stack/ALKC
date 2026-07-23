import Image from "next/image";
import Link from "next/link";

import { JsonLd } from "@/components/seo/JsonLd";
import { getSite } from "@/lib/data/repositories/site";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema, buildFaqSchema, type FaqItem } from "@/lib/seo/schema";

export const metadata = buildPageMetadata({
  title: "Carpentry FAQ UAE | Custom Woodwork Abu Dhabi | ALKC",
  description:
    "Answers about custom carpentry UAE, wooden doors, kitchen cabinets, pergolas, majlis woodwork, wardrobes, and villa fit-outs from Al Khazna Carpentry in Musaffah, Abu Dhabi since 1990.",
  pathname: "/faq",
});

export const revalidate = 60;

type FaqCategory = {
  id: string;
  title: string;
  intro: string;
  items: FaqItem[];
};

const faqCategories: FaqCategory[] = [
  {
    id: "services",
    title: "Services & capabilities",
    intro:
      "What Al Khazna Carpentry builds for homes, offices, and commercial spaces across the UAE.",
    items: [
      {
        question: "What custom carpentry services does Al Khazna Carpentry offer in the UAE?",
        answer:
          "ALKC provides bespoke carpentry UAE and custom woodwork UAE for residential and commercial clients: custom wooden doors UAE, outdoor pergolas, kitchen cabinets Abu Dhabi, built-in wardrobes, TV wall units, majlis woodwork, wooden wall cladding, office furniture, and conference / meeting tables — including signature single-piece designs up to 10 metres. Every piece is measured, fabricated, and finished in our Musaffah workshop.",
      },
      {
        question: "Do you make custom wooden doors and kitchen cabinets in Abu Dhabi?",
        answer:
          "Yes. Custom wooden doors and kitchen cabinets are core ALKC services. We design solid-wood and engineered joinery to your dimensions, hardware preference, and finish, then install across Abu Dhabi villas, apartments, and commercial interiors. Clients looking for a carpenter Abu Dhabi workshop for fitted kitchens and entrance doors routinely start with a WhatsApp quote request and site review.",
      },
      {
        question: "Can you build pergolas, majlis furniture, and wardrobes for UAE villas?",
        answer:
          "Yes. We fabricate outdoor pergolas for Abu Dhabi’s climate, majlis furniture UAE packages with traditional proportions and modern detailing, and built-in wardrobes tailored to room layouts. Villa joinery and full fit-out packages can combine doors, cladding, storage, and feature walls into one coordinated delivery.",
      },
      {
        question: "Do you handle large commercial, government, or embassy carpentry projects?",
        answer:
          "Yes. Over 35 years ALKC has completed woodwork for UAE government schools, royal residences, mosques, shopping malls, hypermarkets, colleges, multi-floor commercial buildings, and international commissions — including custom mahogany furniture for the UAE Embassy in Washington DC for the Ministry of Foreign Affairs. Large villa complexes and contractor-led packages are part of our regular workload.",
      },
    ],
  },
  {
    id: "process",
    title: "Quotes, process & pricing",
    intro: "How projects start, what affects cost, and how long delivery typically takes.",
    items: [
      {
        question: "How do I get a carpentry quote in Abu Dhabi or anywhere in the UAE?",
        answer:
          "WhatsApp Al Khazna Carpentry on +971 56 934 5911 with photos, drawings, or a short project description, or use the quote form on our Contact page. We respond within 24 hours on working days. For fitted work we may recommend a site visit in Abu Dhabi or coordination with your contractor across the emirates.",
      },
      {
        question: "How much does custom carpentry cost in the UAE?",
        answer:
          "Custom carpentry cost in the UAE depends on timber species, finish system, dimensions, joinery complexity, and installation access. Solid mahogany, oak, or walnut with PU lacquer differs from engineered boards with laminate. ALKC provides free, no-obligation quotes so pricing reflects your exact brief rather than generic package rates.",
      },
      {
        question: "What is the typical process from design to installation?",
        answer:
          "Most projects follow: (1) brief and measurements, (2) material and finish selection, (3) workshop fabrication in Musaffah, (4) finishing and quality check, (5) delivery and installation. Commercial and multi-villa packages are scheduled with your contractor or consultant so on-site fitting aligns with the wider programme.",
      },
      {
        question: "Which wood types and finishes do you recommend for the UAE climate?",
        answer:
          "We work with solid mahogany, oak, walnut, and quality engineered timber, finished with PU lacquer, matte lacquer, stain, or natural oil systems suited to indoor or shaded outdoor use. Material recommendations balance durability in Gulf conditions, visual warmth, budget, and maintenance — especially for doors, kitchens, majlis, and exterior pergolas.",
      },
    ],
  },
  {
    id: "workshop",
    title: "Workshop, location & coverage",
    intro: "Where we work from and which emirates we serve.",
    items: [
      {
        question: "Where is Al Khazna Carpentry located in Abu Dhabi?",
        answer:
          "Our workshop and storefront is at M-9, Plot 118, Musaffah Industrial Area, Abu Dhabi, UAE. Clients are welcome to visit to review timber samples, finishes, and completed pieces. Hours are typically 6:30–12:30 and 3:00–7:00 PM. Find us on Google Maps via the link in our website footer.",
      },
      {
        question: "Does ALKC only serve Abu Dhabi, or all UAE emirates?",
        answer:
          "We are headquartered in Musaffah, Abu Dhabi, and deliver and install across the UAE — Dubai, Sharjah, Al Ain, Ajman, Ras Al Khaimah, and Fujairah included. Whether you need a carpenter UAE partner for a single villa door set or a multi-emirate commercial package, we plan logistics from our 8,400 sq.ft workshop.",
      },
      {
        question: "How long has Al Khazna Carpentry been operating?",
        answer:
          "ALKC was founded in 1990 and has operated continuously for more than 35 years. Today the workshop employs 18 skilled craftsmen and has delivered 400+ documented projects spanning private villas, government work, retail, education, and international commissions.",
      },
      {
        question: "How large is the ALKC workshop and what equipment do you use?",
        answer:
          "The Musaffah workshop is approximately 8,400 square feet (120 × 70 ft) with industrial woodworking machinery including a 120-ton hydraulic press, SCM planers, band saws, edge-lipping machines, and full fabrication and finishing lines. Capacity supports villa fit-outs, large conference tables, and parallel commercial packages.",
      },
    ],
  },
];

const faqItems: FaqItem[] = faqCategories.flatMap((category) => category.items);

const highlights = [
  { value: "35+", label: "Years since 1990" },
  { value: "9", label: "Core woodwork services" },
  { value: "7", label: "Emirates covered" },
  { value: "8,400", label: "Sq.ft workshop" },
];

export default function FaqPage() {
  const site = getSite();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", pathname: "/" },
    { name: "FAQ", pathname: "/faq" },
  ]);
  const faqSchema = buildFaqSchema(faqItems);

  return (
    <div className="bg-[var(--color-bg)]">
      <JsonLd data={[breadcrumbSchema, faqSchema]} />

      <section className="relative overflow-hidden border-b border-[rgba(191,160,106,0.28)]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 12% 0%, rgba(191,160,106,0.18), transparent 55%), radial-gradient(ellipse 50% 50% at 100% 100%, rgba(27,58,45,0.1), transparent 50%), linear-gradient(180deg, color-mix(in srgb, var(--color-bg) 88%, white), var(--color-bg))",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16 lg:px-14 lg:py-20">
          <div className="max-w-3xl">
            <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
              FAQ · Al Khazna Carpentry
            </div>
            <h1 className="pt-4 font-serif text-[clamp(2.1rem,4.5vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-[var(--color-primary)]">
              Carpentry questions, answered clearly.
            </h1>
            <p className="max-w-2xl pt-5 text-[15px] leading-8 text-[rgba(26,26,26,0.78)] sm:text-base">
              Practical answers for clients searching for custom carpentry UAE, a trusted carpenter Abu Dhabi
              workshop, wooden doors, kitchen cabinets, pergolas, majlis woodwork, and villa fit-outs — from our
              Musaffah studio serving every emirate since 1990.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-ui)] bg-[var(--color-primary)] px-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-accent)] transition-colors hover:bg-[rgba(27,58,45,0.92)]"
              >
                Request a quote
              </Link>
              <a
                href={site.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-ui)] border border-[rgba(191,160,106,0.45)] px-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-primary)] transition-colors hover:bg-[rgba(191,160,106,0.1)]"
              >
                WhatsApp {site.contact.whatsappDisplay}
              </a>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {highlights.map((item) => (
              <div
                key={item.label}
                className="border border-[rgba(191,160,106,0.28)] bg-[color-mix(in_srgb,var(--color-bg)_90%,white)] px-4 py-5"
              >
                <div className="font-serif text-2xl font-semibold tracking-tight text-[var(--color-primary)] sm:text-3xl">
                  {item.value}
                </div>
                <div className="pt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[rgba(27,58,45,0.7)]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12 lg:px-14">
        <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
              Browse topics
            </div>
            <nav className="mt-4 space-y-2">
              {faqCategories.map((category) => (
                <a
                  key={category.id}
                  href={`#${category.id}`}
                  className="block text-sm font-semibold text-[var(--color-primary)] transition-colors hover:text-[var(--color-accent)]"
                >
                  {category.title}
                </a>
              ))}
            </nav>
            <div className="mt-8 border border-[rgba(191,160,106,0.3)] bg-[rgba(27,58,45,0.04)] p-4 text-sm leading-7 text-[rgba(26,26,26,0.75)]">
              Still unsure which service fits your space? Explore our{" "}
              <Link href="/services" className="font-semibold text-[var(--color-primary)] underline-offset-2 hover:underline">
                full services
              </Link>{" "}
              or{" "}
              <Link href="/projects" className="font-semibold text-[var(--color-primary)] underline-offset-2 hover:underline">
                featured projects
              </Link>
              .
            </div>
          </aside>

          <div className="space-y-14">
            {faqCategories.map((category) => (
              <section key={category.id} id={category.id} className="scroll-mt-28">
                <div className="max-w-2xl border-b border-[rgba(191,160,106,0.35)] pb-5">
                  <h2 className="font-serif text-[clamp(1.55rem,2.8vw,2.1rem)] font-semibold tracking-[-0.03em] text-[var(--color-primary)]">
                    {category.title}
                  </h2>
                  <p className="pt-3 text-sm leading-7 text-[rgba(26,26,26,0.72)]">{category.intro}</p>
                </div>

                <div className="mt-2 divide-y divide-[rgba(191,160,106,0.28)]">
                  {category.items.map((item) => (
                    <details key={item.question} className="group py-5">
                      <summary className="cursor-pointer list-none font-serif text-[1.15rem] leading-snug text-[var(--color-primary)] marker:content-none [&::-webkit-details-marker]:hidden">
                        <span className="flex items-start justify-between gap-4">
                          <span>{item.question}</span>
                          <span className="mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center border border-[rgba(191,160,106,0.4)] text-[var(--color-accent)] transition group-open:rotate-45">
                            +
                          </span>
                        </span>
                      </summary>
                      <p className="max-w-3xl pt-4 text-[15px] leading-8 text-[rgba(26,26,26,0.82)]">{item.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>

      <section className="relative isolate mt-4 overflow-hidden">
        <Image
          src="/images/hero/alkc-abu-dhabi-custom-carpentry-hero-04.webp"
          alt="Custom interior woodwork by Al Khazna Carpentry — Abu Dhabi UAE"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(27,58,45,0.92)_0%,rgba(27,58,45,0.78)_48%,rgba(27,58,45,0.55)_100%)]" />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col justify-between gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:flex-row lg:items-end lg:px-14 lg:py-20">
          <div className="max-w-2xl text-[var(--color-bg)]">
            <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
              Start your project
            </div>
            <h2 className="pt-4 font-serif text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.05] tracking-[-0.04em]">
              Ready for bespoke woodwork built in Abu Dhabi?
            </h2>
            <p className="max-w-xl pt-5 text-sm leading-7 text-[rgba(244,240,232,0.84)] sm:text-[15px] sm:leading-8">
              Whether you need a single custom door, a full kitchen package, majlis joinery, or a commercial fit-out,
              ALKC fabricates in Musaffah and installs across the UAE.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Link
              href="/contact"
              className="inline-flex min-h-12 min-w-[200px] items-center justify-center rounded-[var(--radius-ui)] bg-[var(--color-accent)] px-6 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-primary)] transition-opacity hover:opacity-90"
            >
              Get a free quote
            </Link>
            <a
              href={site.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 min-w-[200px] items-center justify-center rounded-[var(--radius-ui)] border border-[rgba(191,160,106,0.55)] px-6 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-bg)] transition-colors hover:bg-[rgba(255,255,255,0.06)]"
            >
              WhatsApp {site.contact.whatsappDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
