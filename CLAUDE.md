# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Current State

**v4 minimalist rebrand (Nov 2026).** Supersedes the visual sections of `specs/specs.md`
(v3 dark-first + Avantsoft gradient + Saturn are gone). The reference design is the
"Jaedson Macedo, portfólio" artifact; the build ports it 1:1.

- **Look:** light/dark with a toggle (system by default, choice saved in `localStorage` and
  applied before paint by an inline script in `app/layout.tsx`). One typeface, Schibsted
  Grotesk (`next/font`, `--font-schibsted`). One accent, cobalt (`--accent`), used only for
  the availability dot, the LugoBots "2º", active stack-map wires, hovers and focus rings.
  Tokens (`--bg`, `--ink`, `--muted`, `--faint`, `--rule`, `--accent`, `--wire`, `--code`)
  live on `:root` in `app/globals.css` and are mapped into Tailwind via `@theme inline`.
- **Layout:** sticky translucent top nav (`components/site-header.tsx`), giant-name hero, then
  `section.sect` blocks: a narrow sticky label column (3fr) and content (9fr). Page CSS lives
  in `@layer components` in `globals.css` as plain classes. **Don't name a class after a
  Tailwind utility** (e.g. `block`, `hidden`, `flex`): utilities win over components.
- **Motion:** only the hero name rise on load and the pulsing dot. No scroll reveals.
- **The one bold element:** `components/stack-map.tsx`, an interactive graph wiring each tech
  to where it was used (data in `STACK_TECHS` / `STACK_WORKS`).
- **Content:** all copy and data in `lib/constants.ts`. Escavador copy must stay generic.
- Community photos in `public/images/community/` and `show-cases/` are currently unused.

## What This Is

A personal portfolio + technical blog for Jaedson Barbosa Macedo (backend developer). Two jobs: a positioning statement for recruiters/peers, and an MDX-based blog. Static-first Next.js (App Router), deployed to Vercel.

## Intended Architecture (per spec)

- **Next.js 14+ App Router, SSG-only.** No client-side data fetching on the home page. Everything statically generated at build time.
- **Content vs. data split:**
  - Structured data (experience, projects, stack, community entries) lives in `lib/constants.ts` as typed arrays — changes rarely, benefits from type safety. Not in a CMS, not in JSON.
  - Blog posts are the *only* file-based content: MDX in `content/blog/`, with frontmatter (`title`, `date`, `description`, `tags`, `published`). `lib/blog.ts` handles parsing/sorting/frontmatter.
- **Layout:** one root layout with a sticky top nav; home is a single scrollable page of anchored sections; blog is `/blog` (list) and `/blog/[slug]` (post).
- **Styling:** Tailwind CSS v4 + plain component classes in `globals.css`, light/dark with toggle, Schibsted Grotesk.
- **Blog rendering:** MDX (next-mdx-remote or similar) + `rehype-pretty-code` for syntax highlighting; auto TOC and reading time.

## Non-negotiable Design Constraints

- Minimalism: every element earns its place; whitespace does the work; one accent color, used sparingly.
- The Stack section is the interactive map, **not** a logo grid or chip list.
- LugoBots (2nd place, national championship) is the Community highlight.
- Respect `prefers-reduced-motion`; keep keyboard focus visible.
- **Out of scope:** comments, newsletter, analytics, RSS, i18n, blog search, admin panel, any CMS or database.

## Performance Targets (spec §9)

Lighthouse 95+ all metrics; home-page JS bundle under 100KB; no layout shift (preload fonts, size images).

## Notes

All the project is in english, but the content is in portuguese. The site if, for now, Pt-br

## Commands

- `npm run dev` — start the dev server (Turbopack) at http://localhost:3000
- `npm run build` — production build (SSG); must pass with zero type errors
- `npm start` — serve the production build
- `npm run lint` — ESLint (`eslint-config-next`)
