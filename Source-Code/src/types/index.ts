export type TabId = 'home' | 'guides' | 'quiz' | 'preparedness';

export type ThemeMode = 'light' | 'dark';

export type GuideCategory =
  | 'All'
  | 'CPR & Breathing'
  | 'Wounds & Bleeding'
  | 'Burns & Lab'
  | 'Sports & Fractures'
  | 'Heat & Fainting';

export type SeverityLevel = 'Critical' | 'Urgent' | 'Moderate';

export interface FirstAidGuide {
  id: string;
  title: string;
  category: Exclude<GuideCategory, 'All'>;
  severity: SeverityLevel;
  readTime: string;
  summary: string;
  whyItMatters: string;
  steps: string[];
  dos: string[];
  donts: string[];
  callEmergencyWhen: string;
}

export type QuizDifficulty = 'Beginner' | 'Intermediate' | 'Campus Pro';

export interface QuizQuestion {
  id: string;
  category: Exclude<GuideCategory, 'All'>;
  difficulty: QuizDifficulty;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizAttempt {
  id: string;
  category: string;
  score: number;
  total: number;
  dateIso: string;
}

export interface KitItem {
  id: string;
  name: string;
  category: 'Essentials' | 'Wound Care' | 'Tools & Safety' | 'Campus Extras';
  checked: boolean;
  custom?: boolean;
}

export interface EmergencyContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
}
