import { Module } from '@nestjs/common';
import { DatasetsService } from './datasets.service';
import { DatasetController } from './datasets.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Dataset } from './entities/dataset.entity';
import { Version } from './entities/version.entity';
import { Category } from './entities/category.entity';
import { ColumnEntity } from './entities/column.entity';
import { User } from '../users/entities/user.entity';
import { LicenseController } from './licenses.controller';
import { VisibilityController } from './visibilties.controller';
import { CategoryController } from './categories.controller';
import { StatusController } from './status.controller';
import { StorageModule } from '../storage/storage.module';
import { ParquetService } from './parquet.service';
import { ActivityModule } from '../activities/activity.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Dataset, Version, Category, ColumnEntity, User]),
    StorageModule,
    ActivityModule,
  ],
  controllers: [
    DatasetController,
    LicenseController,
    VisibilityController,
    CategoryController,
    StatusController,
  ],
  providers: [DatasetsService, ParquetService],
  exports: [TypeOrmModule, DatasetsService],
})
export class DatasetsModule {}
