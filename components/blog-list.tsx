"use client";

import { useMemo, useState } from "react";
import type { PostMeta } from "@/lib/blog";
import { BlogCard } from "@/components/blog-card";

/**
 * Blog list with client-side tag filtering (spec §4 — filter by tag, no routing
 * needed). Posts are passed in from the statically-rendered page; filtering is
 * pure UI state, so the page itself stays SSG.
 */
export function BlogList({ posts }: { posts: PostMeta[] }) {
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const tags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) {
      for (const tag of post.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
    return [...counts.keys()].sort((a, b) => a.localeCompare(b, "pt-BR"));
  }, [posts]);

  const visible = activeTag
    ? posts.filter((post) => post.tags.includes(activeTag))
    : posts;

  if (posts.length === 0) {
    return (
      <p className="text-sm text-foreground/60">
        Nenhum post publicado ainda. Em breve.
      </p>
    );
  }

  return (
    <div>
      {tags.length > 0 && (
        <div
          role="group"
          aria-label="Filtrar por tag"
          className="mb-10 flex flex-wrap gap-1.5"
        >
          <TagButton
            active={activeTag === null}
            onClick={() => setActiveTag(null)}
          >
            Todos
          </TagButton>
          {tags.map((tag) => (
            <TagButton
              key={tag}
              active={activeTag === tag}
              onClick={() => setActiveTag(tag)}
            >
              {tag}
            </TagButton>
          ))}
        </div>
      )}

      <div>
        {visible.map((post) => (
          <BlogCard key={post.slug} post={post} showReadingTime />
        ))}
      </div>
    </div>
  );
}

function TagButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={
        active
          ? "rounded border border-foreground/30 bg-foreground/5 px-2.5 py-1 text-xs text-foreground transition-colors"
          : "rounded border border-foreground/10 px-2.5 py-1 text-xs text-foreground/60 transition-colors hover:border-foreground/25 hover:text-foreground"
      }
    >
      {children}
    </button>
  );
}
