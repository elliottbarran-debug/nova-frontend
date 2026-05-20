/**
 * Atmospheric continuity layer.
 *
 * A pure-CSS, fixed background rendered once at the shell level.
 * Provides a subtle gradient horizon + grain so all sections share
 * the same ambient light — no per-section background work needed.
 *
 * Zero JS. Zero blur. Stays at z-0 behind all content.
 */
export function Atmosphere() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 bg-bg-base"
    >
      {/* Soft top-center glow — institutional, not flashy. */}
      <div
        className="absolute inset-x-0 top-0 h-[60vh] opacity-60"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgb(var(--color-bg-elevated) / 0.6), transparent 70%)",
        }}
      />

      {/* Hairline horizon line at the fold — subtle structural anchor. */}
      <div className="absolute inset-x-0 top-[55vh] h-px bg-border/40" />

      {/* Faint grain — disables on print and reduced motion contexts. */}
      <div className="absolute inset-0 surface-grain opacity-50 motion-reduce:hidden" />
    </div>
  );
}
