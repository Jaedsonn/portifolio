# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Current State

**v3 brand-color layer implemented on top of v2 (spec §10 Phases 1–3, 5).** Dark-first
portfolio: hero with full-color portrait + draggable 3D Saturn (`components/saturn.tsx`,
three.js), scroll reveals (`components/reveal.tsx`), photo-first community mosaic, larger
project cards, and the MDX blog. v3 keeps the v2 layout untouched and adds the **Avantsoft
blue→green accent** (spec §2): a single `135deg` gradient used as a signature on the hero
surname, primary CTA, eyebrow marker, timeline dots, highlight badge, avatar, scrollbar,
and selection; photos are now in **original color** (grayscale removed) and Saturn is tinted
(blue body `0x2f8fd0`, green rings `0x3ecf92`, green rim light). Key files:

- `specs/specs.md` — the full, authoritative spec (v3). **Read it before writing any code.**
- `specs/Portfolio-novo-2.dc.html` — the reference design bundle the build was ported from
  (a self-contained `x-dc` page; the markup lives in the top HTML and the data + Saturn
  three.js live in the `<script type="text/x-dc">` `Component` class at the bottom). The
  `#21A9E1`/`#35C88A`/`#04140d` hexes and Saturn tint colors come straight from here.
- `tasks/` — original phased work breakdown; historical.
- `show-cases/` — raw source photos for the Community section, curated into
  `public/images/community/`. The hero portrait lives in `public/images/hero/`.

Stack: **Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS v4, TypeScript,
three.js.** `lucide-react` for icons. **Dark-first, no theme toggle** — the dark palette
and brand tokens (`--brand-from`/`--brand-to`/`--brand-ink`, `--brand-gradient`, the
`.brand-gradient-bg`/`.brand-gradient-text` helpers) live on `:root` in `app/globals.css`
(`@theme` CSS-first; there is **no `tailwind.config.ts`** and **no `next-themes`**). A custom
`--breakpoint-nav` (900px) collapses the sidebar to a mobile top bar; `--breakpoint-cta`
(520px) makes the hero CTAs full-width.

When building features, follow the structure and choices in `specs/specs.md` rather than inventing your own.

## What This Is

A personal portfolio + technical blog for Jaedson Barbosa Macedo (backend developer). Two jobs: a positioning statement for recruiters/peers, and an MDX-based blog. Static-first Next.js (App Router), deployed to Vercel.

## Intended Architecture (per spec)

- **Next.js 14+ App Router, SSG-only.** No client-side data fetching on the home page. Everything statically generated at build time.
- **Content vs. data split:**
  - Structured data (experience, projects, stack, community entries) lives in `lib/constants.ts` as typed arrays — changes rarely, benefits from type safety. Not in a CMS, not in JSON.
  - Blog posts are the *only* file-based content: MDX in `content/blog/`, with frontmatter (`title`, `date`, `description`, `tags`, `published`). `lib/blog.ts` handles parsing/sorting/frontmatter.
- **Layout:** one root layout with a persistent sidebar (nav + external links + location); home is a single scrollable page of anchored sections; blog is `/blog` (list) and `/blog/[slug]` (post).
- **Styling:** Tailwind CSS v4, **dark-first (no theme toggle)**, Geist Sans/Mono variable fonts, `lucide-react` icons + inline brand SVGs.
- **Blog rendering:** MDX (next-mdx-remote or similar) + `rehype-pretty-code` for syntax highlighting; auto TOC and reading time.

## Non-negotiable Design Constraints

These come from the spec and should shape every UI decision:

- **Content over decoration, with intentional motion and a brand accent (v2/v3).** Base is dark, typography-driven and neutral; the Avantsoft blue→green gradient is the *only* color, applied **with parsimony** as a signature (see the signature list in the Current State section) — never as fill or invented per-element. Labels, body text and borders stay neutral. Motion is *subtle and purposeful* only: scroll-reveal (fade + translate), short hovers, and the single 3D Saturn island — no particle backgrounds, flashy gradients, aggressive parallax, or icon grids. Respect `prefers-reduced-motion`.
- The Stack section is a grouped list/table by domain, **not** a logo grid.
- The Community section is **photo-first** (the photos are the point; text is secondary). The LugoBots entry (2nd place national championship) is the highlight card and gets visual emphasis.
- **Explicitly out of scope for now:** comments, newsletter, analytics, RSS, i18n, blog search, admin panel, any CMS or database.

## Performance Targets (spec §9)

Lighthouse 95+ all metrics; home-page JS bundle under 100KB; no layout shift (preload fonts, size images).

## Notes

All the project is in english, but the content is in portuguese. The site if, for now, Pt-br

## Commands

- `npm run dev` — start the dev server (Turbopack) at http://localhost:3000
- `npm run build` — production build (SSG); must pass with zero type errors
- `npm start` — serve the production build
- `npm run lint` — ESLint (`eslint-config-next`)
