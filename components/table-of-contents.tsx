import type { TocHeading } from "@/lib/blog";

/** Side rail index built from a post's h2/h3 headings. */
export function TableOfContents({ headings }: { headings: TocHeading[] }) {
  if (headings.length === 0) return null;

  return (
    <nav aria-label="Índice">
      <p className="toc-label">Índice</p>
      <ul className="toc">
        {headings.map((heading) => (
          <li key={heading.slug} className={heading.depth === 3 ? "sub" : undefined}>
            <a href={`#${heading.slug}`}>{heading.text}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
