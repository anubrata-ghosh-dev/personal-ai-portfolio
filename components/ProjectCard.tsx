import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="flex h-full flex-col rounded-xl border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900">{project.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{project.description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full bg-accent-light px-3 py-1 text-xs font-medium text-accent-dark"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-5 flex gap-4 text-sm font-medium">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent hover:underline"
        >
          GitHub
        </a>
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:underline"
          >
            Live Demo
          </a>
        )}
      </div>
    </div>
  );
}
