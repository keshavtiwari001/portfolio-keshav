export type AccentColor = 'green' | 'cyan' | 'purple' | 'main';

export interface NavLink {
  label: string;
  href: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  accent: AccentColor;
  tags: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  imageGradient: string;
  githubUrl: string;
  liveUrl: string;
}

export interface ExperienceItem {
  id: string;
  dateRange: string;
  title: string;
  company: string;
  description: string;
  accent: AccentColor;
}

export interface ContactMethod {
  id: string;
  label: string;
  href: string;
  variant: 'cyan' | 'green';
  external?: boolean;
}
