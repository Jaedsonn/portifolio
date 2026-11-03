import Link from "next/link";
import {
  COMMUNITY,
  COMMUNITY_FEATURE,
  CONTACT_LEDE,
  EXPERIENCES,
  EXPERIENCE_LEDE,
  IDENTITY,
  PROJECTS,
  SOCIALS,
  STACK_ALSO,
  STACK_LEDE,
  STACK_NOTE,
  STACK_TECHS,
  STACK_WORKS,
} from "@/lib/constants";
import { getLatestPosts } from "@/lib/blog";
import { formatMonthYear } from "@/lib/format";
import { SalvadorClock } from "@/components/salvador-clock";
import { StackMap } from "@/components/stack-map";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  const latestPosts = getLatestPosts(3);

  return (
    <main className="wrap">
      <section className="hero" id="inicio">
        <h1 className="name" aria-label={IDENTITY.name}>
          <span>
            <i>{IDENTITY.firstName}</i>
          </span>
          <span>
            <i>{IDENTITY.lastName}</i>
          </span>
        </h1>
        <div className="hero-foot">
          <p className="statement">{IDENTITY.statement}</p>
          <div className="meta">
            <span className="status">
              <span className="dot" aria-hidden="true" />
              {IDENTITY.status}
            </span>
            <span>
              {IDENTITY.city}, <SalvadorClock />
            </span>
            <span>{IDENTITY.education}</span>
          </div>
          <div className="actions">
            <a href="#projetos">Ver projetos</a>
            <a href={`mailto:${IDENTITY.email}`}>Enviar email</a>
          </div>
        </div>
      </section>

      <section className="sect" id="trabalho">
        <h2>Trabalho</h2>
        <div>
          <p className="lede">{EXPERIENCE_LEDE}</p>
          <ol className="xp" reversed>
            {EXPERIENCES.map((xp) => (
              <li key={`${xp.org}-${xp.role}`}>
                <span className="when">{xp.period}</span>
                <div>
                  <h3>{xp.role}</h3>
                  <span className="org">{xp.org}</span>
                  <p>{xp.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sect" id="stack">
        <h2>Stack</h2>
        <div>
          <p className="lede">{STACK_LEDE}</p>
          <StackMap techs={STACK_TECHS} works={STACK_WORKS} />
          <p className="map-note">{STACK_NOTE}</p>
          <p className="also">
            Também no dia a dia: <span>{STACK_ALSO}</span>.
          </p>
        </div>
      </section>

      <section className="sect" id="comunidade">
        <h2>Comunidade</h2>
        <div>
          <div className="feature">
            <p className="big">{COMMUNITY_FEATURE.figure}</p>
            <h3>{COMMUNITY_FEATURE.title}</h3>
            <p>{COMMUNITY_FEATURE.text}</p>
          </div>
          <ul className="rows">
            {COMMUNITY.map((entry) => (
              <li key={entry.title}>
                <div className="row">
                  <div>
                    <h3>{entry.title}</h3>
                    {entry.note && <p>{entry.note}</p>}
                  </div>
                  <span className="side">{entry.date}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sect" id="escrita">
        <h2>Escrita</h2>
        <div>
          {latestPosts.length === 0 ? (
            <p className="also">Os primeiros textos chegam em breve.</p>
          ) : (
            <ul className="rows">
              {latestPosts.map((post) => (
                <li key={post.slug}>
                  <Link className="row" href={`/blog/${post.slug}`}>
                    <div>
                      <h3>
                        {post.title} <span className="arrow" aria-hidden="true">↗</span>
                      </h3>
                      <p>{post.description}</p>
                    </div>
                    <time className="side" dateTime={post.date}>
                      {formatMonthYear(post.date)}
                    </time>
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <p className="also">
            <Link href="/blog">Todos os textos</Link>
          </p>
        </div>
      </section>

      <section className="sect" id="projetos">
        <h2>Projetos</h2>
        <div>
          <ul className="rows">
            {PROJECTS.map((project) => (
              <li key={project.name}>
                <a className="row" href={project.href} target="_blank" rel="noreferrer">
                  <div>
                    <h3>
                      {project.name} <span className="arrow" aria-hidden="true">↗</span>
                    </h3>
                    <p>{project.description}</p>
                  </div>
                  <span className="side">{project.stack}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sect contact" id="contato">
        <h2>Contato</h2>
        <div>
          <p className="lede">{CONTACT_LEDE}</p>
          <a className="mail" href={`mailto:${IDENTITY.email}`}>
            {IDENTITY.email}
          </a>
          <div className="links">
            {SOCIALS.map((social) =>
              social.href.startsWith("/") ? (
                <Link key={social.label} href={social.href}>
                  {social.label}
                </Link>
              ) : (
                <a key={social.label} href={social.href} target="_blank" rel="noreferrer">
                  {social.label}
                </a>
              ),
            )}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
