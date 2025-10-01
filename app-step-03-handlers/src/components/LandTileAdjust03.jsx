// Presentational: land tile with + / - controls (Step 03)
import React from 'react'
export default function LandTileAdjust03({ land, onChange }) {
  const dec = () => onChange(land.id, land.people - 10);
  const inc = () => onChange(land.id, land.people + 10)
  return (
    <div className="land" aria-label={land.name}>
      <h3>{land.emoji} {land.name}</h3>
      <div className="controls-row">
        <button onClick={dec}>-10</button>
        <div className="small">Guests: {land.people}</div>
        <button onClick={inc}>+10</button>
      </div>
    </div>
  )
}

//----📝NOTE:
// We set up dec and inc functions to call the onChange prop with the updated people count. 
// Why not just call onChange directly in the JSX? Because we need to pass a function to the onClick handler, not call it immediately.
// We could also use an inline arrow function in the JSX, but defining them here keeps the JSX cleaner. for example, we could do: <button onClick={() => onChange(land.id, land.people - 10)}>-10</button> but that creates a new function on every render, which can be less efficient if there are many buttons. By defining dec and inc outside the return(JSX), we create the functions once per render cycle.
