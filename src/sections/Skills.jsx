import { useState, useEffect } from 'react'
import { frontendSkills, backendSkills } from '../data/skills'

function Skills() {
  const [isVisible, setIsVisible] = useState(false)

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

  return (
    <section
      className={`skills-section${isVisible ? ' is-visible' : ''}`}
      id="skills"
    >
      <div className="container">
        <div className="skills-content">
          {/* Header */}
          <header className="skills-heading">
            <p className="skills-badge"><i className="bi bi-code-slash" aria-hidden="true"></i>MY TECH STACK</p>
            <h2>Technologies I’m <span>Learning</span></h2>
            <p className="skills-subtitle">
              Building my technical foundation through continuous learning,
              practical projects, and hands-on experience.
            </p>
            <span className="skills-rule" aria-hidden="true"></span>
          </header>

          {/* Frontend Development */}
          <section className="skill-category">
            <div className="category-header">
              <h3 className="category-title">Frontend Development</h3>
              <p className="category-desc">
                My primary focus — building responsive, user-friendly interfaces.
              </p>
            </div>
            <div className="skills-grid">
              {frontendSkills.map((skill) => (
                <article
                  className={`skill-card skill-card-frontend`}
                  key={skill.name}
                  style={{ '--skill-color': skill.color }}
                >
                  <div className="skill-icon">
                    <i className={`bi ${skill.icon}`} aria-hidden="true"></i>
                  </div>
                  <div className="skill-info">
                    <span className="skill-category">{skill.category}</span>
                    <h3>{skill.name}</h3>
                    <p>{skill.description}</p>
                  </div>
                  <span className="skill-arrow" aria-hidden="true">
                    <i className="bi bi-chevron-right"></i>
                  </span>
                </article>
              ))}
            </div>
          </section>

          {/* Backend Development */}
          <section className="skill-category backend-category">
            <div className="category-header">
              <span className="category-badge">Currently Learning</span>
              <h3 className="category-title">PHP &amp; Backend Development</h3>
              <p className="category-desc">
                Expanding my knowledge beyond frontend by exploring server-side
                programming and database technologies.
              </p>
            </div>
            <div className="skills-grid skills-grid-backend">
              {backendSkills.map((skill) => (
                <article
                  className={`skill-card skill-card-backend`}
                  key={skill.name}
                  style={{ '--skill-color': skill.color }}
                >
                  <div className="skill-icon">
                    <i className={`bi ${skill.icon}`} aria-hidden="true"></i>
                  </div>
                  <div className="skill-info">
                    <span className="skill-category">{skill.category}</span>
                    <h3>{skill.name}</h3>
                    <p>{skill.description}</p>
                    <span className="skill-status">{skill.status}</span>
                  </div>
                  <span className="skill-arrow" aria-hidden="true">
                    <i className="bi bi-chevron-right"></i>
                  </span>
                </article>
              ))}
            </div>

            {/* Backend Learning Banner */}
            <article className="skill-banner">
              <div className="banner-icon">
                <i className="bi bi-rocket-takeoff" aria-hidden="true"></i>
              </div>
              <div className="banner-info">
                <h3 className="banner-title">Currently Expanding My Knowledge</h3>
                <p className="banner-desc">
                  Learning backend development through PHP, MySQL, Laravel, and
                  practical web development exercises.
                </p>
              </div>
              <span className="banner-pill">In Progress</span>
            </article>
          </section>
        </div>
      </div>
    </section>
  )
}

export default Skills
