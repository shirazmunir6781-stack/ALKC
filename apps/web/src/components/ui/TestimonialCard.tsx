import type { Testimonial } from "@/content/testimonials";

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <div className="rounded-[var(--radius-ui)] border border-[color-mix(in_srgb,var(--color-accent)_35%,transparent)] bg-[color-mix(in_srgb,var(--color-bg)_86%,white)] p-5">
      <div className="flex items-center justify-between gap-4">
        <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-primary)]">
          {testimonial.context}
        </div>
        <div className="text-xs font-semibold tracking-[0.22em] text-[color-mix(in_srgb,var(--color-accent)_88%,black)]">
          {"★★★★★"}
        </div>
      </div>
      <div className="pt-4 text-sm leading-7 text-[color-mix(in_srgb,var(--color-text)_85%,transparent)]">
        “{testimonial.quote}”
      </div>
      <div className="pt-4 text-xs font-semibold tracking-[0.18em] uppercase text-[color-mix(in_srgb,var(--color-text)_75%,transparent)]">
        {testimonial.name}
      </div>
    </div>
  );
}

