import React, { useState } from 'react'
import './index.css'
import LandTileAdjust03 from './components/LandTileAdjust03.jsx';

const SEED = [
  { id: 'main-street', name: 'Main Street', emoji: '🏛️', people:120 },
  { id: 'adventureland', name: 'Adventureland', emoji: '🌴', people:240 },
  { id: 'fantasyland', name: 'Fantasyland', emoji: '🧚', people:300 },
]

export default function App() {
  const [lands, setLands] = useState(SEED); 

  function handleChange(id, next) {
    setLands(prev => prev.map(l => l.id === id ? { ...l, people: Math.max(0, next) } : l))
  }

  
  return (
    <main className="app-shell">
      <h1>Step 03 – Event Handlers Up</h1>
      <div className="map-grid">
        {lands.map(l => <LandTileAdjust03 key={l.id} land={l} onChange={handleChange} />)}
      </div>
      <div className="panel small">Children call the parent to update state.</div>
    </main>
  )
}
