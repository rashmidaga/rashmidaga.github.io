import { about, links } from '../content.js'
import { Reveal } from '../motion.jsx'
import Footer from '../components/Footer.jsx'
import EmailThing from '../components/EmailThing.jsx'
import {
  CityArt, TravelArt, BookArt, CoffeeArt, SwimArt, RunArt,
} from '../components/Illustrations.jsx'

const ART = { city: CityArt, travel: TravelArt, book: BookArt, coffee: CoffeeArt, swim: SwimArt, run: RunArt }

export default function About() {
  const c = about.contact
  return (
    <main className="subpage">
      <div className="subpage-inner">
        <Reveal>
          <h1 className="page-title">
            {about.heading}<span className="accent-serif">.</span>
          </h1>
          <p className="page-sub accent-serif">{about.intro}</p>
        </Reveal>

        {/* My story as postcards along a timeline */}
        <div className="story">
          {about.story.map((chapter, i) => {
            const Art = ART[chapter.art] || CityArt
            return (
              <Reveal delay={i * 110} key={i}>
                <article className={`story-card${i % 2 ? ' right' : ''}`}>
                  <div className="postcard">
                    <div className="postcard-art"><Art /></div>
                    <span className="postcard-stamp accent-serif">{String(i + 1).padStart(2, '0')}</span>
                    <span className="postcard-place">{chapter.place}</span>
                  </div>
                  <div className="story-text">
                    <h3>{chapter.title}</h3>
                    <p>{chapter.text}</p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>

        {/* Contact */}
        <section className="about-contact" id="contact">
          <Reveal>
            <p className="eyebrow">{c.eyebrow}</p>
            <h2 className="play-h2">{c.heading}</h2>
          </Reveal>
          <Reveal delay={120}>
            <EmailThing placeholder={c.placeholder} button={c.button} subject={c.subject} />
            <div className="about-links">
              <a className="btn btn-ghost" href={`mailto:${links.email}`}>{c.emailLabel}</a>
              <a className="btn btn-ghost" href={links.linkedin} target="_blank" rel="noreferrer">
                {c.linkedinLabel} ↗
              </a>
            </div>
          </Reveal>
        </section>
      </div>
      <Footer />
    </main>
  )
}
