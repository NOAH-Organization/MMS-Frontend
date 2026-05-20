# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # start dev server (default port 3000; use --port to override)
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint via next lint
npm run typecheck  # tsc --noEmit (no test suite yet)
```

There are no tests. `typecheck` is the primary correctness gate.

## Architecture

**Stack:** Next.js App Router · React 18 · TypeScript · Tailwind CSS · lucide-react

### Route structure

```Typescript
src/app/
  layout.tsx                  # RootLayout — fonts + global CSS only
  (shell)/
    layout.tsx                # ShellLayout — Sidebar + Topbar + Footer chrome
    page.tsx                  # Home dashboard (/)
    manga/[id]/page.tsx       # Manga detail (/manga/[id])
  read/[id]/[chapter]/
    page.tsx                  # Chapter reader — outside (shell), full-bleed black
```

The `(shell)` route group applies the navigation chrome (sidebar, topbar, footer) to all standard pages. The reader route sits outside it intentionally so no chrome bleeds in.

All pages are **server components by default**. The only client components are `DetailHero` (library/favourite toggles) and `ReaderShell` (full reader state). Mark `"use client"` only when a component owns interactive state or event handlers.

### Data layer

`src/lib/mock-data.ts` is the sole data source. It exposes three awaitable helpers:

```ts
getAllManga()         // → Manga[]
getMangaById(id)     // → Manga | undefined
getChapters(mangaId) // → Chapter[] (falls back to the showcase title)
```

These are intentionally `async` so call sites can swap to real `fetch()` calls without refactoring. Domain types live in `src/lib/types.ts`.

### Design system

**Dark-only.** All Tailwind color tokens map to the custom palette in `tailwind.config.ts`:

| Group | Purpose |
| --- | --- |
| `brand.*` | Brand red (`#D42B2B`) and tints |
| `surface.*` | Background scale (`base` → `overlay`) |
| `stroke.*` | Border scale |
| `content.*` | Text scale (`primary` → `muted`) |
| `success/warning/error/info` | Semantic status |

**Fonts** (loaded via `next/font` in `app/layout.tsx`, referenced as CSS vars):

- `font-display` → Barlow Condensed — headings, hero text, uppercase labels
- `font-sans` → Inter — body copy, UI prose
- `font-mono` → JetBrains Mono — metadata, chapter IDs, reader chrome

**Covers** are procedural (`ProcCover`). Each `Manga` record carries `coverHue` and `coverHue2` (HSL 0–360); `ProcCover` renders a radial gradient from those values. No real artwork exists yet.

### Key utilities

- `cn(...classes)` — `clsx` wrapper in `src/lib/utils.ts`; swap to `tailwind-merge` here when needed
- `pad(n, width)` — zero-pad numbers (e.g. page counters in the reader)

## Code conventions

Defined in `.claude/skills/mms-frontend-code-convention/SKILL.md`. Invoke the `mms-frontend-code-convention` skill when writing or reviewing any TS/React/Next.js code. Key rules:

- 4-space indentation; `const` over `let`; single quotes; always end statements with `;`
- Named `function` declarations for logic; arrow functions only for IIFEs, wrapper thunks, and reducer callbacks
- `export function` / `export class` for direct exports; `const` declared first, exported at the bottom otherwise; single export per file → default export
- Import order: `import type` → default → named; fewer imports before more
- JSDoc all exported functions with `@desc`, `@param`, `@returns`, `@throws`
- Log messages prefixed with `[functionName/filename] DD-MM-YYYY HH:mm:ss` and wrapped in 60-dash separator lines; emoji prefix matching intent (`✅ ❌ ⚠️ 🔄 🚀 💾 📤 📥`)
- React: function components only; hooks at the top level; no client component imports inside server components — pass server output through JSX props instead
- Next.js: project files outside `app/`; routing files only inside `app/`; use `<Link>` not `<a>`

## Adding new pages or features

- Pages that need the sidebar/topbar/footer: add under `src/app/(shell)/`
- Full-bleed pages (like the reader): add under `src/app/` outside the `(shell)` group
- New UI primitives: `src/components/ui/`
- Domain-specific components: `src/components/manga/` or a new sub-folder
- When the real API lands, replace the `src/lib/mock-data.ts` helper bodies with `fetch()` calls — the function signatures should stay stable
