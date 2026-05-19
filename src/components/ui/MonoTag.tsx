import { cn } from "@/lib/utils";

/**
 * MonoTag — the signature label primitive.
 *
 * Mono labels are everywhere in NOAH MMS — genre chips, technical metadata,
 * footer rows, sidebar nav. The default rendering is a quiet grey pill;
 * `brand` (loud red) and `outline` (transparent with a border) cover the
 * two emphasis levels we use elsewhere.
 *
 * The "all caps + JetBrains Mono + 10px" treatment is the strongest
 * tonal signal in the design language — touch it carefully.
 */

type Variant = "default" | "brand" | "outline";

const variants: Record<Variant, string> = {
  default: "bg-[#353534]/60 text-content-secondary",
  brand:   "bg-brand-red text-content-inverse font-bold",
  outline: "bg-transparent border border-stroke text-content-secondary",
};

export interface MonoTagProps {
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
}

export function MonoTag({ children, variant = "default", className }: MonoTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-[3px] rounded-sm",
        "font-mono text-[10px] tracking-[0.04em] uppercase",
        variants[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
