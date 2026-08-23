import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateDatasetDto } from './dto/create-dataset.dto';
import { UpdateDatasetDto } from './dto/update-dataset.dto';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Dataset, DatasetStatus, Visibility } from './entities/dataset.entity';
import { In, IsNull, Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';
import { Category } from './entities/category.entity';
import { ColumnEntity } from './entities/column.entity';
import { Version } from './entities/version.entity';
import { DataType } from 'src/shared/enums/datasets/datasets.enum';
import { DatasetLicense, LicenseMetadata } from 'src/shared/enums/datasets/licenses/licences.enum';
import { SortBy } from 'src/shared/enums/filters/sorting.enum';
import { ParquetService } from './parquet.service';
import { StorageService } from '../storage/storage.service';
import { ActivityService } from '../activities/activity.service';
import type { CurrentUserType } from 'src/shared/decorators/current-user.decorator';

@Injectable()
export class DatasetsService {
  constructor(
    @InjectRepository(Dataset)
    private datasetRepository: Repository<Dataset>,
    @InjectRepository(ColumnEntity)
    private columnRepository: Repository<ColumnEntity>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
    @InjectRepository(Version)
    private versionRepository: Repository<Version>,
    private parquetService: ParquetService,
    private storageService: StorageService,
    private activityService: ActivityService,
  ) {}
  async create(createDatasetDto: CreateDatasetDto, userId: string): Promise<Dataset> {
    const {
      columns: columnDtos,
      categoryId,
      accessibleUserIds,
      tags,
      ...datasetData
    } = createDatasetDto;

    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    const existingDataset = await this.datasetRepository.findOne({
      where: {
        title: datasetData.title,
        creatorId: userId,
      },
    });

    if (existingDataset) {
      throw new ConflictException(`You already have a dataset named "${datasetData.title}"`);
    }

    let category: Category | null = null;
    if (categoryId) {
      category = await this.categoryRepository.findOne({ where: { id: categoryId } });
      if (!category) {
        throw new NotFoundException(`Category with ID ${categoryId} not found`);
      }
    }

    const dataset = this.datasetRepository.create({
      title: datasetData.title,
      description: datasetData.description,
      license: datasetData.license,
      status: datasetData.status || DatasetStatus.DRAFT,
      visibility: datasetData.visibility || Visibility.PUBLIC,
      averageRating: datasetData.averageRating || 0,
      creatorId: userId,
      accessibleUserIds: accessibleUserIds || [],
      tags: tags || [],
      category: category || undefined,
    });

    const savedDataset = await this.datasetRepository.save(dataset);

    if (accessibleUserIds && accessibleUserIds.length > 0) {
      const accessibleUsers = await this.userRepository.findBy({
        id: In(accessibleUserIds),
      });
      savedDataset.accessibleUsers = accessibleUsers;
      await this.datasetRepository.save(savedDataset);
    }

    if (columnDtos && columnDtos.length > 0) {
      if (columnDtos.length > 50) {
        throw new BadRequestException('Dataset cannot have more than 50 columns');
      }

      const columns = columnDtos.map((columnDto) => {
        if (!columnDto.name || columnDto.name.trim().length === 0) {
          throw new BadRequestException('Column name is required');
        }

        if (columnDto.name.length > 100) {
          throw new BadRequestException('Column name cannot exceed 100 characters');
        }

        return this.columnRepository.create({
          name: columnDto.name,
          data_type: columnDto.data_type || DataType.STRING,
          nullable: columnDto.nullable ?? true,
          dataset: savedDataset,
        });
      });

      const columnNames = columns.map((c) => c.name);
      const duplicates = columnNames.filter((name, index) => columnNames.indexOf(name) !== index);
      if (duplicates.length > 0) {
        throw new ConflictException(`Duplicate column names: ${duplicates.join(', ')}`);
      }

      const savedColumns = await this.columnRepository.save(columns);
      savedDataset.columns = savedColumns;
      await this.datasetRepository.save(savedDataset);
    }

    return this.findOne(savedDataset.id);
  }
  async findAll(filters?: {
    datasetLicense?: DatasetLicense;
    minAverageRating?: number;
    maxAverageRating?: number;
    minTotalRecords?: number;
    maxTotalRecords?: number;
    sortBy?: SortBy;
    searchValue?: string;
    size?: 'lg' | 'md' | 'sm';
    categoryId?: number;
  }): Promise<Dataset[]> {
    const qb = this.datasetRepository
      .createQueryBuilder('dataset')
      .leftJoinAndSelect('dataset.creator', 'creator')
      .leftJoinAndSelect('dataset.category', 'category')
      .leftJoinAndSelect('dataset.columns', 'columns')
      .leftJoinAndSelect('dataset.versions', 'versions');

    if (!filters) {
      return qb.getMany();
    }

    if (filters.datasetLicense) {
      qb.andWhere('dataset.license = :license', {
        license: filters.datasetLicense,
      });
    }

    if (filters.minAverageRating !== undefined) {
      qb.andWhere('dataset.averageRating >= :minRating', {
        minRating: filters.minAverageRating,
      });
    }

    if (filters.maxAverageRating !== undefined) {
      qb.andWhere('dataset.averageRating <= :maxRating', {
        maxRating: filters.maxAverageRating,
      });
    }

    if (filters.minTotalRecords !== undefined) {
      qb.andWhere('dataset.totalRecords >= :minRecords', {
        minRecords: filters.minTotalRecords,
      });
    }

    if (filters.maxTotalRecords !== undefined) {
      qb.andWhere('dataset.totalRecords <= :maxRecords', {
        maxRecords: filters.maxTotalRecords,
      });
    }

    if (filters.searchValue) {
      qb.andWhere(
        `(dataset.title ILIKE :search
      OR dataset.description ILIKE :search)`,
        {
          search: `%${filters.searchValue}%`,
        },
      );
    }

    if (filters.categoryId !== undefined) {
      qb.andWhere('category.id = :categoryId', {
        categoryId: filters.categoryId,
      });
    }

    if (filters.size) {
      switch (filters.size) {
        case 'sm':
          qb.andWhere('dataset.totalRecords < :sm', {
            sm: 10000,
          });
          break;

        case 'md':
          qb.andWhere('dataset.totalRecords >= :sm AND dataset.totalRecords < :lg', {
            sm: 10000,
            lg: 1000000,
          });
          break;

        case 'lg':
          qb.andWhere('dataset.totalRecords >= :lg', {
            lg: 1000000,
          });
          break;
      }
    }

    switch (filters?.sortBy) {
      case SortBy.MOST_RECENT:
        qb.orderBy('dataset.createdAt', 'DESC');
        break;

      case SortBy.OLDEST:
        qb.orderBy('dataset.createdAt', 'ASC');
        break;

      case SortBy.MOST_POPULAR:
        qb.orderBy('dataset.popularityScore', 'DESC');
        break;

      case SortBy.TOP_RATED:
        qb.orderBy('dataset.averageRating', 'DESC');
        break;

      case SortBy.MOST_VIEWED:
        qb.orderBy('dataset.viewCount', 'DESC');
        break;

      case SortBy.MOST_DOWNLOADED:
        qb.orderBy('dataset.downloadCount', 'DESC');
        break;

      case SortBy.MOST_CONTRIBUTORS:
        qb.orderBy('dataset.contributorCount', 'DESC');
        break;

      case SortBy.LARGEST:
        qb.orderBy('dataset.totalRecords', 'DESC');
        break;

      case SortBy.SMALLEST:
        qb.orderBy('dataset.totalRecords', 'ASC');
        break;

      case SortBy.NAME_ASC:
        qb.orderBy('dataset.title', 'ASC');
        break;

      case SortBy.NAME_DESC:
        qb.orderBy('dataset.title', 'DESC');
        break;

      case SortBy.RECENTLY_UPDATED:
        qb.orderBy('dataset.updatedAt', 'DESC');
        break;

      case SortBy.LEAST_RECENTLY_UPDATED:
        qb.orderBy('dataset.updatedAt', 'ASC');
        break;

      default:
        qb.orderBy('dataset.createdAt', 'DESC');
    }

    return qb.getMany();
  }

  async findUserDatasets(userId: string): Promise<{ data: Dataset[]; total: number }> {
    const [data, total] = await this.datasetRepository.findAndCount({
      where: { creatorId: userId },
      relations: ['columns', 'category', 'versions'],
      order: { createdAt: 'DESC' },
    });

    return { data, total };
  }

  async getDatasetStatusCounts(userId?: string) {
    const queryBuilder = this.datasetRepository
      .createQueryBuilder('dataset')
      .select('dataset.status', 'status')
      .addSelect('COUNT(dataset.id)', 'count');

    if (userId) {
      queryBuilder.where('dataset.creatorId = :userId', { userId });
    }

    queryBuilder.groupBy('dataset.status');

    const result = await queryBuilder.getRawMany<{ status: string; count: string }>();

    const total = result.reduce((acc, curr) => acc + Number(curr.count), 0);

    return {
      details: result.map((stat) => ({ ...stat, count: Number(stat.count) })),
      total,
    };
  }

  async findOne(id: string): Promise<Dataset> {
    const dataset = await this.datasetRepository.findOne({
      where: { id },
      relations: ['creator', 'category', 'columns', 'versions'],
    });

    if (!dataset) {
      throw new NotFoundException(`Dataset with ID ${id} not found`);
    }

    return dataset;
  }

  private assertOwnerOrAdmin(dataset: Dataset, currentUser: CurrentUserType) {
    const isOwner = dataset.creatorId === currentUser.userId;
    const isAdmin = currentUser.role === 'admin';
    if (!isOwner && !isAdmin) {
      throw new ForbiddenException('You do not have permission to modify this dataset');
    }
  }

  async update(
    id: string,
    updateDatasetDto: UpdateDatasetDto,
    currentUser: CurrentUserType,
  ): Promise<Dataset> {
    const dataset = await this.findOne(id);
    this.assertOwnerOrAdmin(dataset, currentUser);

    const { categoryId, accessibleUserIds, ...rest } = updateDatasetDto;

    if (categoryId !== undefined) {
      const category = await this.categoryRepository.findOne({ where: { id: categoryId } });
      if (!category) {
        throw new NotFoundException(`Category with ID ${categoryId} not found`);
      }
      dataset.category = category;
    }

    if (accessibleUserIds !== undefined) {
      const accessibleUsers = await this.userRepository.findBy({ id: In(accessibleUserIds) });
      dataset.accessibleUsers = accessibleUsers;
      dataset.accessibleUserIds = accessibleUsers.map((u) => u.id);
    }

    const previousStatus = dataset.status;
    const tagsChanged =
      rest.tags !== undefined && JSON.stringify(rest.tags) !== JSON.stringify(dataset.tags);

    Object.assign(dataset, rest);

    await this.datasetRepository.save(dataset);

    const actor = { id: currentUser.userId } as User;

    if (tagsChanged && rest.tags && rest.tags.length > 0) {
      await this.activityService.logTagUpdate(id, rest.tags, actor);
    }

    if (
      rest.status === DatasetStatus.UNDER_REVIEW &&
      previousStatus !== DatasetStatus.UNDER_REVIEW
    ) {
      await this.activityService.logReviewRequest(id, actor);
    }

    return this.findOne(id);
  }

  async publish(id: string, currentUser: CurrentUserType): Promise<Dataset> {
    const dataset = await this.findOne(id);
    this.assertOwnerOrAdmin(dataset, currentUser);

    dataset.status = DatasetStatus.PUBLISHED;
    dataset.publishedAt = new Date();
    await this.datasetRepository.save(dataset);
    return this.findOne(id);
  }

  async archive(id: string, currentUser: CurrentUserType): Promise<Dataset> {
    const dataset = await this.findOne(id);
    this.assertOwnerOrAdmin(dataset, currentUser);

    dataset.status = DatasetStatus.ARCHIVED;
    dataset.archivedAt = new Date();
    await this.datasetRepository.save(dataset);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.findOne(id);
    await this.datasetRepository.softDelete(id);
  }

  async removeAccessibleUsers(datasetId: string, userIds: string[]): Promise<Dataset> {
    const dataset = await this.datasetRepository.findOne({
      where: { id: datasetId },
      relations: ['accessibleUsers'],
    });

    if (!dataset) {
      throw new NotFoundException(`Dataset with ID ${datasetId} not found`);
    }

    dataset.accessibleUsers = dataset.accessibleUsers.filter((user) => !userIds.includes(user.id));
    dataset.accessibleUserIds = dataset.accessibleUsers.map((u) => u.id);

    return this.datasetRepository.save(dataset);
  }

  async findAccessibleByUser(userId: string): Promise<Dataset[]> {
    return this.datasetRepository
      .createQueryBuilder('dataset')
      .leftJoinAndSelect('dataset.creator', 'creator')
      .leftJoinAndSelect('dataset.accessibleUsers', 'accessibleUser')
      .where('dataset.visibility = :public', { public: Visibility.PUBLIC })
      .orWhere('dataset.creatorId = :userId', { userId })
      .orWhere('dataset.visibility = :protected AND accessibleUser.id = :userId', {
        protected: Visibility.PROTECTED,
        userId,
      })
      .getMany();
  }

  getAllLicenses() {
    return Object.values(DatasetLicense).map((code) => ({
      code,
      ...LicenseMetadata[code],
    }));
  }

  getAllVisibilities() {
    return Object.entries(Visibility).map(([code, visibility]) => ({
      code,
      visibility,
    }));
  }

  async getAllRootCategories() {
    // `parentId` is a virtual @RelationId — not queryable in a `where` clause.
    // Filter on the relation itself instead.
    return this.categoryRepository.find({ where: { parent: IsNull() } });
  }

  async findAllCategories() {
    return this.categoryRepository.find({
      relations: ['parent'],
      order: { name: 'ASC' },
    });
  }

  async createCategory(createCategoryDto: CreateCategoryDto): Promise<Category> {
    const { parentId, ...rest } = createCategoryDto;

    const existing = await this.categoryRepository.findOne({ where: { name: rest.name } });
    if (existing) {
      throw new ConflictException(`A category named "${rest.name}" already exists`);
    }

    let parent: Category | undefined;
    if (parentId !== undefined) {
      const found = await this.categoryRepository.findOne({ where: { id: parentId } });
      if (!found) {
        throw new NotFoundException(`Category with ID ${parentId} not found`);
      }
      parent = found;
    }

    const category = this.categoryRepository.create({ ...rest, parent });
    return this.categoryRepository.save(category);
  }

  async updateCategory(id: number, updateCategoryDto: UpdateCategoryDto): Promise<Category> {
    const category = await this.categoryRepository.findOne({ where: { id } });
    if (!category) {
      throw new NotFoundException(`Category with ID ${id} not found`);
    }

    const { parentId, ...rest } = updateCategoryDto;

    if (rest.name && rest.name !== category.name) {
      const existing = await this.categoryRepository.findOne({ where: { name: rest.name } });
      if (existing) {
        throw new ConflictException(`A category named "${rest.name}" already exists`);
      }
    }

    if (parentId !== undefined) {
      if (parentId === id) {
        throw new BadRequestException('A category cannot be its own parent');
      }
      const parent = await this.categoryRepository.findOne({ where: { id: parentId } });
      if (!parent) {
        throw new NotFoundException(`Category with ID ${parentId} not found`);
      }
      category.parent = parent;
    }

    Object.assign(category, rest);
    return this.categoryRepository.save(category);
  }

  async removeCategory(id: number): Promise<void> {
    const category = await this.categoryRepository.findOne({
      where: { id },
      relations: ['children', 'datasets'],
    });
    if (!category) {
      throw new NotFoundException(`Category with ID ${id} not found`);
    }

    if (category.children?.length > 0) {
      throw new ConflictException('Cannot delete a category that has subcategories');
    }
    if (category.datasets?.length > 0) {
      throw new ConflictException('Cannot delete a category that has datasets assigned to it');
    }

    await this.categoryRepository.remove(category);
  }

  getAllStatus() {
    return Object.entries(DatasetStatus).map(([code, status]) => ({ code, status }));
  }

  async createVersion(
    datasetId: string,
    userId: string,
    changelog: string | undefined,
    file: { buffer: Buffer; originalname: string },
  ): Promise<Version> {
    const dataset = await this.datasetRepository.findOne({
      where: { id: datasetId },
      relations: ['versions'],
    });

    if (!dataset) {
      throw new NotFoundException(`Dataset with ID ${datasetId} not found`);
    }

    if (dataset.creatorId !== userId) {
      throw new ForbiddenException('Only the dataset owner can upload a new version');
    }

    const versionNumber = `v${dataset.versions.length + 1}`;

    const conversion = await this.parquetService.convertToParquet({
      datasetId,
      versionNumber,
      buffer: file.buffer,
      originalName: file.originalname,
    });

    await this.versionRepository.update({ dataset: { id: datasetId } }, { isCurrent: false });

    const version = this.versionRepository.create({
      dataset,
      versionNumber,
      changelog,
      fileUrl: conversion.parquetObjectKey,
      fileSize: conversion.fileSize,
      totalRecords: conversion.rowCount,
      schema: conversion.schema,
      isCurrent: true,
      creator: { id: userId } as User,
    });
    const savedVersion = await this.versionRepository.save(version);

    await this.datasetRepository.update(datasetId, { totalRecords: conversion.rowCount });

    await this.activityService.logVersionBump(datasetId, versionNumber, {
      id: userId,
    } as User);

    return savedVersion;
  }

  private async getCurrentVersion(datasetId: string): Promise<Version> {
    const version = await this.versionRepository.findOne({
      where: { dataset: { id: datasetId }, isCurrent: true },
      order: { createdAt: 'DESC' },
    });

    if (!version) {
      throw new NotFoundException('This dataset has no uploaded data yet');
    }

    return version;
  }

  async getPreview(datasetId: string, limit = 50) {
    const version = await this.getCurrentVersion(datasetId);
    return this.parquetService.previewParquet(version.fileUrl, limit);
  }

  async getDownloadUrl(datasetId: string) {
    const version = await this.getCurrentVersion(datasetId);
    const url = await this.storageService.getPresignedUrl(version.fileUrl);
    await this.activityService.logExportCompleted(datasetId, 'Parquet');
    return { url, versionNumber: version.versionNumber };
  }

  async getStorageStats() {
    const raw = await this.versionRepository
      .createQueryBuilder('version')
      .select('COALESCE(SUM(version.fileSize), 0)', 'totalSize')
      .addSelect('COUNT(version.id)', 'versionCount')
      .getRawOne<{ totalSize: string; versionCount: string }>();

    const { total: totalDatasets } = await this.getDatasetStatusCounts();

    return {
      totalSizeBytes: Number(raw?.totalSize ?? 0),
      versionCount: Number(raw?.versionCount ?? 0),
      totalDatasets,
    };
  }
}
