import { IsEnum } from 'class-validator';

export class UpdateRecordStatusDto {
  @IsEnum(['pending', 'approved', 'rejected'])
  status: 'pending' | 'approved' | 'rejected';
}
