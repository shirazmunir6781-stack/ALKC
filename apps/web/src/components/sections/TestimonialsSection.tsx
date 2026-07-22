import { getTestimonials } from "@/lib/data/repositories/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TestimonialSlider } from "@/components/ui/TestimonialSlider";

export async function TestimonialsSection() {
  const testimonials = await getTestimonials();

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-16 h-56 bg-[radial-gradient(circle_at_center,rgba(196,160,90,0.12),transparent_68%)]" />
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="rounded-[32px] border border-[color-mix(in_srgb,var(--color-accent)_26%,white)] bg-[linear-gradient(180deg,color-mix(in_srgb,white_94%,var(--color-bg)),color-mix(in_srgb,var(--color-bg)_96%,white))] p-5 shadow-[0_34px_100px_-60px_rgba(27,58,45,0.4)] sm:p-8 lg:p-10">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)]">
            <div className="space-y-6">
              <SectionHeading
                eyebrow="Testimonials"
                title="A more refined client story experience"
                description="Client feedback is presented as a premium slider with stronger hierarchy, calmer pacing, and a layout that feels distinct from the rest of the homepage."
              />

              <div className="rounded-[24px] border border-[color-mix(in_srgb,var(--color-accent)_22%,transparent)] bg-[color-mix(in_srgb,var(--color-primary)_5%,white)] p-5">
                <div className="text-3xl font-serif font-semibold tracking-tight text-[var(--color-primary)]">
                  {testimonials.length}
                </div>
                <div className="pt-2 text-xs font-semibold tracking-[0.18em] uppercase text-[color-mix(in_srgb,var(--color-primary)_72%,transparent)]">
                  Verified Reviews
                </div>
                <p className="pt-3 text-sm leading-7 text-[color-mix(in_srgb,var(--color-text)_78%,transparent)]">
                  Testimonials rotate in a cleaner spotlight layout that gives each review more breathing room and visual value.
                </p>
              </div>
            </div>

            <TestimonialSlider testimonials={testimonials} />
          </div>
        </div>
      </div>
    </section>
  );
}
