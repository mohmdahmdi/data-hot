// auth/dto/auth-response.dto.ts
import { UserRole, UserStatus } from 'src/shared/enums/users/users.enum';

export class AuthResponseDto {
  accessToken: string;
  refreshToken?: string;
  user: {
    id: string;
    email: string;
    username: string;
    role: UserRole;
    status: UserStatus;
    emailVerified: boolean;
  };
}
