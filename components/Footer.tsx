import profile from "@/data/profile.json";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-content flex-col items-center gap-3 px-6 py-8 text-sm text-gray-600 sm:flex-row sm:justify-between">
        <p>
          &copy; {year} {profile.name}. Built with Next.js and Tailwind CSS.
        </p>
        <div className="flex gap-5">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent"
          >
            LinkedIn
          </a>
          <a href={`mailto:${profile.email}`} className="transition-colors hover:text-accent">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
