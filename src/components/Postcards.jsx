import { useEffect, useState } from 'react'
import {
  MumbaiArt, AmsterdamArt, ViennaArt, BostonArt, TravelArt, CityArt,
} from './Illustrations.jsx'

const ART = { mumbai: MumbaiArt, amsterdam: AmsterdamArt, vienna: ViennaArt, boston: BostonArt, travel: TravelArt, city: CityArt }

// Travel as a rack of postcards. Click one and it opens a little photo reel
// for that place (illustrated frames until real photos are added).
export default function Postcards({ cards }) {
  const [active, setActive] = useState(null)
  const [frame, setFrame] = useState(0)

  const card = active
  const frames = card ? (card.photos && card.photos.length ? card.photos : [{ art: card.art }]) : []

  useEffect(() => {
    if (!card || frames.length < 2) return
    const t = setInterval(() => setFrame((f) => (f + 1) % frames.length), 1100)
    return () => clearInterval(t)
  }, [card, frames.length])

  useEffect(() => {
    if (!card) return
    const onKey = (e) => e.key === 'Escape' && setActive(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [card])

  return (
    <>
      <div className="postcard-rack">
        {cards.map((c, i) => {
          const Art = ART[c.art] || TravelArt
          return (
            <button
              className="postcard postcard-btn"
              style={{ '--tilt': `${((i % 3) - 1) * 1.6}deg` }}
              key={c.id}
              onClick={() => { setFrame(0); setActive(c) }}
              aria-label={`Open postcards from ${c.label}`}
            >
              <span className="postcard-art"><Art /></span>
              <span className="postcard-stamp accent-serif">{String(i + 1).padStart(2, '0')}</span>
              <span className="postcard-place">{c.label}</span>
            </button>
          )
        })}
      </div>

      {card && (
        <div className="travel-modal" role="dialog" aria-modal="true" onClick={() => setActive(null)}>
          <div className="travel-reel" onClick={(e) => e.stopPropagation()}>
            <button className="reel-close" onClick={() => setActive(null)} aria-label="Close">×</button>
            <div className="reel-stage">
              {frames.map((f, i) => {
                const Art = ART[f.art] || TravelArt
                return (
                  <div className={`reel-frame${i === frame ? ' show' : ''}`} key={i}>
                    {f.img ? <img src={f.img} alt={card.label} /> : <Art />}
                  </div>
                )
              })}
            </div>
            <div className="reel-caption">
              <span className="accent-serif">{card.label}</span>
              {(!card.photos || card.photos.length === 0) && (
                <span className="reel-note">Real photos going up soon</span>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
