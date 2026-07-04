# Portfolio Website — Design System

> Referência única de tokens, componentes e comportamentos do portfólio de
> Jaedson Barbosa Macedo. Os valores aqui **refletem o que está implementado**
> em `Portfolio.dc.html` (v3). O site é *inline-styled* — não há folha de estilo
> ou classes utilitárias; este documento é a fonte de verdade que mantém a
> consistência entre as repetições inline.
>
> Convenção: base escura (`#0a0a0a`) + neutros em `#ededed` com opacidades +
> **acento de marca azul→verde da Avantsoft**, usado como assinatura, nunca como
> preenchimento.

---

## 1. Cores

### 1.1 Base (tema escuro, único)

| Token             | Valor       | Uso                                                        |
|-------------------|-------------|------------------------------------------------------------|
| `bg`              | `#0a0a0a`   | Fundo do site, sidebar, overlays de blog/post, code block escuro |
| `surface`         | `#111`      | Fundo de card de foto vazio e de blocos `<pre>`            |
| `text`            | `#ededed`   | Texto primário, títulos, ícones ativos                     |
| `on-accent-dark`  | `#04140d`   | Texto/ícone sobre superfície de acento (verde-quase-preto) |
| `on-accent-alt`   | `#0a0a0a`   | Alternativa de texto sobre acento (legado)                 |

### 1.2 Acento de marca (v3)

Derivado da identidade da Avantsoft — o gradiente da camisa "do something epic".

| Token           | Valor       | Uso                                                          |
|-----------------|-------------|--------------------------------------------------------------|
| `accent-blue`   | `#21A9E1`   | Início do gradiente; ponto frio da assinatura                |
| `accent-green`  | `#35C88A`   | Fim do gradiente; cor de seleção; detalhe "do something epic"|
| `accent-grad`   | `linear-gradient(135deg, #21A9E1, #35C88A)` | Gradiente assinatura padrão  |
| `accent-grad-text` | `linear-gradient(105deg, #21A9E1, #35C88A)` | Variante p/ texto (nome do hero) — ângulo mais raso para acompanhar a linha do texto |

**Regra de uso.** O acento é *pontual*. Aplicado somente em:
marcador do eyebrow · sobrenome do hero (texto em gradiente) · CTA primário ·
marcadores da timeline · badge "★ Destaque" · avatar "JM" · thumb da scrollbar ·
`::selection` · Saturno 3D (ver §7). Rótulos mono, textos de apoio, bordas e
descrições permanecem **neutros** (opacidades de `#ededed`).

### 1.3 Neutros por opacidade (`#ededed` / `rgba(237,237,237,α)`)

Escala usada para hierarquia de texto sem introduzir novas cores.

| α       | Uso típico                                                     |
|---------|----------------------------------------------------------------|
| `1.0`   | Títulos, texto forte, ícones ativos                            |
| `.82`   | Corpo de artigo do post                                        |
| `.72`   | Tagline do hero                                                |
| `.68`   | Bullets de experiência                                         |
| `.66`   | Descrição de projeto                                           |
| `.62`   | Descrições de post / lista                                     |
| `.6`    | Ícones sociais em repouso, chips de stack                      |
| `.55`   | Subtítulo do nome (legado), captions                           |
| `.5`    | Ícones de projeto, botões "voltar"                             |
| `.45`   | Datas mono, textos secundários                                 |
| `.42`   | Rótulos de seção (headers mono)                                |
| `.4`    | Rótulos mono discretos                                         |
| `.34`   | Caption "/ arraste para girar"                                 |
| `.28`   | Localização na sidebar, rodapé                                 |

### 1.4 Bordas e superfícies (`rgba(255,255,255,α)`)

| α       | Uso                                                             |
|---------|----------------------------------------------------------------|
| `.06`   | Fundo de hover sutil (ícones, linhas)                          |
| `.08`   | Bordas divisórias de seção, borda de sidebar, grid da stack   |
| `.1`    | Bordas de card padrão                                          |
| `.12`   | Bordas de chip / timeline / code block                        |
| `.16`   | Borda do CTA de contorno                                       |
| `.24`   | Borda em **hover** de card de projeto e contato               |
| `.015`–`.05` | Fundos de card / hover translúcidos                       |

Superfícies de card: repouso `rgba(255,255,255,.015)`; hover `.045`.

### 1.5 Syntax highlighting (blocos de código no post)

Fundo `#111`, borda `rgba(255,255,255,.12)`, texto `rgba(237,237,237,.85)`.

| Token       | Valor       | Escopo               |
|-------------|-------------|----------------------|
| keyword     | `#7fb4ff`   | `class`, `if`, `return`, `this`, `new` |
| string      | `#9ece6a`   | literais de string   |
| number      | `#ff9e64`   | numéricos / status   |
| identifier  | `#7dcfff`   | nomes de classe/método |

---

## 2. Tipografia

**Famílias** (Google Fonts): `Geist` (300, 400, 500, 600, 700) para texto;
`Geist Mono` (400, 500) para rótulos, datas, código e captions.

`body { font-family: "Geist", system-ui, sans-serif; -webkit-font-smoothing: antialiased }`

### 2.1 Escala (valores reais)

| Elemento                     | Tamanho                     | Peso | Tracking   | Line-height |
|------------------------------|-----------------------------|------|------------|-------------|
| Nome do hero (`h1`)          | `clamp(40px, 6.4vw, 74px)`  | 600  | `-.03em`   | `.98`       |
| Título de post (`h1`)        | `clamp(30px, 4vw, 42px)`    | 600  | `-.02em`   | `1.08`      |
| Título do blog (`h1`)        | `42px`                      | 600  | `-.02em`   | —           |
| H2 de artigo                 | `22px`                      | 600  | `-.01em`   | —           |
| Título de projeto (`h3`)     | `19px`                      | 600  | `-.01em`   | —           |
| Título de post na lista      | `19px` / `17px` (preview)   | 600  | —          | —           |
| Tagline do hero              | `17px`                      | 400  | —          | `1.55`      |
| Intro de post (lead)         | `17px`                      | 400  | —          | `1.6`       |
| Corpo de artigo              | `15.5px`                    | 400  | —          | `1.72`      |
| Descrições (projeto/post)    | `13.5px`–`14px`             | 400  | —          | `1.55`      |
| Título de experiência (`h3`) | `16px`                      | 600  | —          | —           |
| Título de card comunidade    | `14.5px`                    | 600  | —          | `1.25`      |
| Nav (desktop)                | `13.5px`                    | 400  | —          | —           |
| Nav (mobile)                 | `15px`                      | 400  | —          | —           |
| Chip de stack                | `12.5px`                    | 400  | —          | —           |

### 2.2 Mono (`Geist Mono`)

| Elemento                        | Tamanho  | Tracking  | Transform   |
|---------------------------------|----------|-----------|-------------|
| Rótulo de seção (header)        | `12px`   | `.2em`    | uppercase   |
| Eyebrow do hero                 | `11px`   | `.2em`    | uppercase   |
| Localização / rodapé            | `10.5px`–`11px` | `.06em`–`.12em` | uppercase |
| Datas / períodos                | `11px`–`12px` | —    | —           |
| Tags de projeto (mono)          | `11.5px` | —         | —           |
| Caption 3D "/ arraste para girar" | `10.5px` | `.12em` | uppercase   |
| Código inline / `<pre>`         | `13px`–`.86em` | —   | —           |

---

## 3. Espaçamento & Layout

- **Largura de conteúdo:** `max-width: 1040px`, centralizado. Overlays de blog
  `800px`, de post `720px`.
- **Sidebar:** `264px` de largura fixa; overlays de blog/post começam em
  `left: 264px` (colam à direita da sidebar).
- **Padding de seção:** `52px 48px` padrão; hero `64px 48px 40px`; contato
  `52px 48px 40px`. Divisórias entre seções: `border-top: 1px solid rgba(255,255,255,.08)`.
- **`scroll-margin-top: 24px`** em cada seção ancorada (compensa o scroll suave).
- **Gaps comuns:** grid da stack `1px` (linhas hairline), galeria `14px`,
  projetos `16px`, contato `14px`, CTAs `12px`.
- **Sidebar interna:** padding `34px 26px`; nav com `margin-top: 38px`.

### 3.1 Raios (border-radius)

| Valor    | Uso                                                        |
|----------|------------------------------------------------------------|
| `999px`  | Pills: CTAs, badges, avatar, marcadores, chips de eyebrow  |
| `16px`   | Cards grandes: foto/planeta do hero, cards de projeto      |
| `14px`   | Grid da stack, cards da galeria                            |
| `12px`   | Cards de contato                                           |
| `10px`   | Blocos `<pre>`, tabela de artigo                           |
| `8px`    | Item de nav, thumb da scrollbar, chips de tag do blog      |
| `7px`    | Chips de stack, item de nav (desktop)                      |
| `5px`–`6px` | Código inline, tags mono pequenas                       |

---

## 4. Elevação & Sombras

Uso mínimo — a profundidade vem de bordas e da base escura, não de sombras
difusas. Exceções (todas ligadas ao acento):

- **CTA primário:** `box-shadow: 0 6px 20px -8px rgba(53,200,138,.55)`;
  hover `0 10px 26px -8px rgba(53,200,138,.7)`.
- **Marcador do eyebrow:** `box-shadow: 0 0 8px rgba(53,200,138,.6)` (glow).
- **Marcador da timeline:** `0 0 0 4px #0a0a0a, 0 0 10px rgba(53,200,138,.5)`
  (anel que "corta" a linha + glow).

---

## 5. Motion & Transições

Princípio: **sutil e curta**. Durações de interação em `.18s`–`.22s`; a revelação
de entrada é mais longa (`.7s`) com easing expressivo. Respeitar
`prefers-reduced-motion` está pendente (ver specs §Phase 4).

### 5.1 Scroll reveal (`[data-reveal]`)

- Estado inicial: `opacity: 0; transform: translateY(20px)`.
- Transição: `opacity .7s cubic-bezier(.22,1,.36,1), transform .7s cubic-bezier(.22,1,.36,1)`.
- **Stagger:** `transition-delay = min(index, 6) * 55ms` (limita o atraso após o 6º).
- Disparo: `IntersectionObserver`, `threshold: 0.12`, `rootMargin: "0px 0px -8% 0px"`;
  cada elemento revela uma vez (`unobserve` no gatilho).
- Reaplicado ao voltar do blog/post para a home.

### 5.2 Transições por componente

| Componente             | Propriedades / Duração                           | Hover / estado                                  |
|------------------------|--------------------------------------------------|-------------------------------------------------|
| Link de nav            | `background .18s, color .18s`                    | fundo `rgba(255,255,255,.05)`, texto `#ededed`  |
| Ícone social           | `background .18s, color .18s`                    | fundo `rgba(255,255,255,.06)`, texto `#ededed`  |
| CTA primário           | `transform .18s, box-shadow .18s`                | `translateY(-1px)` + sombra verde mais forte    |
| CTA de contorno        | `background .18s, border-color .18s`             | fundo `.05`, borda `.3`                          |
| Card de projeto        | `background .22s, border-color .22s, transform .22s` | `translateY(-2px)`, borda `.24`, fundo `.045` |
| Card de contato        | `background .18s, border-color .18s`             | fundo `.04`, borda `.24`                         |
| Imagem (`.gimg`)       | `filter .5s, transform .6s`                      | `scale(1.04)` + realce de contraste/saturação   |
| Linha de post / botão  | `color .18s`                                     | texto `#ededed`                                 |
| Chips de tag (blog)    | `border-color .18s, color .18s`                  | estado ativo destaca borda/fundo/cor            |

### 5.3 Filtros de imagem (v3 — cor original)

- **Repouso — hero:** `contrast(1.04) brightness(.98) saturate(1.02)`.
- **Repouso — galeria:** `contrast(1.02) brightness(.9) saturate(1.02)`.
- **Hover (`.gcard:hover .gimg`):** `contrast(1.02) brightness(1) saturate(1.05)`
  + `scale(1.04)`. (Antes da v3 as imagens eram `grayscale(1)`.)

### 5.4 Keyframes globais

`floaty` (translateY ±10px, 6s ease-in-out infinito) e `spin` (360°) estão
declarados para uso pontual. Scrollbar: track transparente, thumb em
`linear-gradient(#21A9E1,#35C88A)`, `10px` de largura.

---

## 6. Componentes & Comportamentos

### 6.1 Sidebar (desktop, `≥901px`)
- `position: sticky; top: 0; height: 100vh`, `264px`, borda direita `.08`.
- Topo: avatar "JM" (círculo, **gradiente de acento**) + nome em duas linhas;
  clique volta ao topo. Nav vertical (7 itens). Base: ícones sociais + localização.
- Oculta em `≤900px` (`display: none`).

### 6.2 Top bar mobile (`≤900px`)
- `position: sticky; top: 0`, `backdrop-filter: blur(10px)`, fundo `rgba(10,10,10,.9)`.
- Avatar + nome à esquerda; botão hambúrguer à direita.
- **Menu:** `toggleMenu()` abre painel fixo (`top: 59px`) com nav + sociais;
  qualquer navegação fecha o menu (`_closeMenu`).

### 6.3 Navegação
- Links de nav chamam `navTo(id)`: se não estiver na home, troca para home e só
  então faz `scrollTo` (após dois `requestAnimationFrame`); scroll suave com
  offset de `-12px`. `goTop()` volta ao topo.

### 6.4 Hero
- Duas colunas de conteúdo: texto (eyebrow, nome, tagline, CTAs) e banda
  foto+planeta (`grid-template-columns: minmax(0,.95fr) minmax(0,1.05fr)`,
  `min-height: 440px`). Empilha em `≤900px`; CTAs viram largura total em `≤520px`.
- Overlay da foto: `linear-gradient(to top, rgba(10,10,10,.78), transparent 46%)`.

### 6.5 Experience (timeline)
- `<ol>` sem marcador; cada item com `border-left: 1px solid rgba(255,255,255,.12)`
  e **marcador em gradiente** (`10px`, `left:-5px`) com anel/glow (§4).

### 6.6 Stack
- Grid `2×N` com gap `1px` sobre fundo `.08` → efeito de linhas hairline; cada
  célula fundo `#0a0a0a`. Chips de contorno `.12`, texto `.8`.

### 6.7 Community (galeria mosaico)
- Grid de 6 colunas; card de destaque `grid-column: span 6` (16/9) com badge
  **★ Destaque** em gradiente e contexto visível; demais `span 3` (4/3).
- Imagens em cor (§5.3); `.gcard:hover` faz zoom + realce. 1 coluna em `≤900px`.

### 6.8 Projects
- Grid 2 colunas; card principal `span 2`. Hover eleva `-2px`, clareia fundo e
  borda. Abre o repositório em nova aba.

### 6.9 Contact
- Grid 2×N de cards; ícone + label à esquerda, handle mono à direita. Hover
  clareia fundo/borda. Rodapé com © e assinatura. 1 coluna em `≤900px`.

### 6.10 Overlays de Blog / Post
- `position: fixed; top:0; left:264px; right:0; bottom:0`, fundo `#0a0a0a`,
  `z-index: 40`, scroll próprio. Em `≤900px`, `left: 0`.
- **Blog:** título, intro, filtro de tags client-side (`setFilter`), lista de
  posts clicáveis. Chips de tag ativos mudam borda/fundo/cor.
- **Post:** botão "← Todos os posts", metadados (data · leitura), artigo MDX-like
  (h2 com âncora visual, `<pre>` com highlight, blockquote, tabela).
- Navegação de estado via `state.view` = `home | blog | post`; `scrollTo(0,0)`
  ao entrar; volta reaplica reveals.

---

## 7. Elemento 3D — Saturno (v3, colorido)

- **Engine:** three.js, `WebGLRenderer({ alpha: true, antialias: true })`,
  `pixelRatio` ≤ 2, câmera `PerspectiveCamera(34)` em `z = 5.4`.
- **Corpo:** `SphereGeometry(0.92·scale, 96, 96)`, textura procedural em `<canvas>`
  (bandas latitudinais em cinza + turbulência + tempestade oval), usada como
  `map` e `bumpMap` (`bumpScale .012`). **Tingido em azul:** material
  `color 0x2f8fd0` (`roughness 1, metalness 0`).
- **Anéis:** `RingGeometry` com UV remapeado ao raio; textura procedural com
  bandas e divisão de Cassini; `MeshBasicMaterial` transparente `DoubleSide`,
  **tingido em verde `0x3ecf92`**, `opacity .95`.
- **Grupo:** planeta+anéis com `rotation.z .22` (tilt) e `rotation.x -.52`
  (abre os anéis).
- **Luzes:** key `DirectionalLight(0xffffff, 2.9)`; ambiente `0.17`; **rim verde**
  `DirectionalLight(0x35c88a, 0.4)`.
- **Interação:** auto-rotação `~.0016 rad/frame`; arrastar (mouse/touch) gira o
  corpo e ajusta a abertura dos anéis (clamp `-1.35..-0.02`); cursor `grab`/`grabbing`.
- **Ciclo de vida:** retenta init até o container ter tamanho; `resize` refaz
  `setSize`/`aspect`; `raf`, observers e renderer liberados no unmount.
- **Props (tweaks):** `showMoon` (boolean, default `true`) e `moonScale`
  (range `0.7–1.25`, step `0.05`, default `1`).

---

## 8. Breakpoints

| Largura      | Mudanças principais                                                     |
|--------------|------------------------------------------------------------------------|
| `≤ 900px`    | Sidebar oculta → top bar mobile; hero, stack, galeria, projetos e contato viram 1 coluna; overlays `left: 0`; padding lateral `22px`; nome do hero `clamp(34px,10vw,58px)` |
| `≤ 520px`    | Padding vertical de seção `38px`; CTAs do hero em coluna, largura total  |

---

## 9. Princípios de aplicação (resumo)

1. **Base escura, acento pontual.** Nunca preencher grandes áreas com o
   gradiente — ele é assinatura.
2. **Hierarquia por opacidade, não por cor nova.** Use a escala de `#ededed`.
3. **Mono = metadado.** Rótulos, datas, código e captions sempre em Geist Mono
   com tracking largo e/ou uppercase.
4. **Movimento curto na interação, generoso na entrada.** `.18–.22s` para
   hovers; `.7s` para reveals.
5. **Fotos em cor, com contenção.** Overlay escuro + leve dessaturação em
   repouso; realce apenas no hover.
6. **Inline-styled.** Ao repetir um padrão, copie os valores desta referência —
   não há classes compartilhadas.
