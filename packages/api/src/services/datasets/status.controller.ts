import { Controller, Get } from '@nestjs/common';
import { DatasetsService } from './datasets.service';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('status')
@ApiBearerAuth('JWT-auth')
export class StatusController {
  constructor(private readonly datasetService: DatasetsService) {}

  @Get('')
  getAllStatus() {
    return this.datasetService.getAllStatus();
  }
}
