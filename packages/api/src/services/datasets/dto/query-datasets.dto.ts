import { IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';
import { DatasetLicense } from 'src/shared/enums/datasets/licenses/licences.enum';
import { SortBy } from 'src/shared/enums/filters/sorting.enum';

export class FindDatasetsDto {
  @IsOptional()
  @IsEnum(DatasetLicense)
  datasetLicense?: DatasetLicense;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  minAverageRating?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  maxAverageRating?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  minTotalRecords?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  maxTotalRecords?: number;

  @IsOptional()
  @IsEnum(SortBy)
  sortBy?: SortBy;

  @IsOptional()
  @IsString()
  searchValue?: string;

  @IsOptional()
  @IsEnum(['sm', 'md', 'lg'])
  size?: 'sm' | 'md' | 'lg';

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  categoryId?: number;
}
