import { useEffect, useState } from 'react'
import { regions } from '../places.js'
import { SCENES, PALETTES } from './Scenes.jsx'

// Places as a wall of small postcards, grouped by region. Each one is drawn
// from a landscape archetype recoloured per place, so 41 cards still feel
// individual. Click one and it opens full size.

function Art({ place, id }) {
  const Scene = SCENES[place.scene] || SCENES.city
  const pal = { ...PALETTES[place.pal % PALETTES.length], id }
  return (
    <svg viewBox="0 0 200 150" role="img" aria-label={`Illustration of ${place.name}`}>
      <Scene p={pal} />
    </svg>
  )
}

function Stamp({ place, index, onOpen }) {
  return (
    <button
      className="stamp"
      style={{ '--tilt': `${((index % 5) - 2) * 0.8}deg` }}
      onClick={() => onOpen(place)}
      aria-label={`Open the postcard from ${place.name}`}
    >
      <span className="stamp-art"><Art place={place} id={`s${index}`} /></span>
      <span className="stamp-name">{place.name}</span>
    </button>
  )
}

export default function Postcards() {
  const [open, setOpen] = useState(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const total = regions.reduce((n, r) => n + r.places.length, 0)

  return (
    <div className="places">
      <p className="library-count">{total} places</p>

      {regions.map((region, ri) => (
        <section className="region" key={region.name}>
          <header className="shelf-head">
            <span className="shelf-name accent-serif">{region.name}</span>
            <span className="shelf-rule" aria-hidden="true" />
            <span className="shelf-n">{region.places.length}</span>
          </header>
          <div className="stamp-grid">
            {region.places.map((place, i) => (
              <Stamp place={place} index={ri * 20 + i} onOpen={setOpen} key={place.name} />
            ))}
          </div>
        </section>
      ))}

      {open ? (
        <div className="cover-modal" role="dialog" aria-modal="true" onClick={() => setOpen(null)}>
          <div className="postcard-sheet" onClick={(e) => e.stopPropagation()}>
            <button className="cover-close" onClick={() => setOpen(null)} aria-label="Close">×</button>
            <div className="postcard-big">
              <Art place={open} id="big" />
            </div>
            <div className="postcard-foot">
              <div>
                <h3>{open.name}</h3>
                {open.note ? <p>{open.note}</p> : null}
              </div>
              <span className="postcard-mark accent-serif">visited</span>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
