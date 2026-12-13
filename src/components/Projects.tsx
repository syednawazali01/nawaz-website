import { projects } from '../data/projects';

export function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="section-heading">
        <p className="eyebrow">Projects</p>
        <h2>Projects inspecting the limits of my stack.</h2>
        <p className="projects-intro">
          A collection of projects showcasing my networking experiments, AI implementations, and automation scripts.
        </p>
      </div>

      <div className="project-grid">
        {projects.map((project) => (
          <div key={project.name} className="project-card">
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div className="project-footer">
              <div className="project-tech">{project.tech}</div>
              <a className="project-link" href={project.url} target="_blank" rel="noreferrer">
                View on GitHub →
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}