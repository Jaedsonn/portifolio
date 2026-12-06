/**
 * All site copy and data. Typed arrays, not a CMS: it changes rarely and the
 * compiler catches a missing field.
 *
 * Sources: the CV (Dec 2026) and github.com/Jaedsonn.
 * Escavador copy stays generic: don't describe how its product works.
 */

import type { StaticImageData } from "next/image";
import retratoRecorte from "@/public/images/career/retrato-recorte.png";
import retratoAvantsoft from "@/public/images/career/retrato-avantsoft.jpg";
import escavadorTime from "@/public/images/career/escavador-time.jpg";
import hackathon from "@/public/images/career/hackathon-tjba.jpg";
import infojr from "@/public/images/career/infojr-semcomp24.jpg";
import tomorrow from "@/public/images/career/tomorrow-aula.jpg";
import equipe from "@/public/images/career/equipe-campus.jpg";
import liao from "@/public/images/career/LIAO.jpg";

// --- Identity -------------------------------------------------------------------

export const IDENTITY = {
  name: "Jaedson Barbosa Macedo",
  short: "Jaedson Macedo",
  role: "Desenvolvedor Backend",
  city: "Salvador, BA",
  now: "Engenharia de Software na Escavador",
  education: "Ciência da Computação, UFBA",
  email: "jaedsonnm@gmail.com",
  /** Hero statement. `*word*` renders in the italic serif. */
  statement: "Construo backends em que os dados chegam *certos*: APIs, filas e importações que aguentam escala.",
  bio:
    "Sou desenvolvedor backend. Hoje cuido da importação, normalização e consistência de dados processuais no Escavador. Antes, trabalhei em sistemas B2B de grande porte na Avantsoft, incluindo uma fintech com cerca de 350 tabelas e mais de 1.800 operações de negócio.",
  /** Background removed (transparent PNG): sits straight on the page. */
  portrait: retratoRecorte,
} as const;

export type Social = { label: string; href: string };

export const SOCIALS: Social[] = [
  { label: "GitHub", href: "https://github.com/Jaedsonn" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jaedsonn/" },
];

export const NAV = [
  { label: "Início", href: "/#inicio" },
  { label: "Projetos", href: "/#projetos" },
  { label: "Stacks", href: "/#stacks" },
  { label: "Trajetória", href: "/#trajetoria" },
  { label: "Contato", href: "/#contato" },
] as const;

// --- Timeline: work and teaching, newest start first ------------------------------

export type TimelineEntry = {
  org: string;
  role: string;
  period: string;
  kind: "Trabalho" | "Ensino";
  summary: string;
  stack?: string[];
  /** Shown in the cursor preview (and inline on touch). Entries without one get a typographic card. */
  photo?: { src: StaticImageData; alt: string };
};

export const TIMELINE: TimelineEntry[] = [
  {
    org: "Escavador",
    role: "Estagiário de Engenharia de Software",
    period: "jul 2026 — atual",
    kind: "Trabalho",
    summary:
      "Funcionalidades backend num sistema que importa, normaliza e consolida dados processuais de várias fontes. Trabalho com reconciliação, matching de entidades, outbox, eventos e filas Redis para dar conta de um grande volume de dados.",
    stack: ["Python", "FastAPI", "SQLAlchemy", "Alembic", "MySQL", "Redis", "Pytest"],
    photo: { src: escavadorTime, alt: "Time do Escavador reunido no escritório" },
  },
  {
    org: "GRUPRO, UFBA",
    role: "Instrutor de Algoritmos Avançados",
    period: "abr 2026 — atual",
    kind: "Ensino",
    summary: "Aulas de algoritmos gulosos, grafos, caminhos mínimos e programação dinâmica, com listas de exercícios próprias.",
    photo: { src: equipe, alt: "Equipe do GRUPRO reunida no campus" },
  },
  {
    org: "Avantsoft",
    role: "Desenvolvedor Full Stack (estágio)",
    period: "nov 2025 — jul 2026",
    kind: "Trabalho",
    summary:
      "Plataforma de auditoria B2B com IA assíncrona em filas Sidekiq e RBAC em 46+ recursos; fintech de gestão de frotas com TEF/POS, integrações bancárias (REST e SOAP), NFC-e e buscas geoespaciais no PostGIS.",
    stack: ["Ruby on Rails", "PostgreSQL", "PostGIS", "Sidekiq", "Redis", "AWS", "RSpec"],
    photo: { src: retratoAvantsoft, alt: "Jaedson com a camisa da Avantsoft" },
  },
  {
    org: "Centro Tomorrow, UFBA",
    role: "Monitor de Programação",
    period: "set 2025 — jan 2026",
    kind: "Ensino",
    summary: "Materiais e aulas de Python, JavaScript, HTML e CSS.",
    photo: { src: tomorrow, alt: "Turma de programação na sala do Centro Tomorrow" },
  },
  {
    org: "Instituto de Computação, UFBA",
    role: "Desenvolvedor de Software",
    period: "ago 2025 — jul 2026",
    kind: "Trabalho",
    summary:
      "REST API com 18 módulos em DDD, máquina de estados para editais, RBAC com Guards e Passport (JWT, Google OAuth2) e CI/CD no GCP Cloud Build.",
    stack: ["NestJS", "TypeScript", "TypeORM", "PostgreSQL", "GCP"],
  },
  {
    org: "LIAO, UFBA",
    role: "Coordenador do Núcleo de Ciência de Dados",
    period: "jun 2025 — atual",
    kind: "Ensino",
    summary:
      "Formação de novos membros em Python e um projeto de classificação com scikit-learn avaliado com Precision, Recall, F1 e ROC-AUC.",
    stack: ["Python", "scikit-learn"],
    photo: { src: liao, alt: "LIAO" },
  },
  {
    org: "InfoJr UFBA",
    role: "Gerente de Projetos e Dev Full Stack",
    period: "mai 2024 — jul 2026",
    kind: "Trabalho",
    summary: "De trainee a gerente de projetos em dois anos, liderando coordenadores com Scrum e construindo APIs para clientes externos.",
    stack: ["Node.js", "NestJS", "PostgreSQL", "Docker"],
    photo: { src: infojr, alt: "Time da InfoJr UFBA na SEMCOMP 24" },
  },
];

// --- Projects (curated from github.com/Jaedsonn) -----------------------------------

/** Which typographic poster stands in for a screenshot (backend work has none). */
export type PosterKind = "services" | "ledger" | "graph" | "terminal";

export type Project = {
  slug: string;
  name: string;
  category: string;
  year: string;
  summary: string;
  description: string;
  /** "O que eu fiz", shown in the case study. */
  highlights: string[];
  /** Architecture and technical decisions, each with the reason behind it. */
  decisions: { title: string; body: string }[];
  stack: string[];
  href: string;
  /** Pastel tone of the preview, 1–5 (tokens --tone-1..5). */
  tone: 1 | 2 | 3 | 4 | 5;
  poster: PosterKind | { photo: StaticImageData; alt: string };
};

export const PROJECTS: Project[] = [
  {
    slug: "veriditi",
    name: "Veriditi",
    category: "Arquitetura de serviços",
    year: "2026",
    summary: "Plataforma de captura e preservação de provas digitais.",
    description:
      "Um print ou uma gravação de tela é fácil de contestar: quem garante que o arquivo não foi alterado? O Veriditi resolve isso para pessoas e advogados. Ele captura a página ou a navegação, calcula o SHA-256 na hora, guarda o arquivo de forma imutável e deixa o usuário refazer a conferência quando quiser, com cada ação numa trilha de auditoria que ninguém reescreve. Os créditos vêm de PIX e cada captura debita os seus. Em equipe, dividimos o sistema em serviços (autenticação, pagamento, captura, armazenamento, notificação e monitoramento) atrás de um gateway único, que valida o JWT RS256 e aplica rate limit uma vez só, cada serviço dono das próprias tabelas.",
    highlights: [
      "Gateway em FastAPI com verificação RS256 e rate limit por token bucket",
      "Serviços em arquitetura hexagonal: domínio, casos de uso, portas e adaptadores",
      "Decisões registradas em ADRs, migrations por serviço e CI no GitHub Actions",
    ],
    decisions: [
      { title: "Um gateway como porta única", body: "Só o gateway tem porta pública: valida o JWT (RS256) e aplica rate limit antes de repassar a chamada. Os serviços não reimplementam autenticação." },
      { title: "Cada serviço dono dos seus dados", body: "Tabelas e migrations por serviço, com tabela de versão própria no Alembic; só o monitoramento escreve no banco de logs." },
      { title: "Decisões escritas", body: "Cada escolha e cada desvio da arquitetura vira um ADR, como a comunicação interna por HTTP sem passar pelo gateway." },
    ],
    stack: ["Python", "FastAPI", "MySQL", "Next.js", "Docker"],
    href: "https://github.com/Jaedsonn/Veridit",
    tone: 1,
    poster: "services",
  },
  {
    slug: "payment-records",
    name: "Payment Records",
    category: "API financeira",
    year: "2025",
    summary: "API REST de contas, bancos e transações com JWT e RBAC.",
    description:
      "Registros financeiros: usuários, bancos, contas e transações de receita, despesa e transferência, com checagem de ownership em cada recurso.",
    highlights: [
      "Access e refresh token JWT, RBAC e cache com Redis",
      "Testes com Jest e documentação Swagger/OpenAPI",
      "Docker Compose para o ambiente e CI no GitHub Actions",
    ],
    decisions: [
      { title: "Ownership em cada recurso", body: "Além do papel (RBAC), a API confere se a conta ou a transação pertence ao dono do token antes de ler ou escrever." },
      { title: "Tokens de vida curta", body: "Access token de 15 minutos e refresh de 7 dias; o reset de senha usa um token com segredo próprio." },
      { title: "Validação na borda", body: "Zod e class-validator recusam payload inválido antes de chegar ao TypeORM." },
    ],
    stack: ["Node.js", "TypeScript", "Express 5", "TypeORM", "PostgreSQL", "Redis"],
    href: "https://github.com/Jaedsonn/payment_records",
    tone: 2,
    poster: "ledger",
  },
  {
    slug: "amazon-graph",
    name: "Rede de coavaliação",
    category: "Teoria dos grafos",
    year: "2026",
    summary: "320 mil ligações entre produtos de videogame da Amazon.",
    description:
      "Trabalho de Teoria dos Grafos (IC/UFBA). Dois produtos se ligam quando ao menos dois usuários avaliaram ambos; a análise roda sobre a maior componente conexa, com algoritmos implementados do zero.",
    highlights: [
      "21.284 vértices e 320.742 arestas na maior componente",
      "Algoritmos próprios em Python, um notebook por análise",
      "Pipeline reproduzível com um único script",
    ],
    decisions: [
      { title: "Algoritmos do zero", body: "BFS, DFS, Dijkstra, Bellman–Ford, Floyd–Warshall, Tarjan, Prim e Kruskal implementados à mão, com os tempos medidos." },
      { title: "Troca de dataset justificada", body: "Os links originais do SNAP levavam a um aviso; a análise usa a Amazon Review Data (2018), e o relatório explica a troca." },
      { title: "Reprodutível", body: "Dados tratados versionados e um único script que executa os cinco notebooks em ordem." },
    ],
    stack: ["Python", "Jupyter", "LaTeX"],
    href: "https://github.com/Jaedsonn/tp-grafos-amazon",
    tone: 3,
    poster: "graph",
  },
  {
    slug: "tj-chat",
    name: "Chat jurídico TJBA",
    category: "Hackathon+ TJBA",
    year: "2025",
    summary: "Backend de um chatbot de orientação jurídica em conversa guiada.",
    description:
      "MVP do Hackathon+ do Tribunal de Justiça da Bahia: uma conversa em estágios que orienta pessoas em situação de vulnerabilidade, com histórico persistido para manter o contexto.",
    highlights: [
      "Estado da conversa no PostgreSQL (nó atual e dados coletados em JSONB)",
      "Respostas geradas pelo Gemini a partir do contexto",
      "API REST enxuta para o front",
    ],
    decisions: [
      { title: "Conversa como máquina de estados", body: "Cada conversa guarda o nó atual e os dados coletados; o fluxo guiado tem quatro estágios." },
      { title: "Contexto persistido", body: "O histórico fica no PostgreSQL e volta ao Gemini a cada resposta, então a conversa não perde o fio." },
      { title: "Feito para quem precisa", body: "Persona e linguagem pensadas para orientar pessoas em situação de vulnerabilidade." },
    ],
    stack: ["TypeScript", "Express", "PostgreSQL", "Gemini"],
    href: "https://github.com/Jaedsonn/tj-mvp",
    tone: 4,
    poster: { photo: hackathon, alt: "Equipe reunida no Hackathon+ do TJBA" },
  },
  {
    slug: "topic-break",
    name: "Topic Break",
    category: "CLI em Ruby",
    year: "2026",
    summary: "Organiza soluções de programação competitiva por tópico com IA.",
    description:
      "Lê cada solução em C++ de uma pasta, pede ao Gemini o tópico que melhor a descreve e move o arquivo para a pasta certa, com um relatório no final.",
    highlights: [
      "Leitura, classificação, movimentação e relatório separados",
      "Lista fechada de tópicos: o que fica fora dela não é movido",
    ],
    decisions: [
      { title: "Etapas separadas", body: "Leitura, classificação, movimentação e relatório são classes diferentes, ligadas por uma fila." },
      { title: "Lista fechada de tópicos", body: "Se o modelo responde fora da lista, o arquivo fica onde está: um erro da IA não bagunça a pasta." },
      { title: "Falha não é fatal", body: "Erros de rede ou respostas ilegíveis vão para o relatório final; rodar de novo tenta só o que faltou." },
    ],
    stack: ["Ruby", "Gemini API"],
    href: "https://github.com/Jaedsonn/competitive-programming-topic-break-cli",
    tone: 5,
    poster: "terminal",
  },
];

export const CONTACT_LEDE = "Tem um sistema que precisa ficar rápido, correto, ou as duas coisas? Vamos conversar.";

// --- Stacks: each technology mapped to where and how it was used -------------------

export type StackUse = {
  kind: "Trabalho" | "Projeto" | "Ensino";
  where: string;
  period: string;
  /** How the technology solved that problem, in one or two sentences. */
  how: string;
  href?: string;
};

export type Stack = {
  slug: string;
  name: string;
  group: "Linguagem" | "Backend" | "Dados" | "Entrega" | "Segurança" | "IA" | "Algoritmos";
  /** Practice: where it was used (production, projects, teaching). */
  level: string;
  /** Practice: since when, or for how long. */
  time: string;
  summary: string;
  uses: StackUse[];
};

const GH = "https://github.com/Jaedsonn";

export const STACKS: Stack[] = [
  {
    slug: "python",
    name: "Python",
    group: "Linguagem",
    level: "Uso diário no trabalho",
    time: "desde 2025",
    summary: "Minha linguagem principal hoje: backend de dados no trabalho, serviços nos projetos e ciência de dados no ensino.",
    uses: [
      { kind: "Trabalho", where: "Escavador", period: "2026 — atual", how: "Funcionalidades de importação e normalização de dados, rotinas em lote com paginação e testes de regressão em Pytest." },
      { kind: "Projeto", where: "Veriditi", period: "2026", how: "Gateway e serviços num workspace uv, com a infraestrutura comum (settings, conexão, health) numa lib compartilhada.", href: `${GH}/Veridit` },
      { kind: "Projeto", where: "Rede de coavaliação", period: "2026", how: "Algoritmos de grafos escritos do zero e um notebook por análise, sobre 320 mil arestas.", href: `${GH}/tp-grafos-amazon` },
      { kind: "Ensino", where: "LIAO, UFBA", period: "2025 — atual", how: "Formação de novos membros e um classificador em scikit-learn avaliado com Precision, Recall, F1 e ROC-AUC." },
      { kind: "Ensino", where: "Centro Tomorrow, UFBA", period: "2025 — 2026", how: "Aulas e materiais de Python para quem estava começando a programar." },
    ],
  },
  {
    slug: "fastapi",
    name: "FastAPI",
    group: "Backend",
    level: "Em produção",
    time: "desde 2026",
    summary: "Para APIs Python tipadas e assíncronas, com validação nas bordas.",
    uses: [
      { kind: "Trabalho", where: "Escavador", period: "2026 — atual", how: "APIs do sistema que importa, normaliza e consolida dados processuais, com validação nas bordas, SQLAlchemy por trás e Pytest na frente." },
      { kind: "Projeto", where: "Veriditi", period: "2026", how: "Gateway com verificação RS256 e rate limit por token bucket; serviços em arquitetura hexagonal.", href: `${GH}/Veridit` },
    ],
  },
  {
    slug: "sqlalchemy",
    name: "SQLAlchemy · Alembic",
    group: "Dados",
    level: "Em produção",
    time: "desde 2026",
    summary: "Modelagem relacional em Python e migrations versionadas que o time inteiro consegue revisar.",
    uses: [
      { kind: "Trabalho", where: "Escavador", period: "2026 — atual", how: "Modelagem de relações entre registros (tipos, categorias e relações inversas) com migrations Alembic." },
      { kind: "Projeto", where: "Veriditi", period: "2026", how: "Migrations por serviço, cada uma com a própria tabela de versão, para os serviços evoluírem sem se pisar.", href: `${GH}/Veridit` },
    ],
  },
  {
    slug: "rails",
    name: "Ruby · Rails",
    group: "Backend",
    level: "Em produção",
    time: "8 meses em produção",
    summary: "Onde aprendi sistema grande de verdade: cerca de 350 tabelas e mais de 1.800 operações de negócio.",
    uses: [
      { kind: "Trabalho", where: "Avantsoft · fintech", period: "2025 — 2026", how: "API Rails 8.1 com Operation Pattern: captura de transações TEF/POS, integrações bancárias REST e SOAP e NFC-e, tudo coberto por RSpec." },
      { kind: "Trabalho", where: "Avantsoft · auditoria", period: "2025 — 2026", how: "Filtros de busca refatorados em scopes composáveis do ActiveRecord e RBAC com Pundit em 46+ recursos." },
      { kind: "Projeto", where: "Topic Break", period: "2026", how: "CLI em Ruby puro, com leitura, classificação e movimentação em classes separadas.", href: `${GH}/competitive-programming-topic-break-cli` },
    ],
  },
  {
    slug: "typescript",
    name: "TypeScript",
    group: "Linguagem",
    level: "Trabalho e projetos",
    time: "desde 2024",
    summary: "A linguagem em que comecei a entregar APIs para clientes, e que uso quando o time é Node.",
    uses: [
      { kind: "Trabalho", where: "InfoJr UFBA", period: "2024 — 2026", how: "APIs REST em Node.js e NestJS para clientes externos." },
      { kind: "Trabalho", where: "Instituto de Computação, UFBA", period: "2025 — 2026", how: "REST API de 18 módulos organizada em DDD." },
      { kind: "Projeto", where: "Payment Records", period: "2025", how: "Express 5 com TypeORM, validação com Zod e testes em Jest.", href: `${GH}/payment_records` },
      { kind: "Projeto", where: "Chat jurídico TJBA", period: "2025", how: "Backend do chatbot em Express, com o estado da conversa tipado de ponta a ponta.", href: `${GH}/tj-mvp` },
    ],
  },
  {
    slug: "nestjs",
    name: "NestJS",
    group: "Backend",
    level: "Trabalho",
    time: "desde 2024",
    summary: "Quando o domínio é grande, os módulos e a injeção de dependência do Nest mantêm as fronteiras claras.",
    uses: [
      { kind: "Trabalho", where: "Instituto de Computação, UFBA", period: "2025 — 2026", how: "Aggregate root no TypeORM, máquina de estados para editais (rascunho → aberto → fechado) e Guards e Decorators para RBAC." },
      { kind: "Trabalho", where: "InfoJr UFBA", period: "2024 — 2026", how: "Projetos para clientes externos, com o time organizado em Scrum." },
    ],
  },
  {
    slug: "postgres",
    name: "PostgreSQL · PostGIS",
    group: "Dados",
    level: "Em produção",
    time: "desde 2024",
    summary: "Meu banco padrão: relacional quando dá, JSONB quando precisa, geoespacial quando o problema pede.",
    uses: [
      { kind: "Trabalho", where: "Avantsoft · fintech", period: "2025 — 2026", how: "Buscas geoespaciais e full-text no PostGIS com índices GiST e trigram." },
      { kind: "Trabalho", where: "Instituto de Computação, UFBA", period: "2025 — 2026", how: "Banco da API de editais, acessado pelo TypeORM." },
      { kind: "Projeto", where: "Payment Records", period: "2025", how: "Contas, bancos e transações, com checagem de ownership em cada recurso.", href: `${GH}/payment_records` },
      { kind: "Projeto", where: "Chat jurídico TJBA", period: "2025", how: "Estado da conversa em JSONB e histórico de mensagens para manter o contexto.", href: `${GH}/tj-mvp` },
    ],
  },
  {
    slug: "mysql",
    name: "MySQL",
    group: "Dados",
    level: "Uso diário no trabalho",
    time: "desde 2026",
    summary: "Onde os dados precisam bater com a API e com a busca, e onde investigo quando não batem.",
    uses: [
      { kind: "Trabalho", where: "Escavador", period: "2026 — atual", how: "Investigação de divergências entre banco, API e busca com SQL, logs e reprocessamentos." },
      { kind: "Projeto", where: "Veriditi", period: "2026", how: "Um banco para o domínio e outro só para a trilha de auditoria, cada serviço com o próprio usuário.", href: `${GH}/Veridit` },
    ],
  },
  {
    slug: "redis",
    name: "Redis · filas",
    group: "Backend",
    level: "Em produção",
    time: "desde 2025",
    summary: "Para tirar trabalho lento do caminho da requisição, e para cache.",
    uses: [
      { kind: "Trabalho", where: "Escavador", period: "2026 — atual", how: "Filas Redis para processar grande volume de dados fora da requisição, junto com o padrão outbox e eventos." },
      { kind: "Trabalho", where: "Avantsoft · auditoria", period: "2025 — 2026", how: "Jobs Sidekiq em três filas de prioridade, com retry customizado e monitoramento no Sentry." },
      { kind: "Projeto", where: "Payment Records", period: "2025", how: "Cache e sessões, para não ir ao banco a cada requisição autenticada.", href: `${GH}/payment_records` },
    ],
  },
  {
    slug: "auth",
    name: "Auth · RBAC",
    group: "Segurança",
    level: "Em produção",
    time: "desde 2025",
    summary: "Quem pode fazer o quê, decidido no domínio e testado como regra de negócio.",
    uses: [
      { kind: "Trabalho", where: "Avantsoft · auditoria", period: "2025 — 2026", how: "Pundit em mais de 46 recursos, cobrindo revisor, gerente e admin." },
      { kind: "Trabalho", where: "Instituto de Computação, UFBA", period: "2025 — 2026", how: "Passport.js com JWT, login local e Google OAuth2." },
      { kind: "Projeto", where: "Payment Records", period: "2025", how: "Access e refresh token JWT, RBAC e checagem de ownership.", href: `${GH}/payment_records` },
      { kind: "Projeto", where: "Veriditi", period: "2026", how: "JWT RS256 validado uma única vez, no gateway.", href: `${GH}/Veridit` },
    ],
  },
  {
    slug: "docker",
    name: "Docker",
    group: "Entrega",
    level: "Trabalho e projetos",
    time: "desde 2024",
    summary: "O ambiente sobe igual na minha máquina, na do time e no CI.",
    uses: [
      { kind: "Trabalho", where: "InfoJr UFBA", period: "2024 — 2026", how: "Ambiente das APIs entregues a clientes." },
      { kind: "Projeto", where: "Veriditi", period: "2026", how: "Compose com todos os serviços, MySQL e um SMTP de desenvolvimento.", href: `${GH}/Veridit` },
      { kind: "Projeto", where: "Payment Records", period: "2025", how: "PostgreSQL e Redis locais com um comando.", href: `${GH}/payment_records` },
    ],
  },
  {
    slug: "cicd",
    name: "CI/CD · Cloud",
    group: "Entrega",
    level: "Trabalho e projetos",
    time: "desde 2025",
    summary: "Teste em cada mudança e deploy sem passo manual.",
    uses: [
      { kind: "Trabalho", where: "Escavador", period: "2026 — atual", how: "Testes rodando no GitLab CI/CD a cada mudança." },
      { kind: "Trabalho", where: "Avantsoft", period: "2025 — 2026", how: "Pipeline de imagens com Shrine, S3 e CloudFront (6 tamanhos por upload) e deploy no Elastic Beanstalk." },
      { kind: "Trabalho", where: "Instituto de Computação, UFBA", period: "2025 — 2026", how: "CI/CD no GCP Cloud Build." },
      { kind: "Projeto", where: "Payment Records", period: "2025", how: "Lint e testes no GitHub Actions.", href: `${GH}/payment_records` },
    ],
  },
  {
    slug: "llm",
    name: "LLMs · Gemini",
    group: "IA",
    level: "Trabalho e projetos",
    time: "desde 2025",
    summary: "IA como mais uma dependência externa: lenta, falível e cercada por regras.",
    uses: [
      { kind: "Trabalho", where: "Avantsoft · auditoria", period: "2025 — 2026", how: "API de IA com polling assíncrono; o resultado da IA convive com as correções manuais do QA sem race conditions." },
      { kind: "Projeto", where: "Chat jurídico TJBA", period: "2025", how: "Respostas do Gemini geradas a partir do histórico persistido da conversa.", href: `${GH}/tj-mvp` },
      { kind: "Projeto", where: "Topic Break", period: "2026", how: "Classificação de código por tópico, com uma lista fechada para conter erro do modelo.", href: `${GH}/competitive-programming-topic-break-cli` },
    ],
  },
  {
    slug: "algoritmos",
    name: "C++ · algoritmos",
    group: "Algoritmos",
    level: "Ensino e competição",
    time: "desde 2024",
    summary: "Programação competitiva: a base que deixa o resto mais fácil.",
    uses: [
      { kind: "Ensino", where: "GRUPRO, UFBA", period: "2026 — atual", how: "Aulas de gulosos, grafos, caminhos mínimos e programação dinâmica, com listas de exercícios próprias." },
      { kind: "Projeto", where: "ProblemSolving", period: "contínuo", how: "Soluções de DP, grafos, greedy, busca binária e backtracking.", href: `${GH}/ProblemSolving` },
      { kind: "Projeto", where: "Rede de coavaliação", period: "2026", how: "Os mesmos algoritmos aplicados a uma rede real de 21 mil vértices.", href: `${GH}/tp-grafos-amazon` },
    ],
  },
];
