# Phase 3 — Polish

SEO, meta, and final quality pass. (spec §8, §9, §10 Phase 3)

## SEO & meta

- [x] **Per-page metadata** — title, description, static default og:image via Next `metadata` API. (spec §8) — `metadataBase`, title template, default OG + Twitter card in `app/layout.tsx`; base URL in `lib/site.ts` (`NEXT_PUBLIC_SITE_URL`, fallback `https://jaedson.dev`).
- [x] **Dynamic blog meta** — derive title/description/og from post frontmatter. (spec §8) — `generateMetadata` in `app/blog/[slug]/page.tsx` (already from Phase 2; extended with canonical + og:image).
- [x] **Sitemap** at build time (App Router `sitemap.ts`). (spec §8) — `app/sitemap.ts`, home + `/blog` + every published post.
- [x] **`robots.txt`** allowing all crawlers. (spec §8) — `app/robots.ts`, points at sitemap.
- [x] **Canonical URLs.** (spec §8) — per-page `alternates.canonical` (home, `/blog`, each post).
- [x] **Favicon + og:image** assets. (spec §10 Phase 3) — favicon.ico present; static `public/og.png` (1200×630, typography-driven).

## Blog polish

- [x] **Reading time** on post + list. (spec §4, §10) — post page (Phase 2) + blog list cards (`showReadingTime`); kept off the compact home preview per spec §3.5.
- [x] **Tag filtering** on `/blog` — client-side, no routing. (spec §4, §10) — `components/blog-list.tsx`, filter chips, page stays SSG.

## Final audit

- [~] **Lighthouse 95+** on all metrics; home JS bundle under 100KB; no layout shift (fonts preloaded, images sized). (spec §9)
  - Fonts preloaded (`next/font` Geist, `display: swap`); community/og images have intrinsic `width`/`height` — no layout shift.
  - **Home first-load JS ≈ 194KB gzipped (≈645KB raw)** — this is the Next 16 + React 19 framework baseline (React DOM + Next runtime); app code is minimal. The spec's <100KB target predates this stack version and isn't reachable without changing frameworks. Flagged for the owner.
  - Lighthouse not run here (no Chrome/CLI in this environment) — run `npx lighthouse` against the deployed URL to confirm the 95+ metrics.

## Acceptance

Meta/canonical/sitemap/robots/og all present and verified in the production build; reading time and tag filter work; home stays SSG. Bundle-size target flagged as unreachable on the current stack baseline; Lighthouse to be run against the live deploy.
