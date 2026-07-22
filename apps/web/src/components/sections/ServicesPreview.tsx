import { getServices } from "@/lib/data/repositories/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";

export async function ServicesPreview() {
  const services = await getServices();

  return (
    <section className="relative mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="rounded-[28px] border border-[color-mix(in_srgb,var(--color-accent)_28%,white)] bg-[linear-gradient(180deg,color-mix(in_srgb,white_90%,var(--color-bg)),color-mix(in_srgb,var(--color-bg)_94%,white))] px-5 py-8 shadow-[0_28px_80px_-52px_rgba(27,58,45,0.38)] sm:px-8 sm:py-10 lg:px-10 lg:py-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Services"
            title="Custom Carpentry Services in Abu Dhabi"
            description="From pergolas and kitchen cabinets to TV walls and signature meeting tables, every piece is composed with premium materials, refined detailing, and a finish built to endure."
          />
          <div className="max-w-sm rounded-[calc(var(--radius-ui)+10px)] border border-[color-mix(in_srgb,var(--color-accent)_30%,transparent)] bg-[color-mix(in_srgb,var(--color-bg)_82%,white)] p-5">
            <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-primary)]">
              PREMIUM JOINERY — ABU DHABI
            </div>
            <div className="pt-3 text-sm leading-7 text-[color-mix(in_srgb,var(--color-text)_80%,transparent)]">
              Custom doors, pergolas, wardrobes, majlis, and cabinetry built with workshop precision, premium finishes, and lasting material quality.
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
