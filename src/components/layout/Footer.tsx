/**
 * Footer — terminal-style row pinned to the bottom of the shell.
 *
 * Style mirrors the spec exactly: brand wordmark, build/copyright string,
 * a flexible spacer, then three documentation links. Mono throughout,
 * uppercase, low-contrast.
 */
export function Footer() {
  return (
    <footer
      className={
        "mt-auto px-8 py-6 " +
        "flex items-center gap-8 " +
        "border-t border-stroke-subtle " +
        "font-mono text-[11px] tracking-[0.05em] uppercase " +
        "text-content-muted"
      }
    >
      <span className="text-content-secondary">NOAH MMS</span>
      <span>© 2024 Kinetic Archive Systems v2.4.0</span>
      <span className="flex-1" />
      <a href="#" className="text-content-muted hover:text-content-primary uppercase">
        Documentation
      </a>
      <a href="#" className="text-content-muted hover:text-content-primary uppercase">
        Privacy Node
      </a>
      <a href="#" className="text-content-muted hover:text-content-primary uppercase">
        Server Status
      </a>
    </footer>
  );
}
