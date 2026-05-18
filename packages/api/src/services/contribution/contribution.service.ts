import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateFormDto } from './dto/createForm.dto';
import { CreateFieldDto } from './dto/createField.dto';
import { Field } from './entities/field.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Form } from './entities/form.entity';
import { User } from '../users/entities/user.entity';
import { ColumnEntity } from '../datasets/entities/column.entity';
import { getAllowedInputType } from 'src/shared/helpers/allowedInputTypes';
import { Dataset } from '../datasets/entities/dataset.entity';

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
  ) {}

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

  async findByUserId(userId: string): Promise<Form[]> {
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

  // update(id: number, updateContributionDto: UpdateContributionDto) {
  //   return `This action updates a #${id} contribution`;
  // }

  async remove(id: string): Promise<void> {
    const result = await this.formRepository.delete(id);
    if (result.affected === 0) {
      throw new ConflictException(`Form with ID ${id} not found`);
    }
  }
}
