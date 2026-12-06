import Image from "next/image";
import { Fragment } from "react";
import { CONTACT_LEDE, IDENTITY, PROJECTS, SOCIALS, STACKS } from "@/lib/content";
import { Magnetic } from "@/components/motion/magnetic";
import { ScrollMarquee } from "@/components/motion/scroll-marquee";
import { Pill } from "@/components/pill";
import { ProjectShowcase } from "@/components/project-showcase";
import { StackExplorer } from "@/components/stack-explorer";
import { Trajectory } from "@/components/trajectory";

/**
 * Splits the statement into words, each inside a clipping mask, so they can
 * rise into place one after another on load (CSS keyframes: they run on the
 * compositor while the page is still hydrating). `*word*` → the peach-marked emphasis.
 */
function RisingWords({ text }: { text: string }) {
  // Split on spaces first so punctuation stays glued to its word ("*certos*:").
  return text.split(" ").map((token, i) => {
    const m = token.match(/^\*(.+)\*(.*)$/);
    return (
      <Fragment key={i}>
        <span className="word-mask">
          <span className="rise" style={{ animationDelay: `${80 + i * 18}ms` }}>
            {m ? (
              <>
                <em>{m[1]}</em>
                {m[2]}
              </>
            ) : (
              token
            )}
          </span>
        </span>{" "}
      </Fragment>
    );
  });
}

/** Home: hero, projects, stacks (carousel + where used), trajectory, contact. */
export default function Home() {
  return (
    <main>
      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="status">
              <span className="dot" aria-hidden="true" />
              {IDENTITY.now}
            </p>
            <h1 id="hero-title" className="hero-title">
              <span className="sr-only">
                {IDENTITY.name}, {IDENTITY.role.toLowerCase()}.{" "}
              </span>
              <span aria-hidden="true">
                <RisingWords text={IDENTITY.statement} />
              </span>
              <span className="sr-only">{IDENTITY.statement.replace(/\*/g, "")}</span>
            </h1>
            <p className="hero-meta">
              {IDENTITY.city} · {IDENTITY.education}
            </p>
            <div className="hero-actions">
              <Pill href="#projetos">Ver projetos</Pill>
              <Pill href={`mailto:${IDENTITY.email}`} variant="ghost">
                Enviar email
              </Pill>
            </div>
          </div>

          <figure className="portrait">
            <Image
              src={IDENTITY.portrait}
              alt={`Retrato de ${IDENTITY.name}`}
              priority
              sizes="(max-width: 760px) 80vw, 40vw"
            />
          </figure>
        </div>

        <ScrollMarquee>
          <span>{IDENTITY.short}</span>
          <span className="marquee-sep" />
          <span className="marquee-role">{IDENTITY.role}</span>
          <span className="marquee-sep" />
        </ScrollMarquee>
      </section>

      <section className="wrap section" id="projetos" aria-labelledby="projetos-title">
        <header className="section-head">
          <p className="eyebrow">Trabalhos selecionados</p>
          <h2 id="projetos-title">Projetos</h2>
        </header>
        <ProjectShowcase projects={PROJECTS} />
      </section>

      <section className="section stacks" id="stacks" aria-labelledby="stacks-title">
        <header className="wrap section-head">
          <p className="eyebrow">Ferramentas</p>
          <h2 id="stacks-title">Stacks</h2>
          <p className="section-lede">
            Arraste para explorar. Escolha uma stack para ver onde e como ela entrou no meu trabalho.
          </p>
        </header>
        <StackExplorer stacks={STACKS} />
      </section>

      <section className="wrap section" id="trajetoria" aria-labelledby="trajetoria-title">
        <header className="section-head">
          <p className="eyebrow">Experiência</p>
          <h2 id="trajetoria-title">Trajetória</h2>
          <p className="section-lede">{IDENTITY.bio}</p>
        </header>
        <Trajectory />
      </section>

      <section className="wrap section closing" id="contato" aria-labelledby="contato-title">
        <p className="eyebrow">Contato</p>
        <h2 id="contato-title" className="closing-title">
          Vamos <em>conversar</em>.
        </h2>
        <p className="closing-lede">{CONTACT_LEDE}</p>
        <div className="closing-actions">
          <Pill href={`mailto:${IDENTITY.email}`}>{IDENTITY.email}</Pill>
          <ul className="closing-links">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <Magnetic strength={0.35}>
                  <a href={s.href} target="_blank" rel="noreferrer">
                    {s.label}
                  </a>
                </Magnetic>
              </li>
            ))}
          </ul>
        </div>
        <footer className="foot">
          <span>© {new Date().getFullYear()} {IDENTITY.name}</span>
          <span>Feito em Salvador</span>
        </footer>
      </section>
    </main>
  );
}
