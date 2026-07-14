"use client";

import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

type RevealElement = "div" | "section" | "article" | "aside";

type RevealOnScrollProps = {
  as?: RevealElement;
  className?: string;
  children: ReactNode;
  delayMs?: number;
};

export function RevealOnScroll({
  as = "div",
  className,
  children,
  delayMs = 0,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;

    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }

        setIsVisible(true);
        observer.disconnect();
      },
      {
        threshold: 0.18,
        rootMargin: "0px 0px -8% 0px",
      },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  const setNode = (node: HTMLElement | null) => {
    ref.current = node;
  };

  const sharedProps = {
    className,
    "data-reveal": true,
    "data-visible": isVisible ? "true" : "false",
    style: { transitionDelay: `${delayMs}ms` },
  };

  if (as === "section") {
    return (
      <section ref={setNode} {...sharedProps}>
        {children}
      </section>
    );
  }

  if (as === "article") {
    return (
      <article ref={setNode} {...sharedProps}>
        {children}
      </article>
    );
  }

  if (as === "aside") {
    return (
      <aside ref={setNode} {...sharedProps}>
        {children}
      </aside>
    );
  }

  return (
    <div ref={setNode} {...sharedProps}>
      {children}
    </div>
  );
}
