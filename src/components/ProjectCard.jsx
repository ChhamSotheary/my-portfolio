import Img from '../components/ui/Img'

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-image">
        <Img src={project.image} alt={`Decorative preview for ${project.title}`} />
      </div>
      <div className="project-body">
        <p className="project-number">{project.number}</p>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        {project.tech && (
          <div className="tech-list">{project.tech.map((item) => <span key={item}>{item}</span>)}</div>
        )}
        <div className="project-links">
          {project.codeUrl && (
            <a className="project-link" href={project.codeUrl} target="_blank" rel="noreferrer">
              Source code <i className="bi bi-arrow-up-right" aria-hidden="true"></i>
            </a>
          )}
          {project.liveUrl && (
            <a className="project-link" href={project.liveUrl} target="_blank" rel="noreferrer">
              Live site <i className="bi bi-box-arrow-up-right" aria-hidden="true"></i>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
