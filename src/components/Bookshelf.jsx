import { useState } from 'react'
import { links } from '../content.js'

// Two shelves side by side: Read and To-read. Spines show the full title;
// hovering pops the one-line note. The TBR shelf ends with a ghost spine:
// click it and you can actually type a book. It lands on the shelf right
// away and opens an email so the recommendation reaches her.
const SPINES = ['#c2410c', '#9a3412', '#8a6a4f', '#b8764e', '#7c4a2d', '#a3543a', '#d4874f', '#6e7f5c']

export default function Bookshelf({ shelves, swap }) {
  const [adding, setAdding] = useState(false)
  const [value, setValue] = useState('')
  const [guests, setGuests] = useState([]) // books visitors add, this session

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

  return (
    <div className="bookshelf-row">
      {shelves.map((shelf, si) => (
        <div className="shelf" key={shelf.label}>
          <div className="shelf-books">
            {shelf.books.map((book, bi) => (
              <div
                className="book-spine"
                key={book.title}
                style={{
                  '--spine': SPINES[(si * 3 + bi) % SPINES.length],
                  '--h': `${168 + ((bi * 13 + si * 7) % 46)}px`,
                }}
                tabIndex={0}
              >
                <span className="book-title">{book.title}</span>
                {book.note ? <span className="book-note">{book.note}</span> : null}
              </div>
            ))}

            {/* books added by visitors this session */}
            {shelf.ghost && guests.map((book, gi) => (
              <div
                className="book-spine guest-spine"
                key={`g${gi}`}
                style={{ '--spine': SPINES[(gi + 4) % SPINES.length], '--h': `${176 + ((gi * 11) % 34)}px` }}
                tabIndex={0}
              >
                <span className="book-title">{book.title}</span>
                <span className="book-note">{book.note}</span>
              </div>
            ))}

            {shelf.ghost && (
              adding ? (
                <form className="book-add-form" onSubmit={submit}>
                  <input
                    autoFocus
                    type="text"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                    onBlur={() => { if (!value.trim()) setAdding(false) }}
                    placeholder="Book title…"
                    aria-label="Recommend a book"
                  />
                  <button type="submit" className="book-add-go">Add</button>
                </form>
              ) : (
                <button
                  className="book-spine ghost-spine"
                  onClick={() => setAdding(true)}
                  title={swap.hint}
                >
                  <span className="book-title">+ your pick?</span>
                  <span className="book-note">{swap.hint}</span>
                </button>
              )
            )}
          </div>
          <div className="shelf-plank" />
          <span className="shelf-label accent-serif">{shelf.label}</span>
        </div>
      ))}
    </div>
  )
}
