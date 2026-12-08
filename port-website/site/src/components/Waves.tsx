import { filledWave, waveLine } from '../waves'

const W = 1440

/** The popover header's swells at page scale, rolling along the bottom of the hero and breaking
 * onto the page. */
export function HeroWaves() {
  const H = 150
  return (
    <div className="hero-waves" aria-hidden="true">
      <svg viewBox="0 0 1440 150" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="hglint" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.12" />
            <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0.12" />
          </linearGradient>
        </defs>
        <g className="s1">
          <path d={filledWave(10, 560, 4.0, H - 110, H, W, 8)} fill="#00B4D8" fillOpacity="0.14" />
        </g>
        <g className="s2">
          <path d={filledWave(11, 400, 2.1, H - 80, H, W, 8)} fill="#00B4D8" fillOpacity="0.3" />
        </g>
        <g className="s3">
          <path d={filledWave(9, 300, 0.6, H - 50, H, W, 6)} fill="#90E0EF" fillOpacity="0.22" />
          <path d={waveLine(9, 300, 0.6, H - 50, W, 6)} fill="none" stroke="url(#hglint)" strokeWidth="1" />
          <path d={filledWave(8, 300, 1.9, H - 18, H + 2, W, 6)} style={{ fill: 'var(--paper)' }} />
        </g>
      </svg>
    </div>
  )
}

function Fade({ id, color, opacity }: { id: string; color: string; opacity: number }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor={color} stopOpacity={opacity} />
      <stop offset="0.45" stopColor={color} stopOpacity={(opacity * 0.4).toFixed(3)} />
      <stop offset="0.9" stopColor={color} stopOpacity="0" />
    </linearGradient>
  )
}

/** The same sea rising out of the page at the bottom: the surface on top, its swells just below
 * it, fading out into the depth. It stretches to any width, so the fade always finishes. */
export function RiseWaves() {
  return (
    <svg className="rise-waves" aria-hidden="true" viewBox="0 0 1440 200" preserveAspectRatio="none">
      <defs>
        <Fade id="rf1" color="#00B4D8" opacity={0.14} />
        <Fade id="rf2" color="#00B4D8" opacity={0.3} />
        <Fade id="rf3" color="#90E0EF" opacity={0.22} />
        <linearGradient id="rglint" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.12" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.12" />
        </linearGradient>
      </defs>
      <g className="s1">
        <path d={filledWave(10, 560, 1.0, 74, 200, W, 8)} fill="url(#rf1)" />
      </g>
      <g className="s2">
        <path d={filledWave(11, 400, 3.4, 56, 200, W, 8)} fill="url(#rf2)" />
      </g>
      <g className="s3">
        <path d={filledWave(9, 300, 2.2, 40, 200, W, 6)} fill="url(#rf3)" />
        <path d={waveLine(9, 300, 2.2, 40, W, 6)} fill="none" stroke="url(#rglint)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <path d={filledWave(8, 300, 0.4, 24, -2, W, 6)} style={{ fill: 'var(--paper)' }} />
      </g>
    </svg>
  )
}
