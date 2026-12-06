"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import type { Project } from "@/lib/content";
import { ProjectPoster } from "@/components/project-poster";
import { Pill } from "@/components/pill";

/** Shared-layout morph: a spring, so it can be interrupted and reversed mid-flight. */
export const MORPH = { type: "spring", duration: 0.5, bounce: 0.08 } as const;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/**
 * Content arrives while the surface is still growing (no waiting for the
 * morph to finish), each block 35ms after the previous; on close it all
 * leaves at once and fast, because closing is the user moving on.
 */
function rise(i: number) {
  return {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE_OUT, delay: 0.08 + i * 0.035 } },
    exit: { opacity: 0, transition: { duration: 0.12 } },
  };
}

/**
 * The expanded project: a full-page case study. Its background and poster
 * share `layoutId`s with the row it came from. Esc or the close button folds
 * it back; focus is trapped inside while open and returns to the row after.
 */
export function ProjectCase({ project: p, onClose }: { project: Project; onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });
  const titleId = `case-${p.slug}`;

  useEffect(() => {
    close.current?.focus({ preventScroll: true });
    const root = document.documentElement;
    root.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onCloseRef.current();
      if (e.key !== "Tab" || !panel.current) return;
      const items = [...panel.current.querySelectorAll<HTMLElement>("a[href], button")];
      const i = items.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : (i + 1) % items.length;
      e.preventDefault();
      items[next]?.focus();
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      root.style.overflow = "";
    };
  }, []);

  return (
    <motion.div className="case-layer" layoutRoot>
      <motion.div layoutId={`case-bg-${p.slug}`} className="case-bg" style={{ borderRadius: 0 }} transition={MORPH} />

      <motion.div
        ref={panel}
        className="case-scroll"
        layoutScroll
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <motion.button
          ref={close}
          type="button"
          className="case-close"
          aria-label="Fechar estudo de caso"
          onClick={onClose}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, transition: { duration: 0.25, ease: EASE_OUT, delay: 0.15 } }}
          exit={{ opacity: 0, transition: { duration: 0.1 } }}
        >
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </motion.button>

        <div className="wrap case-inner">
          <motion.header className="case-head" {...rise(0)}>
            <p className="eyebrow">
              {p.category} · {p.year}
            </p>
            <h2 id={titleId}>{p.name}</h2>
            <p className="case-summary">{p.summary}</p>
          </motion.header>

          <div className="case-body">
            <motion.div layoutId={`case-media-${p.slug}`} className="case-media" style={{ borderRadius: 12 }} transition={MORPH}>
              <ProjectPoster project={p} sizes="(max-width: 760px) 92vw, 42vw" />
            </motion.div>

            <div className="case-text">
              <motion.section {...rise(1)}>
                <h3>Contexto</h3>
                <p>{p.description}</p>
              </motion.section>

              <motion.section {...rise(2)}>
                <h3>O que eu fiz</h3>
                <ul className="case-list">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </motion.section>

              <motion.section {...rise(3)}>
                <h3>Arquitetura e decisões</h3>
                <dl className="case-decisions">
                  {p.decisions.map((d) => (
                    <div key={d.title}>
                      <dt>{d.title}</dt>
                      <dd>{d.body}</dd>
                    </div>
                  ))}
                </dl>
              </motion.section>

              <motion.footer className="case-foot" {...rise(4)}>
                <ul className="case-stack" aria-label="Stack">
                  {p.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                <Pill href={p.href} external>
                  Ver no GitHub ↗
                </Pill>
              </motion.footer>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
