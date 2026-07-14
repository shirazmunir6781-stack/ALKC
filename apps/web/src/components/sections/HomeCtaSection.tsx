import Image from "next/image";
import Link from "next/link";

export function HomeCtaSection() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src="/images/hero/alkc-abu-dhabi-custom-carpentry-hero-01.webp"
        alt="Handcrafted pergola — ALKC, Musaffah Abu Dhabi"
        fill
        className="object-cover"
        sizes="100vw"
        priority={false}
      />

      <div className="absolute inset-0 bg-[#1B3A2D]/70" />

      <div className="relative mx-auto flex min-h-[460px] w-full max-w-6xl items-center justify-center px-4 py-24 text-center sm:px-6 sm:py-28 lg:py-32">
        <div className="max-w-3xl">
          <h2 className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Your vision. Our craft. Built to outlast us.
          </h2>

          <p className="mx-auto max-w-2xl pt-6 font-sans text-base leading-8 text-white/88 sm:text-lg">
            Tell us about your project and we&apos;ll get back to you within 24 hours.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="https://wa.me/971504434538"
              className="inline-flex min-w-[220px] items-center justify-center rounded-[var(--radius-ui)] bg-[#BFA06A] px-6 py-4 text-xs font-semibold tracking-[0.18em] uppercase text-[#1B3A2D] transition-colors hover:bg-[#ccb27f]"
            >
              WhatsApp Us Now
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-w-[220px] items-center justify-center rounded-[var(--radius-ui)] border border-[#BFA06A] bg-transparent px-6 py-4 text-xs font-semibold tracking-[0.18em] uppercase text-[#BFA06A] transition-colors hover:bg-[#BFA06A]/10"
            >
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
