// Mirrors packages/api/src/shared/helpers/levels.ts — presentation-only copy used
// wherever the frontend needs level metadata without a live reputation payload
// (landing page, mocked widgets).
export type LevelInfo = {
  level: number;
  title: string;
  minScore: number;
  maxScore: number;
  color: string;
};

export const LEVELS: LevelInfo[] = [
  { level: 0, title: 'Data Novice', minScore: 0, maxScore: 99, color: '#6b7280' },
  { level: 1, title: 'Data Learner', minScore: 100, maxScore: 299, color: '#8b5cf6' },
  { level: 2, title: 'Data Explorer', minScore: 300, maxScore: 599, color: '#3b82f6' },
  { level: 3, title: 'Data Contributor', minScore: 600, maxScore: 999, color: '#06b6d4' },
  { level: 4, title: 'Data Curator', minScore: 1000, maxScore: 1599, color: '#10b981' },
  { level: 5, title: 'Data Guardian', minScore: 1600, maxScore: 2499, color: '#84cc16' },
  { level: 6, title: 'Data Master', minScore: 2500, maxScore: 3999, color: '#f59e0b' },
  { level: 7, title: 'Data Architect', minScore: 4000, maxScore: 5999, color: '#f97316' },
  { level: 8, title: 'Data Visionary', minScore: 6000, maxScore: 8999, color: '#ef4444' },
  { level: 9, title: 'Data Legend', minScore: 9000, maxScore: 14999, color: '#ec4899' },
  { level: 10, title: 'Data Oracle', minScore: 15000, maxScore: 24999, color: '#8b5cf6' },
  { level: 11, title: 'Data God', minScore: 25000, maxScore: Infinity, color: '#fbbf24' },
];

export function getLevelInfo(level: number): LevelInfo {
  return LEVELS[Math.min(Math.max(level, 0), LEVELS.length - 1)];
}
