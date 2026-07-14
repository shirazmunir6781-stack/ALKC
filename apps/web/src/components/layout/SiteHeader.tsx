import Link from "next/link";
import { AnimatedHeaderLogoMark } from "@/components/brand/AnimatedHeaderLogoMark";
import { MobileMenu, type NavItem } from "@/components/layout/MobileMenu";

const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-[color-mix(in_srgb,var(--color-accent)_24%,transparent)] bg-[color-mix(in_srgb,var(--color-bg)_90%,white)] backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-3 text-sm font-semibold tracking-[0.18em] text-[var(--color-primary)] uppercase"
        >
          <AnimatedHeaderLogoMark />
          <span>ALKC</span>
        </Link>

        <nav className="hidden items-center gap-6 sm:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-semibold uppercase tracking-[0.18em] text-[color-mix(in_srgb,var(--color-text)_88%,transparent)] hover:text-[var(--color-primary)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <MobileMenu items={navItems} />
      </div>
    </header>
  );
}
