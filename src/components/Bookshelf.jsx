import { useEffect, useState } from 'react'
import { links } from '../content.js'
import { read as READ, tbr as TBR, series as SERIES } from '../books.js'

// A real shelf. Spine thickness comes from the book's page count, the colour
// from its own cover art, and the title is stacked word over word the way it
// is printed on a physical spine. Hover to read it, click to open the cover.
// Series stand together as a boxed set and open to show every volume.

const STORE = 'rashmi.library.recs.v1'
const coverUrl = (id, size) => `https://covers.openlibrary.org/b/id/${id}-${size}.jpg`

const PLAIN = ['#2f3a6b', '#7a2e2e', '#274a3a', '#5c3b6e', '#1f5a63', '#a8532c', '#3d4a2a']
const hash = (s) => {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h
}

// Words sit horizontally, so the spine has to be wide enough for the longest
// one. Roughly 0.62em per uppercase character in the display face.
const CHAR_W = 0.62
const MAX_INNER = 88

const layout = (book) => {
  const label = (book.short || book.title).toUpperCase()
  const words = label.split(/\s+/)
  const longest = words.reduce((n, w) => Math.max(n, w.length), 0)

  let face = 8
  for (const f of [11.5, 10.5, 9.5, 8.5, 8]) {
    if (longest * CHAR_W * f <= MAX_INNER) { face = f; break }
  }

  const pages = book.pages || 280
  const h = hash(book.title)
  const byPages = 20 + pages / 13
  const byWord = longest * CHAR_W * face + 20
  const width = Math.round(Math.max(48, Math.min(106, Math.max(byPages, byWord))))

  const titleH = words.length * face * 1.34 + 40
  const pageH = 190 + pages / 9 + (h % 22)
  const height = Math.round(Math.max(198, Math.min(322, Math.max(pageH, titleH))))

  return { words, face, width, height }
}

function HoverLabel({ book, sub }) {
  return (
    <span className="spine-label">
      <strong>{book.title}</strong>
      {sub ? <em>{sub}</em> : book.author ? <em>{book.author}</em> : null}
    </span>
  )
}

function Spine({ book, onOpen }) {
  const { words, face, width, height } = layout(book)
  const plain = PLAIN[hash(book.title) % PLAIN.length]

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
      onClick={() => onOpen({ kind: 'book', book })}
      aria-label={`Open ${book.title}`}
    >
      <span className="spine-wash" aria-hidden="true" />
      <span className="spine-title">
        {words.map((w, i) => <span className="spine-word" key={i}>{w}</span>)}
      </span>
      <span className="spine-sheen" aria-hidden="true" />
      <HoverLabel book={book} />
    </button>
  )
}

// A whole series, standing together like a boxed set.
function SeriesUnit({ set, onOpen }) {
  const height = Math.round(Math.max(238, Math.min(322, 214 + set.volumes.length * 9)))
  return (
    <button
      className="series-unit"
      style={{ '--h': `${height}px` }}
      onClick={() => onOpen({ kind: 'series', set })}
      aria-label={`Open the ${set.title} series, ${set.volumes.length} books`}
    >
      <span className="series-stack" aria-hidden="true">
        {set.volumes.map((v, i) => (
          <span
            className="series-vol"
            key={i}
            style={{
              width: `${Math.round(Math.max(16, Math.min(30, 12 + (v.pages || 320) / 26)))}px`,
              ...(v.cover ? { backgroundImage: `url(${coverUrl(v.cover, 'M')})` } : null),
            }}
          />
        ))}
      </span>
      <span className="series-wash" aria-hidden="true" />
      <span className="series-band">
        <span className="series-name">{set.title.toUpperCase()}</span>
        <span className="series-n">{set.volumes.length} books</span>
      </span>
      <HoverLabel book={set} sub={`${set.author} · ${set.volumes.length} books`} />
    </button>
  )
}

function Modal({ item, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  if (item.kind === 'series') {
    const { set } = item
    return (
      <div className="cover-modal" role="dialog" aria-modal="true" onClick={onClose}>
        <div className="series-sheet" onClick={(e) => e.stopPropagation()}>
          <button className="cover-close" onClick={onClose} aria-label="Close">×</button>
          <header className="series-head">
            <h3>{set.title}</h3>
            <p>{set.author} · {set.volumes.length} books · {set.pages.toLocaleString()} pages</p>
          </header>
          <div className="series-grid">
            {set.volumes.map((v, i) => (
              <figure className="series-card" key={i}>
                {v.cover
                  ? <img src={coverUrl(v.cover, 'M')} alt={`Cover of ${v.title}`} loading="lazy" />
                  : <div className="cover-blank"><span>{v.title}</span></div>}
                <figcaption>
                  <span className="vol-n">{i + 1}</span>
                  <span className="vol-title">{v.title}</span>
                  {v.pages ? <span className="vol-pages">{v.pages} pp</span> : null}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const { book } = item
  return (
    <div className="cover-modal" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="cover-sheet" onClick={(e) => e.stopPropagation()}>
        <button className="cover-close" onClick={onClose} aria-label="Close">×</button>
        <div className="cover-art">
          {book.cover
            ? <img src={coverUrl(book.cover, 'L')} alt={`Cover of ${book.title}`} />
            : <div className="cover-blank"><span>{book.title}</span></div>}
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

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE) || '[]')
      if (Array.isArray(saved)) setRecs(saved)
    } catch { /* unreadable storage */ }
  }, [])

  const submit = (e) => {
    e.preventDefault()
    const title = value.trim()
    if (!title) return
    const next = [...recs, { title, cover: null, pages: 260, recommended: true }]
    setRecs(next)
    try { localStorage.setItem(STORE, JSON.stringify(next)) } catch { /* blocked */ }
    setValue('')
    setAdding(false)
    const subject = encodeURIComponent(swap.subject)
    const body = encodeURIComponent(`${swap.body}${title}`)
    window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`
  }

  const seriesVolumes = SERIES.reduce((n, s) => n + s.volumes.length, 0)
  const total = READ.length + seriesVolumes + TBR.length + recs.length

  return (
    <div className="library">
      <p className="library-count">{total} volumes</p>

      <section className="shelf-unit">
        <header className="shelf-head">
          <span className="shelf-name accent-serif">Read</span>
          <span className="shelf-rule" aria-hidden="true" />
          <span className="shelf-n">{READ.length + seriesVolumes}</span>
        </header>
        <div className="shelf-row">
          <div className="spines">
            {READ.map((book) => <Spine book={book} onOpen={setOpen} key={book.title} />)}
            {SERIES.map((set) => <SeriesUnit set={set} onOpen={setOpen} key={set.title} />)}
          </div>
          <div className="shelf-plank" aria-hidden="true" />
        </div>
      </section>

      <section className="shelf-unit">
        <header className="shelf-head">
          <span className="shelf-name accent-serif">To read</span>
          <span className="shelf-rule" aria-hidden="true" />
          <span className="shelf-n">{TBR.length + recs.length}</span>
        </header>
        <div className="shelf-row">
          <div className="spines">
            {[...TBR, ...recs].map((book, i) => (
              <Spine book={book} onOpen={setOpen} key={book.title + i} />
            ))}
            {adding ? (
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
                <span className="spine-title">
                  <span className="spine-word">RECOMMEND</span>
                  <span className="spine-word">ONE</span>
                </span>
              </button>
            )}
          </div>
          <div className="shelf-plank" aria-hidden="true" />
        </div>
      </section>

      {open ? <Modal item={open} onClose={() => setOpen(null)} /> : null}
    </div>
  )
}
