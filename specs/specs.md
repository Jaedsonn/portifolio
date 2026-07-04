# Portfolio Website — Spec Document (v3)

> **v3 (cor da marca).** A base escura e o layout da v2 permanecem, mas o site
> sai do P&B absoluto e ganha **vida com a identidade de cor da Avantsoft**
> (empresa onde Jaedson estagiou): o gradiente **azul → verde** da camisa
> "do something epic" vira o sistema de acento do site. As fotos passam a exibir
> **cores originais** e o Saturno do hero é **colorido** (corpo azul, anéis
> verdes). Nada de layout muda — é uma camada de cor sobre a v2.
>
> **v2 (redesign).** Da estética de "currículo virtual" para um **site de
> portfólio**: mantém o minimalismo P&B, mas ganha um hero com foto + planeta
> 3D (Saturno), motion sutil no scroll, a seção de comunidade como galeria
> visual e cards de projeto maiores. Dark-first. O blog permanece.

## 1. Overview

Personal portfolio website for Jaedson Barbosa Macedo, backend developer.
The site serves two purposes: present professional identity to recruiters/peers,
and host a blog for technical writing.

Built with Next.js (App Router). Static-first, minimal dependencies, fast.
A partir da v2, uma única ilha de interatividade (o planeta 3D) e um punhado de
animações de revelação no scroll — o resto continua estático.

---

## 2. Design Principles

- **Minimalismo com presença.** A base continua escura e sóbria (fundo
  `#0a0a0a`, texto `#ededed`, tipografia forte, muito respiro). O que muda a
  partir da v3: uma **cor de marca** pontual dá vida — minimalista ≠ chapado
  *nem* incolor.
- **Cor de marca, com parcimônia (v3).** O acento vem da identidade da
  Avantsoft — gradiente **azul `#21A9E1` → verde `#35C88A`** (da camisa
  "do something epic"). Usado como *assinatura*, não como preenchimento: nome do
  hero, CTA primário, marcadores da timeline, badge de destaque, avatar,
  scrollbar, seleção e o Saturno. Um único gradiente `135deg`; sem inventá-lo
  em cada elemento. Rótulos, textos de apoio e bordas seguem neutros.
- **Fotos em cor original (v3).** Hero e Comunidade agora exibem as fotos com
  suas cores reais (antes eram P&B), com leve realce de contraste/saturação no
  hover. Mostram a pessoa e os momentos como são.
- **Motion sutil e intencional.** Revelação suave (fade + translate) das seções
  ao entrar na viewport; hovers discretos; um elemento 3D que reage ao usuário.
  Nada de partículas, gradientes chamativos ou parallax agressivo.
- **Dark-first.** O tema escuro é o padrão e define a identidade do site
  (`#0a0a0a` de fundo, `#ededed` de texto), agora com o acento azul→verde por
  cima. Um tema claro opcional pode voltar depois (ver §11), mas não é o foco
  da v3.
- **Foto-primeiro onde importa.** Hero e Comunidade usam imagens reais (em cor,
  a partir da v3) como elemento principal — mostram a pessoa, não só o texto.
- **Typography-first.** Geist Sans para o corpo, Geist Mono para rótulos, datas
  e código. Boa entrelinha, medida legível, sem paredes de texto.

---

## 3. Information Architecture

### Sidebar (persistente no desktop)
- Avatar (iniciais "JM") + nome.
- Nav para cada seção (scroll suave na home; volta para a home a partir do blog).
- Links externos: GitHub, LinkedIn, Email.
- Localização ("Salvador · Bahia · BR").
- **Sem toggle de tema na v2** (dark-first). Reintroduzir se o tema claro voltar.

### Mobile (≤ 900px)
- A sidebar colapsa em um **top bar fixo** com avatar + nome + menu hambúrguer.
- O menu abre um painel com os links de nav e os ícones sociais.

### Home Page (página única, seções ancoradas)

#### Section 0: Hero *(novo)*
- **Coluna de texto:** eyebrow em mono ("Desenvolvedor Backend · Disponível para
  projetos") com marcador em gradiente azul→verde, nome em tipografia grande
  (`clamp(40–74px)`) — sobrenome com **gradiente azul→verde** aplicado ao texto —,
  tagline curta, e dois CTAs: "Ver projetos" (**gradiente sólido azul→verde**) e
  "Entrar em contato" (contorno).
- **Banda foto + planeta:** grid de duas colunas.
  - **Esquerda:** retrato do Jaedson **em cor original** (v3; leve
    contraste/saturação), com um overlay/legenda no rodapé ("do something epic"
    em verde de acento).
  - **Direita:** **Saturno em 3D** (ver §4A) renderizado sobre um fundo radial
    escuro; arrastável.
- No mobile a banda empilha (foto em cima, planeta embaixo) e os CTAs viram
  largura total abaixo de 520px.

#### Section 1: Experience
- Timeline vertical, mais recente primeiro.
- Cada entrada: cargo, empresa/org, período (mono), 2–3 bullets, linha de stack.
- Entradas: Avantsoft (Estágio Full Stack) · Tomorrow/IC UFBA (Instrutor de
  Algoritmos) · LIAO (Membro Fundador / Coord. Ciência de Dados) · Tomorrow/IC
  UFBA (Backend & Instrutor) · InfoJr (Trainee → Gerente de Projetos).

#### Section 2: Stack
- **Não é grade de logos.** Grid de 2 colunas (1 no mobile) com quatro grupos,
  cada item como um "chip" de contorno:
  - Backend: Rails, NestJS, Express, Node.js, Sidekiq, Redis
  - Linguagens: TypeScript, Ruby, Python, C++, SQL
  - Dados: PostgreSQL, scikit-learn, pandas
  - Infra: Docker, AWS, GCP, GitHub Actions

#### Section 3: Community *(agora galeria visual)*
- **Galeria em mosaico** (grid de 6 colunas no desktop; 1 no mobile), foto-primeiro.
  - **LugoBots — 2º Lugar, Campeonato Nacional** é o **card de destaque**:
    largura total (`span 6`, aspecto 16/9), badge "★ Destaque" **em gradiente
    azul→verde** e uma linha de contexto visível. Programação de futebol de robôs
    entre 7 universidades.
  - Demais cards (`span 3`, aspecto 4/3), só título + data sobre a imagem, com o
    contexto no card de destaque: Hackathon+ TJBA · SEMCOMP · BAIA · Tomorrow UFBA.
- Todas as imagens **em cor original** (v3) com overlay em degradê para
  legibilidade; no hover, leve zoom + realce de contraste/saturação.
- Dados em `lib/constants.ts`:

```typescript
type CommunityEntry = {
  title: string;
  context: string;
  date: string;
  image: string;         // /public/images/community/
  span: 3 | 6;           // largura no mosaico (6 = destaque full-width)
  ratio: string;         // "16/9" | "4/3"
  link?: string;
  highlight?: boolean;   // true = badge + contexto visível
};
```

#### Section 4: Writing (preview do blog)
- Últimos posts: título + data + descrição, cada linha clicável abre o post.
- Botão "Ver todos os posts →" abre a listagem do blog.

#### Section 5: Projects *(cards maiores)*
- Grid de 2 colunas; o projeto principal ocupa a linha inteira (`span 2`).
- Cada card: nome (maior), ícone do GitHub, descrição, tags de stack em mono,
  hover com elevação sutil. Link para o repositório real.
- Payment Records API (destaque) · Lapadarie · Problem Solving.

#### Section 6: Contact
- Grid de cards de contato (email, LinkedIn, GitHub) com handle à direita.
  Sem formulário. Rodapé com © e uma linha de assinatura.

---

## 4. Blog

Sem mudanças de escopo em relação à v1 — apenas alinhado ao visual dark.

### Route structure
- `/blog` — lista de todos os posts, do mais novo para o mais antigo.
- `/blog/[slug]` — post individual.

### Content management
- Arquivos MDX em `/content/blog/`. Sem CMS, sem banco. Frontmatter:

```yaml
---
title: "Post Title"
date: "2026-07-15"
description: "Resumo de uma linha para a lista e SEO."
tags: ["algorithms", "ruby", "backend"]
published: true
---
```

### Blog list page (`/blog`)
- Título, data, tempo de leitura, descrição e tags por post.
- Filtro por tag (client-side, sem rota).
- Botão "← Voltar" para a home.

### Blog post page (`/blog/[slug]`)
- MDX renderizado: blocos de código com syntax highlighting, headings com
  âncoras, inline code, negrito/itálico/links, blockquotes, tabelas.
- Metadados: data, tempo de leitura.
- "← Todos os posts".

---

## 4A. Elemento 3D — Saturno *(novo)*

O ponto focal do hero. Leve, coerente com o minimalismo e, a partir da v3,
tingido com a cor de marca (azul no corpo, verde nos anéis).

- **Engine:** `three.js` (WebGL), montado em um contêiner do hero. Renderer com
  `alpha: true` (fundo transparente sobre o card).
- **Corpo do planeta:** esfera com **textura procedural** gerada em `<canvas>` —
  bandas latitudinais em tons de cinza, leve turbulência e uma "tempestade"
  (mancha oval clara). A textura em cinza é **tingida em azul** (`color 0x2f8fd0`)
  no material (v3), mantendo as bandas mas dando cor. Usada como `map` e `bumpMap`.
- **Anéis:** `RingGeometry` com UVs remapeados para o raio, textura de anel
  procedural com bandas e lacunas (divisão de Cassini). Material transparente,
  `DoubleSide`, **tingido em verde** (`color 0x3ecf92`, v3).
- **Inclinação:** grupo `planeta + anéis` com tilt axial; iluminação direcional
  lateral cria o terminador (sombra), com pouca luz ambiente e uma **luz de
  contorno verde** suave (v3).
- **Interação:** rotação automática lenta; **arrastar** (mouse/touch) gira o
  planeta e ajusta a abertura dos anéis. `requestAnimationFrame` cancelado no
  unmount; redimensiona com o contêiner.
- **Fallback / performance:** se o WebGL não iniciar, o card apenas fica no fundo
  escuro (sem quebra). Textura gerada uma vez; sem assets externos.

### Motion (site todo)
- **Scroll reveal:** elementos com `data-reveal` começam com opacidade 0 +
  `translateY`, e revelam via `IntersectionObserver` com stagger leve.
- **Hover:** botões, cards de projeto e imagens da galeria têm transições curtas.
- Respeitar `prefers-reduced-motion` (desativar reveals/auto-rotação) — *a fazer*.

---

## 5. Tech Stack

| Layer            | Choice                          | Rationale                                   |
|------------------|---------------------------------|---------------------------------------------|
| Framework        | Next.js 16 (App Router)         | SSG para performance                        |
| Styling          | Tailwind CSS v4                 | Utility-first, já no stack                   |
| Content          | next-mdx-remote                 | Markdown + componentes, sem DB              |
| Syntax highlight | rehype-pretty-code / shiki      | Temas dual light/dark, performático         |
| **3D**           | **three.js**                    | Saturno do hero (WebGL, textura procedural) |
| Dark mode        | dark-first (next-themes opcional) | Escuro é o padrão da identidade v2        |
| Deployment       | Vercel                          | Zero-config para Next.js                    |
| Font             | Geist Sans + Geist Mono         | Limpa, legível; mono para rótulos e código  |
| Icons            | lucide-react + marcas inline    | Leve; GitHub/LinkedIn como SVG inline       |

### Not using
- Sem CMS, sem banco (conteúdo estático em `constants.ts` + MDX).
- Sem biblioteca de componentes de UI.
- Sem analytics inicialmente.

---

## 6. Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout (sidebar + main)
│   ├── page.tsx                # Home (hero + seções)
│   ├── blog/
│   │   ├── page.tsx            # Lista do blog
│   │   └── [slug]/page.tsx     # Post individual
│   └── globals.css             # Tailwind base + vars + keyframes
├── components/
│   ├── sidebar.tsx             # Sidebar desktop + top bar/menu mobile
│   ├── hero.tsx                # Hero: texto + foto + planeta (NOVO)
│   ├── saturn.tsx              # Cena three.js do Saturno (NOVO, client)
│   ├── reveal.tsx              # Wrapper de scroll-reveal (NOVO)
│   ├── experience-timeline.tsx
│   ├── community-gallery.tsx   # Mosaico foto-primeiro (NOVO/atualizado)
│   ├── project-card.tsx        # Card maior
│   ├── blog-card.tsx
│   └── mdx-components.tsx
├── content/blog/               # MDX
├── lib/
│   ├── blog.ts
│   └── constants.ts            # experiences, stack, community, projects, socials
├── public/images/community/    # fotos da galeria (cor original, v3)
├── public/images/hero/         # retrato do hero (cor original, v3)
└── package.json
```

---

## 7. Data Strategy

`lib/constants.ts` mantém os dados tipados (experiências, stack, comunidade,
projetos, socials). A `CommunityEntry` ganha `span` e `ratio` para o mosaico
(ver §3). Posts do blog continuam sendo os únicos arquivos (MDX).

---

## 8. SEO & Meta

- Cada página com title, description e og:image estático.
- Posts com meta dinâmico do frontmatter.
- Sitemap no build, robots.txt liberando crawlers, URLs canônicas.

---

## 9. Performance Targets

- Páginas estáticas (SSG). Home sem data-fetching no cliente.
- O three.js é o único JS pesado — carregar **só o Saturno como client component**
  (idealmente `dynamic(..., { ssr: false })`) para não pesar o restante.
- Sem layout shift: fontes pré-carregadas, imagens dimensionadas.
- Lighthouse 90+ (o hero 3D custa alguns pontos de TBT; manter geometria leve).

---

## 10. Milestones

### Phase 1 — Redesign shell
- [x] Tema dark-first, tokens, tipografia Geist Sans/Mono
- [x] Sidebar desktop + top bar/menu no mobile
- [x] Hero: texto + foto (P&B) + Saturno 3D
- [x] Responsividade completa (≤900px empilha; ≤520px CTAs full-width)

### Phase 2 — Seções
- [x] Timeline de experiência
- [x] Stack em grid de grupos
- [x] Comunidade como galeria em mosaico (destaque LugoBots)
- [x] Projetos em cards maiores
- [x] Contato + rodapé

### Phase 3 — Blog
- [x] Preview na home, listagem com filtro por tag, leitor de post
- [ ] Pipeline MDX real no Next (highlight, âncoras, TOC)

### Phase 4 — Polish
- [ ] `prefers-reduced-motion` (desativar motion/3D)
- [ ] Fallback do WebGL e lazy-load do Saturno
- [ ] Auditoria Lighthouse final
- [ ] og:image e favicon

### Phase 5 — Cor de marca (v3)
- [x] Sistema de acento azul→verde da Avantsoft (gradiente `135deg`)
- [x] Assinatura de cor: nome do hero, CTA primário, marcadores da timeline,
      badge de destaque, avatar, scrollbar, seleção
- [x] Fotos (hero + comunidade) em cor original, com realce no hover
- [x] Saturno colorido (corpo azul, anéis verdes, luz de contorno verde)

---

## 11. Out of Scope (for now)

- Tema claro / toggle (v2 é dark-first).
- Comentários, newsletter, analytics.
- RSS, i18n (PT/EN), busca no blog, painel admin.
