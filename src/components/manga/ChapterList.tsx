import Link from "next/link";
import { Filter, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Chapter } from "@/lib/types";

/**
 * ChapterList — grouped chapter list for a manga detail page.
 *
 * Chapters are bucketed by volume (`v`). The "latest" bucket is rendered
 * first, then numeric volumes in descending order. Each row links to the
 * reader at `/read/[manga]/[chapter]`.
 *
 * Filter / sort buttons render but their popovers are out of scope for the
 * initial release — they target post-launch enhancements per REQUIREMENTS §1.1.3.
 */

export interface ChapterListProps {
  mangaId: string;
  chapters: Chapter[];
}

function groupByVolume(chapters: Chapter[]): Map<number | "latest", Chapter[]> {
  const groups = new Map<number | "latest", Chapter[]>();
  for (const c of chapters) {
    const bucket = groups.get(c.v) ?? [];
    bucket.push(c);
    groups.set(c.v, bucket);
  }
  return groups;
}

function volumeLabel(v: number | "latest") {
  return v === "latest" ? "Latest Updates" : `Volume ${v}`;
}

/** Sort volume keys: "latest" first, then numbers in descending order. */
function sortVolumes(keys: Array<number | "latest">): Array<number | "latest"> {
  return [...keys].sort((a, b) => {
    if (a === "latest") return -1;
    if (b === "latest") return 1;
    return (b as number) - (a as number);
  });
}

export function ChapterList({ mangaId, chapters }: ChapterListProps) {
  const groups = groupByVolume(chapters);
  const volumes = sortVolumes(Array.from(groups.keys()));

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display font-bold text-[28px] uppercase m-0">
          Chapters
        </h2>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Filter chapters"
            className={
              "w-10 h-10 rounded-md inline-flex items-center justify-center " +
              "text-content-secondary hover:text-content-primary " +
              "hover:bg-surface-overlay transition-colors duration-fast ease-out"
            }
          >
            <Filter size={18} strokeWidth={1.5} />
          </button>
          <button
            type="button"
            aria-label="Sort chapters"
            className={
              "w-10 h-10 rounded-md inline-flex items-center justify-center " +
              "text-content-secondary hover:text-content-primary " +
              "hover:bg-surface-overlay transition-colors duration-fast ease-out"
            }
          >
            <SlidersHorizontal size={18} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {volumes.map((v) => (
        <section key={String(v)}>
          <VolumeDivider label={volumeLabel(v)} />
          <div className="flex flex-col gap-2">
            {groups.get(v)!.map((c) => (
              <ChapterRow key={c.n} mangaId={mangaId} chapter={c} />
            ))}
          </div>
        </section>
      ))}

      <div className="text-center mt-6">
        <Button variant="ghost" className="font-mono text-[11px] tracking-[0.06em] uppercase">
          Load Archived Volumes
        </Button>
      </div>
    </div>
  );
}

function VolumeDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-[14px] mt-6 mb-3 text-content-secondary">
      <div className="flex-1 h-px bg-stroke-subtle" />
      <span className="font-mono text-[11px] tracking-[0.1em] uppercase text-content-secondary">
        {label}
      </span>
      <div className="flex-1 h-px bg-stroke-subtle" />
    </div>
  );
}

function ChapterRow({ mangaId, chapter }: { mangaId: string; chapter: Chapter }) {
  return (
    <Link
      href={`/read/${mangaId}/${chapter.n}`}
      className={
        "grid grid-cols-[36px_1fr_auto_auto] gap-4 items-center " +
        "px-[18px] py-[14px] rounded-md " +
        "bg-surface border border-stroke-subtle " +
        "hover:bg-surface-subtle hover:border-stroke " +
        "transition-colors duration-fast ease-out cursor-pointer"
      }
    >
      <span
        aria-label="English"
        title="English"
        className="w-[22px] h-4 rounded-[2px] border border-[#333] block"
        style={{
          background:
            "linear-gradient(180deg, #012169 33%, #fff 33% 66%, #c8102e 66%)",
        }}
      />
      <div className="flex flex-col gap-[2px]">
        <span className="font-sans font-semibold text-[15px] text-content-primary">
          Chapter {chapter.n}
        </span>
        <span className="font-mono text-[11px] text-content-muted">
          {chapter.sub}
        </span>
      </div>
      <div className="flex items-center gap-2 font-mono text-[12px] text-content-secondary">
        <span
          aria-hidden
          className={
            "w-[6px] h-[6px] rounded-full " +
            (chapter.dot === "gray" ? "bg-content-muted" : "bg-brand-red")
          }
        />
        {chapter.group}
      </div>
      <div className="font-mono text-[11px] tracking-[0.05em] text-content-muted">
        {chapter.date}
      </div>
    </Link>
  );
}
