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
        className="font-medium text-foreground underline decoration-foreground/30 underline-offset-2 hover:decoration-foreground"
        {...props}
      />
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="font-medium text-foreground underline decoration-foreground/30 underline-offset-2 hover:decoration-foreground"
      {...props}
    />
  );
}

export const mdxComponents: MDXComponents = {
  h1: (props) => (
    <h1 className="mt-10 scroll-mt-24 text-2xl font-semibold tracking-tight" {...props} />
  ),
  h2: (props) => (
    <h2
      className="mt-10 scroll-mt-24 border-t border-foreground/10 pt-8 text-xl font-semibold tracking-tight"
      {...props}
    />
  ),
  h3: (props) => (
    <h3 className="mt-8 scroll-mt-24 text-lg font-semibold tracking-tight" {...props} />
  ),
  p: (props) => <p className="mt-5 leading-7 text-foreground/80" {...props} />,
  a: Anchor,
  ul: (props) => (
    <ul className="mt-5 list-disc space-y-2 pl-6 text-foreground/80" {...props} />
  ),
  ol: (props) => (
    <ol className="mt-5 list-decimal space-y-2 pl-6 text-foreground/80" {...props} />
  ),
  li: (props) => <li className="leading-7" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="mt-6 border-l-2 border-foreground/20 pl-4 italic text-foreground/70"
      {...props}
    />
  ),
  hr: () => <hr className="my-10 border-foreground/10" />,
  strong: (props) => <strong className="font-semibold text-foreground" {...props} />,
  em: (props) => <em className="italic" {...props} />,
  // Inline code. rehype-pretty-code marks block code with `data-*`, so this only
  // styles the inline variant (block <code> lives inside <pre> and is skipped).
  code: (props) => (
    <code
      className="rounded bg-foreground/10 px-1.5 py-0.5 font-mono text-[0.85em]"
      {...props}
    />
  ),
  img: ({ src, alt }: ComponentPropsWithoutRef<"img">) => (
    <Image
      src={typeof src === "string" ? src : ""}
      alt={alt ?? ""}
      width={1600}
      height={900}
      className="mt-6 h-auto w-full rounded-lg border border-foreground/10"
    />
  ),
  table: (props) => (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full border-collapse text-sm" {...props} />
    </div>
  ),
  th: (props) => (
    <th
      className="border border-foreground/15 px-3 py-2 text-left font-medium"
      {...props}
    />
  ),
  td: (props) => (
    <td className="border border-foreground/15 px-3 py-2 text-foreground/80" {...props} />
  ),
};
