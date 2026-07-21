import { useEffect, useRef, useState, cloneElement } from 'react'

// Reveals on scroll-in. Anything already on screen reveals immediately,
// and a safety timer guarantees content is never left hidden.
export function Reveal({ children, delay = 0, y = 28, className = '', as: Tag = 'div' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reveal = () => el.classList.add('in')
    // Already in (or near) the viewport? Show it now, no waiting on IO.
    const vh = window.innerHeight || document.documentElement.clientHeight
    if (el.getBoundingClientRect().top < vh * 0.95) {
      reveal()
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          reveal()
          io.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    io.observe(el)
    // Ultimate safety net: never leave content stuck invisible.
    const fallback = setTimeout(reveal, 2600)
    return () => {
      io.disconnect()
      clearTimeout(fallback)
    }
  }, [])
  return (
    <Tag
      ref={ref}
      className={`rv ${className}`}
      style={{ '--rv-delay': `${delay}ms`, '--rv-y': `${y}px` }}
    >
      {children}
    </Tag>
  )
}

// Splits text into words that rise in one after another.
export function SplitWords({ text, startDelay = 0, step = 55, className = '' }) {
  const words = text.split(' ')
  return (
    <span className={`split ${className}`} aria-label={text.replaceAll('*', '')}>
      {words.map((w, i) => {
        const italic = w.startsWith('*') || w.endsWith('*')
        const clean = w.replaceAll('*', '')
        return (
          <span className="split-mask" aria-hidden="true" key={i}>
            <span
              className={`split-word${italic ? ' accent-serif' : ''}`}
              style={{ animationDelay: `${startDelay + i * step}ms` }}
            >
              {clean}
            </span>
          </span>
        )
      })}
    </span>
  )
}

// Counts a number up when it becomes visible.
export function CountUp({ value, suffix = '', duration = 1400 }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const t0 = performance.now()
        const tick = (t) => {
          const p = Math.min((t - t0) / duration, 1)
          const eased = 1 - Math.pow(1 - p, 4)
          setN(Math.round(eased * value))
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value, duration])
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  )
}

// Pulls its child gently toward the cursor.
export function Magnetic({ children, strength = 0.28 }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(pointer: coarse)').matches) return
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const x = e.clientX - (r.left + r.width / 2)
      const y = e.clientY - (r.top + r.height / 2)
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`
    }
    const leave = () => {
      el.style.transform = 'translate(0, 0)'
    }
    el.addEventListener('mousemove', move)
    el.addEventListener('mouseleave', leave)
    return () => {
      el.removeEventListener('mousemove', move)
      el.removeEventListener('mouseleave', leave)
    }
  }, [strength])
  return cloneElement(children, { ref })
}

// 3D tilt + pointer-tracked shine, used by the project cards.
export function useTilt(max = 7) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(pointer: coarse)').matches) return
    const move = (e) => {
      const r = el.getBoundingClientRect()
      const px = (e.clientX - r.left) / r.width
      const py = (e.clientY - r.top) / r.height
      el.style.setProperty('--rx', `${(0.5 - py) * max}deg`)
      el.style.setProperty('--ry', `${(px - 0.5) * max}deg`)
      el.style.setProperty('--mx', `${px * 100}%`)
      el.style.setProperty('--my', `${py * 100}%`)
    }
    const leave = () => {
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
    }
    el.addEventListener('mousemove', move)
    el.addEventListener('mouseleave', leave)
    return () => {
      el.removeEventListener('mousemove', move)
      el.removeEventListener('mouseleave', leave)
    }
  }, [max])
  return ref
}

// Soft orange glow that trails the cursor (desktop only).
export function CursorGlow() {
  const ref = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const el = ref.current
    let x = innerWidth / 2, y = innerHeight / 3
    let tx = x, ty = y
    let raf
    const move = (e) => {
      tx = e.clientX
      ty = e.clientY
    }
    const loop = () => {
      x += (tx - x) * 0.08
      y += (ty - y) * 0.08
      if (el) el.style.transform = `translate(${x - 260}px, ${y - 260}px)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('mousemove', move)
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('mousemove', move)
      cancelAnimationFrame(raf)
    }
  }, [])
  return <div className="cursor-glow" ref={ref} aria-hidden="true" />
}
