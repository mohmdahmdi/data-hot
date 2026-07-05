import { Injectable } from '@nestjs/common';
import { DatasetsService } from '../datasets/datasets.service';
import { UsersService } from './users.service';

@Injectable()
export class UsersKpisService {
  constructor(
    private datasetsService: DatasetsService,
    private usersService: UsersService,
  ) {}

  async getKpisByUserId(userId: string) {
    const { total: userTotalDatasets } = await this.datasetsService.findUserDatasets(userId);
    const contributionRows = 100;

    const score = userTotalDatasets * 5 + contributionRows;

    const { dailyLoginStreakCount } = await this.usersService.getDailyLoginStreak(userId);

    return { score, dailyLoginStreakCount, activeDatasets: userTotalDatasets };
  }
}
