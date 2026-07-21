import Section from "@/components/Section";
import ProjectCard from "@/components/ProjectCard";
import profile from "@/data/profile.json";
import projects from "@/data/projects.json";
import type { Project } from "@/types";

export const metadata = {
  title: `Projects | ${profile.name}`,
};

export default function ProjectsPage() {
  const projectList = projects as Project[];

  return (
    <Section title="Projects" className="pt-16">
      <p className="mb-8 max-w-2xl text-gray-600">
        A selection of projects I&apos;ve built while learning full-stack development. Source code
        and live demos are linked where available.
      </p>
      <div className="grid gap-6 sm:grid-cols-2">
        {projectList.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
