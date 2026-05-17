import { Expose, Type } from 'class-transformer';

export class ColumnResponseDto {
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  nullable: boolean;

  @Expose()
  data_type: string;
}

export class DatasetResponseDto {
  @Expose()
  id: string;

  @Expose()
  title: string;

  @Expose()
  description: string;

  @Expose()
  status: string;

  @Expose()
  visibility: string;

  @Expose()
  averageRating: number;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  @Expose()
  publishedAt: Date;

  @Expose()
  creatorId: string;

  @Expose()
  @Type(() => ColumnResponseDto)
  columns?: ColumnResponseDto[];

  @Expose()
  category?: { id: number; name: string; nameFa: string };
}
