# NOAH MMS — Design System

A design system for **NOAH MMS (Manga Management System)** — a dark-themed, technical, geometrically-bold platform for archiving, reading, and managing manga libraries.

> **Brand acronym:** *Neutralize, Organize, Analyze, Harmonize*
> **Personality:** Geometric, bold, technical, dark — a platform for serious readers and curators.
> **Theme:** Dark-only in initial release. Light theme is **not** required.

---

## Sources of truth

The brand spec and the Figma file disagree on a few small details (the Figma uses Space Grotesk for some card titles; the spec uses Barlow Condensed). **The spec wins.** Specifically: `docs/DESIGN_GUIDELINE.md` is annotated as *"the authoritative design reference"* and its Tailwind config is the canonical token set — everything in this design system derives from §13 of that doc.

| Source | Where | Notes |
| --- | --- | --- |
| Design spec | `docs/DESIGN_GUIDELINE.md` (in attached codebase) | Authoritative. ~650 lines. Includes full Tailwind config. |
| Requirements | `docs/REQUIREMENTS.md` | Functional + non-functional. Drives copy/voice. |
| Use cases | `docs/USECASES.md` | Behaviour catalogue. |
| Figma file | mounted `.fig` — page `Page-1` | 4 frames: Home Dashboard, Manga Detail, Reader Expanded, Reader Collapsed. |
| Logos | `assets/noah-*` (5 PNGs) | Source originals in `assets/`. Optimised variants in `public/logos/`. |

---

## Index

| File / folder | What's inside |
| --- | --- |
| `README.md` | **This file** — brand context, content + visual fundamentals, iconography. |
| `.claude/skills/noah-mms-design.md` | Agent-Skills-compatible entrypoint. Read this first when invoked as a skill. |
| `preview/colors_and_type.css` | CSS variables for all tokens (colors, type scale, spacing, radius, shadow, motion). **Preview-only** — production uses `tailwind.config.ts`. |
| `public/logos/` | All 5 NOAH logo variants (Next.js serves them at `/logos/…`). |
| `assets/` | Source images — high-res and original logo PNGs. |
| `assets/icons/` | Lucide icon catalogue (CDN reference + a few inlined SVGs). |
| `preview/components/` | Design-system specimen cards — one HTML file per token group or component, no build step. Subdirs mirror `src/components/`: `ui/`, `layout/`, `manga/`, `reader/`, plus `brand/`, `colors/`, `spacing/`, `type/`. |
| `src/app/` | Next.js 14 App Router routes (Home, Manga Detail, Reader). |
| `src/components/` | React component library (`ui/`, `layout/`, `manga/`, `reader/`). |
| `src/lib/` | Types, mock data, utilities. |
| `public/` | Static assets served by Next.js at the root URL. |
| `tailwind.config.ts` | All design tokens — canonical source for production code. |
| `docs/` | Mounted from the attached codebase, **read-only**. Original specs live here. |

---

## CONTENT FUNDAMENTALS

NOAH MMS reads like a piece of **archival/forensic software** — not a consumer manga app. Copy is curt, technical, and treats the user as a serious operator.

### Voice

- **Persona:** A *system*, not a chatty product. Think mission-control terminal: clear, capable, never effusive. The product even refers to its content as "archives" and to users as "personnel."
- **Subject:** Neutral / system-third-person preferred (*"Pick up where you left off"* — not *"Welcome back, Sarah!"*). When second person is used, it's flat and matter-of-fact.
- **First-person plural ("we"):** Avoid — the product is infrastructure, not a team.

### Tone & casing

- **Section headers are SHOUT-CASE** in display type: `CONTINUE READING`, `LATEST UPDATES`, `RECOMMENDATIONS`, `ARCHIVE DATA`, `SYNOPSIS`, `READING_MODE`. They function as machine labels.
- **Sub-headers / sub-captions are mono, lowercase or sentence case**: `pick up where you left off`, `see what's hot right now`. Mono + smaller, like a status line.
- **Button labels use Title Case for verbs**: `Read Chapter 1`, `Add to Library`, `Continue Chapter 42`, `View Full Volume`.
- **Tags and badges are UPPERCASE mono**: `SCI-FI`, `SEINEN`, `ONGOING`, `HOT`, `FINISHED`, `75% DONE`, `CH. 128`.
- **Technical labels use SCREAMING_SNAKE_CASE**: `CHAPTER_42`, `SECTION_ID`, `READING_MODE`, `FIT_OPTIONS`, `UPLOADED_BY`, `VOID_SCANS`, `SAVE_PROGRESS`. These are deliberately styled like terminal variables.

### Vocabulary

NOAH renames common concepts to fit its archival-system metaphor:

| Generic | NOAH MMS uses |
| --- | --- |
| user | *personnel* |
| library / collection | *archive*, *archive data* |
| read history | *log*, *history* |
| translator group | *Translation Group* (proper noun) |
| trending / popular | *HOT* badge — never spelled out |
| version / build | `v2.4.0`, `KINETIC ARCHIVE SYSTEMS v2.4.0` (footer) |
| search | *"Scan archives for titles, authors, or IDs…"* (placeholder copy) |

### Emoji & playful language

- **No emoji.** Not in UI chrome, not in empty states, not in toasts. Anything that looks like an emoji is a Lucide icon.
- **No exclamation marks.** Errors and successes are stated, not celebrated.
- **No casual contractions in system copy** (use *do not* in rules; *don't* is acceptable in body prose).

### Sample copy

- Hero CTA: `CONTINUE CHAPTER 42` / `READ CHAPTER 1` / `Add to Library`
- Section header / sub: `CONTINUE READING` / `pick up where you left off`
- Status badges: `ONGOING`, `COMPLETED`, `HIATUS`, `CANCELLED`, `HOT`, `FINISHED`, `SCANS`
- Footer: `NOAH MMS    © 2024 KINETIC ARCHIVE SYSTEMS V2.4.0    DOCUMENTATION    PRIVACY NODE    SERVER STATUS`
- Search placeholder: `Scan archives for titles, authors, or IDs…`
- Reader sidebar: `SECTION_ID  CHAPTER_42  THE_VOID  P. 1 / 48`

---

## VISUAL FOUNDATIONS

### Colors

A near-black canvas with a single screaming-hot brand red (`#D42B2B`) used **sparingly** — primary CTAs, active nav, ratings, the occasional protocol-indicator. Everything else is greyscale.

- Page bg `#0D0D0D` → surface `#161616` → elevated `#222222` → overlay `#2C2C2C`. Four steps, all near-black.
- Borders are *barely* visible: `#222`–`#505050`. They define structure without decorating.
- Semantic colors (success, warning, error, info) exist but get **muted backgrounds** (`#0F2A1A`, `#2A1E08`, …) so they never compete with brand red.
- **Error red ≠ brand red.** Error is `#EF4444` (slightly orange). Brand red is `#D42B2B` (slightly cool). Never use brand red to mean "danger."

### Typography

Three families, used for sharply distinct jobs:

- **Barlow Condensed** (ExtraBold/Bold) — display + headings. Compressed letterforms read as bold, architectural, slightly industrial. Reserved for `display-*` and `heading-xl/lg`.
- **Inter** — all body, UI, labels, forms, navigation. The plain workhorse.
- **JetBrains Mono** — used aggressively as **part of the visual language**, not just for code. All technical labels, badges, tags, terminal-style metadata (`CHAPTER_42`, `CH. 128`, `75% DONE`, `SECTION_ID`) ship in mono. This is *the* signature tonal move in the brand — mono everywhere a label would normally be sans.

### Spacing

4px base. Standard Tailwind scale. Most interfaces use `gap-4` / `gap-6` (16 / 24 px) between sibling blocks; `p-4` / `p-6` for panel padding. Sidebar = 280px expanded / 64px collapsed; topbar = 64px desktop, 56px mobile.

### Backgrounds

- **Full-bleed near-black.** No gradients on chrome. No noise / paper / pattern textures.
- **Hero blocks** *do* use a vertical dark-overlay gradient — `linear-gradient(rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 50%)` — over manga cover art to legibly seat title + tags.
- **Reader view** is pure `#000` — no surface tones, no chrome until invoked.
- **No hand-drawn illustrations, no decorative SVG patterns, no repeating textures.** When art is needed, it's manga cover artwork.

### Cards (manga + rec)

- Surface = `#161616`. Border = `1px solid #222`. Radius = `8px` (`rounded-lg`).
- Cover image enforces **2:3 aspect ratio** universally (this is the manga/book standard).
- Hover: lift `-translate-y-0.5`, border strengthens to `#505050`, shadow goes from none → `0 4px 12px rgba(0,0,0,0.6)`. No scale.
- Rating overlay appears only on hover, bottom-left, `bg-black/70`.
- Status badge sits absolute `top-2 left-2` — `bg-info/success/warning/error` + small uppercase mono label.

### Borders

Border-based separation is preferred over background-based card stacking on dark surfaces. Cards have a subtle border; rows have hairline bottom borders (`border-stroke-subtle`); inputs have a 1px border that thickens to brand-red on focus.

### Shadow & elevation

- Shadow tokens are **darker** than a normal light-theme system (alpha 0.5–0.8) because we're shadowing onto near-black surface.
- `shadow-brand` (red glow) is the *only* coloured shadow and is rationed: featured CTAs and currently-active manga cards only.

### Protection gradients vs capsules

Both are used in different contexts:

- **Protection gradients** — for card covers and the hero banner: top-to-bottom dark gradient over imagery to seat text. `rgba(0,0,0,0.9) → rgba(0,0,0,0)`.
- **Capsules** — for tags / status badges / chips. `border-radius` is either `4px` (rectangle badges like `SCI-FI`) or `rounded-full` (genre chips, avatar dots).

### Corner radius

- Buttons / inputs / standard cards: `8px` (`rounded-lg`).
- Panels / sheets: `12px` (`rounded-xl`).
- Large modals: `16px` (`rounded-2xl`).
- **Tag rectangles** in the Figma frequently use `4px` (`rounded-sm`) — flatter than the rest of the UI — deliberately legible as "data."
- Avatars, pills, toggles: `rounded-full`.

### Transparency & blur

- **Top bar** has `bg-surface/80` + `backdrop-blur-xl` (24px). This is the only large-area blur — frosted-glass header floats over scrolling content.
- **Modal scrim** is solid `rgba(0,0,0,0.75)` — no blur.
- **Reader control bar** is `bg-black/85` + `backdrop-blur-sm` (small) so cover pages still tonally show through.
- Avoid transparency on body text — readability first.

### Animation

- Default transition: `transition-colors 150ms ease-out`.
- Lift / scale transitions: `transition-all 150ms ease-out`.
- Enter (modal, drawer, page): `200ms cubic-bezier(0.16, 1, 0.3, 1)` — fast in, soft settle.
- Exit: `150ms ease-in`.
- **No bouncy springs. No long fades. No staggered choreography.** The system is technical: it should feel snappy and final.
- Hover: `opacity` shifts and `color` shifts only, never scale (cards excepted: tiny `-translate-y-0.5`).
- Press: native `:active` darkens — `brand-red → brand-red-active` (`#9C1C1C`). No shrink.
- Respect `prefers-reduced-motion` everywhere.

### Layout rules

- Desktop is the **primary target** (`xl` = 1280px). Mobile is responsive but secondary.
- Sticky topbar (`z-100`) — always visible, contains global search + notifications + avatar.
- Sidebar — sticky full-height left nav, collapses to 64px icon-rail on demand, replaced by a bottom nav (`h-bottom-nav` = 60px) below `md`.
- Main content max-width `1440px` centered.
- Manga grid: `grid-cols-{2,3,4,5,6,7}` responsive, `gap-4`, every cell is `aspect-[2/3]`.

### Imagery vibe

- **Cover artwork sets the colour.** UI chrome is achromatic; manga covers bring their own palette. The system does not impose a colour grade.
- When no artwork is available, use the surface-tone placeholder (`#161616`) with a subtle 2:3 box — *not* an SVG illustration.

---

## ICONOGRAPHY

- **Library:** [Lucide Icons](https://lucide.dev/) — stroke-based, 1.5px default stroke, geometric — perfectly matches NOAH's geometric/technical personality. **Used everywhere.** Loaded via CDN:

  ```html
  <script src="https://unpkg.com/lucide@latest"></script>
  <i data-lucide="home"></i>
  <script>lucide.createIcons();</script>
  ```

  *(No icons were available inside the codebase or Figma export — the Figma frames render `Icon-*.svg` placeholders that pseudocode-export as simple paths; we standardised on Lucide as the official choice per `DESIGN_GUIDELINE.md §9`.)*

- **Sizes:** `16px` inline, `20px` UI standard, `24px` navigation, `32px` feature.
- **Stroke weight is uniform** — never mix filled and outlined Lucide variants in the same surface.
- **Always paired with a label or `aria-label`.** Icon-only buttons must have `aria-label`.
- **Status indicators** (Ongoing / Completed / Hiatus / Cancelled) are coloured *dots* + uppercase mono label — not icons.
- **No emoji** anywhere in the product.
- **No Unicode-as-icon hacks** (no `→`, `↳`, `✓`). Use `arrow-right`, `corner-down-right`, `check`.
- **Flags:** Tiny country flags appear next to chapter languages (e.g. 🇬🇧 next to "Chapter 142"). Use proper flag SVGs (e.g. `flag-icons` CDN: `https://cdn.jsdelivr.net/gh/lipis/flag-icons@7.2.3/flags/4x3/gb.svg`) — **not** the Unicode flag glyph (it doesn't render on Windows).

### Lucide icons used in this system

`home, layout-grid, library, search, compass, book-open, users-round, settings, bell, chevron-down, chevron-up, chevron-left, chevron-right, chevrons-left, chevrons-right, arrow-right, x, plus, star, heart, bookmark, bookmark-plus, filter, sliders-horizontal, message-square, upload, save, eye, eye-off, lock, log-out, user-round, more-horizontal, check, alert-triangle, info, maximize-2, minimize-2, pencil`.

### Logos

All five NOAH wordmark/icon variants are in `public/logos/`:

| File | Use |
| --- | --- |
| `noah-logo-red.png` | **Primary** — for use on dark backgrounds. |
| `noah-logo-white.png` | Reversed — for light backgrounds (rare; we're dark-only). |
| `noah-logo-vertical.png` | Stacked layout — login, splash. |
| `noah-logo-mark-black.png` | Icon-only mark — favicons, avatars, tiny placements. |
| `noah-logo-grayscale.png` | Monochrome / print. |

**Logo rules** (from §1.3):

- Min width: 120px horizontal, 48px icon-only.
- Clear-space: 16px on all sides.
- Do not recolor, stretch, rotate, or effect the logo.
- Never place the primary red logo on any background lighter than `#2A2A2A`.

---

## Web App

**The canonical, handoff-ready code** lives at the repository root. Next.js 14 (App Router) + TypeScript + Tailwind 3 — runs locally with `npm install && npm run dev`. Does **not** render in the design tool's preview iframe.

### Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | **Next.js 14**, App Router | Aligns with the team's current target. App Router lets us colocate route-specific layouts cleanly (the reader sits outside the shell). |
| Language | **TypeScript** (strict) | Catches contract drift between the mock data and components. |
| Styling | **Tailwind CSS 3** | Token mapping from `docs/DESIGN_GUIDELINE.md §13` lives in `tailwind.config.ts`. `preview/colors_and_type.css` is preview-only — not consumed here. |
| Icons | **`lucide-react`** | Per `README.md §Iconography`, Lucide is the canonical icon library. |
| Fonts | `next/font` (Barlow Condensed, Inter, JetBrains Mono) | Loaded once in `src/app/layout.tsx`, bound to CSS variables. |
| Data | Static mock layer in `src/lib/mock-data.ts` | Functions return promises so swapping to `fetch()` is local. |

### Getting started

```bash
npm install
npm run dev          # http://localhost:3000
npm run typecheck    # type-check only
```

### Route tree

- `/`                          → Home Dashboard
- `/manga/[id]`                → Manga Detail
- `/read/[id]/[chapter]`       → Reader View (full-bleed, no chrome)

### File layout

```text
├── src/
│   ├── app/
│   │   ├── layout.tsx                   # Root HTML, next/font wiring, global metadata
│   │   ├── globals.css                  # Tailwind base + dark-theme defaults + focus rings
│   │   ├── (shell)/                     # Route group: surfaces with sidebar + topbar + footer
│   │   │   ├── layout.tsx               # Shell chrome
│   │   │   ├── page.tsx                 # Home Dashboard  →  /
│   │   │   └── manga/[id]/page.tsx      # Manga Detail    →  /manga/abyssal
│   │   └── read/[id]/[chapter]/page.tsx # Reader View     →  /read/abyssal/12
│   ├── components/
│   │   ├── ui/                          # Atoms — Button, StatusBadge, MonoTag, Chip, Rating
│   │   ├── layout/                      # Sidebar, Topbar, Footer (chrome)
│   │   ├── manga/                       # MangaCard, Hero, ProcCover, SectionHeader, DetailHero, ChapterList
│   │   └── reader/                      # ReaderShell (client component, owns reader state)
│   └── lib/
│       ├── types.ts                     # Manga, Chapter, MangaStatus
│       ├── mock-data.ts                 # Static dataset + async accessors
│       └── utils.ts                     # cn(), pad()
├── public/
│   └── logos/                           # NOAH logo variants (served at /logos/…)
├── assets/                              # Source images — high-res originals
├── tailwind.config.ts                   # All design tokens
├── postcss.config.mjs
├── next.config.mjs
├── tsconfig.json                        # @/* alias → ./src/*
└── package.json
```

### Route groups

`(shell)` is a Next.js route group — surfaces inside it inherit the standard chrome (sidebar + topbar + footer). The reader lives **outside** the group so it can render the pure-black, full-bleed reading canvas without chrome bleed-through.

### Server vs. client components

Server-rendered by default. Components that opt into `"use client"`:

| Component | Reason |
| --- | --- |
| `Sidebar` | Reads `usePathname()` for active-nav state |
| `Topbar` | Holds the search-input value |
| `Chip` | Tappable; needs `onClick` |
| `ReaderShell` | Owns page / mode / fit state |
| `DetailHero` | Owns library + favourite toggles |

### Design-token mapping

Tailwind utilities map 1:1 to tokens in `docs/DESIGN_GUIDELINE.md §13`:

| Token (spec) | Tailwind utility |
| --- | --- |
| `--brand-red` | `bg-brand-red` / `text-brand-red` / `border-brand-red` |
| `--surface-base` (page bg) | `bg-surface-base` |
| `--surface` (card bg) | `bg-surface` |
| `--stroke-subtle` | `border-stroke-subtle` |
| `--content-primary` | `text-content-primary` |
| `--content-muted` | `text-content-muted` |
| `--shadow-brand` | `shadow-brand` |
| `--w-sidebar` (280px) | `w-sidebar` |
| `--h-topbar` (64px) | `h-topbar` |
| `--max-content` (1440px) | `max-w-content` |
| `--ease-enter` | `ease-enter` |
| `--dur-fast` (150ms) | `duration-fast` |

### What's intentionally not here

- **Authentication, social UI, admin panels.** Out of scope per `REQUIREMENTS.md §1.1.2 / §1.2`.
- **Real manga page renderer.** `<PagePlaceholder>` is a procedural panel grid. Drop a real renderer in `src/components/reader/ReaderShell.tsx` when the image-delivery pipeline is ready.
- **Real artwork.** Covers are procedurally generated (`ProcCover`). Replace with `<Image>` when the cover-art CDN lands.
- **Sidebar collapse.** Stubbed at 280px expanded only. The `w-sidebar-collapsed` token (64px) exists for when you build the rail-mode variant.
- **Filter / sort popovers** in the chapter list. The buttons render; the popovers don't yet.

### Roadmap notes for engineering

- Keep the function shapes in `src/lib/mock-data.ts` when wiring the real API — call sites are decoupled from the implementation.
- Replace `<ProcCover />` with `next/image` when artwork URLs are available; add the CDN to `next.config.mjs → images.remotePatterns`.
- `totalPages` is hardcoded at 48 in `ReaderShell`; move it onto the `Chapter` type once records carry page counts.
- `NAV_ITEMS` inside `Sidebar.tsx` should move to a config file once routes other than `/` exist.

---

## Preview

### `preview/components/`

Individual design-system specimen cards — pure HTML/CSS with no build step. Open any `.html` file directly in a browser to inspect a single token group or component. They are not interactive prototypes; interactive behaviour and real state live in the Next.js app under `src/`.

Every card pulls shared token variables via `preview/colors_and_type.css` through a relative `../_card.css` import — **do not move `_card.css` or `colors_and_type.css`** without updating that import chain.

#### Folder structure mirrors `src/components/`

| Subdir | Specimen cards | Mirrors |
| --- | --- | --- |
| `ui/` | `badges.html`, `button-primary.html`, `button-variants.html`, `input.html`, `toasts.html` | `src/components/ui/` — Button, StatusBadge, Chip, MonoTag, Rating |
| `layout/` | `sidebar-nav.html`, `topbar.html` | `src/components/layout/` — Sidebar, Topbar, Footer |
| `manga/` | `manga-card.html`, `section-header.html` | `src/components/manga/` — MangaCard, SectionHeader |
| `reader/` | `reader-hud.html` | `src/components/reader/` — ReaderShell |
| `brand/` | `iconography.html`, `logo-primary.html`, `logo-variants.html` | Brand identity — not a component subdir |
| `colors/` | `brand-red.html`, `content.html`, `semantic.html`, `strokes.html`, `surfaces.html` | Color token reference |
| `spacing/` | `layout.html`, `radii.html`, `scale.html`, `shadows.html` | Spacing / elevation tokens |
| `type/` | `body.html`, `display.html`, `families.html`, `headings.html`, `labels.html` | Typography scale |

**When adding a new `src/components/<subdir>/<Component>.tsx`**, add a matching specimen card at `preview/components/<subdir>/<component-name>.html`. The card must:

1. Link `<link rel="stylesheet" href="../_card.css">` (one level up — never reference `colors_and_type.css` directly).
2. Render all visual states that the component supports (default, hover, active, disabled, error, …) in a single `<div class="card">` wrapper.
3. Annotate each state with a `<span class="mono-val">` label so the card is self-documenting without running the dev server.

There is one product surface in scope. Mobile is responsive (designed-down from desktop); a native app is explicitly out of scope per §2.3.

### Static prototype (removed)

The `preview/web/` JSX + Babel prototype has been retired. The canonical, handoff-ready implementation is the Next.js app under `src/` — run `npm run dev` to view it.

---

## Caveats / things to verify

- **Font substitution flag:** The brand spec mandates **Barlow Condensed**, **Inter**, and **JetBrains Mono**, loaded via Google Fonts CDN. No `.ttf` / `.woff` files were attached, so the system loads them via the Google CSS API at runtime — there are no fonts in `fonts/`. If you want them self-hosted, drop the files in `fonts/` and update `colors_and_type.css`. **No substitution was needed** — all three are Google-hosted.
- **Figma vs spec drift:** The Figma file uses Space Grotesk Bold for manga-card titles (~18px) in several places, and the brand red in Figma is `#DC2626` rather than the spec's `#D42B2B`. **The spec wins.** This system uses Barlow Condensed and `#D42B2B`.
- **No real icon assets:** The Figma's `Icon-*.svg` exports are abstract pseudocode placeholders, not real icons. Per the spec (§9) the system standardises on **Lucide**, loaded from CDN.
