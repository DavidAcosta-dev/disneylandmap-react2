import LandPersist07 from './components/LandPersist07.jsx';
import React, { useState, useEffect } from 'react'
import './index.css'

const LAND_KEY = 'step07-lands'
const STATUS_KEY = 'step07-status'
const CHARACTERS = [
  { name: 'Mickey Mouse', emoji: '🐭' },
  { name: 'Donald Duck', emoji: '🦆' },
  { name: 'Goofy', emoji: '🐶' },
  { name: 'Chip & Dale', emoji: '🐿️' },
]

const SEED = [
  {
    id: 'main-street',
    name: 'Main Street',
    emoji: '🏛️',
    people: 120,
    rides: [
      { name: 'Cinema', closed: false },
      { name: 'Main Street Vehicles', closed: true },
    ],
    dining: ['Plaza Inn', 'Market House'],
    carts: ['Balloon Vendor', 'Popcorn Cart'],
  },
  {
    id: 'adventureland',
    name: 'Adventureland',
    emoji: '🌴',
    people: 240,
    rides: [{ name: 'Jungle Cruise', closed: false }],
    dining: ["Bengal Barbecue"],
    carts: ['Dole Whip Stand'],
  },
  {
    id: 'fantasyland',
    name: 'Fantasyland',
    emoji: '🧚',
    people: 300,
    rides: [
      { name: 'Peter Pan', closed: false },
      { name: 'Dumbo', closed: false },
    ],
    dining: ["Red Rose Taverne"],
    carts: ['Churro Cart'],
  },
]

const STATUS_SEED = { inPark: true, wristband: null }

function loadInitialLands() {
  try {
    const raw = localStorage.getItem(LAND_KEY)
    return raw ? JSON.parse(raw) : SEED
  } catch {
    // Ignore storage access issues (private mode, permissions) – just use seed.
    return SEED
  }
}

function loadInitialStatus() {
  try {
    const raw = localStorage.getItem(STATUS_KEY)
    if (!raw) return { ...STATUS_SEED }
    const parsed = JSON.parse(raw)
    return {
      inPark: typeof parsed.inPark === 'boolean' ? parsed.inPark : STATUS_SEED.inPark,
      wristband: parsed.wristband ?? STATUS_SEED.wristband,
    }
  } catch {
    return { ...STATUS_SEED }
  }
}

function pickCharacter() {
  return CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)]
}

export default function App() {
  const [lands, setLands] = useState(() => loadInitialLands())
  const [status, setStatus] = useState(() => ({ ...loadInitialStatus() }))

  useEffect(() => {
    try {
      localStorage.setItem(LAND_KEY, JSON.stringify(lands))
    } catch {
      // Non-fatal: persistence skipped.
    }
  }, [lands])

  useEffect(() => {
    try {
      localStorage.setItem(STATUS_KEY, JSON.stringify(status))
    } catch {
      // Non-fatal: persistence skipped.
    }
  }, [status])

  useEffect(() => {
    if (!status.inPark && !status.wristband) {
      const character = pickCharacter()
      const wristband = {
        character,
        issuedAt: new Date().toISOString(),
      }
      console.log(`Wristband assigned: ${character.emoji} ${character.name}. Stored for quick re-entry!`)
      setStatus(prev => ({ ...prev, wristband }))
    }
  }, [status.inPark, status.wristband])

  function handleChange(id, next) {
    setLands(prev => prev.map(l => (l.id === id ? { ...l, people: next } : l)))
  }

  function handleReset() {
  setLands(SEED)
  setStatus({ ...STATUS_SEED })
    try {
      localStorage.removeItem(LAND_KEY)
      localStorage.removeItem(STATUS_KEY)
    } catch {
      // Ignore – state already reset in memory.
    }
  }

  function handleExitPark() {
    setStatus(prev => (prev.inPark ? { ...prev, inPark: false } : prev))
  }

  const formattedIssuedAt = status.wristband?.issuedAt
    ? new Date(status.wristband.issuedAt).toLocaleString()
    : null

  return (
    <main className="app-shell">
      <h1>Step 07 – Persistence (useEffect)</h1>
      <div className="controls-row">
        <button onClick={handleReset}>Reset</button>
        <button onClick={handleExitPark} disabled={!status.inPark}>
          Exit Park
        </button>
      </div>

      <div className="map-grid">
        {lands.map(l => (
          <LandPersist07 key={l.id} land={l} onChange={handleChange} />
        ))}
      </div>

      <section className="panel">
        <h2>Guest Status</h2>
        <p className="small">
          Currently in park: <strong>{status.inPark ? 'Yes' : 'No'}</strong>
        </p>
        {status.wristband ? (
          <div className="small">
            Wristband character:{' '}
            <strong>
              {status.wristband.character.emoji} {status.wristband.character.name}
            </strong>
            <br />
            Issued: {formattedIssuedAt}
          </div>
        ) : (
          <div className="small">No wristband issued yet.</div>
        )}
        {!status.inPark && !status.wristband && (
          <div className="small">Check the console for your wristband surprise!</div>
        )}
      </section>

      <div className="panel small">State saved to localStorage after each change.</div>
    </main>
  )
}
