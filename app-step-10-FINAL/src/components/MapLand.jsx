import React from 'react'

export default function MapLand({ land, isFocused, isSelected, onClick, onFocus, refEl, onPeopleChange, onToggleRide, onOpenAll, onCloseAll, showClosed }) {
  return (
    <div
      className={`map-land${isFocused ? ' map-land-focused' : ''}${isSelected ? ' map-land-selected' : ''}`}
      tabIndex={0}
      ref={refEl}
      onClick={onClick}
      onFocus={onFocus}
      aria-label={land.name}
      style={{ gridArea: land.gridArea }}
    >
      <div className="map-land-emoji">{land.emoji}</div>
      <div className="map-land-name">{land.name}</div>

      {/* People controls (handlers up) */}
      <div className="people-row">
        <button className="btn" onClick={(e) => { e.stopPropagation(); onPeopleChange(-10) }}>−10</button>
        <div className="people-count">👥 {land.people}</div>
        <button className="btn" onClick={(e) => { e.stopPropagation(); onPeopleChange(10) }}>+10</button>
      </div>

      {/* Expand details when selected */}
      {isSelected && (
        <div className="map-land-details">
          <div className="detail-line"><b>Food:</b> {land.food?.join(' ') || '—'}</div>
          <div className="detail-line"><b>Fun Fact:</b> {land.fact}</div>

          <div className="detail-line" style={{display:'flex', alignItems:'center', gap:'.5rem', justifyContent:'space-between'}}>
            <b>Rides:</b>
            <span style={{display:'inline-flex', gap:'.4rem'}}>
              <button className="btn" onClick={(e)=>{ e.stopPropagation(); onOpenAll?.() }}>Open All</button>
              <button className="btn" onClick={(e)=>{ e.stopPropagation(); onCloseAll?.() }}>Close All</button>
            </span>
          </div>
          <ul className="ride-list">
            {land.rides.filter(r => showClosed || !r.closed).map(r => (
              <li key={`${land.id}-${r.name}`}>
                <button
                  className={`pill ${r.closed ? 'pill-closed' : 'pill-open'}`}
                  onClick={(e) => { e.stopPropagation(); onToggleRide(r.name) }}
                  title="Toggle open/closed"
                >
                  {r.closed ? '⛔' : '✅'} {r.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
