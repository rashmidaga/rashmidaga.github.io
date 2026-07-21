import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { links } from '../content.js'

export default function Header() {
  const location = useLocation()
  const navigate = useNavigate()
  const [onDark, setOnDark] = useState(false)

  // The page runs light to dark, so the header inverts once the dark
  // half is under it. Watches whatever section sits behind the bar.
  useEffect(() => {
    const check = () => {
      const bar = 40
      const darkZones = document.querySelectorAll('.v4-contact, .scene-ballast.on, .v4-bridge')
      let dark = false
      darkZones.forEach((z) => {
        const r = z.getBoundingClientRect()
        if (r.top <= bar && r.bottom >= bar) dark = true
      })
      setOnDark(dark)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [location.pathname])

  // Smooth-scroll to a home-page section; navigate home first if needed.
  const toSection = (id) => (e) => {
    e.preventDefault()
    if (location.pathname !== '/') {
      navigate('/#' + id)
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className={`site-header${onDark ? ' on-dark' : ''}`}>
      <div className="header-inner">
        <Link to="/" className="wordmark">
          Rashmi <span className="accent-serif">Daga</span>
        </Link>
        <nav className="site-nav">
          <a href="/#work" onClick={toSection('work')}>Work</a>
          <a href="/#portfolio" onClick={toSection('portfolio')}>Portfolio</a>
          <NavLink to="/play">Play</NavLink>
          <NavLink to="/about">About</NavLink>
          <a className="btn btn-ink btn-small" href={links.linkedin} target="_blank" rel="noreferrer">Connect</a>
        </nav>
      </div>
    </header>
  )
}
