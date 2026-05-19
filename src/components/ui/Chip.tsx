"use client";

import { cn } from "@/lib/utils";

/**
 * Chip — pill-shaped tappable label.
 *
 * Used for genre filters, tag selectors, and other multi-select scenarios.
 * `active` switches to the brand-red tinted state from the spec.
 */

export interface ChipProps {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

export function Chip({ children, active, onClick, className }: ChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center px-[10px] py-1 rounded-full",
        "font-sans font-medium text-[12px] tracking-[0.02em] uppercase",
        "border transition-colors duration-fast ease-out cursor-pointer",
        active
          ? "bg-brand-red-muted text-brand-red border-brand-red"
          : "bg-surface-elevated text-content-secondary border-stroke-subtle " +
            "hover:bg-surface-overlay hover:text-content-primary hover:border-stroke",
        className,
      )}
    >
      {children}
    </button>
  );
}
