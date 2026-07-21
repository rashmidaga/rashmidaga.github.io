import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { hero, marquee, work, portfolio, contact, links } from '../content.js'
import { Reveal, SplitWords, Magnetic } from '../motion.jsx'
import Marquee from '../components/Marquee.jsx'
import Footer from '../components/Footer.jsx'
import HeroCanvas from '../components/HeroCanvas.jsx'
import EmailThing from '../components/EmailThing.jsx'
import FlipCard from '../components/FlipCard.jsx'
import QuoteDeck from '../components/QuoteDeck.jsx'
import ShippedStage from '../components/ShippedStage.jsx'
import SocialTiles from '../components/SocialTiles.jsx'
import { ParkingArt } from '../components/Illustrations.jsx'

function Accent({ text }) {
  return text.split(/\*(.*?)\*/g).map((part, i) =>
    i % 2 ? <em className="accent-serif" key={i}>{part}</em> : part,
  )
}

export default function Home() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1))
      setTimeout(() => el?.scrollIntoView({ behavior: 'smooth' }), 60)
    }
  }, [location])

  return (
    <main className="v4">
      {/* ---------- HERO (dark) ---------- */}
      <section className="v4-hero" id="top">
        <HeroCanvas />
        <div className="v4-wrap hero-grid">
          <div className="hero-copy">
            <a className="hero-greeting resume-link" href={links.resume} download="Rashmi_Daga_PM.pdf">
              {hero.greeting} <span className="resume-hint">⤓ {hero.greetingHint}</span>
            </a>
            <h1 className="hero-headline">
              <SplitWords text={hero.headline} startDelay={250} />
            </h1>
            <Reveal delay={600}>
              <p className="hero-intro">{hero.intro}</p>
            </Reveal>
            <Reveal delay={760} className="hero-ctas">
              <Magnetic>
                <a className="btn btn-primary" href="#contact">{hero.primaryCta}</a>
              </Magnetic>
              <Magnetic>
                <a className="btn btn-ghost" href="#shipped">
                  {hero.secondaryCta} <span className="btn-arrow">↓</span>
                </a>
              </Magnetic>
            </Reveal>
          </div>
          <Reveal delay={450} className="deck-col">
            <QuoteDeck hint={hero.deckHint} />
          </Reveal>
        </div>
        <div className="hero-bottom"><Marquee items={marquee} /></div>
      </section>

      {/* ---------- SHIPPED (sticky crossfade stage) ---------- */}
      <ShippedStage />

      {/* ---------- WORK (horizontal timeline, newest first) ---------- */}
      <section className="v4-light" id="work">
        <div className="v4-wrap">
          <Reveal>
            <p className="eyebrow">{work.eyebrow}</p>
            <h2 className="section-title">{work.heading}</h2>
            <p className="section-sub">{work.sub}</p>
          </Reveal>
        </div>
        <div className="v4-wrap">
          <div className="vtl">
            {work.entries.map((e, i) => (
              <Reveal delay={60} className="vtl-item" key={e.org + e.role}>
                <div className={`vtl-entry${i % 2 ? ' right' : ''}`}>
                  <div className="vtl-card">
                    <p className="tline-period">{e.period}</p>
                    <h3>{e.org}</h3>
                    <p className="tline-role">{e.role}</p>
                    <p className="tline-context">{e.context}</p>
                    {(e.metrics.length || e.award) ? (
                      <div className="tline-metrics">
                        {e.metrics.map((m) => <span className="metric-chip" key={m}>{m}</span>)}
                        {e.award ? <span className="metric-chip award">🏆 {e.award}</span> : null}
                      </div>
                    ) : null}
                  </div>
                  <span className="vtl-year accent-serif">{e.year}</span>
                  <span className="vtl-dot" aria-hidden="true" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PORTFOLIO (3D flip cards) ---------- */}
      <section className="v4-light alt" id="portfolio">
        <div className="v4-wrap">
          <Reveal>
            <p className="eyebrow">{portfolio.eyebrow}</p>
            <h2 className="section-title">{portfolio.heading}</h2>
            <p className="section-sub">{portfolio.sub}</p>
          </Reveal>
          {portfolio.groups.map((g, gi) => (
            <Reveal delay={gi * 100} key={g.label}>
              <p className="group-label">{g.label}</p>
              <div className={`flip-grid${g.items.some((i) => i.featured) ? ' has-featured' : ''}`}>
                {g.items.map((item) => (
                  <FlipCard
                    item={item}
                    art={item.theme === 'blueprint' ? <ParkingArt /> : null}
                    key={item.title}
                  />
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* fades the page from its light half into the dark finish */}
      <div className="v4-bridge" aria-hidden="true" />

      {/* ---------- CONTACT (dark, socials right) ---------- */}
      <section className="v4-contact" id="contact">
        <div className="v4-wrap contact-grid">
          <Reveal>
            <p className="eyebrow on-dark-eyebrow">{contact.eyebrow}</p>
            <h2 className="contact-headline"><Accent text={contact.heading} /></h2>
            <p className="contact-line">{contact.line}</p>
            <EmailThing placeholder={contact.placeholder} button={contact.button} subject={contact.subject} dark />
          </Reveal>
          <Reveal delay={160}>
            <SocialTiles />
          </Reveal>
        </div>
        <Footer dark />
      </section>
    </main>
  )
}
