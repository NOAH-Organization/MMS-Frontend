import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Button — the canonical CTA primitive.
 *
 * Variants:
 *   - primary   : brand-red fill, white type, signature red shadow. The hero CTA.
 *   - secondary : brand-red 1px border on transparent. Used alongside primary.
 *   - subtle    : surface-overlay fill. Neutral companion buttons.
 *   - ghost     : transparent fill, no border. Lowest-emphasis affordance.
 *
 * Sizes: `md` (40px, default) / `lg` (48px, hero scale).
 */

type Variant = "primary" | "secondary" | "subtle" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap " +
  "rounded-md font-sans font-medium tracking-[0.01em] " +
  "transition-colors duration-fast ease-out active:translate-y-[0.5px] " +
  "disabled:opacity-50 disabled:pointer-events-none";

const sizes: Record<Size, string> = {
  md: "h-10 px-[18px] text-[14px]",
  lg: "h-12 px-6 text-[14px]",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-red text-content-inverse shadow-brand " +
    "hover:bg-brand-red-hover active:bg-brand-red-active",
  secondary:
    "bg-transparent text-brand-red border border-brand-red " +
    "hover:bg-brand-red-subtle",
  subtle:
    "bg-surface-overlay text-content-primary hover:bg-surface-elevated",
  ghost:
    "bg-transparent text-content-primary hover:bg-surface-overlay",
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button({ variant = "primary", size = "md", className, ...rest }, ref) {
    return (
      <button
        ref={ref}
        className={cn(base, sizes[size], variants[variant], className)}
        {...rest}
      />
    );
  },
);
