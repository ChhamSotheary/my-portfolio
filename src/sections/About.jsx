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
  },
  {
    number: '02',
    status: 'Currently Exploring',
    title: 'Backend Development',
    desc: 'Gradually expanding my knowledge beyond frontend development by learning PHP, MySQL, and Laravel. Building an understanding of server-side programming and database management.',
    techs: ['PHP', 'MySQL', 'Laravel'],
    current: false,
  },
  {
    number: '03',
    status: 'Long-Term Goal',
    title: 'Full Stack Developer',
    desc: 'My long-term ambition is to become a Full Stack Developer who can build complete web applications, from user interfaces to backend systems and database integration.',
    techs: ['Full Stack', 'DevOps', 'Cloud'],
    current: false,
  },
]

const drivingCards = [
  {
    number: '01',
    title: 'Learning Step by Step',
    desc: 'I believe in building a strong foundation before moving to more advanced concepts. I focus on understanding technologies and improving through consistent practice.',
    icon: 'bi-layers',
  },
  {
    number: '02',
    title: 'Learning by Building',
    desc: 'I enjoy applying what I learn through practical exercises and personal projects. Building things helps me understand how web technologies work together.',
    icon: 'bi-hammer',
  },
  {
    number: '03',
    title: 'Growing Every Day',
    desc: "I'm always interested in learning new technologies, improving my problem-solving skills, and becoming a better developer through continuous improvement.",
    icon: 'bi-graph-up',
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
        <div className="about-grid">
          {/* Left: Profile Card */}
          <article className="profile-card">
            <div className="profile-badge">
              <span className="status-dot" aria-hidden="true"></span>
              <span>Open to Frontend Developer Internship</span>
            </div>
            <div className="profile-image-wrap">
              <div className="profile-image">
                <Img src="/images/profile.png" alt="Portrait of CHHAM SOTHEARY" loading="lazy" />
                <div className="image-glow" aria-hidden="true"></div>
              </div>
            </div>
            <div className="profile-info">
              <h2 className="profile-name">CHHAM SOTHEARY</h2>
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
                  <span className="meta-value">Bachelor's in Computer Science</span>
                </li>
                <li className="meta-item">
                  <i className="bi bi-calendar-range" aria-hidden="true"></i>
                  <span className="meta-label">Study Period</span>
                  <span className="meta-value">2024–2027</span>
                </li>
              </ul>
            </div>
          </article>

          {/* Right: Introduction */}
          <div className="about-copy">
            <div className="about-header">
              <p className="about-label">01 / About Me</p>
              <h2>Building my future, one line of code at a time.</h2>
            </div>
            <p className="about-desc">
              Hi, I'm Chham Sotheary, a Computer Science student and aspiring Frontend Developer based in Phnom Penh, Cambodia.
            </p>
            <p className="about-desc">
              I'm passionate about building clean, responsive, and user-friendly web experiences. I enjoy turning ideas into interfaces and continuously improving my development skills through hands-on projects and self-learning.
            </p>
            <p className="about-desc">
              Currently, my main focus is frontend development. I'm working toward becoming a professional Frontend Developer, gaining practical experience, and building a strong foundation for my future career in web development.
            </p>

            <div className="focus-grid">
              <article className="focus-card">
                <span className="focus-number">Current Focus</span>
                <h3 className="focus-title">Junior Frontend Development</h3>
              </article>
              <article className="focus-card future">
                <span className="focus-number">Future Ambition</span>
                <h3 className="focus-title">Full Stack Development</h3>
              </article>
            </div>
          </div>
        </div>
      </div>

      {/* Section B – My Development Journey */}
      <div className="container journey-section">
        <div className="journey-header">
          <p className="journey-label">02 / Development Journey</p>
          <h2>Growing Step by Step</h2>
          <p className="journey-desc">
            I'm focused on frontend today and building toward full stack tomorrow.
          </p>
        </div>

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
      </div>

      {/* Section C – What Drives Me */}
      <div className="container drives-section">
        <div className="drives-header">
          <p className="drives-label">03 / What Drives Me</p>
          <h2>My Development Mindset</h2>
        </div>
        <div className="drives-grid">
          {drivingCards.map((card) => (
            <article key={card.number} className="drive-card">
              <div className="drive-icon">
                <span className="drive-number">{card.number}</span>
                <i className={`bi ${card.icon}`} aria-hidden="true"></i>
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
          <div className="edu-summary-header">
            <span className="edu-label">Education</span>
            <h2 className="edu-title">Bachelor's Degree in Computer Science</h2>
          </div>
          <div className="edu-details">
            <div className="edu-detail-item">
              <i className="bi bi-building" aria-hidden="true"></i>
              <span>Norton University</span>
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
            Studying Computer Science while developing knowledge of programming, databases,
            web development, networking, artificial intelligence, and computer systems.
          </p>
          <a href="#education" className="edu-link">
            Explore My Education <i className="bi bi-arrow-right" aria-hidden="true"></i>
          </a>
        </article>
      </div>

      {/* Section E – Career Direction */}
      <div className="container career-section">
        <div className="career-header">
          <p className="career-label">My Career Direction</p>
          <h2>Focused on Frontend Today. Building Toward Full Stack Tomorrow.</h2>
          <p className="career-desc">
            My journey in web development is a continuous learning process. Right now, I'm concentrating on becoming
            a capable Frontend Developer, strengthening my technical foundation, and gaining practical experience.
            Step by step, I want to expand my knowledge into backend technologies and eventually become a Full Stack Developer.
          </p>
        </div>

        <div className="career-cards">
          <article className="career-card now">
            <div className="career-card-header">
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
                Contact Me
              </a>
              <a href="#projects" className="cta-btn outline">
                View My Projects
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
