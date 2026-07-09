import { Controller, Get, Param, Delete, Post, Body, UseGuards } from '@nestjs/common';
import { ContributionService } from './contribution.service';
import { CreateFormDto } from './dto/createForm.dto';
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
    return this.contributionService.createForm(createFormDto, currentUser.userId);
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  findAll(@CurrentUser() currentUser: CurrentUserType) {
    if (currentUser.role === 'admin') return this.contributionService.findAll();
    return this.contributionService.findFormsByUserId(currentUser.userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.contributionService.findOne(id);
  }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateContributionDto: UpdateContributionDto) {
  //   return this.contributionService.update(+id, updateContributionDto);
  // }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.contributionService.remove(id);
  }
}
