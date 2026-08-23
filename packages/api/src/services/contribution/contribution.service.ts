/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateFormDto } from './dto/createForm.dto';
import { CreateFieldDto } from './dto/createField.dto';
import { Field } from './entities/field.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, In, Repository } from 'typeorm';
import { Form } from './entities/form.entity';
import { User } from '../users/entities/user.entity';
import { ColumnEntity } from '../datasets/entities/column.entity';
import { getAllowedInputType } from 'src/shared/helpers/allowedInputTypes';
import { Dataset } from '../datasets/entities/dataset.entity';
import { ContributionEntity } from './entities/contribution.entity';
import { ContributionRecord } from './entities/contribution-record.entity';
import { ContributionStatus } from 'src/shared/enums/contribution/contribution.enum';
import { ReviewDecision, ReviewSeverity } from 'src/shared/enums/contribution/review.enum';
import { ReviewEntity } from './entities/review.entity';
import { CreateReviewDto } from './dto/create-review.dto';
import { ActivityService } from '../activities/activity.service';
import type { CurrentUserType } from 'src/shared/decorators/current-user.decorator';

type RecordStatus = 'pending' | 'approved' | 'rejected';

@Injectable()
export class ContributionService {
  constructor(
    @InjectRepository(Form)
    private formRepository: Repository<Form>,
    @InjectRepository(Field)
    private fieldRepository: Repository<Field>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(ColumnEntity)
    private columnRepository: Repository<ColumnEntity>,
    @InjectRepository(Dataset)
    private datasetRepository: Repository<Dataset>,
    @InjectRepository(ContributionEntity)
    private contributionRepository: Repository<ContributionEntity>,
    @InjectRepository(ContributionRecord)
    private contributionRecordRepository: Repository<ContributionRecord>,
    @InjectRepository(ReviewEntity)
    private reviewRepository: Repository<ReviewEntity>,
    private activityService: ActivityService,
  ) {}

  async getPendingReviewsByReviewerId(userId: string) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new ConflictException(`User with ID ${userId} not found`);
    }

    const userDatasets = await this.datasetRepository.find({
      where: { creatorId: userId },
      select: ['id'],
    });

    const datasetIds = userDatasets.map((ds) => ds.id);

    if (datasetIds.length === 0) {
      return { data: [], count: 0 };
    }


    const [data, count] = await this.contributionRepository
      .createQueryBuilder('contribution')
      .leftJoinAndSelect('contribution.dataset', 'dataset')
      .leftJoinAndSelect('contribution.contributor', 'contributor')
      .where('contribution.status = :status', { status: ContributionStatus.PENDING })
      .andWhere('dataset.id IN (:...datasetIds)', { datasetIds })
      .orderBy('contribution.createdAt', 'ASC')
      .getManyAndCount();

    return { data, count };
  }
  async getUserReviews(userId: string, filters?: { decision?: ReviewDecision }) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new ConflictException(`User with ID ${userId} not found`);
    }

    const [data, count] = await this.reviewRepository.findAndCount({
      where: { reviewerId: userId, decision: filters?.decision },
      relations: [],
      order: { createdAt: 'ASC' },
    });

    return { data, count };
  }

  async getUserContributions(
    userId: string,
    filters?: { status?: ContributionStatus; startDate?: Date; endDate?: Date },
  ) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new ConflictException(`User with ID ${userId} not found`);
    }

    const where: any = { contributorId: userId };

    if (filters?.status) {
      where.status = filters?.status;
    }

    if (filters?.startDate && filters?.endDate) {
      where.createdAt = Between(filters?.startDate, filters?.endDate);
    } else if (filters?.startDate) {
      where.createdAt = Between(filters?.startDate, new Date());
    } else if (filters?.endDate) {
      where.createdAt = Between(new Date(0), filters?.endDate);
    }

    const [data, count] = await this.contributionRepository.findAndCount({
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      where,
      relations: ['dataset', 'reviewer'],
      order: { createdAt: 'DESC' },
    });

    return { data, count };
  }
  async createForm(createFormDto: CreateFormDto, userId: string) {
    const { datasetId, fields: fieldDtos, ...formData } = createFormDto;

    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new ConflictException(`User with ID ${userId} not found`);
    }

    const dataset = await this.datasetRepository.findOne({
      where: { id: datasetId },
      relations: ['columns'],
    });

    if (!dataset) {
      throw new NotFoundException(`Dataset with ID ${datasetId} not found`);
    }

    if (dataset.creatorId !== userId) {
      throw new BadRequestException('You can only create forms for your own datasets');
    }

    const form = this.formRepository.create({
      ...formData,
      owner: user,
    });

    if (fieldDtos && fieldDtos.length > 0) {
      const fields = await Promise.all(
        fieldDtos.map(async (fieldDto) => {
          const column = await this.columnRepository.findOne({
            where: { id: fieldDto.columnId },
          });

          if (!column) {
            throw new ConflictException(`Column with ID ${fieldDto.columnId} not found`);
          }
          if (fieldDto.input_type) {
            const allowedInputTypes = getAllowedInputType(column.data_type);

            const isValidInputType = allowedInputTypes.includes(fieldDto.input_type);

            if (!isValidInputType) {
              throw new BadRequestException(
                `Input type "${fieldDto.input_type}" is not allowed for data type "${column.data_type}". ` +
                  `Allowed types: ${allowedInputTypes.join(', ')}`,
              );
            }
          }
          const field = this.fieldRepository.create(fieldDto);
          field.column = column;
          return field;
        }),
      );

      const createdFields = await this.fieldRepository.save(fields);
      form.fields = createdFields;
    } else {
      form.fields = [];
    }

    return this.formRepository.save(form);
  }

  async createFields(createFieldDtos: CreateFieldDto[]): Promise<Field[]> {
    const fields = this.fieldRepository.create(createFieldDtos);
    return this.fieldRepository.save(fields);
  }

  async findAll(): Promise<Form[]> {
    return this.formRepository.find({
      relations: ['fields', 'owner'],
    });
  }

  async findFormsByUserId(userId: string): Promise<Form[]> {
    return this.formRepository.find({ where: { owner: { id: userId } } });
  }

  async findOne(id: string): Promise<Form> {
    const form = await this.formRepository.findOne({
      where: { id },
      relations: ['fields'],
    });

    if (!form) {
      throw new ConflictException(`Form with ID ${id} not found`);
    }

    return form;
  }

  async remove(id: string): Promise<void> {
    const result = await this.formRepository.delete(id);
    if (result.affected === 0) {
      throw new ConflictException(`Form with ID ${id} not found`);
    }
  }

  // ============ Review moderation ============

  private assertContributionAccess(
    contribution: ContributionEntity,
    currentUser: CurrentUserType,
  ) {
    const isAdmin = currentUser.role === 'admin';
    const isOwner = contribution.dataset.creatorId === currentUser.userId;
    if (!isAdmin && !isOwner) {
      throw new ForbiddenException('You do not have permission to access this contribution');
    }
  }

  private async getLatestReviewsMap(
    contributionIds: string[],
  ): Promise<Map<string, ReviewEntity>> {
    if (contributionIds.length === 0) return new Map();

    const reviews = await this.reviewRepository.find({
      where: { contributionId: In(contributionIds) },
      order: { updatedAt: 'DESC' },
    });

    const map = new Map<string, ReviewEntity>();
    for (const review of reviews) {
      if (!map.has(review.contributionId)) {
        map.set(review.contributionId, review);
      }
    }
    return map;
  }

  private serializeContribution(contribution: ContributionEntity, latestReview?: ReviewEntity) {
    return {
      id: contribution.id,
      dataset: { id: contribution.dataset.id, title: contribution.dataset.title },
      contributor: {
        id: contribution.contributor.id,
        username: contribution.contributor.username,
      },
      reviewer: contribution.reviewer
        ? { id: contribution.reviewer.id, username: contribution.reviewer.username }
        : null,
      totalRecords: contribution.totalRecords,
      status: contribution.status,
      reviewComment: contribution.reviewComment,
      qualityScore: latestReview?.qualityScore ?? 0,
      severity: latestReview?.severity ?? ReviewSeverity.LOW,
      submittedVia: contribution.submittedVia,
      submittedAt: contribution.submittedAt,
      reviewedAt: contribution.reviewedAt ?? null,
      records: (contribution.records ?? []).map((record) => ({
        id: record.id,
        recordData: record.recordData,
        recordHash: record.recordHash,
        status: record.status,
        validationErrors: record.validationErrors,
        reviewedAt: record.reviewedAt ?? null,
      })),
    };
  }

  private decisionToStatus(decision: ReviewDecision): ContributionStatus {
    if (decision === ReviewDecision.APPROVED) return ContributionStatus.APPROVED;
    if (decision === ReviewDecision.REJECTED) return ContributionStatus.REJECTED;
    return ContributionStatus.PENDING;
  }

  async findContributions(
    currentUser: CurrentUserType,
    filters: {
      status?: ContributionStatus;
      severity?: ReviewSeverity;
      datasetId?: string;
      search?: string;
      sortBy?: 'newest' | 'oldest' | 'mostRecords' | 'lowestQuality';
    } = {},
  ) {
    const qb = this.contributionRepository
      .createQueryBuilder('contribution')
      .leftJoinAndSelect('contribution.dataset', 'dataset')
      .leftJoinAndSelect('contribution.contributor', 'contributor')
      .leftJoinAndSelect('contribution.reviewer', 'reviewer')
      .leftJoinAndSelect('contribution.records', 'records');

    if (currentUser.role !== 'admin') {
      qb.andWhere('dataset.creatorId = :userId', { userId: currentUser.userId });
    }

    if (filters.status) {
      qb.andWhere('contribution.status = :status', { status: filters.status });
    }

    if (filters.datasetId) {
      qb.andWhere('dataset.id = :datasetId', { datasetId: filters.datasetId });
    }

    if (filters.search) {
      qb.andWhere(
        '(dataset.title ILIKE :search OR contributor.username ILIKE :search OR CAST(contribution.id AS TEXT) ILIKE :search)',
        { search: `%${filters.search}%` },
      );
    }

    const contributions = await qb.getMany();
    const reviewsByContribution = await this.getLatestReviewsMap(
      contributions.map((c) => c.id),
    );

    let result = contributions.map((contribution) =>
      this.serializeContribution(contribution, reviewsByContribution.get(contribution.id)),
    );

    if (filters.severity) {
      result = result.filter((c) => c.severity === filters.severity);
    }

    switch (filters.sortBy) {
      case 'oldest':
        result.sort((a, b) => (a.submittedAt < b.submittedAt ? -1 : 1));
        break;
      case 'mostRecords':
        result.sort((a, b) => b.totalRecords - a.totalRecords);
        break;
      case 'lowestQuality':
        result.sort((a, b) => a.qualityScore - b.qualityScore);
        break;
      default:
        result.sort((a, b) => (a.submittedAt < b.submittedAt ? 1 : -1));
    }

    return result;
  }

  async findContributionById(id: string, currentUser: CurrentUserType) {
    const contribution = await this.contributionRepository.findOne({
      where: { id },
      relations: ['dataset', 'contributor', 'reviewer', 'records'],
    });
    if (!contribution) {
      throw new NotFoundException(`Contribution with ID ${id} not found`);
    }
    this.assertContributionAccess(contribution, currentUser);

    const latestReview = await this.reviewRepository.findOne({
      where: { contributionId: id },
      order: { updatedAt: 'DESC' },
    });

    return this.serializeContribution(contribution, latestReview ?? undefined);
  }

  async decideContribution(id: string, dto: CreateReviewDto, currentUser: CurrentUserType) {
    const contribution = await this.contributionRepository.findOne({
      where: { id },
      relations: ['dataset', 'contributor', 'reviewer', 'records'],
    });
    if (!contribution) {
      throw new NotFoundException(`Contribution with ID ${id} not found`);
    }
    this.assertContributionAccess(contribution, currentUser);

    let review = await this.reviewRepository.findOne({
      where: { contributionId: id, reviewerId: currentUser.userId },
    });

    if (!review) {
      review = this.reviewRepository.create({
        contributionId: id,
        reviewerId: currentUser.userId,
      });
    }

    review.decision = dto.decision;
    if (dto.comment !== undefined) review.comment = dto.comment;
    if (dto.qualityScore !== undefined) review.qualityScore = dto.qualityScore;
    if (dto.severity !== undefined) review.severity = dto.severity;
    if (dto.feedback !== undefined) review.feedback = dto.feedback;
    if (dto.metrics !== undefined) review.metrics = dto.metrics;
    if (dto.isFinal !== undefined) review.isFinal = dto.isFinal;
    if (dto.requiresAttention !== undefined) review.requiresAttention = dto.requiresAttention;
    await this.reviewRepository.save(review);

    contribution.status = this.decisionToStatus(dto.decision);
    contribution.reviewComment = dto.comment ?? contribution.reviewComment;
    contribution.reviewedAt = new Date();
    contribution.reviewerId = currentUser.userId;
    await this.contributionRepository.save(contribution);

    if (dto.decision !== ReviewDecision.CHANGES_REQUESTED) {
      const recordStatus: RecordStatus =
        dto.decision === ReviewDecision.APPROVED ? 'approved' : 'rejected';
      await this.contributionRecordRepository
        .createQueryBuilder()
        .update(ContributionRecord)
        .set({ status: recordStatus, reviewedAt: new Date() })
        .where('contributionId = :id AND status = :pending', { id, pending: 'pending' })
        .execute();
    }

    const reviewer = { id: currentUser.userId } as User;
    if (dto.decision === ReviewDecision.APPROVED) {
      await this.activityService.logContributionApproved(contribution.dataset.id, id, reviewer);
    } else if (dto.decision === ReviewDecision.REJECTED) {
      await this.activityService.logContributionRejected(
        contribution.dataset.id,
        id,
        dto.comment,
        reviewer,
      );
    }

    return this.findContributionById(id, currentUser);
  }

  async decideRecordStatus(
    contributionId: string,
    recordId: string,
    status: RecordStatus,
    currentUser: CurrentUserType,
  ) {
    const contribution = await this.contributionRepository.findOne({
      where: { id: contributionId },
      relations: ['dataset'],
    });
    if (!contribution) {
      throw new NotFoundException(`Contribution with ID ${contributionId} not found`);
    }
    this.assertContributionAccess(contribution, currentUser);

    const record = await this.contributionRecordRepository.findOne({
      where: { id: recordId, contributionId },
    });
    if (!record) {
      throw new NotFoundException(`Record with ID ${recordId} not found`);
    }

    record.status = status;
    record.reviewedAt = new Date();
    record.reviewerId = currentUser.userId;
    await this.contributionRecordRepository.save(record);

    return this.findContributionById(contributionId, currentUser);
  }

  async getContributionStatusCounts() {
    const result = await this.contributionRepository
      .createQueryBuilder('contribution')
      .select('contribution.status', 'status')
      .addSelect('COUNT(contribution.id)', 'count')
      .groupBy('contribution.status')
      .getRawMany<{ status: string; count: string }>();

    const total = result.reduce((acc, curr) => acc + Number(curr.count), 0);

    return {
      details: result.map((stat) => ({ ...stat, count: Number(stat.count) })),
      total,
    };
  }
}
