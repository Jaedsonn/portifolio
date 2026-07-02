/**
 * Blog posts are the only file-based content on the site (spec §4, §7): MDX
 * files in `content/blog/`, parsed at build time. Everything here runs on the
 * server — the pages that use it are statically generated.
 */

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import GithubSlugger from "github-slugger";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type PostFrontmatter = {
  title: string;
  date: string;
  description: string;
  tags: string[];
  published: boolean;
};

export type PostMeta = PostFrontmatter & {
  slug: string;
  /** Human-readable estimate, e.g. "4 min de leitura". */
  readingTime: string;
};

export type TocHeading = {
  /** 2 or 3 — h2 / h3 only (spec §4 post page). */
  depth: 2 | 3;
  text: string;
  slug: string;
};

export type Post = PostMeta & {
  content: string;
  toc: TocHeading[];
};

function readPostFile(slug: string): { data: matter.GrayMatterFile<string>["data"]; content: string } {
  const fullPath = path.join(BLOG_DIR, `${slug}.mdx`);
  const raw = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(raw);
  return { data, content };
}

function toMeta(slug: string, data: Record<string, unknown>, content: string): PostMeta {
  return {
    slug,
    title: String(data.title ?? slug),
    date: String(data.date ?? ""),
    description: String(data.description ?? ""),
    tags: Array.isArray(data.tags) ? (data.tags as string[]) : [],
    published: data.published !== false,
    readingTime: formatReadingTime(content),
  };
}

function formatReadingTime(content: string): string {
  const minutes = Math.max(1, Math.round(readingTime(content).minutes));
  return `${minutes} min de leitura`;
}

/** Slugs of all MDX files, published or not. */
export function getPostSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

/** Published posts, newest first (spec §4 list page). */
export function getAllPosts(): PostMeta[] {
  return getPostSlugs()
    .map((slug) => {
      const { data, content } = readPostFile(slug);
      return toMeta(slug, data, content);
    })
    .filter((post) => post.published)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

/** Latest N published posts — used by the home Writing section (spec §3.5). */
export function getLatestPosts(count: number): PostMeta[] {
  return getAllPosts().slice(0, count);
}

/**
 * Full post (meta + raw MDX + TOC) for a single slug, or `null` if it doesn't
 * exist or isn't published. TOC is derived from the h2/h3 headings, using the
 * same slugger rehype-slug applies so anchors line up.
 */
export function getPostBySlug(slug: string): Post | null {
  const fullPath = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(fullPath)) return null;

  const { data, content } = readPostFile(slug);
  const meta = toMeta(slug, data, content);
  if (!meta.published) return null;

  return { ...meta, content, toc: extractToc(content) };
}

/** Parse h2/h3 headings from raw MDX (ignoring fenced code blocks). */
function extractToc(content: string): TocHeading[] {
  const slugger = new GithubSlugger();
  const headings: TocHeading[] = [];
  let inFence = false;

  for (const line of content.split("\n")) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const match = /^(#{2,3})\s+(.*)$/.exec(line);
    if (!match) continue;

    const depth = match[1].length as 2 | 3;
    const text = match[2].replace(/[*_`]/g, "").trim();
    headings.push({ depth, text, slug: slugger.slug(text) });
  }

  return headings;
}
