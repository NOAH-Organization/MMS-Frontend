import type { Config } from "tailwindcss";

/**
 * NOAH MMS — Tailwind config
 * Canonical source: docs/DESIGN_GUIDELINE.md §13.
 * Theme: dark-only (initial release).
 */
const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Brand ────────────────────────────────────────────────
        brand: {
          red: "#D42B2B",
          "red-hover": "#B82222",
          "red-active": "#9C1C1C",
          "red-muted": "#3D1010",
          "red-subtle": "#2A0A0A",
          black: "#0D0D0D",
        },
        // ── Surface (background) scale ───────────────────────────
        surface: {
          DEFAULT: "#161616",
          base: "#0D0D0D",
          subtle: "#1A1A1A",
          elevated: "#222222",
          overlay: "#2C2C2C",
        },
        // ── Stroke (border) ──────────────────────────────────────
        stroke: {
          DEFAULT: "#333333",
          subtle: "#222222",
          strong: "#505050",
          brand: "#D42B2B",
        },
        // ── Content (text) ───────────────────────────────────────
        content: {
          primary: "#F2F2F2",
          secondary: "#A3A3A3",
          muted: "#666666",
          inverse: "#0D0D0D",
          brand: "#D42B2B",
          "brand-hover": "#E85555",
        },
        // ── Semantic ─────────────────────────────────────────────
        success: { DEFAULT: "#22C55E", bg: "#0F2A1A" },
        warning: { DEFAULT: "#F59E0B", bg: "#2A1E08" },
        error:   { DEFAULT: "#EF4444", bg: "#2A0F0F" },
        info:    { DEFAULT: "#3B82F6", bg: "#0D1A2A" },
      },
      fontFamily: {
        display: ["var(--font-display)", "Arial Narrow", "sans-serif"],
        sans:    ["var(--font-sans)", "Helvetica Neue", "Arial", "sans-serif"],
        mono:    ["var(--font-mono)", "Fira Code", "Courier New", "monospace"],
      },
      fontSize: {
        // [fontSize, { lineHeight, letterSpacing }]
        "display-2xl": ["4.5rem", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-xl":  ["3.5rem", { lineHeight: "1.1",  letterSpacing: "-0.01em" }],
        "display-lg":  ["2.5rem", { lineHeight: "1.15", letterSpacing: "0" }],
        "heading-xl":  ["2rem",     { lineHeight: "1.2" }],
        "heading-lg":  ["1.5rem",   { lineHeight: "1.25" }],
        "heading-md":  ["1.25rem",  { lineHeight: "1.3" }],
        "heading-sm":  ["1rem",     { lineHeight: "1.4" }],
        "body-lg":     ["1rem",     { lineHeight: "1.625" }],
        "body-md":     ["0.875rem", { lineHeight: "1.6" }],
        "body-sm":     ["0.75rem",  { lineHeight: "1.5" }],
        "label-lg":    ["0.875rem", { lineHeight: "1.25", letterSpacing: "0.01em" }],
        "label-sm":    ["0.75rem",  { lineHeight: "1.2",  letterSpacing: "0.02em" }],
        "mono":        ["0.8125rem", { lineHeight: "1.5" }],
      },
      borderRadius: {
        xs: "2px",
        sm: "4px",
        md: "8px",
        lg: "12px",
        xl: "16px",
        "2xl": "24px",
      },
      boxShadow: {
        sm:    "0 1px 3px rgba(0,0,0,0.5)",
        md:    "0 4px 12px rgba(0,0,0,0.6)",
        lg:    "0 8px 24px rgba(0,0,0,0.7)",
        xl:    "0 16px 48px rgba(0,0,0,0.8)",
        brand: "0 0 16px rgba(212,43,43,0.35)",
      },
      spacing: {
        // Layout dimensions (named, not part of the 4px scale)
        sidebar: "280px",
        "sidebar-collapsed": "64px",
        topbar: "64px",
        "topbar-mobile": "56px",
        "bottom-nav": "60px",
      },
      maxWidth: {
        content: "1440px",
      },
      transitionTimingFunction: {
        enter: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
      transitionDuration: {
        fast: "150ms",
        base: "200ms",
        slow: "250ms",
      },
    },
  },
  plugins: [],
};

export default config;
