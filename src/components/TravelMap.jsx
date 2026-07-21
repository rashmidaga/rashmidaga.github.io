import { useEffect, useState } from 'react'
import {
  TravelArt, CityArt, MumbaiArt, AmsterdamArt, ViennaArt, BostonArt,
} from './Illustrations.jsx'

const ART = {
  travel: TravelArt, city: CityArt,
  mumbai: MumbaiArt, amsterdam: AmsterdamArt, vienna: ViennaArt, boston: BostonArt,
}

// A pin board of places. Click a pin to open a modal that auto-plays that
// place's photos like a little movie. Until real photos are added, it plays
// an illustrated placeholder frame.
export default function TravelMap({ pins }) {
  const [active, setActive] = useState(null) // pin object or null
  const [frame, setFrame] = useState(0)

  const pin = active
  const frames = pin ? (pin.photos && pin.photos.length ? pin.photos : [{ art: pin.art }]) : []

  // Auto-advance the "movie" while the modal is open.
  useEffect(() => {
    if (!pin || frames.length < 2) return
    const t = setInterval(() => setFrame((f) => (f + 1) % frames.length), 1100)
    return () => clearInterval(t)
  }, [pin, frames.length])

  // Close on Escape.
  useEffect(() => {
    if (!pin) return
    const onKey = (e) => e.key === 'Escape' && setActive(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [pin])

  const openPin = (p) => {
    setFrame(0)
    setActive(p)
  }

  return (
    <>
      <div className="travel-board">
        <div className="travel-grid" aria-hidden="true" />
        {pins.map((p) => (
          <button
            key={p.id}
            className="map-pin"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            onClick={() => openPin(p)}
            aria-label={`Open photos from ${p.label}`}
          >
            <span className="map-pin-dot" />
            <span className="map-pin-label">{p.label}</span>
          </button>
        ))}
      </div>

      {pin && (
        <div className="travel-modal" role="dialog" aria-modal="true" onClick={() => setActive(null)}>
          <div className="travel-reel" onClick={(e) => e.stopPropagation()}>
            <button className="reel-close" onClick={() => setActive(null)} aria-label="Close">×</button>
            <div className="reel-stage">
              {frames.map((f, i) => {
                const Art = ART[f.art] || TravelArt
                return (
                  <div className={`reel-frame${i === frame ? ' show' : ''}`} key={i}>
                    {f.img ? <img src={f.img} alt={pin.label} /> : <Art />}
                  </div>
                )
              })}
            </div>
            <div className="reel-caption">
              <span className="accent-serif">{pin.label}</span>
              {(!pin.photos || pin.photos.length === 0) && (
                <span className="reel-note">Real photos going up soon</span>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
