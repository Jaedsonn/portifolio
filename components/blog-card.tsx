import Link from "next/link";
import type { PostMeta } from "@/lib/blog";

/** Formats an ISO date (YYYY-MM-DD) as pt-BR, e.g. "15 de julho de 2026". */
function formatDate(date: string): string {
  const parsed = new Date(`${date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return date;
  return parsed.toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * Post preview, used on the blog list and the home Writing section (spec §3.5,
 * §4). `showTags` is off on the home preview to keep that section compact.
 */
export function BlogCard({
  post,
  showTags = true,
  showReadingTime = false,
}: {
  post: PostMeta;
  showTags?: boolean;
  /** Off on the compact home preview (spec §3.5: title + date + description). */
  showReadingTime?: boolean;
}) {
  return (
    <article className="group border-t border-foreground/10 py-6 first:border-t-0 first:pt-0">
      <Link href={`/blog/${post.slug}`} className="block">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-medium leading-snug group-hover:text-foreground/70">
            {post.title}
          </h3>
          <div className="flex shrink-0 items-baseline gap-2 text-xs text-foreground/50">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            {showReadingTime && (
              <>
                <span aria-hidden>·</span>
                <span>{post.readingTime}</span>
              </>
            )}
          </div>
        </div>
        <p className="mt-1.5 text-sm text-foreground/70">{post.description}</p>
        {showTags && post.tags.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <li
                key={tag}
                className="rounded border border-foreground/10 px-2 py-0.5 text-xs text-foreground/60"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </Link>
    </article>
  );
}
