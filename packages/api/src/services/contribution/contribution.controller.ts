import { Controller, Get, Param, Delete, Post, Patch, Body, UseGuards } from '@nestjs/common';
import { ContributionService } from './contribution.service';
import { CreateFormDto } from './dto/createForm.dto';
import { UpdateFormDto } from './dto/updateForm.dto';
import { SubmitFormDto } from './dto/submitForm.dto';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import type { CurrentUserType } from 'src/shared/decorators/current-user.decorator';
import { JwtAuthGuard } from 'src/shared/guards/jwt-auth.guard';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('form')
@ApiBearerAuth('JWT-auth')
export class ContributionController {
  constructor(private readonly contributionService: ContributionService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Body() createFormDto: CreateFormDto, @CurrentUser() currentUser: CurrentUserType) {
    return this.contributionService.createForm(createFormDto, currentUser);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  findAll(@CurrentUser() currentUser: CurrentUserType) {
    if (currentUser.role === 'admin') return this.contributionService.findAll();
    return this.contributionService.findFormsByUserId(currentUser.userId);
  }

  @Get('dataset/:datasetId')
  @UseGuards(JwtAuthGuard)
  findByDataset(
    @Param('datasetId') datasetId: string,
    @CurrentUser() currentUser: CurrentUserType,
  ) {
    return this.contributionService.findFormsByDatasetId(datasetId, currentUser);
  }

  /** Unauthenticated — this is the link shared to communities. */
  @Get('public/:id')
  findPublic(@Param('id') id: string) {
    return this.contributionService.findPublicForm(id);
  }

  /** Submitting requires an account so every record stays attributed to a contributor. */
  @Post('public/:id/submit')
  @UseGuards(JwtAuthGuard)
  submitPublic(
    @Param('id') id: string,
    @Body() dto: SubmitFormDto,
    @CurrentUser() currentUser: CurrentUserType,
  ) {
    return this.contributionService.submitPublicForm(id, dto, currentUser);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  findOne(@Param('id') id: string, @CurrentUser() currentUser: CurrentUserType) {
    return this.contributionService.findOne(id, currentUser);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  update(
    @Param('id') id: string,
    @Body() dto: UpdateFormDto,
    @CurrentUser() currentUser: CurrentUserType,
  ) {
    return this.contributionService.updateForm(id, dto, currentUser);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string, @CurrentUser() currentUser: CurrentUserType) {
    return this.contributionService.remove(id, currentUser);
  }
}
