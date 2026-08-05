import { JwtAuthGuard } from 'src/shared/guards/jwt-auth.guard';
import { RolesGuard } from 'src/shared/guards/roles.guard';
import { Roles } from 'src/shared/decorators/roles.decorator';
import { UserRole } from 'src/shared/enums/users/users.enum';
import {
  BadRequestException,
  Controller,
  Get,
  Post,
  Put,
  Delete,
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
import { UpdateDatasetDto } from './dto/update-dataset.dto';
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

  @Put(':id')
  @UseGuards(JwtAuthGuard)
  async update(
    @Param('id') id: string,
    @Body() updateDatasetDto: UpdateDatasetDto,
    @CurrentUser() currentUser: CurrentUserType,
  ) {
    const dataset = await this.datasetService.update(id, updateDatasetDto, currentUser);
    return {
      statusCode: HttpStatus.OK,
      message: 'Dataset updated successfully',
      data: dataset,
    };
  }

  @Post(':id/publish')
  @UseGuards(JwtAuthGuard)
  async publish(@Param('id') id: string, @CurrentUser() currentUser: CurrentUserType) {
    const dataset = await this.datasetService.publish(id, currentUser);
    return {
      statusCode: HttpStatus.OK,
      message: 'Dataset published successfully',
      data: dataset,
    };
  }

  @Post(':id/archive')
  @UseGuards(JwtAuthGuard)
  async archive(@Param('id') id: string, @CurrentUser() currentUser: CurrentUserType) {
    const dataset = await this.datasetService.archive(id, currentUser);
    return {
      statusCode: HttpStatus.OK,
      message: 'Dataset archived successfully',
      data: dataset,
    };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  async remove(@Param('id') id: string) {
    await this.datasetService.remove(id);
    return {
      statusCode: HttpStatus.OK,
      message: 'Dataset deleted successfully',
    };
  }
}
