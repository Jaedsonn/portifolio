# Phase 1 — Foundation

Complete home page with all sections from static data, responsive, deployed. (spec §3, §10 Phase 1)

## Data layer first

- [ ] **`lib/constants.ts`** with typed arrays for all structured content:
  - [ ] `Experience[]` — `{ role, company, period, highlights: string[], stack?: string[] }`. Entries newest-first: Escavador (when applicable), Avantsoft, GRUPRO, LIAO, Tomorrow/IC UFBA, InfoJr (collapsible). (spec §3.2)
  - [ ] `CommunityEntry[]` — `{ title, context, date, image, link?, highlight? }`. LugoBots gets `highlight: true`. (spec §3.4)
  - [ ] Stack data grouped by domain: Backend, Languages, Data, Infra. (spec §3.3)
  - [ ] `Project[]` — Payment Records API, Lapadarie, Problem Solving. `{ name, description, stack: string[], github }`. (spec §3.6)
- [ ] **Curate Community photos.** Pick the best shot per event from `show-cases/`, copy into `public/images/community/` with clean kebab-case names, wire paths into `CommunityEntry.image`.

## Layout & navigation

- [ ] **`components/sidebar.tsx`** — persistent: small name/avatar, section nav links (scroll anchors on home), external links (GitHub, LinkedIn, Email), theme toggle slot. (spec §3.1)
- [ ] **`components/theme-toggle.tsx`** — `next-themes`, system pref + toggle, two states only. (spec §2)
- [ ] **Responsive sidebar** — collapses to top nav / hamburger on mobile. (spec §2, §10)
- [ ] Wire sidebar into `app/layout.tsx`.

## Home sections (`app/page.tsx`, anchored)

- [ ] **Intro** — positioning statement + 2-3 sentences of context. Not a bio. (spec §3.1 / Section 1)
- [ ] **Experience** — vertical timeline, newest first; InfoJr entry collapsed/expandable. Consider `components/experience-timeline.tsx`. (spec §3.2)
- [ ] **Stack** — grouped list/table by domain, one line per group. **No logos, no icon grid.** (spec §3.3)
- [ ] **Community** — responsive card grid (2-3 col desktop, 1 mobile), photo-first. LugoBots visually emphasized (larger card or medal badge). (spec §3.4)
- [ ] **Writing** — placeholder now (real preview lands in Phase 2). (spec §3.5)
- [ ] **Projects** — `components/project-card.tsx`, 2-3 featured with stack tags + GitHub links. (spec §3.6)
- [ ] **Contact** — email, LinkedIn, GitHub. No form. (spec §3.7)

## Acceptance

Home renders every section from `lib/constants.ts`, fully responsive, dark/light works, deployed to Vercel. Design constraints honored (no animations/gradients/icon grids, ~65ch measure).
