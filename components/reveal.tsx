"use client";

import { useEffect } from "react";

/**
 * Scroll-reveal wiring (spec §4A). A single client island that finds every
 * `[data-reveal]` element rendered by the (server) sections and fades them in
 * as they enter the viewport, with a light per-element stagger. Elements are
 * pre-hidden in CSS (globals.css) so there's no flash before this runs.
 *
 * Honours `prefers-reduced-motion`: reveals everything immediately, no observer.
 */
export function ScrollReveal() {
  useEffect(() => {
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );
    if (els.length === 0) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) {
      els.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    els.forEach((el, i) => {
      el.style.transitionDelay = `${Math.min(i, 6) * 55}ms`;
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
