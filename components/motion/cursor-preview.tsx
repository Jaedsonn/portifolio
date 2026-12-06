"use client";

import type { ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, type MotionValue } from "motion/react";

/** The card trails the cursor with a soft, elastic lag; the bubble is tighter, so the two separate a little in motion. */
const CARD = { stiffness: 150, damping: 18, mass: 0.6 };
const BUBBLE = { stiffness: 320, damping: 26, mass: 0.5 };
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

type Point = { x: MotionValue<number>; y: MotionValue<number> };

/**
 * Tracks the mouse over a list and exposes two spring-smoothed copies of its
 * position (card and bubble). Spread `handlers` on the list element.
 */
export function usePointerFollow() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const card = { x: useSpring(x, CARD), y: useSpring(y, CARD) };
  const bubble = { x: useSpring(x, BUBBLE), y: useSpring(y, BUBBLE) };

  const handlers = {
    onPointerEnter(e: React.PointerEvent) {
      if (e.pointerType !== "mouse") return;
      // Start under the cursor instead of flying in from the corner.
      for (const v of [x, card.x, bubble.x]) v.jump(e.clientX);
      for (const v of [y, card.y, bubble.y]) v.jump(e.clientY);
    },
    onPointerMove(e: React.PointerEvent) {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
    },
  };

  return { card, bubble, handlers };
}

type CursorPreviewProps = {
  follow: { card: Point; bubble: Point };
  visible: boolean;
  /** Which slide is showing. Keep the last one while hiding, so it doesn't flicker. */
  index: number;
  slides: ReactNode[];
  /** Optional round label that rides along (e.g. "Abrir" when rows are clickable). */
  bubble?: string;
  /** Extra class for sizing (`float-card--photo`, …). */
  className?: string;
};

/**
 * Floating card that follows the cursor. Switching rows slides an inner strip
 * to the next slide (one continuous move, never a cut); hiding scales the card
 * out where it is. Only `transform` and `opacity` animate.
 */
export function CursorPreview({ follow, visible, index, slides, bubble, className }: CursorPreviewProps) {
  const reduce = useReducedMotion();
  return (
    <>
      <motion.div className="float" style={follow.card} aria-hidden="true">
        <motion.div
          className={className ? `float-card ${className}` : "float-card"}
          initial={false}
          animate={visible ? { scale: 1, opacity: 1 } : { scale: reduce ? 1 : 0.9, opacity: 0 }}
          transition={{ duration: visible ? 0.35 : 0.2, ease: EASE_OUT }}
        >
          <div className="float-strip" style={{ transform: `translateY(${-index * 100}%)` }}>
            {slides.map((slide, i) => (
              <div className="float-slide" key={i}>
                {slide}
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
      {bubble && (
        <motion.div className="float" style={follow.bubble} aria-hidden="true">
          <motion.div
            className="float-bubble"
            initial={false}
            animate={visible ? { scale: 1, opacity: 1 } : { scale: reduce ? 1 : 0.6, opacity: 0 }}
            transition={{ duration: visible ? 0.3 : 0.18, ease: EASE_OUT }}
          >
            {bubble}
          </motion.div>
        </motion.div>
      )}
    </>
  );
}

/**
 * Just the round label that rides with the cursor (no card). Used where the
 * hovered thing is already on screen and the cursor only says what a click
 * does ("Expandir", "Arrastar").
 */
export function CursorBubble({ follow, visible, label }: { follow: { bubble: Point }; visible: boolean; label: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className="float" style={follow.bubble} aria-hidden="true">
      <motion.div
        className="float-bubble"
        initial={false}
        animate={visible ? { scale: 1, opacity: 1 } : { scale: reduce ? 1 : 0.6, opacity: 0 }}
        transition={{ duration: visible ? 0.25 : 0.15, ease: EASE_OUT }}
      >
        {label}
      </motion.div>
    </motion.div>
  );
}
