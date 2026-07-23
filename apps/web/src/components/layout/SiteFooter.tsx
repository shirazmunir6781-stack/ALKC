import Image from "next/image";
import Link from "next/link";
import { AlkcLogoMark } from "@/components/brand/AlkcLogoMark";
import { getSite } from "@/lib/data/repositories/site";

function InstagramLogo(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={props.className} fill="none" style={{ display: "block" }}>
      <rect x="3.25" y="3.25" width="17.5" height="17.5" rx="5.25" stroke="#1b3a2d" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.1" stroke="#1b3a2d" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.9" r="1.15" fill="#1b3a2d" />
    </svg>
  );
}

function GoogleMapsLogo(props: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={props.className} style={{ display: "block" }}>
      <path
        d="M12 2.4c-3.74 0-6.78 3-6.78 6.7 0 4.97 5.82 11.34 6.07 11.61a.98.98 0 0 0 1.42 0c.25-.27 6.07-6.64 6.07-11.6 0-3.72-3.04-6.71-6.78-6.71Z"
        fill="#111111"
      />
      <path d="M12 20.7c.25-.27 6.07-6.64 6.07-11.6 0-2.02-.9-3.83-2.3-5.06l-8.6 16.11a.98.98 0 0 0 1.54.55L12 20.7Z" fill="#111111" />
      <path d="M12 2.4c-3.74 0-6.78 3-6.78 6.7 0 1.83.79 3.87 1.82 5.72L14.82 3.3A6.84 6.84 0 0 0 12 2.4Z" fill="#111111" />
      <path d="M7.04 14.82c1.95 3.5 4.92 6.76 5.04 6.88a.98.98 0 0 0 .63.3L16.9 4.05a6.8 6.8 0 0 0-2.08-.74L7.04 14.82Z" fill="#111111" />
      <circle cx="12" cy="9.1" r="2.8" fill="#fff" />
      <circle cx="12" cy="9.1" r="1.5" fill="#111111" />
    </svg>
  );
}

function FooterSocialButton(props: {
  href: string;
  ariaLabel: string;
  variant?: "solid" | "outline";
  children: React.ReactNode;
}) {
  const variantClassName =
    props.variant === "solid"
      ? "border-[var(--color-accent)] bg-[var(--color-primary)] text-[var(--color-bg)] hover:opacity-90"
      : "border-[color-mix(in_srgb,var(--color-primary)_18%,transparent)] bg-transparent text-[var(--color-primary)] hover:bg-[color-mix(in_srgb,var(--color-accent)_12%,transparent)]";

  return (
    <Link
      href={props.href}
      aria-label={props.ariaLabel}
      target="_blank"
      rel="noopener noreferrer"
      className={[
        "inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-ui)] border transition-all duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)]",
        variantClassName,
      ].join(" ")}
    >
      {props.children}
    </Link>
  );
}

export function SiteFooter() {
  const site = getSite();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-[color-mix(in_srgb,var(--color-accent)_35%,transparent)] bg-[color-mix(in_srgb,var(--color-bg)_88%,white)]">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-[1.15fr_0.9fr_0.95fr]">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-[16px] border border-[color-mix(in_srgb,var(--color-accent)_32%,transparent)] bg-[var(--color-primary)] text-[var(--color-bg)]">
                <AlkcLogoMark className="h-auto w-7 shrink-0" />
              </div>
              <div>
                <div className="font-serif text-2xl font-semibold tracking-tight text-[var(--color-primary)]">
                  {site.name}
                </div>
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[color-mix(in_srgb,var(--color-primary)_76%,var(--color-accent))]">
                  {site.tagline}
                </div>
              </div>
            </div>

            <div className="max-w-md text-sm leading-7 text-[color-mix(in_srgb,var(--color-text)_82%,transparent)]">
              {site.location.addressLine}, {site.location.cityCountry}
            </div>

            <div className="max-w-md text-[11px] leading-6 text-[#6B6B6B]">
              Headquartered at M-9, Musaffah Industrial Area, Abu Dhabi. Serving clients across all emirates of the
              UAE — Abu Dhabi · Dubai · Sharjah · Al Ain · Ajman · RAK · Fujairah — since 1990.
            </div>

            <div className="text-sm leading-7 text-[color-mix(in_srgb,var(--color-text)_82%,transparent)]">
              Hours: {site.contact.hours}
            </div>
          </div>

          <div className="space-y-4">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-primary)]">
              Contact
            </div>

            <div className="space-y-1.5 text-sm leading-7 text-[color-mix(in_srgb,var(--color-text)_85%,transparent)]">
              {site.contact.phones.map((phone) => (
                <div key={phone}>{phone}</div>
              ))}
              <div>{site.contact.email}</div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <FooterSocialButton href={site.contact.whatsappUrl} ariaLabel="Contact Al Khazna Carpentry on WhatsApp" variant="solid">
                <span style={{ width: "26px", height: "26px", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                  <Image
                    src="/images/brand/whatsapp-logo.webp"
                    alt=""
                    width={26}
                    height={26}
                    sizes="26px"
                    className="h-full w-full object-contain"
                  />
                </span>
                <span className="sr-only">WhatsApp</span>
              </FooterSocialButton>
              <FooterSocialButton href={site.contact.instagramUrl} ariaLabel="Visit Al Khazna Carpentry on Instagram">
                <span style={{ width: "23px", height: "23px", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                  <InstagramLogo className="h-full w-full shrink-0" />
                </span>
                <span className="sr-only">Instagram</span>
              </FooterSocialButton>
              <FooterSocialButton href={site.contact.mapsUrl} ariaLabel="Open Al Khazna Carpentry in Google Maps">
                <span style={{ width: "23px", height: "23px", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
                  <GoogleMapsLogo className="h-full w-full shrink-0" />
                </span>
                <span className="sr-only">Maps</span>
              </FooterSocialButton>
            </div>
          </div>

          <div className="space-y-4">
            <div className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-primary)]">
              Pages
            </div>

            <nav className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm font-semibold">
              <Link href="/" className="text-[var(--color-primary)] transition-colors hover:text-[var(--color-accent)]">
                Home
              </Link>
              <Link href="/about" className="text-[var(--color-primary)] transition-colors hover:text-[var(--color-accent)]">
                About
              </Link>
              <Link href="/services" className="text-[var(--color-primary)] transition-colors hover:text-[var(--color-accent)]">
                Services
              </Link>
              <Link href="/projects" className="text-[var(--color-primary)] transition-colors hover:text-[var(--color-accent)]">
                Projects
              </Link>
              <Link href="/gallery" className="text-[var(--color-primary)] transition-colors hover:text-[var(--color-accent)]">
                Gallery
              </Link>
              <Link href="/faq" className="text-[var(--color-primary)] transition-colors hover:text-[var(--color-accent)]">
                FAQ
              </Link>
              <Link href="/contact" className="text-[var(--color-primary)] transition-colors hover:text-[var(--color-accent)]">
                Contact
              </Link>
            </nav>

            <div className="pt-4 text-xs text-[color-mix(in_srgb,var(--color-text)_70%,transparent)]">
              © {currentYear} {site.name}. All rights reserved.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
