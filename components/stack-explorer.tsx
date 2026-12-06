"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { AnimatePresence, MotionConfig, animate, motion, useMotionValue, useReducedMotion, type MotionValue } from "motion/react";
import type { Stack } from "@/lib/content";
import { CursorBubble, usePointerFollow } from "@/components/motion/cursor-preview";
import { FINE_POINTER, useMediaQuery } from "@/lib/use-media-query";

/** Width changes and the carousel's own moves: quick, no bounce, interruptible. */
const LAYOUT = { type: "spring", duration: 0.4, bounce: 0 } as const;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/**
 * Stack carousel + the "Onde e como usei" section right below it, sharing one
 * selection. Picking a stack expands its card in place (the others step back)
 * and the section below re-renders that stack's projects and jobs in a short
 * cascade. The card offers "Ver onde usei ↓" to scroll there: selecting never
 * moves the page by itself, so the expanded card stays where the eye is.
 */
export function StackExplorer({ stacks }: { stacks: Stack[] }) {
  const reduce = useReducedMotion();
  const [selected, setSelected] = useState<string | null>(null);
  const usage = useRef<HTMLElement>(null);
  const stack = stacks.find((s) => s.slug === selected) ?? null;

  function goToUsage() {
    const el = usage.current;
    if (!el) return;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    el.focus({ preventScroll: true });
  }

  return (
    <MotionConfig reducedMotion="user">
      <StackCarousel stacks={stacks} selected={selected} onSelect={setSelected} onGo={goToUsage} />
      <div className="wrap">
        <StackUsage ref={usage} stack={stack} />
      </div>
    </MotionConfig>
  );
}

type CarouselProps = {
  stacks: Stack[];
  selected: string | null;
  onSelect: (slug: string | null) => void;
  onGo: () => void;
};

/**
 * Mouse: the track is dragged with Motion (1:1 under the pointer, then
 * inertia), horizontal trackpad/shift-wheel also moves it, and a round label
 * follows the cursor on a spring. Touch: plain native horizontal scroll with
 * snap points, which already has the platform's own physics, plus a press
 * state on the card.
 */
function StackCarousel({ stacks, selected, onSelect, onGo }: CarouselProps) {
  const fine = useMediaQuery(FINE_POINTER);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const x = useMotionValue(0);
  const follow = usePointerFollow();
  const [inside, setInside] = useState(false);
  const [target, setTarget] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const moved = useRef(false);

  useHorizontalWheel(viewport, track, x, fine);

  /** After a card resizes, slide the track just enough to show all of it. */
  function reveal(slug: string) {
    requestAnimationFrame(() => {
      const v = viewport.current;
      const card = track.current?.querySelector<HTMLElement>(`[data-slug="${slug}"]`);
      if (!v || !card) return;
      if (!fine) {
        card.scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" });
        return;
      }
      const pad = parseFloat(getComputedStyle(track.current!).paddingLeft) || 0;
      const left = card.offsetLeft + x.get();
      const right = left + card.offsetWidth;
      let next = x.get();
      if (right > v.clientWidth - pad) next -= right - (v.clientWidth - pad);
      if (left + (next - x.get()) < pad) next = pad - card.offsetLeft;
      animate(x, clamp(next, minX(v, track.current!), 0), LAYOUT);
    });
  }

  function choose(slug: string) {
    if (moved.current) return; // that pointer-up ended a drag, not a click
    const next = selected === slug ? null : slug;
    onSelect(next);
    if (next) {
      if (!fine) navigator.vibrate?.(8);
      reveal(next);
    }
  }

  const label = dragging
    ? "Arrastar"
    : target === "go"
      ? "Ver usos"
      : target
        ? target === selected
          ? "Recolher"
          : "Expandir"
        : "Arrastar";

  return (
    <>
      <div
        ref={viewport}
        className="stacks-viewport"
        onPointerEnter={(e) => {
          follow.handlers.onPointerEnter(e);
          if (e.pointerType === "mouse") setInside(true);
        }}
        onPointerMove={follow.handlers.onPointerMove}
        onPointerLeave={() => setInside(false)}
        onPointerDownCapture={() => (moved.current = false)}
      >
        <motion.ul
          ref={track}
          className="stack-track"
          data-has-selection={selected ? true : undefined}
          aria-label="Stacks"
          style={fine ? { x } : undefined}
          drag={fine ? "x" : false}
          dragConstraints={viewport}
          dragElastic={0.06}
          dragTransition={{ power: 0.3, timeConstant: 280, bounceStiffness: 400, bounceDamping: 40 }}
          onDragStart={() => {
            moved.current = true;
            setDragging(true);
          }}
          onDragEnd={() => setDragging(false)}
        >
          {stacks.map((s) => {
            const on = selected === s.slug;
            return (
              <motion.li
                key={s.slug}
                layout
                transition={LAYOUT}
                className="stack-card"
                data-slug={s.slug}
                data-selected={on || undefined}
                style={{ borderRadius: 18 }}
              >
                <motion.button
                  layout="position"
                  transition={LAYOUT}
                  type="button"
                  className="stack-hit"
                  aria-expanded={on}
                  aria-controls="stack-uso"
                  onClick={() => choose(s.slug)}
                  onFocus={(e) => e.currentTarget.matches(":focus-visible") && reveal(s.slug)}
                  onPointerEnter={() => setTarget(s.slug)}
                  onPointerLeave={() => setTarget(null)}
                >
                  <span className="stack-group">{s.group}</span>
                  <span className="stack-name">{s.name}</span>
                  <span className="stack-count">
                    {s.uses.length} {s.uses.length === 1 ? "uso" : "usos"}
                  </span>
                </motion.button>

                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      layout="position"
                      className="stack-detail"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1, transition: { duration: 0.25, ease: EASE_OUT, delay: 0.12 } }}
                      exit={{ opacity: 0, transition: { duration: 0.1 } }}
                    >
                      <div>
                        <p className="stack-practice">
                          {s.level} · {s.time}
                        </p>
                        <p className="stack-summary">{s.summary}</p>
                      </div>
                      <button
                        type="button"
                        className="stack-go"
                        onClick={onGo}
                        onPointerEnter={() => setTarget("go")}
                        onPointerLeave={() => setTarget(s.slug)}
                      >
                        Ver onde usei ↓
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
      {fine && <CursorBubble follow={follow} visible={inside} label={label} />}
    </>
  );
}

function minX(v: HTMLElement, t: HTMLElement) {
  return Math.min(0, v.clientWidth - t.offsetWidth);
}

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

/**
 * Trackpads scroll sideways: let that move the dragged track too (and
 * shift + wheel on a mouse). Vertical wheel is left alone so the page scrolls.
 */
function useHorizontalWheel(
  viewport: RefObject<HTMLDivElement | null>,
  track: RefObject<HTMLUListElement | null>,
  x: MotionValue<number>,
  enabled: boolean,
) {
  useEffect(() => {
    const v = viewport.current;
    if (!v || !enabled) return;
    function onWheel(e: WheelEvent) {
      const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
      if (Math.abs(dx) <= Math.abs(e.shiftKey ? 0 : e.deltaY)) return;
      e.preventDefault();
      x.stop();
      x.set(clamp(x.get() - dx, minX(v!, track.current!), 0));
    }
    v.addEventListener("wheel", onWheel, { passive: false });
    return () => v.removeEventListener("wheel", onWheel);
  }, [viewport, track, x, enabled]);
}

/** Item cascade: 40ms apart, each well under 350ms. */
const LIST = { show: { transition: { staggerChildren: 0.04 } } };
const ITEM = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE_OUT } },
  exit: { opacity: 0, transition: { duration: 0.12 } },
};

function StackUsage({ stack, ref }: { stack: Stack | null; ref: RefObject<HTMLElement | null> }) {
  return (
    <section ref={ref} id="stack-uso" className="usage" aria-labelledby="usage-title" tabIndex={-1}>
      <header className="usage-head">
        <p className="eyebrow">Onde e como usei</p>
        <h3 id="usage-title" className="usage-title">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={stack?.slug ?? "none"}
              className="usage-title-text"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease: EASE_OUT } }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
            >
              {stack ? stack.name : "Escolha uma stack"}
            </motion.span>
          </AnimatePresence>
        </h3>
      </header>

      <p className="sr-only" aria-live="polite">
        {stack ? `${stack.uses.length} ${stack.uses.length === 1 ? "uso" : "usos"} de ${stack.name}` : ""}
      </p>

      <AnimatePresence mode="wait" initial={false}>
        {stack ? (
          <motion.ol key={stack.slug} className="usage-list" variants={LIST} initial="hidden" animate="show" exit="exit">
            {stack.uses.map((u) => (
              <motion.li key={`${u.where}-${u.how}`} className="usage-item" variants={ITEM}>
                <p className="usage-kind">
                  <span data-kind={u.kind}>{u.kind}</span>
                  <span>{u.period}</span>
                </p>
                <div>
                  <p className="usage-where">{u.where}</p>
                  <p className="usage-how">{u.how}</p>
                </div>
                {u.href ? (
                  <a className="usage-link" href={u.href} target="_blank" rel="noreferrer">
                    Código ↗
                  </a>
                ) : (
                  <span />
                )}
              </motion.li>
            ))}
          </motion.ol>
        ) : (
          <motion.p
            key="empty"
            className="usage-empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.1 } }}
          >
            Toque numa stack acima para ver os projetos e as experiências em que ela resolveu um problema de verdade.
          </motion.p>
        )}
      </AnimatePresence>
    </section>
  );
}
