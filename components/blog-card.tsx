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
 * Post preview row, used on the blog list and the home Writing section (spec §3
 * Section 4, §4). `showTags` is off on the compact home preview.
 */
export function BlogCard({
  post,
  showTags = true,
  showReadingTime = false,
  reveal = false,
}: {
  post: PostMeta;
  showTags?: boolean;
  showReadingTime?: boolean;
  reveal?: boolean;
}) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      {...(reveal ? { "data-reveal": true } : {})}
      className="group block border-t border-foreground/[0.08] py-[22px] no-underline"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="m-0 text-[17px] font-semibold text-foreground transition-colors group-hover:text-foreground/70">
          {post.title}
        </h3>
        <div className="flex shrink-0 items-baseline gap-2 font-mono text-[11.5px] text-foreground/45">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {showReadingTime && (
            <>
              <span aria-hidden>·</span>
              <span>{post.readingTime}</span>
            </>
          )}
        </div>
      </div>
      <p className="mt-2 max-w-[640px] text-[13.5px] leading-[1.55] text-foreground/[0.62]">
        {post.description}
      </p>
      {showTags && post.tags.length > 0 && (
        <ul className="mt-3.5 flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-foreground/[0.12] px-2 py-[3px] font-mono text-[11px] text-foreground/55"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}
    </Link>
  );
}
