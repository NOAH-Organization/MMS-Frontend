"use client";

import { useState } from "react";
import { Search, Bell, ChevronDown } from "lucide-react";

/**
 * Topbar — sticky frosted-glass header, 64px.
 *
 * Holds:
 *   - Global archive scanner (search field, placeholder lifted from the spec).
 *   - Notification bell with the red unread-dot indicator.
 *   - Language pill (English-only in the initial release; multi-locale per §2.3
 *     is structurally supported but not exposed in the UI yet).
 *   - User avatar — gradient placeholder until uploads are wired in.
 *
 * The `backdrop-blur-xl` + `bg-surface/85` here is the *only* large-area
 * blur in the chrome (per the README). Don't add more.
 */

export function Topbar() {
  // Local-only state — the real search wiring lands when /search exists.
  const [query, setQuery] = useState("");

  return (
    <header
      className={
        "sticky top-0 z-[100] h-topbar px-8 " +
        "flex items-center gap-6 " +
        "bg-[rgba(23,23,23,0.85)] backdrop-blur-xl " +
        "border-b border-white/5"
      }
    >
      {/* Scanner ─────────────────────────────────────────────── */}
      <div
        className={
          "flex-1 max-w-[640px] h-10 px-[14px] " +
          "flex items-center gap-[10px] " +
          "bg-[#1C1B1B] border border-stroke-subtle rounded-md"
        }
      >
        <Search size={14} className="text-content-muted shrink-0" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Scan archives for titles, authors, or IDs…"
          className={
            "flex-1 bg-transparent border-0 outline-0 " +
            "font-sans text-[14px] text-content-primary " +
            "placeholder:text-content-muted"
          }
          aria-label="Scan archives"
        />
      </div>

      {/* Bell ────────────────────────────────────────────────── */}
      <div className="relative">
        <button
          type="button"
          aria-label="Notifications"
          className={
            "w-10 h-10 rounded-md inline-flex items-center justify-center " +
            "text-content-secondary hover:text-content-primary " +
            "hover:bg-surface-overlay transition-colors duration-fast ease-out"
          }
        >
          <Bell size={20} strokeWidth={1.5} />
        </button>
        {/* Unread indicator */}
        <span
          aria-hidden
          className={
            "absolute top-[6px] right-[6px] " +
            "w-2 h-2 rounded-full bg-brand-red border-2 border-[#171717]"
          }
        />
      </div>

      {/* Language pill ───────────────────────────────────────── */}
      <button
        type="button"
        className={
          "h-9 px-3 rounded-md inline-flex items-center gap-2 " +
          "bg-surface-elevated text-content-primary " +
          "font-mono text-[11px] tracking-[0.05em]"
        }
        aria-label="Change language"
      >
        <span
          aria-hidden
          className="block w-4 h-3 rounded-[1px]"
          style={{
            background:
              "linear-gradient(180deg, #012169 33%, #fff 33% 66%, #c8102e 66%)",
          }}
        />
        EN
        <ChevronDown size={12} />
      </button>

      {/* Avatar ──────────────────────────────────────────────── */}
      <div
        aria-label="Account"
        role="button"
        tabIndex={0}
        className={
          "w-9 h-9 rounded-full border border-stroke-strong " +
          "bg-gradient-to-br from-[#4a3a2e] to-[#2c2118] cursor-pointer"
        }
      />
    </header>
  );
}
