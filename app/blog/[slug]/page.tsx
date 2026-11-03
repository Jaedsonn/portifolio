import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode, { type Options as PrettyCodeOptions } from "rehype-pretty-code";
import remarkGfm from "remark-gfm";
import { getPostBySlug, getPostSlugs } from "@/lib/blog";
import { mdxComponents } from "@/components/mdx-components";
import { TableOfContents } from "@/components/table-of-contents";
import { SiteFooter } from "@/components/site-footer";
import { formatLongDate } from "@/lib/format";

/** Dual light/dark syntax themes; globals.css picks the one matching the site theme. */
const prettyCodeOptions: PrettyCodeOptions = {
  theme: { light: "github-light", dark: "github-dark" },
  keepBackground: false,
};

const rehypeAutolinkOptions = {
  behavior: "wrap" as const,
  properties: { className: ["heading-anchor"] },
};

// SSG: one static page per post (spec §4, §9 — all pages generated at build).
export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `/blog/${slug}`,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
      images: ["/og.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: ["/og.png"],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <main className="wrap">
      <header className="page-head">
        <Link className="back" href="/blog">
          ← Todos os textos
        </Link>
        <h1 className="page-title" style={{ fontSize: "clamp(2.4rem, 6vw, 4.75rem)", marginTop: "2rem", maxWidth: "18ch" }}>
          {post.title}
        </h1>
        <p className="page-sub">{post.description}</p>
        <div className="post-meta">
          <time dateTime={post.date}>{formatLongDate(post.date)}</time>
          <span>{post.readingTime}</span>
          {post.tags.length > 0 && <span>{post.tags.join(", ")}</span>}
        </div>
      </header>

      <div className="post-grid">
        <aside>
          <TableOfContents headings={post.toc} />
        </aside>
        <article className="prose-wrap">
          <MDXRemote
            source={post.content}
            components={mdxComponents}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
                rehypePlugins: [
                  rehypeSlug,
                  [rehypePrettyCode, prettyCodeOptions],
                  [rehypeAutolinkHeadings, rehypeAutolinkOptions],
                ],
              },
            }}
          />
        </article>
      </div>
      <SiteFooter />
    </main>
  );
}
