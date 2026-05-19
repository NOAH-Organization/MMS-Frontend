import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Barlow_Condensed } from "next/font/google";
import "./globals.css";

/**
 * RootLayout — applies global fonts and the dark-theme baseline.
 *
 * The three brand fonts are loaded via next/font (per the spec's font
 * registry §3.1) and bound to CSS variables. Tailwind picks them up via
 * the `var(--font-*)` references in tailwind.config.ts.
 *
 * No <Sidebar /> / <Topbar /> here — those live in the shell layout under
 * the `(shell)` route group, so reader routes can opt out of the chrome.
 */

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NOAH MMS",
  description:
    "NOAH MMS — Neutralize, Organize, Analyze, Harmonize. " +
    "An archival manga management system for NOAH personels.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} ${barlowCondensed.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
