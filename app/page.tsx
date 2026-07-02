import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  COMMUNITY,
  EXPERIENCES,
  IDENTITY,
  PROJECTS,
  SOCIALS,
  STACK,
} from "@/lib/constants";
import { getLatestPosts } from "@/lib/blog";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { ProjectCard } from "@/components/project-card";
import { BlogCard } from "@/components/blog-card";

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-20 border-t border-foreground/10 py-14"
    >
      <h2 className="text-xs font-semibold uppercase tracking-widest text-foreground/40">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default function Home() {
  const latestPosts = getLatestPosts(3);

  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      {/* Intro (spec §3.1) */}
      <section id="intro" className="scroll-mt-20 mb-10">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {IDENTITY.name}
        </h1>
        <p className="mt-4 text-lg text-foreground/80">{IDENTITY.tagline}</p>
        <div className="mt-6 space-y-4 text-foreground/70">
          {IDENTITY.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Experience (spec §3.2) */}
      <Section id="experience" title="Experiência">
        <ExperienceTimeline items={EXPERIENCES} />
      </Section>

      {/* Stack (spec §3.3) — grouped list, no logos */}
      <Section id="stack" title="Stack">
        <dl className="space-y-3">
          {STACK.map((group) => (
            <div
              key={group.domain}
              className="grid grid-cols-[7rem_1fr] gap-x-4 gap-y-1 sm:grid-cols-[9rem_1fr]"
            >
              <dt className="text-sm font-medium text-foreground/60">
                {group.domain}
              </dt>
              <dd className="text-sm text-foreground/80">
                {group.items.join(", ")}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* Community (spec §3.4) — photo-first, LugoBots highlighted */}
      <Section id="community" title="Comunidade">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {COMMUNITY.map((entry) => (
            <article
              key={entry.title}
              className={`group overflow-hidden rounded-lg border ${
                entry.highlight
                  ? "border-foreground/25 sm:col-span-2"
                  : "border-foreground/10"
              }`}
            >
              <div
                className={`relative w-full ${
                  entry.highlight ? "aspect-[16/10]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={entry.image}
                  alt={entry.title}
                  fill
                  sizes={
                    entry.highlight
                      ? "(min-width: 768px) 42rem, 100vw"
                      : "(min-width: 640px) 21rem, 100vw"
                  }
                  className="object-cover"
                />
                {entry.highlight && (
                  <span className="absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-1 text-xs font-medium shadow-sm backdrop-blur">
                    🏅 Destaque
                  </span>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-medium leading-tight">{entry.title}</h3>
                  <span className="shrink-0 text-xs text-foreground/50">
                    {entry.date}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-foreground/70">
                  {entry.context}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* Writing (spec §3.5) — latest 3 posts + link to /blog */}
      <Section id="writing" title="Escrita">
        {latestPosts.length === 0 ? (
          <p className="text-sm text-foreground/60">
            Os primeiros posts do blog chegam em breve.
          </p>
        ) : (
          <>
            <div>
              {latestPosts.map((post) => (
                <BlogCard key={post.slug} post={post} showTags={false} />
              ))}
            </div>
            <Link
              href="/blog"
              className="mt-6 inline-flex items-center gap-1.5 text-sm text-foreground/70 transition-colors hover:text-foreground"
            >
              Ver todos os posts
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </>
        )}
      </Section>

      {/* Projects (spec §3.6) */}
      <Section id="projects" title="Projetos">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </Section>

      {/* Contact (spec §3.7) — no form */}
      <Section id="contact" title="Contato">
        <ul className="space-y-2">
          {SOCIALS.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-foreground/80 hover:text-foreground"
              >
                <span className="text-foreground/50">{social.label}</span>
                <ArrowRight className="h-3.5 w-3.5 text-foreground/40" />
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
