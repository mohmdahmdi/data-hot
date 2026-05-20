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
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity';
import { Category } from './entities/category.entity';
import { ColumnEntity } from './entities/column.entity';
import { DataType } from 'src/shared/enums/datasets/datasets.enum';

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
    const { columns: columnDtos, categoryId, ...datasetData } = createDatasetDto;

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
      ...datasetData,
      creatorId: userId,
      creator: user,
      category: category || undefined,
      status: datasetData.status || DatasetStatus.DRAFT,
      visibility: datasetData.visibility || Visibility.PUBLIC,
    });

    const savedDataset = await this.datasetRepository.save(dataset);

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

        const column = this.columnRepository.create({
          ...columnDto,
          dataset: savedDataset,
          data_type: columnDto.data_type || DataType.STRING,
        });

        return column;
      });

      const columnNames = columns.map((c) => c.name);
      const duplicates = columnNames.filter((name, index) => columnNames.indexOf(name) !== index);
      if (duplicates.length > 0) {
        throw new ConflictException(`Duplicate column names: ${duplicates.join(', ')}`);
      }

      const savedColumns = await this.columnRepository.save(columns);
      savedDataset.columns = savedColumns;
    } else {
      savedDataset.columns = [];
    }

    return await this.findOne(savedDataset.id);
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
}
