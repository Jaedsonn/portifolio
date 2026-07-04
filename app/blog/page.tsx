import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { BlogList } from "@/components/blog-list";

const BLOG_DESCRIPTION =
  "Escrita técnica sobre backend, modelagem de domínio, algoritmos e recuperação de informação.";

export const metadata: Metadata = {
  title: "Blog",
  description: BLOG_DESCRIPTION,
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: "/blog",
    title: "Blog — Jaedson Barbosa Macedo",
    description: BLOG_DESCRIPTION,
    images: ["/og.png"],
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="mx-auto max-w-[800px] px-[22px] py-14 nav:px-12 nav:py-16">
      <Link
        href="/"
        className="mb-[38px] inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-foreground/50 transition-colors hover:text-foreground"
      >
        ← Voltar
      </Link>
      <header>
        <h1 className="text-[42px] font-semibold tracking-[-0.02em]">Blog</h1>
        <p className="mt-4 max-w-[560px] text-base leading-[1.55] text-foreground/65">
          Notas técnicas sobre backend, modelagem de domínio, algoritmos e
          recuperação de informação.
        </p>
      </header>

      <div className="mt-9">
        <BlogList posts={posts} />
      </div>
    </div>
  );
}
