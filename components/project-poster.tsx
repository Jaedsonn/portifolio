import Image from "next/image";
import type { PosterKind, Project } from "@/lib/content";

/**
 * Stand-in "screenshot" for a backend project: a small typographic poster
 * built from what the project actually is (its service map, its endpoints,
 * its graph numbers, a CLI run). Plain HTML text on a pastel tone, so it's
 * crisp at any size, weighs nothing and follows the theme.
 */
export function ProjectPoster({ project, sizes = "380px" }: { project: Project; sizes?: string }) {
  const { poster } = project;
  return (
    <div className="poster" style={{ background: `var(--tone-${project.tone})` }}>
      {typeof poster === "string" ? (
        <Typographic kind={poster} />
      ) : (
        <Image className="poster-photo" src={poster.photo} alt={poster.alt} sizes={sizes} placeholder="blur" />
      )}
    </div>
  );
}

function Typographic({ kind }: { kind: PosterKind }) {
  switch (kind) {
    case "services":
      return (
        <div className="poster-services" aria-hidden="true">
          <span className="chip">web</span>
          <span className="poster-wire" />
          <span className="chip chip-strong">gateway</span>
          <span className="poster-wire" />
          <span className="poster-stack">
            {["auth", "payment", "notification", "monitoring"].map((s) => (
              <span className="chip" key={s}>
                {s}
              </span>
            ))}
          </span>
        </div>
      );
    case "ledger":
      return (
        <dl className="poster-ledger" aria-hidden="true">
          {[
            ["POST", "/auth/refresh", "200"],
            ["GET", "/accounts", "200"],
            ["POST", "/transactions", "201"],
            ["DELETE", "/accounts/7", "403"],
          ].map(([m, p, s]) => (
            <div key={p}>
              <dt>{m}</dt>
              <dd>{p}</dd>
              <dd data-strong={s === "403" || undefined}>{s}</dd>
            </div>
          ))}
        </dl>
      );
    case "graph":
      return (
        <div className="poster-figures" aria-hidden="true">
          <p>
            <span className="poster-big">21.284</span> vértices
          </p>
          <p>
            <span className="poster-big">320.742</span> arestas
          </p>
        </div>
      );
    case "terminal":
      return (
        <pre className="poster-term" aria-hidden="true">
          {`$ ruby app.rb ./solucoes
→ knapsack.cpp   dp
→ dijkstra.cpp   grafos
→ kmp.cpp        strings
✓ 3 movidos · 0 falhas`}
        </pre>
      );
  }
}
