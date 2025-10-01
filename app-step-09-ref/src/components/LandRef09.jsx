// Presentational: ref step (Step 09)
import React from 'react'
export default function LandRef09({ land, refEl, tabIndex, isFocused, onFocus }) {
  return (
    <div
      className={`land${isFocused ? ' land-focused' : ''}`}
      aria-label={land.name}
      ref={refEl}
      tabIndex={tabIndex}
      onFocus={onFocus}
    >
      <h3>{land.emoji} {land.name} {isFocused && <span className="focused-indicator">(Focused)</span>}</h3>
    </div>
  )
}
