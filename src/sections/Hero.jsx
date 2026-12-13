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
          <p className="hero-intro">Junior Frontend Developer</p>
          <h1><span>CHHAM</span><strong>SOTHEARY.</strong></h1>
          <p className="hero-role">I’m learning to build thoughtful experiences for the web.</p>
          <p className="hero-description">I’m growing my frontend skills by creating responsive interfaces with HTML, CSS, JavaScript, React, and Bootstrap.</p>
          <div className="hero-actions">
            <Button href="#projects">View my work</Button>
            <Button href="#contact" variant="secondary">Get in touch <i className="bi bi-arrow-up-right" aria-hidden="true"></i></Button>
            <Button href="/cv.pdf" variant="secondary" download="Chham-Sotheary-CV.pdf">
              Download CV <i className="bi bi-download" aria-hidden="true"></i>
            </Button>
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
          <i className="bi bi-stars hero-spark hero-spark-one" aria-hidden="true"></i>
          <i className="bi bi-stars hero-spark hero-spark-two" aria-hidden="true"></i>
          <div className="portrait-frame">
            <Img src="/images/profile.png" alt="Portrait of CHHAM SOTHEARY" />
          </div>
          <div className="portrait-label">
            <i className="bi bi-code-slash" aria-hidden="true"></i>
            <span>Junior<br /><strong>Frontend<br />Developer</strong></span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
