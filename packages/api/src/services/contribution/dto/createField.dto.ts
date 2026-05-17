import {
  IsBoolean,
  IsEnum,
  IsOptional,
  IsString,
  IsUUID,
  MaxLength,
  MinLength,
} from 'class-validator';
import { InputType } from 'src/shared/enums/contribution/contribution.enum';

export class CreateFieldDto {
  @IsString()
  @MinLength(1, { message: 'Title cannot be empty' })
  @MaxLength(100, { message: 'Title cannot exceed 100 characters' })
  title: string;

  @IsUUID()
  columnId: string;

  @IsEnum(InputType)
  @IsOptional()
  input_type?: InputType;

  @IsBoolean()
  @IsOptional()
  nullable?: boolean;
}
