/**
 * Structured site content. Lives here (typed arrays) rather than in a CMS or
 * JSON — it changes rarely and benefits from type safety (spec §7).
 *
 * NOTE: several dates and highlight bullets below are placeholders inferred from
 * the spec. Review and adjust the copy before publishing.
 */

export type Experience = {
  role: string;
  company: string;
  period: string;
  highlights: string[];
  stack?: string[];
  /** Collapsed by default on the timeline (e.g. older / less central roles). */
  collapsed?: boolean;
  /** CSS var name for the left accent border/tint, e.g. "var(--accent-infojr)". */
  accentColor?: string;
  /** true → LIAO rainbow gradient border/tint instead of a solid accentColor. */
  isGradient?: boolean;
};

export type CommunityEntry = {
  title: string;
  context: string;
  date: string;
  image: string;
  /** Intrinsic image size, so Next/Image can reserve space (no layout shift). */
  width: number;
  height: number;
  link?: string;
  /** CSS var name for the bottom accent border, e.g. "var(--accent-semcomp)". */
  accentColor?: string;
  /** true → LIAO rainbow gradient border instead of a solid accentColor. */
  isGradient?: boolean;
  /** Highlight badge, e.g. "🏆 2º Lugar" for LugoBots. */
  badge?: string;
};

export type StackGroup = {
  domain: string;
  items: string[];
};

export type Project = {
  name: string;
  description: string;
  stack: string[];
  github: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

// --- Identity ----------------------------------------------------------------

export const IDENTITY = {
  name: "Jaedson Barbosa Macedo",
  tagline:
    "Desenvolvedor backend com foco em modelagem de domínio, autorização e performance de dados.",
  intro: [
    "Experiência poliglota entre Ruby, TypeScript e Python, construindo APIs e sistemas de dados. Atuo onde o modelo de domínio encontra a performance — autorização, consultas e processamento em background.",
    "Interessado em recuperação de informação e busca: como estruturar, indexar e ranquear dados para respostas relevantes. Fora do código, sou ativo na comunidade de tecnologia da Bahia, competindo, ensinando e organizando eventos.",
  ],
} as const;

// --- Contact / socials -------------------------------------------------------

export const SOCIALS: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/Jaedsonn" },
  // TODO: confirm LinkedIn URL.
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jaedson-macedo" },
  { label: "Email", href: "mailto:jaedsonnm@gmail.com" },
];

// --- Experience (newest first, spec §3.2) -----------------------------------

export const EXPERIENCES: Experience[] = [
  // {
  //   role: "Desenvolvedor Backend — Time de Busca",
  //   company: "Escavador",
  //   period: "2025 — Atual",
  //   highlights: [
  //     "Desenvolvimento e evolução de sistemas de busca e recuperação de informação em larga escala.",
  //     "Modelagem de consultas e indexação com foco em relevância e performance.",
  //   ],
  //   stack: ["Python", "FastAPI", "MySql"],
  // },
  {
    role: "Estagiário Full Stack",
    company: "Avantsoft",
    period: "2024 — 2025",
    highlights: [
      "Desenvolvimento de features backend e frontend em produtos para clientes.",
      "Integração de APIs, processamento assíncrono e manutenção de sistemas em produção.",
    ],
    stack: ["NestJS", "TypeScript", "Node.js", "PostgreSQL"],
    accentColor: "var(--accent-default)",
  },
  {
    role: "Instrutor de Algoritmos",
    company: "Tomorrow / IC UFBA",
    period: "2024",
    highlights: [
      "Ministrei aulas de algoritmos e resolução de problemas para estudantes.",
      "Elaboração de material didático e acompanhamento de exercícios práticos.",
    ],
    stack: ["C++", "Python"],
    accentColor: "var(--accent-default)",
  },
  {
    role: "Membro Fundador · Coordenador de Ciência de Dados",
    company: "LIAO — Liga de IA & Otimização (UFBA)",
    period: "2024",
    highlights: [
      "Cofundei a primeira liga de IA e otimização da UFBA.",
      "Coordenação da frente de ciência de dados: projetos, estudos e o evento BAIA.",
    ],
    stack: ["Python", "scikit-learn", "pandas"],
    accentColor: "var(--accent-liao)",
    isGradient: true,
  },
  {
    role: "Desenvolvedor Backend & Instrutor",
    company: "Tomorrow / IC UFBA",
    period: "2023 — 2024",
    highlights: [
      "Desenvolvimento backend em projetos do programa e mentoria a novos membros.",
      "Instrução de fundamentos de desenvolvimento web e boas práticas.",
    ],
    stack: ["Node.js", "Express", "TypeScript"],
    accentColor: "var(--accent-default)",
  },
  {
    role: "Trainee → Gerente de Projetos",
    company: "InfoJr UFBA",
    period: "2022 — 2023",
    highlights: [
      "Ingressei como trainee e evoluí para gerência de projetos na empresa júnior.",
      "Gestão de escopo, prazos e entregas junto a clientes reais.",
    ],
    collapsed: true,
    accentColor: "var(--accent-infojr)",
  },
];

// --- Stack, grouped by domain (spec §3.3) — grouped list, NOT an icon grid ---

export const STACK: StackGroup[] = [
  { domain: "Backend", items: ["Rails", "NestJS", "Express", "Node.js", "Sidekiq", "Redis"] },
  { domain: "Linguagens", items: ["TypeScript", "Ruby", "Python", "C++", "SQL"] },
  { domain: "Dados", items: ["PostgreSQL", "scikit-learn", "pandas"] },
  { domain: "Infra", items: ["Docker", "AWS", "GCP", "GitHub Actions"] },
];

// --- Community (spec §3.4) — photo-first; LugoBots is the highlight ----------

export const COMMUNITY: CommunityEntry[] = [
  {
    title: "LugoBots — 2º Lugar, Campeonato Nacional",
    context:
      "Competição nacional de futebol de robôs entre 7 universidades. Projetei algoritmos e estratégias de IA para controlar os bots.",
    date: "2025",
    image: "/images/community/lugobots.jpeg",
    width: 960,
    height: 1280,
    accentColor: "var(--accent-infojr)",
    badge: "🏆 2º Lugar",
  },
  {
    title: "Hackathon+ TJBA — Tribunal de Justiça da Bahia",
    context:
      "Maratona de inovação de 3 dias construindo soluções para o judiciário — análise de precedentes e busca de jurisprudência.",
    date: "Out 2025",
    image: "/images/community/hackathon-tjba.jpeg",
    width: 1024,
    height: 472,
    accentColor: "var(--accent-default)",
  },
  {
    title: "SEMCOMP",
    context: "Coordenação de conteúdo da Semana de Computação, pela InfoJr.",
    date: "2025",
    image: "/images/community/semcomp.jpeg",
    width: 1280,
    height: 853,
    accentColor: "var(--accent-semcomp)",
  },
  {
    title: "BAIA",
    context: "Organização do evento de IA e otimização promovido pela LIAO.",
    date: "2024",
    image: "/images/community/baia.jpeg",
    width: 1500,
    height: 1000,
    accentColor: "var(--accent-liao)",
    isGradient: true,
  },
  {
    title: "Tomorrow UFBA",
    context: "Ensinando algoritmos e resolução de problemas em turma presencial.",
    date: "2024",
    image: "/images/community/grupro.jpeg",
    width: 1600,
    height: 1200,
    accentColor: "var(--accent-default)",
  },
];

// --- Projects (spec §3.6) ----------------------------------------------------

export const PROJECTS: Project[] = [
  {
    name: "Payment Records API",
    description:
      "API para registro e consulta de pagamentos, com foco em modelagem de domínio e autorização.",
    stack: ["NestJS", "TypeScript", "PostgreSQL"],
    github: "https://github.com/Jaedsonn",
  },
  {
    name: "Lapadarie",
    description: "Projeto web com backend em Node.js e integração de dados.",
    stack: ["Node.js", "TypeScript"],
    github: "https://github.com/Jaedsonn",
  },
  {
    name: "Problem Solving",
    description:
      "Soluções de programação competitiva — algoritmos e estruturas de dados.",
    stack: ["C++", "Python"],
    github: "https://github.com/Jaedsonn",
  },
];
