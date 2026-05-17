import { Module } from '@nestjs/common';
import { DatasetsService } from './datasets.service';
import { DatasetController } from './datasets.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Dataset } from './entities/dataset.entity';
import { Version } from './entities/version.entity';
import { Category } from './entities/category.entity';
import { ColumnEntity } from './entities/column.entity';
import { User } from '../users/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Dataset, Version, Category, ColumnEntity, User])],
  controllers: [DatasetController],
  providers: [DatasetsService],
  exports: [TypeOrmModule],
})
export class DatasetsModule {}
