import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateDatasetDto } from './dto/create-dataset.dto';
// import { UpdateDatasetDto } from './dto/update-dataset.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Dataset, DatasetStatus, Visibility } from './entities/dataset.entity';
import { In, IsNull, Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';
import { Category } from './entities/category.entity';
import { ColumnEntity } from './entities/column.entity';
import { DataType } from 'src/shared/enums/datasets/datasets.enum';
import { DatasetLicense, LicenseMetadata } from 'src/shared/enums/datasets/licenses/licences.enum';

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
  ) {}
  async create(createDatasetDto: CreateDatasetDto, userId: string): Promise<Dataset> {
    const { columns: columnDtos, categoryId, accessibleUserIds, ...datasetData } = createDatasetDto;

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
  async findAll(): Promise<Dataset[]> {
    const dataset = await this.datasetRepository.find({
      relations: ['creator', 'category', 'columns', 'versions'],
    });
    return dataset;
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

  // update(id: number, updateDatasetDto: UpdateDatasetDto) {
  //   return `This action updates a #${id} dataset`;
  // }

  remove(id: number) {
    return `This action removes a #${id} dataset`;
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
    return this.categoryRepository.find({ where: { parentId: IsNull() } });
  }

  getAllStatus() {
    return Object.entries(DatasetStatus).map(([code, status]) => ({ code, status }));
  }
}
