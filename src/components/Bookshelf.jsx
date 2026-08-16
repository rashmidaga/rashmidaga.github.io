import { useState } from 'react'
import { links } from '../content.js'

// A wall of real-looking book spines standing on a shelf.
// Titles are set UPRIGHT (letters stacked the right way up) so they read
// straight on, no head tilting. Hover a spine to pull it off the shelf.

// Spine colours picked to look like a real shelf: deep, slightly dusty,
// each with the ink colour that stays readable on it.
const PALETTE = [
  { bg: '#2f3a6b', ink: '#eef1fb', band: '#c9a227' },
  { bg: '#7a2e2e', ink: '#fbeee9', band: '#e0c088' },
  { bg: '#274a3a', ink: '#eaf3ec', band: '#cbb26a' },
  { bg: '#c08a2e', ink: '#241c10', band: '#5c4210' },
  { bg: '#2b2f38', ink: '#e9ecf2', band: '#8e7a4a' },
  { bg: '#5c3b6e', ink: '#f3ecf7', band: '#d4b483' },
  { bg: '#1f5a63', ink: '#e8f4f5', band: '#d8b96a' },
  { bg: '#a8532c', ink: '#fdf0e6', band: '#f0cf9a' },
  { bg: '#d3c3a4', ink: '#2c2a26', band: '#7a6540' },
  { bg: '#3d4a2a', ink: '#eef2e6', band: '#c3b371' },
]

// Stable per-title pick, so a book keeps its colour between visits.
const hash = (s) => {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h
}

// Upright letters stack one per line and each one advances about 1.33x the
// font size (measured, not guessed). So the title length drives both the
// type size and how tall the book has to stand for it to fit.
const CAP = 340 // tallest a book may stand
const FLOOR = 200 // shortest
const PAD = 48 // room taken by the printed bands top and bottom
const ADV = 1.33 // vertical advance per character, as a multiple of font size

function Spine({ book, index }) {
  const full = book.title
  const raw = book.short || full
  const h = hash(full + index)
  const skin = PALETTE[h % PALETTE.length]

  // biggest type that lets the whole title fit inside a full-height spine
  const face = Math.min(13, Math.max(8.5, (CAP - PAD) / (raw.length * ADV)))
  const advance = face * ADV
  const height = Math.max(FLOOR, Math.min(CAP, Math.round(PAD + raw.length * advance)))
  const width = 30 + (h % 5) * 4 // 30 to 46px

  const maxChars = Math.floor((height - 46) / advance)
  const display = raw.length > maxChars ? `${raw.slice(0, maxChars - 1).trimEnd()}…` : raw

  return (
    <div
      className="spine"
      /* scoped names on purpose: plain --bg/--ink would shadow the global
         theme tokens that the hover card relies on */
      style={{
        '--sp-bg': skin.bg,
        '--sp-ink': skin.ink,
        '--sp-band': skin.band,
        '--h': `${height}px`,
        '--w': `${width}px`,
        '--face': `${face}px`,
      }}
      tabIndex={0}
    >
      <span className="spine-band top" aria-hidden="true" />
      <span className="spine-title">{display}</span>
      <span className="spine-band bottom" aria-hidden="true" />
      <span className="spine-sheen" aria-hidden="true" />
      <span className="spine-pop">
        <strong>{full}</strong>
        {book.note ? <em>{book.note}</em> : null}
      </span>
    </div>
  )
}

export default function Bookshelf({ shelves, swap }) {
  const [adding, setAdding] = useState(false)
  const [value, setValue] = useState('')
  const [guests, setGuests] = useState([])

  const submit = (e) => {
    e.preventDefault()
    const title = value.trim()
    if (!title) return
    setGuests((g) => [...g, { title, note: 'Thanks for the recommendation.' }])
    setValue('')
    setAdding(false)
    const subject = encodeURIComponent(swap.subject)
    const body = encodeURIComponent(`${swap.body}${title}`)
    window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`
  }

  const total = shelves.reduce((n, s) => n + s.books.length, 0) + guests.length

  return (
    <div className="library">
      <p className="library-count">{total} volumes</p>

      {shelves.map((shelf, si) => (
        <section className="shelf-unit" key={shelf.label}>
          <header className="shelf-head">
            <span className="shelf-name accent-serif">{shelf.label}</span>
            <span className="shelf-rule" aria-hidden="true" />
            <span className="shelf-n">
              {shelf.books.length + (shelf.ghost ? guests.length : 0)}
            </span>
          </header>

          <div className="shelf-row">
            <div className="spines">
              {shelf.books.map((book, bi) => (
                <Spine book={book} index={si * 20 + bi} key={book.title} />
              ))}

              {shelf.ghost && guests.map((book, gi) => (
                <Spine book={book} index={90 + gi} key={`g${gi}`} />
              ))}

              {shelf.ghost && (
                adding ? (
                  <form className="spine-form" onSubmit={submit}>
                    <input
                      autoFocus
                      type="text"
                      value={value}
                      onChange={(e) => setValue(e.target.value)}
                      onBlur={() => { if (!value.trim()) setAdding(false) }}
                      placeholder="Book title…"
                      aria-label="Recommend a book"
                    />
                    <button type="submit">Add it</button>
                  </form>
                ) : (
                  <button
                    className="spine spine-ghost"
                    onClick={() => setAdding(true)}
                    title={swap.hint}
                  >
                    <span className="spine-title">RECOMMEND ONE</span>
                    <span className="spine-pop"><strong>{swap.hint}</strong></span>
                  </button>
                )
              )}
            </div>
            <div className="shelf-plank" aria-hidden="true" />
          </div>
        </section>
      ))}
    </div>
  )
}
