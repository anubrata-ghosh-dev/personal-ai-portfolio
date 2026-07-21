import type { SkillCategory } from "@/types";

interface SkillCategoryCardProps {
  category: SkillCategory;
}

export default function SkillCategoryCard({ category }: SkillCategoryCardProps) {
  return (
    <div className="rounded-xl border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900">{category.name}</h3>
      <ul className="mt-4 space-y-3">
        {category.skills.map((skill) => (
          <li key={skill.name}>
            <p className="font-medium text-gray-900">{skill.name}</p>
            <p className="text-sm text-gray-600">{skill.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
