import { useState, useEffect, useRef } from 'react'
import { frontendSkills, skills } from '../data/skills'

function Skills() {
  const [isVisible, setIsVisible] = useState(false)
  const tileGridRef = useRef(null)
  const toolsRef = useRef(null)
  const learningRef = useRef(null)

  const frontendList = Array.isArray(frontendSkills) ? frontendSkills : []
  const allSkills = Array.isArray(skills) ? skills : []

  const primarySkills = allSkills.filter((s) => s.status !== 'Learning' && s.progress)
  const learningSkills = allSkills.filter((s) => s.status === 'Learning')

  const workflowTools = [
    { name: 'VS Code', label: 'Code Editor', icon: 'bi-file-earmark-code', color: '#007ACC' },
    { name: 'Chrome DevTools', label: 'Debugging', icon: 'bi-tools', color: '#4285F4' },
    { name: 'Vite / npm', label: 'Build & Package', icon: 'bi-package', color: '#646CFF' },
    { name: 'Postman', label: 'API Testing', icon: 'bi-send', color: '#FF6C37' },
    { name: 'Responsive Design', label: 'Mobile-First UI', icon: 'bi-layout-sidebar', color: '#8B5CF6' },
    { name: 'REST APIs', label: 'Integration', icon: 'bi-cloud', color: '#38BDF8' },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )
    const el = document.getElementById('skills')
    if (el) observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
          }
        })
      },
      { threshold: 0.15 }
    )
    if (tileGridRef.current) revealObserver.observe(tileGridRef.current)
    if (toolsRef.current) revealObserver.observe(toolsRef.current)
    if (learningRef.current) revealObserver.observe(learningRef.current)
    return () => revealObserver.disconnect()
  }, [])

  return (
    <section className={`skills-page${isVisible ? ' is-visible' : ''}`} id="skills">
      <div className="skills-container">
        {/* Section 1 — Creative Hero */}
        <header className="skills-hero">
          <div className="skills-hero-glow" aria-hidden="true"></div>
          <div className="skills-hero-content">
            <div className="skills-hero-badge">MY SKILLS</div>
            <h1 className="skills-hero-heading">
              Technologies <span className="skills-hero-accent">&amp;</span> Skills
            </h1>
            <p className="skills-hero-desc">
              I craft modern, responsive web experiences blending frontend polish
              with server-side logic.
            </p>
            <div className="skills-hero-stats">
              <div className="stat">
                <span className="stat-number">{frontendList.length}</span>
                <span className="stat-label">Frontend</span>
              </div>
              <div className="stat-divider" aria-hidden="true"></div>
              <div className="stat">
                <span className="stat-number">{primarySkills.length - frontendList.length}</span>
                <span className="stat-label">Backend</span>
              </div>
              <div className="stat-divider" aria-hidden="true"></div>
              <div className="stat">
                <span className="stat-number">{primarySkills.length}</span>
                <span className="stat-label">Total</span>
              </div>
            </div>
          </div>
          <div className="skills-hero-visual" aria-hidden="true">
            <div className="code-symbol code-open">&#123;</div>
            <div className="code-symbol code-close">&#125;</div>
            <div className="hero-orb orb-1"></div>
            <div className="hero-orb orb-2"></div>
            <i className="bi bi-code-slash hero-icon"></i>
          </div>
        </header>

        {/* Section 2 — Technical Skills (Creative Grid) */}
        <section className="skills-technical">
          <div className="skills-section-header">
            <h2 className="skills-section-title">Technical Skills</h2>
            <p className="skills-section-desc">
              Technologies I work with, ranked by proficiency.
            </p>
          </div>
          <div className="skills-tech-grid" ref={tileGridRef}>
            {primarySkills.map((skill, index) => (
              <article
                key={skill.name}
                className="skills-skill-tile"
                style={{ '--skill-color': skill.color || '#8B5CF6', '--tile-rank': index + 1 }}
              >
                <div className="tile-header">
                  <div className="tile-icon">
                    <i className={`bi ${skill.icon || 'bi-code-slash'}`} aria-hidden="true"></i>
                  </div>
                  <div className="tile-info">
                    <h3 className="tile-name">{skill.name}</h3>
                    <span className="tile-level">{skill.category}</span>
                  </div>
                  <span className="tile-percent">{skill.progress}%</span>
                </div>
                <div className="tile-progress">
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${skill.progress}%` }}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Section 3 — Other Tools */}
        <section className="skills-other">
          <div className="skills-section-header">
            <h2 className="skills-section-title">Other Tools</h2>
            <p className="skills-section-desc">
              Supporting technologies in my development workflow.
            </p>
          </div>
          <div className="skills-tools-wrap" ref={toolsRef}>
            {workflowTools.map((tool) => (
              <article
                key={tool.name}
                className="skills-tool-badge"
                style={{ '--skill-color': tool.color || '#38BDF8' }}
              >
                <i className={`bi ${tool.icon}`} aria-hidden="true"></i>
                <span>{tool.name}</span>
              </article>
            ))}
          </div>
        </section>

        {/* Section 3 — Currently Learning */}
        <section className="skills-currently-learning" ref={learningRef}>
          <div className="skills-section-header">
            <h2 className="skills-section-title">Currently Learning</h2>
            <p className="skills-section-desc">
              Backend technologies I'm actively learning and haven't finished yet.
            </p>
          </div>
          <div className="skills-learning-grid">
            {learningSkills.map((skill) => (
              <article
                key={skill.name}
                className="skills-learning-item"
                style={{ '--skill-color': skill.color || '#8B5CF6' }}
              >
                <div className="learning-item-inner">
                  <div className="learning-item-icon">
                    <i className={`bi ${skill.icon || 'bi-code-slash'}`} aria-hidden="true"></i>
                  </div>
                  <div className="learning-item-info">
                    <h3 className="learning-item-name">{skill.name}</h3>
                    <span className="learning-item-category">{skill.category}</span>
                  </div>
                  <span className="tile-badge tile-badge-learning">
                    <span className="badge-dot" aria-hidden="true"></span>
                    Learning
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Section 4 — Learning Banner */}
        <section className="skills-learning" ref={learningRef}>
          <div className="skills-learning-card">
            <div className="learning-badge">
              <i className="bi bi-rocket-takeoff"></i>
              Always Learning &amp; Growing
            </div>
            <h2 className="skills-learning-heading">
              Continuous <span className="skills-learning-accent">Growth.</span>
            </h2>
            <p className="skills-learning-desc">
              I continuously explore new technologies and improve my development
              skills to build better digital experiences.
            </p>
            <a href="#contact" className="skills-btn">
              Let's Connect <i className="bi bi-arrow-up-right"></i>
            </a>
          </div>
        </section>
      </div>
    </section>
  )
}

export default Skills
