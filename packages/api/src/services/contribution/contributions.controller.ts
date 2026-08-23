import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { ContributionService } from './contribution.service';
import { FindContributionsDto } from './dto/query-contributions.dto';
import { CreateReviewDto } from './dto/create-review.dto';
import { UpdateRecordStatusDto } from './dto/update-record-status.dto';
import { JwtAuthGuard } from 'src/shared/guards/jwt-auth.guard';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import type { CurrentUserType } from 'src/shared/decorators/current-user.decorator';

@Controller('contributions')
@ApiBearerAuth('JWT-auth')
@UseGuards(JwtAuthGuard)
export class ContributionsController {
  constructor(private readonly contributionService: ContributionService) {}

  @Get()
  findAll(@Query() filters: FindContributionsDto, @CurrentUser() currentUser: CurrentUserType) {
    return this.contributionService.findContributions(currentUser, filters);
  }

  @Get('gateway/overview')
  gatewayOverview(@CurrentUser() currentUser: CurrentUserType) {
    return this.contributionService.getIncomingDataOverview(currentUser);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @CurrentUser() currentUser: CurrentUserType) {
    return this.contributionService.findContributionById(id, currentUser);
  }

  @Post(':id/review')
  review(
    @Param('id') id: string,
    @Body() dto: CreateReviewDto,
    @CurrentUser() currentUser: CurrentUserType,
  ) {
    return this.contributionService.decideContribution(id, dto, currentUser);
  }

  @Patch(':contributionId/records/:recordId')
  updateRecord(
    @Param('contributionId') contributionId: string,
    @Param('recordId') recordId: string,
    @Body() dto: UpdateRecordStatusDto,
    @CurrentUser() currentUser: CurrentUserType,
  ) {
    return this.contributionService.decideRecordStatus(
      contributionId,
      recordId,
      dto.status,
      currentUser,
    );
  }
}
