"use client";

import { useSyncExternalStore } from "react";

/**
 * Subscribes to a media query. `false` on the server, so cursor-only effects
 * start off and switch on after hydration instead of flashing.
 */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Mouse or trackpad: the only input where "follow the cursor" means anything. */
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";
