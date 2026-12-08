import type { Glyph } from '../content'
import { iconWave } from '../waves'

/** Port's mark: Lucide's anchor. */
export function Anchor({ size, color = '#FFFFFF' }: { size: number; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ color, flex: 'none' }}
    >
      <AnchorStrokes />
    </svg>
  )
}

function AnchorStrokes() {
  return (
    <>
      <path d="M12 6v16" />
      <path d="m19 13 2-1a9 9 0 0 1-18 0l2 1" />
      <path d="M9 11h6" />
      <circle cx="12" cy="4" r="2" />
    </>
  )
}

/** The app icon: a tile of sea, light at the surface and deep below, two waves along the bottom
 * and the anchor in white. Drawn on macOS's 1024 grid, as Debug/PreviewRenderer.swift does. */
export function AppIcon() {
  return (
    <svg
      className="app-icon"
      width="96"
      height="96"
      viewBox="80 80 864 864"
      role="img"
      aria-label="Port app icon"
    >
      <defs>
        <linearGradient id="iconSea" x1="0" y1="100" x2="0" y2="924" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#48CAE4" />
          <stop offset="0.35" stopColor="#0096C7" />
          <stop offset="0.62" stopColor="#0077B6" />
          <stop offset="1" stopColor="#023E8A" />
        </linearGradient>
        <linearGradient id="iconSheen" x1="0" y1="100" x2="0" y2="420" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="iconTile">
          <rect x="100" y="100" width="824" height="824" rx="186" />
        </clipPath>
      </defs>
      <g style={{ clipPath: 'url(#iconTile)' }}>
        <rect x="100" y="100" width="824" height="824" fill="url(#iconSea)" />
        <path d={iconWave(726, 20, 420, 0.4)} fill="#90E0EF" fillOpacity="0.28" />
        <path d={iconWave(790, 22, 330, 2.2)} fill="#03045E" fillOpacity="0.42" />
        <rect x="100" y="100" width="824" height="320" fill="url(#iconSheen)" />
      </g>
      <g transform="translate(230 166) scale(23.5)" fill="none" stroke="#00143C" strokeOpacity="0.18" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <AnchorStrokes />
      </g>
      <g transform="translate(230 158) scale(23.5)" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <AnchorStrokes />
      </g>
    </svg>
  )
}

/** The glyph in a row's tile, standing in for the app's SF Symbols. */
export function RowGlyph({ glyph, size }: { glyph: Glyph; size: number }) {
  if (glyph === 'spark') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M10 2c.7 4.6 3 6.9 7.5 7.5C13 10.1 10.7 12.4 10 17c-.7-4.6-3-6.9-7.5-7.5C7 8.9 9.3 6.6 10 2zM18 13c.4 2.4 1.6 3.6 4 4-2.4.4-3.6 1.6-4 4-.4-2.4-1.6-3.6-4-4 2.4-.4 3.6-1.6 4-4z" />
      </svg>
    )
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {glyph === 'code' && <path d="M8 6l-5 6 5 6M16 6l5 6-5 6M14 4l-4 16" />}
      {glyph === 'db' && <path d="M5 6c0-1.7 3.1-3 7-3s7 1.3 7 3-3.1 3-7 3-7-1.3-7-3zM5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />}
      {glyph === 'box' && <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9" />}
      {glyph === 'gear' && (
        <>
          <circle cx="12" cy="12" r="3.2" />
          <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" />
        </>
      )}
      {glyph === 'app' && (
        <>
          <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
          <path d="M3.5 9.5h17" />
        </>
      )}
      {glyph === 'braces' && <path d="M9 4c-2 0-3 1-3 3v2c0 1.5-1 2.5-2.5 3 1.5.5 2.5 1.5 2.5 3v2c0 2 1 3 3 3M15 4c2 0 3 1 3 3v2c0 1.5 1 2.5 2.5 3-1.5.5-2.5 1.5-2.5 3v2c0 2-1 3-3 3" />}
    </svg>
  )
}

export function Globe() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" strokeWidth="2.6" aria-hidden="true" style={{ flex: 'none', stroke: 'var(--pop-sec)' }}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
    </svg>
  )
}

/** The stop button a hovered row shows: xmark.circle.fill. */
export function QuitButton() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" style={{ flex: 'none' }}>
      <circle cx="12" cy="12" r="10" fill="#8E8E93" />
      <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

/** arrow.clockwise */
export function Refresh() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18.06 9.5A7 7 0 1 1 12 6M9.4 3.2L12.4 6L9.4 8.8" />
    </svg>
  )
}

export function Check() {
  return (
    <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  )
}

export function Sun() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </svg>
  )
}

export function Display() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="12" rx="2" />
      <path d="M9 20h6M12 16.5V20" />
    </svg>
  )
}

export function Moon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
    </svg>
  )
}

/** The Apple menu's logo, as the menu bar draws it at its left end. */
export function AppleLogo({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ flex: 'none' }}>
      <path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701" />
    </svg>
  )
}
