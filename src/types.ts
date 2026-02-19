export interface Skill {
  name: string;
  level: number;
  category: string;
}

export interface Project {
  title: string;
  description: string;
  stack: string[];
  github: string;
  live: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  issuer: string;
}
