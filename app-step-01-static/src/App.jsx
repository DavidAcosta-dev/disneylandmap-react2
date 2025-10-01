
import LandTile01 from './components/LandTile01.jsx';
import './index.css'

const lands = [
  { id: 'main-street', name: 'Main Street', emoji: '🏛️' },
  { id: 'adventureland', name: 'Adventureland', emoji: '🌴' },
  { id: 'fantasyland', name: 'Fantasyland', emoji: '🧚' },
]

export default function App() {
  return (
    <main className="app-shell">
      <h1>Step 01 – Static Layout</h1>
      <div className="map-grid">
        {lands.map(l => <LandTile01 key={l.id} land={l} />)}
      </div>
      <div className="panel small">All tiles are static components rendered from an array.</div>
    </main>
  )
}
