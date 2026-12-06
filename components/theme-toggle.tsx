"use client";

import { useEffect } from "react";

/**
 * Light/dark switch. The new theme is revealed as a circle growing out of the
 * button (a View Transition: two snapshots and one clip-path, so the browser
 * doesn't repaint every element's colors frame by frame). Without View
 * Transitions, or with reduced motion, it switches instantly.
 *
 * Until the visitor picks, the page follows the system setting live.
 */
export function ThemeToggle() {
  useEffect(() => {
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    function follow() {
      if (localStorage.getItem("theme")) return;
      document.documentElement.dataset.theme = mql.matches ? "dark" : "light";
    }
    mql.addEventListener("change", follow);
    return () => mql.removeEventListener("change", follow);
  }, []);

  function toggle(e: React.MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const apply = () => {
      root.dataset.theme = next;
      try {
        localStorage.setItem("theme", next);
      } catch {
        // Private mode: the switch still works for this visit.
      }
    };

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || calm) return apply();

    const b = e.currentTarget.getBoundingClientRect();
    const cx = b.left + b.width / 2;
    const cy = b.top + b.height / 2;
    const r = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy));

    document.startViewTransition(apply).ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${cx}px ${cy}px)`, `circle(${r}px at ${cx}px ${cy}px)`] },
        { duration: 500, easing: "cubic-bezier(0.77, 0, 0.175, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  }

  return (
    <button type="button" className="theme" onClick={toggle} aria-label="Alternar tema claro e escuro">
      <svg viewBox="0 0 16 16" aria-hidden="true">
        <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeWidth="1.25" />
        <path d="M8 1.75a6.25 6.25 0 0 1 0 12.5z" fill="currentColor" />
      </svg>
    </button>
  );
}
