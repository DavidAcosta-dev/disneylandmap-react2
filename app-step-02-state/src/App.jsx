import LandTilePeople02 from './components/LandTilePeople02.jsx';
import React, { useState } from 'react'
import './index.css'

const SEED = [
  { id: 'main-street', name: 'Main Street', emoji: '🏛️', people:120 },
  { id: 'adventureland', name: 'Adventureland', emoji: '🌴', people:240 },
  { id: 'fantasyland', name: 'Fantasyland', emoji: '🧚', people:300 },
]

export default function App() {
  const [lands] = useState(SEED)
  return (
    <main className="app-shell">
      <h1>Step 02 – useState (read-only)</h1>
      <div className="map-grid">
        {lands.map(l => <LandTilePeople02 key={l.id} land={l} />)}
      </div>
      <div className="panel small">The array is in React state in the parent.</div>
    </main>
  )
}
