# Phase 2 — Blog

MDX pipeline, list + post pages, home preview, first post live. (spec §4, §10 Phase 2)

## MDX pipeline

- [x] **Add deps** — MDX renderer (`next-mdx-remote` or similar) + `rehype-pretty-code` for syntax highlighting. (spec §5)
- [x] **`lib/blog.ts`** — read `content/blog/*.mdx`, parse frontmatter (`title`, `date`, `description`, `tags`, `published`), filter unpublished, sort newest-first, expose helpers to list posts and get one by slug. (spec §4)
- [x] **`components/mdx-components.tsx`** — custom renderers: headings with anchor links, inline code, bold/italic/links/images/blockquotes, syntax-highlighted code blocks. (spec §4 post page)
- [x] Establish frontmatter contract and one example file in `content/blog/`.

## Pages

- [x] **`app/blog/page.tsx`** — list all published posts newest-first: title, date, description, tags. No pagination yet. (spec §4 list page)
- [x] **`app/blog/[slug]/page.tsx`** — rendered MDX, metadata (title, date, tags, reading time), auto-generated TOC from headings, "← Back to all posts". SSG via `generateStaticParams`. (spec §4 post page)
- [x] **`components/blog-card.tsx`** — post preview used on both list and home. (spec §6)

## Home integration

- [x] **Writing section** — replace Phase 1 placeholder with latest 3 posts + "See all posts →" link to `/blog`. (spec §3.5)

## Content

- [x] **Write and publish the first post.** (spec §10 Phase 2)

## Acceptance

`/blog` lists posts, `/blog/[slug]` renders MDX with highlighted code + TOC, home shows latest 3, all statically generated, first post published.
