import { useState } from 'react'
import Button from '../components/Button'

function Contact() {
  const [status, setStatus] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = form.get('name')
    const email = form.get('email')
    const message = form.get('message')
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
    setStatus('Opening your email app...')
    setSent(true)
    window.location.href = `mailto:chhamsotheary99@gmail.com?subject=${subject}&body=${body}`
    setTimeout(() => setSent(false), 5000)
  }

  const info = [
    { icon: 'bi-envelope', label: 'Email', value: 'chhamsotheary99@gmail.com', href: 'mailto:chhamsotheary99@gmail.com' },
    { icon: 'bi-telegram', label: 'Telegram', value: 'sothearychham20', href: 'https://t.me/sothearychham20' },
    { icon: 'bi-linkedin', label: 'LinkedIn', value: 'chham-sotheary-187341405', href: 'https://www.linkedin.com/in/chham-sotheary-187341405/' },
    { icon: 'bi-github', label: 'GitHub', value: 'ChhamSotheary', href: 'https://github.com/ChhamSotheary' },
  ]

  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-layout">
        <div className="contact-copy">
          <div className="contact-badge">04 / Get in touch</div>
          <h2>Let's build something together.</h2>
          <p>Have a question or opportunity? I would be happy to connect.</p>
          <div className="contact-info">
            {info.map((item) => (
              <a key={item.label} className="contact-item" href={item.href} target={item.href.startsWith('mailto') ? undefined : '_blank'} rel={item.href.startsWith('mailto') ? undefined : 'noreferrer'} aria-label={item.label}>
                <span className="contact-icon"><i className={`bi ${item.icon}`} aria-hidden="true"></i></span>
                <span className="contact-text"><strong>{item.label}</strong><span>{item.value}</span></span>
              </a>
            ))}
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <div className="form-field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" required placeholder="Your name" />
            </div>
            <div className="form-field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required placeholder="you@email.com" />
            </div>
            <div className="form-field form-field-full">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" required rows="5" placeholder="Tell me about your idea"></textarea>
            </div>
          </div>
          <Button type="submit" className="submit-btn">Send message</Button>
          {sent && (
            <p className="form-status sent" role="status">Message ready to send &mdash; your email app should open shortly.</p>
          )}
          {status && !sent && <p className="form-status" role="status">{status}</p>}
        </form>
      </div>
    </section>
  )
}

export default Contact
