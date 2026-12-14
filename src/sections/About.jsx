import { useState, useEffect } from 'react'
import Img from '../components/ui/Img'

const journeyStages = [
  {
    number: '01',
    status: 'Current Learning Journey',
    title: 'Frontend Development',
    desc: 'Currently focusing on HTML, CSS, JavaScript, React, Bootstrap, and responsive web design. Developing practical skills by building projects and improving my understanding of modern frontend development.',
    techs: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Bootstrap'],
    current: true,
    icon: 'bi-code-slash',
  },
  {
    number: '02',
    status: 'Currently Exploring',
    title: 'Currently Exploring Backend Development',
    desc: 'Gradually expanding my knowledge beyond frontend development by learning PHP, MySQL, and Laravel. Building an understanding of server-side programming and database management.',
    techs: ['PHP', 'MySQL', 'Laravel'],
    current: false,
    icon: 'bi-database',
  },
  {
    number: '03',
    status: 'Full Stack Developer',
    title: 'Long-Term Goal',
    desc: 'My long-term ambition is to become a Full Stack Developer who can build complete web applications, from user interfaces to backend systems and database integration.',
    techs: ['Full Stack', 'DevOps', 'Cloud'],
    current: false,
    icon: 'bi-rocket-takeoff',
  },
]

const drivingCards = [
  {
    number: '01',
    title: 'Learning Step by Step',
    desc: 'I believe in consistent progress, starting from the basics and gaining a deeper understanding.',
    image: 'https://images.unsplash.com/photo-1769794371055-54436b54577e?auto=format&fit=crop&w=1200&q=85',
    alt: 'A stack of programming and technology books',
  },
  {
    number: '02',
    title: 'Learning by Building',
    desc: 'I learn better when I build real projects and solve real problems.',
    image: 'https://images.unsplash.com/photo-1778146476147-5f8d4bd03c79?auto=format&fit=crop&w=1200&q=85',
    alt: 'A laptop displaying programming code',
  },
  {
    number: '03',
    title: 'Growing Every Day',
    desc: 'I always aim to improve my skills and become a better developer.',
    image: 'https://images.unsplash.com/photo-1647400994173-25140723080e?auto=format&fit=crop&w=1200&q=85',
    alt: 'A small green plant growing',
  },
]

function About() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )
    const el = document.getElementById('about')
    if (el) observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className={`section about-section${isVisible ? ' is-visible' : ''}`} id="about">
      {/* Section A – Personal Introduction */}
      <div className="container about-layout">
        <p className="about-top-label"><span>About</span><span className="about-top-line" aria-hidden="true"></span></p>
        <div className="about-grid">
          {/* Right: Portrait Showcase */}
          <div className="about-portrait-col">
            <div className="about-portrait-frame">
              <span className="portrait-orbit orbit-one" aria-hidden="true"></span>
              <span className="portrait-orbit orbit-two" aria-hidden="true"></span>
              <div className="about-portrait-img">
                <Img src={`${import.meta.env.BASE_URL}images/profile.png`} alt="Portrait of CHHAM SOTHEARY" loading="lazy" />
              </div>
              <span className="portrait-code-chip" aria-hidden="true"><i className="bi bi-code-slash"></i></span>
              <div className="portrait-status-card">
                <span className="status-dot" aria-hidden="true"></span>
                <span>Open to Frontend Developer Internship</span>
              </div>
            </div>
            <div className="about-portrait-info">
              <div className="about-code-window" aria-hidden="true">
                <div className="about-code-header">
                  <span></span><span></span><span></span>
                  <em>developer.js</em>
                </div>
                <div className="about-code-lines">
                  <p><b className="cl-k">const</b> developer = {'{'}</p>
                  <p>&nbsp;&nbsp;role: <b className="cl-s">'Frontend Developer'</b>,</p>
                  <p>&nbsp;&nbsp;stack: [<b className="cl-s">'React'</b>, <b className="cl-s">'JavaScript'</b>],</p>
                  <p>&nbsp;&nbsp;learning: <b className="cl-k">true</b></p>
                  <p>{'}'};</p>
                </div>
              </div>
              <div className="profile-info">
                <p className="profile-role">Junior Frontend Developer</p>
                <ul className="profile-meta">
                  <li className="meta-item">
                    <i className="bi bi-geo-alt" aria-hidden="true"></i>
                    <span className="meta-label">Location</span>
                    <span className="meta-value">Phnom Penh, Cambodia</span>
                  </li>
                  <li className="meta-item">
                    <i className="bi bi-mortarboard" aria-hidden="true"></i>
                    <span className="meta-label">Education</span>
                    <span className="meta-value">Bachelor's Degree in Computer Science</span>
                  </li>
                  <li className="meta-item">
                    <i className="bi bi-calendar-range" aria-hidden="true"></i>
                    <span className="meta-label">Study Period</span>
                    <span className="meta-value">2024–2027</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Left: Hero Introduction */}
          <div className="about-copy">
            <div className="about-header">
              <p className="about-greeting">Hi, I'm <span className="about-wave" aria-hidden="true">👋</span></p>
              <h2 className="about-name">CHHAM SOTHEARY</h2>
              <p className="about-headline">I believe thoughtful technology and continuous learning create <span className="text-blue-accent">better experiences.</span></p>
            </div>
            <p className="about-desc">
              I'm a Computer Science student at Norton University and an aspiring Frontend Developer based in Phnom Penh, Cambodia. I enjoy turning ideas into practical web experiences while continuously improving my programming and problem-solving skills.
            </p>
            <p className="about-desc">
              I'm passionate about building clean, responsive, and user-friendly web experiences. I enjoy turning ideas into interfaces and continuously improving my development skills through hands-on projects and self-learning.
            </p>
            <p className="about-desc">
              Currently, my main focus is frontend development. I'm working toward becoming a professional Frontend Developer, gaining practical experience, and building a strong foundation for my future career in web development.
            </p>

            <a href="#journey" className="about-learn-more">Learn more <i className="bi bi-arrow-right" aria-hidden="true"></i></a>
            <div className="about-hero-socials" aria-label="Social media links">
              <a href="https://github.com/ChhamSotheary" target="_blank" rel="noreferrer" aria-label="GitHub"><i className="bi bi-github" aria-hidden="true"></i></a>
              <a href="https://www.linkedin.com/in/chham-sotheary-187341405/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="bi bi-linkedin" aria-hidden="true"></i></a>
              <a href="https://t.me/sothearychham20" target="_blank" rel="noreferrer" aria-label="Telegram"><i className="bi bi-telegram" aria-hidden="true"></i></a>
              <a href="mailto:chhamsotheary99@gmail.com" aria-label="Email"><i className="bi bi-envelope" aria-hidden="true"></i></a>
            </div>

            <div className="focus-grid">
              <article className="focus-card">
                <span className="focus-icon" aria-hidden="true"><i className="bi bi-crosshair"></i></span>
                <span className="focus-number">Current Focus</span>
                <h3 className="focus-title">Junior Frontend Development</h3>
              </article>
              <article className="focus-card future">
                <span className="focus-icon" aria-hidden="true"><i className="bi bi-rocket-takeoff"></i></span>
                <span className="focus-number">Future Ambition</span>
                <h3 className="focus-title">Full Stack Development</h3>
              </article>
            </div>

            <div className="about-skill-cards">
              <article className="about-skill-card">
                <span className="about-skill-icon" aria-hidden="true"><i className="bi bi-code-slash"></i></span>
                <h3>Frontend Development</h3>
                <p>HTML, CSS, JavaScript</p>
              </article>
              <article className="about-skill-card">
                <span className="about-skill-icon" aria-hidden="true"><i className="bi bi-diagram-3"></i></span>
                <h3>React Development</h3>
                <p>React, Bootstrap</p>
              </article>
              <article className="about-skill-card">
                <span className="about-skill-icon" aria-hidden="true"><i className="bi bi-phone"></i></span>
                <h3>Responsive Design</h3>
                <p>Mobile-First Approach</p>
              </article>
              <article className="about-skill-card">
                <span className="about-skill-icon" aria-hidden="true"><i className="bi bi-lightbulb"></i></span>
                <h3>Problem Solving</h3>
                <p>Logic Through Practice</p>
              </article>
            </div>
          </div>
        </div>
      </div>

      {/* Section B – My Development Journey */}
      <div className="container journey-section" id="journey">
        <div className="journey-header">
          <p className="journey-label">My Learning Journey</p>
          <h2>Growing <span className="text-gradient-accent">Step</span> by Step</h2>
          <p className="journey-desc">
            From a beginner to a full-stack developer, here's my journey.
          </p>
        </div>

        <div className="journey-body">
        <div className="journey-timeline">
          {journeyStages.map((stage) => (
            <article
              key={stage.number}
              className={`journey-stage ${stage.current ? 'is-current' : ''}`}
            >
              <div className="stage-marker">
                <span className="stage-number">{stage.number}</span>
              </div>
              <div className="stage-content">
                <span className="stage-icon" aria-hidden="true"><i className={`bi ${stage.icon}`}></i></span>
                <div className="stage-header">
                  <span className="stage-status">{stage.status}</span>
                  <h3 className="stage-title">{stage.title}</h3>
                </div>
                <p className="stage-desc">{stage.desc}</p>
                <div className="stage-techs">
                  {stage.techs.map((t) => (
                    <span key={t} className="tech-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <aside className="journey-visual" aria-hidden="true">
          <div className="journey-laptop">
            <div className="journey-screen">
              <div className="about-code-header">
                <span></span><span></span><span></span>
                <em>portfolio.jsx</em>
              </div>
              <div className="about-code-lines">
                <p><b className="cl-k">import</b> React <b className="cl-k">from</b> <b className="cl-s">'react'</b></p>
                <p>&nbsp;</p>
                <p><b className="cl-k">const</b> skills = [<b className="cl-s">'HTML'</b>, <b className="cl-s">'CSS'</b>,</p>
                <p>&nbsp;&nbsp;<b className="cl-s">'JavaScript'</b>, <b className="cl-s">'React'</b>];</p>
                <p>&nbsp;</p>
                <p><b className="cl-k">export default</b> Developer;</p>
              </div>
            </div>
            <div className="journey-base"></div>
          </div>
          <span className="journey-float-icon ji-react"><i className="bi bi-diagram-3"></i></span>
          <span className="journey-float-icon ji-js"><i className="bi bi-filetype-js"></i></span>
          <span className="journey-float-icon ji-html"><i className="bi bi-filetype-html"></i></span>
          <span className="journey-float-icon ji-css"><i className="bi bi-filetype-css"></i></span>
          <span className="journey-platform"></span>
        </aside>
        </div>
      </div>

      {/* Section C – What Drives Me */}
      <div className="container drives-section">
        <div className="drives-header">
          <p className="drives-label">My Mindset</p>
          <h2>My Development <span className="text-gradient-cyan">Mindset</span></h2>
        </div>
        <div className="drives-grid">
          {drivingCards.map((card) => (
            <article key={card.number} className="drive-card">
              <div className="drive-media">
                <img src={card.image} alt={card.alt} loading="lazy" />
                <span className="drive-number" aria-hidden="true">{card.number}</span>
              </div>
              <h3 className="drive-title">{card.title}</h3>
              <p className="drive-desc">{card.desc}</p>
            </article>
          ))}
        </div>
      </div>

      {/* Section D – Education & Academic Background */}
      <div className="container education-summary-section">
        <article className="edu-summary-card">
          <div className="edu-col-main">
            <span className="edu-label">My Education</span>
            <h2 className="edu-title">Bachelor's Degree in <span className="text-blue-accent">Computer Science</span></h2>
            <p className="edu-university">Norton University</p>
          </div>
          <div className="edu-col-info">
            <div className="edu-details">
              <div className="edu-detail-item">
                <i className="bi bi-geo-alt" aria-hidden="true"></i>
                <span>Phnom Penh, Cambodia</span>
              </div>
              <div className="edu-detail-item">
                <i className="bi bi-calendar-range" aria-hidden="true"></i>
                <span>2024–2027</span>
              </div>
              <div className="edu-detail-item current">
                <i className="bi bi-book-half" aria-hidden="true"></i>
                <span>Year 3 – Semester 1</span>
              </div>
            </div>
            <p className="edu-desc">
              I am currently studying Computer Science at Norton University, where I am gaining strong knowledge in programming, software development, and modern technologies.
            </p>
            <a href="#education" className="edu-link">
              Explore My Education <i className="bi bi-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
          <div className="edu-summary-media">
            <img src="https://cdn.norton-u.com/nu/public_file/images/about/new%20campus.jpg" alt="Norton University campus building" loading="lazy" />
            <span className="edu-summary-status">Currently Studying</span>
          </div>
        </article>
      </div>

      {/* Section E – Career Direction */}
      <div className="container career-section">
        <div className="career-header">
          <p className="career-label">My Career Direction</p>
          <h2>Focused on Frontend Today. Building Toward <span className="text-gradient-accent">Full Stack Tomorrow.</span></h2>
          <p className="career-desc">
            My journey in web development is a continuous learning process. Right now, I'm concentrating on becoming
            a capable Frontend Developer, strengthening my technical foundation, and gaining practical experience.
            Step by step, I want to expand my knowledge into backend technologies and eventually become a Full Stack Developer.
          </p>
        </div>

        <div className="career-cards">
          <article className="career-card now">
            <div className="career-card-header">
              <span className="career-card-icon" aria-hidden="true"><i className="bi bi-code-slash"></i></span>
              <span className="career-stage-tag">NOW</span>
              <h3 className="career-card-title">Junior Frontend Developer</h3>
            </div>
            <p className="career-card-desc">
              Focus:
            </p>
            <ul className="career-focus-list">
              <li>Frontend development.</li>
              <li>Responsive interfaces.</li>
              <li>React development.</li>
              <li>Practical projects.</li>
              <li>Internship opportunities.</li>
            </ul>
          </article>
          <article className="career-card future">
            <div className="career-card-header">
              <span className="career-card-icon" aria-hidden="true"><i className="bi bi-rocket-takeoff"></i></span>
              <span className="career-stage-tag">FUTURE</span>
              <h3 className="career-card-title">Full Stack Developer</h3>
            </div>
            <p className="career-card-desc">
              Goal:
            </p>
            <ul className="career-focus-list">
              <li>Backend development.</li>
              <li>Database integration.</li>
              <li>Server-side programming.</li>
              <li>Complete web application development.</li>
            </ul>
          </article>
        </div>

        <div className="career-cta">
          <div className="cta-content">
            <h3 className="cta-title">Let's Connect</h3>
            <p className="cta-desc">
              I'm open to learning opportunities, collaboration, and Frontend Developer internship opportunities.
            </p>
            <div className="cta-buttons">
              <a href="#contact" className="cta-btn primary">
                Contact Me <i className="bi bi-arrow-right" aria-hidden="true"></i>
              </a>
              <a href="#projects" className="cta-btn outline">
                View My Projects <i className="bi bi-arrow-right" aria-hidden="true"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Section F – Footer Quote */}
      <div className="container about-quote-section">
        <blockquote className="about-quote">
          <p><i className="bi bi-quote quote-mark" aria-hidden="true"></i> Be the developer who never stops learning. <i className="bi bi-quote quote-mark flip" aria-hidden="true"></i></p>
          <span className="quote-line" aria-hidden="true"></span>
        </blockquote>
      </div>
    </section>
  )
}

export default About
