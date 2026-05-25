import { Controller, Get } from '@nestjs/common';
import { DatasetsService } from './datasets.service';
import { ApiBearerAuth } from '@nestjs/swagger';

@Controller('licenses')
@ApiBearerAuth('JWT-auth')
export class LicenseController {
  constructor(private readonly datasetService: DatasetsService) {}

  @Get('')
  getLicenses() {
    return this.datasetService.getAllLicenses();
  }
}
