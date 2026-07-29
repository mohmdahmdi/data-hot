export type Username = {
  id: string;
  username: string;
};

export type AuthUser = {
  id: string;
  email: string;
  username: string;
  role: string;
};

export type ReputationLevel = {
  level: number;
  title: string;
  icon: string;
  minScore: number;
  maxScore: number;
  benefits: string[];
  color: string;
};

export type UserKpis = {
  contribution: {
    totalContributions: number;
    monthlyAnalysis: { contributions: number; monthlyGoal: number };
    weeklyAnalysis: {
      comparison: { difference: number; percentageChange: number; trend: 'up' | 'down' | 'same' };
    };
  };
  reputation: {
    score: number;
    level: ReputationLevel;
    nextLevel: ReputationLevel | null;
    progressToNextLevel: number;
  };
  dailyLoginStreakCount: number;
  activeDatasets: {
    details: { status: string; count: number }[];
    total: number;
  };
  openReviewsCount: number;
};

