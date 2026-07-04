import Link from "next/link";
import { Mail } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import {
  COMMUNITY,
  EXPERIENCES,
  PROJECTS,
  SOCIALS,
  STACK,
} from "@/lib/constants";
import { getLatestPosts } from "@/lib/blog";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { Hero } from "@/components/hero";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { CommunityGallery } from "@/components/community-gallery";
import { ProjectCard } from "@/components/project-card";
import { BlogCard } from "@/components/blog-card";
import { ScrollReveal } from "@/components/reveal";

const SECTION =
  "mx-auto max-w-[1040px] scroll-mt-6 border-t border-foreground/[0.08] px-[22px] py-[38px] nav:px-12 nav:py-[52px]";
const EYEBROW =
  "m-0 font-mono text-xs font-medium uppercase tracking-[0.2em] text-foreground/[0.42]";

const SOCIAL_ICONS: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  GitHub: GithubIcon,
  LinkedIn: LinkedinIcon,
  Email: Mail,
};

export default function Home() {
  const latestPosts = getLatestPosts(3);

  return (
    <>
      <Hero />

      {/* Experience (spec §3 Section 1) */}
      <section id="experience" className={SECTION}>
        <h2 data-reveal className={`${EYEBROW} mb-[34px]`}>
          Experiência
        </h2>
        <ExperienceTimeline items={EXPERIENCES} />
      </section>

      {/* Stack (spec §3 Section 2) — grouped chips, not a logo grid */}
      <section id="stack" className={SECTION}>
        <h2 data-reveal className={`${EYEBROW} mb-[30px]`}>
          Stack
        </h2>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-foreground/[0.08] bg-foreground/[0.08] nav:grid-cols-2">
          {STACK.map((group) => (
            <div key={group.domain} data-reveal className="bg-background px-6 py-[22px]">
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-foreground/40">
                {group.domain}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-[7px] border border-foreground/[0.12] px-[11px] py-[5px] text-[12.5px] text-foreground/80"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Community (spec §3 Section 3) — photo-first mosaic */}
      <section id="community" className={SECTION}>
        <div
          data-reveal
          className="mb-7 flex flex-col items-start justify-between gap-2 nav:flex-row nav:items-baseline"
        >
          <h2 className={EYEBROW}>Comunidade</h2>
          <p className="m-0 max-w-[340px] text-[13px] text-foreground/45 nav:text-right">
            Competindo, ensinando e organizando eventos de tecnologia na Bahia.
          </p>
        </div>
        <CommunityGallery entries={COMMUNITY} />
      </section>

      {/* Writing (spec §3 Section 4) — latest posts + link to /blog */}
      <section id="writing" className={SECTION}>
        <div data-reveal className="mb-[22px] flex items-baseline justify-between gap-4">
          <h2 className={EYEBROW}>Escrita</h2>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-[13px] text-foreground/60 transition-colors hover:text-foreground"
          >
            Ver todos os posts →
          </Link>
        </div>
        {latestPosts.length === 0 ? (
          <p className="text-sm text-foreground/60">
            Os primeiros posts do blog chegam em breve.
          </p>
        ) : (
          latestPosts.map((post) => (
            <BlogCard key={post.slug} post={post} showTags={false} reveal />
          ))
        )}
      </section>

      {/* Projects (spec §3 Section 5) — larger cards */}
      <section id="projects" className={SECTION}>
        <h2 data-reveal className={`${EYEBROW} mb-7`}>
          Projetos
        </h2>
        <div className="grid grid-cols-1 gap-4 nav:grid-cols-2">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </section>

      {/* Contact (spec §3 Section 6) — no form */}
      <section id="contact" className={SECTION}>
        <h2 data-reveal className={`${EYEBROW} mb-[22px]`}>
          Contato
        </h2>
        <div data-reveal className="grid grid-cols-1 gap-3.5 nav:grid-cols-2">
          {SOCIALS.map((social) => {
            const Icon = SOCIAL_ICONS[social.label] ?? Mail;
            return (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl border border-foreground/10 px-5 py-4 no-underline transition-colors hover:border-foreground/[0.24] hover:bg-foreground/[0.04]"
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-[17px] w-[17px] text-foreground/70" />
                  <span className="text-sm text-foreground">{social.label}</span>
                </span>
                <span className="font-mono text-xs text-foreground/[0.42]">
                  {social.handle}
                </span>
              </a>
            );
          })}
        </div>
        <p className="mt-10 font-mono text-[11px] tracking-[0.06em] text-foreground/30">
          © 2026 Jaedson Barbosa Macedo — feito com café e algoritmos.
        </p>
      </section>

      <ScrollReveal />
    </>
  );
}
