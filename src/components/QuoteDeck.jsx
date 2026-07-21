import { useEffect, useState } from 'react'
import { recommendations } from '../content.js'

// A deck of recommendation cards showing the full quote. It auto-advances;
// clicking pauses it on the card you are reading (click again to resume).
export default function QuoteDeck({ hint }) {
  const items = recommendations.items
  const [top, setTop] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const t = setInterval(() => setTop((i) => (i + 1) % items.length), 7000)
    return () => clearInterval(t)
  }, [paused, items.length])

  return (
    <div className="deck-wrap">
      <div
        className={`deck${paused ? ' paused' : ''}`}
        onClick={() => setPaused(!paused)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setPaused(!paused)}
        aria-label="Recommendation cards. Click to pause or resume."
      >
        {items.map((r, i) => {
          const pos = (i - top + items.length) % items.length
          return (
            <figure className={`deck-card pos-${pos}`} key={i} aria-hidden={pos !== 0}>
              <span className="deck-mark accent-serif">“</span>
              <blockquote>{r.quote}</blockquote>
              <figcaption>
                <span className="deck-who">{r.who}</span>
                <span className="deck-org">{r.org}</span>
              </figcaption>
            </figure>
          )
        })}
      </div>
      <div className="deck-foot">
        <div className="deck-pips" aria-hidden="true">
          {items.map((_, i) => (
            <span className={`pip${i === top ? ' on' : ''}`} key={i} />
          ))}
        </div>
        <p className="deck-hint">{paused ? 'paused · click to resume' : hint}</p>
      </div>
    </div>
  )
}
