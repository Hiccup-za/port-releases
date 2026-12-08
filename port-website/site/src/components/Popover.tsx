import { popoverSections, type Row } from '../content'
import { filledWave, waveLine } from '../waves'
import { Anchor, Check, Globe, QuitButton, Refresh, RowGlyph } from './Icons'

const W = 380
const H = 68

/** The popover header's water, as Views/Components.swift draws it: a gradient, three swells
 * rolling right, each slower the further back, and a wavy bottom edge. */
const swells = {
  back: filledWave(2.5, 210, 4.0, H - 20, H, W),
  middle: filledWave(3, 140, 2.1, H - 15, H, W),
  front: filledWave(2.5, 96, 0.6, H - 9, H, W),
  glint: waveLine(2.5, 96, 0.6, H - 9, W),
  edge: filledWave(2.5, 96, 0.6, H - 2.5, H + 2, W),
}

/** Port's popover, as it hangs under the menu bar item. */
export function Popover() {
  return (
    <div className="popover">
      <div className="popover-arrow" />
      <div className="popover-head">
        <svg viewBox="0 0 380 68" preserveAspectRatio="xMinYMax slice" aria-hidden="true">
          <defs>
            <linearGradient id="has" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#023E8A" />
              <stop offset="0.5" stopColor="#0077B6" />
              <stop offset="1" stopColor="#0096C7" />
            </linearGradient>
            <linearGradient id="hag" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.1" />
              <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.35" />
              <stop offset="1" stopColor="#ffffff" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <rect width="380" height="68" fill="url(#has)" />
          <g className="w1">
            <path d={swells.back} fill="#00B4D8" fillOpacity="0.14" />
          </g>
          <g className="w2">
            <path d={swells.middle} fill="#00B4D8" fillOpacity="0.3" />
          </g>
          <g className="w3">
            <path d={swells.front} fill="#90E0EF" fillOpacity="0.22" />
            <path d={swells.glint} fill="none" stroke="url(#hag)" strokeWidth="0.75" />
            <path d={swells.edge} style={{ fill: 'var(--pop-bg)' }} />
          </g>
        </svg>
        <div className="popover-title">
          <span className="popover-mark">
            <Anchor size={22} />
          </span>
          <div className="popover-name">
            <span className="popover-app">Port</span>
            <span className="popover-summary">8 ports open · 3 dev servers</span>
          </div>
          <span className="popover-refresh">
            <Refresh />
          </span>
        </div>
      </div>

      <div className="popover-list">
        {popoverSections.map((section) => (
          <div className="pl-section" key={section.title}>
            <div className="pl-head">
              <span className="pl-title">{section.title}</span>
              <span className="pl-count">{section.rows.length}</span>
              <span className="pl-rule" />
            </div>
            {section.rows.map((row, index) => (
              <PopoverRow key={row.port} row={row} hovered={section.title === 'PROJECTS' && index === 0} />
            ))}
          </div>
        ))}
      </div>

      <div className="popover-foot">
        <span className="popover-login">
          <span className="popover-check">
            <Check />
          </span>
          Open at Login
        </span>
        <span>Quit Port</span>
      </div>
    </div>
  )
}

function PopoverRow({ row, hovered }: { row: Row; hovered: boolean }) {
  return (
    <div className={hovered ? 'prow is-hovered' : 'prow'}>
      <span className="prow-port">{row.port}</span>
      <span className={`tile tile-${row.kind}`}>
        <RowGlyph glyph={row.glyph} size={12} />
      </span>
      <span className="prow-text">
        <span className="prow-title">
          {row.title}
          {row.network && <Globe />}
        </span>
        <span className="prow-detail">{row.detail}</span>
      </span>
      {hovered && <QuitButton />}
    </div>
  )
}
