/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { DatasetsService } from '../datasets/datasets.service';
import { ContributionService } from '../contribution/contribution.service';
import { ActivityService } from '../activities/activity.service';
import { getAllowedInputType } from 'src/shared/helpers/allowedInputTypes';
import { DataType } from 'src/shared/enums/datasets/datasets.enum';
import { FindActivitiesDto } from './dto/query-activities.dto';

@Injectable()
export class AdminService {
  constructor(
    private readonly usersService: UsersService,
    private readonly datasetsService: DatasetsService,
    private readonly contributionService: ContributionService,
    private readonly activityService: ActivityService,
  ) {}

  async getOverview() {
    const [users, datasets, contributions, recentActivity] = await Promise.all([
      this.usersService.getUserStats(),
      this.datasetsService.getDatasetStatusCounts(),
      this.contributionService.getContributionStatusCounts(),
      this.activityService.getRecentActivities(5),
    ]);

    return { users, datasets, contributions, recentActivity };
  }

  getStorageStats() {
    return this.datasetsService.getStorageStats();
  }

  getAllowedInputTypes() {
    return Object.values(DataType).map((dataType) => ({
      dataType,
      allowedInputTypes: getAllowedInputType(dataType),
    }));
  }

  getAuditLog(filters: FindActivitiesDto) {
    return this.activityService.getActivities({
      limit: filters.limit,
      offset: filters.offset,
      types: filters.type ? [filters.type] : undefined,
      userId: filters.userId,
      datasetId: filters.datasetId,
      startDate: filters.startDate ? new Date(filters.startDate) : undefined,
      endDate: filters.endDate ? new Date(filters.endDate) : undefined,
    });
  }
}
