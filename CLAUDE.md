# CLAUDE.md

Personal portfolio of Jaedson Barbosa Macedo (backend developer). Code in English, content in pt-BR.

## State (Dec 2026)

Rebuilt from scratch. Home = hero + scroll marquee + project index (cursor preview + sheet) +
Trajetória (timeline of work + teaching, each row showing its photo in a cursor-following
card; then the main stack) + contact, with a magnetic menu drawer. The blog comes back later. The previous v4 site is in git
history; the unfinished v5 attempt is in `git stash` ("v5 prototype (antes do recomeço do zero)").

## Design rules

- Palette: warm off-white `#FAF8F5` / charcoal `#1C1917` (light), warm graphite `#161412` (dark).
  One accent family, pastel orange: `--peach` (fills), `--apricot` (small marks), `--accent-text`
  (only when orange carries text or a focus ring; AA). Tokens on `:root` / `[data-theme="dark"]`
  in `app/globals.css`. Raised surfaces: soft `--shadow`, not hard borders.
- Theme: `data-theme` set before paint by the inline script in `app/layout.tsx`; toggle reveals
  the new theme with a View Transition clip-path circle.
- Type: Inter Tight only. Emphasis = weight contrast (300 vs 500) or the peach marker, no second typeface or italics.
- Motion: `motion/react`. Animate only `transform`/`opacity` (and `clip-path`). Springs for
  cursor/gesture-driven things (`Magnetic`, preview card, sheet), strong ease-out curves
  (`--ease-out`, `--ease-in-out`, `--ease-drawer`) for entrances. Cursor effects only under
  `(hover: hover) and (pointer: fine)`; touch gets tappable cards. Always handle
  `prefers-reduced-motion`.
- Page CSS is plain classes in `@layer components`. Don't name a class after a Tailwind utility
  (`top`, `mask`, `block`, `hidden`...): utilities win.

## Where things live

- `lib/content.ts` — all copy and data (identity, projects, experience, photos). Escavador copy
  stays generic.
- `components/motion/` — `Magnetic` (+ `MagneticLayer`), `ScrollMarquee`.
- `components/project-list.tsx` / `project-sheet.tsx` / `project-poster.tsx` — project index.
- `components/motion/cursor-preview.tsx` — `usePointerFollow` + `CursorPreview`, shared by the
  project index and the timeline (`components/timeline.tsx`, wrapped by `trajectory.tsx`).
- `public/images/career/` — career photos (static imports, so sizes/blur come for free).
- `content/blog/` — MDX post kept for when the blog returns.

## Commands

- `npm run dev` · `npm run build` (must pass type-check) · `npm start` · `npm run lint`
