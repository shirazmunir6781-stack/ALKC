import Link from "next/link";

import { AlkcLogoMark } from "@/components/brand/AlkcLogoMark";
import { CmsSignOutButton } from "@/components/cms/CmsSignOutButton";

export function CmsLayout(props: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <header className="sticky top-0 z-40 border-b border-[rgba(191,160,106,0.22)] bg-[color-mix(in_srgb,var(--color-bg)_92%,white)] backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <Link href="/cms" className="flex items-center gap-3 text-[var(--color-primary)]">
            <AlkcLogoMark className="h-9 w-9" />
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
                Content Manager
              </div>
              <div className="font-serif text-lg font-semibold tracking-tight text-[var(--color-primary)]">
                ALKC
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              className="hidden min-h-10 items-center justify-center rounded-[var(--radius-ui)] border border-[rgba(191,160,106,0.4)] px-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-primary)] transition-colors hover:bg-[rgba(191,160,106,0.1)] sm:inline-flex"
            >
              View website
            </Link>
            <Link
              href="/studio"
              className="hidden min-h-10 items-center justify-center rounded-[var(--radius-ui)] border border-[rgba(191,160,106,0.4)] px-4 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-primary)] transition-colors hover:bg-[rgba(191,160,106,0.1)] sm:inline-flex"
            >
              Sanity Studio
            </Link>
            <CmsSignOutButton />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-10 lg:py-12">
        <div className="flex flex-col gap-5 border-b border-[rgba(191,160,106,0.2)] pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h1 className="font-serif text-[clamp(1.9rem,3.5vw,2.8rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-[var(--color-primary)]">
              {props.title}
            </h1>
            {props.subtitle ? (
              <p className="pt-3 text-sm leading-7 text-[rgba(26,26,26,0.72)] sm:text-[15px]">{props.subtitle}</p>
            ) : null}
          </div>
          {props.actions ? <div className="flex flex-wrap gap-3">{props.actions}</div> : null}
        </div>

        <div className="pt-8">{props.children}</div>
      </main>
    </div>
  );
}

export function CmsStatusBadge(props: { tone?: "good" | "warn" | "muted" | "accent"; children: React.ReactNode }) {
  const tone = props.tone ?? "muted";
  const classes =
    tone === "good"
      ? "border-[rgba(27,58,45,0.2)] bg-[rgba(27,58,45,0.08)] text-[var(--color-primary)]"
      : tone === "warn"
        ? "border-[rgba(180,120,40,0.28)] bg-[rgba(191,160,106,0.16)] text-[rgb(120,80,20)]"
        : tone === "accent"
          ? "border-[rgba(191,160,106,0.4)] bg-[rgba(191,160,106,0.12)] text-[var(--color-primary)]"
          : "border-[rgba(26,26,26,0.12)] bg-[rgba(26,26,26,0.04)] text-[rgba(26,26,26,0.7)]";

  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${classes}`}>
      {props.children}
    </span>
  );
}
