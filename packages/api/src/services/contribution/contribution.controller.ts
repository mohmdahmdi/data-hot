import { Controller, Get, Param, Delete, Post, Body } from '@nestjs/common';
import { ContributionService } from './contribution.service';
import { CreateFormDto } from './dto/createForm.dto';

@Controller('contribution')
export class ContributionController {
  constructor(private readonly contributionService: ContributionService) {}

  @Post()
  create(@Body() createContributionDto: CreateFormDto) {
    return this.contributionService.createForm(createContributionDto);
  }

  @Get()
  findAll() {
    return this.contributionService.findAll();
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
