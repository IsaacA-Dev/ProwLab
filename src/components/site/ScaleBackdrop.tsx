/** Fondo de escamas y halos de la landing. Es SVG/CSS, sin texturas raster. */
export function ScaleBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-obsidian"
    >
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <pattern id="landing-scales" width="96" height="48" patternUnits="userSpaceOnUse">
            <g fill="none" strokeWidth="1">
              <path
                d="M-24 0A24 24 0 0 0 24 0M24 0A24 24 0 0 0 72 0M72 0A24 24 0 0 0 120 0"
                stroke="#00dc82"
                strokeOpacity="0.055"
              />
              <path
                d="M0 24A24 24 0 0 0 48 24M48 24A24 24 0 0 0 96 24M96 24A24 24 0 0 0 144 24"
                stroke="#a855f7"
                strokeOpacity="0.032"
              />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#landing-scales)" />
      </svg>

      <div className="absolute -top-40 left-[8%] size-[34rem] rounded-full bg-neon-mint/[0.06] blur-[150px]" />
      <div className="absolute top-[35%] right-[-8%] size-[32rem] rounded-full bg-ultraviolet/[0.07] blur-[170px]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-obsidian/30 to-obsidian" />
    </div>
  )
}
