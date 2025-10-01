import { useState, useRef, useEffect } from "react"
import LandRef09 from "./components/LandRef09"

const SEED = [
  { id: 'main-street', name: 'Main Street', emoji: '🏛️' },
  { id: 'adventureland', name: 'Adventureland', emoji: '🌴' },
  { id: 'fantasyland', name: 'Fantasyland', emoji: '🧚' },
]



export default function App() {
  const [lands] = useState(SEED)
  const inputRef = useRef(null)
  const [query, setQuery] = useState('')
  const [focusedId, setFocusedId] = useState(null)
  const landRefs = useRef({})

  useEffect(() => {
    function onKey(e) {
      if (e.key === '/') {
        e.preventDefault()
        inputRef.current?.focus()
      }
      // Arrow navigation for lands
      if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && filtered.length > 0) {
        e.preventDefault()
        const idx = filtered.findIndex(l => l.id === focusedId)
        let nextIdx
        if (e.key === 'ArrowDown') {
          nextIdx = idx < filtered.length - 1 ? idx + 1 : 0
        } else {
          nextIdx = idx > 0 ? idx - 1 : filtered.length - 1
        }
        const nextId = filtered[nextIdx]?.id
        setFocusedId(nextId)
        setTimeout(() => {
          landRefs.current[nextId]?.focus()
        }, 0)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [focusedId, query])

  const filtered = lands.filter(l => l.name.toLowerCase().includes(query.toLowerCase()))

  return (
    <main className="app-shell">
      <h1>Step 09 – Ref + Keyboard Focus</h1>
      <input
        ref={inputRef}
        className="input"
        placeholder="Type to filter lands (press / to focus)"
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      <div className="map-grid">
        {filtered.map(l => (
          <LandRef09
            key={l.id}
            land={l}
            refEl={el => (landRefs.current[l.id] = el)}
            tabIndex={0}
            isFocused={focusedId === l.id}
            onFocus={() => setFocusedId(l.id)}
          />
        ))}
      </div>
      <div className="panel small">`useRef` holds a DOM node; global key handler focuses it. Use ↑/↓ to move focus.</div>
    </main>
  )
}
