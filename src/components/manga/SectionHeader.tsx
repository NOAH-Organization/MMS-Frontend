import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * SectionHeader — signature 1px brand-red rectangle around a SHOUT-CASE
 * title and a lowercase mono subline. Used to demarcate every rail on
 * the home dashboard ("CONTINUE READING", "LATEST UPDATES", etc).
 *
 * The optional `action` link/button on the right is a "View All" affordance
 * — keep its label short and uppercase.
 */

export interface SectionHeaderProps {
  title: string;
  sub: string;
  actionLabel?: string;
  actionHref?: string;
  className?: string;
}

export function SectionHeader({
  title,
  sub,
  actionLabel,
  actionHref,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex items-end justify-between gap-6 px-4 py-[14px]",
        "border border-brand-red rounded-sm",
        className,
      )}
    >
      <div>
        <div className="font-display font-extrabold text-[30px] leading-none uppercase text-content-primary">
          {title}
        </div>
        <div className="mt-[6px] font-mono text-[11px] tracking-[0.04em] uppercase text-content-secondary">
          {sub}
        </div>
      </div>

      {actionLabel ? (
        <Link
          href={actionHref ?? "#"}
          className={
            "inline-flex items-center gap-[6px] " +
            "font-mono text-[11px] tracking-[0.04em] uppercase text-brand-red"
          }
        >
          {actionLabel}
          <ArrowRight size={14} strokeWidth={1.5} />
        </Link>
      ) : null}
    </div>
  );
}
