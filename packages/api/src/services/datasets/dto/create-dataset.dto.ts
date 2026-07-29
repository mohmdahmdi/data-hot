// create-dataset.dto.ts
import {
  IsString,
  IsOptional,
  IsEnum,
  IsNumber,
  Min,
  Max,
  IsArray,
  ValidateNested,
  MinLength,
  MaxLength,
  IsBoolean,
  IsUUID,
} from 'class-validator';
import { Type } from 'class-transformer';
import { DatasetStatus, Visibility } from '../entities/dataset.entity';
import { DataType } from '../../../shared/enums/datasets/datasets.enum';
import { DatasetLicense } from 'src/shared/enums/datasets/licenses/licences.enum';

export class CreateColumnDto {
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  name: string;

  @IsBoolean()
  @IsOptional()
  nullable?: boolean;

  @IsEnum(DataType)
  @IsOptional()
  data_type?: DataType;

  @IsString()
  @IsOptional()
  description?: string;
}

export class CreateDatasetDto {
  @IsString()
  @MinLength(1, { message: 'Title cannot be empty' })
  @MaxLength(255, { message: 'Title cannot exceed 255 characters' })
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(DatasetLicense)
  @IsOptional()
  license?: DatasetLicense;

  @IsEnum(DatasetStatus)
  @IsOptional()
  status?: DatasetStatus;

  @IsEnum(Visibility)
  @IsOptional()
  visibility?: Visibility;

  @IsNumber()
  @IsOptional()
  @Min(0)
  @Max(10)
  averageRating?: number;

  @IsNumber()
  @IsOptional()
  categoryId?: number;

  @IsArray()
  @IsOptional()
  accessibleUsers?: string[];

  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => CreateColumnDto)
  columns?: CreateColumnDto[];

  @IsArray()
  @IsOptional()
  @IsUUID('4', { each: true })
  accessibleUserIds?: string[];

  @IsArray()
  @IsOptional()
  @IsString({ each: true })
  tags?: string[];
}
