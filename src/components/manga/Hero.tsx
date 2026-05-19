import Link from "next/link";
import type { Manga } from "@/lib/types";
import { ProcCover } from "./ProcCover";
import { MonoTag } from "@/components/ui/MonoTag";
import { Button } from "@/components/ui/Button";

/**
 * Hero — the full-bleed featured-title block at the top of the home dashboard.
 *
 * Layout: procedural cover on the right (bleeding under the scrim),
 * left-side scrim with genre tags → display title → synopsis →
 * Continue + Details CTAs. Carousel dots in the bottom-right are static
 * indicators in this kit (no actual carousel state yet — see roadmap).
 *
 * Server component — `Continue` is a real <Link> to the reader route,
 * computed from the manga's current progress.
 */

export interface HeroProps {
  manga: Manga;
}

export function Hero({ manga }: HeroProps) {
  // Last-read chapter as a 1-indexed integer (1 floor — never zero).
  const currentChapter = Math.max(
    1,
    Math.round((manga.chapters || 1) * (manga.progress ?? 0)),
  );

  return (
    <section
      className={
        "relative overflow-hidden rounded-lg " +
        "min-h-[360px] bg-surface mb-7"
      }
      aria-label="Featured title"
    >
      {/* Background cover ─────────────────────────────────── */}
      <div className="absolute inset-0">
        <ProcCover hue={manga.coverHue} hue2={manga.coverHue2} />
      </div>

      {/* Dual scrim — left-darken for legibility, bottom-darken to seat type. */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(13,13,13,0.95) 0%, rgba(13,13,13,0.7) 45%, rgba(13,13,13,0.1) 100%), " +
            "linear-gradient(180deg, rgba(13,13,13,0.4) 0%, rgba(13,13,13,0.9) 100%)",
        }}
      />

      {/* Body ─────────────────────────────────────────────── */}
      <div className="relative px-12 py-10 flex flex-col gap-[14px] max-w-[640px]">
        <div className="flex flex-wrap gap-[6px]">
          {manga.genres.map((g) => (
            <MonoTag key={g} variant="brand">
              {g}
            </MonoTag>
          ))}
        </div>

        <h1
          className={
            "font-display font-extrabold uppercase leading-none m-0 " +
            "text-content-primary text-balance"
          }
          style={{
            fontSize: "clamp(48px, 6vw, 72px)",
            letterSpacing: "-0.02em",
          }}
        >
          {manga.title}
        </h1>

        <p className="m-0 font-sans text-[16px] leading-[1.5] text-content-secondary max-w-[480px]">
          {manga.synopsis}
        </p>

        <div className="mt-2 flex gap-3">
          <Link href={`/read/${manga.id}/${currentChapter}`}>
            <Button variant="primary" size="lg">
              Continue Chapter {currentChapter}
            </Button>
          </Link>
          <Link href={`/manga/${manga.id}`}>
            <Button variant="subtle" size="lg">
              Details
            </Button>
          </Link>
        </div>
      </div>

      {/* Carousel dots (decorative — kit) */}
      <div
        aria-hidden
        className="absolute right-6 bottom-6 flex gap-[6px]"
      >
        <span className="w-[6px] h-[6px] rounded-full bg-brand-red" />
        <span className="w-[6px] h-[6px] rounded-full bg-surface-overlay" />
        <span className="w-[6px] h-[6px] rounded-full bg-surface-overlay" />
        <span className="w-[6px] h-[6px] rounded-full bg-surface-overlay" />
        <span className="w-[6px] h-[6px] rounded-full bg-surface-overlay" />
      </div>
    </section>
  );
}
