import { education } from '../data/education'

function getCourseIcon(course) {
  const name = course.toLowerCase()

  if (name.includes('database')) return 'bi-database'
  if (name.includes('network')) return 'bi-diagram-3'
  if (name.includes('artificial intelligence') || name.includes('(ai)')) return 'bi-cpu'
  if (name.includes('math') || name.includes('statistic')) return 'bi-calculator'
  if (name.includes('programming') || name.includes('web development') || name.includes('python') || name.includes('oop')) return 'bi-code-slash'
  if (name.includes('computer') || name.includes('microprocessor') || name.includes('linux') || name.includes('server')) return 'bi-pc-display'

  return 'bi-journal-text'
}

function Education() {
  return (
    <section className="section education-section" id="education">
      <div className="container">
        <header className="section-heading education-heading">
          <p className="eyebrow">Academic background</p>
          <h2>Computer Science, in progress.</h2>
          <p>{education.description}</p>
        </header>
        <article className="education-overview education-overview-secondary">
          <div className="education-overview-icon" aria-hidden="true">
            <i className="bi bi-book-half"></i>
          </div>
          <div className="education-overview-copy">
            <div className="education-overview-meta">
              <span>Graduation Year: {education.lowerSecondary.graduationYear}</span>
            </div>
            <h3>{education.lowerSecondary.title}</h3>
            <p className="education-institution">{education.lowerSecondary.institution}</p>
            <p className="education-department">{education.lowerSecondary.place}</p>
          </div>
        </article>
        <article className="education-overview education-overview-secondary">
          <div className="education-overview-icon" aria-hidden="true">
            <i className="bi bi-award-fill"></i>
          </div>
          <div className="education-overview-copy">
            <div className="education-overview-meta">
              <span>28 November 2023</span>
              <span>{education.highSchool.qualification}</span>
            </div>
            <h3>{education.highSchool.title}</h3>
            <p className="education-institution">{education.highSchool.certificate}</p>
            <p className="education-department">{education.highSchool.place}</p>
            <p className="education-description">{education.highSchool.description}</p>
            <dl className="education-details">
              <div>
                <dt>Examination session</dt>
                <dd>{education.highSchool.examinationSession}</dd>
              </div>
              <div>
                <dt>Examination center</dt>
                <dd>{education.highSchool.examinationCenter}</dd>
              </div>
            </dl>
          </div>
        </article>
        <article className="education-overview">
          <div className="education-overview-icon" aria-hidden="true">
            <i className="bi bi-mortarboard-fill"></i>
          </div>
          <div className="education-overview-copy">
            <div className="education-overview-meta">
              <span>{education.period}</span>
              <span>Bachelor's degree</span>
            </div>
            <h3>{education.degree}</h3>
            <p className="education-institution">{education.institution}</p>
            <p className="education-department">{education.department}</p>
          </div>
          <div className="education-overview-current">
            <span className="education-current-dot" aria-hidden="true"></span>
            Currently studying
          </div>
        </article>
        <div className="academic-timeline" aria-label="Academic timeline">
          {education.years.map((year) => (
            <article className={`academic-year${year.current ? ' is-current' : ''}`} key={year.period}>
              <div className="academic-year-marker" aria-hidden="true">
                <i className={`bi ${year.current ? 'bi-book-half' : 'bi-check2'}`}></i>
              </div>
              <div className="academic-year-card">
                <header className="academic-year-heading">
                  <div>
                    <p className="academic-year-period">{year.period}</p>
                    <h3>{year.label}</h3>
                  </div>
                  {year.current && (
                    <span className="academic-current-badge">
                      <span className="education-current-dot" aria-hidden="true"></span>
                      Current academic year · {year.currentSemester}
                    </span>
                  )}
                </header>
                <div className="academic-semesters">
                  {year.semesters.map((semester) => (
                    <details
                      className={`academic-semester${semester.current ? ' is-current' : ''}`}
                      key={semester.name}
                      open={semester.current || undefined}
                    >
                      <summary>
                        <span className="semester-summary-icon" aria-hidden="true">
                          <i className={`bi ${semester.current ? 'bi-hourglass-split' : 'bi-journal-bookmark'}`}></i>
                        </span>
                        <span className="semester-summary-copy">
                          <strong>{semester.name}</strong>
                          <span>{semester.group}</span>
                        </span>
                        {semester.current && <span className="semester-current-label">In progress</span>}
                        <i className="bi bi-chevron-down semester-chevron" aria-hidden="true"></i>
                      </summary>
                      {semester.courses.length ? (
                        <ul className="academic-course-list">
                          {semester.courses.map((course) => (
                            <li key={course}>
                              <i className={`bi ${getCourseIcon(course)}`} aria-hidden="true"></i>
                              <span>{course}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="academic-courses-pending">Course list for this semester will be updated as studies progress.</p>
                      )}
                    </details>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
