import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { ActivityService } from './activity.service';
import { JwtAuthGuard } from 'src/shared/guards/jwt-auth.guard';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import type { CurrentUserType } from 'src/shared/decorators/current-user.decorator';
import { ActivityType } from 'src/shared/enums/activities/activity.enum';

@ApiTags('activities')
@Controller('activities')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT-auth')
export class ActivityController {
  constructor(private readonly activityService: ActivityService) {}

  @Get()
  async getActivities(
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,
    @Query('type') type?: ActivityType,
  ) {
    const types = type ? [type] : undefined;
    return this.activityService.getActivities({
      limit: limit ? parseInt(limit) : 20,
      offset: offset ? parseInt(offset) : 0,
      types,
    });
  }

  @Get('recent')
  async getRecent(@Query('limit') limit?: string) {
    return this.activityService.getRecentActivities(limit ? parseInt(limit) : 20);
  }

  @Get('me')
  async getMyActivities(@CurrentUser() user: CurrentUserType, @Query('limit') limit?: string) {
    return this.activityService.getUserActivities(user.userId, limit ? parseInt(limit) : 20);
  }

  @Get('dataset/:datasetId')
  async getDatasetActivities(@Query('datasetId') datasetId: string) {
    return this.activityService.getDatasetActivities(datasetId);
  }
}
