import { useState } from 'react'
import { links } from '../content.js'

// A small input. Whatever they type becomes the body of an email to you,
// opened in their own mail app. No backend, nothing to maintain.
export default function EmailThing({ placeholder, button, subject, dark = false }) {
  const [msg, setMsg] = useState('')

  const open = (e) => {
    e.preventDefault()
    const body = encodeURIComponent(msg)
    const subj = encodeURIComponent(subject || '')
    window.location.href = `mailto:${links.email}?subject=${subj}&body=${body}`
  }

  return (
    <form className={`email-thing${dark ? ' on-dark' : ''}`} onSubmit={open}>
      <input
        type="text"
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        placeholder={placeholder}
        aria-label="Your message"
      />
      <button type="submit" className="btn btn-primary">{button}</button>
    </form>
  )
}
