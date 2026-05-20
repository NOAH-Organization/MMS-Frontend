---
name: mms-frontend-design
description: Create distinctive, production-grade HTML/CSS/JS interfaces for NOAH MMS (Manga Management System). Use when building page previews, component mockups, static prototypes, or any UI artifact following the NOAH MMS design system. Generates polished, brand-consistent standalone HTML output — dark theme, archival aesthetic, no Tailwind required.
metadata: 
  version: 1.0.0
---

This skill guides creation of NOAH MMS frontend interfaces as **standalone HTML/CSS/JS files**. All output is production-quality, brand-consistent, and never requires a build step or Tailwind CDN. Every file must open directly in a browser.

The user provides frontend requirements: a component, page, or interface to build. They may include context about purpose, audience, or technical constraints.

## Design Thinking

Before coding, understand the context and commit to precision within the NOAH MMS brand:

- **Purpose**: What problem does this interface solve? Who uses it? (Think: "archivists", "personnel", "readers" — not "users")
- **Hierarchy**: What is the primary action or information on this screen? Every layout decision should reinforce that hierarchy.
- **Constraints**: Is this a full page, a component snippet, or a prototype flow? Does it need JS interactivity?
- **Differentiation**: The NOAH MMS brand is already bold and distinctive. Execute it with precision — don't dilute it with generic patterns.

**CRITICAL**: The NOAH MMS aesthetic is non-negotiable. Dark surfaces, brand-red accents, condensed display type, monospace labels. Every pixel should feel like it belongs to an archival surveillance system for manga. Execute this with confidence.

Then implement working code that is:
- Standalone HTML (no framework, no CDN beyond Google Fonts and Lucide)
- Visually precise and on-brand
- Cohesive — every element uses the design tokens below
- Meticulous in spacing, contrast, and typographic detail

---

## Brand Identity

- **Theme:** Dark only. There is no light theme.
- **Visual personality:** Geometric, bold, technical, archival/forensic.
- **Voice:** Terse and clinical. Use `SECTION_ID`, `CHAPTER_42`, `ARCHIVE_STATUS` style mono labels. Say "Personnel" not "users." Say "Archives" not "library." Say "Volumes" not "books."
- **Primary background:** `#0D0D0D`
- **Accent:** `#D42B2B` (brand-red) — used sparingly. Primary CTAs, active nav, ratings, progress indicators only. Never decorative fills.
- **Icons:** Lucide stroke icons, `stroke-width="1.5"`. No emoji, ever.
- **Section header signature:** A display-size SHOUT-CASE title with a mono sub-caption underneath, all wrapped in a 1px brand-red rectangle.

### Logo Rules
- Minimum width: 120px (horizontal), 48px (icon-only)
- Clear space: 16px on all sides minimum
- Never recolor, stretch, rotate, or apply effects to the logo
- Never place the primary logo on any background lighter than `#2A2A2A`
- On red backgrounds, use white/transparent variant only

---

## CSS Design Tokens

Always define these at the top of every `<style>` block:

```css
:root {
  /* Brand */
  --brand-red:         #D42B2B;
  --brand-red-hover:   #B82222;
  --brand-red-active:  #9C1C1C;
  --brand-red-muted:   #3D1010;
  --brand-red-subtle:  #2A0A0A;

  /* Surfaces */
  --surface-base:      #0D0D0D;
  --surface:           #161616;
  --surface-elevated:  #222222;
  --surface-overlay:   #2C2C2C;
  --surface-subtle:    #1A1A1A;

  /* Strokes / Borders */
  --stroke-subtle:     #222222;
  --stroke:            #333333;
  --stroke-strong:     #505050;
  --stroke-brand:      #D42B2B;

  /* Content / Text */
  --content-primary:   #F2F2F2;
  --content-secondary: #A3A3A3;
  --content-muted:     #666666;
  --content-inverse:   #0D0D0D;
  --content-brand:     #D42B2B;
  --content-brand-hover: #E85555;

  /* Semantic */
  --success:           #22C55E;
  --success-bg:        #0F2A1A;
  --warning:           #F59E0B;
  --warning-bg:        #2A1E08;
  --error:             #EF4444;
  --error-bg:          #2A0F0F;
  --info:              #3B82F6;
  --info-bg:           #0D1A2A;
}
```

**Color rules:**
- `var(--brand-red)` is reserved for: primary buttons, active nav items, links, progress indicators, ratings, critical badges. Never use it for decorative fills.
- Never place `color: var(--content-brand)` on a `background: var(--brand-red)` element.
- Minimum contrast: 4.5:1 for body text (WCAG AA), 3:1 for large text and UI components.
- Use semantic colors only for their intended meaning — do not repurpose for branding.

---

## Typography

### Font Stack

Prioritize import local fonts inside `assets` folder in every HTML file. Fallbacks to import via Google Fonts:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
```

| Role | Font | When to use |
|---|---|---|
| Display & Headings | `'Barlow Condensed', sans-serif` | All headings, section titles, hero text |
| Body, UI & Labels | `'Inter', sans-serif` | Body copy, buttons, nav, form fields, metadata |
| Code & Admin Data | `'JetBrains Mono', monospace` | Code blocks, ID labels, badges, data table columns |

Set these as base CSS:
```css
body { font-family: 'Inter', sans-serif; background: var(--surface-base); color: var(--content-primary); }
```

### Type Scale

| Role | Font | Weight | Size | Line-height |
|---|---|---|---|---|
| display-2xl | Barlow Condensed | 800 | 72px | 1 |
| display-xl | Barlow Condensed | 700 | 56px | 1.05 |
| display-lg | Barlow Condensed | 700 | 40px | 1.1 |
| heading-xl (H1) | Barlow Condensed | 700 | 32px | 1.15 |
| heading-lg (H2) | Barlow Condensed | 600 | 24px | 1.2 |
| heading-md (H3) | Inter | 600 | 20px | 1.3 |
| heading-sm (H4) | Inter | 600 | 16px | 1.4 |
| body-lg | Inter | 400 | 16px | 1.6 |
| body-md | Inter | 400 | 14px | 1.6 |
| body-sm | Inter | 400 | 12px | 1.5 |
| label-lg | Inter | 500 | 14px | 1 |
| label-sm | Inter | 500 | 12px | 1 |
| mono | JetBrains Mono | 400 | 13px | 1.5 |

**Typography rules:**
- Use Barlow Condensed exclusively for headings and display text. Never for paragraphs or labels.
- Use Inter for all body copy, UI labels, form fields, buttons, navigation, and metadata.
- Use JetBrains Mono only for code blocks, ID labels, and dense data tables.
- Font size must never go below 12px in the UI.

---

## Spacing & Layout

Base unit: **4px**. All spacing is a multiple of 4.

| Name | Value |
|---|---|
| space-1 | 4px |
| space-2 | 8px |
| space-3 | 12px |
| space-4 | 16px |
| space-6 | 24px |
| space-8 | 32px |
| space-12 | 48px |
| space-16 | 64px |

### Breakpoints

| Name | Width | Notes |
|---|---|---|
| xs | 320px | Small mobile |
| sm | 480px | Mobile |
| md | 768px | Tablet |
| lg | 1024px | Small desktop |
| xl | 1280px | **Desktop — PRIMARY TARGET** |
| 2xl | 1536px | Wide desktop |
| 3xl | 1920px | Ultrawide |

### Desktop Shell

```css
.topbar    { height: 64px; position: sticky; top: 0; z-index: 100; background: var(--surface); border-bottom: 1px solid var(--stroke-subtle); }
.sidebar   { width: 280px; transition: width 200ms ease-in-out; }
.sidebar.collapsed { width: 64px; }
.main-content { flex: 1; overflow-y: auto; padding: 24px; max-width: 1440px; margin: 0 auto; }
```

### Mobile Shell

```css
.topbar-mobile { height: 56px; position: sticky; top: 0; }
.bottom-nav    { height: 60px; position: fixed; bottom: 0; left: 0; right: 0; z-index: 100; background: var(--surface); border-top: 1px solid var(--stroke-subtle); display: flex; align-items: center; justify-content: space-around; }
```

### Manga Grid

```html
<div class="manga-grid">...</div>
```
```css
.manga-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}
@media (min-width: 480px)  { .manga-grid { grid-template-columns: repeat(3, 1fr); } }
@media (min-width: 768px)  { .manga-grid { grid-template-columns: repeat(4, 1fr); } }
@media (min-width: 1024px) { .manga-grid { grid-template-columns: repeat(5, 1fr); } }
@media (min-width: 1280px) { .manga-grid { grid-template-columns: repeat(6, 1fr); } }
@media (min-width: 1536px) { .manga-grid { grid-template-columns: repeat(7, 1fr); } }
```

**Manga cover aspect ratio:** `aspect-ratio: 2 / 3` — enforced always.

---

## Border Radius & Elevation

### Border Radius

| Name | Value | Usage |
|---|---|---|
| radius-xs | 2px | — |
| radius-sm | 4px | — |
| radius-md | 8px | Buttons, inputs, cards |
| radius-lg | 12px | Panels, sheets |
| radius-xl | 16px | Large modals |
| radius-2xl | 24px | Full-bleed hero blocks |
| radius-full | 9999px | Pills, avatars, toggles |

### Shadows / Elevation

```css
--shadow-sm:    0 1px 4px rgba(0,0,0,0.4);
--shadow-md:    0 4px 12px rgba(0,0,0,0.4);
--shadow-lg:    0 8px 24px rgba(0,0,0,0.5);
--shadow-xl:    0 16px 48px rgba(0,0,0,0.6);
--shadow-brand: 0 0 16px rgba(212,43,43,0.35);
```

- `--shadow-sm`: Subtle elevation
- `--shadow-md`: Cards on hover
- `--shadow-lg`: Modals, dropdowns
- `--shadow-xl`: Full-screen overlays
- `--shadow-brand`: Red glow — use sparingly on primary CTAs or featured cards only

---

## Component Patterns

### Buttons

Shared base CSS:
```css
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  border-radius: 8px; font-family: 'Inter', sans-serif; font-weight: 500;
  transition: background-color 150ms ease-out, color 150ms ease-out, border-color 150ms ease-out;
  cursor: pointer; border: 1px solid transparent; white-space: nowrap;
}
.btn:disabled { opacity: 0.4; cursor: not-allowed; }
.btn:focus-visible { outline: 2px solid var(--brand-red); outline-offset: 2px; }

/* Sizes */
.btn-sm { height: 32px; padding: 0 12px; font-size: 12px; }
.btn-md { height: 40px; padding: 0 16px; font-size: 14px; }
.btn-lg { height: 48px; padding: 0 24px; font-size: 14px; }

/* Variants */
.btn-primary  { background: var(--brand-red); color: var(--content-inverse); border-color: var(--brand-red); }
.btn-primary:hover  { background: var(--brand-red-hover); border-color: var(--brand-red-hover); }
.btn-primary:active { background: var(--brand-red-active); }

.btn-secondary { background: transparent; color: var(--brand-red); border-color: var(--brand-red); }
.btn-secondary:hover { background: var(--brand-red-subtle); }

.btn-ghost { background: transparent; color: var(--content-primary); border-color: transparent; }
.btn-ghost:hover { background: var(--surface-overlay); }

.btn-danger { background: var(--error); color: #fff; border-color: var(--error); }
.btn-danger:hover { background: color-mix(in srgb, var(--error) 90%, transparent); }

.btn-subtle { background: var(--surface-overlay); color: var(--content-primary); border-color: transparent; }
.btn-subtle:hover { background: var(--surface-elevated); }
```

### Inputs & Form Fields

```css
.input {
  height: 40px; padding: 0 12px; border-radius: 8px;
  background: var(--surface-overlay); border: 1px solid var(--stroke);
  color: var(--content-primary); font-family: 'Inter', sans-serif; font-size: 14px;
  transition: border-color 150ms ease-out; width: 100%; box-sizing: border-box;
}
.input::placeholder { color: var(--content-muted); }
.input:focus { border-color: var(--stroke-brand); outline: none; box-shadow: 0 0 0 2px rgba(212,43,43,0.2); }
.input.error  { border-color: var(--error); box-shadow: 0 0 0 2px rgba(239,68,68,0.2); }
.input:disabled { opacity: 0.5; cursor: not-allowed; background: var(--surface-subtle); }

.label       { font-family: 'Inter', sans-serif; font-weight: 500; font-size: 14px; color: var(--content-primary); display: block; margin-bottom: 4px; }
.error-msg   { font-family: 'Inter', sans-serif; font-size: 12px; color: var(--error); margin-top: 4px; }
```

### Manga Cards

```html
<div class="manga-card">
  <div class="manga-card__cover">
    <img src="cover.jpg" alt="Title">
    <span class="manga-card__badge badge-ongoing">Ongoing</span>
  </div>
  <div class="manga-card__info">
    <h3 class="manga-card__title">Title</h3>
    <p class="manga-card__meta">Author · 24 vols</p>
  </div>
</div>
```

```css
.manga-card {
  background: var(--surface); border-radius: 8px;
  border: 1px solid var(--stroke-subtle); overflow: hidden;
  transition: transform 150ms ease-out, box-shadow 150ms ease-out, border-color 150ms ease-out;
}
.manga-card:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); border-color: var(--stroke-strong); }

.manga-card__cover { aspect-ratio: 2 / 3; position: relative; overflow: hidden; }
.manga-card__cover img { width: 100%; height: 100%; object-fit: cover; display: block; }

.manga-card__badge {
  position: absolute; top: 8px; left: 8px;
  font-family: 'Inter', sans-serif; font-weight: 500; font-size: 12px;
  border-radius: 4px; padding: 2px 6px; color: #fff;
}
.badge-ongoing   { background: var(--info); }
.badge-completed { background: var(--success); }
.badge-hiatus    { background: var(--warning); color: var(--content-inverse); }
.badge-cancelled { background: var(--error); }

.manga-card__info  { padding: 12px; }
.manga-card__title { font-family: 'Inter', sans-serif; font-weight: 600; font-size: 14px; color: var(--content-primary); margin: 0 0 4px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
.manga-card__meta  { font-family: 'Inter', sans-serif; font-size: 12px; color: var(--content-secondary); margin: 0; }
```

### Tags / Genre Chips

```css
.tag {
  display: inline-flex; align-items: center;
  background: var(--surface-elevated); border: 1px solid var(--stroke-subtle);
  border-radius: 9999px; padding: 4px 10px;
  font-family: 'Inter', sans-serif; font-weight: 500; font-size: 12px;
  color: var(--content-secondary);
  transition: background 150ms ease-out, color 150ms ease-out, border-color 150ms ease-out;
  cursor: pointer;
}
.tag:hover { background: var(--surface-overlay); color: var(--content-primary); border-color: var(--stroke); }
.tag.active { background: var(--brand-red-muted); color: var(--brand-red); border-color: var(--brand-red); }
```

### Navigation / Sidebar Items

```css
.nav-item {
  display: flex; align-items: center; gap: 12px;
  height: 44px; padding: 0 16px; border-radius: 8px; width: 100%;
  font-family: 'Inter', sans-serif; font-size: 14px; color: var(--content-secondary);
  transition: background 150ms ease-out, color 150ms ease-out;
  cursor: pointer; text-decoration: none; border: none; background: none; box-sizing: border-box;
}
.nav-item:hover { background: var(--surface-overlay); color: var(--content-primary); }
.nav-item.active {
  background: var(--brand-red-muted); color: var(--brand-red); font-weight: 500;
  border-left: 3px solid var(--brand-red); padding-left: 13px;
}
.nav-item svg { width: 20px; height: 20px; flex-shrink: 0; }
```

### Section Header (Signature Pattern)

```html
<div class="section-header">
  <h2 class="section-header__title">ARCHIVE_INDEX</h2>
  <span class="section-header__sub">TOTAL_COUNT · 1,248 ENTRIES</span>
</div>
```

```css
.section-header {
  display: inline-flex; flex-direction: column; gap: 4px;
  border: 1px solid var(--brand-red); padding: 12px 20px;
}
.section-header__title {
  font-family: 'Barlow Condensed', sans-serif; font-weight: 700; font-size: 32px;
  color: var(--content-primary); margin: 0; text-transform: uppercase; line-height: 1;
}
.section-header__sub {
  font-family: 'JetBrains Mono', monospace; font-size: 13px;
  color: var(--content-secondary); text-transform: uppercase; letter-spacing: 0.05em;
}
```

### Modals & Dialogs

```html
<div class="modal-overlay">
  <div class="modal modal-md">
    <button class="modal__close btn btn-ghost btn-sm">✕</button>
    <h2 class="modal__header">DIALOG_TITLE</h2>
    <div class="modal__body"><!-- content --></div>
    <div class="modal__footer">
      <button class="btn btn-ghost btn-md">Cancel</button>
      <button class="btn btn-primary btn-md">Confirm</button>
    </div>
  </div>
</div>
```

```css
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.75); z-index: 200; display: flex; align-items: center; justify-content: center; padding: 16px; }
.modal { background: var(--surface-elevated); border: 1px solid var(--stroke); border-radius: 16px; padding: 24px; box-shadow: var(--shadow-xl); width: 100%; position: relative; }
.modal-sm { max-width: 560px; }
.modal-md { max-width: 720px; }
.modal-lg { max-width: 960px; }
.modal__close  { position: absolute; top: 16px; right: 16px; }
.modal__header { font-family: 'Inter', sans-serif; font-weight: 600; font-size: 20px; color: var(--content-primary); margin: 0 0 16px; }
.modal__footer { display: flex; justify-content: flex-end; gap: 12px; margin-top: 24px; }
```

### Admin Tables

```html
<div class="table-container">
  <table class="data-table">
    <thead><tr><th>ID</th><th>Title</th><th>Status</th></tr></thead>
    <tbody><tr><td class="mono-cell">MNG_0042</td><td>Title</td><td>Ongoing</td></tr></tbody>
  </table>
</div>
```

```css
.table-container { background: var(--surface); border: 1px solid var(--stroke-subtle); border-radius: 12px; overflow: hidden; }
.data-table { width: 100%; border-collapse: collapse; }
.data-table th { background: var(--surface-elevated); font-family: 'Inter', sans-serif; font-weight: 600; font-size: 14px; color: var(--content-secondary); padding: 12px 16px; text-align: left; }
.data-table td { height: 52px; padding: 0 16px; border-bottom: 1px solid var(--stroke-subtle); font-family: 'Inter', sans-serif; font-size: 14px; color: var(--content-primary); }
.data-table tr:last-child td { border-bottom: none; }
.data-table tr:hover td { background: var(--surface-overlay); }
.mono-cell { font-family: 'JetBrains Mono', monospace; font-size: 13px; }
```

### Notifications / Toasts

```css
.toast-container { position: fixed; top: 16px; right: 16px; z-index: 300; display: flex; flex-direction: column; gap: 8px; }
.toast {
  width: 360px; background: var(--surface-elevated); border: 1px solid var(--stroke);
  border-left: 4px solid; border-radius: 12px; padding: 16px; box-shadow: var(--shadow-lg);
  font-family: 'Inter', sans-serif;
}
.toast-success { border-left-color: var(--success); }
.toast-warning { border-left-color: var(--warning); }
.toast-error   { border-left-color: var(--error); }
.toast-info    { border-left-color: var(--info); }
```

Auto-dismiss: **5 seconds**. Errors: **persistent** until manually dismissed.

---

## Iconography

- **Library:** Lucide Icons — load via CDN: `<script src="https://unpkg.com/lucide@latest"></script>`
- **Usage:** `<i data-lucide="icon-name"></i>` then call `lucide.createIcons()` in JS
- **Default stroke width:** `1.5`
- **Sizes:** 16px (inline), 20px (UI standard), 24px (navigation), 32px (feature)
- Icons must always be paired with a text label or `aria-label`
- Never mix filled and outline icon styles in the same context
- Never use emoji as icons

---

## Reading View

- **Background:** `#000000` — maximizes contrast for manga pages
- **UI chrome:** Minimal. Control bars hidden at rest:

```css
.reader-controls {
  opacity: 0; transition: opacity 300ms ease-out;
  position: fixed; top: 0; left: 0; right: 0;
  height: 56px; background: rgba(0,0,0,0.85); backdrop-filter: blur(8px);
  display: flex; align-items: center; padding: 0 16px;
}
.reader-controls:hover, .reader-controls:focus-within { opacity: 1; }
```

- No sidebar in reading view. Exit button returns to manga detail page.
- Auto-hide after 3 seconds of inactivity (JS `setTimeout` on `mousemove`).

---

## Motion & Interaction

```css
/* Default — all interactive elements */
.transition-colors { transition: color 150ms ease-out, background-color 150ms ease-out, border-color 150ms ease-out; }
.transition-all    { transition: all 150ms ease-out; }
.transition-emphasis { transition: all 250ms ease-out; }

/* Page enter */
@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
.animate-fade-in { animation: fade-in 200ms ease-out forwards; }

/* Modal enter */
@keyframes slide-up-fade { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
.animate-modal-enter { animation: slide-up-fade 200ms ease-out forwards; }

/* Reduce motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition: none !important; animation: none !important; }
}
```

---

## Accessibility

- Minimum contrast: 4.5:1 for body text, 3:1 for large text and UI components
- All interactive elements must have a visible focus ring:
  ```css
  :focus-visible { outline: 2px solid var(--brand-red); outline-offset: 2px; }
  ```
- All `<img>` must have `alt`; decorative images use `alt=""`
- ARIA roles and labels required on all custom interactive components (menus, modals, tabs, sliders)
- Never convey information through color alone — pair with icons or text labels

---

## Output Format

Every output must be a **single, self-contained HTML file** that:

1. Opens directly in any browser with no build step
2. Starts with the full `:root {}` token block inside a `<style>` tag
3. Imports Google Fonts via `<link>` (Barlow Condensed, Inter, JetBrains Mono)
4. Imports Lucide via `<script src="https://unpkg.com/lucide@latest"></script>` if icons are needed
5. Has `background: var(--surface-base)` on `<body>` and `color: var(--content-primary)`
6. Uses only CSS custom properties from the token block — never raw hex values in component styles
7. Includes `<meta name="viewport" content="width=device-width, initial-scale=1">` for responsiveness
8. Ends with `<script>lucide.createIcons();</script>` if Lucide is used

**Never** include Tailwind CDN, React, or any build-time framework in output artifacts.

For **production code** (Next.js/React), read `tailwind.config.ts` to use the correct token class names instead of CSS variables.
