import { socials } from '../content.js'

// Brand glyphs drawn inline so no external requests are needed.
const ICONS = {
  email: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M3.5 7 12 13.5 20.5 7" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3zM9.5 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.31-.03-3-1.83-3-1.83 0-2.11 1.43-2.11 2.9V21h-4z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.2" cy="6.8" r="1.3" fill="currentColor" stroke="none" />
    </svg>
  ),
  substack: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M4 4h16v2.4H4zM4 9h16v2.4H4zM4 14h16v6l-8-3.6L4 20z" />
    </svg>
  ),
}

// Avatar: real image if provided in content.js, else a monogram disc.
export default function SocialTiles() {
  return (
    <div className="social-grid">
      {socials.map((s) => (
        <a className={`social-tile s-${s.id}`} href={s.url} target={s.id === 'email' ? undefined : '_blank'} rel="noreferrer" key={s.id}>
          <span className="social-avatar">
            {s.img ? <img src={s.img} alt="" /> : <span className="social-mono">RD</span>}
            <span className="social-badge">{ICONS[s.id]}</span>
          </span>
          <span className="social-meta">
            <span className="social-label">{s.label}</span>
            <span className="social-handle">{s.handle}</span>
          </span>
          <span className="social-arrow" aria-hidden="true">↗</span>
        </a>
      ))}
    </div>
  )
}
