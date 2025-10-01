import LandDerived05 from './components/LandDerived05.jsx';
import React, { useState, useMemo } from 'react'
import './index.css'

const SEED = [
  { id: 'main-street', name: 'Main Street', emoji: '🏛️', people:120, rides: ['Cinema', 'Vehicles'] },
  { id: 'adventureland', name: 'Adventureland', emoji: '🌴', people:240, rides: ['Jungle Cruise'] },
  { id: 'fantasyland', name: 'Fantasyland', emoji: '🧚', people:300, rides: ['Peter Pan', 'Dumbo'] },
]

export default function App() {
  const [lands, setLands] = useState(SEED)
  const totalPeople = useMemo(() => lands.reduce((sum, l) => sum + l.people, 0), [lands])

  function handleAdd(id) {
    setLands(prev => prev.map(l => l.id === id ? { ...l, people: l.people + 10 } : l))
  }

  return (
    <main className="app-shell">
      <h1>Step 05 – Derived Data</h1>
      <div className="stats"><div className="stat">Total Guests: {totalPeople}</div></div>
      <div className="map-grid">{lands.map(l => <LandDerived05 key={l.id} land={l} onAdd={handleAdd} />)}</div>
      <div className="panel small">We do not store totals directly; we derive them.</div>
    </main>
  )
}
