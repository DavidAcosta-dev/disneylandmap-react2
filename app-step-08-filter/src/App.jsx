import LandFilter08 from './components/LandFilter08.jsx';
import React, { useMemo, useState } from 'react'
import './index.css'

const SEED = [
  {
    id: 'main-street',
    name: 'Main Street',
    emoji: '🏛️',
    rides: [
      '🎬 Main Street Cinema',
      '🛺 Horseless Carriage',
      '🚃 Disneyland Railroad',
      '🍦 Gibson Girl Sundae Tour',
    ],
  },
  {
    id: 'adventureland',
    name: 'Adventureland',
    emoji: '🌴',
    rides: [
      '🛶 Jungle Cruise',
      '🗿 Enchanted Tiki Room',
      '🥥 Tropical Hideaway Tasting',
      '🪂 Adventure Isle Rope Bridge',
    ],
  },
  {
    id: 'fantasyland',
    name: 'Fantasyland',
    emoji: '🧚',
    rides: [
      '🚲 Peter Pan Flight',
      '🐘 Dumbo the Flying Elephant',
      '🦄 King Arthur Carousel',
      '🍰 Mad Tea Party',
    ],
  },
  {
    id: 'tomorrowland',
    name: 'Tomorrowland',
    emoji: '🚀',
    rides: [
      '🌌 Space Mountain',
      '🚗 Autopia Speedway',
      '🤖 Star Tours',
      '🛰️ Astro Orbiter',
    ],
  },
]

export default function App() {
  const [lands] = useState(SEED)
  const [filter, setFilter] = useState('')

  const allRides = useMemo(
    () =>
      lands.flatMap(land =>
        land.rides.map(ride => ({
          id: `${land.id}-${ride}`,
          ride,
          landName: land.name,
          landEmoji: land.emoji,
        }))
      ),
    [lands]
  )

  const filteredRides = useMemo(() => {
    const needle = filter.trim().toLowerCase()
    if (!needle) return allRides
    return allRides.filter(item => item.ride.toLowerCase().includes(needle))
  }, [allRides, filter])

  return (
    <main className="app-shell">
      <h1>Step 08 – Filtering</h1>
      <input
        className="input"
        placeholder="Filter rides..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
      />
      <LandFilter08 results={filteredRides} total={allRides.length} filter={filter} />
      <div className="panel small">Input controls a piece of state that filters rides.</div>
    </main>
  )
}
