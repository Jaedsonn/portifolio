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
};

export type CommunityEntry = {
  title: string;
  context: string;
  date: string;
  image: string;
  /** Mosaic width: 6 = full-width highlight, 3 = half (spec §3 Community). */
  span: 3 | 6;
  /** CSS aspect-ratio for the card, e.g. "16/9" | "4/3". */
  ratio: string;
  link?: string;
  highlight?: boolean;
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
  /** Grid width: 2 = full-width feature, 1 = half (spec §3 Projects). */
  span: 1 | 2;
};

export type SocialLink = {
  label: string;
  href: string;
  /** Displayed on the contact cards (spec §3 Contact). */
  handle: string;
};

// --- Identity (spec §3 Hero) -------------------------------------------------

export const IDENTITY = {
  name: "Jaedson Barbosa Macedo",
  /** Split for the hero headline (2nd line is de-emphasized). */
  firstName: "Jaedson",
  lastName: "Barbosa Macedo",
  eyebrow: "Desenvolvedor Backend · Disponível para projetos",
  tagline:
    "Construo APIs e sistemas de dados onde o modelo de domínio encontra a performance — autorização, consultas e processamento em background.",
  location: "Salvador · Bahia · BR",
  portrait: "/images/hero/portrait.jpg",
  photoCaption: {
    name: "Jaedson M.",
    role: "Backend · Data · Search",
    quote: "'do something epic'",
  },
} as const;

// --- Contact / socials -------------------------------------------------------

export const SOCIALS: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/Jaedsonn", handle: "@Jaedsonn" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/jaedson-macedo",
    handle: "jaedson-macedo",
  },
  {
    label: "Email",
    href: "mailto:jaedsonnm@gmail.com",
    handle: "jaedsonnm@gmail.com",
  },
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
  },
  {
    role: "Instrutor de Programação",
    company: "Tomorrow / IC UFBA / GRUPRO",
    period: "2024",
    highlights: [
      "Ministrei aulas de programação e resolução de problemas para estudantes.",
      "Elaboração de material didático e acompanhamento de exercícios práticos.",
    ],
    stack: ["C++", "Python"],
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
    span: 6,
    ratio: "16/9",
    highlight: true,
  },
  {
    title: "Hackathon+ TJBA",
    context: "",
    date: "Out 2025",
    image: "/images/community/hackathon-tjba.jpeg",
    span: 3,
    ratio: "4/3",
  },
  {
    title: "SEMCOMP",
    context: "",
    date: "2025",
    image: "/images/community/semcomp.jpeg",
    span: 3,
    ratio: "4/3",
  },
  {
    title: "BAIA",
    context: "",
    date: "2024",
    image: "/images/community/baia.jpeg",
    span: 3,
    ratio: "4/3",
  },
  {
    title: "Tomorrow UFBA",
    context: "",
    date: "2024",
    image: "/images/community/grupro.jpeg",
    span: 3,
    ratio: "4/3",
  },
];

// --- Projects (spec §3.6) ----------------------------------------------------

export const PROJECTS: Project[] = [
  {
    name: "Payment Records API",
    description:
      "API para registro e consulta de pagamentos, com foco em modelagem de domínio e autorização — a regra vive na entidade, não no controller.",
    stack: ["NestJS", "TypeScript", "PostgreSQL"],
    github: "https://github.com/Jaedsonn/payment_records",
    span: 2,
  },
  {
    name: "Lapadarie",
    description: "Projeto web com backend em Node.js e integração de dados.",
    stack: ["Node.js", "TypeScript"],
    github: "https://github.com/Jaedsonn/lapadarie-back",
    span: 1,
  },
  {
    name: "Problem Solving",
    description:
      "Soluções de programação competitiva — algoritmos e estruturas de dados.",
    stack: ["C++", "Python"],
    github: "https://github.com/Jaedsonn/ProblemSolving",
    span: 1,
  },
];
