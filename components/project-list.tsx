"use client";

import { useRef, useState } from "react";
import { AnimatePresence } from "motion/react";
import type { Project } from "@/lib/content";
import { CursorPreview, usePointerFollow } from "@/components/motion/cursor-preview";
import { ProjectPoster } from "@/components/project-poster";
import { ProjectSheet } from "@/components/project-sheet";
import { FINE_POINTER, useMediaQuery } from "@/lib/use-media-query";

/**
 * Editorial project index.
 *
 * Mouse on a wide screen: hovering a row summons a poster card that follows
 * the cursor (see CursorPreview). Touch or narrow screens: rows become
 * tappable cards with the poster inline. Either way, a row opens the sheet.
 */
export function ProjectList({ projects }: { projects: Project[] }) {
  const cursor = useMediaQuery(`${FINE_POINTER} and (min-width: 761px)`);
  const follow = usePointerFollow();
  const [hovered, setHovered] = useState<number | null>(null);
  const [shown, setShown] = useState(0);
  const [open, setOpen] = useState<Project | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);

  const visible = cursor && hovered !== null && open === null;

  return (
    <>
      <ol className={`works${visible ? " is-hovering" : ""}`} {...follow.handlers} onPointerLeave={() => setHovered(null)}>
        {projects.map((p, i) => (
          <li key={p.slug}>
            <button
              type="button"
              className="work"
              data-active={hovered === i || undefined}
              aria-haspopup="dialog"
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                setHovered(i);
                setShown(i);
              }}
              onClick={(e) => {
                trigger.current = e.currentTarget;
                setHovered(null);
                setOpen(p);
              }}
            >
              <span className="work-thumb" aria-hidden="true">
                <ProjectPoster project={p} sizes="(max-width: 760px) 92vw, 46vw" />
              </span>
              <span className="work-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="work-title">{p.name}</span>
              <span className="work-summary">{p.summary}</span>
              <span className="work-meta">
                <span>{p.category}</span>
                <span>{p.year}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>

      {cursor && (
        <CursorPreview
          follow={follow}
          visible={visible}
          index={shown}
          bubble="Abrir"
          slides={projects.map((p) => (
            <ProjectPoster key={p.slug} project={p} />
          ))}
        />
      )}

      <AnimatePresence onExitComplete={() => trigger.current?.focus({ preventScroll: true })}>
        {open && <ProjectSheet key={open.slug} project={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </>
  );
}
