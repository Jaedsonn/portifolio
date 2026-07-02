# Portfolio Website — Spec Document

## 1. Overview

Personal portfolio website for Jaedson Barbosa Macedo, backend developer.
The site serves two purposes: present professional identity to recruiters/peers,
and host a blog for technical writing.

Built with Next.js (App Router). Static-first, minimal dependencies, fast.

---

## 2. Design Principles

- **Content over decoration**: no animations, no gradients, no particle backgrounds.
  Text-driven layout. The writing is the product.
- **One-column main content with persistent sidebar**: sidebar handles navigation,
  main area holds everything else. Mobile: sidebar collapses into top nav or hamburger.
- **Dark/light mode**: respects system preference, toggleable. No third option.
- **Typography-first**: good font pairing, proper line-height, readable measure (~65ch).
  No walls of text, no icon grids.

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
- Entries:
  - Escavador — Search team (when applicable)
  - Avantsoft — Full Stack Intern
  - GRUPRO — Algorithm Instructor
  - LIAO — Founding Member | Data Science Coordinator (first AI & Optimization league at UFBA)
  - Tomorrow/IC UFBA — Backend Developer & Instructor
  - InfoJr — Trainee → Project Manager (collapsed, expandable)

#### Section 3: Stack
- NOT an icon grid. A short table or grouped list organized by domain:
  - Backend: Rails, NestJS, Express, Node.js, Sidekiq, Redis
  - Languages: TypeScript, Ruby, Python, C++, SQL
  - Data: PostgreSQL, scikit-learn, pandas
  - Infra: Docker, AWS, GCP, GitHub Actions
- Each group is one line. No logos. Clean.

#### Section 4: Community
- Grid of cards (2-3 columns desktop, 1 mobile), each with:
  - A photo (you competing, teaching, at the event)
  - Event/activity name
  - One line of context
  - Date
- Entries:
  - **LugoBots — 2nd Place, National Championship** — photo from the competition.
    This is a highlight card: bot soccer programming competition between 7
    universities. Designing algorithms and AI strategies to control bots.
    Deserves visual emphasis (slightly larger card or a trophy/medal badge).
  - **Hackathon+ TJBA — Tribunal de Justiça da Bahia (Oct 2025)** — photo from
    the event. 3-day innovation marathon building tech solutions for the judiciary
    (precedent analysis, jurisprudence search). Connects to IR/search narrative.
  - SEMCOMP (InfoJr) — photo from the event
  - BAIA (LIAO) — photo from the event
  - GRUPRO — photo teaching algorithms
  - Any future talks, workshops, or meetups
- This section is visual-first: photos are the main element, text is secondary.
  It breaks the text-heavy flow of the page and shows you're active in the
  community, not just behind a screen.
- Data lives in `lib/constants.ts` alongside experiences:

```typescript
type CommunityEntry = {
  title: string;
  context: string;       // "2nd place — National bot soccer championship"
  date: string;
  image: string;         // path to /public/images/community/
  link?: string;         // optional: event page, post, etc.
  highlight?: boolean;   // true for achievements like LugoBots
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
| Font           | Inter or Geist (variable)     | Clean, readable, modern                      |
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
│   ├── experience-timeline.tsx # Timeline component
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
// Example shape
type Experience = {
  role: string;
  company: string;
  period: string;
  highlights: string[];
  stack?: string[];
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