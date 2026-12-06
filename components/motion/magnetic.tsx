"use client";

import { createContext, useContext, useRef, type ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";

/**
 * Light mass + moderate damping: it tracks the cursor with a touch of weight
 * and settles back with one small overshoot. A spring keeps its velocity, so
 * if the cursor changes its mind mid-flight the element turns around smoothly
 * instead of restarting.
 */
const SPRING = { stiffness: 150, damping: 15, mass: 0.1 };

type Pull = { x: MotionValue<number>; y: MotionValue<number> };
const PullContext = createContext<Pull | null>(null);

type MagneticProps = {
  children: ReactNode;
  /** Share of the cursor offset the element follows, 0–1. */
  strength?: number;
  /** Extra invisible reach around the element, in px: the pull starts before the cursor touches it. */
  reach?: number;
  className?: string;
};

/**
 * Pulls its child toward the pointer.
 *
 * The outer span is the hit area. It never moves, so the rect measured on
 * enter stays valid (measuring the moving child would feed its own offset
 * back into the math). Padding + equal negative margin widen the reach
 * without changing layout. Mouse only: touch has no "approach".
 */
export function Magnetic({ children, strength = 0.35, reach = 12, className }: MagneticProps) {
  const reduce = useReducedMotion();
  const area = useRef<HTMLSpanElement>(null);
  const rect = useRef<DOMRect | null>(null);
  const scrollAtMeasure = useRef(0);

  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const x = useSpring(targetX, SPRING);
  const y = useSpring(targetY, SPRING);

  function onEnter(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || reduce) return;
    measure();
  }

  function measure() {
    rect.current = area.current?.getBoundingClientRect() ?? null;
    scrollAtMeasure.current = window.scrollY;
  }

  function onMove(e: React.PointerEvent) {
    if (!rect.current || e.pointerType !== "mouse") return;
    // Wheel-scrolling while hovering moves the element under a still cursor:
    // re-measure then, and only then (one read, no per-move layout).
    if (window.scrollY !== scrollAtMeasure.current) measure();
    const r = rect.current;
    if (!r) return;
    targetX.set((e.clientX - (r.left + r.width / 2)) * strength);
    targetY.set((e.clientY - (r.top + r.height / 2)) * strength);
  }

  function onLeave() {
    rect.current = null;
    targetX.set(0);
    targetY.set(0);
  }

  return (
    <PullContext.Provider value={{ x, y }}>
      <span
        ref={area}
        className={className ? `magnetic ${className}` : "magnetic"}
        style={{ padding: reach, margin: -reach }}
        onPointerEnter={onEnter}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <motion.span className="magnetic-body" style={{ x, y }}>
          {children}
        </motion.span>
      </span>
    </PullContext.Provider>
  );
}

/**
 * An inner layer (a label, an icon) that travels a little further than its
 * Magnetic parent. That difference is what reads as depth.
 */
export function MagneticLayer({ children, depth = 0.4, className }: { children: ReactNode; depth?: number; className?: string }) {
  const pull = useContext(PullContext);
  const zero = useMotionValue(0);
  const x = useTransform(pull?.x ?? zero, (v) => v * depth);
  const y = useTransform(pull?.y ?? zero, (v) => v * depth);
  return (
    <motion.span className={className} style={{ x, y }}>
      {children}
    </motion.span>
  );
}
