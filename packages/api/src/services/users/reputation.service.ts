// services/users/reputation.service.ts
import { Injectable } from '@nestjs/common';
import { ContributionStatus } from 'src/shared/enums/contribution/contribution.enum';
import { UsersService } from './users.service';
import { ContributionService } from '../contribution/contribution.service';
import { DatasetsService } from '../datasets/datasets.service';
import { ReputationBreakdown, ReputationHistoryItem, ReputationLevel, ReputationResponse } from 'src/shared/types/reputation';
import { levels } from 'src/shared/helpers/levels';

@Injectable()
export class ReputationService {
  constructor(
    private readonly usersService: UsersService,
    private readonly contributionService: ContributionService,
    private readonly datasetsService: DatasetsService,
  ) {}

  async calculateReputation(userId: string): Promise<ReputationResponse> {
    // eslint-disable-next-line @typescript-eslint/await-thenable
    const user = await this.usersService.findOne(userId);
    if (!user) {
      throw new Error('User not found');
    }

    const [
      approvedContributions,
      rejectedContributions,
      userDatasets,
      { count: reviewsDone },
      // streak,
      // qualityScore,
      // violations,
      // specialAwards,
    ] = await Promise.all([
      this.contributionService.getUserContributions(userId, {
        status: ContributionStatus.APPROVED,
      }),
      this.contributionService.getUserContributions(userId, {
        status: ContributionStatus.REJECTED,
      }),
      this.datasetsService.findUserDatasets(userId),
      this.contributionService.getUserReviews(userId),
      // this.usersService.getDailyLoginStreak(userId),
      // this.usersService.getQualityScore(userId),
      // this.usersService.getViolationsCount(userId),
      // this.usersService.getSpecialAwards(userId),
    ]);

    const datasetsScore = userDatasets.total * 100;
    const contributionsScore = approvedContributions.count * 10;
    const reviewsScore = reviewsDone * 15;

    const qualityScore = 92;
    const streak = 45;
    const specialAwards = 6;
    const violations = 1;

    const qualityScoreValue = qualityScore * 2;
    const streakScore = streak * 0.5;
    const awardsScore = specialAwards * 20;
    const violationsPenalty = violations * 30;

    const rejectedPenalty = rejectedContributions.count * 5;

    const totalScore = Math.max(
      0,
      datasetsScore +
        contributionsScore +
        reviewsScore +
        qualityScoreValue +
        streakScore +
        awardsScore -
        rejectedPenalty -
        violationsPenalty,
    );

    const level = this.getLevel(totalScore);
    const nextLevel = this.getNextLevel(totalScore);
    const progressToNextLevel = nextLevel
      ? ((totalScore - level.minScore) / (nextLevel.minScore - level.minScore)) * 100
      : 100;

    const breakdown: ReputationBreakdown = {
      datasets: datasetsScore,
      contributions: contributionsScore,
      reviews: reviewsScore,
      quality: qualityScoreValue,
      streak: streakScore,
      penalties: -(rejectedPenalty + violationsPenalty),
    };

    const history = await this.getReputationHistory(userId);

    return {
      score: Math.round(totalScore),
      level,
      breakdown,
      nextLevel,
      progressToNextLevel: Math.min(100, Math.round(progressToNextLevel)),
      history,
    };
  }

  getLevel(score: number): ReputationLevel {
    for (let i = levels.length - 1; i >= 0; i--) {
      if (score >= levels[i].minScore) {
        return levels[i];
      }
    }
    return levels[0];
  }

  getNextLevel(score: number): ReputationLevel | null {
    for (const level of levels) {
      if (score < level.minScore) {
        return level;
      }
    }
    return null;
  }

  // eslint-disable-next-line @typescript-eslint/require-await, @typescript-eslint/no-unused-vars
  async getReputationHistory(userId: string): Promise<ReputationHistoryItem[]> {
    return [
      {
        change: 50,
        reason: 'Contribution approved',
        createdAt: new Date(),
        contributionId: 'cont-001',
      },
      {
        change: 100,
        reason: 'Dataset created',
        createdAt: new Date(),
      },
    ];
  }

  getLevelColor(level: number): string {
    const found = levels.find((l) => l.level === level);
    return found?.color || '#6b7280';
  }

  getLevelTitle(level: number): string {
    const found = levels.find((l) => l.level === level);
    return found?.title || 'Unknown';
  }

  getLevels(): ReputationLevel[] {
    return levels;
  }

  // calculatePointsForAction(
  //   action: 'contribution_approved' | 'dataset_created' | 'review_completed' | 'quality_bonus',
  //   metadata?: any,
  // ): number {
  //   const pointsMap = {
  //     contribution_approved: metadata?.recordCount ? Math.min(metadata.recordCount * 0.1, 50) : 10,
  //     dataset_created: 100,
  //     review_completed: 15,
  //     quality_bonus: 20,
  //   };
  //   return pointsMap[action] || 0;
  // }
}
