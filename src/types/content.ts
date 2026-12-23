export type ProjectCategory = 'All' | 'AI/ML' | 'Backend' | 'Data Analytics';

export interface ProjectStage {
  title: string;
  description: string;
}

export interface ProjectHighlight {
  label: string;
  detail: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  category: Exclude<ProjectCategory, 'All'>;
  role: string;
  year: string;
  status: string;
  featured: boolean;
  stack: string[];
  tags: string[];
  coverImage: string;
  coverAlt: string;
  repoUrl?: string;
  liveUrl?: string;
  problem: string;
  solution: string;
  architecture: ProjectStage[];
  engineeringDecisions: ProjectHighlight[];
  securityOrValidation: string[];
  learnings: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  focus: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Profile {
  name: string;
  shortRole: string;
  headline: string;
  lead: string;
  email: string;
  location: string;
  resumePath: string;
  githubUrl?: string;
  linkedinUrl?: string;
  interests: string[];
  aboutIntro: string[];
  education: EducationEntry[];
  skills: SkillGroup[];
  experienceNote: {
    title: string;
    description: string;
    focusAreas: string[];
  };
  images: {
    hero: string;
    heroAlt: string;
    about: string;
    aboutAlt: string;
  };
}
