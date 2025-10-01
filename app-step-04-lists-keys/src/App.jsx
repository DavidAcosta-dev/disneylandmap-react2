import LandWithRides04 from './components/LandWithRides04.jsx';
import React, { useState } from 'react'
import './index.css'

const SEED = [
  { id: 'main-street', name: 'Main Street', emoji: '🏛️', people:120, rides: ['Cinema', 'Vehicles'] },
  { id: 'adventureland', name: 'Adventureland', emoji: '🌴', people:240, rides: ['Jungle Cruise'] },
  { id: 'fantasyland', name: 'Fantasyland', emoji: '🧚', people:300, rides: ['Peter Pan', 'Dumbo'] },
]

export default function App() {
  const [lands] = useState(SEED)
  return (
    <main className="app-shell">
      <h1>Step 04 – Lists & Keys</h1>
      <div className="map-grid">
        {lands.map(l => <LandWithRides04 key={l.id} land={l} />)}
      </div>
      <div className="panel small">We give each land AND each ride a key so React can reconcile efficiently.</div>
    </main>
  )
}
