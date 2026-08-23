/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { createHash } from 'crypto';
import { CreateFormDto } from './dto/createForm.dto';
import { UpdateFormDto } from './dto/updateForm.dto';
import { SubmitFormDto } from './dto/submitForm.dto';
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
import { ContributionStatus, InputType } from 'src/shared/enums/contribution/contribution.enum';
import { DataType } from 'src/shared/enums/datasets/datasets.enum';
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
  private assertDatasetEditAccess(dataset: Dataset, currentUser: CurrentUserType) {
    const isAdmin = currentUser.role === 'admin';
    const isOwner = dataset.creatorId === currentUser.userId;
    if (!isAdmin && !isOwner) {
      throw new ForbiddenException('You do not have permission to manage forms for this dataset');
    }
  }

  /**
   * Builds (unsaved) Field entities from DTOs, validating each field's input type against its
   * column's data type and that select/multiselect fields carry options. Any dataset column that
   * is non-nullable MUST be covered by a field so contributors are always asked for required data
   * — the field is forced to required (nullable: false) in that case regardless of what was passed.
   */
  private async buildFieldsForDataset(
    dataset: Dataset,
    fieldDtos: CreateFieldDto[] | undefined,
  ): Promise<Field[]> {
    const dtos = fieldDtos ?? [];

    const fields = await Promise.all(
      dtos.map(async (fieldDto) => {
        const column = await this.columnRepository.findOne({ where: { id: fieldDto.columnId } });
        if (!column) {
          throw new NotFoundException(`Column with ID ${fieldDto.columnId} not found`);
        }
        if (column.datasetId !== dataset.id) {
          throw new BadRequestException(`Column "${column.name}" does not belong to this dataset`);
        }

        const inputType = fieldDto.input_type ?? InputType.TEXT;
        const allowedInputTypes = getAllowedInputType(column.data_type);
        if (!allowedInputTypes.includes(inputType)) {
          throw new BadRequestException(
            `Input type "${inputType}" is not allowed for data type "${column.data_type}". ` +
              `Allowed types: ${allowedInputTypes.join(', ')}`,
          );
        }

        const needsOptions = inputType === InputType.SELECT || inputType === InputType.MULTISELECT;
        if (needsOptions && (!fieldDto.options || fieldDto.options.length < 2)) {
          throw new BadRequestException(
            `Field "${fieldDto.title}" uses "${inputType}" and needs at least 2 options`,
          );
        }

        const field = this.fieldRepository.create({
          title: fieldDto.title,
          input_type: inputType,
          helpText: fieldDto.helpText,
          options: needsOptions ? fieldDto.options : undefined,
          // A field covering a required (non-nullable) column is always required itself.
          nullable: column.nullable ? (fieldDto.nullable ?? true) : false,
        });
        field.column = column;
        return field;
      }),
    );

    const coveredColumnIds = new Set(fields.map((f) => f.column.id));
    const missingRequiredColumns = (dataset.columns ?? []).filter(
      (c) => !c.nullable && !coveredColumnIds.has(c.id),
    );

    if (missingRequiredColumns.length > 0) {
      throw new BadRequestException(
        `This form is missing required columns: ${missingRequiredColumns.map((c) => c.name).join(', ')}`,
      );
    }

    return fields;
  }

  async createForm(createFormDto: CreateFormDto, currentUser: CurrentUserType) {
    const { datasetId, fields: fieldDtos, ...formData } = createFormDto;

    const user = await this.userRepository.findOne({ where: { id: currentUser.userId } });
    if (!user) {
      throw new ConflictException(`User with ID ${currentUser.userId} not found`);
    }

    const dataset = await this.datasetRepository.findOne({
      where: { id: datasetId },
      relations: ['columns'],
    });

    if (!dataset) {
      throw new NotFoundException(`Dataset with ID ${datasetId} not found`);
    }

    this.assertDatasetEditAccess(dataset, currentUser);

    const fields = await this.buildFieldsForDataset(dataset, fieldDtos);

    const form = this.formRepository.create({
      ...formData,
      owner: user,
      dataset,
      fields,
    });

    return this.formRepository.save(form);
  }

  async updateForm(id: string, dto: UpdateFormDto, currentUser: CurrentUserType): Promise<Form> {
    const form = await this.formRepository.findOne({
      where: { id },
      relations: ['dataset', 'dataset.columns', 'fields'],
    });
    if (!form) {
      throw new NotFoundException(`Form with ID ${id} not found`);
    }
    this.assertDatasetEditAccess(form.dataset, currentUser);

    if (dto.name !== undefined) form.name = dto.name;
    if (dto.description !== undefined) form.description = dto.description;
    if (dto.isPublic !== undefined) form.isPublic = dto.isPublic;

    if (dto.fields !== undefined) {
      const newFields = await this.buildFieldsForDataset(form.dataset, dto.fields);
      await this.fieldRepository.remove(form.fields);
      form.fields = newFields;
    }

    return this.formRepository.save(form);
  }

  async createFields(createFieldDtos: CreateFieldDto[]): Promise<Field[]> {
    const fields = this.fieldRepository.create(createFieldDtos);
    return this.fieldRepository.save(fields);
  }

  async findAll(): Promise<Form[]> {
    return this.formRepository.find({
      relations: ['fields', 'fields.column', 'owner', 'dataset'],
      order: { createdAt: 'DESC' },
    });
  }

  async findFormsByUserId(userId: string): Promise<Form[]> {
    return this.formRepository.find({
      where: { owner: { id: userId } },
      relations: ['fields', 'fields.column', 'dataset'],
      order: { createdAt: 'DESC' },
    });
  }

  async findFormsByDatasetId(datasetId: string, currentUser: CurrentUserType): Promise<Form[]> {
    const dataset = await this.datasetRepository.findOne({ where: { id: datasetId } });
    if (!dataset) {
      throw new NotFoundException(`Dataset with ID ${datasetId} not found`);
    }
    this.assertDatasetEditAccess(dataset, currentUser);

    return this.formRepository.find({
      where: { dataset: { id: datasetId } },
      relations: ['fields', 'fields.column'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string, currentUser: CurrentUserType): Promise<Form> {
    const form = await this.formRepository.findOne({
      where: { id },
      relations: ['fields', 'fields.column', 'dataset', 'owner'],
    });

    if (!form) {
      throw new NotFoundException(`Form with ID ${id} not found`);
    }
    this.assertDatasetEditAccess(form.dataset, currentUser);

    return form;
  }

  /** Public, unauthenticated read — only ever exposes a form that its owner explicitly published. */
  async findPublicForm(id: string) {
    const form = await this.formRepository.findOne({
      where: { id, isPublic: true },
      relations: ['fields', 'fields.column', 'dataset'],
    });

    if (!form) {
      throw new NotFoundException('This form is not available');
    }

    return {
      id: form.id,
      name: form.name,
      description: form.description,
      dataset: { id: form.dataset.id, title: form.dataset.title },
      fields: form.fields.map((f) => ({
        id: f.id,
        title: f.title,
        input_type: f.input_type,
        nullable: f.nullable,
        options: f.options ?? null,
        helpText: f.helpText ?? null,
        dataType: f.column.data_type,
      })),
    };
  }

  async remove(id: string, currentUser: CurrentUserType): Promise<void> {
    const form = await this.formRepository.findOne({ where: { id }, relations: ['dataset'] });
    if (!form) {
      throw new NotFoundException(`Form with ID ${id} not found`);
    }
    this.assertDatasetEditAccess(form.dataset, currentUser);
    await this.formRepository.remove(form);
  }

  // ============ Review moderation ============

  private assertContributionAccess(contribution: ContributionEntity, currentUser: CurrentUserType) {
    const isAdmin = currentUser.role === 'admin';
    const isOwner = contribution.dataset.creatorId === currentUser.userId;
    if (!isAdmin && !isOwner) {
      throw new ForbiddenException('You do not have permission to access this contribution');
    }
  }

  private async getLatestReviewsMap(contributionIds: string[]): Promise<Map<string, ReviewEntity>> {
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
    const reviewsByContribution = await this.getLatestReviewsMap(contributions.map((c) => c.id));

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

  private validateAndNormalizeFieldValue(field: Field, rawValue: unknown): unknown {
    const isEmpty =
      rawValue === undefined ||
      rawValue === null ||
      rawValue === '' ||
      (Array.isArray(rawValue) && rawValue.length === 0);

    if (isEmpty) {
      if (!field.nullable) {
        throw new BadRequestException(`"${field.title}" is required`);
      }
      return undefined;
    }

    switch (field.input_type) {
      case InputType.SELECT: {
        if (typeof rawValue !== 'string' || !field.options?.includes(rawValue)) {
          throw new BadRequestException(`"${field.title}" must be one of the provided options`);
        }
        return rawValue;
      }
      case InputType.MULTISELECT: {
        if (
          !Array.isArray(rawValue) ||
          !rawValue.every((v): v is string => typeof v === 'string' && !!field.options?.includes(v))
        ) {
          throw new BadRequestException(`"${field.title}" must only contain the provided options`);
        }
        return rawValue;
      }
      case InputType.SWITCH: {
        if (typeof rawValue !== 'boolean') {
          throw new BadRequestException(`"${field.title}" must be true or false`);
        }
        return rawValue;
      }
      case InputType.VOLUME: {
        const num = Number(rawValue);
        if (Number.isNaN(num)) {
          throw new BadRequestException(`"${field.title}" must be a number`);
        }
        return num;
      }
      case InputType.TEXT:
      case InputType.TEXT_AREA:
      case InputType.IMAGE:
      default: {
        if (typeof rawValue !== 'string') {
          throw new BadRequestException(`"${field.title}" must be text`);
        }
        if (field.column.data_type === DataType.INT || field.column.data_type === DataType.FLOAT) {
          const num = Number(rawValue);
          if (Number.isNaN(num)) {
            throw new BadRequestException(`"${field.title}" must be a number`);
          }
          return num;
        }
        return rawValue;
      }
    }
  }

  async submitPublicForm(formId: string, dto: SubmitFormDto, currentUser: CurrentUserType) {
    const form = await this.formRepository.findOne({
      where: { id: formId, isPublic: true },
      relations: ['fields', 'fields.column', 'dataset'],
    });
    if (!form) {
      throw new NotFoundException('This form is not available');
    }

    const recordData: Record<string, unknown> = {};
    for (const field of form.fields) {
      const value = this.validateAndNormalizeFieldValue(field, dto.values[field.id]);
      if (value !== undefined) {
        recordData[field.column.name] = value;
      }
    }

    const recordHash = createHash('sha256')
      .update(JSON.stringify(recordData, Object.keys(recordData).sort()))
      .digest('hex');

    let contribution = await this.contributionRepository.findOne({
      where: {
        formId: form.id,
        contributorId: currentUser.userId,
        status: ContributionStatus.PENDING,
      },
    });

    if (!contribution) {
      contribution = this.contributionRepository.create({
        datasetId: form.dataset.id,
        contributorId: currentUser.userId,
        formId: form.id,
        sourceChannel: dto.channel,
        submittedVia: 'form',
        status: ContributionStatus.PENDING,
        totalRecords: 0,
      });
      contribution = await this.contributionRepository.save(contribution);
    }

    const record = this.contributionRecordRepository.create({
      contributionId: contribution.id,
      recordData,
      recordHash,
      status: 'pending',
    });
    await this.contributionRecordRepository.save(record);

    contribution.totalRecords += 1;
    await this.contributionRepository.save(contribution);

    await this.formRepository.increment({ id: form.id }, 'submissionCount', 1);

    await this.activityService.logDataIngested(form.dataset.id, 1, form.name, {
      id: currentUser.userId,
    } as User);

    return { contributionId: contribution.id, recordId: record.id };
  }

  /** Aggregate incoming form-submitted data across every dataset the current user owns (or, for admins, all datasets) — powers the Data Gateway dashboard. */
  async getIncomingDataOverview(currentUser: CurrentUserType) {
    const qb = this.contributionRepository
      .createQueryBuilder('contribution')
      .leftJoinAndSelect('contribution.dataset', 'dataset')
      .leftJoinAndSelect('contribution.contributor', 'contributor')
      .leftJoinAndSelect('contribution.form', 'form')
      .where('contribution.formId IS NOT NULL');

    if (currentUser.role !== 'admin') {
      qb.andWhere('dataset.creatorId = :userId', { userId: currentUser.userId });
    }

    const contributions = await qb.orderBy('contribution.submittedAt', 'DESC').getMany();

    const byChannel = new Map<string, number>();
    const byStatus = new Map<string, number>();
    let totalRecords = 0;

    for (const c of contributions) {
      const channel = c.sourceChannel || 'direct';
      byChannel.set(channel, (byChannel.get(channel) ?? 0) + c.totalRecords);
      byStatus.set(c.status, (byStatus.get(c.status) ?? 0) + 1);
      totalRecords += c.totalRecords;
    }

    return {
      totalSubmissions: contributions.length,
      totalRecords,
      byChannel: Array.from(byChannel.entries()).map(([channel, count]) => ({ channel, count })),
      byStatus: Array.from(byStatus.entries()).map(([status, count]) => ({ status, count })),
      recent: contributions.slice(0, 25).map((c) => ({
        id: c.id,
        dataset: { id: c.dataset.id, title: c.dataset.title },
        contributor: { id: c.contributor.id, username: c.contributor.username },
        form: c.form ? { id: c.form.id, name: c.form.name } : null,
        channel: c.sourceChannel,
        status: c.status,
        totalRecords: c.totalRecords,
        submittedAt: c.submittedAt,
      })),
    };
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
