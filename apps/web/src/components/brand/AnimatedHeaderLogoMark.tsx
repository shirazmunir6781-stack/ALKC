"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { AlkcLogoMark } from "@/components/brand/AlkcLogoMark";

const SESSION_KEY = "alkc-header-logo-animation-played-v3";

type LogoPhase = "static" | "animating";

export function AnimatedHeaderLogoMark() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<LogoPhase>("static");
  const [durationMs, setDurationMs] = useState(2000);
  const [mounted, setMounted] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    setMounted(true);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 640px)").matches;
    const duration = isMobile ? 1700 : 2000;
    setDurationMs(duration);

    if (!isHome || reduced) {
      setPhase("static");
      return;
    }

    // Replay only once per tab session
    if (window.sessionStorage.getItem(SESSION_KEY) === "true") {
      setPhase("static");
      return;
    }

    window.sessionStorage.setItem(SESSION_KEY, "true");
    setPhase("animating");

    const timer = window.setTimeout(() => {
      setPhase("static");
    }, duration + 80);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isHome]);

  // SSR / first paint: always show solid logo so mobile never gets a blank mark
  const animate = mounted && phase === "animating";

  return (
    <span className="relative inline-flex h-11 w-[54px] shrink-0 items-center justify-center overflow-visible">
      <AlkcLogoMark
        animate={animate}
        totalDurationMs={durationMs}
        className="h-11 w-[54px] text-[var(--color-primary)]"
      />
    </span>
  );
}
