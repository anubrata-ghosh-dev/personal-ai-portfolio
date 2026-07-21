import Section from "@/components/Section";
import ContactForm from "@/components/ContactForm";
import profile from "@/data/profile.json";

export const metadata = {
  title: `Contact | ${profile.name}`,
};

export default function ContactPage() {
  return (
    <Section title="Contact" className="pt-16">
      <div className="grid gap-10 sm:grid-cols-2">
        <div>
          <p className="text-gray-600">
            I&apos;m always happy to connect about opportunities, collaborations, or feedback on
            this project.
          </p>
          <dl className="mt-6 space-y-4 text-sm">
            <div>
              <dt className="font-medium text-gray-900">Email</dt>
              <dd>
                <a href={`mailto:${profile.email}`} className="text-accent hover:underline">
                  {profile.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-medium text-gray-900">GitHub</dt>
              <dd>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  {profile.github.replace("https://", "")}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-medium text-gray-900">LinkedIn</dt>
              <dd>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline"
                >
                  {profile.linkedin.replace("https://www.", "")}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <ContactForm />
      </div>
    </Section>
  );
}
