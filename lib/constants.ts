/**
 * Structured site content. Lives here (typed arrays) rather than in a CMS or
 * JSON — it changes rarely and benefits from type safety.
 *
 * Sources: the current CV (Sep 2026) and the public LinkedIn profile.
 * Escavador copy stays deliberately generic: don't describe its services or
 * how it works.
 */

export type Experience = {
  period: string;
  role: string;
  org: string;
  summary: string;
};

export type Tech = { key: string; label: string };

export type StackWork = {
  name: string;
  kind: "trabalho" | "projeto" | "liga acadêmica" | "ensino";
  /** Keys from STACK_TECHS. */
  techs: string[];
};

export type CommunityEntry = {
  title: string;
  date: string;
  note?: string;
};

export type Project = {
  name: string;
  description: string;
  stack: string;
  href: string;
};

export type SocialLink = { label: string; href: string };

// --- Identity -----------------------------------------------------------------

export const IDENTITY = {
  name: "Jaedson Barbosa Macedo",
  firstName: "Jaedson",
  lastName: "Macedo",
  statement:
    "Desenvolvedor backend. Construo APIs e sistemas de dados onde o modelo de domínio encontra autorização granular, consistência e processamento assíncrono.",
  status: "Disponível para projetos",
  city: "Salvador, Bahia",
  education: "Ciência da Computação, UFBA",
  email: "jaedsonnm@gmail.com",
} as const;

export const SOCIALS: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/Jaedsonn" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jaedsonn" },
  { label: "Blog", href: "/blog" },
];

// --- Experience (newest first) --------------------------------------------------

export const EXPERIENCE_LEDE =
  "Do primeiro projeto na empresa júnior a sistemas de dados em produção.";

export const EXPERIENCES: Experience[] = [
  {
    period: "2026, atual",
    role: "Estagiário de Engenharia de Software",
    org: "Escavador, remoto",
    summary: "Desenvolvimento backend em uma plataforma de dados jurídicos.",
  },
  {
    period: "2025–2026",
    role: "Desenvolvedor full stack",
    org: "Avantsoft",
    summary:
      "Plataformas B2B e produtos para fintechs em Ruby on Rails, com Clean Architecture, integrações de pagamento e IA (REST e SOAP), filas com Sidekiq e Redis, controle de acesso por papéis e otimização de consultas geoespaciais com PostGIS.",
  },
  {
    period: "2024, atual",
    role: "Professor de algoritmos avançados",
    org: "GRUPRO, UFBA",
    summary:
      "Aulas de algoritmos gulosos, grafos, caminhos mínimos e programação dinâmica, com listas de problemas próprias adaptadas da programação competitiva.",
  },
  {
    period: "2024, atual",
    role: "Membro fundador, coordenador de ciência de dados",
    org: "LIAO, Liga de IA e Otimização da UFBA",
    summary:
      "Cofundei a primeira liga de IA e otimização da UFBA. Organizo os núcleos de estudo de ciência de dados e o evento BAIA.",
  },
  {
    period: "2025",
    role: "Desenvolvedor de software",
    org: "Instituto de Computação, UFBA",
    summary:
      "Manutenção da plataforma de submissões do WEPGCOM: revisão da lógica de backend e frontend e correção de bugs críticos. APIs em NestJS com Domain-Driven Design e esteira de CI/CD no GCP.",
  },
  {
    period: "2023–2024",
    role: "Desenvolvedor backend e instrutor",
    org: "Tomorrow, IC UFBA",
    summary:
      "Backend nos projetos do programa, mentoria de novos membros e aulas de fundamentos de desenvolvimento web.",
  },
  {
    period: "2022–2023",
    role: "Trainee, depois gerente de projetos",
    org: "InfoJr UFBA",
    summary:
      "Entrei como trainee e passei a liderar times ágeis, cuidando de escopo, prazos e entregas com clientes reais.",
  },
];

// --- Stack map: each tech is wired to the places it was used --------------------

export const STACK_LEDE = "Ferramentas ligadas ao lugar onde foram usadas.";

export const STACK_TECHS: Tech[] = [
  { key: "ruby", label: "Ruby" },
  { key: "rails", label: "Rails" },
  { key: "sidekiq", label: "Sidekiq" },
  { key: "redis", label: "Redis" },
  { key: "pg", label: "PostgreSQL" },
  { key: "postgis", label: "PostGIS" },
  { key: "ts", label: "TypeScript" },
  { key: "nest", label: "NestJS" },
  { key: "node", label: "Node.js" },
  { key: "react", label: "React" },
  { key: "docker", label: "Docker" },
  { key: "py", label: "Python" },
  { key: "pandas", label: "pandas" },
  { key: "cpp", label: "C++" },
];

export const STACK_WORKS: StackWork[] = [
  { name: "Avantsoft", kind: "trabalho", techs: ["ruby", "rails", "sidekiq", "redis", "pg", "postgis"] },
  { name: "IC UFBA", kind: "trabalho", techs: ["nest", "ts", "pg", "react", "docker"] },
  { name: "Payment Records API", kind: "projeto", techs: ["nest", "ts", "pg"] },
  { name: "Tomorrow, IC UFBA", kind: "trabalho", techs: ["node", "ts"] },
  { name: "Lapadarie", kind: "projeto", techs: ["node", "ts"] },
  { name: "LIAO", kind: "liga acadêmica", techs: ["py", "pandas"] },
  { name: "GRUPRO", kind: "ensino", techs: ["cpp", "py"] },
  { name: "Problem Solving", kind: "projeto", techs: ["cpp", "py"] },
];

export const STACK_NOTE =
  "Passe o mouse ou toque numa tecnologia para ver onde ela entrou. Funciona ao contrário também.";

export const STACK_ALSO = "FastAPI, MySQL, Next.js, AWS, GCP, GitHub Actions, Pytest, RSpec";

// --- Community --------------------------------------------------------------------

export const COMMUNITY_FEATURE = {
  figure: "2º",
  title: "LugoBots, campeonato nacional de futebol de robôs, 2025",
  text: "Sete universidades na disputa. Projetei os algoritmos e as estratégias de IA que controlavam os robôs do time.",
};

export const COMMUNITY: CommunityEntry[] = [
  { title: "Hackathon+ TJBA", date: "out 2025" },
  {
    title: "SEMCOMP",
    date: "2025",
    note: "Equipe de conteúdo da Semana de Computação: escolha de temas e palestrantes.",
  },
  { title: "BAIA", date: "2024", note: "Evento de IA organizado pela LIAO." },
  { title: "Tomorrow UFBA", date: "2024" },
];

// --- Projects -----------------------------------------------------------------------

export const PROJECTS: Project[] = [
  {
    name: "Payment Records API",
    description:
      "Registro e consulta de pagamentos, com foco em modelagem de domínio e autorização.",
    stack: "NestJS, PostgreSQL",
    href: "https://github.com/Jaedsonn/payment_records",
  },
  {
    name: "Lapadarie",
    description: "Aplicação web com backend em Node.js e integração de dados.",
    stack: "Node.js, TypeScript",
    href: "https://github.com/Jaedsonn/lapadarie-back",
  },
  {
    name: "Problem Solving",
    description: "Soluções de programação competitiva: algoritmos e estruturas de dados.",
    stack: "C++, Python",
    href: "https://github.com/Jaedsonn/ProblemSolving",
  },
];

export const CONTACT_LEDE =
  "Tem um sistema que precisa ficar rápido, correto ou as duas coisas? Vamos conversar.";
