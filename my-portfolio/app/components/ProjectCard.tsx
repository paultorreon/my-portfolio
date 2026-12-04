import Image from "next/image";
import type { Project } from "../data/projects";

type ProjectCardProps = {
  project: Project;
  number: number;
};

export default function ProjectCard({ project, number }: ProjectCardProps) {
  const comingSoon = project.link === "";
  const hideComingSoon = number === 1 || number === 2;

  return (
    <article className="project-item">
      {project.image !== "" ? (
        <Image
          src={project.image}
          alt={project.title}
          width={600}
          height={375}
          className="project-img"
        />
      ) : (
        !hideComingSoon && (
          <div className="project-placeholder">Coming Soon</div>
        )
      )}

      <div className="project-info">
        <span className="project-number">
          Project {String(number).padStart(2, "0")}
        </span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>

        {project.tools.length > 0 && (
          <div className="tool-tags">
            {project.tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        )}

        {(!comingSoon || !hideComingSoon) && (
          <div className="project-action">
            {comingSoon ? (
              <span className="btn disabled">Coming Soon</span>
            ) : (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                View Project →
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}