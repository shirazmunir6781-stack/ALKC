import Image from "next/image";
import Link from "next/link";

const officialStats = [
  { value: "35+", label: "Years Since 1990" },
  { value: "400+", label: "Projects" },
  { value: "18", label: "Skilled Craftsmen" },
  { value: "8,400", label: "Sq.ft Workshop" },
];

const workshopEquipment = [
  "120 Ton Hydraulic Press",
  "SCM Professional Planer",
  "Industrial Band Saws",
  "Precision Planers with Gauge",
  "PVC Edge Lipping Machine",
  "Angle Cutters & Sanders",
  "Full fabrication and finishing equipment",
];

const trustedClients = [
  "UAE Ministry of Foreign Affairs",
  "Royal Residences",
  "Government Schools (PWD)",
  "Commercial & Retail",
  "Mosques",
  "Private Villas",
];

export function AboutHeroSection() {
  return (
    <div className="bg-[var(--color-bg)]">
      <section className="relative isolate overflow-hidden border-b border-[rgba(191,160,106,0.18)] px-5 py-10 sm:px-8 sm:py-14 lg:px-14 lg:py-16">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-7 lg:grid-cols-[minmax(0,0.5fr)_minmax(0,0.5fr)] lg:items-end lg:gap-10">
          <div className="max-w-[44rem]">
            <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
              AL KHAZNA CARPENTRY — MUSAFFAH, ABU DHABI
            </div>
            <h1 className="pt-5 font-serif text-[clamp(2.55rem,6vw,4.9rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-[var(--color-primary)]">
              Founded in 1990,
              <span className="block italic text-[rgba(27,58,45,0.82)]">built around workshop discipline.</span>
            </h1>
            <p className="max-w-[35rem] pt-5 text-sm leading-7 text-[var(--color-text)] sm:text-[15px] sm:leading-7">
              Al Khazna Carpentry has operated continuously since 1990, delivering bespoke woodwork for villas,
              majlis, government projects, commercial interiors, and international commissions. Today, 18 skilled
              craftsmen work from an 8,400 square foot workshop in Musaffah, Abu Dhabi, carrying forward more than 35
              years of joinery experience as one of the UAE&apos;s longest-running joinery workshops.
            </p>
            <p className="max-w-[35rem] pt-3 text-sm leading-7 text-[rgba(26,26,26,0.72)] sm:text-[15px] sm:leading-7">
              Our{" "}
              <Link href="/services" className="underline decoration-[rgba(191,160,106,0.5)] underline-offset-4">
                9 services
              </Link>{" "}
              cover residential and commercial custom woodwork UAE projects, from wooden furniture UAE installations to
              government carpentry contractor UAE commissions.
            </p>

            <div className="mt-7 h-px w-[120px] bg-[var(--color-accent)]" />
          </div>

          <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_180px] sm:items-end lg:gap-5">
            <div className="relative overflow-hidden rounded-[28px] border border-[rgba(191,160,106,0.24)] bg-[rgba(27,58,45,0.08)]">
              <div className="relative h-[300px] sm:h-[390px] lg:h-[500px]">
                <Image
                  src="/images/workshop/alkc-workshop-interior.webp"
                  alt="Al Khazna Carpentry workshop — Musaffah Abu Dhabi"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 70vw, 42vw"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(27,58,45,0.08),rgba(27,58,45,0.34))]" />
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[24px] border border-[rgba(191,160,106,0.24)] bg-[rgba(27,58,45,0.04)] p-5 sm:p-6">
                <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                  Founded
                </div>
                <div className="pt-4 font-serif text-[1.7rem] leading-[1.05] tracking-[-0.04em] text-[var(--color-primary)]">
                  {officialStats[0]?.value}
                </div>
                <div className="pt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[rgba(26,26,26,0.72)]">
                  {officialStats[0]?.label}
                </div>
                <div className="pt-4 border-t border-[rgba(191,160,106,0.18)] mt-4">
                  <div className="font-serif text-[1.7rem] leading-[1.05] tracking-[-0.04em] text-[var(--color-primary)]">
                    {officialStats[1]?.value}
                  </div>
                  <div className="pt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[rgba(26,26,26,0.72)]">
                    {officialStats[1]?.label}
                  </div>
                </div>
              </div>

              <div className="rounded-[24px] border border-[rgba(191,160,106,0.24)] bg-[var(--color-primary)] p-5 text-[var(--color-bg)] sm:p-6">
                <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                  Workshop Scale
                </div>
                <div className="pt-4 font-serif text-[1.7rem] leading-[1.05] tracking-[-0.04em]">
                  {officialStats[2]?.value}
                </div>
                <div className="pt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[rgba(244,240,232,0.76)]">
                  {officialStats[2]?.label}
                </div>
                <div className="pt-4 border-t border-[rgba(191,160,106,0.22)] mt-4">
                  <div className="font-serif text-[1.7rem] leading-[1.05] tracking-[-0.04em]">
                    {officialStats[3]?.value}
                  </div>
                  <div className="pt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[rgba(244,240,232,0.76)]">
                    {officialStats[3]?.label}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[rgba(191,160,106,0.18)] px-5 py-12 sm:px-8 sm:py-14 lg:px-14 lg:py-16">
        <div className="mx-auto grid max-w-[1320px] gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(320px,1.12fr)] lg:items-start">
          <div>
            <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
              Our Workshop
            </div>
            <h2 className="max-w-[14ch] pt-4 font-serif text-[clamp(2rem,4vw,3.3rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[var(--color-primary)]">
              A Professional Carpentry Workshop in Musaffah, Abu Dhabi
            </h2>
          </div>

          <div className="rounded-[28px] border border-[rgba(191,160,106,0.22)] bg-[rgba(27,58,45,0.03)] p-6 sm:p-7 lg:p-8">
            <p className="text-sm leading-8 text-[var(--color-text)] sm:text-base">
              Our 8,400 square foot workshop in Musaffah, Abu Dhabi is equipped with industrial-grade woodworking
              machinery — from a 120-ton hydraulic press to precision SCM planers, band saws, edge-lipping machines,
              and sanding equipment. Eighteen skilled craftsmen work across this space daily, producing bespoke
              woodwork for clients across Abu Dhabi and the UAE. This is not a small operation — it is a full-scale
              professional joinery workshop that has been running continuously since 1990.
            </p>

            <div className="grid gap-3 pt-6 sm:grid-cols-2">
              {workshopEquipment.map((item) => (
                <div key={item} className="flex items-start gap-3 text-sm leading-7 text-[var(--color-text)]">
                  <span className="pt-[2px] text-[var(--color-accent)]">—</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-12 sm:px-8 sm:py-14 lg:px-14 lg:py-16">
        <div className="mx-auto max-w-[1320px] rounded-[30px] border border-[rgba(191,160,106,0.22)] bg-[var(--color-primary)] p-6 text-[var(--color-bg)] shadow-[0_34px_100px_-62px_rgba(27,58,45,0.42)] sm:p-8 lg:p-10">
          <div className="max-w-[56rem]">
            <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
              WHO HAS TRUSTED US
            </div>
            <h2 className="pt-4 font-serif text-[clamp(2rem,4vw,3.3rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-[var(--color-bg)]">
              Trusted by Clients Across Abu Dhabi and the UAE
            </h2>
            <p className="max-w-[48rem] pt-5 text-sm leading-8 text-[rgba(244,240,232,0.84)] sm:text-base">
              Over 35 years, Al Khazna Carpentry has been trusted by some of the most demanding clients in the UAE —
              from private villa owners and Emirati families to government institutions, royal projects, and
              international commissions. Our work has been selected by the UAE Ministry of Foreign Affairs for the UAE
              Embassy in Washington DC — a commission that reflects the standard we bring to every project, regardless
              of its size.
            </p>
            <p className="max-w-[48rem] pt-4 text-sm leading-8 text-[rgba(244,240,232,0.78)] sm:text-base">
              That experience now supports commercial carpentry UAE briefs, fit-out carpentry UAE work, and premium
              joinery UAE projects delivered from Musaffah to Dubai, Sharjah, and Al Ain.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-8">
            {trustedClients.map((client) => (
              <div
                key={client}
                className="rounded-full border border-[rgba(191,160,106,0.32)] bg-[rgba(244,240,232,0.06)] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-bg)]"
              >
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
