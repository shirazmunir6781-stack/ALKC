import { getTestimonials } from "@/lib/data/repositories/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialSlider } from "@/components/ui/TestimonialSlider";

export async function TestimonialsSection() {
  const testimonials = await getTestimonials();

  return (
    <section className="relative mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
      <div className="rounded-[28px] border border-[color-mix(in_srgb,var(--color-accent)_28%,white)] bg-[linear-gradient(180deg,color-mix(in_srgb,white_92%,var(--color-bg)),white)] px-5 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-9">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Testimonials"
            title="What clients say after the install"
            description="Feedback from villa, majlis, and office projects completed from our Musaffah workshop and installed across Abu Dhabi and the UAE."
          />
          <div className="max-w-sm rounded-[calc(var(--radius-ui)+10px)] border border-[color-mix(in_srgb,var(--color-accent)_30%,transparent)] bg-white p-5">
            <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-primary)]">
              Trusted Carpentry Reviews
            </div>
            <div className="pt-3 text-sm leading-7 text-[color-mix(in_srgb,var(--color-text)_80%,transparent)]">
              Read client feedback on custom carpentry in Abu Dhabi, including villa interiors, majlis woodwork,
              fitted storage, and premium joinery delivered across the UAE from our Musaffah workshop.
            </div>
          </div>
        </div>

        <div className="mt-8">
          <TestimonialSlider testimonials={testimonials} />
        </div>
      </div>
    </section>
  );
}
