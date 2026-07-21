import { links } from '../content.js'

// Side Quests: a pin board. Quest pages pinned to the board, scribbled notes
// around them, and a dashed slot where visitors can send in a quest idea.
export default function SideQuests({ quests, scribbles, submit }) {
  const sendIdea = () => {
    const subject = encodeURIComponent(submit.subject)
    const body = encodeURIComponent(submit.body)
    window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`
  }

  return (
    <div className="questboard">
      {quests.map((q, i) => (
        <div
          className="quest-page"
          style={{ '--rot': `${((i % 4) - 1.5) * 1.8}deg` }}
          key={i}
        >
          <span className="quest-pin" aria-hidden="true" />
          <span className="quest-emoji" aria-hidden="true">{q.emoji}</span>
          <p>{q.text}</p>
          {q.status ? <span className="quest-status">{q.status}</span> : null}
        </div>
      ))}
      {scribbles.map((s, i) => (
        <span
          className="quest-scribble"
          style={{ '--rot': `${((i % 3) - 1) * 4}deg` }}
          key={`s${i}`}
          aria-hidden="true"
        >
          {s}
        </span>
      ))}
      <button className="quest-page quest-add" style={{ '--rot': '1.5deg' }} onClick={sendIdea}>
        <span className="quest-pin" aria-hidden="true" />
        <span className="quest-emoji" aria-hidden="true">＋</span>
        <p>{submit.label}</p>
      </button>
    </div>
  )
}
