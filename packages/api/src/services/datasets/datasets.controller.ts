import { JwtAuthGuard } from 'src/shared/guards/jwt-auth.guard';
import {
  Controller,
  Get,
  Post,
  // Put,
  // Delete,
  Body,
  Param,
  UseGuards,
  HttpStatus,
  Query,
} from '@nestjs/common';
import { DatasetsService } from './datasets.service';
import { CreateDatasetDto } from './dto/create-dataset.dto';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import type { CurrentUserType } from 'src/shared/decorators/current-user.decorator';
import { ApiBearerAuth } from '@nestjs/swagger';
import { FindDatasetsDto } from './dto/query-datasets.dto';

@Controller('datasets')
@ApiBearerAuth('JWT-auth')
export class DatasetController {
  constructor(private readonly datasetService: DatasetsService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  async create(
    @Body() createDatasetDto: CreateDatasetDto,
    @CurrentUser() currentUser: CurrentUserType,
  ) {
    const dataset = await this.datasetService.create(createDatasetDto, currentUser.userId);
    return {
      statusCode: HttpStatus.CREATED,
      message: 'Dataset created successfully',
      data: dataset,
    };
  }

  @Get()
  async findAll(@Query() filters: FindDatasetsDto) {
    return this.datasetService.findAll(filters);
  }

  @Get('my-datasets')
  @UseGuards(JwtAuthGuard)
  async findMyDatasets(@CurrentUser() currentUser: CurrentUserType) {
    const result = await this.datasetService.findUserDatasets(currentUser.userId);
    return result;
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const dataset = await this.datasetService.findOne(id);

    return {
      statusCode: HttpStatus.OK,
      message: 'Dataset retrieved successfully',
      data: dataset,
    };
  }

  // @Put(':id')
  // async update(@Param('id') id: string) {}

  // @Delete(':id')
  // async remove(@Param('id') id: string) {}

  // @Post(':id/publish')
  // @UseGuards(JwtAuthGuard)
  // async publish(@Param('id') id: string) {}

  // @Post(':id/archive')
  // async archive(@Param('id') id: string) {}

  // @Get('category/:categoryId')
  // async findByCategory(@Param('categoryId') categoryId: number) {}

  // @Post(':id/review')
  // async submitForReview(@Param('id') id: string) {}
}
