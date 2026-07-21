import { useState } from 'react'

// A card that flips on hover or tap. Front: project name + tag.
// Back: what was achieved, plus optional links out.
export default function FlipCard({ item, art = null }) {
  const [tapped, setTapped] = useState(false)
  return (
    <div
      className={`flip flip-${item.theme || 'teardown'}${item.featured ? ' featured' : ''}${tapped ? ' tapped' : ''}`}
      tabIndex={0}
      onClick={(e) => { if (!e.target.closest('a')) setTapped(!tapped) }}
    >
      <div className="flip-inner">
        <div className="flip-face flip-front">
          <span className="flip-glyph" aria-hidden="true" />
          {item.featured && art ? <span className="flip-art">{art}</span> : null}
          <span className="flip-tag">{item.tag}</span>
          <h3>{item.title}</h3>
          <span className="flip-hint" aria-hidden="true">flip ↻</span>
        </div>
        <div className="flip-face flip-back">
          <p className="flip-achieved">{item.achieved}</p>
          {item.metric ? <span className="flip-metric">{item.metric}</span> : null}
          <div className="flip-links">
            {item.demoUrl ? (
              <a href={item.demoUrl} target="_blank" rel="noreferrer" className="flip-go">Demo ↗</a>
            ) : null}
            {item.caseUrl ? (
              <a href={item.caseUrl} target="_blank" rel="noreferrer" className="flip-go">Case study ↗</a>
            ) : null}
            {!item.demoUrl && !item.caseUrl ? (
              <span className="flip-soon">{item.soon || 'Write-up coming soon'}</span>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
