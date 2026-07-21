import { play, links } from '../content.js'
import { Reveal } from '../motion.jsx'
import Footer from '../components/Footer.jsx'
import Bookshelf from '../components/Bookshelf.jsx'
import Postcards from '../components/Postcards.jsx'
import SideQuests from '../components/SideQuests.jsx'

export default function Play() {
  const { reading, travelling, sideQuests, writing } = play
  return (
    <main className="subpage">
      <div className="subpage-inner">
        <Reveal>
          <h1 className="page-title">
            {play.heading}<span className="accent-serif">.</span>
          </h1>
          <p className="page-sub accent-serif">{play.sub}</p>
        </Reveal>

        {/* 1 · READING */}
        <section className="play-section" id="reading">
          <Reveal>
            <p className="eyebrow">{reading.eyebrow}</p>
            <h2 className="play-h2">{reading.heading}</h2>
            <p className="play-blurb">{reading.blurb}</p>
          </Reveal>
          <Reveal delay={120}>
            <Bookshelf shelves={reading.shelves} swap={reading.swap} />
          </Reveal>
        </section>

        {/* 2 · TRAVELLING */}
        <section className="play-section" id="travelling">
          <Reveal>
            <p className="eyebrow">{travelling.eyebrow}</p>
            <h2 className="play-h2">{travelling.heading}</h2>
            <p className="play-blurb">{travelling.blurb}</p>
          </Reveal>
          <Reveal delay={120}>
            <Postcards cards={travelling.cards} />
          </Reveal>
        </section>

        {/* 3 · SIDE QUESTS */}
        <section className="play-section" id="side-quests">
          <Reveal>
            <p className="eyebrow">{sideQuests.eyebrow}</p>
            <h2 className="play-h2">{sideQuests.heading}</h2>
            <p className="play-blurb">{sideQuests.blurb}</p>
          </Reveal>
          <Reveal delay={120}>
            <SideQuests quests={sideQuests.quests} scribbles={sideQuests.scribbles} submit={sideQuests.submit} />
          </Reveal>
        </section>

        {/* 4 · WRITING */}
        <section className="play-section" id="writing">
          <Reveal>
            <p className="eyebrow">{writing.eyebrow}</p>
            <h2 className="play-h2">{writing.heading}</h2>
            <p className="play-blurb">{writing.blurb}</p>
            <div className="writing-links">
              <a className="btn btn-primary" href={links.substack} target="_blank" rel="noreferrer">{writing.cta}</a>
            </div>
          </Reveal>
        </section>
      </div>
      <Footer />
    </main>
  )
}
