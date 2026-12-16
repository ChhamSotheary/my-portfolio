import { useState, useEffect, useRef } from 'react'
import {
  technicalSkills,
  otherTools,
  learningSkills,
  decorativeIcons,
} from '../data/skills'

// Fallback icon generator using first letter of tech name
const getFallbackIcon = (name) => {
  const letter = name.charAt(0).toUpperCase()
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%231a1f3a' rx='16' width='100' height='100'/%3E%3Ctext x='50%25' y='58%25' text-anchor='middle' font-family='system-ui,sans-serif' font-size='48' font-weight='700' fill='%238b5cf6'%3E${letter}%3C/text%3E%3C/svg%3E`
}

function Skills() {
  const [isVisible, setIsVisible] = useState(false)
  const techGridRef = useRef(null)
  const toolsRef = useRef(null)
  const learningRef = useRef(null)
  const growthRef = useRef(null)

  const handleImageError = (e, name) => {
    e.target.onerror = null // prevent infinite loop
    e.target.src = getFallbackIcon(name)
  }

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
    if (techGridRef.current) revealObserver.observe(techGridRef.current)
    if (toolsRef.current) revealObserver.observe(toolsRef.current)
    if (learningRef.current) revealObserver.observe(learningRef.current)
    if (growthRef.current) revealObserver.observe(growthRef.current)
    return () => revealObserver.disconnect()
  }, [])

  return (
    <section className={`skills-page${isVisible ? ' is-visible' : ''}`} id="skills">
      <div className="skills-bg-decoration" aria-hidden="true">
        <div className="skills-bg-glow-top" />
        <div className="skills-bg-glow-bottom" />
        <div className="skills-bg-grid" />
      </div>

      <div className="skills-container">
        {/* Section 1 — Technical Skills Hero */}
        <header className="skills-hero">
          <div className="skills-hero-glow" aria-hidden="true" />
          <div className="skills-hero-layout">
            <div className="skills-hero-content">
              <div className="skills-hero-badge">My Skills</div>
              <h1 className="skills-hero-heading">
                Technical <span className="skills-hero-accent">Skills</span>
              </h1>
              <p className="skills-hero-desc">
                Technologies I work with, ranked by proficiency.
              </p>
            </div>
            <div className="skills-hero-visual" aria-hidden="true">
              <div className="skills-laptop-illustration">
                <div className="laptop-screen">
                  <div className="code-lines">
                    <span>const skills = [</span>
                    <span>'HTML5', 'CSS3', 'JavaScript'</span>
                    <span>'React', 'Bootstrap', 'Figma'</span>
                    <span>'Git &amp; GitHub'</span>
                    <span>];</span>
                  </div>
                </div>
                <div className="laptop-base" />
              </div>
              <div className="floating-elements">
                <img
                  src={decorativeIcons.code}
                  alt=""
                  className="float-icon float-1"
                  aria-hidden="true"
                  onError={(e) => { e.target.onerror = null; e.target.style.display = 'none'; }}
                />
                <img
                  src={decorativeIcons.rocket}
                  alt=""
                  className="float-icon float-2"
                  aria-hidden="true"
                  onError={(e) => { e.target.onerror = null; e.target.style.display = 'none'; }}
                />
                <img
                  src={decorativeIcons.tools}
                  alt=""
                  className="float-icon float-3"
                  aria-hidden="true"
                  onError={(e) => { e.target.onerror = null; e.target.style.display = 'none'; }}
                />
              </div>
            </div>
          </div>
        </header>

        {/* Section Divider */}
        <div className="skills-divider" aria-hidden="true" />

        {/* Section 2 — Technical Skills Grid */}
        <section className="skills-technical" ref={techGridRef}>
          <div className="skills-section-header">
            <h2 className="skills-section-title">Technical Skills</h2>
            <p className="skills-section-desc">
              Technologies I work with, ranked by proficiency.
            </p>
          </div>
          <div className="skills-tech-grid">
            {technicalSkills.map((skill, _index) => (
              <article
                key={skill.name}
                className="skills-skill-card"
                style={{ '--skill-color': skill.color }}
              >
                <div className="skill-card-header">
                  <div className="skill-icon-wrapper">
                    <img
                      src={skill.icon}
                      alt={`${skill.name} logo`}
                      className="skill-icon"
                      loading="lazy"
                      onError={(e) => handleImageError(e, skill.name)}
                    />
                  </div>
                  <div className="skill-info">
                    <h3 className="skill-name">{skill.name}</h3>
                    <span className="skill-category">{skill.category}</span>
                  </div>
                  <span className="skill-percent">{skill.progress}%</span>
                </div>
                <div className="skill-progress">
                  <div className="progress-track">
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

        {/* Section Divider */}
        <div className="skills-divider" aria-hidden="true" />

        {/* Section 3 — Other Tools */}
        <section className="skills-other" ref={toolsRef}>
          <div className="skills-section-header">
            <h2 className="skills-section-title">Other Tools</h2>
            <p className="skills-section-desc">
              Supporting technologies in my development workflow.
            </p>
          </div>
          <div className="skills-tools-layout">
            <div className="skills-tools-wrap">
              {otherTools.map((tool) => (
                <article
                  key={tool.name}
                  className="skills-tool-card"
                  style={{ '--tool-color': tool.color }}
                >
                  <img
                    src={tool.icon}
                    alt={`${tool.name} logo`}
                    className="tool-icon"
                    loading="lazy"
                    onError={(e) => handleImageError(e, tool.name)}
                  />
                  <span className="tool-name">{tool.name}</span>
                </article>
              ))}
            </div>
            <div className="skills-handwritten" aria-hidden="true">
              <span>Build</span>
              <span>Debug</span>
              <span>Improve</span>
            </div>
          </div>
        </section>

        {/* Section Divider */}
        <div className="skills-divider" aria-hidden="true" />

        {/* Section 4 — Currently Learning */}
        <section className="skills-learning" ref={learningRef}>
          <div className="skills-section-header">
            <h2 className="skills-section-title">
              Currently <span className="skills-section-accent">Learning</span>
            </h2>
            <p className="skills-section-desc">
              Exploring new technologies to level up my skills.
            </p>
          </div>
          <div className="skills-learning-grid">
            {learningSkills.map((skill) => (
              <article
                key={skill.name}
                className="skills-learning-card"
                style={{ '--learning-color': skill.color }}
              >
                <div className="learning-card-icon">
                  <img
                    src={skill.icon}
                    alt={`${skill.name} logo`}
                    className="learning-icon"
                    loading="lazy"
                    onError={(e) => handleImageError(e, skill.name)}
                  />
                </div>
                <div className="learning-card-info">
                  <h3 className="learning-name">{skill.name}</h3>
                  <span className="learning-category">{skill.category}</span>
                </div>
                <span className="learning-badge">
                  <span className="badge-dot" aria-hidden="true" />
                  Learning
                </span>
              </article>
            ))}
          </div>
        </section>

        {/* Section Divider */}
        <div className="skills-divider" aria-hidden="true" />

        {/* Section 5 — Continuous Growth Banner */}
        <section className="skills-growth" ref={growthRef}>
          <div className="skills-growth-card">
            <div className="skills-growth-visual" aria-hidden="true">
              <img
                src={decorativeIcons.growth}
                alt=""
                className="growth-icon"
                onError={(e) => { e.target.onerror = null; e.target.style.display = 'none'; }}
              />
              <div className="growth-chart" />
            </div>
            <div className="skills-growth-content">
              <div className="growth-badge">Keep Learning</div>
              <h2 className="skills-growth-heading">
                Continuous <span className="skills-growth-accent">Growth.</span>
              </h2>
              <p className="skills-growth-desc">
                I continuously explore new technologies and improve my development
                skills to build better digital experiences.
              </p>
              <a href="#contact" className="skills-growth-btn">
                Let's Connect <i className="bi bi-arrow-up-right" aria-hidden="true" />
              </a>
            </div>
            <div className="skills-growth-handwritten" aria-hidden="true">
              <span>Learn Today,</span>
              <span>Build Tomorrow</span>
            </div>
          </div>
        </section>
      </div>
    </section>
  )
}

export default Skills