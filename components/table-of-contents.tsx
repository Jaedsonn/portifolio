import type { TocHeading } from "@/lib/blog";

/**
 * Auto-generated table of contents from a post's h2/h3 headings (spec §4 post
 * page). Static — anchors point at the ids rehype-slug produces. Hidden on
 * narrow viewports where there's no room for a side rail.
 */
export function TableOfContents({ headings }: { headings: TocHeading[] }) {
  if (headings.length === 0) return null;

  return (
    <nav aria-label="Índice" className="text-sm">
      <p className="text-xs font-semibold uppercase tracking-widest text-foreground/40">
        Índice
      </p>
      <ul className="mt-4 space-y-2">
        {headings.map((heading) => (
          <li key={heading.slug} className={heading.depth === 3 ? "pl-4" : ""}>
            <a
              href={`#${heading.slug}`}
              className="block text-foreground/60 transition-colors hover:text-foreground"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
