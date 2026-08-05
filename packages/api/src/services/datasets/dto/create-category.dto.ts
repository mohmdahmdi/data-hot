import { IsHexColor, IsNumber, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateCategoryDto {
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  @MaxLength(50)
  icon?: string;

  @IsHexColor()
  @IsOptional()
  color?: string;

  @IsNumber()
  @IsOptional()
  parentId?: number;
}
