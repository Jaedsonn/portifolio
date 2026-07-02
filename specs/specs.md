# Portfolio Website — Spec Document

## 1. Overview

Personal portfolio website for Jaedson Barbosa Macedo, backend developer.
The site serves two purposes: present professional identity to recruiters/peers,
and host a blog for technical writing.

Built with Next.js (App Router). Static-first, minimal dependencies, fast.

---

## 2. Design Principles

- **Content over decoration**: text-driven layout. The writing is the product.
  No particle backgrounds, no animated blobs. Color is used with intention,
  not as filler.
- **One-column main content with persistent sidebar**: sidebar handles navigation,
  main area holds everything else. Mobile: sidebar collapses into top nav or hamburger.
- **Dark/light mode**: respects system preference, toggleable. No third option.
- **Typography-first**: Inter (matching LIAO/BaIA identity). Proper line-height,
  readable measure (~65ch). No walls of text, no icon grids.

### Color System

The site palette is neutral by default. Organizational colors appear only as
accent details (card borders, badges, dots, hover states) tied to their
respective entries. This keeps the site cohesive while honoring each identity.

```
Base (neutral):
  --bg:              #0a0a0a (dark) / #fafafa (light)
  --text:            #e5e5e5 (dark) / #171717 (light)
  --text-muted:      #a3a3a3 (dark) / #737373 (light)
  --border:          #262626 (dark) / #e5e5e5 (light)
  --surface:         #141414 (dark) / #ffffff (light)

Organizational accents (used ONLY on associated cards/badges):
  --accent-infojr:   #22c55e    (green — InfoJr brand)
  --accent-semcomp:  #8b5cf6    (purple — SEMCOMP brand)
  --accent-liao:     gradient   (rainbow — LIAO lion logo)
                     linear-gradient(135deg, #22c55e, #eab308, #f97316, #ef4444, #ec4899, #8b5cf6, #3b82f6)
  --accent-default:  #3b82f6    (blue — fallback for entries without org color)

Usage rules:
  - Card left-border (3px) or top-border in the org's accent color
  - Badge/tag background at 10% opacity of the accent color
  - Hover state: border brightens slightly
  - LIAO cards get the gradient as border (via border-image or pseudo-element)
  - Never use accent colors for body text, backgrounds, or large surfaces
```

---

## 3. Information Architecture

### Sidebar (persistent, all pages)
- Name/avatar (small)
- Nav links to each section (scroll-based on home, direct links on other pages)
- External links: GitHub, LinkedIn, Email
- Theme toggle (dark/light)

### Home Page (single scrollable page, anchored sections)

#### Section 1: Intro
- One-liner identity: "Backend developer focused on domain modeling,
  authorization, and data performance."
- 2-3 sentences of context: polyglot experience, current work, what I'm
  interested in (IR/search).
- Not a biography. Not a summary paragraph. A positioning statement.

#### Section 2: Experience
- Timeline layout (vertical), most recent first.
- Each entry: role title, company/org, date range, 2-3 bullet highlights (not full CV).
- Visual treatment per entry:
  - Left accent border (3px) in the org's color (see Color System)
  - Default state: background at 3-5% opacity of the accent color (subtle tint)
  - Hover state: background rises to 8-10% opacity, border brightens slightly
  - Transition: ~200ms ease for smooth feel
  - LIAO entries: gradient tint via the rainbow at very low opacity
  - This creates a "glow" effect tied to each org without overwhelming the text
- Entries:
  - Escavador — Search team (--accent-default blue) (when applicable)
  - Avantsoft — Full Stack Intern (--accent-default blue)
  - GRUPRO — Algorithm Instructor (--accent-default blue)
  - LIAO — Founding Member | Data Science Coordinator (--accent-liao gradient border)
  - Tomorrow/IC UFBA — Backend Developer & Instructor (--accent-default blue)
  - InfoJr — Trainee → Project Manager (--accent-infojr green, collapsed, expandable)

#### Section 3: Stack
- NOT an icon grid. A short table or grouped list organized by domain:
  - Backend: Rails, NestJS, Express, Node.js, Sidekiq, Redis
  - Languages: TypeScript, Ruby, Python, C++, SQL
  - Data: PostgreSQL, scikit-learn, pandas
  - Infra: Docker, AWS, GCP, GitHub Actions
- Each group is one line. No logos. Clean.

#### Section 4: Community
- **Layout: horizontal carousel** (CSS scroll-snap, no JS library needed).
- Full-width section that breaks out of the main content column.
- Implementation:
  - `overflow-x: auto` with `scroll-snap-type: x mandatory`
  - Each card: `scroll-snap-align: start`, fixed width (~320px desktop, ~280px mobile)
  - No auto-play. User scrolls/swipes manually.
  - Dot indicators below showing current position
  - On desktop: left/right arrow buttons on hover (subtle, at card edges)
  - On mobile: native swipe, no buttons needed
  - Hide scrollbar (`scrollbar-width: none`)
- Each card has:
  - Photo (fills top 60% of card, object-fit: cover, rounded top corners)
  - Overlay gradient at bottom of photo for text readability
  - Event/activity name (bold, over gradient or below photo)
  - One line of context
  - Date (muted)
  - Org accent color as bottom border (3px)
  - Highlight cards (LugoBots): subtle trophy icon or "🏆 2nd Place" badge
- Entries:
  - **LugoBots — 2nd Place, National Championship** (--accent-infojr green, highlight badge)
  - **Hackathon+ TJBA — Tribunal de Justiça da Bahia** (--accent-default blue)
  - **SEMCOMP** (--accent-semcomp purple)
  - **BaIA** (--accent-liao gradient)
  - **GRUPRO — Teaching** (--accent-default blue)
  - Future events added as new cards

```typescript
type CommunityEntry = {
  title: string;
  context: string;
  date: string;
  image: string;          // path to /public/images/community/
  link?: string;
  accentColor?: string;
  isGradient?: boolean;
  badge?: string;         // e.g. "🏆 2nd Place" for LugoBots
};
```

#### Section 5: Writing (blog preview)
- Latest 3 blog posts, title + date + one-line description.
- "See all posts →" link to /blog.

#### Section 6: Projects
- 2-3 featured projects with: name, one-line description, stack tags, GitHub link.
- Payment Records API
- Lapadarie
- Problem Solving (competitive programming)

#### Section 7: Contact
- Simple: email, LinkedIn, GitHub. No contact form (nobody uses them).

---

## 4. Blog

### Route structure
- `/blog` — list of all posts, sorted by date (newest first)
- `/blog/[slug]` — individual post

### Content management
- MDX files stored in `/content/blog/` directory in the repo.
- No CMS, no database. Posts are committed to the repo.
- Each MDX file has frontmatter:

```yaml
---
title: "Post Title"
date: "2026-07-15"
description: "One-line summary for the list page and SEO."
tags: ["algorithms", "ruby", "backend"]
published: true
---
```

### Blog list page (`/blog`)
- Title, date, description, tags for each post.
- Optional: filter by tag (client-side, no routing needed).
- No pagination initially (add when >20 posts).

### Blog post page (`/blog/[slug]`)
- Rendered MDX with:
  - Code blocks with syntax highlighting (rehype-pretty-code or similar)
  - Headings with anchor links
  - Inline code, bold, italic, links, images, blockquotes
  - Table of contents (auto-generated from headings, optional sidebar or top)
- Post metadata: title, date, tags, estimated reading time.
- "← Back to all posts" link.
- No comments system (use LinkedIn/Twitter for discussion).

---

## 5. Tech Stack

| Layer          | Choice                        | Rationale                                    |
|----------------|-------------------------------|----------------------------------------------|
| Framework      | Next.js 14+ (App Router)      | SSG for performance, familiar ecosystem      |
| Styling        | Tailwind CSS                  | Already in your stack, utility-first          |
| Content        | MDX (next-mdx-remote or similar) | Markdown + components, no DB needed       |
| Syntax highlight | rehype-pretty-code          | Good theme support, performant               |
| Dark mode      | next-themes                   | System preference + toggle, minimal setup    |
| Deployment     | Vercel                        | Zero-config for Next.js, free tier is enough |
| Font           | Inter (variable)              | Clean, readable, matches LIAO/BaIA identity  |
| Icons          | lucide-react                  | Lightweight, consistent                      |

### Not using
- No CMS (Prismic, Contentful, etc.) — overkill for a personal blog.
- No database — all content is static MDX.
- No analytics initially — add Plausible or Umami later if needed.
- No UI component library (shadcn, etc.) — the site is simple enough to style directly.

---

## 6. Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout with sidebar
│   ├── page.tsx                # Home (scrollable sections)
│   ├── blog/
│   │   ├── page.tsx            # Blog list
│   │   └── [slug]/
│   │       └── page.tsx        # Individual post
│   └── globals.css             # Tailwind base + custom vars
├── components/
│   ├── sidebar.tsx             # Persistent sidebar/nav
│   ├── theme-toggle.tsx        # Dark/light switch
│   ├── experience-timeline.tsx # Vertical timeline component
│   ├── community-carousel.tsx  # Horizontal scroll carousel
│   ├── project-card.tsx        # Project display
│   ├── blog-card.tsx           # Blog post preview
│   └── mdx-components.tsx      # Custom MDX rendering
├── content/
│   └── blog/                   # MDX files live here
│       ├── my-first-post.mdx
│       └── ...
├── lib/
│   ├── blog.ts                 # MDX parsing, frontmatter, sorting
│   └── constants.ts            # Experience data, projects data, stack data
├── public/
│   └── images/                 # Static assets
├── tailwind.config.ts
├── next.config.ts
└── package.json
```

---

## 7. Data Strategy

Experience, projects, and stack data live in `lib/constants.ts` as typed arrays.
Not in a CMS, not in MDX, not in JSON files. They change rarely and benefit
from type safety.

```typescript
// Example shapes
type Experience = {
  role: string;
  company: string;
  period: string;
  highlights: string[];
  stack?: string[];
  accentColor?: string;  // org color for timeline border
  isGradient?: boolean;  // true for LIAO rainbow
};

type CommunityEntry = {
  title: string;
  context: string;
  date: string;
  image: string;
  link?: string;
  accentColor?: string;
  isGradient?: boolean;
  badge?: string;
};
```

Blog posts are the only content that lives in files (MDX).

---

## 8. SEO & Meta

- Each page gets: title, description, og:image (static default).
- Blog posts get dynamic meta from frontmatter.
- Sitemap generated at build time (next-sitemap).
- robots.txt allowing all crawlers.
- Canonical URLs.

---

## 9. Performance Targets

- All pages statically generated (SSG) at build time.
- No client-side data fetching on home page.
- Lighthouse: 95+ on all metrics.
- Total JS bundle for home page: under 100KB.
- No layout shift (fonts preloaded, images sized).

---

## 10. Milestones

### Phase 1 — Foundation
- [ ] Next.js project setup with Tailwind, dark mode, fonts
- [ ] Root layout with sidebar component
- [ ] Home page with all sections (static content from constants)
- [ ] Responsive: sidebar collapses on mobile
- [ ] Deploy to Vercel

### Phase 2 — Blog
- [ ] MDX pipeline setup (parsing, rendering, syntax highlighting)
- [ ] Blog list page
- [ ] Blog post page with code blocks and TOC
- [ ] Blog preview section on home page
- [ ] First post written and published

### Phase 3 — Polish
- [ ] SEO meta tags and sitemap
- [ ] Favicon and og:image
- [ ] Reading time calculation
- [ ] Tag filtering on blog list
- [ ] Final Lighthouse audit

---

## 11. Out of Scope (for now)

- Comments/reactions on blog posts
- Newsletter/email subscription
- Analytics dashboard
- RSS feed (easy to add later)
- i18n (Portuguese/English toggle)
- Search within blog posts
- Admin panel