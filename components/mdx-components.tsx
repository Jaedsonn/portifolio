import Image from "next/image";
import Link from "next/link";
import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef } from "react";

/**
 * Custom renderers for MDX post bodies (spec §4 post page). Headings get anchor
 * ids from rehype-slug and a clickable link from rehype-autolink-headings; the
 * styling here just keeps the typographic rhythm consistent with the rest of
 * the site. Code blocks are highlighted upstream by rehype-pretty-code — we
 * only style the resulting <pre>/<code> in globals.css.
 */

function Anchor({ href = "", ...props }: ComponentPropsWithoutRef<"a">) {
  const isInternal = href.startsWith("/") || href.startsWith("#");
  if (isInternal) {
    return (
      <Link
        href={href}
        className="text-foreground underline decoration-rule decoration-1 underline-offset-4 hover:text-accent hover:decoration-accent"
        {...props}
      />
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="text-foreground underline decoration-rule decoration-1 underline-offset-4 hover:text-accent hover:decoration-accent"
      {...props}
    />
  );
}

export const mdxComponents: MDXComponents = {
  h1: (props) => (
    <h1 className="mt-12 text-3xl font-semibold tracking-[-0.02em]" {...props} />
  ),
  h2: (props) => (
    <h2
      className="mt-14 text-[1.6rem] leading-tight font-semibold tracking-[-0.02em]"
      {...props}
    />
  ),
  h3: (props) => (
    <h3 className="mt-10 text-xl font-semibold tracking-[-0.01em]" {...props} />
  ),
  p: (props) => <p className="mt-5 leading-[1.7]" {...props} />,
  a: Anchor,
  ul: (props) => (
    <ul className="mt-5 list-disc space-y-2 pl-6 marker:text-muted" {...props} />
  ),
  ol: (props) => (
    <ol className="mt-5 list-decimal space-y-2 pl-6 marker:text-muted" {...props} />
  ),
  li: (props) => <li className="leading-[1.7]" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="mt-8 border-l-2 border-accent pl-5 text-[1.15rem] leading-snug tracking-[-0.01em]"
      {...props}
    />
  ),
  hr: () => <hr className="my-12 border-rule" />,
  strong: (props) => <strong className="font-semibold text-foreground" {...props} />,
  em: (props) => <em className="italic" {...props} />,
  // Inline code. rehype-pretty-code marks block code with `data-*`, so this only
  // styles the inline variant (block <code> lives inside <pre> and is skipped).
  code: (props) => (
    <code
      className="rounded bg-foreground/[0.07] px-1.5 py-0.5 font-mono text-[0.85em]"
      {...props}
    />
  ),
  img: ({ src, alt }: ComponentPropsWithoutRef<"img">) => (
    <Image
      src={typeof src === "string" ? src : ""}
      alt={alt ?? ""}
      width={1600}
      height={900}
      className="mt-8 h-auto w-full rounded"
    />
  ),
  table: (props) => (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full border-collapse text-sm" {...props} />
    </div>
  ),
  th: (props) => (
    <th
      className="border-b border-rule py-2 pr-4 text-left font-medium text-muted"
      {...props}
    />
  ),
  td: (props) => (
    <td className="border-b border-rule py-2 pr-4" {...props} />
  ),
};
