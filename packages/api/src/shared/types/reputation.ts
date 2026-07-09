export interface ReputationLevel {
  level: number;
  title: string;
  icon: string;
  minScore: number;
  maxScore: number;
  benefits: string[];
  color: string;
}

export interface ReputationBreakdown {
  datasets: number;
  contributions: number;
  reviews: number;
  quality: number;
  streak: number;
  penalties: number;
}

export interface ReputationResponse {
  score: number;
  level: ReputationLevel;
  breakdown: ReputationBreakdown;
  nextLevel: ReputationLevel | null;
  progressToNextLevel: number;
  history: ReputationHistoryItem[];
}

export interface ReputationHistoryItem {
  change: number;
  reason: string;
  createdAt: Date;
  contributionId?: string;
}
