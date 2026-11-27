import Image from "next/image";
import type { Project } from "../data/projects";

type ProjectCardProps = {
  project: Project;
  number: number;
};

export default function ProjectCard({ project, number }: ProjectCardProps) {
  // No link yet means the project is "coming soon"
  const comingSoon = project.link === "";

  return (
    <article className="project-item">
      {/* Picture (or a "Coming Soon" box if there is no picture yet) */}
      {project.image === "" ? (
        <div className="project-placeholder">Coming Soon</div>
      ) : (
        <Image
          src={project.image}
          alt={project.title}
          width={600}
          height={375}
          className="project-img"
        />
      )}

      <div className="project-info">
        {/* padStart makes 1 become 01 */}
        <span className="project-number">
          Project {String(number).padStart(2, "0")}
        </span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>

        {/* Tools (only shown when there are some) */}
        {project.tools.length > 0 && (
          <div className="tool-tags">
            {project.tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        )}

        {/* Button: "Coming Soon" or "View Project" */}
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
      </div>
    </article>
  );
}