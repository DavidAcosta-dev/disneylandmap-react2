// Presentational: land with conditional rides (Step 06)
import React from 'react'
export default function LandConditional06({ land, onToggleRide, showClosed }) {
  return (
    <div className="land" aria-label={land.name}>
      <h3>{land.emoji} {land.name}</h3>
      <ul className="rides">
        {land.rides
          .filter(r => showClosed || !r.closed)
          .map(r => (
            <li key={r.name}>
              <button onClick={() => onToggleRide(land.id, r.name)}>{r.closed ? '🚧 ' : '🎢 '} {r.name}</button>
            </li>
          ))}
      </ul>
    </div>
  )
}
