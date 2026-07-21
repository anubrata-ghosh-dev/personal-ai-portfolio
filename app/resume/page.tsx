import Section from "@/components/Section";
import profile from "@/data/profile.json";
import education from "@/data/education.json";
import skills from "@/data/skills.json";
import projects from "@/data/projects.json";
import type { Project, SkillsData } from "@/types";

export const metadata = {
  title: `Resume | ${profile.name}`,
};

export default function ResumePage() {
  const projectList = projects as Project[];
  const { categories } = skills as SkillsData;

  return (
    <>
      <Section className="pt-16 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl font-semibold text-gray-900">Resume</h1>
          <a
            href={profile.resumeFile}
            download
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-dark"
          >
            Download Resume
          </a>
        </div>
      </Section>

      <Section title="Education">
        <div className="space-y-4">
          {education.degrees.map((degree) => (
            <div key={degree.institution} className="rounded-xl border border-gray-200 p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold text-gray-900">{degree.degree}</h3>
                <span className="text-sm text-gray-500">{degree.period}</span>
              </div>
              <p className="text-sm font-medium text-accent">{degree.institution}</p>
              <p className="mt-2 text-sm text-gray-600">{degree.details}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Skills">
        <div className="space-y-4">
          {categories.map((category) => (
            <div key={category.name}>
              <h3 className="font-medium text-gray-900">{category.name}</h3>
              <p className="text-sm text-gray-600">
                {category.skills.map((skill) => skill.name).join(", ")}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Projects">
        <ul className="space-y-3">
          {projectList.map((project) => (
            <li key={project.id} className="rounded-xl border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900">{project.title}</h3>
              <p className="mt-1 text-sm text-gray-600">{project.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Achievements">
        <ul className="list-disc space-y-2 pl-5 text-gray-700">
          {education.achievements.map((achievement, index) => (
            <li key={index}>{achievement}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}
