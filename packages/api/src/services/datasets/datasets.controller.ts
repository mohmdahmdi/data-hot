import { JwtAuthGuard } from 'src/shared/guards/jwt-auth.guard';
import {
  BadRequestException,
  Controller,
  Get,
  Post,
  // Put,
  // Delete,
  Body,
  Param,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  HttpStatus,
  Query,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { DatasetsService } from './datasets.service';
import { CreateDatasetDto } from './dto/create-dataset.dto';
import { CreateVersionDto } from './dto/create-version.dto';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import type { CurrentUserType } from 'src/shared/decorators/current-user.decorator';
import { ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import { FindDatasetsDto } from './dto/query-datasets.dto';

const MAX_UPLOAD_SIZE_MB = Number(process.env.MAX_UPLOAD_SIZE_MB) || 100;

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

  @Post(':id/versions')
  @UseGuards(JwtAuthGuard)
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileInterceptor('file', { limits: { fileSize: MAX_UPLOAD_SIZE_MB * 1024 * 1024 } }),
  )
  async createVersion(
    @Param('id') id: string,
    @Body() createVersionDto: CreateVersionDto,
    @UploadedFile() file: Express.Multer.File,
    @CurrentUser() currentUser: CurrentUserType,
  ) {
    if (!file) {
      throw new BadRequestException('A file is required');
    }

    const version = await this.datasetService.createVersion(
      id,
      currentUser.userId,
      createVersionDto.changelog,
      file,
    );

    return {
      statusCode: HttpStatus.CREATED,
      message: 'Version uploaded and converted successfully',
      data: version,
    };
  }

  @Get(':id/preview')
  async getPreview(@Param('id') id: string, @Query('limit') limit?: string) {
    return this.datasetService.getPreview(id, limit ? Number(limit) : undefined);
  }

  @Get(':id/download')
  async getDownload(@Param('id') id: string) {
    return this.datasetService.getDownloadUrl(id);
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
