import { SetMetadata } from '@nestjs/common';
import { UserRole } from 'src/shared/enums/users/users.enum';
export const ROLES_KEY = 'roles';
export const Roles = (...roles: UserRole[]) => SetMetadata('roles', roles);
