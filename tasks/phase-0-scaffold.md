# Phase 0 — Scaffold

Get a running, deployable Next.js project in place before any feature work. (spec §5, §6)

## Tasks

- [ ] **Init git repo.** `git init`, add a Node/Next `.gitignore` (node_modules, `.next`, `.env*`, `.vercel`).
- [ ] **Create Next.js app (App Router, TypeScript).** Target Next.js 14+. Keep it at repo root — the existing `specs/`, `show-cases/`, `tasks/` folders stay.
- [ ] **Add Tailwind CSS.** Configure `tailwind.config.ts` + `app/globals.css` (Tailwind base + custom CSS vars for theme colors).
- [ ] **Add core dependencies:** `next-themes`, `lucide-react`. Set up the variable font (Inter or Geist) via `next/font`.
- [ ] **Root layout shell.** `app/layout.tsx` renders `<html>` with theme provider + font. No sidebar content yet — just the frame.
- [ ] **Placeholder home page.** `app/page.tsx` renders a heading so the build is non-empty.
- [ ] **Verify locally.** `next dev` runs clean, `next build` succeeds with zero type errors.
- [ ] **Deploy to Vercel.** Connect repo, confirm the empty site is live. (spec §10 Phase 1)
- [ ] **Update `CLAUDE.md` Commands section** with the real `dev`/`build`/`lint` scripts once `package.json` exists.

## Acceptance

`next build` passes, the site deploys to Vercel, dark/light theme provider is wired (even if unused). No feature content required.
