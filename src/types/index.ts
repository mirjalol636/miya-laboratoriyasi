export type TestCategory = 
  | 'reaksiya'
  | 'xotira'
  | 'diqqat'
  | 'mantiq'
  | 'vizual'
  | 'muammo';

export type DifficultyLevel = 'oson' | 'orta' | 'qiyin';

export interface TestResult {
  id: string;
  category: TestCategory;
  title: string;
  timestamp: number;
  dateStr: string;
  score: number;          // 0 - 100
  rawScore?: string | number; // e.g., '0.245 soniya' or '12/12'
  durationSeconds: number;
  accuracy: number;       // 0 - 100%
  difficulty?: DifficultyLevel;
  details?: Record<string, any>;
}

export interface UserProfile {
  name: string;
  age: number | '';
  avatar: string;
  levelTitle: string;
  xp: number;
  createdAt: number;
  streakDays: number;
  lastActiveDate: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: TestCategory | 'umumiy';
  unlocked: boolean;
  unlockedAt?: number;
  progress?: number;
  maxProgress?: number;
}

export interface AppSettings {
  darkMode: boolean;
  soundEnabled: boolean;
  animationsEnabled: boolean;
  notificationsEnabled: boolean;
  hapticFeedback: boolean;
}

export interface DailyChallengeInfo {
  dateStr: string; // YYYY-MM-DD
  category: TestCategory;
  title: string;
  description: string;
  targetScore: number;
  xpReward: number;
  completed: boolean;
  completedAt?: number;
  bestScore?: number;
}

export interface CognitiveProfile {
  reaksiya: number;
  xotira: number;
  diqqat: number;
  mantiq: number;
  vizual: number;
  muammo: number;
  overallScore: number;
  strongestSkill: string;
  improvementSkill: string;
  testsCompletedCount: number;
  bestReactionTimeMs: number | null;
  averageAccuracy: number;
  cognitiveLevel: string;
}
