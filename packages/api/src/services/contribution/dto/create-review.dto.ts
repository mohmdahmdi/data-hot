import {
  IsBoolean,
  IsEnum,
  IsInt,
  IsObject,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';
import { ReviewDecision, ReviewSeverity } from 'src/shared/enums/contribution/review.enum';

export class CreateReviewDto {
  @IsEnum(ReviewDecision)
  decision: ReviewDecision;

  @IsOptional()
  @IsString()
  comment?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(100)
  qualityScore?: number;

  @IsOptional()
  @IsEnum(ReviewSeverity)
  severity?: ReviewSeverity;

  @IsOptional()
  @IsObject()
  feedback?: {
    dataQuality?: string;
    completeness?: string;
    accuracy?: string;
    relevance?: string;
    suggestions?: string[];
  };

  @IsOptional()
  @IsObject()
  metrics?: {
    completenessScore?: number;
    accuracyScore?: number;
    consistencyScore?: number;
    timelinessScore?: number;
  };

  @IsOptional()
  @IsBoolean()
  isFinal?: boolean;

  @IsOptional()
  @IsBoolean()
  requiresAttention?: boolean;
}
