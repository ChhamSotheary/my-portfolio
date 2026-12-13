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
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')
  const [activeLink, setActiveLink] = useState('home')

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24)
    updateHeader()
    window.addEventListener('scroll', updateHeader)
    return () => window.removeEventListener('scroll', updateHeader)
  }, [])

  useEffect(() => {
    document.documentElement.setAttribute('data-bs-theme', theme)
  }, [theme])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id)
          }
        })
      },
      { threshold: 0.15, rootMargin: '-80px 0% -35% 0%' }
    )
    links.forEach(([, href]) => {
      const el = document.getElementById(href.slice(1))
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const scrollToSection = (href) => {
    setActiveLink(href.slice(1))
    const el = document.getElementById(href.slice(1))
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.setAttribute('data-bs-theme', newTheme)
    localStorage.setItem('theme', newTheme)
    setTheme(newTheme)
  }

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="container navbar-custom" aria-label="Primary navigation">
        <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); setOpen(false); scrollToSection('#home'); }} aria-label="Chham Sotheary, home">
          <i className="bi bi-code-slash" aria-hidden="true"></i>
          <span>CHHAM SOTHEARY</span>
        </a>
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="primary-menu" aria-label="Toggle navigation" onClick={() => setOpen((value) => !value)}>
          <i className={`bi ${open ? 'bi-x' : 'bi-list'}`} aria-hidden="true"></i>
        </button>
        <div id="primary-menu" className={`nav-menu ${open ? 'is-open' : ''}`}>
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className={`nav-link ${activeLink === href.slice(1) ? 'is-active' : ''}`}
              onClick={(e) => {
                e.preventDefault()
                setOpen(false)
                scrollToSection(href)
              }}
            >
              {label}
            </a>
          ))}
        </div>
        <a className="nav-cta" href="#contact" onClick={(e) => { e.preventDefault(); setOpen(false); scrollToSection('#contact'); }}>Hire me <i className="bi bi-arrow-up-right" aria-hidden="true"></i></a>
        <button className="theme-toggle btn btn-sm" type="button" onClick={toggleTheme} aria-label="Toggle dark mode">
          <i className={`bi ${theme === 'dark' ? 'bi-sun-fill' : 'bi-moon-stars'}`} aria-hidden="true"></i>
        </button>
      </nav>
    </header>
  )
}

export default Navbar