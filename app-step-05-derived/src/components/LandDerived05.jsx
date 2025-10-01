// Presentational: land with add button (Step 05)
import React from 'react'
export default function LandDerived05({ land, onAdd }) {
  return (
    <div className="land" aria-label={land.name}>
      <h3>{land.emoji} {land.name}</h3>
      <div className="small">Guests: {land.people}</div>
      <button onClick={() => onAdd(land.id)}>+10</button>
      <ul className="rides">{land.rides.map(r => <li key={r}>{r}</li>)}</ul>
    </div>
  )
}
