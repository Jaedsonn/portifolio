"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { CommunityEntry } from "@/lib/constants";

/**
 * Photo-first horizontal carousel (spec §3.4). CSS scroll-snap does the
 * scrolling; the only JS is tracking the active card for the dots and the
 * desktop arrow buttons. No auto-play, no third-party library.
 */
export function CommunityCarousel({ items }: { items: CommunityEntry[] }) {
  const scrollerRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const syncState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;

    // Active card = the one whose left edge is nearest the scroll position.
    const cards = Array.from(el.children) as HTMLElement[];
    let nearest = 0;
    let min = Infinity;
    cards.forEach((card, i) => {
      const dist = Math.abs(card.offsetLeft - el.scrollLeft - el.clientLeft);
      if (dist < min) {
        min = dist;
        nearest = i;
      }
    });
    setActive(nearest);
    setAtStart(el.scrollLeft <= 1);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 1);
  }, []);

  useEffect(() => {
    syncState();
  }, [syncState]);

  const scrollToIndex = (i: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.children[i] as HTMLElement | undefined;
    if (card) el.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
  };

  const step = (dir: -1 | 1) =>
    scrollToIndex(Math.min(items.length - 1, Math.max(0, active + dir)));

  return (
    <div className="group relative">
      <ul
        ref={scrollerRef}
        onScroll={syncState}
        className="no-scrollbar flex snap-x snap-mandatory gap-10 overflow-x-auto px-2 py-10"
      >
        {items.map((entry) => (
          <li
            key={entry.title}
            style={{
              aspectRatio: `${entry.width} / ${entry.height}`,
              // Blurred colored glow behind the image, in the org's color.
              boxShadow: entry.isGradient
                ? "0 0px 20px 1px rgba(139,92,246,.8), 0 0px 20px 1px rgba(34,197,94,.65)"
                : `0 0px 20px 1px color-mix(in srgb, ${
                    entry.accentColor ?? "var(--accent-default)"
                  } 88%, transparent)`,
            }}
            className="relative h-[360px] w-auto shrink-0 snap-start overflow-hidden rounded-lg border border-border bg-surface sm:h-[420px]"
          >
            {/* Photo fills the whole card; the card's ratio matches the image,
                so it renders as the image's natural rectangle (no crop). */}
            <Image
              src={entry.image}
              alt={entry.title}
              fill
              sizes="(min-width: 640px) 460px, 400px"
              className="object-cover"
            />

            {entry.badge && (
              <span className="absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-1 text-xs font-medium shadow-sm backdrop-blur">
                {entry.badge}
              </span>
            )}

            {/* Transparent footer overlaid on the image — the description. */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent px-4 pb-4 pt-10">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-medium leading-tight text-white">
                  {entry.title}
                </h3>
                <span className="shrink-0 text-xs text-white/70">
                  {entry.date}
                </span>
              </div>
              <p className="mt-1 text-sm text-white/85">{entry.context}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* Desktop arrows — appear on hover, hidden at the respective edge. */}
      <button
        type="button"
        aria-label="Anterior"
        onClick={() => step(-1)}
        className={`absolute left-2 top-1/2 hidden -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 p-2 opacity-0 shadow-sm backdrop-blur transition-opacity hover:bg-background md:flex ${
          atStart ? "" : "group-hover:opacity-100"
        }`}
        disabled={atStart}
      >
        <ChevronLeft className="h-4 w-4" />
      </button>
      <button
        type="button"
        aria-label="Próximo"
        onClick={() => step(1)}
        className={`absolute right-2 top-1/2 hidden -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background/90 p-2 opacity-0 shadow-sm backdrop-blur transition-opacity hover:bg-background md:flex ${
          atEnd ? "" : "group-hover:opacity-100"
        }`}
        disabled={atEnd}
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      {/* Dot indicators */}
      <div className="mt-4 flex justify-center gap-2">
        {items.map((entry, i) => (
          <button
            key={entry.title}
            type="button"
            aria-label={`Ir para ${entry.title}`}
            aria-current={i === active}
            onClick={() => scrollToIndex(i)}
            className={`h-1.5 rounded-full transition-all ${
              i === active
                ? "w-5 bg-foreground/70"
                : "w-1.5 bg-foreground/25 hover:bg-foreground/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
