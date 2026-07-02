import type { Metadata } from "next";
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
    <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Blog
        </h1>
        <p className="mt-4 text-foreground/70">
          Notas técnicas sobre backend, modelagem de domínio, algoritmos e
          recuperação de informação.
        </p>
      </header>

      <div className="mt-12">
        <BlogList posts={posts} />
      </div>
    </div>
  );
}
