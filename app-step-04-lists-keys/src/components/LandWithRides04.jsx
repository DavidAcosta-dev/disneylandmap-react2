// Presentational: land with rides list (Step 04)
export default function LandWithRides04({ land }) {
  return (
    <div className="land" aria-label={land.name}>
      <h3>{land.emoji} {land.name}</h3>
      <div className="small">Guests: {land.people}</div>
      <ul className="rides">
        {land.rides.map(r => <li key={r}>{r}</li>)}
      </ul>
    </div>
  )
}
