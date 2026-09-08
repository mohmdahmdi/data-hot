import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { BlogStatus } from 'src/shared/enums/blogs/blog-status.enum';

export class CreateBlogDto {
  @IsString()
  @MinLength(1)
  @MaxLength(180)
  title: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  slug?: string;

  @IsOptional()
  @IsString()
  @MaxLength(400)
  excerpt?: string;

  @IsString()
  @MinLength(1)
  content: string;

  @IsOptional()
  @IsEnum(BlogStatus)
  status?: BlogStatus;

  @IsOptional()
  @IsBoolean()
  featured?: boolean;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];

  /** Public path under the web app, e.g. `/images/blog/cover.png`. */
  @IsOptional()
  @IsString()
  @MaxLength(300)
  coverPath?: string;
}
