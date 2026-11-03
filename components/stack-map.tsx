"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { StackWork, Tech } from "@/lib/constants";

type Wire = { d: string; tech: string; work: number };
type Selection = { kind: "tech"; key: string } | { kind: "work"; index: number } | null;

/**
 * The site's one bold element: technologies on the left, the places they were
 * used on the right, wired together. Hover, focus or tap either side to light
 * up its connections; a click on a tech pins it.
 */
export function StackMap({ techs, works }: { techs: Tech[]; works: StackWork[] }) {
  const mapRef = useRef<HTMLDivElement>(null);
  const techRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const workRefs = useRef<(HTMLElement | null)[]>([]);
  const [wires, setWires] = useState<Wire[]>([]);
  const [selection, setSelection] = useState<Selection>(null);
  const [pinned, setPinned] = useState<string | null>(null);

  const draw = useCallback(() => {
    const map = mapRef.current;
    if (!map) return;
    const box = map.getBoundingClientRect();
    const next: Wire[] = [];
    techs.forEach((tech, ti) => {
      const button = techRefs.current[ti];
      if (!button) return;
      const r = button.getBoundingClientRect();
      const x1 = r.right - box.left + 10;
      const y1 = r.top + r.height / 2 - box.top;
      works.forEach((work, wi) => {
        if (!work.techs.includes(tech.key)) return;
        const label = workRefs.current[wi];
        const row = label?.parentElement;
        if (!label || !row) return;
        const lr = label.getBoundingClientRect();
        const rr = row.getBoundingClientRect();
        const x2 = Math.min(lr.left, rr.right - 60) - box.left - 12;
        const y2 = lr.top + lr.height / 2 - box.top;
        const mx = (x1 + x2) / 2;
        next.push({ d: `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`, tech: tech.key, work: wi });
      });
    });
    setWires(next);
  }, [techs, works]);

  useLayoutEffect(() => {
    draw();
  }, [draw]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const observer = new ResizeObserver(() => draw());
    observer.observe(map);
    document.fonts?.ready.then(draw);
    return () => observer.disconnect();
  }, [draw]);

  // A click anywhere outside the map clears a pinned selection.
  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (mapRef.current && !mapRef.current.contains(e.target as Node)) {
        setPinned(null);
        setSelection(null);
      }
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, []);

  const activeTechs = new Set<string>();
  const activeWorks = new Set<number>();
  if (selection?.kind === "tech") {
    activeTechs.add(selection.key);
    works.forEach((w, i) => w.techs.includes(selection.key) && activeWorks.add(i));
  } else if (selection?.kind === "work") {
    activeWorks.add(selection.index);
    works[selection.index].techs.forEach((k) => activeTechs.add(k));
  }
  const wireOn = (w: Wire) =>
    selection?.kind === "tech" ? w.tech === selection.key : selection?.kind === "work" ? w.work === selection.index : false;

  const hover = (s: Selection) => {
    if (!pinned) setSelection(s);
  };

  return (
    <div
      ref={mapRef}
      className={`map${selection ? " active" : ""}`}
      onMouseLeave={() => !pinned && setSelection(null)}
      onBlur={(e) => {
        if (!pinned && !e.currentTarget.contains(e.relatedTarget as Node)) setSelection(null);
      }}
    >
      <ul className="techs" aria-label="Tecnologias">
        {techs.map((tech, i) => (
          <li key={tech.key}>
            <button
              ref={(el) => {
                techRefs.current[i] = el;
              }}
              type="button"
              aria-pressed={pinned === tech.key}
              className={activeTechs.has(tech.key) ? "on" : undefined}
              onMouseEnter={() => hover({ kind: "tech", key: tech.key })}
              onFocus={() => setSelection({ kind: "tech", key: tech.key })}
              onClick={() => {
                if (pinned === tech.key) {
                  setPinned(null);
                  setSelection(null);
                } else {
                  setPinned(tech.key);
                  setSelection({ kind: "tech", key: tech.key });
                }
              }}
            >
              {tech.label}
            </button>
          </li>
        ))}
      </ul>

      <svg className="wires" aria-hidden="true">
        {wires.map((w, i) => (
          <path key={i} d={w.d} className={wireOn(w) ? "on" : undefined} />
        ))}
      </svg>

      <ul className="works" aria-label="Onde foram usadas">
        {works.map((work, i) => (
          <li
            key={work.name}
            className={activeWorks.has(i) ? "on" : undefined}
            onMouseEnter={() => hover({ kind: "work", index: i })}
            onClick={() => {
              setPinned(null);
              setSelection({ kind: "work", index: i });
            }}
          >
            <b
              ref={(el) => {
                workRefs.current[i] = el;
              }}
            >
              {work.name}
            </b>
            <small>{work.kind}</small>
          </li>
        ))}
      </ul>
    </div>
  );
}
