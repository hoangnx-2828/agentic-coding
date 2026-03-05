"use client";

import { useEffect, useRef, useState } from "react";

type UseScrollSpyOptions = {
  sectionIds: string[];
  rootMargin?: string;
};

export function useScrollSpy({
  sectionIds,
  rootMargin = "-100px 0px -80% 0px",
}: UseScrollSpyOptions) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? "");
  const isScrollingRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isScrollingRef.current) return;

        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin, threshold: 0 }
    );

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [sectionIds, rootMargin]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    isScrollingRef.current = true;
    setActiveId(id);

    element.scrollIntoView({
      behavior: prefersReducedMotion ? "instant" : "smooth",
    });

    setTimeout(() => {
      isScrollingRef.current = false;
    }, prefersReducedMotion ? 50 : 600);
  };

  return { activeId, scrollToSection };
}
