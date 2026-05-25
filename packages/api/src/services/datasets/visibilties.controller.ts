import { Controller, Get } from '@nestjs/common';
import { DatasetsService } from './datasets.service';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('visibilities')
@ApiBearerAuth('JWT-auth')
export class VisibilityController {
  constructor(private readonly datasetService: DatasetsService) {}

  @Get('')
  getVisibilities() {
    return this.datasetService.getAllVisibilities();
  }
}
