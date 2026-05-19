"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Maximize2, Settings as SettingsIcon, X,
  BookOpen, Bookmark, MessageSquare, UsersRound,
  Upload, Save, ChevronDown,
  ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight,
} from "lucide-react";

import type { Manga } from "@/lib/types";
import { cn, pad } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

/**
 * ReaderShell — full-bleed in-browser chapter reader.
 *
 * Owns all reader-local state: current page, reading mode (long_strip vs
 * single_p), fit options. Pure-black background per the spec — no surface
 * tones, no chrome bleed-through, just chapter art and HUD.
 *
 * Real page artwork is out of scope; the canvas renders the procedural
 * panel-grid placeholder from the static prototype. Drop a real renderer
 * in `<ReaderCanvas />` when image delivery is wired up.
 *
 * Routing: `/read/[id]/[chapter]`. The exit button returns to the manga
 * detail page (`/manga/[id]`).
 */

type Mode = "long_strip" | "single_p";
type Fit  = "fit_width" | "fit_height" | "original";

export interface ReaderShellProps {
  manga: Manga;
  chapter: number;
  totalPages?: number;
}

export function ReaderShell({ manga, chapter, totalPages = 48 }: ReaderShellProps) {
  const [page, setPage] = useState(1);
  const [mode, setMode] = useState<Mode>("long_strip");
  const [fit,  setFit]  = useState<Fit>("fit_width");

  const goto = (delta: number) =>
    setPage((p) => Math.min(totalPages, Math.max(1, p + delta)));

  // Cycle through fit options when the dropdown tile is clicked.
  const cycleFit = () =>
    setFit((f) =>
      f === "fit_width" ? "fit_height" : f === "fit_height" ? "original" : "fit_width",
    );

  // How many placeholder pages to draw — long-strip stacks 3 for visual rhythm.
  const placeholderCount = mode === "long_strip" ? 3 : 1;
  const placeholderPages = useMemo(
    () => Array.from({ length: placeholderCount }, (_, i) => i),
    [placeholderCount],
  );

  return (
    <div className="bg-black min-h-screen flex flex-col">
      {/* ── Top bar ─────────────────────────────────────────── */}
      <header
        className={
          "sticky top-0 z-[100] h-16 px-6 flex items-center gap-6 " +
          "bg-black/85 backdrop-blur-sm border-b border-stroke-subtle"
        }
      >
        <span className="font-mono font-bold text-[14px] tracking-[0.06em] text-brand-red">
          KINETIC_ARCHIVE
        </span>
        <span aria-hidden className="w-px h-5 bg-stroke" />
        <nav className="flex gap-6">
          <a className="font-mono text-[12px] tracking-[0.05em] uppercase text-content-secondary px-2 py-1 rounded-sm">
            Library
          </a>
          <a className="font-mono text-[12px] tracking-[0.05em] uppercase text-brand-red px-2 py-1 rounded-sm border border-brand-red">
            History
          </a>
        </nav>

        {/* Breadcrumb capsule — outlined in brand red, signature reader move */}
        <div
          className={
            "ml-auto rounded-sm border border-brand-red px-[14px] py-[6px] " +
            "flex items-center gap-[14px] font-mono text-[11px] tracking-[0.04em]"
          }
        >
          <span className="text-content-primary">{manga.title.toUpperCase()}</span>
          <span className="text-content-muted">/</span>
          <span className="text-brand-red">CH. {chapter}: THE VOID</span>
          <span className="text-content-muted">/</span>
          <span className="text-content-secondary">Void Scans</span>
        </div>

        <IconButton label="Fullscreen"><Maximize2 size={18} strokeWidth={1.5} /></IconButton>
        <IconButton label="Settings"><SettingsIcon size={18} strokeWidth={1.5} /></IconButton>
        <Link href={`/manga/${manga.id}`} aria-label="Exit reader">
          <IconButton label="Exit reader"><X size={18} strokeWidth={1.5} /></IconButton>
        </Link>
      </header>

      {/* ── Body ────────────────────────────────────────────── */}
      <div className="flex flex-1 min-h-0">
        {/* Sidebar ───────────────────────────────────────────── */}
        <aside
          className={
            "w-[260px] shrink-0 px-5 py-5 " +
            "flex flex-col gap-4 bg-black border-r border-stroke-subtle"
          }
        >
          {/* Chapter title block */}
          <div className="flex flex-col gap-1">
            <span className="font-mono text-[11px] tracking-[0.06em] uppercase text-content-muted">
              SECTION_ID
            </span>
            <span className="font-mono text-[14px] tracking-[0.06em] text-brand-red">
              CHAPTER_{pad(chapter)}
            </span>
            <span className="font-mono text-[13px] tracking-[0.05em] text-content-primary">
              THE_VOID
            </span>
          </div>
          <span className="font-mono text-[11px] tracking-[0.05em] text-content-muted">
            P. {page} / {totalPages}
          </span>

          <ReaderNavTile active icon={<BookOpen size={16} strokeWidth={1.5} />} label="CHAPTER" />
          <ReaderNavTile      icon={<Bookmark size={16} strokeWidth={1.5} />}    label="BOOKMARKS" />
          <ReaderNavTile      icon={<MessageSquare size={16} strokeWidth={1.5} />} label="COMMENTS" />
          <ReaderNavTile      icon={<UsersRound size={16} strokeWidth={1.5} />}  label="GROUP" />

          {/* Reading mode toggle */}
          <div className="mt-2">
            <div className="font-mono text-[11px] tracking-[0.06em] uppercase text-content-muted mb-[6px]">
              READING_MODE
            </div>
            <div className="flex gap-2">
              <ModeButton active={mode === "long_strip"} onClick={() => setMode("long_strip")}>LONG_STRIP</ModeButton>
              <ModeButton active={mode === "single_p"}   onClick={() => setMode("single_p")}>SINGLE_P</ModeButton>
            </div>
          </div>

          {/* Fit option (cycles on click) */}
          <div>
            <div className="font-mono text-[11px] tracking-[0.06em] uppercase text-content-muted mb-[6px]">
              FIT_OPTIONS
            </div>
            <button
              type="button"
              onClick={cycleFit}
              className={
                "w-full h-10 px-3 rounded-md " +
                "bg-surface-overlay border border-stroke " +
                "flex items-center justify-between " +
                "font-mono text-[12px] tracking-[0.04em] uppercase text-content-primary"
              }
            >
              {fit.toUpperCase()}
              <ChevronDown size={14} strokeWidth={1.5} />
            </button>
          </div>

          {/* Uploader strip + save progress */}
          <div
            className={
              "bg-surface-subtle border border-stroke-subtle rounded-md " +
              "p-3 flex flex-col gap-2"
            }
          >
            <div className="flex items-center gap-[10px]">
              <span
                className={
                  "w-7 h-7 rounded-sm bg-brand-red " +
                  "inline-flex items-center justify-center text-content-inverse"
                }
              >
                <Upload size={14} strokeWidth={1.5} />
              </span>
              <div>
                <div className="font-mono text-[10px] tracking-[0.06em] uppercase text-content-muted">
                  UPLOADED_BY
                </div>
                <div className="font-mono text-[12px] tracking-[0.05em] text-content-primary">
                  VOID_SCANS
                </div>
              </div>
            </div>
            <Button
              variant="subtle"
              className="w-full h-9 font-mono text-[11px] tracking-[0.04em] uppercase"
            >
              <Save size={14} strokeWidth={1.5} /> Save_Progress
            </Button>
          </div>
        </aside>

        {/* Canvas ────────────────────────────────────────────── */}
        <main
          className={
            "flex-1 min-w-0 overflow-y-auto relative " +
            "flex flex-col items-center pt-8 px-6 pb-24"
          }
        >
          {placeholderPages.map((i) => (
            <PagePlaceholder
              key={i}
              pageNumber={page + i}
              totalPages={totalPages}
            />
          ))}
        </main>
      </div>

      {/* ── Floating page controls ───────────────────────────── */}
      <div
        className={
          "fixed bottom-6 left-1/2 -translate-x-1/2 z-50 " +
          "flex items-center gap-1 p-[6px] rounded-full " +
          "bg-black/85 backdrop-blur-sm border border-stroke"
        }
      >
        <ControlButton label="First page" onClick={() => setPage(1)}><ChevronsLeft size={16} strokeWidth={1.5} /></ControlButton>
        <ControlButton label="Previous"   onClick={() => goto(-1)}><ChevronLeft size={16} strokeWidth={1.5} /></ControlButton>
        <span className="px-[14px] font-mono text-[13px] tracking-[0.06em] text-content-primary">
          {pad(page)} <span className="text-content-muted">/ {totalPages}</span>
        </span>
        <ControlButton label="Next"       onClick={() => goto(+1)}><ChevronRight size={16} strokeWidth={1.5} /></ControlButton>
        <ControlButton label="Last page"  onClick={() => setPage(totalPages)}><ChevronsRight size={16} strokeWidth={1.5} /></ControlButton>
      </div>
    </div>
  );
}

// ── Local helpers ───────────────────────────────────────────────────

function IconButton({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={
        "w-10 h-10 rounded-md inline-flex items-center justify-center " +
        "text-content-secondary hover:text-content-primary " +
        "hover:bg-surface-overlay transition-colors duration-fast ease-out"
      }
    >
      {children}
    </button>
  );
}

function ReaderNavTile({
  active, icon, label,
}: { active?: boolean; icon: React.ReactNode; label: string }) {
  return (
    <button
      type="button"
      className={cn(
        "flex items-center gap-3 h-10 px-3 rounded-md",
        "font-mono text-[12px] tracking-[0.04em] uppercase",
        "transition-colors duration-fast ease-out border",
        active
          ? "bg-brand-red/10 text-brand-red border-brand-red"
          : "border-transparent text-content-secondary hover:bg-surface-subtle hover:text-content-primary",
      )}
    >
      {icon}
      {label}
    </button>
  );
}

function ModeButton({
  active, onClick, children,
}: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "h-9 px-[10px] rounded-md font-mono text-[11px] tracking-[0.04em]",
        "transition-colors duration-fast ease-out",
        active
          ? "bg-brand-red text-content-inverse"
          : "bg-surface-overlay text-content-primary hover:bg-surface-elevated",
      )}
    >
      {children}
    </button>
  );
}

function ControlButton({
  label, onClick, children,
}: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={
        "w-9 h-9 rounded-full inline-flex items-center justify-center " +
        "text-content-primary hover:bg-surface-overlay"
      }
    >
      {children}
    </button>
  );
}

function PagePlaceholder({ pageNumber, totalPages }: { pageNumber: number; totalPages: number }) {
  return (
    <div
      className="w-[min(720px,100%)] aspect-[2/3] mb-4 relative overflow-hidden bg-[#1a1a1a] border border-[#2a2a2a]"
    >
      {/* Panel grid — fake page composition */}
      <div className="absolute inset-3 grid grid-cols-2 grid-rows-3 gap-[10px]">
        <div className="col-span-2 bg-gradient-to-br from-[#222] to-[#0d0d0d] border border-[#2a2a2a]" />
        <div className="bg-gradient-to-br from-[#222] to-[#0d0d0d] border border-[#2a2a2a]" />
        <div className="bg-gradient-to-br from-[#222] to-[#0d0d0d] border border-[#2a2a2a]" />
        <div className="col-span-2 bg-gradient-to-br from-[#222] to-[#0d0d0d] border border-[#2a2a2a]" />
      </div>
      <div
        className={
          "absolute bottom-2 right-3 font-mono text-[10px] tracking-[0.06em] " +
          "text-[#555]"
        }
      >
        P. {pageNumber} / {totalPages}
      </div>
    </div>
  );
}
