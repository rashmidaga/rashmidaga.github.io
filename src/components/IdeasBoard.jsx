// A board of sticky notes for ideas and plans, with a couple of dashed
// "add yours" slots at the end. Notes come from content.js.
export default function IdeasBoard({ notes, addLabel }) {
  return (
    <div className="ideas-board">
      {notes.map((note, i) => (
        <div className="sticky" style={{ '--rot': `${((i % 4) - 1.5) * 1.4}deg`, '--tone': i % 3 }} key={i}>
          <span className="pin-dot" aria-hidden="true" />
          <p>{note.text}</p>
        </div>
      ))}
      <div className="sticky sticky-add" style={{ '--rot': '1deg' }}>
        <span className="add-plus" aria-hidden="true">+</span>
        <p>{addLabel}</p>
      </div>
    </div>
  )
}
