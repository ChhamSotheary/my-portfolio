import { useState } from 'react'
import { lessons } from '../data/lessons'
import '../styles/lessons.css'

const FILTERS = [
  { label: 'All Courses', icon: 'bi-grid' },
  { label: 'Programming', icon: 'bi-code-slash' },
  { label: 'System Administration', icon: 'bi-hdd-network' },
  { label: 'UI/UX Design', icon: 'bi-palette' },
]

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

const CODE_LINES = [62, 38, 74, 48, 84, 56]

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
          <p className="lh-eyebrow">🎓 LEARN • PRACTICE • GROW</p>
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
              key={filter.label}
              type="button"
              className={`lh-filter${activeFilter === filter.label ? ' is-active' : ''}`}
              aria-pressed={activeFilter === filter.label}
              onClick={() => setActiveFilter(filter.label)}
            >
              <i className={`bi ${filter.icon}`} aria-hidden="true"></i> {filter.label}
            </button>
          ))}
        </div>

        <div className="lh-grid">
          {visibleLessons.map((lesson) => (
            <article className="lh-card" key={`${activeFilter}-${lesson.title}`}>
              <div className="lh-banner">
                <div className="lh-banner-code" aria-hidden="true">
                  {CODE_LINES.map((width, index) => (
                    <span key={index} style={{ width: `${width}%` }}></span>
                  ))}
                </div>
                <img
                  className="lh-banner-logo"
                  src={lesson.image}
                  alt={lesson.imageAlt}
                  loading="lazy"
                />
                <span className="lh-category">{lesson.category}</span>
              </div>
              <div className="lh-card-body">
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
              </div>
            </article>
          ))}
        </div>

        <div className="lh-cta">
          <div className="lh-cta-intro">
            <div className="lh-cta-rocket" aria-hidden="true">
              <i className="bi bi-rocket-takeoff"></i>
            </div>
            <div className="lh-cta-copy">
              <h3>Learning Never Stops</h3>
              <p>Every new concept is an opportunity to improve, experiment, and build something meaningful.</p>
            </div>
          </div>
          <a
            className="lh-cta-button"
            href={GITHUB_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="bi bi-github" aria-hidden="true"></i> Explore My GitHub <i className="bi bi-arrow-right" aria-hidden="true"></i>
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
      <svg className="lh-wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,64 C240,110 480,18 720,52 C960,86 1200,114 1440,58 L1440,120 L0,120 Z" fill="rgba(139,92,246,0.07)" />
        <path d="M0,84 C260,118 520,40 780,68 C1040,96 1240,116 1440,80 L1440,120 L0,120 Z" fill="rgba(56,189,248,0.05)" />
      </svg>
    </section>
  )
}

export default Lessons
