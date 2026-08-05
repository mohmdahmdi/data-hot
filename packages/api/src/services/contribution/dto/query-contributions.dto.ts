import { IsEnum, IsOptional, IsString, IsUUID } from 'class-validator';
import { ContributionStatus } from 'src/shared/enums/contribution/contribution.enum';
import { ReviewSeverity } from 'src/shared/enums/contribution/review.enum';

export class FindContributionsDto {
  @IsOptional()
  @IsEnum(ContributionStatus)
  status?: ContributionStatus;

  @IsOptional()
  @IsEnum(ReviewSeverity)
  severity?: ReviewSeverity;

  @IsOptional()
  @IsUUID()
  datasetId?: string;

  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsEnum(['newest', 'oldest', 'mostRecords', 'lowestQuality'])
  sortBy?: 'newest' | 'oldest' | 'mostRecords' | 'lowestQuality';
}
