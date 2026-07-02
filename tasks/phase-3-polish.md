# Phase 3 — Polish

SEO, meta, and final quality pass. (spec §8, §9, §10 Phase 3)

## SEO & meta

- [ ] **Per-page metadata** — title, description, static default og:image via Next `metadata` API. (spec §8)
- [ ] **Dynamic blog meta** — derive title/description/og from post frontmatter. (spec §8)
- [ ] **Sitemap** at build time (`next-sitemap` or App Router `sitemap.ts`). (spec §8)
- [ ] **`robots.txt`** allowing all crawlers. (spec §8)
- [ ] **Canonical URLs.** (spec §8)
- [ ] **Favicon + og:image** assets. (spec §10 Phase 3)

## Blog polish

- [ ] **Reading time** on post + list. (spec §4, §10)
- [ ] **Tag filtering** on `/blog` — client-side, no routing. (spec §4, §10)

## Final audit

- [ ] **Lighthouse 95+** on all metrics; home JS bundle under 100KB; no layout shift (fonts preloaded, images sized). (spec §9)

## Acceptance

All pages have correct meta, sitemap + robots present, reading time and tag filter work, Lighthouse targets met.
