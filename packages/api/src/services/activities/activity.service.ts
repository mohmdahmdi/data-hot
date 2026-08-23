/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, FindOptionsWhere } from 'typeorm';
import { Activity } from './entities/activity.entity';
import { User } from 'src/services/users/entities/user.entity';
import { Dataset } from 'src/services/datasets/entities/dataset.entity';
import { ActivityType } from 'src/shared/enums/activities/activity.enum';
import { ActivityTextPart } from 'src/shared/types/activity';

export interface CreateActivityDto {
  type: ActivityType;
  title: ActivityTextPart[];
  datasetId?: string;
  userId?: string;
  metadata?: Record<string, any>;
}

@Injectable()
export class ActivityService {
  constructor(
    @InjectRepository(Activity)
    private activityRepository: Repository<Activity>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Dataset)
    private datasetRepository: Repository<Dataset>,
  ) {}

  async create(createActivityDto: CreateActivityDto): Promise<Activity> {
    const activity = this.activityRepository.create(createActivityDto);
    return this.activityRepository.save(activity);
  }

  async getActivities(
    options: {
      limit?: number;
      offset?: number;
      types?: ActivityType[];
      userId?: string;
      datasetId?: string;
      startDate?: Date;
      endDate?: Date;
    } = {},
  ) {
    const { limit = 20, offset = 0, types, userId, datasetId, startDate, endDate } = options;

    const where: FindOptionsWhere<Activity> = {};

    if (types && types.length > 0) {
      where.type = types as any;
    }

    if (userId) {
      where.userId = userId;
    }

    if (datasetId) {
      where.datasetId = datasetId;
    }

    if (startDate && endDate) {
      where.createdAt = Between(startDate, endDate);
    } else if (startDate) {
      where.createdAt = Between(startDate, new Date());
    }

    const [data, total] = await this.activityRepository.findAndCount({
      where,
      relations: ['dataset', 'user'],
      order: { createdAt: 'DESC' },
      take: limit,
      skip: offset,
    });

    return { data, total };
  }

  async getRecentActivities(limit: number = 20): Promise<Activity[]> {
    const { data } = await this.getActivities({ limit });
    return data;
  }

  async getUserActivities(userId: string, limit: number = 20): Promise<Activity[]> {
    const { data } = await this.getActivities({ userId, limit });
    return data;
  }

  async getDatasetActivities(datasetId: string, limit: number = 20): Promise<Activity[]> {
    const { data } = await this.getActivities({ datasetId, limit });
    return data;
  }

  async logSecurityActivity(message: string, options?: { datasetId?: string; user?: User }) {
    return this.create({
      type: ActivityType.SECURITY,
      title: [{ text: message }],
      datasetId: options?.datasetId,
      userId: options?.user?.id,
    });
  }

  async logPipelineSync(datasetId: string, success: boolean, user?: User) {
    const title: ActivityTextPart[] = [
      { text: `Pipeline sync ${success ? 'completed' : 'failed'} for ` },
      { text: datasetId, code: true },
    ];
    if (!success) {
      title.push({ text: ', retry scheduled' });
    }

    return this.create({
      type: ActivityType.PIPELINE_SYNC,
      title,
      datasetId,
      userId: user?.id,
      metadata: { success },
    });
  }

  async logVersionBump(datasetId: string, version: string, user?: User) {
    return this.create({
      type: ActivityType.VERSION_BUMP,
      title: [{ text: `Published new version ` }, { text: version, code: true }],
      datasetId,
      userId: user?.id,
      metadata: { version },
    });
  }

  async logValidationPassed(datasetId: string, user?: User) {
    return this.create({
      type: ActivityType.VALIDATION_PASSED,
      title: [{ text: 'Schema validation passed for ' }, { text: datasetId, code: true }],
      datasetId,
      userId: user?.id,
    });
  }

  async logTagUpdate(datasetId: string, tags: string[], user?: User) {
    const tagParts: ActivityTextPart[] = [];
    tags.forEach((tag, index) => {
      if (index > 0) tagParts.push({ text: ', ' });
      tagParts.push({ text: `+${tag}`, code: true });
    });

    return this.create({
      type: ActivityType.TAG_UPDATE,
      title: [
        { text: 'Applied tags ' },
        ...tagParts,
        { text: ' to ' },
        { text: datasetId, code: true },
      ],
      datasetId,
      userId: user?.id,
      metadata: { tags },
    });
  }

  async logMilestoneReached(title: string, metadata?: any) {
    return this.create({
      type: ActivityType.MILESTONE_REACHED,
      title: [{ text: title }],
      metadata,
    });
  }

  async logWarning(datasetId: string, message: string, user?: User) {
    return this.create({
      type: ActivityType.WARNING,
      title: [{ text: `Warning on ` }, { text: datasetId, code: true }, { text: `: ${message}` }],
      datasetId,
      userId: user?.id,
    });
  }

  async logExportCompleted(datasetId: string, format: string, user?: User) {
    return this.create({
      type: ActivityType.EXPORT_COMPLETED,
      title: [
        { text: 'Export completed for ' },
        { text: datasetId, code: true },
        { text: ` as ${format}` },
      ],
      datasetId,
      userId: user?.id,
      metadata: { format },
    });
  }

  async logReviewRequest(datasetId: string, user?: User) {
    return this.create({
      type: ActivityType.REVIEW_REQUEST,
      title: [{ text: 'Review requested for ' }, { text: datasetId, code: true }],
      datasetId,
      userId: user?.id,
    });
  }

  async logContributionApproved(datasetId: string, contributionId: string, user?: User) {
    return this.create({
      type: ActivityType.CONTRIBUTION_APPROVED,
      title: [
        { text: 'Contribution ' },
        { text: contributionId, code: true },
        { text: ' approved' },
      ],
      datasetId,
      userId: user?.id,
      metadata: { contributionId },
    });
  }

  async logContributionRejected(
    datasetId: string,
    contributionId: string,
    reason: string | undefined,
    user?: User,
  ) {
    const title: ActivityTextPart[] = [
      { text: 'Contribution ' },
      { text: contributionId, code: true },
      { text: ' rejected' },
    ];
    if (reason) {
      title.push({ text: `: ${reason}` });
    }

    return this.create({
      type: ActivityType.CONTRIBUTION_REJECTED,
      title,
      datasetId,
      userId: user?.id,
      metadata: { contributionId, reason },
    });
  }

  async logDataIngested(datasetId: string, recordCount: number, source?: string, user?: User) {
    const title: ActivityTextPart[] = [
      { text: `${recordCount} record${recordCount === 1 ? '' : 's'} submitted to ` },
      { text: datasetId, code: true },
    ];
    if (source) {
      title.push({ text: ` via ${source}` });
    }

    return this.create({
      type: ActivityType.DATA_INGESTED,
      title,
      datasetId,
      userId: user?.id,
      metadata: { recordCount, source },
    });
  }

  async logUserJoin(user: User, workspace?: string) {
    const title: ActivityTextPart[] = [{ text: 'User ' }, { text: user.email, code: true }];
    if (workspace) {
      title.push({ text: ' joined workspace ' });
      title.push({ text: workspace, code: true });
    } else {
      title.push({ text: ' joined the platform' });
    }

    return this.create({
      type: ActivityType.USER_JOIN,
      title,
      userId: user.id,
      metadata: { workspace },
    });
  }
}
