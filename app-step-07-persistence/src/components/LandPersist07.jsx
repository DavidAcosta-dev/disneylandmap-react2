// Presentational: persistence step input (Step 07)
import React from 'react'
export default function LandPersist07({ land, onChange }) {
  return (
    <div className="land" aria-label={land.name}>
      <h3>{land.emoji} {land.name}</h3>
      <div className="controls-row">
        <label className="small">Guests: </label>
        <input className="input" type="number" value={land.people}
          onChange={e => onChange(land.id, Math.max(0, Number(e.target.value) || 0))} />
      </div>
      {land.rides?.length ? (
        <div className="small">
          Rides:
          <ul className="rides">
            {land.rides.map(r => (
              <li key={r.name} className={r.closed ? 'muted' : undefined}>
                {r.closed ? '🚧' : '🎢'} {r.name}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {land.dining?.length ? (
        <div className="small">Dining: {land.dining.join(', ')}</div>
      ) : null}

      {land.carts?.length ? (
        <div className="small">Carts & Vendors: {land.carts.join(', ')}</div>
      ) : null}
    </div>
  )
}
