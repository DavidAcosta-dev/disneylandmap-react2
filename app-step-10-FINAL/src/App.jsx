import { useEffect, useMemo, useRef, useState } from 'react'
import MapLand from './components/MapLand'
import './index.css'

// Persistence keys
const LAND_KEY = 'final-lands'
const STATUS_KEY = 'final-status'

// Fun wristband characters
const CHARACTERS = [
  { name: 'Mickey', emoji: '🐭' },
  { name: 'Minnie', emoji: '🎀' },
  { name: 'Donald', emoji: '🦆' },
  { name: 'Goofy', emoji: '🐶' },
  { name: 'Pluto', emoji: '🐾' },
]

// Seed data covering rides (with closed), people, food, facts, and map grid areas
const SEED = [
  {
    id: 'main-street', name: 'Main Street', emoji: '🏛️', people: 120,
    rides: [ { name: 'Cinema', closed: false }, { name: 'Vehicles', closed: true } ],
    food: ['🍦 Ice Cream', '🥨 Pretzels'],
    fact: 'The only land Walt saw completed!',
    gridArea: 'main',
  },
  {
    id: 'adventureland', name: 'Adventureland', emoji: '🌴', people: 240,
    rides: [ { name: 'Jungle Cruise', closed: false }, { name: 'Tiki Room', closed: false } ],
    food: ['🍍 Dole Whip', '🍗 Skewers'],
    fact: 'Home of the world-famous Jungle Cruise!',
    gridArea: 'adventure',
  },
  {
    id: 'frontierland', name: 'Frontierland', emoji: '🤠', people: 180,
    rides: [ { name: 'Big Thunder', closed: false }, { name: 'Mark Twain', closed: true } ],
    food: ['🌮 Tacos', '🍗 Turkey Leg'],
    fact: 'Inspired by the American Old West.',
    gridArea: 'frontier',
  },
  {
    id: 'fantasyland', name: 'Fantasyland', emoji: '🧚', people: 300,
    rides: [ { name: 'Peter Pan', closed: false }, { name: 'Dumbo', closed: false }, { name: 'Carousel', closed: false } ],
    food: ['🍰 Churros', '🍎 Candy Apples'],
    fact: 'Where fairy tales come to life!',
    gridArea: 'fantasy',
  },
  {
    id: 'tomorrowland', name: 'Tomorrowland', emoji: '🚀', people: 210,
    rides: [ { name: 'Space Mountain', closed: false }, { name: 'Autopia', closed: false }, { name: 'Star Tours', closed: true } ],
    food: ['🍕 Pizza', '🥤 Slushies'],
    fact: 'A vision of the future from 1955!',
    gridArea: 'tomorrow',
  },
  {
    id: 'new-orleans', name: 'New Orleans Sq.', emoji: '🎭', people: 160,
    rides: [ { name: 'Pirates', closed: false }, { name: 'Haunted Mansion', closed: false } ],
    food: ['🍩 Beignets', '🍤 Gumbo'],
    fact: 'The only land not in the original park opening!',
    gridArea: 'nol',
  },
  {
    id: 'critters', name: 'Critter Country', emoji: '🐻', people: 90,
    rides: [ { name: 'Splash Mountain', closed: true }, { name: 'Winnie the Pooh', closed: false } ],
    food: ['🍯 Honey', '🍪 Cookies'],
    fact: 'Smallest land in Disneyland!',
    gridArea: 'critters',
  },
  {
    id: 'toon', name: 'Toontown', emoji: '🏰', people: 140,
    rides: [ { name: 'Runaway Railway', closed: false }, { name: 'Gadget Go Coaster', closed: false } ],
    food: ['🍕 Pizza', '🍿 Popcorn'],
    fact: 'Where Mickey and friends live!',
    gridArea: 'toon',
  },
]

const MAP_LAYOUT = `
  'main main adventure adventure frontier frontier'
  'main main fantasy fantasy tomorrow tomorrow'
  'nol nol critters critters toon toon'
`

function loadInitialLands() {
  try {
    const raw = localStorage.getItem(LAND_KEY)
    return raw ? JSON.parse(raw) : SEED
  } catch {
    return SEED
  }
}

const STATUS_SEED = { inPark: true, wristband: null }
function loadInitialStatus() {
  try {
    const raw = localStorage.getItem(STATUS_KEY)
    return raw ? JSON.parse(raw) : { ...STATUS_SEED }
  } catch {
    return { ...STATUS_SEED }
  }
}

function pickCharacter() {
  return CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)]
}

export default function App() {
  // State
  const [lands, setLands] = useState(() => loadInitialLands())
  const [status, setStatus] = useState(() => loadInitialStatus())
  const [queryLand, setQueryLand] = useState('')
  const [queryRide, setQueryRide] = useState('')
  const [showClosed, setShowClosed] = useState(true)
  const [selectedId, setSelectedId] = useState(null)
  const [focusedId, setFocusedId] = useState(null)

  // Refs
  const landInputRef = useRef(null)
  const rideInputRef = useRef(null)
  const landRefs = useRef({})

  // Effects: persist to localStorage
  useEffect(() => {
    try { localStorage.setItem(LAND_KEY, JSON.stringify(lands)) } catch {}
  }, [lands])
  useEffect(() => {
    try { localStorage.setItem(STATUS_KEY, JSON.stringify(status)) } catch {}
  }, [status])

  // Wristband issuance on exit
  useEffect(() => {
    if (!status.inPark && !status.wristband) {
      const character = pickCharacter()
      setStatus(prev => ({ ...prev, wristband: { character, issuedAt: new Date().toISOString() } }))
    }
  }, [status.inPark, status.wristband])

  // Derived
  const filteredLands = useMemo(
    () => lands.filter(l => l.name.toLowerCase().includes(queryLand.toLowerCase())),
    [lands, queryLand]
  )

  const totalGuests = useMemo(
    () => lands.reduce((sum, l) => sum + (typeof l.people === 'number' ? l.people : 0), 0),
    [lands]
  )

  const allRides = useMemo(() => (
    lands.flatMap(land => land.rides.map(r => ({
      id: `${land.id}-${r.name}`,
      ride: r.name,
      closed: !!r.closed,
      landId: land.id,
      landName: land.name,
      landEmoji: land.emoji,
    })))
  ), [lands])

  const filteredRides = useMemo(() => {
    const needle = queryRide.trim().toLowerCase()
    let list = allRides
    if (needle) list = list.filter(item => item.ride.toLowerCase().includes(needle))
    if (!showClosed) list = list.filter(item => !item.closed)
    return list
  }, [allRides, queryRide, showClosed])

  // Keyboard navigation
  useEffect(() => {
    function onKey(e) {
      const tag = e.target && e.target.tagName
      const inInput = tag === 'INPUT' || tag === 'TEXTAREA' || (e.target && e.target.isContentEditable)

      // Only handle navigation/toggles when not typing in inputs
      if (inInput) return

      if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && filteredLands.length) {
        e.preventDefault()
        const idx = Math.max(0, filteredLands.findIndex(l => l.id === focusedId))
        const nextIdx = e.key === 'ArrowRight'
          ? (idx < filteredLands.length - 1 ? idx + 1 : 0)
          : (idx > 0 ? idx - 1 : filteredLands.length - 1)
        const nextId = filteredLands[nextIdx]?.id
        setFocusedId(nextId)
        queueMicrotask(() => landRefs.current[nextId]?.focus())
      }
      if (e.key === 'Enter' && focusedId) {
        setSelectedId(focusedId)
      }

      // Bulk ride toggles for focused land
      if (focusedId) {
        if (e.key.toLowerCase() === 'o') { // open all rides
          e.preventDefault()
          handleSetAllRides(focusedId, false)
        } else if (e.key.toLowerCase() === 'c') { // close all rides
          e.preventDefault()
          handleSetAllRides(focusedId, true)
        } else if (e.key.toLowerCase() === 't') { // toggle first ride
          e.preventDefault()
          const land = lands.find(l => l.id === focusedId)
          const firstRide = land?.rides?.[0]
          if (firstRide) {
            handleToggleRide(focusedId, firstRide.name)
          }
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [focusedId, filteredLands, lands])

  // Handlers up
  function handlePeopleChange(landId, delta) {
    setLands(prev => prev.map(l => l.id === landId ? { ...l, people: Math.max(0, l.people + delta) } : l))
  }
  function handleToggleRide(landId, rideName) {
    setLands(prev => prev.map(l => l.id === landId ? {
      ...l,
      rides: l.rides.map(r => r.name === rideName ? { ...r, closed: !r.closed } : r)
    } : l))
  }
  function handleSetAllRides(landId, closedValue) {
    setLands(prev => prev.map(l => l.id === landId ? {
      ...l,
      rides: l.rides.map(r => ({ ...r, closed: closedValue }))
    } : l))
  }
  function handleExitPark() {
    setStatus(prev => prev.inPark ? { ...prev, inPark: false } : prev)
  }
  function handleReset() {
    setLands(SEED)
    setStatus({ ...STATUS_SEED })
    try { localStorage.removeItem(LAND_KEY); localStorage.removeItem(STATUS_KEY) } catch {}
  }

  const formattedIssuedAt = status.wristband?.issuedAt ? new Date(status.wristband.issuedAt).toLocaleString() : null

  return (
    <main className="app-shell">
      <h1>🏰 Disneyland Map – The Ultimate React Adventure! 🎉</h1>

      <div className="stats">
        <div className="stat">👥 Total Guests: <b>{totalGuests}</b></div>
        <div className="stat">🎢 Rides Listed: <b>{allRides.length}</b></div>
      </div>

      <div className="controls-row">
        <input
          ref={landInputRef}
          className="input"
          placeholder="Filter lands"
          value={queryLand}
          onChange={e => setQueryLand(e.target.value)}
        />
        <input
          ref={rideInputRef}
          className="input"
          placeholder="Search rides"
          value={queryRide}
          onChange={e => setQueryRide(e.target.value)}
        />
      </div>

      <label className="small"><input type="checkbox" checked={showClosed} onChange={e => setShowClosed(e.target.checked)} /> Show closed rides</label>

      <div
        className="disney-map"
        style={{ display: 'grid', gridTemplateAreas: MAP_LAYOUT, gridTemplateColumns: 'repeat(6, 1fr)', gap: '1.2rem', margin: '1.2rem 0' }}
      >
        {filteredLands.map(land => (
          <MapLand
            key={land.id}
            land={land}
            isFocused={focusedId === land.id}
            isSelected={selectedId === land.id}
            refEl={el => (landRefs.current[land.id] = el)}
            onClick={() => setSelectedId(land.id)}
            onFocus={() => setFocusedId(land.id)}
            onPeopleChange={delta => handlePeopleChange(land.id, delta)}
            onToggleRide={rideName => handleToggleRide(land.id, rideName)}
            onOpenAll={() => handleSetAllRides(land.id, false)}
            onCloseAll={() => handleSetAllRides(land.id, true)}
            showClosed={showClosed}
          />
        ))}
      </div>

      <section className="panel">
        <h2>🔎 Ride Search Results ({filteredRides.length})</h2>
        <ul className="rides-list">
          {filteredRides.map(item => (
            <li key={item.id} className={`ride-row${item.closed ? ' ride-closed' : ''}`}>
              <span className="ride-name">{item.ride}</span>
              <span className="ride-land">{item.landEmoji} {item.landName}</span>
              {item.closed && <span className="pill pill-closed">Closed</span>}
            </li>
          ))}
          {!filteredRides.length && <li className="small">No rides found. Try a different search.</li>}
        </ul>
      </section>

      <section className="panel">
        <h2>🎟️ Guest Status</h2>
        <div className="controls-row">
          <button onClick={handleReset}>Reset Data</button>
          <button onClick={handleExitPark} disabled={!status.inPark}>Exit Park</button>
        </div>
        <p className="small">Currently in park: <b>{status.inPark ? 'Yes' : 'No'}</b></p>
        {status.wristband ? (
          <div className="small">Wristband: <b>{status.wristband.character.emoji} {status.wristband.character.name}</b><br/>Issued: {formattedIssuedAt}</div>
        ) : (
          <div className="small">No wristband issued yet.</div>
        )}
      </section>

      <div className="panel small">Concepts: static layout, useState, handlers-up, lists/keys, derived data (useMemo), conditional rendering, persistence (useEffect + localStorage), filtering, and refs/keyboard focus.</div>
    </main>
  )
}
