import { useEffect, useRef, useState } from 'react'
import { shipped } from '../content.js'

/* Full-bleed scene backgrounds painted to match the real apps. */

function DoseScene() {
  return (
    <svg className="scene-art" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="dg-wash" cx="30%" cy="20%" r="90%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#f7f5ef" />
          <stop offset="100%" stopColor="#e9ecdf" />
        </radialGradient>
        <linearGradient id="dg-ever" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0e5744" />
          <stop offset="100%" stopColor="#093a2e" />
        </linearGradient>
        <linearGradient id="dg-mint" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2fd39a" />
          <stop offset="100%" stopColor="#0e7a5a" />
        </linearGradient>
        <linearGradient id="dg-cap" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#2fd39a" />
          <stop offset="50%" stopColor="#2fd39a" />
          <stop offset="50%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#eef2ea" />
        </linearGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#dg-wash)" />
      {/* soft evergreen glow field */}
      <ellipse cx="1150" cy="720" rx="560" ry="380" fill="#0e5744" opacity=".08" />
      <ellipse cx="240" cy="140" rx="420" ry="300" fill="#2fd39a" opacity=".07" />
      {/* weekly organizer, oversized and soft */}
      <g opacity=".9">
        <rect x="880" y="480" width="460" height="250" rx="26" fill="#ffffff" stroke="#eae6da" strokeWidth="2" />
        {[0,1,2,3,4,5,6].map((i) => (
          <g key={i}>
            <rect x={904 + i * 60} y={548} width="48" height="60" rx="12" fill={i < 3 ? '#e3f0ea' : '#f3f0e8'} stroke="#eae6da" />
            {i < 3 ? <path d={`M${918 + i * 60} 578 l 8 8 l 14 -16`} stroke="#0e7a5a" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <circle cx={928 + i * 60} cy={578} r="7" fill="#d9d4c5" />}
            <text x={928 + i * 60} y={532} textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="15" fontWeight="600" fill="#99a49c">{'MTWTFSS'[i]}</text>
          </g>
        ))}
        <rect x="904" y="636" width="200" height="16" rx="8" fill="#e3f0ea" />
        <rect x="904" y="664" width="140" height="16" rx="8" fill="#f0ede3" />
        <circle cx="1300" cy="656" r="26" fill="url(#dg-mint)" />
        <path d="M1288 656 l 8 8 l 16 -18" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* dose ring clock */}
      <g transform="translate(775 715)">
        <circle r="150" fill="#ffffff" stroke="#eae6da" strokeWidth="2" />
        <circle r="118" fill="none" stroke="#e3f0ea" strokeWidth="22" />
        <circle r="118" fill="none" stroke="url(#dg-mint)" strokeWidth="22" strokeLinecap="round"
          strokeDasharray="520 742" transform="rotate(-90)" />
        <text y="-6" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="46" fontWeight="700" fill="#1c2420">8:00</text>
        <text y="34" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="19" fill="#62706a">next dose</text>
      </g>
      {/* floating capsules with soft shadows */}
      <g>
        <g transform="rotate(-24 1120 190)">
          <rect x="1040" y="165" width="160" height="56" rx="28" fill="url(#dg-cap)" stroke="#dfe6da" />
          <ellipse cx="1120" cy="238" rx="70" ry="10" fill="#0e5744" opacity=".07" />
        </g>
        <g transform="rotate(14 820 190)">
          <rect x="750" y="164" width="140" height="50" rx="25" fill="url(#dg-cap)" stroke="#dfe6da" />
        </g>
        <circle cx="520" cy="790" r="26" fill="#ffd489" stroke="#e8cf9a" />
        <circle cx="576" cy="826" r="18" fill="#fff" stroke="#eae6da" />
      </g>
      {/* caregiver notification card */}
      <g transform="translate(660 -110) rotate(-4 420 320)">
        <rect x="300" y="270" width="330" height="96" rx="20" fill="#0e5744" opacity=".97" />
        <circle cx="348" cy="318" r="22" fill="#2fd39a" opacity=".9" />
        <path d="M340 318 l 6 6 l 11 -13" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" />
        <rect x="384" y="298" width="180" height="13" rx="6.5" fill="#e3f0ea" opacity=".95" />
        <rect x="384" y="322" width="120" height="12" rx="6" fill="#9fc7b6" opacity=".8" />
      </g>
    </svg>
  )
}

function BallastScene() {
  return (
    <svg className="scene-art" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="bl-wash" cx="70%" cy="18%" r="95%">
          <stop offset="0%" stopColor="#161b26" />
          <stop offset="55%" stopColor="#0b0d11" />
          <stop offset="100%" stopColor="#06070a" />
        </radialGradient>
        <linearGradient id="bl-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f2c76a" />
          <stop offset="100%" stopColor="#c8912f" />
        </linearGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#bl-wash)" />
      <ellipse cx="1080" cy="260" rx="520" ry="340" fill="#e8b046" opacity=".05" />
      {/* allocation rings */}
      <g transform="translate(1060 430)">
        <circle r="200" fill="none" stroke="#1f2430" strokeWidth="30" />
        <circle r="200" fill="none" stroke="url(#bl-gold)" strokeWidth="30" strokeLinecap="round" strokeDasharray="700 1257" transform="rotate(-90)" />
        <circle r="150" fill="none" stroke="#1f2430" strokeWidth="22" />
        <circle r="150" fill="none" stroke="#4ea3f0" strokeWidth="22" strokeLinecap="round" strokeDasharray="420 943" transform="rotate(-90)" opacity=".85" />
        <circle r="108" fill="none" stroke="#1f2430" strokeWidth="16" />
        <circle r="108" fill="none" stroke="#37c96b" strokeWidth="16" strokeLinecap="round" strokeDasharray="240 679" transform="rotate(-90)" opacity=".85" />
        <text y="-4" textAnchor="middle" fontFamily="'Space Grotesk', sans-serif" fontSize="44" fontWeight="700" fill="#e8ebf1">64 / 36</text>
        <text y="34" textAnchor="middle" fontFamily="'JetBrains Mono', monospace" fontSize="16" fill="#8b93a3">target mix</text>
      </g>
      {/* drift spark line */}
      <g transform="translate(800 700)" opacity=".95">
        <rect x="-30" y="-160" width="560" height="330" rx="22" fill="#14171e" stroke="#1f2430" strokeWidth="2" />
        <polyline points="10,90 70,60 130,84 190,30 250,52 310,-6 370,18 430,-38 480,-20"
          fill="none" stroke="url(#bl-gold)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <g fill="#e8b046">
          <circle cx="190" cy="30" r="7" /><circle cx="310" cy="-6" r="7" /><circle cx="430" cy="-38" r="7" />
        </g>
        <line x1="10" y1="110" x2="480" y2="110" stroke="#1f2430" strokeWidth="2" />
        <text x="10" y="150" fontFamily="'JetBrains Mono', monospace" fontSize="16" fill="#8b93a3">drift from target</text>
        <text x="480" y="150" textAnchor="end" fontFamily="'JetBrains Mono', monospace" fontSize="18" fontWeight="600" fill="#f0616d">+4.2%</text>
      </g>
      {/* ticker chips */}
      <g fontFamily="'JetBrains Mono', monospace" fontSize="15">
        <rect x="620" y="120" width="150" height="44" rx="10" fill="#14171e" stroke="#1f2430" />
        <text x="642" y="148" fill="#37c96b">VTI +1.2%</text>
        <rect x="800" y="120" width="150" height="44" rx="10" fill="#14171e" stroke="#1f2430" />
        <text x="822" y="148" fill="#f0616d">BND -0.4%</text>
      </g>
    </svg>
  )
}

const SCENES = { doseguide: DoseScene, ballast: BallastScene }

/* Degrees-style scrolly: a tall container drives a sticky, full-screen stage.
   Whole scenes crossfade; inside the active scene the title lands first,
   the explanation a beat later, then the demo button. */
export default function ShippedStage() {
  const wrapRef = useRef(null)
  const [active, setActive] = useState(0)
  const n = shipped.scenes.length

  useEffect(() => {
    const onScroll = () => {
      const el = wrapRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const total = el.offsetHeight - innerHeight
      const passed = Math.min(Math.max(-rect.top, 0), total)
      const frac = total > 0 ? passed / total : 0
      setActive(Math.min(n - 1, Math.floor(frac * n)))
    }
    addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => removeEventListener('scroll', onScroll)
  }, [n])

  return (
    <div className="ship-scrolly" ref={wrapRef} id="shipped" style={{ height: `${n * 170 + 30}vh` }}>
      <div className="ship-stage">
        {shipped.scenes.map((s, i) => {
          const Scene = SCENES[s.scene]
          return (
            <div className={`scene scene-${s.scene}${i === active ? ' on' : ''}`} key={s.title}>
              <Scene />
              <div className="scene-content">
                <p className="scene-eyebrow">{shipped.eyebrow} · {String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</p>
                <h2 className="scene-title">{s.title}</h2>
                <p className="scene-what">{s.what}</p>
                <div className="scene-cta">
                  <a className="btn scene-btn" href={s.demoUrl} target="_blank" rel="noreferrer">Try the demo ↗</a>
                  <span className="scene-tag">{s.tag}</span>
                </div>
              </div>
            </div>
          )
        })}
        <div className="scene-dots" aria-hidden="true">
          {shipped.scenes.map((s, i) => (
            <span className={`scene-dot${i === active ? ' on' : ''}`} key={i} />
          ))}
        </div>
      </div>
    </div>
  )
}
