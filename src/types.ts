export interface Project {
  id: string;
  title: string;
  role?: string;
  featured?: boolean;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  fullStory: string;
  category: 'Full Stack' | 'Frontend' | 'IoT & Hardware' | 'AI & Otomasi';
  image?: string;
  featuredTech: string[];
  features: string[];
  metrics: { label: string; value: string }[];
  accentColor: string;
  demoUrl?: string;
  githubUrl?: string;
  architecture: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  partner?: string;
  issued: string;
  credentialId?: string;
  signatureName: string;
  signatureRole: string;
  skills: string[];
  accentColor: string;
}

export interface SkillItem {
  name: string;
  category: 'Bahasa Pemrograman' | 'Frontend' | 'Backend & Tools';
  level: number; // 0 - 100
  experience: string;
  description: string;
  tags: string[];
  icon: string;
  color: string;
}
