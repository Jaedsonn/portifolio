"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import type { Project } from "@/lib/content";
import { ProjectPoster } from "@/components/project-poster";
import { ProjectCase, MORPH } from "@/components/project-case";

/**
 * Project showcase. Each row is the project itself: clicking it grows the
 * row's surface into the full case study while its poster flies into place
 * (shared `layoutId`s), and closing sends both back to the row. Being springs
 * on layout, a close mid-open turns around from wherever it is.
 *
 * While scrolling, each title drifts a few pixels sideways (alternating
 * direction): typography that answers the scroll without hijacking it.
 */
export function ProjectShowcase({ projects }: { projects: Project[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const project = projects.find((p) => p.slug === open) ?? null;

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup>
        <ol className="showcase">
          {projects.map((p, i) => (
            <ShowcaseRow
              key={p.slug}
              project={p}
              index={i}
              open={open === p.slug}
              onOpen={(el) => {
                trigger.current = el;
                setOpen(p.slug);
              }}
            />
          ))}
        </ol>

        <AnimatePresence onExitComplete={() => trigger.current?.focus({ preventScroll: true })}>
          {project && <ProjectCase key={project.slug} project={project} onClose={() => setOpen(null)} />}
        </AnimatePresence>
      </LayoutGroup>
    </MotionConfig>
  );
}

type RowProps = {
  project: Project;
  index: number;
  open: boolean;
  onOpen: (el: HTMLButtonElement) => void;
};

function ShowcaseRow({ project: p, index, open, onOpen }: RowProps) {
  const reduce = useReducedMotion();
  const row = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: row, offset: ["start end", "end start"] });
  const dir = index % 2 === 0 ? 1 : -1;
  const drift = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [dir * 28, dir * -28]);

  return (
    <li ref={row} className="show-row">
      <button
        type="button"
        className="show-hit"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={(e) => onOpen(e.currentTarget)}
      >
        {/* The surface that becomes the case study's page. */}
        {!open && (
          <motion.span layoutId={`case-bg-${p.slug}`} className="show-bg" style={{ borderRadius: 16 }} transition={MORPH}>
            <span className="show-bg-fill" />
          </motion.span>
        )}
        <span className="show-num">{String(index + 1).padStart(2, "0")}</span>
        <span className="show-text">
          <motion.span className="show-title" style={{ x: drift }}>
            {p.name}
          </motion.span>
          <span className="show-summary">{p.summary}</span>
          <span className="show-meta">
            <span>{p.category}</span>
            <span>{p.year}</span>
          </span>
        </span>
        {/* The box keeps its size while the poster is away, so nothing reflows. */}
        <span className="show-media" aria-hidden="true">
          {!open && (
            <motion.span
              layoutId={`case-media-${p.slug}`}
              className="show-media-inner"
              style={{ borderRadius: 12 }}
              transition={MORPH}
            >
              <ProjectPoster project={p} sizes="(max-width: 760px) 92vw, 18vw" />
            </motion.span>
          )}
        </span>
      </button>
    </li>
  );
}
