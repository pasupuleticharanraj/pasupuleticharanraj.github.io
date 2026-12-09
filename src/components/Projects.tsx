import { ArrowRight, Github } from 'lucide-react';
import { projects, profile, type Project } from '../data/content';
import { BracketHeading } from './BracketHeading';
import { Reveal } from './Reveal';

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card" aria-labelledby={`project-${project.illustration}`}>
      <div className="project-banner">
        <img
          src={project.image}
          alt={project.imageAlt}
          width={1600}
          height={900}
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="project-details">
        <div className="project-header-row">
          <h3 className="project-name" id={`project-${project.illustration}`}>
            <span className="project-number">{project.number}</span>
            {project.name}
            <span className="project-subtitle">{project.title}</span>
          </h3>

          <div className="project-link-icons">
            <a
              className="project-pill"
              href={project.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={`Open the ${project.name} repository on GitHub`}
            >
              <Github size={12} aria-hidden="true" />
              GitHub
            </a>
          </div>
        </div>

        <p className="project-desc">{project.summary}</p>
        {project.engineering && <p className="project-engineering">{project.engineering}</p>}

        <span className="project-tech-label">Technologies Used:</span>
        <div className="project-tech">
          {project.stack.map((tech) => (
            <span className="chip" key={tech}>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-heading">
      <BracketHeading id="projects-heading">My Projects</BracketHeading>

      <div className="project-list">
        {projects.map((project, index) => (
          <Reveal key={project.name} delay={index * 50}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      <div className="more-projects-row">
        <a
          className="more-projects"
          href={`${profile.github}?tab=repositories`}
          target="_blank"
          rel="noreferrer noopener"
        >
          More Projects
          <ArrowRight size={13} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
