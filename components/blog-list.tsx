"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { PostMeta } from "@/lib/blog";
import { formatMonthYear } from "@/lib/format";

/** Post rows with client-side tag filtering; the page itself stays static. */
export function BlogList({ posts }: { posts: PostMeta[] }) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const tags = useMemo(() => {
    const all = new Set(posts.flatMap((post) => post.tags));
    return [...all].sort((a, b) => a.localeCompare(b, "pt-BR"));
  }, [posts]);

  if (posts.length === 0) {
    return <p className="also">Os primeiros textos chegam em breve.</p>;
  }

  const visible = activeTag ? posts.filter((post) => post.tags.includes(activeTag)) : posts;

  return (
    <div>
      {tags.length > 1 && (
        <ul className="tags" aria-label="Filtrar por tema">
          <li>
            <button type="button" aria-pressed={activeTag === null} onClick={() => setActiveTag(null)}>
              Todos
            </button>
          </li>
          {tags.map((tag) => (
            <li key={tag}>
              <button type="button" aria-pressed={activeTag === tag} onClick={() => setActiveTag(tag)}>
                {tag}
              </button>
            </li>
          ))}
        </ul>
      )}
      <ul className="rows">
        {visible.map((post) => (
          <li key={post.slug}>
            <Link className="row" href={`/blog/${post.slug}`}>
              <div>
                <h3>
                  {post.title} <span className="arrow" aria-hidden="true">↗</span>
                </h3>
                <p>{post.description}</p>
              </div>
              <span className="side">
                <time dateTime={post.date}>{formatMonthYear(post.date)}</time>, {post.readingTime}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
