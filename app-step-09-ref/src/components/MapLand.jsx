import React from 'react'

export default function MapLand({ land, isFocused, isSelected, onClick, onFocus, refEl }) {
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
      {isSelected && (
        <div className="map-land-details">
          <div><b>Rides:</b> {land.rides?.join(' ') || '—'}</div>
          <div><b>Food:</b> {land.food?.join(' ') || '—'}</div>
          <div><b>Fun Fact:</b> {land.fact}</div>
        </div>
      )}
    </div>
  )
}
