import { cn } from "@/lib/utils";
import type { MangaStatus } from "@/lib/types";

/**
 * StatusBadge — small uppercase chip used on manga covers and detail headers.
 *
 * Supports the four canonical title states plus `hot` (trending overlay).
 * Colours come straight from the semantic palette — they never compete
 * with brand red except for the `hot` variant which deliberately *uses*
 * brand red to signal trending content (per the spec).
 */

type Tone = MangaStatus | "hot";

const tones: Record<Tone, string> = {
  ongoing:   "bg-info text-white",
  completed: "bg-success text-white",
  hiatus:    "bg-warning text-content-inverse",
  cancelled: "bg-error text-white",
  hot:       "bg-brand-red text-content-inverse",
};

export interface StatusBadgeProps {
  status: Tone;
  children?: React.ReactNode;
  className?: string;
}

export function StatusBadge({ status, children, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-[2px] rounded-sm",
        "font-sans font-medium text-[10px] tracking-[0.02em] uppercase",
        tones[status],
        className,
      )}
    >
      {children ?? status}
    </span>
  );
}
