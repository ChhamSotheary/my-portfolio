import { lessons } from '../data/lessons'

function Lessons() {
  return (
    <section className="section lessons-section" id="lessons">
      <div className="container">
        <header className="section-heading lessons-heading">
          <p className="eyebrow">Learn together</p>
          <h2>Lessons from my GitHub</h2>
          <p>Want to learn along with me? Explore my public study notes, guided lessons, and practice labs.</p>
        </header>
        <div className="lessons-grid">
          {lessons.map((lesson) => (
            <article className="lesson-card" key={lesson.title}>
              <div className="lesson-card-top">
                <span className="lesson-icon"><i className={`bi ${lesson.icon}`} aria-hidden="true"></i></span>
                <span className="lesson-label">GitHub lessons</span>
              </div>
              <h3>{lesson.title}</h3>
              <p>{lesson.description}</p>
              <div className="lesson-tags">
                {lesson.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
              <a className="lesson-link" href={lesson.url} target="_blank" rel="noreferrer">
                Start learning <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
              </a>
            </article>
          ))}
        </div>
        <a className="lessons-profile-link" href="https://github.com/ChhamSotheary" target="_blank" rel="noreferrer">
          Explore all my GitHub repositories <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
        </a>
      </div>
    </section>
  )
}

export default Lessons
