"use client";

import Image from "next/image";
import { useState } from "react";
import type { TimelineEntry } from "@/lib/content";
import { CursorPreview, usePointerFollow } from "@/components/motion/cursor-preview";
import { FINE_POINTER, useMediaQuery } from "@/lib/use-media-query";

/**
 * Work and teaching timeline. With a mouse, hovering a row brings up that
 * place's photo in a card that trails the cursor, off to its side so the text
 * being read stays visible. Rows don't dim: this is copy people read, not a
 * menu. On touch the photo sits inline at the top of each row.
 */
export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  const cursor = useMediaQuery(`${FINE_POINTER} and (min-width: 761px)`);
  const follow = usePointerFollow();
  const [hovered, setHovered] = useState<number | null>(null);
  const [shown, setShown] = useState(0);

  return (
    <>
      <ol className="tl" {...follow.handlers} onPointerLeave={() => setHovered(null)}>
        {entries.map((x, i) => (
          <li
            key={x.org}
            className="tl-row"
            data-active={hovered === i || undefined}
            onPointerEnter={(e) => {
              if (e.pointerType !== "mouse") return;
              setHovered(i);
              setShown(i);
            }}
          >
            <div className="tl-thumb" aria-hidden="true">
              <Visual entry={x} sizes="(max-width: 760px) 92vw, 46vw" />
            </div>
            <p className="tl-period">
              {x.period}
              <span className="tl-kind">{x.kind}</span>
            </p>
            <div className="tl-main">
              <h3>
                <span className="tl-dot" aria-hidden="true" />
                <span className="tl-org">{x.org}</span>
              </h3>
              <p className="tl-role">{x.role}</p>
              <p className="tl-summary">{x.summary}</p>
              {x.stack && <p className="tl-stack">{x.stack.join(" · ")}</p>}
            </div>
          </li>
        ))}
      </ol>

      {cursor && (
        <CursorPreview
          follow={follow}
          visible={hovered !== null}
          index={shown}
          className="float-card--side"
          slides={entries.map((x) => (
            <Visual key={x.org} entry={x} sizes="480px" />
          ))}
        />
      )}
    </>
  );
}

/** The place's photo, or a typographic card when there's no photo for it. */
function Visual({ entry, sizes }: { entry: TimelineEntry; sizes: string }) {
  if (entry.photo) {
    return (
      <span className="tl-visual">
        <Image className="tl-photo" src={entry.photo.src} alt={entry.photo.alt} fill sizes={sizes} placeholder="blur" />
      </span>
    );
  }
  return (
    <span className="tl-visual tl-type">
      <span className="tl-type-org">{entry.org}</span>
      <span className="tl-type-meta">{entry.period}</span>
    </span>
  );
}
