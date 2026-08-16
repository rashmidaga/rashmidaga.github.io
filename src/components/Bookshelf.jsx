import { useEffect, useState } from 'react'
import { links } from '../content.js'
import { read as READ, tbr as TBR } from '../books.js'

// A real shelf. Each spine is sized from the book's actual page count and
// tinted by its own cover art. Click one and the cover opens.
// Recommendations left by visitors are kept in this browser so they are
// still on the shelf after a refresh.

const STORE = 'rashmi.library.recs.v1'
const coverUrl = (id, size) => `https://covers.openlibrary.org/b/id/${id}-${size}.jpg`

// fallback spine colours, only used when a book has no cover
const PLAIN = ['#2f3a6b', '#7a2e2e', '#274a3a', '#5c3b6e', '#1f5a63', '#a8532c', '#3d4a2a']
const hash = (s) => {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h
}

// Upright letters advance about 1.33x the font size (measured), so the type
// has to be sized against the height the page count already gave the book.
const ADV = 1.33
const H_CAP = 304

// Page count is the honest driver of thickness; height gets a gentle nudge
// from it too, so the chunky books also stand a little taller.
const dims = (book) => {
  const pages = book.pages || 280
  const h = hash(book.title)
  const width = Math.round(Math.max(26, Math.min(64, 20 + pages / 13)))
  const height = Math.round(Math.max(196, Math.min(H_CAP, 190 + pages / 9 + (h % 22))))
  return { width, height }
}

// Pick the largest readable size that fits, growing the book a little if that
// helps, and only trimming the label once nothing else will do.
const fitTitle = (label, baseHeight) => {
  for (const face of [12.5, 11.5, 10.5, 9.5, 9, 8.5, 8]) {
    const need = Math.round(30 + label.length * face * ADV)
    if (need <= baseHeight) return { display: label, face, height: baseHeight }
    if (need <= H_CAP) return { display: label, face, height: need }
  }
  const face = 8
  const max = Math.floor((baseHeight - 30) / (face * ADV))
  return { display: `${label.slice(0, Math.max(1, max - 1)).trimEnd()}…`, face, height: baseHeight }
}

function Spine({ book, onOpen }) {
  const base = dims(book)
  const width = base.width
  const plain = PLAIN[hash(book.title) % PLAIN.length]
  const { display, face, height } = fitTitle(book.short || book.title, base.height)

  return (
    <button
      className={`spine${book.cover ? ' has-cover' : ''}`}
      style={{
        '--w': `${width}px`,
        '--h': `${height}px`,
        '--face': `${face}px`,
        '--plain': plain,
        ...(book.cover ? { backgroundImage: `url(${coverUrl(book.cover, 'M')})` } : null),
      }}
      onClick={() => onOpen(book)}
      title={`${book.title}${book.author ? ` — ${book.author}` : ''}`}
      aria-label={`Open ${book.title}`}
    >
      <span className="spine-wash" aria-hidden="true" />
      <span className="spine-title">{display}</span>
      <span className="spine-sheen" aria-hidden="true" />
    </button>
  )
}

function CoverModal({ book, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="cover-modal" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="cover-sheet" onClick={(e) => e.stopPropagation()}>
        <button className="cover-close" onClick={onClose} aria-label="Close">×</button>
        <div className="cover-art">
          {book.cover ? (
            <img src={coverUrl(book.cover, 'L')} alt={`Cover of ${book.title}`} />
          ) : (
            <div className="cover-blank"><span>{book.title}</span></div>
          )}
        </div>
        <div className="cover-meta">
          <h3>{book.title}</h3>
          {book.author ? <p className="cover-author">{book.author}</p> : null}
          <ul className="cover-facts">
            {book.pages ? <li><span>Pages</span><b>{book.pages}</b></li> : null}
            {book.year ? <li><span>First published</span><b>{book.year}</b></li> : null}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default function Bookshelf({ swap }) {
  const [open, setOpen] = useState(null)
  const [adding, setAdding] = useState(false)
  const [value, setValue] = useState('')
  const [recs, setRecs] = useState([])

  // bring back anything recommended on an earlier visit
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) || '[]')
      if (Array.isArray(saved)) setRecs(saved)
    } catch { /* ignore unreadable storage */ }
  }, [])

  const submit = (e) => {
    e.preventDefault()
    const title = value.trim()
    if (!title) return
    const next = [...recs, { title, cover: null, pages: 260, recommended: true }]
    setRecs(next)
    try { localStorage.setItem(STORE, JSON.stringify(next)) } catch { /* storage full or blocked */ }
    setValue('')
    setAdding(false)
    const subject = encodeURIComponent(swap.subject)
    const body = encodeURIComponent(`${swap.body}${title}`)
    window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`
  }

  const shelves = [
    { label: 'Read', books: READ },
    { label: 'To read', books: [...TBR, ...recs], ghost: true },
  ]

  return (
    <div className="library">
      <p className="library-count">{READ.length + TBR.length + recs.length} volumes</p>

      {shelves.map((shelf) => (
        <section className="shelf-unit" key={shelf.label}>
          <header className="shelf-head">
            <span className="shelf-name accent-serif">{shelf.label}</span>
            <span className="shelf-rule" aria-hidden="true" />
            <span className="shelf-n">{shelf.books.length}</span>
          </header>

          <div className="shelf-row">
            <div className="spines">
              {shelf.books.map((book, i) => (
                <Spine book={book} onOpen={setOpen} key={book.title + i} />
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
                  <button className="spine spine-ghost" onClick={() => setAdding(true)} title={swap.hint}>
                    <span className="spine-title">RECOMMEND ONE</span>
                  </button>
                )
              )}
            </div>
            <div className="shelf-plank" aria-hidden="true" />
          </div>
        </section>
      ))}

      {open ? <CoverModal book={open} onClose={() => setOpen(null)} /> : null}
    </div>
  )
}
