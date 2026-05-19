/**
 * ProcCover — procedural manga cover.
 *
 * Real artwork is out of scope for this kit; we generate a flat
 * geometric cover from two HSL hues stored on each `Manga` record.
 * Renders three layers:
 *   1. A two-stop radial gradient (matches the spec's "deep colour wash")
 *   2. A soft glowing disc to sell the cover-art feel
 *   3. A bottom protection gradient so the title-overlay always reads
 *
 * Server component — purely presentational.
 */

export interface ProcCoverProps {
  hue: number;
  hue2: number;
  /** Title overlay drawn into the cover. Omit for hero (which uses its own type). */
  title?: string;
  className?: string;
}

export function ProcCover({ hue, hue2, title, className }: ProcCoverProps) {
  const wash =
    `radial-gradient(120% 90% at 30% 20%, ` +
    `hsl(${hue}, 60%, 22%) 0%, ` +
    `hsl(${hue}, 70%, 8%) 50%, ` +
    `hsl(${hue2}, 60%, 6%) 100%)`;

  const glow =
    `radial-gradient(circle, hsla(${hue}, 80%, 60%, 0.45) 0%, hsla(${hue}, 80%, 60%, 0) 70%)`;

  return (
    <div
      className={"absolute inset-0 bg-cover bg-center " + (className ?? "")}
      style={{ background: wash }}
    >
      {/* Glow disc */}
      <div
        aria-hidden
        className="absolute"
        style={{
          top: "15%",
          right: "10%",
          width: "36%",
          aspectRatio: "1",
          borderRadius: "9999px",
          background: glow,
          filter: "blur(8px)",
        }}
      />
      {/* Protection gradient at the bottom for title legibility */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.85) 100%)",
        }}
      />
      {title ? (
        <div
          className={
            "absolute inset-x-[10px] bottom-[10px] " +
            "font-display font-extrabold text-[13px] uppercase " +
            "leading-[1.05] text-white/85"
          }
          style={{ letterSpacing: "-0.01em" }}
        >
          {title}
        </div>
      ) : null}
    </div>
  );
}
