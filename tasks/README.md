# Tasks

Work breakdown for the portfolio site. Source of truth is [`../specs/specs.md`](../specs/specs.md) — every task cites the spec section it satisfies. Do the phases in order; within a phase, top-to-bottom.

| Phase | File | Goal |
|-------|------|------|
| 0 | [phase-0-scaffold.md](phase-0-scaffold.md) | Project exists, runs, deploys empty |
| 1 | [phase-1-foundation.md](phase-1-foundation.md) | Home page complete with all sections (static) |
| 2 | [phase-2-blog.md](phase-2-blog.md) | MDX blog live, first post published |
| 3 | [phase-3-polish.md](phase-3-polish.md) | SEO, meta, reading time, tag filter, Lighthouse |

## Conventions

- Structured data (experience, projects, stack, community) → `lib/constants.ts`, typed. Never a CMS/JSON/DB. (spec §7)
- Blog content is the only file-based content → MDX in `content/blog/`. (spec §4)
- SSG only. No client-side fetching on home. (spec §9)
- Design constraints are hard rules, not suggestions: content over decoration, no animations/gradients/icon grids, ~65ch measure, photo-first Community. (spec §2)
- Check a box only when the task meets its acceptance criteria. Keep this folder in sync as scope shifts.

## Out of scope (do not build)

Comments, newsletter, analytics, RSS, i18n, blog search, admin panel, CMS, database. (spec §11)
