import Button from '../components/Button'
import Img from '../components/ui/Img'

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="hero-status-row">
            <p className="hero-status"><span aria-hidden="true"></span> Available for opportunities</p>
            <p className="hero-location">Phnom Penh, Cambodia</p>
          </div>
          <p className="hero-intro">Hi, I’m <span className="hero-wave" aria-hidden="true">👋</span></p>
          <h1><span>CHHAM</span><strong>SOTHEARY.</strong></h1>
          <p className="hero-role">I’m learning to build <span className="hero-highlight">thoughtful experiences</span> for the web.</p>
          <p className="hero-description">I’m growing my frontend skills by creating responsive interfaces with HTML, CSS, JavaScript, React, and Bootstrap.</p>
          <div className="hero-actions">
            <Button href="#projects">View My Work <i className="bi bi-arrow-right" aria-hidden="true"></i></Button>
            <Button href={`${import.meta.env.BASE_URL}cv.pdf`} variant="secondary" download="Chham-Sotheary-CV.pdf">
              Download CV <i className="bi bi-download" aria-hidden="true"></i>
            </Button>
          </div>
          <div className="hero-socials" aria-label="Social media links">
            <a href="https://github.com/ChhamSotheary" target="_blank" rel="noreferrer" aria-label="GitHub"><i className="bi bi-github" aria-hidden="true"></i></a>
            <a href="https://www.linkedin.com/in/chham-sotheary-187341405/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="bi bi-linkedin" aria-hidden="true"></i></a>
            <a href="https://t.me/sothearychham20" target="_blank" rel="noreferrer" aria-label="Telegram"><i className="bi bi-telegram" aria-hidden="true"></i></a>
            <a href="mailto:chhamsotheary99@gmail.com" aria-label="Email"><i className="bi bi-envelope" aria-hidden="true"></i></a>
          </div>
          <div className="hero-technologies">
            <p>Currently learning</p>
            <div className="technology-icons" aria-label="HTML, CSS, JavaScript, React, Bootstrap, Figma, and Git">
              <i className="bi bi-filetype-html" aria-hidden="true"></i>
              <i className="bi bi-filetype-css" aria-hidden="true"></i>
              <i className="bi bi-filetype-js" aria-hidden="true"></i>
              <i className="bi bi-diagram-3" aria-hidden="true"></i>
              <i className="bi bi-bootstrap" aria-hidden="true"></i>
              <i className="bi bi-vector-pen" aria-hidden="true"></i>
              <i className="bi bi-git" aria-hidden="true"></i>
            </div>
          </div>
        </div>
        <div className="hero-visual" aria-label="Developer profile portrait">
          <div className="hero-dots" aria-hidden="true"></div>
          <span className="hero-orbit-ring" aria-hidden="true"></span>
          <span className="hero-code-chip" aria-hidden="true"><i className="bi bi-code-slash"></i></span>
          <i className="bi bi-stars hero-spark hero-spark-one" aria-hidden="true"></i>
          <i className="bi bi-stars hero-spark hero-spark-two" aria-hidden="true"></i>
          <div className="portrait-frame">
            <Img src={`${import.meta.env.BASE_URL}images/profile.png`} alt="Portrait of CHHAM SOTHEARY" />
          </div>
          <div className="portrait-label">
            <i className="bi bi-code-slash" aria-hidden="true"></i>
            <span><strong>Junior Frontend Developer</strong><br /><span className="portrait-online"><span className="online-dot" aria-hidden="true"></span>Online</span></span>
          </div>
          <div className="portrait-badge-edu" aria-hidden="true">
            <i className="bi bi-mortarboard-fill"></i>
            <span>Computer Science Student<br /><strong>Norton University</strong></span>
          </div>
          <div className="hero-platform" aria-hidden="true">
            <span className="platform-layer layer-one"></span>
            <span className="platform-layer layer-two"></span>
          </div>
        </div>
      </div>

      <div className="container hero-info-bar">
        <div className="hero-info-item">
          <i className="bi bi-trophy hero-info-icon icon-purple" aria-hidden="true"></i>
          <div>
            <p className="hero-info-label">Learning Journey</p>
            <p className="hero-info-value">On Going</p>
          </div>
        </div>
        <div className="hero-info-item">
          <i className="bi bi-laptop hero-info-icon icon-blue" aria-hidden="true"></i>
          <div>
            <p className="hero-info-label">Web Technologies</p>
            <p className="hero-info-value">HTML · CSS · JavaScript</p>
          </div>
        </div>
        <div className="hero-info-item">
          <i className="bi bi-bullseye hero-info-icon icon-cyan" aria-hidden="true"></i>
          <div>
            <p className="hero-info-label">Future Goal</p>
            <p className="hero-info-value">Full-Stack Developer</p>
          </div>
        </div>
        <div className="hero-info-item">
          <i className="bi bi-heart hero-info-icon icon-purple" aria-hidden="true"></i>
          <div>
            <p className="hero-info-label">Passion</p>
            <p className="hero-info-value">Coding &amp; Innovation</p>
          </div>
        </div>
      </div>

      <a href="#about" className="hero-scroll" aria-label="Scroll down to the About section">
        <span className="hero-scroll-line" aria-hidden="true"></span>
        <span className="scroll-mouse" aria-hidden="true"><span></span></span>
        <span className="hero-scroll-text">Scroll Down</span>
        <i className="bi bi-chevron-down hero-scroll-arrow" aria-hidden="true"></i>
        <span className="hero-scroll-line" aria-hidden="true"></span>
      </a>
    </section>
  )
}

export default Hero
