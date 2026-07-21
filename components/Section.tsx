import { ReactNode } from "react";

interface SectionProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export default function Section({ title, children, className = "" }: SectionProps) {
  return (
    <section className={`mx-auto max-w-content px-6 py-12 ${className}`}>
      {title && (
        <h2 className="mb-6 text-2xl font-semibold tracking-tight text-gray-900">{title}</h2>
      )}
      {children}
    </section>
  );
}
