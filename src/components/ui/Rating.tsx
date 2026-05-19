import { Star } from "lucide-react";

/**
 * Rating — small inline star + numeric score.
 *
 * Per spec, ratings are *the only* place outside primary CTAs where
 * brand red appears as foreground on the page. The star is filled, not
 * outlined, to match the signature treatment in the Figma frames.
 */

export interface RatingProps {
  /** 0..5 numeric score. Rendered to one decimal place. */
  value: number;
  className?: string;
}

export function Rating({ value, className }: RatingProps) {
  return (
    <span
      className={
        "inline-flex items-center gap-[6px] font-mono text-[14px] text-content-primary " +
        (className ?? "")
      }
    >
      <Star size={14} className="text-brand-red" fill="currentColor" strokeWidth={1.5} />
      {value.toFixed(1)}
    </span>
  );
}
