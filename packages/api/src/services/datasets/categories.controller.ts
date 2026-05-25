import { Controller, Get } from '@nestjs/common';
import { DatasetsService } from './datasets.service';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('categories')
@ApiBearerAuth('JWT-auth')
export class CategoryController {
  constructor(private readonly datasetService: DatasetsService) {}

  @Get('/root')
  async getRootCategories() {
    return this.datasetService.getAllRootCategories();
  }
}
