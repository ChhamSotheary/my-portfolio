import { skills } from '../data/skills'

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <div className="skills-content">
          <header className="skills-heading">
            <p className="skills-badge"><i className="bi bi-code-slash" aria-hidden="true"></i>My Skills</p>
            <h2>Technologies I’m <span>Learning</span></h2>
            <p className="skills-subtitle">Building my skills with modern web technologies</p>
            <span className="skills-rule" aria-hidden="true"></span>
          </header>
          <div className="skills-grid">
            {skills.map((skill) => (
              <article className="skill-card" key={skill.name}>
                <i
                  className={`bi ${skill.icon} skill-icon`}
                  style={{ '--skill-color': skill.color }}
                  aria-hidden="true"
                ></i>
                <div className="skill-info">
                  <h3>{skill.name}</h3>
                  <p>{skill.description}</p>
                </div>
                <span className="skill-arrow" aria-hidden="true"><i className="bi bi-chevron-right"></i></span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
