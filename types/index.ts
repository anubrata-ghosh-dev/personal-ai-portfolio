export interface Profile {
  name: string;
  title: string;
  tagline: string;
  shortIntro: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  resumeFile: string;
  biography: string[];
  careerInterests: string[];
  currentLearning: string[];
  futureGoals: string[];
}

export interface Degree {
  institution: string;
  degree: string;
  period: string;
  details: string;
}

export interface Education {
  degrees: Degree[];
  achievements: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  github: string;
  demo: string;
}

export interface Skill {
  name: string;
  description: string;
}

export interface SkillCategory {
  name: string;
  skills: Skill[];
}

export interface SkillsData {
  categories: SkillCategory[];
}

export interface KnowledgeEntry {
  id: string;
  category: string;
  keywords: string[];
  question: string;
  answer: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}
