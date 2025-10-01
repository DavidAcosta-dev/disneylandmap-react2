// Presentational: land tile (Step 01)
export default function LandTile01({ land }) {
  return (
    <div className="land" aria-label={land.name}>
      <h3>{land.emoji} {land.name}</h3>
    </div>
  )
}
