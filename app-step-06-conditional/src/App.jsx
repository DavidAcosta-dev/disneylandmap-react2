import LandConditional06 from './components/LandConditional06.jsx';
import React, { useState } from 'react'
import './index.css'

const SEED = [
  { id: 'main-street', name: 'Main Street', emoji: '🏛️', people:120, rides: [ { name:'Cinema', closed:false }, { name:'Vehicles', closed:true } ] },
  { id: 'adventureland', name: 'Adventureland', emoji: '🌴', people:240, rides: [ { name:'Jungle Cruise', closed:false } ] },
  { id: 'fantasyland', name: 'Fantasyland', emoji: '🧚', people:300, rides: [ { name:'Peter Pan', closed:false }, { name:'Dumbo', closed:false } ] },
]

export default function App() {
  const [lands, setLands] = useState(SEED)
  const [showClosed, setShowClosed] = useState(true)

  function handleToggleRide(landId, rideName) {
    setLands(prev => prev.map(l => l.id === landId ? {
      ...l,
      rides: l.rides.map(r => r.name === rideName ? { ...r, closed: !r.closed } : r)
    } : l))
  }

  return (
    <main className="app-shell">
      <h1>Step 06 – Conditional Rendering</h1>
      <label className="small"><input type="checkbox" checked={showClosed} onChange={e => setShowClosed(e.target.checked)} /> Show Closed</label>
      <div className="map-grid">{lands.map(l => <LandConditional06 key={l.id} land={l} onToggleRide={handleToggleRide} showClosed={showClosed} />)}</div>
      <div className="panel small">We filter rides based on component state.</div>
    </main>
  )
}
