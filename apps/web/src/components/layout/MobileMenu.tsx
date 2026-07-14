"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AlkcLogoMark } from "@/components/brand/AlkcLogoMark";

export type NavItem = { href: string; label: string };

export function MobileMenu({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [renderDrawer, setRenderDrawer] = useState(false);
  const closeTimeoutRef = useRef<number | null>(null);
  const openTimeoutRef = useRef<number | null>(null);

  const activeHref = useMemo(() => {
    if (!pathname) return "/";
    return pathname === "" ? "/" : pathname;
  }, [pathname]);

  const openDrawer = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }

    if (openTimeoutRef.current) {
      window.clearTimeout(openTimeoutRef.current);
      openTimeoutRef.current = null;
    }

    setRenderDrawer(true);
    openTimeoutRef.current = window.setTimeout(() => {
      setOpen(true);
      openTimeoutRef.current = null;
    }, 16);
  };

  const closeDrawer = () => {
    setOpen(false);

    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
    }

    closeTimeoutRef.current = window.setTimeout(() => {
      setRenderDrawer(false);
      closeTimeoutRef.current = null;
    }, 300);
  };

  const toggleDrawer = () => {
    if (renderDrawer) {
      closeDrawer();
      return;
    }

    openDrawer();
  };

  useEffect(() => {
    if (!renderDrawer) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDrawer();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [renderDrawer]);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        window.clearTimeout(closeTimeoutRef.current);
      }

      if (openTimeoutRef.current) {
        window.clearTimeout(openTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 640px)");

    const handleDesktopMode = (event: MediaQueryListEvent | MediaQueryList) => {
      if (event.matches) {
        setOpen(false);
        setRenderDrawer(false);
      }
    };

    handleDesktopMode(mediaQuery);

    const listener = (event: MediaQueryListEvent) => handleDesktopMode(event);

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", listener);
    } else {
      mediaQuery.addListener(listener);
    }

    return () => {
      if (typeof mediaQuery.removeEventListener === "function") {
        mediaQuery.removeEventListener("change", listener);
      } else {
        mediaQuery.removeListener(listener);
      }
    };
  }, []);

  return (
    <div className="relative z-[80] h-11 w-11 shrink-0 sm:hidden">
      <button
        type="button"
        onClick={toggleDrawer}
        onTouchEnd={(event) => {
          event.preventDefault();
          toggleDrawer();
        }}
        className={[
          "relative inline-flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center overflow-hidden rounded-full border border-[color-mix(in_srgb,var(--color-primary)_20%,transparent)] text-[var(--color-primary)] shadow-[0_18px_40px_-28px_rgba(27,58,45,0.45)] transition-all duration-300 select-none",
          renderDrawer
            ? "pointer-events-none opacity-0"
            : "bg-[color-mix(in_srgb,var(--color-bg)_92%,white)] active:scale-[0.98] hover:bg-white",
        ].join(" ")}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={renderDrawer ? "Close navigation drawer" : "Open navigation drawer"}
      >
        <span
          aria-hidden="true"
          className={[
            "pointer-events-none absolute inset-0 flex items-center justify-center transition-all duration-300",
            renderDrawer ? "scale-75 opacity-0" : "scale-100 opacity-100",
          ].join(" ")}
        >
          <span className="relative h-5 w-5">
            <span className="absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current" />
            <span className="absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2 rounded-full bg-current" />
            <span className="absolute bottom-0 left-0 h-0.5 w-5 rounded-full bg-current" />
          </span>
        </span>
        <span
          aria-hidden="true"
          className={[
            "pointer-events-none absolute inset-0 flex items-center justify-center transition-all duration-300",
            renderDrawer ? "scale-100 opacity-100" : "scale-75 opacity-0",
          ].join(" ")}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H7" />
            <path d="M12 7L7 12L12 17" />
          </svg>
        </span>
      </button>
      {renderDrawer && typeof document !== "undefined"
        ? createPortal(
            <>
              <button
                type="button"
                aria-label="Close navigation overlay"
                className={[
                  "fixed inset-0 z-[70] bg-[rgba(9,16,13,0.56)] transition-opacity duration-300 sm:hidden",
                  open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
                ].join(" ")}
                onClick={closeDrawer}
              />
              <aside
                id="mobile-nav"
                aria-label="Mobile navigation"
                role="dialog"
                aria-modal="true"
                className={[
                  "fixed left-0 top-0 z-[75] flex h-screen min-h-screen w-[90vw] max-w-[380px] flex-col border-r border-[color-mix(in_srgb,var(--color-accent)_28%,transparent)] bg-[#F4F0E8] px-5 pb-6 pt-5 shadow-[0_32px_90px_-34px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out supports-[height:100dvh]:h-dvh supports-[height:100dvh]:min-h-dvh sm:hidden",
                  open ? "translate-x-0" : "-translate-x-full",
                ].join(" ")}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#fbf8f1,#f4f0e8)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 w-px bg-[color-mix(in_srgb,var(--color-accent)_40%,transparent)]"
                />
                <div className="relative flex min-h-11 items-center justify-between gap-4 border-b border-[color-mix(in_srgb,var(--color-accent)_26%,transparent)] pb-4 pt-1">
                  <Link
                    href="/"
                    onClick={closeDrawer}
                    className="flex items-center gap-3 text-sm font-semibold tracking-[0.18em] text-[var(--color-primary)] uppercase"
                  >
                    <AlkcLogoMark className="h-auto w-10 shrink-0 text-[var(--color-primary)]" />
                    <span>ALKC</span>
                  </Link>
                  <button
                    type="button"
                    onClick={closeDrawer}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-[color-mix(in_srgb,var(--color-primary)_20%,transparent)] bg-[#FCFAF5] px-4 text-xs font-semibold tracking-[0.16em] uppercase text-[var(--color-primary)] transition-colors hover:bg-white"
                    aria-label="Back"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M19 12H7" />
                      <path d="M12 7L7 12L12 17" />
                    </svg>
                    <span>Back</span>
                  </button>
                </div>

                <div className="relative mt-5 rounded-[calc(var(--radius-ui)+8px)] border border-[color-mix(in_srgb,var(--color-accent)_32%,transparent)] bg-[#FCFAF5] p-5">
                  <div className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[var(--color-primary)]">
                    Al Khazna Carpentry
                  </div>
                  <div className="pt-3 font-serif text-2xl font-semibold tracking-tight text-[var(--color-primary)]">
                    Built to outlast us.
                  </div>
                  <div className="pt-3 text-sm leading-7 text-[color-mix(in_srgb,var(--color-text)_80%,transparent)]">
                    Explore our work, services, and contact details through a cleaner mobile navigation experience.
                  </div>
                </div>

                <nav className="relative mt-6 flex flex-col gap-2">
                  {items.map((item) => {
                    const active = activeHref === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={closeDrawer}
                        className={[
                          "flex items-center justify-between rounded-[calc(var(--radius-ui)+6px)] px-4 py-3 text-sm font-semibold tracking-[0.12em] uppercase transition-all",
                          active
                            ? "bg-[var(--color-primary)] text-[var(--color-bg)] shadow-[0_18px_40px_-26px_rgba(27,58,45,0.55)]"
                            : "text-[var(--color-text)] hover:bg-[color-mix(in_srgb,var(--color-accent)_16%,transparent)] hover:text-[var(--color-primary)]",
                        ].join(" ")}
                      >
                        <span>{item.label}</span>
                        <span
                          aria-hidden="true"
                          className={active ? "text-[var(--color-bg)]" : "text-[var(--color-primary)]"}
                        >
                          /
                        </span>
                      </Link>
                    );
                  })}
                </nav>

                <div className="relative mt-auto rounded-[calc(var(--radius-ui)+8px)] border border-[color-mix(in_srgb,var(--color-accent)_28%,transparent)] bg-[#FCFAF5] p-5">
                  <div className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[var(--color-primary)]">
                    Quick Contact
                  </div>
                  <a
                    href="https://wa.me/971504434538"
                    className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-[var(--radius-ui)] bg-[var(--color-primary)] px-4 text-xs font-semibold tracking-[0.18em] uppercase text-[var(--color-bg)]"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </aside>
            </>,
            document.body,
          )
        : null}
    </div>
  );
}
