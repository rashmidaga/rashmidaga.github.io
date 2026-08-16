import { useEffect, useRef, useState } from 'react'
import { links } from '../content.js'
import { read as READ, tbr as TBR, series as SERIES } from '../books.js'

// A real shelf. Spine thickness comes from the book's page count, the colour
// from its own cover art, and the title is stacked word over word the way it
// is printed on a physical spine. Hover to read it, click to open the cover.
// Series stand together as a boxed set and open to show every volume.

const STORE = 'rashmi.library.recs.v1'
const coverUrl = (book, size) =>
  book.isbn
    ? `https://covers.openlibrary.org/b/isbn/${book.isbn}-${size}.jpg`
    : `https://covers.openlibrary.org/b/id/${book.cover}-${size}.jpg`
const hasArt = (book) => Boolean(book.cover || book.isbn)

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

function Spine({ book, onOpen, onHover }) {
  const { words, face, width, height } = layout(book)
  const plain = PLAIN[hash(book.title) % PLAIN.length]

  return (
    <button
      className={`spine${hasArt(book) ? ' has-cover' : ''}`}
      style={{
        '--w': `${width}px`,
        '--h': `${height}px`,
        '--face': `${face}px`,
        '--plain': plain,
        ...(hasArt(book) ? { backgroundImage: `url(${coverUrl(book, 'M')})` } : null),
      }}
      onClick={() => onOpen({ kind: 'book', book })}
      onMouseEnter={(e) => onHover(book, e.currentTarget)}
      onFocus={(e) => onHover(book, e.currentTarget)}
      onMouseLeave={() => onHover(null)}
      onBlur={() => onHover(null)}
      aria-label={`Open ${book.title}`}
    >
      <span className="spine-wash" aria-hidden="true" />
      <span className="spine-title">
        {words.map((w, i) => <span className="spine-word" key={i}>{w}</span>)}
      </span>
      <span className="spine-sheen" aria-hidden="true" />
    </button>
  )
}

// A whole series, standing together like a boxed set.
function SeriesUnit({ set, onOpen, onHover }) {
  const height = Math.round(Math.max(238, Math.min(322, 214 + set.volumes.length * 9)))
  const sub = `${set.author} · ${set.volumes.length} books`
  return (
    <button
      className="series-unit"
      style={{ '--h': `${height}px` }}
      onClick={() => onOpen({ kind: 'series', set })}
      onMouseEnter={(e) => onHover({ title: set.title, author: sub }, e.currentTarget)}
      onFocus={(e) => onHover({ title: set.title, author: sub }, e.currentTarget)}
      onMouseLeave={() => onHover(null)}
      onBlur={() => onHover(null)}
      aria-label={`Open the ${set.title} series, ${set.volumes.length} books`}
    >
      <span className="series-stack" aria-hidden="true">
        {set.volumes.map((v, i) => (
          <span
            className="series-vol"
            key={i}
            style={{
              width: `${Math.round(Math.max(16, Math.min(30, 12 + (v.pages || 320) / 26)))}px`,
              ...(hasArt(v) ? { backgroundImage: `url(${coverUrl(v, 'M')})` } : null),
            }}
          />
        ))}
      </span>
      <span className="series-wash" aria-hidden="true" />
      <span className="series-band">
        <span className="series-name">{set.title.toUpperCase()}</span>
        <span className="series-n">{set.volumes.length} books</span>
      </span>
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
                {hasArt(v)
                  ? <img src={coverUrl(v, 'M')} alt={`Cover of ${v.title}`} loading="lazy" />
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
          {hasArt(book)
            ? <img src={coverUrl(book, 'L')} alt={`Cover of ${book.title}`} />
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

// One shelf. The hover tip lives here rather than inside each spine: the
// spine strip scrolls sideways, and a scroller clips its children on both
// axes, which is what made the label bleed off the edge.
function Shelf({ label, count, children }) {
  const [tip, setTip] = useState(null)
  const rowRef = useRef(null)

  const onHover = (book, el) => {
    if (!book || !el || !rowRef.current) return setTip(null)
    const row = rowRef.current.getBoundingClientRect()
    const box = el.getBoundingClientRect()
    const centre = box.left + box.width / 2 - row.left
    // keep the tip fully inside the shelf so it can never bleed off
    const HALF = 130
    const x = Math.max(HALF + 6, Math.min(row.width - HALF - 6, centre))
    setTip({ ...book, x })
  }

  return (
    <section className="shelf-unit">
      <header className="shelf-head">
        <span className="shelf-name accent-serif">{label}</span>
        <span className="shelf-rule" aria-hidden="true" />
        <span className="shelf-n">{count}</span>
      </header>
      <div className="shelf-row" ref={rowRef}>
        {tip ? (
          <span className="shelf-tip" style={{ left: `${tip.x}px` }}>
            <strong>{tip.title}</strong>
            {tip.author ? <em>{tip.author}</em> : null}
          </span>
        ) : null}
        <div className="spines">{children(onHover)}</div>
        <div className="shelf-plank" aria-hidden="true" />
      </div>
    </section>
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

      <Shelf label="Read" count={READ.length + seriesVolumes}>
        {(onHover) => (
          <>
            {READ.map((book) => (
              <Spine book={book} onOpen={setOpen} onHover={onHover} key={book.title} />
            ))}
            {SERIES.map((set) => (
              <SeriesUnit set={set} onOpen={setOpen} onHover={onHover} key={set.title} />
            ))}
          </>
        )}
      </Shelf>

      <Shelf label="To read" count={TBR.length + recs.length}>
        {(onHover) => (
          <>
            {[...TBR, ...recs].map((book, i) => (
              <Spine book={book} onOpen={setOpen} onHover={onHover} key={book.title + i} />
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
          </>
        )}
      </Shelf>

      {open ? <Modal item={open} onClose={() => setOpen(null)} /> : null}
    </div>
  )
}
