import { useEffect, useState } from 'react'

const links = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Education', '#education'],
  ['Lessons', '#lessons'],
  ['Projects', '#projects'],
  ['Certificates', '#certificates'],
  ['Contact', '#contact'],
]

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24)
    updateHeader()
    window.addEventListener('scroll', updateHeader)
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="container navbar-custom" aria-label="Primary navigation">
        <a className="brand" href="#home" onClick={() => setOpen(false)} aria-label="Chham Sotheary, home">
          <i className="bi bi-code-slash" aria-hidden="true"></i>
          <span>CHHAM SOTHEARY</span>
        </a>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-menu" aria-label="Toggle navigation" onClick={() => setOpen((value) => !value)}>
          <i className={`bi ${open ? 'bi-x' : 'bi-list'}`} aria-hidden="true"></i>
        </button>
        <div id="primary-menu" className={`nav-menu ${open ? 'is-open' : ''}`}>
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </div>
        <a className="nav-cta" href="#contact">Hire me <i className="bi bi-arrow-up-right" aria-hidden="true"></i></a>
      </nav>
    </header>
  )
}

export default Navbar
