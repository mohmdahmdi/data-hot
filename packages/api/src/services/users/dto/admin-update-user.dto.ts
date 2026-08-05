import { IsEnum, IsOptional } from 'class-validator';
import { UserRole, UserStatus } from 'src/shared/enums/users/users.enum';

export class AdminUpdateUserDto {
  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole;

  @IsOptional()
  @IsEnum(UserStatus)
  status?: UserStatus;
}
