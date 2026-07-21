import Section from "@/components/Section";
import profile from "@/data/profile.json";
import education from "@/data/education.json";

export const metadata = {
  title: `About | ${profile.name}`,
};

export default function AboutPage() {
  return (
    <>
      <Section title="Biography" className="pt-16">
        <div className="space-y-4 text-gray-700">
          {profile.biography.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </Section>

      <Section title="Education">
        <div className="space-y-6">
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

      <Section title="Career Interests">
        <ul className="list-disc space-y-2 pl-5 text-gray-700">
          {profile.careerInterests.map((interest, index) => (
            <li key={index}>{interest}</li>
          ))}
        </ul>
      </Section>

      <Section title="Current Learning">
        <ul className="list-disc space-y-2 pl-5 text-gray-700">
          {profile.currentLearning.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </Section>

      <Section title="Future Goals">
        <ul className="list-disc space-y-2 pl-5 text-gray-700">
          {profile.futureGoals.map((goal, index) => (
            <li key={index}>{goal}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}
