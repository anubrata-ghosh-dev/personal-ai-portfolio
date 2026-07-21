import Link from "next/link";
import Section from "@/components/Section";
import ProjectCard from "@/components/ProjectCard";
import ChatAssistant from "@/components/ChatAssistant";
import profile from "@/data/profile.json";
import projects from "@/data/projects.json";
import skills from "@/data/skills.json";
import type { Project, SkillsData } from "@/types";

const featuredProjects = (projects as Project[]).slice(0, 2);
const skillPreview = (skills as SkillsData).categories.flatMap((category) =>
  category.skills.slice(0, 2)
).slice(0, 6);

export default function HomePage() {
  return (
    <>
      <Section className="pt-16 pb-12">
        <p className="text-sm font-medium uppercase tracking-wide text-accent">
          {profile.title}
        </p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-600">{profile.tagline}</p>
        <p className="mt-3 max-w-2xl text-gray-600">{profile.shortIntro}</p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href={profile.resumeFile}
            download
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-dark"
          >
            Download Resume
          </a>
          <Link
            href="/contact"
            className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-900 transition-colors hover:border-accent hover:text-accent"
          >
            Contact Me
          </Link>
        </div>
      </Section>

      <Section title="Featured Projects">
        <div className="grid gap-6 sm:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <Link
          href="/projects"
          className="mt-6 inline-block text-sm font-medium text-accent hover:underline"
        >
          View all projects &rarr;
        </Link>
      </Section>

      <Section title="Skills Preview">
        <div className="flex flex-wrap gap-3">
          {skillPreview.map((skill) => (
            <span
              key={skill.name}
              className="rounded-full bg-accent-light px-4 py-2 text-sm font-medium text-accent-dark"
            >
              {skill.name}
            </span>
          ))}
        </div>
        <Link
          href="/skills"
          className="mt-6 inline-block text-sm font-medium text-accent hover:underline"
        >
          View all skills &rarr;
        </Link>
      </Section>

      <Section title="AI Assistant">
        <ChatAssistant />
      </Section>
    </>
  );
}
