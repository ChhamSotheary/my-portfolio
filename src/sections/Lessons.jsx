import { useState } from 'react'
import { lessons } from '../data/lessons'
import '../styles/lessons.css'

const FILTERS = ['All Courses', 'Programming', 'System Administration', 'UI/UX Design']

const OVERVIEW = [
  {
    icon: 'bi-book',
    title: 'Learning Resources',
    description: 'Technical notes and programming guides.',
  },
  {
    icon: 'bi-code-slash',
    title: 'Hands-on Practice',
    description: 'Exercises, labs, and practical projects.',
  },
  {
    icon: 'bi-graph-up-arrow',
    title: 'Continuous Growth',
    description: 'Learning new technologies and improving skills.',
  },
]

const GITHUB_PROFILE = 'https://github.com/ChhamSotheary'

function Lessons() {
  const [activeFilter, setActiveFilter] = useState('All Courses')
  const visibleLessons =
    activeFilter === 'All Courses'
      ? lessons
      : lessons.filter((lesson) => lesson.category === activeFilter)

  return (
    <section className="section lh-section" id="lessons">
      <div className="container">
        <header className="lh-hero">
          <p className="lh-eyebrow">LEARN • PRACTICE • GROW</p>
          <h2 className="lh-title">
            Explore My <span className="lh-title-gradient">Learning Journey</span>
          </h2>
          <p className="lh-description">
            Explore my programming notes, technical guides, hands-on exercises, and practical
            learning resources as I continue growing as a developer.
          </p>
          <p className="lh-supporting">Sharing knowledge. Building skills. Growing together.</p>
        </header>

        <div className="lh-overview">
          {OVERVIEW.map((item) => (
            <article className="lh-overview-card" key={item.title}>
              <span className="lh-overview-icon">
                <i className={`bi ${item.icon}`} aria-hidden="true"></i>
              </span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="lh-filters" role="group" aria-label="Filter courses by category">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`lh-filter${activeFilter === filter ? ' is-active' : ''}`}
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="lh-grid">
          {visibleLessons.map((lesson) => (
            <article className="lh-card" key={`${activeFilter}-${lesson.title}`}>
              <div className="lh-card-top">
                <div className="lh-logo-box">
                  <img src={lesson.image} alt={lesson.imageAlt} loading="lazy" />
                </div>
                <span className="lh-category">{lesson.category}</span>
              </div>
              <h3>{lesson.title}</h3>
              <p className="lh-card-description">{lesson.description}</p>
              <div className="lh-tags">
                {lesson.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <a
                className="lh-link"
                href={lesson.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore Lessons <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i>
              </a>
            </article>
          ))}
        </div>

        <div className="lh-cta">
          <h3>Learning Never Stops</h3>
          <p>Every new concept is an opportunity to improve, experiment, and build something meaningful.</p>
          <a
            className="lh-cta-button"
            href={GITHUB_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-github" aria-hidden="true"></i> Explore My GitHub
          </a>
        </div>

        <a
          className="lh-profile-link"
          href={GITHUB_PROFILE}
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore all my GitHub repositories <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
        </a>
      </div>
    </section>
  )
}

export default Lessons
