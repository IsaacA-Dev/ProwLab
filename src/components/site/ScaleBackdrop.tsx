/** Fondo mate con la retícula matemática de escamas. Sin rásters ni halos. */
export function ScaleBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-obsidian"
    >
      <svg
        className="texture-scales absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <pattern id="landing-scales" width="96" height="48" patternUnits="userSpaceOnUse">
            <g
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              style={{ color: 'var(--texture-ink, rgba(244, 246, 248, 0.028))' }}
            >
              <path d="M-24 0A24 24 0 0 0 24 0M24 0A24 24 0 0 0 72 0M72 0A24 24 0 0 0 120 0M0 24A24 24 0 0 0 48 24M48 24A24 24 0 0 0 96 24M96 24A24 24 0 0 0 144 24" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#landing-scales)" />
      </svg>
    </div>
  )
}
