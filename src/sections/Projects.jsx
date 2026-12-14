import ProjectCard from '../components/ProjectCard'
import { projects } from '../data/projects'

function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Featured projects</p>
          <h2>Things I’ve been <span className="text-gradient-accent">building</span></h2>
        </div>
        <div className="row g-4 projects-grid">
          {projects.map((project) => (
            <div className="col-md-4" key={project.number}><ProjectCard project={project} /></div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
