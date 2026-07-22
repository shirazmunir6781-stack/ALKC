import Image from "next/image";
import Link from "next/link";
import { getSite } from "@/lib/data/repositories/site";

export function FloatingWhatsAppButton() {
  const site = getSite();
  const whatsappLabel = site.contact.whatsappDisplay;

  return (
    <Link
      href={site.contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex h-12 items-center gap-2 rounded-[var(--radius-ui)] bg-[var(--color-primary)] pl-2 pr-4 text-sm font-semibold tracking-wide text-[var(--color-bg)] shadow-sm shadow-black/10 transition-colors hover:bg-[color-mix(in_srgb,var(--color-primary)_86%,black)]"
      aria-label={`Chat on WhatsApp at ${whatsappLabel}`}
    >
      <Image
        src="/images/brand/whatsapp-logo.webp"
        alt="WhatsApp contact icon for Al Khazna Carpentry Abu Dhabi"
        width={42}
        height={42}
        className="h-[42px] w-[42px] shrink-0 object-contain"
      />
      <span className="h-5 w-px bg-[color-mix(in_srgb,var(--color-bg)_55%,transparent)]" />
      <span className="text-sm">{whatsappLabel}</span>
    </Link>
  );
}
