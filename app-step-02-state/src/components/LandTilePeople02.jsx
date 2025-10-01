// Presentational: land tile with people count (Step 02)
import React from 'react'
export default function LandTilePeople02({ land }) {
  return (
    <div className="land" aria-label={land.name}>
      <h3>{land.emoji} {land.name}</h3>
      <div className="small">Guests: {land.people}</div>
    </div>
  )
}
