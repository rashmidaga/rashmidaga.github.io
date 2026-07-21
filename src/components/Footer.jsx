import { links } from '../content.js'

export default function Footer({ dark = false }) {
  return (
    <footer className={`site-footer${dark ? ' on-dark' : ''}`}>
      <span>© {new Date().getFullYear()} Rashmi Daga · run like a product</span>
      <nav>
        <a href={`mailto:${links.email}`}>Email</a>
        <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={links.substack} target="_blank" rel="noreferrer">Substack</a>
        <a href={links.resume} download="Rashmi_Daga_PM.pdf">Resume</a>
      </nav>
    </footer>
  )
}
