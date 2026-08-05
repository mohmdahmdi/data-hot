import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AdminService } from './admin.service';
import { FindActivitiesDto } from './dto/query-activities.dto';
import { JwtAuthGuard } from 'src/shared/guards/jwt-auth.guard';
import { RolesGuard } from 'src/shared/guards/roles.guard';
import { Roles } from 'src/shared/decorators/roles.decorator';
import { UserRole } from 'src/shared/enums/users/users.enum';

@Controller('admin')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(UserRole.ADMIN)
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Get('overview')
  getOverview() {
    return this.adminService.getOverview();
  }

  @Get('storage-stats')
  getStorageStats() {
    return this.adminService.getStorageStats();
  }

  @Get('allowed-input-types')
  getAllowedInputTypes() {
    return this.adminService.getAllowedInputTypes();
  }

  @Get('audit-log')
  getAuditLog(@Query() filters: FindActivitiesDto) {
    return this.adminService.getAuditLog(filters);
  }
}
