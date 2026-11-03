import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { BlogList } from "@/components/blog-list";
import { SiteFooter } from "@/components/site-footer";

const BLOG_DESCRIPTION =
  "Escrita técnica sobre backend, modelagem de domínio, algoritmos e recuperação de informação.";

export const metadata: Metadata = {
  title: "Escrita",
  description: BLOG_DESCRIPTION,
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: "/blog",
    title: "Escrita, Jaedson Barbosa Macedo",
    description: BLOG_DESCRIPTION,
    images: ["/og.png"],
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="wrap">
      <header className="page-head">
        <h1 className="page-title">Escrita</h1>
        <p className="page-sub">
          Notas técnicas sobre backend, modelagem de domínio, algoritmos e recuperação de
          informação.
        </p>
      </header>
      <section className="sect" style={{ paddingTop: "clamp(3rem, 7vw, 5rem)" }}>
        <h2>Textos</h2>
        <BlogList posts={posts} />
      </section>
      <SiteFooter />
    </main>
  );
}
