// Presentational: aggregated ride results (Step 08)
import React from 'react'

export default function LandFilter08({ results, total, filter }) {
  const hasResults = results.length > 0
  return (
    <section className="panel">
      <h2 className="panel-title">
        Showing {results.length} of {total} rides
      </h2>
      {hasResults ? (
        <ul className="rides">
          {results.map(item => (
            <li key={item.id}>
              <span className="ride-name">🎢 {item.ride}</span>
              <span className="small">{item.landEmoji} {item.landName}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="small">No rides match “{filter}”.</p>
      )}
    </section>
  )
}
