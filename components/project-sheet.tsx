"use client";

import { useEffect, useRef } from "react";
import { motion, useDragControls, useReducedMotion, type PanInfo } from "motion/react";
import type { Project } from "@/lib/content";
import { ProjectPoster } from "@/components/project-poster";
import { Pill } from "@/components/pill";

/** No bounce: a heavy sheet settling should feel weighty, not springy. */
const SHEET = { type: "spring", duration: 0.5, bounce: 0 } as const;
const FADE = { duration: 0.25, ease: [0.23, 1, 0.32, 1] } as const;

/**
 * Bottom sheet with a project's details. Rises from the bottom and leaves the
 * same way. The grip drags it 1:1; letting go past 140px, or with a downward
 * flick, dismisses it. Because the transition is a spring, a close that's
 * interrupted (re-grabbed) continues from where it is, with its velocity.
 */
export function ProjectSheet({ project, onClose }: { project: Project; onClose: () => void }) {
  const reduce = useReducedMotion();
  const drag = useDragControls();
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });
  const titleId = `sheet-${project.slug}`;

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

  function onDragEnd(_: PointerEvent, info: PanInfo) {
    if (info.offset.y > 140 || info.velocity.y > 600) onClose();
  }

  const off = reduce ? { opacity: 0 } : { y: "100%" };
  const on = reduce ? { opacity: 1 } : { y: 0 };

  return (
    <div className="sheet-layer">
      <motion.div
        className="sheet-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={FADE}
        onClick={onClose}
      />
      <motion.div
        ref={panel}
        className="sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        initial={off}
        animate={on}
        exit={off}
        transition={reduce ? FADE : SHEET}
        drag={reduce ? false : "y"}
        dragListener={false}
        dragControls={drag}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0.04, bottom: 1 }}
        onDragEnd={onDragEnd}
      >
        <div className="sheet-grip" onPointerDown={(e) => drag.start(e)} aria-hidden="true">
          <span />
        </div>
        <button ref={close} type="button" className="sheet-close" onClick={onClose} aria-label="Fechar detalhes">
          <svg viewBox="0 0 16 16" aria-hidden="true">
            <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </button>

        <div className="sheet-body">
          <div className="sheet-art">
            <ProjectPoster project={project} sizes="(max-width: 760px) 92vw, 440px" />
          </div>
          <div className="sheet-text">
            <p className="eyebrow">
              {project.category} · {project.year}
            </p>
            <h2 id={titleId}>{project.name}</h2>
            <p className="sheet-desc">{project.description}</p>
            <ul className="sheet-points">
              {project.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
            <p className="sheet-stack">{project.stack.join(" · ")}</p>
            <Pill href={project.href} external>
              Ver no GitHub <span aria-hidden="true">↗</span>
            </Pill>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
