import { useEffect, useRef, useState } from 'react'

// An animated donut. If suffix is '%', the ring fills to `value` percent.
// Otherwise it fills fully and just shows the number (e.g. "3 products").
export default function StatRing({ value, suffix = '', caption = '', size = 108 }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  const [go, setGo] = useState(false)
  const r = 46
  const circ = 2 * Math.PI * r
  const isPct = suffix === '%'
  const pct = isPct ? Math.min(value, 100) : 100

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let done = false
    const run = () => {
      if (done) return
      done = true
      setGo(true)
      const t0 = performance.now()
      const dur = 1300
      const tick = (t) => {
        const p = Math.min((t - t0) / dur, 1)
        const eased = 1 - Math.pow(1 - p, 4)
        setN(Math.round(eased * value))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }
    const vh = window.innerHeight || document.documentElement.clientHeight
    if (el.getBoundingClientRect().top < vh * 0.9) {
      run()
      return
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect()
          run()
        }
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    const fallback = setTimeout(run, 2600)
    return () => {
      io.disconnect()
      clearTimeout(fallback)
    }
  }, [value])

  return (
    <div className="stat-ring" ref={ref} style={{ width: size }}>
      <svg viewBox="0 0 108 108" width={size} height={size}>
        <circle cx="54" cy="54" r={r} fill="none" stroke="var(--line)" strokeWidth="8" />
        <circle
          cx="54" cy="54" r={r} fill="none" stroke="var(--accent)" strokeWidth="8"
          strokeLinecap="round" transform="rotate(-90 54 54)"
          strokeDasharray={circ}
          strokeDashoffset={go ? circ - (circ * pct) / 100 : circ}
          style={{ transition: 'stroke-dashoffset 1.3s cubic-bezier(0.22,0.61,0.21,1)' }}
        />
        <text x="54" y="60" textAnchor="middle" className="ring-num">{n}{suffix}</text>
      </svg>
      {caption ? <span className="ring-caption">{caption}</span> : null}
    </div>
  )
}
