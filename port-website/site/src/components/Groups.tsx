import { groups, type Row } from '../content'
import { RowGlyph } from './Icons'

/** Port's six sections, each with a line on what lands there and a row or two as the app shows it. */
export function Groups() {
  return (
    <section id="how" className="groups">
      <div className="container groups-inner">
        <div className="section-head">
          <h2 className="h2">Grouped by what's listening</h2>
          <p className="lead">Port recognizes 70 frameworks, 35 services and six container engines.</p>
        </div>
        <div className="cards">
          {groups.map((group) => (
            <div className="card" key={group.name}>
              <div className="card-head">
                <h3 className="card-title">{group.name}</h3>
                <p className="card-desc">{group.description}</p>
              </div>
              <div className="card-rows">
                {group.rows.map((row) => (
                  <CardRow key={row.port} row={row} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CardRow({ row }: { row: Row }) {
  return (
    <div className="brow">
      <span className="brow-port">{row.port}</span>
      <span className={`brow-tile tile-${row.kind}`}>
        <RowGlyph glyph={row.glyph} size={14} />
      </span>
      <span className="brow-text">
        <span className="brow-title">{row.title}</span>
        <span className="brow-detail">{row.detail}</span>
      </span>
    </div>
  )
}
