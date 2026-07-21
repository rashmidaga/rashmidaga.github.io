import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'
import Play from './pages/Play.jsx'
import About from './pages/About.jsx'
import { CursorGlow } from './motion.jsx'

export default function App() {
  const location = useLocation()

  // Sub-pages open at the top; re-trigger the page fade on every route change.
  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <>
      <CursorGlow />
      <Header />
      <div className="page-fade" key={location.pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/play" element={<Play />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
      <div className="grain" aria-hidden="true" />
    </>
  )
}
