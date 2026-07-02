# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Current State

**Phase 0 (scaffold) complete.** The Next.js app is bootstrapped and builds/deploys as an empty shell; feature work (Phase 1+) has not started. Key files:

- `specs/specs.md` — the full, authoritative spec for the site. **Read it before writing any code.** It defines the design principles, information architecture, tech stack, project structure, data shapes, and phased milestones.
- `tasks/` — phased work breakdown (`phase-0`…`phase-3`), each task citing the spec section it satisfies. Do phases in order.
- `show-cases/` — source photos for the home page's Community section, one folder per event/activity (`lugobots`, `hackathon-tj`, `semcomp`, `BAIA`, `infojr`, `avantsoftware`, `instrutor-tomorrow`, `LIAO`). Filenames are descriptive (in Portuguese). These are raw assets to be curated into `public/images/community/` when that section is built.

Stack as scaffolded: **Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS v4, TypeScript.** `next-themes` + `lucide-react` installed. Dark mode is class-based (`components/theme-provider.tsx`, wired in `app/layout.tsx`). Tailwind v4 is configured CSS-first in `app/globals.css` (`@theme` + `@custom-variant dark`) — there is **no `tailwind.config.ts`**.

When building features, follow the structure and choices in `specs/specs.md` rather than inventing your own.

## What This Is

A personal portfolio + technical blog for Jaedson Barbosa Macedo (backend developer). Two jobs: a positioning statement for recruiters/peers, and an MDX-based blog. Static-first Next.js (App Router), deployed to Vercel.

## Intended Architecture (per spec)

- **Next.js 14+ App Router, SSG-only.** No client-side data fetching on the home page. Everything statically generated at build time.
- **Content vs. data split:**
  - Structured data (experience, projects, stack, community entries) lives in `lib/constants.ts` as typed arrays — changes rarely, benefits from type safety. Not in a CMS, not in JSON.
  - Blog posts are the *only* file-based content: MDX in `content/blog/`, with frontmatter (`title`, `date`, `description`, `tags`, `published`). `lib/blog.ts` handles parsing/sorting/frontmatter.
- **Layout:** one root layout with a persistent sidebar (nav + external links + theme toggle); home is a single scrollable page of anchored sections; blog is `/blog` (list) and `/blog/[slug]` (post).
- **Styling:** Tailwind CSS, `next-themes` for dark/light (system pref + toggle, no third option), Inter/Geist variable font, `lucide-react` icons.
- **Blog rendering:** MDX (next-mdx-remote or similar) + `rehype-pretty-code` for syntax highlighting; auto TOC and reading time.

## Non-negotiable Design Constraints

These come from the spec and should shape every UI decision:

- **Content over decoration** — no animations, gradients, particle backgrounds, or icon grids. Typography-driven, ~65ch measure.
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
