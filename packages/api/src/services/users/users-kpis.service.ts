import { Injectable } from '@nestjs/common';
import { DatasetsService } from '../datasets/datasets.service';
import { UsersService } from './users.service';
import { ContributionService } from '../contribution/contribution.service';
import { ReputationService } from './reputation.service';

@Injectable()
export class UsersKpisService {
  constructor(
    private datasetsService: DatasetsService,
    private reputationService: ReputationService,
    private usersService: UsersService,
    private contributionService: ContributionService,
  ) {}

  async getKpisByUserId(userId: string) {
    // total contribution kpi
    const { count: totalContributions } =
      await this.contributionService.getUserContributions(userId);

    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);
    const { count: thisMonthContributions } = await this.contributionService.getUserContributions(
      userId,
      { startDate: startOfMonth },
    );
    const monthlyAnalysis = { contributions: thisMonthContributions, monthlyGoal: 150 };

    const now = new Date();
    const day = now.getDay();
    const diff = now.getDate() - day + (day === 0 ? -6 : 1);
    const currentWeekStart = new Date(now.getFullYear(), now.getMonth(), diff);
    currentWeekStart.setHours(0, 0, 0, 0);

    const lastWeekStart = new Date(currentWeekStart);
    lastWeekStart.setDate(lastWeekStart.getDate() - 7);

    const lastWeekEnd = new Date(currentWeekStart);

    const currentWeekEnd = new Date(now);

    const [{ count: currentWeekCount }, { count: lastWeekCount }] = await Promise.all([
      this.contributionService.getUserContributions(userId, {
        startDate: currentWeekStart,
        endDate: currentWeekEnd,
      }),
      this.contributionService.getUserContributions(userId, {
        startDate: lastWeekStart,
        endDate: lastWeekEnd,
      }),
    ]);

    const difference = currentWeekCount - lastWeekCount;
    const percentageChange =
      lastWeekCount === 0 ? (currentWeekCount > 0 ? 100 : 0) : (difference / lastWeekCount) * 100;

    const weeklyAnalysis = {
      currentWeek: {
        start: currentWeekStart,
        end: currentWeekEnd,
        count: currentWeekCount,
      },
      lastWeek: {
        start: lastWeekStart,
        end: lastWeekEnd,
        count: lastWeekCount,
      },
      comparison: {
        difference,
        percentageChange: Math.round(percentageChange * 100) / 100,
        trend: difference > 0 ? 'up' : difference < 0 ? 'down' : 'same',
      },
    };

    // reputation score kpi
    const reputationScoreKpi = await this.reputationService.calculateReputation(userId);

    const { dailyLoginStreakCount } = await this.usersService.getDailyLoginStreak(userId);

    // active Datasets kpi
    const activeDatasets = await this.datasetsService.getDatasetStatusCounts(userId);

    const { count } = await this.contributionService.getPendingReviewsByReviewerId(userId);

    return {
      contribution: {
        totalContributions,
        monthlyAnalysis,
        weeklyAnalysis,
      },
      reputation: reputationScoreKpi,
      dailyLoginStreakCount,
      activeDatasets,
      openReviewsCount: count,
    };
  }
}
