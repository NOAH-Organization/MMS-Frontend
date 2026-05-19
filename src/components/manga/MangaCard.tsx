import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Manga } from "@/lib/types";
import { ProcCover } from "./ProcCover";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { MonoTag } from "@/components/ui/MonoTag";

/**
 * MangaCard — the universal 2:3 cover-art card.
 *
 * Used in three layout modes that the rails on the home dashboard mix:
 *   - default      : status badge top-left, last-update + 2 genre tags.
 *   - showProgress : red progress bar at the bottom of the cover, mono
 *                    "CHAPTER X / Y" sub. Drives the Continue Reading rail.
 *   - showChBadge  : "CH. N" mono badge top-left in place of the status
 *                    badge. Drives the Latest Updates rail.
 *
 * `featured` adds the brand-red border + glow shadow — reserved for the
 * currently-active manga card on a page (used sparingly).
 *
 * Server component — the card itself wraps in `<Link>`, no client state.
 */

export interface MangaCardProps {
  manga: Manga;
  /** Wraps the card in a link. Defaults to `/manga/[id]`. */
  href?: string;
  showProgress?: boolean;
  showChBadge?: boolean;
  featured?: boolean;
  /** Override the auto-rendered top-left badge with an explicit slot. */
  badge?: React.ReactNode;
  className?: string;
}

export function MangaCard({
  manga,
  href,
  showProgress,
  showChBadge,
  featured,
  badge,
  className,
}: MangaCardProps) {
  const target = href ?? `/manga/${manga.id}`;

  // Top-left affordance ─ ch. badge > explicit slot > hot/status auto-default.
  const topLeftBadge =
    showChBadge ? (
      <div
        className={
          "px-2 py-[3px] rounded-sm " +
          "bg-black/70 border border-stroke " +
          "font-mono text-[10px] tracking-[0.04em] text-content-primary"
        }
      >
        CH. {manga.chapters}
      </div>
    ) : badge ? (
      badge
    ) : manga.hot ? (
      <StatusBadge status="hot">Hot</StatusBadge>
    ) : (
      <StatusBadge status={manga.status} />
    );

  // Sub copy below the title:
  //   - progress mode → "CHAPTER N / TOTAL"
  //   - default       → "lastUpdate" or "CH. N" fallback
  const subText =
    showProgress && manga.progress
      ? `CHAPTER ${Math.round(manga.chapters * manga.progress)} / ${manga.chapters}`
      : manga.lastUpdate ?? `CH. ${manga.chapters}`;

  return (
    <Link
      href={target}
      className={cn(
        "block bg-surface border border-stroke-subtle rounded-md overflow-hidden",
        "transition-all duration-fast ease-out cursor-pointer",
        "hover:-translate-y-[2px] hover:border-stroke-strong hover:shadow-md",
        featured && "border-brand-red shadow-brand",
        className,
      )}
    >
      {/* ── Cover ────────────────────────────────────────────── */}
      <div className="relative aspect-[2/3] overflow-hidden">
        <ProcCover hue={manga.coverHue} hue2={manga.coverHue2} title={manga.title} />
        {/* Top + bottom protection gradient over the cover */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.7) 100%)",
          }}
        />
        <div className="absolute top-2 left-2 z-[2]">{topLeftBadge}</div>
        {showProgress && manga.progress ? (
          <div
            aria-hidden
            className="absolute left-0 bottom-0 h-[3px] bg-brand-red z-[2]"
            style={{ width: `${manga.progress * 100}%` }}
          />
        ) : null}
      </div>

      {/* ── Meta ─────────────────────────────────────────────── */}
      <div className="px-3 pt-[10px] pb-3">
        <div
          className={
            "font-sans font-semibold text-[14px] leading-[1.3] text-content-primary " +
            "[display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical] overflow-hidden"
          }
        >
          {manga.title}
        </div>
        <div className="mt-1 font-mono text-[11px] tracking-[0.03em] text-content-muted">
          {subText}
        </div>

        {!showProgress && manga.genres.length > 0 ? (
          <div className="mt-[6px] flex flex-wrap gap-1">
            {manga.genres.slice(0, 2).map((g) => (
              <MonoTag key={g}>{g}</MonoTag>
            ))}
          </div>
        ) : null}
      </div>
    </Link>
  );
}
