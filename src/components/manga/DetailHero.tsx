"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, BookmarkPlus, Check, Heart, Pencil } from "lucide-react";

import type { Manga } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { MonoTag } from "@/components/ui/MonoTag";
import { Rating } from "@/components/ui/Rating";
import { ProcCover } from "./ProcCover";

/**
 * DetailHero — top block of the manga detail page.
 *
 * Owns the "in library" + "favorite" toggles (this is the only client-side
 * state on the detail page; the rest is server-rendered). Keeps the route
 * page.tsx as a clean server component.
 */
export interface DetailHeroProps {
  manga: Manga;
}

export function DetailHero({ manga }: DetailHeroProps) {
  const [inLibrary, setInLibrary] = useState(false);
  const [favorite, setFavorite] = useState(false);

  return (
    <header className="relative grid grid-cols-[280px_1fr] gap-8 pt-12 pb-8">
      {/* Cover ───────────────────────────────────────────── */}
      <div className="relative w-[280px] aspect-[2/3] rounded-lg overflow-hidden border border-stroke">
        <ProcCover hue={manga.coverHue} hue2={manga.coverHue2} title={manga.title} />
      </div>

      {/* Meta ────────────────────────────────────────────── */}
      <div className="flex flex-col gap-3 pt-4">
        <div className="flex items-center gap-3">
          <StatusBadge status={manga.status}>
            {manga.status === "ongoing" ? "Ongoing" : "Completed"}
          </StatusBadge>
          <Rating value={manga.rating} />
        </div>

        <h1
          className={
            "font-display font-extrabold uppercase " +
            "text-[56px] leading-[1.05] m-0 text-content-primary"
          }
          style={{ letterSpacing: "-0.01em" }}
        >
          {manga.title}
        </h1>

        <div className="flex flex-wrap gap-2">
          {manga.genres.map((g) => (
            <MonoTag key={g} variant="outline">{g}</MonoTag>
          ))}
        </div>

        <div className="flex gap-[14px] text-content-secondary text-[14px]">
          <span>
            <Pencil size={14} strokeWidth={1.5} className="inline text-content-muted mr-[6px] -translate-y-[2px]" />
            {manga.author}
          </span>
          <span>
            <Pencil size={14} strokeWidth={1.5} className="inline text-content-muted mr-[6px] -translate-y-[2px]" />
            {manga.illustrator}
          </span>
        </div>

        <div className="flex gap-3 mt-[6px]">
          <Link href={`/read/${manga.id}/1`}>
            <Button variant="primary" size="lg">
              <BookOpen size={16} strokeWidth={1.5} />
              Read Chapter 1
            </Button>
          </Link>
          <Button
            variant="subtle"
            size="lg"
            onClick={() => setInLibrary((v) => !v)}
            aria-pressed={inLibrary}
          >
            {inLibrary
              ? <><Check size={16} strokeWidth={1.5} /> In Library</>
              : <><BookmarkPlus size={16} strokeWidth={1.5} /> Add to Library</>}
          </Button>
          <Button
            variant={favorite ? "primary" : "subtle"}
            size="lg"
            onClick={() => setFavorite((v) => !v)}
            aria-pressed={favorite}
            aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
          >
            <Heart
              size={16}
              strokeWidth={1.5}
              fill={favorite ? "currentColor" : "none"}
            />
          </Button>
        </div>
      </div>
    </header>
  );
}
