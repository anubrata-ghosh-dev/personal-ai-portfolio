import Section from "@/components/Section";
import SkillCategoryCard from "@/components/SkillCategoryCard";
import profile from "@/data/profile.json";
import skills from "@/data/skills.json";
import type { SkillsData } from "@/types";

export const metadata = {
  title: `Skills | ${profile.name}`,
};

export default function SkillsPage() {
  const { categories } = skills as SkillsData;

  return (
    <Section title="Skills" className="pt-16">
      <div className="grid gap-6 sm:grid-cols-2">
        {categories.map((category) => (
          <SkillCategoryCard key={category.name} category={category} />
        ))}
      </div>
    </Section>
  );
}
