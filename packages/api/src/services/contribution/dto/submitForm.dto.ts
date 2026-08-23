import { IsObject, IsOptional, IsString, MaxLength } from 'class-validator';

export class SubmitFormDto {
  @IsObject()
  values: Record<string, unknown>;

  @IsString()
  @IsOptional()
  @MaxLength(64)
  channel?: string;
}
