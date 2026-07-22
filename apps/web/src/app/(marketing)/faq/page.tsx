import Link from "next/link";

import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema, buildFaqSchema, type FaqItem } from "@/lib/seo/schema";

export const metadata = buildPageMetadata({
  title: "Carpentry FAQ UAE | Al Khazna Carpentry",
  description:
    "Common questions about carpentry and woodwork services in the UAE — answered by Al Khazna Carpentry, Abu Dhabi's trusted workshop since 1990.",
  pathname: "/faq",
});

const faqItems: FaqItem[] = [
  {
    question: "Does Al Khazna Carpentry serve all of the UAE or only Abu Dhabi?",
    answer:
      "We are based in Musaffah, Abu Dhabi, but we deliver and install across all UAE emirates — including Dubai, Sharjah, Al Ain, Ajman, Ras Al Khaimah, and Fujairah. Contact us to discuss your location and project.",
  },
  {
    question: "How long has Al Khazna Carpentry been operating?",
    answer:
      "Al Khazna Carpentry was founded in 1990 — over 35 years of continuous operation from our Musaffah workshop in Abu Dhabi. We are one of the UAE's longest-established joinery and carpentry workshops.",
  },
  {
    question: "What carpentry services does Al Khazna Carpentry offer?",
    answer:
      "We offer 9 custom woodwork services: wooden doors, pergolas, kitchen cabinets, wardrobes, TV wall units, majlis woodwork, wall cladding, office furniture, and custom meeting and conference tables — including signature single-piece designs up to 10 metres.",
  },
  {
    question: "How do I get a carpentry quote in the UAE?",
    answer:
      "The easiest way is to WhatsApp us directly on +971-56-934-5911 with a description or photo of your project. You can also fill out the quote request form on our Contact page and we will respond within 24 hours.",
  },
  {
    question: "Does Al Khazna Carpentry work on government and commercial projects?",
    answer:
      "Yes. Over 35 years we have completed woodwork for UAE government schools, royal residences, mosques, shopping malls, hypermarkets, colleges, commercial buildings, and international commissions including the UAE Embassy in Washington DC — commissioned by the UAE Ministry of Foreign Affairs.",
  },
  {
    question: "What wood types and finishes does Al Khazna Carpentry use?",
    answer:
      "We work with a wide range of timber species and finishes including solid mahogany, oak, walnut, and engineered wood — with finish options including PU lacquer, matte lacquer, wood stain, and natural oil finishes. We recommend materials based on your budget, space, and climate requirements.",
  },
  {
    question: "Where is Al Khazna Carpentry located?",
    answer:
      "Our workshop and showroom is at M-9, Plot 118, Musaffah Industrial Area, Abu Dhabi, UAE. You are welcome to visit in person to review materials, finishes, and discuss your project.",
  },
  {
    question: "How large is the Al Khazna Carpentry workshop?",
    answer:
      "Our Musaffah workshop is 8,400 square feet (120 x 70 ft) and is equipped with industrial-grade woodworking machinery including a 120-ton hydraulic press, SCM planers, band saws, edge-lipping machines, and full fabrication and finishing equipment. 18 skilled craftsmen work across this space daily.",
  },
  {
    question: "Can Al Khazna Carpentry handle large commercial or villa fit-outs?",
    answer:
      "Yes — we have completed full villa fit-outs for complexes of up to 40 villas simultaneously, 15-floor commercial buildings, shopping malls, and hypermarkets. Our workshop capacity and team size are built for large-scale projects.",
  },
  {
    question: "How much does custom carpentry cost in the UAE?",
    answer:
      "Every project is different — cost depends on the type of wood, finish, dimensions, and complexity. We provide free, no-obligation quotes for all projects. WhatsApp us on +971-56-934-5911 or use our contact form to get started.",
  },
];

export default function FaqPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", pathname: "/" },
    { name: "FAQ", pathname: "/faq" },
  ]);
  const faqSchema = buildFaqSchema(faqItems);

  return (
    <div className="bg-[var(--color-bg)] px-5 py-10 sm:px-8 sm:py-12 lg:px-14 lg:py-16">
      <JsonLd data={[breadcrumbSchema, faqSchema]} />
      <div className="mx-auto max-w-[980px]">
        <div className="max-w-[42rem]">
          <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">FAQ</div>
          <h1 className="pt-4 font-serif text-[32px] font-semibold leading-[1.05] tracking-[-0.04em] text-[var(--color-primary)]">
            Common Questions About Our Carpentry Services
          </h1>
          <p className="max-w-[40rem] pt-4 text-[15px] leading-8 text-[var(--color-text)]">
            Clear answers for clients searching for a carpenter UAE workshop, bespoke carpentry UAE support, and custom
            woodwork UAE delivery across Abu Dhabi, Dubai, Sharjah, Ajman, Ras Al Khaimah, Fujairah, and Al Ain.
          </p>
        </div>

        <div className="mt-10 border-t border-[rgba(191,160,106,0.42)]">
          {faqItems.map((item) => (
            <section key={item.question} className="border-b border-[rgba(191,160,106,0.42)] py-6 sm:py-7">
              <h2 className="font-serif text-[20px] leading-[1.4] text-[#1B3A2D]">{item.question}</h2>
              <p className="pt-3 text-[15px] leading-[1.8] text-[#1A1A1A]">{item.answer}</p>
            </section>
          ))}
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2 pt-8 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-primary)]">
          <Link href="/contact" className="transition-colors hover:text-[var(--color-accent)]">
            Request a Quote
          </Link>
          <Link href="/services" className="transition-colors hover:text-[var(--color-accent)]">
            View Services
          </Link>
          <Link href="/gallery" className="transition-colors hover:text-[var(--color-accent)]">
            See Completed Work
          </Link>
        </div>
      </div>
    </div>
  );
}
