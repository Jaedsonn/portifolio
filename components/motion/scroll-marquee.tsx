"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useInView, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useVelocity } from "motion/react";

/**
 * A type strip that drifts on its own and answers the scroll: scrolling down
 * pushes it faster in its direction, scrolling up turns it around, and it
 * eases back to the resting drift when the page stops.
 *
 * The drift is a Web Animations API loop on `transform`, so the compositor
 * plays it off the main thread: hydration, a long task or a heavy scroll
 * handler can't make it stutter. Scroll only changes the loop's playback rate
 * (a cheap call, and only when the rate actually moves), never a per-frame
 * style write. Two identical copies wrap from 0 to -50%, so the loop has no
 * seam. Paused while off screen; static under reduced motion.
 */
export function ScrollMarquee({ children, speed = 2.5 }: { children: ReactNode; speed?: number }) {
  const reduce = useReducedMotion();
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const anim = useRef<Animation | null>(null);
  const rate = useRef(1);
  const direction = useRef(1);
  const visible = useInView(root);

  const { scrollY } = useScroll();
  // Smoothed, so a trackpad flick reads as a push rather than a jolt.
  const smooth = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });

  useEffect(() => {
    const el = track.current;
    if (!el || reduce) return;
    // `speed` is % of one copy per second; one copy is half the track.
    const duration = 100_000 / speed;
    const a = el.animate([{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }], {
      duration,
      iterations: Infinity,
      easing: "linear",
    });
    // Start deep into the loop so playing backwards (scroll up) never runs
    // into time 0, where a reversed animation would finish and stop.
    a.currentTime = duration * 10_000;
    anim.current = a;
    return () => {
      a.cancel();
      anim.current = null;
    };
  }, [reduce, speed]);

  useEffect(() => {
    const a = anim.current;
    if (!a) return;
    if (visible) a.play();
    else a.pause();
  }, [visible, reduce]);

  useMotionValueEvent(smooth, "change", (v) => {
    const a = anim.current;
    // Applied even while paused off screen: the spring settles there too,
    // and skipping it would leave the loop stuck at the last fast rate.
    if (!a) return;
    // px/s of scroll → extra speed: 1000px/s = 5× the resting drift.
    const boost = v / 200;
    if (boost < -0.05) direction.current = -1;
    else if (boost > 0.05) direction.current = 1;
    // Near rest, land exactly on the resting drift instead of stalling just above it.
    const next = Math.abs(boost) < 0.05 ? direction.current : direction.current * (1 + Math.abs(boost));
    if (next === rate.current || (Math.abs(next - rate.current) < 0.05 && Math.abs(next) !== 1)) return;
    rate.current = next;
    a.updatePlaybackRate(next);
  });

  return (
    <div ref={root} className="marquee" aria-hidden="true">
      <div ref={track} className="marquee-track">
        <div className="marquee-copy">{children}</div>
        <div className="marquee-copy">{children}</div>
      </div>
    </div>
  );
}
