"use client";

import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { AlkcLogoMark } from "@/components/brand/AlkcLogoMark";

const SESSION_KEY = "alkc-header-logo-animation-played";

export function AnimatedHeaderLogoMark() {
  const pathname = usePathname();
  const [shouldAnimate, setShouldAnimate] = useState(false);

  const isHome = pathname === "/";
  const totalDurationMs =
    typeof window !== "undefined" && window.matchMedia("(max-width: 640px)").matches ? 1500 : 2200;
  const isAnimating = isHome && shouldAnimate;

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const duration = window.matchMedia("(max-width: 640px)").matches ? 1500 : 2200;

    if (!isHome || window.sessionStorage.getItem(SESSION_KEY) === "true") {
      return;
    }

    window.sessionStorage.setItem(SESSION_KEY, "true");
    const start = window.requestAnimationFrame(() => {
      setShouldAnimate(true);
    });

    const timer = window.setTimeout(() => {
      setShouldAnimate(false);
    }, duration + 320);

    return () => {
      window.cancelAnimationFrame(start);
      window.clearTimeout(timer);
    };
  }, [isHome]);

  const staticStyle = useMemo(
    () =>
      isAnimating
        ? {
            opacity: 0,
            animation: `alkc-logo-fade-in 420ms ease-out ${Math.max(totalDurationMs - 240, 0)}ms forwards`,
          }
        : undefined,
    [isAnimating, totalDurationMs],
  );

  return (
    <span className="relative inline-flex h-11 w-[54px] items-center justify-center">
      <span className="absolute inset-0 flex items-center justify-center" style={isAnimating ? staticStyle : undefined}>
        <AlkcLogoMark className="h-11 w-auto text-[var(--color-primary)]" />
      </span>
      {isAnimating ? (
        <span className="absolute inset-0 flex items-center justify-center">
          <AlkcLogoMark
            mode="outline"
            animate
            totalDurationMs={totalDurationMs}
            className="h-11 w-auto text-[var(--color-primary)]"
          />
        </span>
      ) : null}
    </span>
  );
}
